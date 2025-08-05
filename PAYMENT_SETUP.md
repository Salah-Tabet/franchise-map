# 🚀 Payment & User Management Setup Guide

This guide will help you set up Stripe payments and Supabase database for your FranchiseMap platform.

## 📋 Prerequisites

1. **Stripe Account** - Sign up at [stripe.com](https://stripe.com)
2. **Supabase Account** - Sign up at [supabase.com](https://supabase.com)
3. **Domain/Hosting** - For production deployment

## 🗄️ Step 1: Database Setup (Supabase)

### 1.1 Create Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Click "New Project"
3. Choose organization and enter project details
4. Wait for project to be ready (~2 minutes)

### 1.2 Run Database Setup

1. Go to SQL Editor in your Supabase dashboard
2. Copy the contents of `supabase-setup.sql`
3. Paste and execute the SQL script
4. This creates all necessary tables, policies, and functions

### 1.3 Configure Authentication

1. Go to Authentication > Settings
2. Enable email confirmation (recommended)
3. Configure email templates if needed
4. Add your domain to redirect URLs

## 💳 Step 2: Stripe Setup

### 2.1 Get Stripe Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com)
2. Get your **Publishable Key** and **Secret Key** from API Keys
3. For webhooks, you'll get a **Webhook Secret** later

### 2.2 Create Products & Prices

Run this in your terminal or Stripe CLI:

```bash
# Install Stripe CLI
# Visit: https://stripe.com/docs/stripe-cli

# Create products and prices
stripe products create \
  --name="Starter Plan" \
  --description="Perfect for growing franchises"

stripe prices create \
  --product=prod_XXXXXXXX \
  --unit-amount=2900 \
  --currency=usd \
  --recurring[interval]=month \
  --lookup-key=starter_monthly

# Repeat for Professional and Enterprise plans
```

### 2.3 Configure Webhooks

1. Go to Webhooks in Stripe Dashboard
2. Add endpoint: `https://yourdomain.com/.netlify/functions/stripe-webhook`
3. Select these events:
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
   - `checkout.session.completed`
4. Copy the webhook secret

## 🔐 Step 3: Environment Variables

### 3.1 Create `.env` file

Copy `.env.example` to `.env` and fill in your values:

```env
# Stripe Configuration
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51...
STRIPE_SECRET_KEY=sk_test_51...
STRIPE_WEBHOOK_SECRET=whsec_...

# Supabase Configuration
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...

# Site URL
URL=https://yourdomain.com
```

### 3.2 Update Stripe Price IDs

Edit `client/lib/stripe.ts` and update the `priceId` values with your actual Stripe price IDs:

```typescript
STARTER: {
  // ...
  priceId: 'price_1234567890', // Your actual price ID
  // ...
}
```

## 🚀 Step 4: Deploy & Test

### 4.1 Deploy to Netlify

1. Connect your repository to Netlify
2. Add environment variables in Netlify dashboard
3. Deploy the site

### 4.2 Test Payments

1. Use Stripe test card: `4242 4242 4242 4242`
2. Test the complete flow:
   - User registration
   - Plan selection
   - Payment process
   - Webhook handling
   - User dashboard

## 👤 Step 5: Create Admin Users

### 5.1 Create Your Admin Account

1. Sign up normally through your app
2. Go to Supabase dashboard > Table Editor > users
3. Find your user record
4. Change `role` from `user` to `platform_owner`

### 5.2 Access Admin Dashboard

Visit `/admin` to access the admin dashboard with:

- User management
- Subscription analytics
- Payment tracking
- Usage statistics

## 🔧 Step 6: Customization

### 6.1 Branding

- Update colors in `tailwind.config.ts`
- Replace logos in `public/brand/`
- Customize email templates in Supabase

### 6.2 Pricing Plans

- Modify plans in `client/lib/stripe.ts`
- Update features and limits
- Create corresponding Stripe products

### 6.3 Usage Limits

- Configure limits in `client/lib/stripe.ts`
- Implement usage checking in tools
- Set up automated usage reset (monthly)

## 📊 Step 7: Monitoring & Analytics

### 7.1 Stripe Dashboard

Monitor:

- Revenue metrics
- Subscription analytics
- Failed payments
- Customer lifetime value

### 7.2 Supabase Analytics

Track:

- User growth
- Feature usage
- Performance metrics
- Database health

## 🛡️ Security Checklist

- ✅ Enable RLS on all tables
- ✅ Use service role key only in backend functions
- ✅ Validate webhooks with signatures
- ✅ Implement proper user roles
- ✅ Sanitize user inputs
- ✅ Use HTTPS in production
- ✅ Enable Stripe's radar for fraud protection

## 🔄 Maintenance Tasks

### Monthly

- Review usage analytics
- Check failed payments
- Monitor subscription health
- Update pricing if needed

### Quarterly

- Security audit
- Performance optimization
- Feature usage analysis
- Customer feedback review

## 🆘 Troubleshooting

### Common Issues

**1. Webhook not receiving events**

- Check webhook URL is correct
- Verify endpoint is accessible
- Check Stripe logs for errors

**2. User not updated after payment**

- Check webhook events are enabled
- Verify Supabase permissions
- Check function logs

**3. Database connection issues**

- Verify environment variables
- Check Supabase API keys
- Ensure RLS policies are correct

### Support Resources

- [Stripe Documentation](https://stripe.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Netlify Functions](https://docs.netlify.com/functions/overview/)

## 🎯 Next Steps

After setup:

1. **Launch Beta** - Invite initial users
2. **Collect Feedback** - Improve based on usage
3. **Scale Infrastructure** - Optimize for growth
4. **Add Features** - Expand platform capabilities

---

**Need Help?**

- Check the troubleshooting section
- Review Stripe/Supabase documentation
- Test in development environment first

🎉 **Congratulations!** Your payment and user management system is now ready for launch!
