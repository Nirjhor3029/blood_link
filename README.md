# 🩸 BloodLink - Blood Donation Management System

<div align="center">

![BloodLink Logo](https://img.shields.io/badge/BloodLink-Save_Lives-red?style=for-the-badge)

**A modern, mobile-friendly web application to connect blood donors with those in need.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-green?logo=supabase)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

---

## 🌟 Overview

BloodLink is a **free, open-source blood donation platform** that helps:
- 🩸 Blood donors register and make themselves available
- 🔍 People search for donors by blood group and location
- 📢 Patients post urgent blood requests
- 👨‍💼 Admins manage the entire system

**Live Demo**: [Coming Soon]

---

## ✨ Key Features

### 🎯 For Everyone
- **Easy Donor Registration** - Register as a blood donor in under 2 minutes
- **Smart Search** - Find donors by blood group, district, and availability
- **Urgent Requests** - Post blood requests without any login
- **Quick Contact** - Call, SMS, or WhatsApp donors instantly
- **Mobile-First** - Works perfectly on all devices

### 👨‍💼 For Admins
- **Dashboard Analytics** - Visual charts and statistics
- **Donor Management** - Edit, delete, or mark donors unavailable
- **Request Management** - Track and fulfill blood requests
- **Data Export** - Export data for reports (coming soon)

### 🛡️ Security & Privacy
- Password-protected admin panel
- Input validation and sanitization
- Secure database with Row Level Security
- HTTPS encryption (on deployment)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- A Supabase account (free)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/blood-link.git
cd blood-link
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Run the SQL in `supabase-schema.sql` in your SQL Editor
   - Create a storage bucket named `photos` (public)

4. **Configure environment variables**
```bash
# Copy .env.local and update with your Supabase credentials
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_ADMIN_PASSWORD=your-admin-password
```

5. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

📚 **Detailed Setup Guide**: See [SETUP.md](SETUP.md)

---

## 📦 Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Notifications**: React Hot Toast

### Backend
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Auth**: Supabase Auth (ready for future)

### Deployment
- **Hosting**: Vercel (recommended)
- **Database**: Supabase (free tier)
- **CDN**: Vercel Edge Network

---

## 📱 Screenshots

### Home Page
*Beautiful landing page with quick actions*

### Donor Search
*Find donors by blood group and location*

### Blood Requests
*Post urgent requests and get help*

### Admin Dashboard
*Manage everything from one place*

---

## 📂 Project Structure

```
blood-link/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Home page
│   ├── donors/              # Donor search
│   ├── register-donor/      # Donor registration
│   ├── request-blood/       # Blood request form
│   ├── requests/            # View all requests
│   └── admin/               # Admin panel
├── components/              # Reusable components
│   ├── ui/                  # UI components (Button, Input, etc.)
│   ├── Navigation.tsx       # Header navigation
│   └── Footer.tsx           # Footer
├── lib/                     # Utilities
│   ├── supabase.ts          # Supabase client
│   ├── utils.ts             # Helper functions
│   └── constants.ts         # App constants
├── types/                   # TypeScript types
│   └── database.ts          # Database types
├── supabase-schema.sql      # Database schema
├── SETUP.md                 # Setup guide
└── FEATURES.md              # Complete features list
```

---

## 🎯 Core Modules

| Module | Description | Status |
|--------|-------------|--------|
| **Home** | Landing page with stats and quick actions | ✅ Complete |
| **Donor Registration** | Register with photo, location, and details | ✅ Complete |
| **Donor Search** | Search and filter donors with contact options | ✅ Complete |
| **Blood Requests** | Post urgent blood needs | ✅ Complete |
| **Requests List** | View and respond to active requests | ✅ Complete |
| **Admin Panel** | Dashboard, analytics, and data management | ✅ Complete |

📋 **Full Features List**: See [FEATURES.md](FEATURES.md)

---

## 🌍 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

**Detailed deployment guide**: [SETUP.md#deployment](SETUP.md#4️⃣-deployment-to-vercel-free-hosting)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 💖 Acknowledgments

- Built with ❤️ for the community
- Inspired by the need to make blood donation accessible
- Thanks to all open-source contributors

---

## 📞 Support

If you encounter any issues or have questions:

- 📧 Email: support@bloodlink.org (update this)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/blood-link/issues)
- 📖 Docs: [SETUP.md](SETUP.md) & [FEATURES.md](FEATURES.md)

---

## 🎯 Roadmap

- [x] Core donor and request management
- [x] Admin dashboard with analytics
- [x] Mobile-responsive design
- [x] WhatsApp/SMS integration
- [ ] Multi-language support (Bangla/English)
- [ ] Email notifications
- [ ] GPS-based donor search
- [ ] PWA support (offline access)
- [ ] OTP verification
- [ ] Blood bank integration

---

## ⭐ Show Your Support

If this project helped you, please give it a ⭐️ on GitHub!

---

<div align="center">

**Built to Save Lives 🩸**

Made with 💖 using Next.js, TypeScript, and Supabase

</div>
