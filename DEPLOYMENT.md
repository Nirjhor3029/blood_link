# 🚀 BloodLink Deployment Guide

Complete guide for deploying BloodLink to production with Vercel and Supabase.

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

- ✅ Completed local setup and testing
- ✅ Supabase project created with database tables
- ✅ Storage bucket "photos" created and set to public
- ✅ GitHub repository created
- ✅ Environment variables ready
- ✅ Admin password set

---

## 1️⃣ Prepare Your Code for Deployment

### Step 1: Final Code Review

```bash
# Run linter
npm run lint

# Build the project locally to check for errors
npm run build

# Test the production build
npm run start
```

### Step 2: Update Configuration

1. **Update Contact Information**
   - Edit `components/Footer.tsx`
   - Add your actual email, phone, and organization details

2. **Update Metadata**
   - Edit `app/layout.tsx`
   - Update SEO meta tags

3. **Set Production Admin Password**
   - Use a strong password in environment variables
   - Never commit `.env.local` to Git

### Step 3: Commit to Git

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - BloodLink v1.0"

# Create main branch
git branch -M main
```

---

## 2️⃣ Push to GitHub

### Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Repository settings:
   - **Name**: `blood-link` (or your choice)
   - **Visibility**: Public or Private
   - **DO NOT** initialize with README (you already have one)

### Push Your Code

```bash
# Add remote
git remote add origin https://github.com/YOUR_USERNAME/blood-link.git

# Push to GitHub
git push -u origin main
```

---

## 3️⃣ Deploy to Vercel

### Step 1: Sign Up / Login

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" or "Login"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your repositories

### Step 2: Import Project

1. Click "Add New..." → "Project"
2. Find and select your `blood-link` repository
3. Click "Import"

### Step 3: Configure Project

**Framework Preset**: Next.js (auto-detected)

**Root Directory**: `./` (leave as default)

**Build Settings**:
- Build Command: `npm run build` (default)
- Output Directory: `.next` (default)
- Install Command: `npm install` (default)

**Environment Variables** (CRITICAL):

Add the following variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_ADMIN_PASSWORD=your-strong-password
```

**How to add:**
1. Click "Environment Variables"
2. Add each variable one by one
3. Select "Production", "Preview", and "Development"
4. Click "Add"

### Step 4: Deploy

1. Click "Deploy"
2. Wait 2-3 minutes for build to complete
3. You'll get a URL like: `https://blood-link-xxx.vercel.app`

---

## 4️⃣ Configure Custom Domain (Optional)

### If you have a domain:

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain (e.g., `bloodlink.org`)
3. Follow DNS configuration instructions
4. Add these DNS records at your domain registrar:

**For root domain (bloodlink.org):**
```
Type: A
Name: @
Value: 76.76.21.21
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

5. Wait for DNS propagation (5-60 minutes)
6. Vercel will automatically provision SSL certificate

---

## 5️⃣ Post-Deployment Configuration

### Verify Supabase Connection

1. Visit your deployed site
2. Try registering a donor
3. Check Supabase → Table Editor → donors table
4. Verify data appears

### Test All Features

✅ **Home Page**: Loads correctly  
✅ **Donor Registration**: Form works, image upload works  
✅ **Donor Search**: Can find and filter donors  
✅ **Blood Request**: Can post requests  
✅ **View Requests**: Requests appear correctly  
✅ **Admin Panel**: Login works, charts display  

### Check Mobile Responsiveness

- Test on phone or use browser DevTools
- Verify all pages are mobile-friendly
- Check hamburger menu works

---

## 6️⃣ Supabase Production Settings

### Enable Daily Backups (Pro Plan)

1. Go to Supabase Dashboard → Database → Backups
2. Enable automatic daily backups

### Monitor Usage

1. Dashboard → Settings → Usage
2. Check if within free tier limits:
   - Database: 500 MB
   - Storage: 1 GB
   - Bandwidth: 5 GB/month

### Set Up Alerts (Optional)

1. Dashboard → Settings → Webhooks
2. Configure alerts for high usage

---

## 7️⃣ Vercel Production Settings

### Configure Build & Development Settings

**Vercel Dashboard → Your Project → Settings**

#### General Settings:
- Node.js Version: 18.x (or latest)
- Output Directory: `.next`
- Install Command: `npm install`

#### Performance:
- Enable: **Edge Functions** ✅
- Enable: **Image Optimization** ✅
- Enable: **Incremental Static Regeneration** ✅

#### Security:
- Add **Security Headers** (optional):

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

---

## 8️⃣ Continuous Deployment

### Automatic Deployments

Vercel automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update feature X"
git push

# Vercel automatically deploys the changes
```

### Preview Deployments

- Every branch gets a preview URL
- Pull requests get unique preview URLs
- Perfect for testing before merging

### Production Deployments

- Pushes to `main` branch deploy to production
- Takes 2-3 minutes
- Automatic rollback on build failure

---

## 9️⃣ Monitoring & Analytics

