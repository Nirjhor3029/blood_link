import { Heart, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <Heart className="w-5 h-5 mr-2 text-red-500" />
              BloodLink
            </h3>
            <p className="text-gray-400 text-sm">
              Connecting blood donors with those in need. Save lives by registering as a donor
              or finding donors in your area.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/donors" className="text-gray-400 hover:text-white transition">
                  Find Donors
                </Link>
              </li>
              <li>
                <Link href="/register-donor" className="text-gray-400 hover:text-white transition">
                  Become a Donor
                </Link>
              </li>
              <li>
                <Link href="/request-blood" className="text-gray-400 hover:text-white transition">
                  Request Blood
                </Link>
              </li>
              <li>
                <Link href="/requests" className="text-gray-400 hover:text-white transition">
                  View Requests
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                info@bloodlink.org
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                +880-1XXX-XXXXXX
              </li>
              <li className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Bangladesh
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} BloodLink. All rights reserved. Built to save lives.</p>
        </div>
      </div>
    </footer>
  );
}
