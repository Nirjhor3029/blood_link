import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AlertCircle, Droplet, Heart, Search, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const stats = [
    { label: 'Registered Donors', value: '1,234+', icon: Users },
    { label: 'Lives Saved', value: '567+', icon: Heart },
    { label: 'Active Requests', value: '23', icon: AlertCircle },
    { label: 'Success Rate', value: '94%', icon: TrendingUp },
  ];

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <Droplet className="w-20 h-20 animate-pulse" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Blood. Save Lives.
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-red-100">
              Connect with blood donors in your area. Every donation counts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register-donor">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 w-full sm:w-auto">
                  Become a Donor
                </Button>
              </Link>
              <Link href="/donors">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-red-800 w-full sm:w-auto">
                  <Search className="w-5 h-5 mr-2" />
                  Find Donors
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <Icon className="w-8 h-8 mx-auto mb-2 text-red-600" />
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            How Can We Help You?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center hover:shadow-xl transition-shadow cursor-pointer">
              <Link href="/register-donor">
                <Users className="w-12 h-12 mx-auto mb-4 text-red-600" />
                <h3 className="text-xl font-bold mb-2">Register as Donor</h3>
                <p className="text-gray-600 mb-4">
                  Join our community of life-savers. Quick and easy registration.
                </p>
                <Button variant="outline" className="w-full">Get Started</Button>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow cursor-pointer">
              <Link href="/donors">
                <Search className="w-12 h-12 mx-auto mb-4 text-red-600" />
                <h3 className="text-xl font-bold mb-2">Search Donors</h3>
                <p className="text-gray-600 mb-4">
                  Find blood donors by blood group and location instantly.
                </p>
                <Button variant="outline" className="w-full">Search Now</Button>
              </Link>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow cursor-pointer">
              <Link href="/request-blood">
                <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-600" />
                <h3 className="text-xl font-bold mb-2">Request Blood</h3>
                <p className="text-gray-600 mb-4">
                  Post an urgent blood request and get help quickly.
                </p>
                <Button variant="outline" className="w-full">Post Request</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Blood Groups Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Available Blood Groups
          </h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {bloodGroups.map((group) => (
              <div
                key={group}
                className="bg-red-600 text-white px-6 py-4 rounded-lg font-bold text-xl hover:bg-red-700 transition cursor-pointer shadow-md"
              >
                {group}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="w-16 h-16 mx-auto mb-6 text-red-600" />
            <h2 className="text-3xl font-bold mb-6 text-gray-800">About BloodLink</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              BloodLink is a free platform connecting blood donors with those in urgent need.
              We believe that every person who needs blood should be able to find a donor quickly
              and easily. Our mission is to save lives by making blood donation accessible to everyone.
            </p>
            <div className="bg-red-50 border-l-4 border-red-600 p-6 text-left">
              <p className="text-gray-700 font-medium">
                <strong>Did you know?</strong> One blood donation can save up to three lives.
                By registering as a donor, you become a hero in someone's story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 text-red-100">
            Join thousands of donors and help save lives today.
          </p>
          <Link href="/register-donor">
            <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
              Register Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