### Vercel Analytics (Free)

1. Go to Project → Analytics
2. View:
   - Page views
   - Top pages
   - Visitor locations
   - Performance metrics

### Google Analytics (Optional)

1. Create GA4 property at [analytics.google.com](https://analytics.google.com)
2. Get measurement ID (G-XXXXXXXXXX)
3. Add to `app/layout.tsx`:

```tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
  strategy="afterInteractive"
/>
```

### Error Monitoring (Optional)

Consider adding Sentry for error tracking:

```bash
npm install @sentry/nextjs
```

---

## 🔟 Performance Optimization

### Image Optimization

- Use Next.js `<Image>` component (already implemented)
- Set appropriate sizes and formats
- Enable lazy loading

### Caching

Vercel automatically handles:
- Static page caching
- API route caching
- Image optimization caching

### Database Optimization

1. **Indexes**: Already added in schema
2. **Connection Pooling**: Supabase handles automatically
3. **Query Optimization**: Use `.select()` with specific columns

---

## 1️⃣1️⃣ Security Best Practices

### Environment Variables

✅ Never commit `.env.local` to Git  
✅ Use different passwords for dev and production  
✅ Rotate admin password regularly  
✅ Keep Supabase keys secure  

### Supabase Security

✅ Enable Row Level Security (already done)  
✅ Use anon key (not service role key) in frontend  
✅ Regularly review access policies  
✅ Enable 2FA on Supabase account  

### Vercel Security

✅ Enable 2FA on Vercel account  
✅ Review deployment logs  
✅ Set up deployment notifications  
✅ Use environment-specific variables  

---

## 1️⃣2️⃣ Backup Strategy

### Database Backups

**Automated** (Supabase Pro):
- Daily automatic backups
- Point-in-time recovery

**Manual**:
```bash
# Export donors table
curl "YOUR_SUPABASE_URL/rest/v1/donors" \
  -H "apikey: YOUR_ANON_KEY" > donors_backup.json

# Export requests table
curl "YOUR_SUPABASE_URL/rest/v1/requests" \
  -H "apikey: YOUR_ANON_KEY" > requests_backup.json
```

### Code Backups

- GitHub is your source of truth
- Keep main branch protected
- Tag releases: `git tag v1.0.0`

---

## 1️⃣3️⃣ Troubleshooting Deployment

### Build Fails

**Error**: `Type errors in production build`
- Run `npm run build` locally first
- Fix TypeScript errors
- Push again

**Error**: `Module not found`
- Ensure all dependencies in `package.json`
- Run `npm install` and commit `package-lock.json`

### Runtime Errors

**Error**: `Cannot connect to Supabase`
- Verify environment variables in Vercel
- Check Supabase URL is correct
- Ensure Supabase project is active

**Error**: `Images not loading`
- Check storage bucket is public
- Verify bucket name is "photos"
- Check storage policies

### Performance Issues

- Check Vercel Analytics for slow pages
- Optimize database queries
- Enable caching
- Use Vercel Edge Functions

---

## 1️⃣4️⃣ Scaling Considerations

### When to Upgrade

**Free Tier Limits**:
- Vercel: 100 GB bandwidth/month
- Supabase: 500 MB database, 1 GB storage

**Upgrade to Paid when**:
- > 10,000 donors
- > 50,000 monthly visitors
- Need custom domain email
- Require faster builds
- Need team collaboration

### Cost Estimates

**Hobby Use** (Free):
- 0-5,000 donors: Free
- 0-10,000 requests/month: Free

**Small Organization** (~$25/month):
- Vercel Pro: $20/month
- Supabase Pro: $25/month

---

## 1️⃣5️⃣ Maintenance Checklist

### Weekly
- ✅ Check for spam/fake donors
- ✅ Review active blood requests
- ✅ Monitor usage metrics

### Monthly
- ✅ Update dependencies (`npm update`)
- ✅ Review analytics
- ✅ Check database backups
- ✅ Test all features

### Quarterly
- ✅ Security audit
- ✅ Performance review
- ✅ Update documentation
- ✅ Clean old data (if needed)

---

## 🎉 Deployment Complete!

Your BloodLink application is now live and helping save lives!

### Share Your App

- Share URL with hospitals
- Post on social media
- Contact local blood donation organizations
- Add to healthcare directories

### Get Support

- GitHub Issues: Report bugs
- Vercel Support: Deployment help
- Supabase Support: Database issues

---

## 📞 Emergency Procedures

### If Site Goes Down

1. Check Vercel Status: [vercel.com/status](https://vercel.com/status)
2. Check Supabase Status: [status.supabase.com](https://status.supabase.com)
3. Review recent deployments in Vercel
4. Rollback if needed: Vercel → Deployments → Previous → "Promote to Production"

### If Database Issues

1. Check Supabase Dashboard → Database → Health
2. Review recent queries in SQL Editor
3. Check connection limits
4. Contact Supabase support if critical

---

**Congratulations! Your BloodLink platform is production-ready! 🎉**
