# Flask Backend Setup and Deployment Guide

This guide will help you migrate from the Node.js/Express backend to the new Python Flask backend with Neon PostgreSQL database.

## 🚀 Quick Start

### 1. Prerequisites

- Python 3.11+ installed
- Neon PostgreSQL database account
- Stripe account for payments
- Netlify account for deployment

### 2. Environment Setup

1. **Create the environment file:**

   ```bash
   cd api
   cp .env.example .env
   ```

2. **Fill in your environment variables in `api/.env`:**

   ```env
   # Flask Configuration
   FLASK_ENV=production
   FLASK_DEBUG=False
   SECRET_KEY=your-super-secret-key-generate-a-strong-one
   JWT_SECRET_KEY=your-jwt-secret-key-generate-a-strong-one

   # Database Configuration (Neon PostgreSQL)
   DATABASE_URL=postgresql://username:password@ep-cool-name-123456.us-east-2.aws.neon.tech/franchisemap

   # Frontend Configuration
   FRONTEND_URL=https://your-netlify-site.netlify.app

   # Stripe Configuration
   STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

   # Stripe Price IDs (create these in Stripe Dashboard)
   STRIPE_STARTER_PRICE_ID=price_your_starter_monthly_price_id
   STRIPE_PROFESSIONAL_PRICE_ID=price_your_professional_monthly_price_id
   STRIPE_ENTERPRISE_PRICE_ID=price_your_enterprise_monthly_price_id

   # Admin Configuration
   ADMIN_EMAIL=admin@franchisemap.com
   ADMIN_PASSWORD=choose_a_secure_password
   ```

### 3. Database Setup (Neon)

