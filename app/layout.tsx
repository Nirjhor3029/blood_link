import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from 'react-hot-toast';
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BloodLink - Find Blood Donors & Save Lives",
  description: "Connect with blood donors in Bangladesh. Register as a donor, search for donors by blood group and location, or post urgent blood requests.",
  keywords: ['blood donation', 'blood donor', 'find blood', 'Bangladesh', 'emergency blood'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased flex flex-col min-h-screen bg-gray-50`}>
        <Navigation />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
