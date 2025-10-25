# BloodLink - Setup Guide

## 🚀 Quick Start Guide

Follow these steps to get your BloodLink application up and running.

---

## 📋 Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works perfectly)
- Git (optional, for version control)

---

## 1️⃣ Supabase Setup

### Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" or "New Project"
3. Fill in project details:
   - **Name**: BloodLink (or your choice)
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your users
4. Click "Create new project" and wait for setup (1-2 minutes)

### Step 2: Get Your API Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy the following:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public** key (under "Project API keys")

### Step 3: Create Database Tables

1. In Supabase dashboard, click **SQL Editor** (left sidebar)
2. Click "New query"
3. Copy the entire contents of `supabase-schema.sql` file
4. Paste it into the SQL editor
5. Click "Run" to execute
6. You should see success messages for all tables created

### Step 4: Create Storage Bucket

1. Go to **Storage** in the left sidebar
2. Click "Create a new bucket"
3. Bucket settings:
   - **Name**: `photos`
   - **Public**: ✅ Enable (checked)
4. Click "Create bucket"

---

## 2️⃣ Local Development Setup

### Step 1: Install Dependencies

```bash
cd d:\office_projects\blood-link
npm install
```

### Step 2: Configure Environment Variables

1. Open `.env.local` file in the project root
2. Update with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_ADMIN_PASSWORD=your-secure-admin-password
```

⚠️ **Important**: Replace the placeholder values with your actual Supabase credentials.

### Step 3: Run Development Server

```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

---

## 3️⃣ Testing the Application

### Test User Flow

1. **Register a Donor**
   - Go to http://localhost:3000/register-donor
   - Fill in the form and submit
   - Check Supabase → Table Editor → donors table

2. **Search for Donors**
   - Go to http://localhost:3000/donors
   - Use filters to search

3. **Post Blood Request**
   - Go to http://localhost:3000/request-blood
   - Fill in details and submit
   - Check Supabase → Table Editor → requests table

4. **Access Admin Panel**
   - Go to http://localhost:3000/admin
   - Enter admin password (from .env.local)
   - View dashboard and manage data

---

## 4️⃣ Deployment to Vercel (Free Hosting)

### Step 1: Push Code to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/blood-link.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your `blood-link` repository
5. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### Step 3: Add Environment Variables in Vercel

1. In Vercel project settings → **Environment Variables**
2. Add the following:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
   - `NEXT_PUBLIC_ADMIN_PASSWORD` = your admin password

3. Click "Deploy"

### Step 4: Access Your Live App

- Your app will be live at: `https://blood-link-xxx.vercel.app`
- Vercel provides automatic HTTPS and global CDN

---

## 5️⃣ Production Checklist

Before going live, ensure:

- ✅ Supabase database is properly set up
- ✅ Storage bucket "photos" is created and public
- ✅ Environment variables are set in Vercel
- ✅ Admin password is strong and secure
- ✅ Test all features (register, search, request, admin)
- ✅ Update contact information in Footer.tsx
- ✅ Add your actual organization details

---

## 6️⃣ Customization

### Change Admin Password

Update in `.env.local`:
```env
NEXT_PUBLIC_ADMIN_PASSWORD=your-new-password
```

### Update Branding

- **Logo**: Replace `Droplet` icon in `Navigation.tsx`
- **Colors**: Modify Tailwind classes (red-600 → your-color)
- **Name**: Search for "BloodLink" and replace globally

### Add More Districts

Edit `lib/constants.ts` → `DISTRICTS` array

### Modify Blood Groups

Edit `lib/constants.ts` → `BLOOD_GROUPS` array

---

## 7️⃣ Troubleshooting

### Issue: "Cannot connect to Supabase"
- ✅ Check if `.env.local` values are correct
- ✅ Restart dev server after updating env variables
- ✅ Verify Supabase project is active

### Issue: "Photos not uploading"
- ✅ Ensure storage bucket "photos" is created
- ✅ Check bucket is set to **public**
- ✅ Verify storage policies are enabled

### Issue: "Admin login not working"
- ✅ Check `NEXT_PUBLIC_ADMIN_PASSWORD` in `.env.local`
- ✅ Passwords are case-sensitive

### Issue: "Database errors"
- ✅ Run the complete SQL schema in Supabase
- ✅ Check Row Level Security (RLS) policies are enabled

---

## 8️⃣ Database Maintenance

### Backup Data

In Supabase:
1. Go to **Database** → **Backups**
2. Enable automatic daily backups (free on Pro plan)
3. Or export manually via SQL Editor

### Export Data to CSV

```sql
-- Export donors
COPY (SELECT * FROM public.donors) TO STDOUT WITH CSV HEADER;

-- Export requests
COPY (SELECT * FROM public.requests) TO STDOUT WITH CSV HEADER;
```

---

## 9️⃣ Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Vercel Deployment**: https://vercel.com/docs

---

## 🎉 You're All Set!

Your Blood Link application is now ready to help save lives. Share it with your community!

For questions or issues, check the documentation or create an issue on GitHub.

---

## 📝 Quick Commands Reference

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Deployment
git add .
git commit -m "Update"
git push             # Auto-deploys to Vercel
```
