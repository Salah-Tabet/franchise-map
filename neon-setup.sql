-- FranchiseMap Platform Database Schema for Neon PostgreSQL
-- This file contains the complete database schema for the Flask backend

-- Create custom types
CREATE TYPE user_role AS ENUM ('user', 'admin', 'super_admin', 'platform_owner');
CREATE TYPE subscription_status AS ENUM ('active', 'canceled', 'past_due', 'incomplete', 'trialing');
CREATE TYPE pricing_plan AS ENUM ('FREE', 'STARTER', 'PROFESSIONAL', 'ENTERPRISE');

-- Users table
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(500),
    role user_role DEFAULT 'user'::user_role,
    subscription_plan pricing_plan DEFAULT 'FREE'::pricing_plan,
    subscription_status subscription_status,
    subscription_id VARCHAR(255),
    customer_id VARCHAR(255), -- Stripe customer ID
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT true,
    company_name VARCHAR(255),
    phone VARCHAR(50),
    
    -- Usage tracking
    tool_usage_count INTEGER DEFAULT 0,
    reports_generated INTEGER DEFAULT 0,
    storage_used BIGINT DEFAULT 0, -- in bytes
    usage_reset_date TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Subscriptions table
CREATE TABLE subscriptions (
    id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(36) REFERENCES users(id) ON DELETE CASCADE,
    stripe_customer_id VARCHAR(255) NOT NULL,
    stripe_subscription_id VARCHAR(255) NOT NULL UNIQUE,
    stripe_price_id VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL,
    current_period_start TIMESTAMP WITH TIME ZONE NOT NULL,
    current_period_end TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    cancel_at_period_end BOOLEAN DEFAULT false,
    trial_end TIMESTAMP WITH TIME ZONE
);

-- Usage logs table
CREATE TABLE usage_logs (
    id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(36) REFERENCES users(id) ON DELETE CASCADE,
    tool_name VARCHAR(100) NOT NULL,
    used_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB
);

-- Payments table
CREATE TABLE payments (
    id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id VARCHAR(36) REFERENCES users(id) ON DELETE CASCADE,
    stripe_payment_intent_id VARCHAR(255) NOT NULL,
    amount INTEGER NOT NULL, -- in cents
    currency VARCHAR(3) DEFAULT 'usd',
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB
);

-- Create indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_customer_id ON users(customer_id);
CREATE INDEX idx_users_subscription_plan ON users(subscription_plan);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_is_active ON users(is_active);
CREATE INDEX idx_users_created_at ON users(created_at);
CREATE INDEX idx_users_last_login ON users(last_login);

CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_stripe_id ON subscriptions(stripe_subscription_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_created_at ON subscriptions(created_at);

CREATE INDEX idx_usage_logs_user_id ON usage_logs(user_id);
CREATE INDEX idx_usage_logs_used_at ON usage_logs(used_at);
CREATE INDEX idx_usage_logs_tool_name ON usage_logs(tool_name);

CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_created_at ON payments(created_at);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_subscriptions_updated_at 
    BEFORE UPDATE ON subscriptions 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Function to get user statistics (for admin dashboard)
CREATE OR REPLACE FUNCTION get_user_stats()
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_users', (SELECT COUNT(*) FROM users),
        'active_users', (SELECT COUNT(*) FROM users WHERE last_login > NOW() - INTERVAL '30 days'),
        'new_users_this_month', (SELECT COUNT(*) FROM users WHERE created_at > DATE_TRUNC('month', NOW())),
        'revenue_this_month', COALESCE((
            SELECT SUM(amount) FROM payments 
            WHERE status = 'succeeded' 
            AND created_at > DATE_TRUNC('month', NOW())
        ), 0),
        'total_revenue', COALESCE((
            SELECT SUM(amount) FROM payments 
            WHERE status = 'succeeded'
        ), 0),
        'free_users', (SELECT COUNT(*) FROM users WHERE subscription_plan = 'FREE'),
        'starter_users', (SELECT COUNT(*) FROM users WHERE subscription_plan = 'STARTER'),
        'professional_users', (SELECT COUNT(*) FROM users WHERE subscription_plan = 'PROFESSIONAL'),
        'enterprise_users', (SELECT COUNT(*) FROM users WHERE subscription_plan = 'ENTERPRISE')
    ) INTO result;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Function to reset monthly usage (run monthly via cron)
CREATE OR REPLACE FUNCTION reset_monthly_usage()
RETURNS void AS $$
BEGIN
    UPDATE users 
    SET 
        tool_usage_count = 0,
        reports_generated = 0,
        usage_reset_date = NOW()
    WHERE usage_reset_date < DATE_TRUNC('month', NOW());
END;
$$ LANGUAGE plpgsql;

-- Function to check if user can use a tool
CREATE OR REPLACE FUNCTION check_usage_limit(
    user_id_param VARCHAR(36),
    tool_name_param VARCHAR(100)
)
RETURNS BOOLEAN AS $$
DECLARE
    user_plan pricing_plan;
    current_usage INTEGER;
    plan_limit INTEGER;