1. **Create a Neon database:**

   - Go to [Neon Console](https://console.neon.tech/)
   - Create a new project
   - Create a database named `franchisemap`
   - Copy the connection string

2. **Run the database schema:**

   ```bash
   # Install psql if you don't have it
   # On Mac: brew install postgresql
   # On Ubuntu: sudo apt-get install postgresql-client

   # Run the schema
   psql "your-neon-connection-string" -f neon-setup.sql
   ```

### 4. Local Development

1. **Install Python dependencies:**

   ```bash
   cd api
   pip install -r requirements.txt
   ```

2. **Run the Flask development server:**

   ```bash
   python app.py
   ```

   The API will be available at `http://localhost:5000`

3. **Test the API:**
   ```bash
   curl http://localhost:5000/api/health
   curl http://localhost:5000/api/ping
   ```

## 🌐 Netlify Deployment

### Option 1: Automatic Deployment (Recommended)

1. **Connect repository to Netlify:**

   - Push your code to GitHub
   - Connect your repository to Netlify
   - Netlify will automatically detect the Flask application

2. **Configure environment variables in Netlify:**
   - Go to Site settings > Environment variables
   - Add all the variables from your `.env` file

### Option 2: Manual Deployment

1. **Install Netlify CLI:**

   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

## 🔧 Configuration Details

### Stripe Integration

1. **Create products and prices in Stripe Dashboard:**

   - STARTER: $29/month
   - PROFESSIONAL: $59/month
   - ENTERPRISE: $199/month

2. **Set up webhook endpoint:**

   - URL: `https://your-site.netlify.app/api/payments/webhook`
   - Events: `customer.subscription.*`, `invoice.payment_*`, `checkout.session.completed`

3. **Update Price IDs in environment variables**

### Frontend Configuration

Update `client/lib/api.ts` to point to your Netlify URL:

```typescript
const API_BASE_URL = import.meta.env.PROD
  ? "https://your-netlify-site.netlify.app/api"
  : "http://localhost:5000/api";
```

## 📊 Database Schema

The Flask backend uses a simplified but comprehensive database schema:

### Tables:

- **users**: User accounts and subscription information
- **subscriptions**: Stripe subscription details
- **usage_logs**: Tool usage tracking
- **payments**: Payment transaction history

### Key Features:

- UUID primary keys for security
- Comprehensive indexes for performance
- Built-in usage tracking and limits
- Automatic timestamp management
- Admin dashboard support

## 🔐 Security Features

### Authentication

- JWT-based authentication
- Bcrypt password hashing
- Role-based access control (user, admin, super_admin, platform_owner)

### Database Security

- Parameterized queries (SQLAlchemy ORM)
- No direct SQL injection vulnerabilities
- Secure password storage

### API Security

- CORS properly configured
- Rate limiting ready (implement if needed)
- Input validation on all endpoints

## 📈 Usage Management

### Free Plan Limits

- 10 tool uses per month
- Basic features only

### Paid Plans

- Unlimited tool usage
- Advanced features
- Priority support

### Usage Tracking

```python
# Check if user can use a tool
if not user.check_usage_limit('company-profile'):
    return jsonify({'error': 'Usage limit exceeded'}), 403

# Increment usage after successful tool use
user.increment_usage('company-profile')
```

## 🛠 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/change-password` - Change password
- `GET /api/auth/usage` - Get usage statistics
- `POST /api/auth/check-usage/<tool>` - Check and increment usage

### Payments

- `POST /api/payments/create-checkout-session` - Create Stripe checkout
- `POST /api/payments/create-portal-session` - Create customer portal
- `POST /api/payments/webhook` - Stripe webhook handler
- `GET /api/payments/plans` - Get pricing plans
- `GET /api/payments/subscription` - Get user subscription

### Tools

- `POST /api/tools/company-profile` - Generate company profile
- `POST /api/tools/market-entry` - Generate market entry report
- `POST /api/tools/location-checklist` - Generate location checklist
- `POST /api/tools/feasibility` - Generate feasibility analysis

### Admin (Requires admin role)

- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get users list
- `GET /api/admin/users/<id>` - Get user details
- `PUT /api/admin/users/<id>` - Update user
- `DELETE /api/admin/users/<id>` - Deactivate user
- `GET /api/admin/usage-logs` - Get usage logs
- `GET /api/admin/payments` - Get payments

## 🔄 Migration from Node.js Backend

### What Changed:

1. **Language**: Node.js/TypeScript → Python/Flask
2. **Database**: Supabase → Neon PostgreSQL
3. **ORM**: Raw SQL → SQLAlchemy
4. **Authentication**: Supabase Auth → JWT + bcrypt
5. **Deployment**: Netlify Functions → Netlify Functions (Python)

### What Stayed the Same:

1. **Database Schema**: Similar structure with enhancements
2. **API Endpoints**: Same endpoints with same functionality
3. **Stripe Integration**: Same payment flow
4. **Frontend**: No changes needed to React components

### Benefits of Migration:

1. **Better Performance**: Flask is more efficient for API workloads
2. **Simpler Database Management**: Direct PostgreSQL connection
3. **Enhanced Security**: Built-in authentication and authorization
4. **Better Scalability**: Easier to scale and maintain
5. **Cost Effective**: Neon is more cost-effective than Supabase for this use case

## 🚨 Important Notes

### Default Admin Account

- Email: `admin@franchisemap.com`
- Password: `admin123` (change this immediately!)

### Security Checklist

- [ ] Change default admin password
- [ ] Set strong SECRET_KEY and JWT_SECRET_KEY
- [ ] Configure CORS origins properly
- [ ] Set up SSL/HTTPS in production
- [ ] Regular database backups
- [ ] Monitor API usage and logs

### Testing

```bash
# Test authentication
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@franchisemap.com","password":"admin123"}'

# Test tools (requires auth token)
curl -X POST http://localhost:5000/api/tools/company-profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"website_url":"https://example.com"}'
```

## 📞 Support

If you encounter any issues during setup or deployment:

1. Check the Netlify deployment logs
2. Verify all environment variables are set correctly
3. Ensure database connection is working
4. Test API endpoints manually

## 🎯 Next Steps

1. Deploy to Netlify
2. Set up Stripe products and webhooks
3. Configure Neon database
4. Test all functionality
5. Update DNS and domain settings
6. Monitor performance and usage

Your Flask backend is now ready for production use with full user management, authentication, and payment processing!
