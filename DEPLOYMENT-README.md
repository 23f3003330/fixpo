# Deployment Guide - Repair Directory

This comprehensive guide covers deploying Repair Directory to Vercel, including environment setup, configuration, and post-deployment steps.

## 🚀 Quick Deployment

### Prerequisites
- Vercel account (free tier available)
- GitHub/GitLab/Bitbucket repository
- Supabase project (free tier available)

### 1. Connect Repository
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Repair Directory repository
4. Vercel will auto-detect Next.js configuration

### 2. Configure Environment Variables
Copy `.env.example` to your repository and fill in the values:

```bash
cp .env.example .env.local
```

Required environment variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key

### 3. Deploy
1. Click "Deploy" in Vercel
2. Wait for build completion (2-3 minutes)
3. Your app will be live at `your-app.vercel.app`

## ⚙️ Detailed Configuration

### Vercel Settings

#### Build Settings
- **Framework Preset**: Next.js
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

#### Environment Variables
Set these in your Vercel project settings:

**Required Variables:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NODE_ENV=production
```

**Optional Variables:**
```env
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
SMTP_HOST=smtp.gmail.com
SMTP_USER=noreply@yourdomain.com
FROM_EMAIL=noreply@yourdomain.com
```

### Domain Configuration

#### Custom Domain Setup
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Update environment variables:
   ```env
   NEXT_PUBLIC_APP_URL=https://yourdomain.com
   ```

#### SSL Certificate
- Vercel automatically provisions SSL certificates
- Supports both wildcard and single domains
- Auto-renewal included

## 🗄️ Database Setup

### Supabase Configuration

#### 1. Create Project
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create new project
3. Wait for initialization (2-3 minutes)

#### 2. Database Schema
Run the SQL schema from `supabase-schema.sql`:

```bash
# In Supabase SQL Editor
-- Copy and paste the contents of supabase-schema.sql
-- Execute the SQL commands
```

#### 3. Authentication Setup
1. Go to Authentication → Settings
2. Configure site URL: `https://your-app.vercel.app`
3. Add redirect URLs:
   - `https://your-app.vercel.app/auth/callback`
   - `https://yourdomain.com/auth/callback`

#### 4. Row Level Security (RLS)
The schema includes RLS policies for:
- User profile access
- Booking data security
- Technician verification
- Admin panel access

### Environment Variables for Supabase
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 🔧 Advanced Configuration

### Regional Deployment
Choose deployment region based on your users:

```json
// vercel.json
{
  "regions": ["sin1"], // Singapore (Asia-Pacific)
  // Alternative regions:
  // "iad1" - Washington D.C. (US East)
  // "sfo1" - San Francisco (US West)
  // "fra1" - Frankfurt (Europe)
}
```

### Function Configuration
```json
// vercel.json
{
  "functions": {
    "src/app/api/**/*.ts": {
      "runtime": "nodejs18.x",
      "maxDuration": 10
    }
  }
}
```

### Cron Jobs (Optional)
For scheduled tasks like cleanup and notifications:

```json
// vercel.json
{
  "crons": [
    {
      "path": "/api/cron/cleanup",
      "schedule": "0 2 * * *"
    },
    {
      "path": "/api/cron/notifications",
      "schedule": "*/5 * * * *"
    }
  ]
}
```

## 📧 Email Configuration

### SMTP Setup (Gmail Example)
1. Enable 2FA on your Gmail account
2. Generate App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"