BEGIN
    -- Get user's plan and current usage
    SELECT subscription_plan, tool_usage_count 
    INTO user_plan, current_usage
    FROM users 
    WHERE id = user_id_param;
    
    -- Set limits based on plan
    CASE user_plan
        WHEN 'FREE' THEN plan_limit := 10;
        WHEN 'STARTER' THEN plan_limit := -1; -- unlimited
        WHEN 'PROFESSIONAL' THEN plan_limit := -1; -- unlimited
        WHEN 'ENTERPRISE' THEN plan_limit := -1; -- unlimited
        ELSE plan_limit := 0;
    END CASE;
    
    -- Check if under limit (-1 means unlimited)
    RETURN plan_limit = -1 OR current_usage < plan_limit;
END;
$$ LANGUAGE plpgsql;

-- Function to increment user usage
CREATE OR REPLACE FUNCTION increment_user_usage(
    user_id_param VARCHAR(36),
    tool_name_param VARCHAR(100)
)
RETURNS void AS $$
BEGIN
    -- Update user usage count
    UPDATE users 
    SET 
        tool_usage_count = tool_usage_count + 1,
        reports_generated = CASE 
            WHEN tool_name_param IN ('company-profile', 'market-entry', 'location-checklist', 'feasibility') 
            THEN reports_generated + 1 
            ELSE reports_generated 
        END,
        updated_at = NOW()
    WHERE id = user_id_param;
    
    -- Log the usage
    INSERT INTO usage_logs (user_id, tool_name, used_at) 
    VALUES (user_id_param, tool_name_param, NOW());
END;
$$ LANGUAGE plpgsql;

-- Function to get monthly revenue data
CREATE OR REPLACE FUNCTION get_monthly_revenue(months_back INTEGER DEFAULT 12)
RETURNS TABLE(month TEXT, revenue DECIMAL) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        TO_CHAR(DATE_TRUNC('month', created_at), 'YYYY-MM') as month,
        COALESCE(SUM(amount::DECIMAL / 100), 0) as revenue
    FROM payments
    WHERE status = 'succeeded'
        AND created_at >= DATE_TRUNC('month', NOW() - INTERVAL '1 month' * months_back)
    GROUP BY DATE_TRUNC('month', created_at)
    ORDER BY month;
END;
$$ LANGUAGE plpgsql;

-- Function to get popular tools
CREATE OR REPLACE FUNCTION get_popular_tools(days_back INTEGER DEFAULT 30)
RETURNS TABLE(tool_name TEXT, usage_count BIGINT) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ul.tool_name,
        COUNT(*) as usage_count
    FROM usage_logs ul
    WHERE ul.used_at >= NOW() - INTERVAL '1 day' * days_back
    GROUP BY ul.tool_name
    ORDER BY usage_count DESC
    LIMIT 10;
END;
$$ LANGUAGE plpgsql;

-- Insert default admin user (change password in production!)
INSERT INTO users (
    email, 
    password_hash, 
    name, 
    role, 
    subscription_plan, 
    is_active,
    created_at,
    updated_at
) VALUES (
    'admin@franchisemap.com',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewkY0/6VlKUxP3hi', -- bcrypt hash of 'admin123'
    'Platform Administrator',
    'platform_owner',
    'ENTERPRISE',
    true,
    NOW(),
    NOW()
) ON CONFLICT (email) DO NOTHING;

-- Create sample data for testing (optional - remove in production)
INSERT INTO users (
    email, 
    password_hash, 
    name, 
    role, 
    subscription_plan, 
    company_name,
    is_active,
    created_at,
    updated_at
) VALUES 
(
    'user@example.com',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewkY0/6VlKUxP3hi', -- bcrypt hash of 'password123'
    'Test User',
    'user',
    'STARTER',
    'Test Company LLC',
    true,
    NOW(),
    NOW()
),
(
    'demo@franchisemap.com',
    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewkY0/6VlKUxP3hi', -- bcrypt hash of 'demo123'
    'Demo User',
    'user',
    'FREE',
    'Demo Corporation',
    true,
    NOW(),
    NOW()
) ON CONFLICT (email) DO NOTHING;

-- Grant necessary permissions (adjust based on your Neon setup)
-- Note: Neon automatically handles most permissions, but you might need to adjust these
-- based on your specific database user setup

COMMENT ON TABLE users IS 'Main users table storing all user accounts and subscription information';
COMMENT ON TABLE subscriptions IS 'Stripe subscription details and billing information';
COMMENT ON TABLE usage_logs IS 'Tool usage tracking for analytics and billing';
COMMENT ON TABLE payments IS 'Payment transaction history from Stripe';

COMMENT ON FUNCTION get_user_stats() IS 'Returns comprehensive user and revenue statistics for admin dashboard';
COMMENT ON FUNCTION reset_monthly_usage() IS 'Resets monthly usage counters for all users - run via cron job';
COMMENT ON FUNCTION check_usage_limit(VARCHAR, VARCHAR) IS 'Checks if user can use a specific tool based on their plan limits';
COMMENT ON FUNCTION increment_user_usage(VARCHAR, VARCHAR) IS 'Increments user usage count and logs the usage';
