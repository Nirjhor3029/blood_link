# 🩸 BloodLink - Quick Reference

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Visit: http://localhost:3000

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

---

## 📁 Key Files to Edit

| File | Purpose | When to Edit |
|------|---------|--------------|
| `.env.local` | Environment variables | After Supabase setup |
| `lib/constants.ts` | Blood groups, districts | Add/remove locations |
| `components/Footer.tsx` | Contact information | Update org details |
| `app/layout.tsx` | SEO metadata | Customize title/description |
| `supabase-schema.sql` | Database schema | Before first setup |

---

## 🗄️ Supabase Setup (First Time)

### 1. Create Project
```
1. Go to supabase.com → New Project
2. Copy URL and anon key
3. Save to .env.local
```

### 2. Run SQL Schema
```
1. Open Supabase SQL Editor
2. Copy entire content from supabase-schema.sql
3. Click "Run"
```

### 3. Create Storage Bucket
```
1. Go to Storage → New Bucket
2. Name: photos
3. Public: ✅ Enabled
```

---

## 🌐 Deployment (Vercel)

### First Deployment
```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/blood-link.git
git push -u origin main

# 2. Go to vercel.com
# 3. Import your repository
# 4. Add environment variables (from .env.local)
# 5. Deploy!
```

### Update Deployment
```bash
# Just push to main branch
git add .
git commit -m "Update message"
git push
# Vercel auto-deploys!
```

---

## 🔐 Environment Variables

Required for production:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
NEXT_PUBLIC_ADMIN_PASSWORD=your-secure-password
```

---

## 📱 Default Admin Credentials

```
URL: https://your-app.vercel.app/admin
Password: admin123 (change in .env.local)
```

⚠️ **Important**: Change the admin password before going live!

---

## 🗂️ Database Tables

### donors
```sql
- id (UUID)
- full_name
- blood_group (A+, A-, B+, B-, O+, O-, AB+, AB-)
- district
- mobile_number
- photo_url
- available
```

### requests
```sql
- id (UUID)
- patient_name
- blood_group
- hospital_name
- contact_number
- needed_date
- status (active/fulfilled/closed)
```

---

## 🎨 Customization Quick Guide

### Change Theme Color
Replace all instances of:
- `red-600` → `your-color-600`
- `red-50` → `your-color-50`

### Add New Blood Group
Edit `lib/constants.ts`:
```typescript
export const BLOOD_GROUPS = ['A+', 'A-', ..., 'NEW+'];
```

### Add New District
Edit `lib/constants.ts`:
```typescript
export const DISTRICTS = [..., 'New District'];
```

### Change Logo
Replace `<Droplet />` icon in:
- `components/Navigation.tsx`
- `app/page.tsx`

---

## 🔍 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Supabase Connection Error
```bash
# Check .env.local values
# Restart dev server
npm run dev
```

### Photos Not Uploading
```bash
# Verify storage bucket:
# 1. Name is "photos"
# 2. Public is enabled
# 3. Policies are set
```

---

## 📊 Useful SQL Queries

### Count Donors by Blood Group
```sql
SELECT blood_group, COUNT(*) as count 
FROM donors 
GROUP BY blood_group 
ORDER BY count DESC;
```

### Active Requests
```sql
SELECT * FROM requests 
WHERE status = 'active' 
ORDER BY needed_date ASC;
```

### Recent Donors
```sql
SELECT * FROM donors 
ORDER BY created_at DESC 
LIMIT 10;
```

---

## 🎯 Feature URLs

| Feature | URL |
|---------|-----|
| Home | `/` |
| Find Donors | `/donors` |
| Register Donor | `/register-donor` |
| Request Blood | `/request-blood` |
| View Requests | `/requests` |
| Admin Panel | `/admin` |

---

## 📞 Quick Links

- **Supabase Dashboard**: https://app.supabase.com
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind Docs**: https://tailwindcss.com/docs

---

## ⚡ Performance Tips

1. **Images**: Use Next.js `<Image>` component (already implemented)
2. **Database**: Indexes already added to schema
3. **Caching**: Vercel handles automatically
4. **Loading**: All pages have loading states

---

## 🛡️ Security Checklist

- [ ] Changed default admin password
- [ ] Enabled Supabase RLS
- [ ] Set strong database password
- [ ] Enabled 2FA on Supabase
- [ ] Enabled 2FA on Vercel
- [ ] Never commit .env.local

---

## 📈 Monitoring

### Check Usage
**Supabase**: Dashboard → Settings → Usage  
**Vercel**: Dashboard → Analytics

### View Logs
**Vercel**: Dashboard → Deployments → Your Deployment → Logs

---

## 💡 Tips

- Test locally before deploying
- Use preview deployments for testing
- Keep dependencies updated: `npm update`
- Monitor free tier limits
- Backup database regularly
- Document any custom changes

---

## 🆘 Emergency Contacts

- **Vercel Support**: support@vercel.com
- **Supabase Support**: support@supabase.com
- **GitHub Issues**: Create an issue in your repo

---

**Quick Reference Version 1.0**  
*Last Updated: 2025-10-25*