3. Configure environment variables:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=noreply@yourdomain.com
```

### Alternative Email Services
- **SendGrid**: Higher deliverability, analytics
- **Mailgun**: Good for transactional emails
- **Amazon SES**: Cost-effective for high volume

## 🔒 Security Configuration

### Headers Configuration
```json
// vercel.json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ]
}
```

### Environment Variables Security
- Never commit `.env.local` to version control
- Use Vercel's environment variable encryption
- Rotate API keys regularly
- Monitor access logs

## 📊 Monitoring & Analytics

### Vercel Analytics
- Enabled by default on Vercel
- Real-time visitor tracking
- Performance monitoring
- Error tracking

### Custom Analytics Setup
```env
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
NEXT_PUBLIC_HOTJAR_ID=your_hotjar_id
```

### Error Monitoring
```env
SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id
```

## 🚀 Performance Optimization

### Image Optimization
- Next.js Image component automatically optimizes images
- WebP and AVIF formats supported
- Automatic lazy loading
- CDN delivery through Vercel

### Caching Strategy
```json
// vercel.json
{
  "routes": [
    {
      "src": "/icons/(.*)",
      "headers": {
        "cache-control": "public, max-age=31536000, immutable"
      }
    },
    {
      "src": "/sw.js",
      "headers": {
        "cache-control": "public, max-age=31536000, immutable"
      }
    }
  ]
}
```

### Database Optimization
- Enable connection pooling in Supabase
- Use proper indexing on frequently queried columns
- Implement query optimization
- Monitor slow queries

## 🧪 Testing & CI/CD

### Automated Testing
```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test:ci
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

### Pre-deployment Checks
- Run test suite
- Build verification
- Environment validation
- Security scanning

## 🔍 Troubleshooting

### Common Deployment Issues

#### Build Failures
```bash
# Check build logs in Vercel dashboard
# Common causes:
# - Missing environment variables
# - Build script errors
# - Dependency issues
```

#### Runtime Errors
```bash
# Check function logs in Vercel dashboard
# Common causes:
# - Database connection issues
# - Missing API keys
# - Memory/timeout limits
```

#### Performance Issues
```bash
# Check Vercel Analytics
# Common optimizations:
# - Image optimization
# - Caching headers
# - Database query optimization
```

### Debug Commands
```bash
# Local development
npm run dev

# Production build test
npm run build

# Environment check
npm run env:check
```

## 📱 PWA Deployment

### Service Worker
- Automatically registered by Next.js
- Cached assets for offline functionality
- Push notification support

### Manifest Validation
- Use [PWA Builder](https://www.pwabuilder.com/) to validate
- Test installation on various devices
- Verify offline functionality

## 🔄 Post-Deployment Steps

### 1. Verify Deployment
- [ ] App loads correctly
- [ ] All pages accessible
- [ ] Authentication works
- [ ] Database connections functional
- [ ] PWA features working

### 2. Configure Monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Configure analytics (Google Analytics)
- [ ] Set up performance monitoring
- [ ] Configure uptime monitoring

### 3. DNS Configuration
- [ ] Point domain to Vercel
- [ ] Configure SSL certificate
- [ ] Set up email forwarding (if needed)
- [ ] Configure subdomain routing

### 4. Security Setup
- [ ] Enable 2FA on Vercel account
- [ ] Configure access controls
- [ ] Set up monitoring alerts
- [ ] Review security headers

### 5. Performance Optimization
- [ ] Optimize images
- [ ] Configure caching
- [ ] Set up CDN
- [ ] Monitor Core Web Vitals

## 📞 Support & Resources

### Vercel Documentation
- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)

### Supabase Documentation
- [Supabase Docs](https://supabase.com/docs)
- [Authentication](https://supabase.com/docs/guides/auth)
- [Database](https://supabase.com/docs/guides/database)

### Community Support
- [Vercel Community](https://vercel.com/community)
- [Next.js Discord](https://nextjs.org/discord)
- [Supabase Discord](https://supabase.com/docs/community)

## 🎯 Production Checklist

- [ ] Environment variables configured
- [ ] Database schema deployed
- [ ] Authentication settings verified
- [ ] Email/SMS services configured
- [ ] Domain properly configured
- [ ] SSL certificate active
- [ ] PWA features tested
- [ ] Performance optimized
- [ ] Monitoring configured
- [ ] Backup strategy in place
- [ ] Security measures implemented

---

**Note**: This deployment guide provides everything needed to successfully deploy Repair Directory to Vercel. Follow the steps carefully and test thoroughly before going live with real users.