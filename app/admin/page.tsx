'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { supabase } from '@/lib/supabase';
import { BloodRequest, DashboardStats, Donor } from '@/types/database';
import { AlertCircle, CheckCircle, Lock, Trash2, TrendingUp, Users, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export const dynamic = 'force-dynamic';

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'donors' | 'requests'>('dashboard');
  
  const [stats, setStats] = useState<DashboardStats>({
    totalDonors: 0,
    activeRequests: 0,
    fulfilledRequests: 0,
    bloodGroupDistribution: [],
  });
  
  const [donors, setDonors] = useState<Donor[]>([]);
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [loading, setLoading] = useState(false);

  const COLORS = ['#DC2626', '#EA580C', '#D97706', '#65A30D', '#059669', '#0891B2', '#2563EB', '#7C3AED'];

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated, activeTab]);

  const handleLogin = () => {
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';
    if (password === adminPassword) {
      setIsAuthenticated(true);
      toast.success('Welcome, Admin!');
    } else {
      toast.error('Invalid password');
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch donors
      const { data: donorsData } = await supabase
        .from('donors')
        .select('*')
        .order('created_at', { ascending: false });

      // Fetch requests
      const { data: requestsData } = await supabase
        .from('requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (donorsData) setDonors(donorsData as Donor[]);
      if (requestsData) setRequests(requestsData as BloodRequest[]);

      // Calculate stats
      if (donorsData && requestsData) {
        const typedDonors = donorsData as Donor[];
        const typedRequests = requestsData as BloodRequest[];
        
        const bloodGroupCounts = typedDonors.reduce((acc, donor) => {
          const existing = acc.find(item => item.bloodGroup === donor.blood_group);
          if (existing) {
            existing.count++;
          } else {
            acc.push({ bloodGroup: donor.blood_group, count: 1 });
          }
          return acc;
        }, [] as { bloodGroup: string; count: number }[]);

        setStats({
          totalDonors: typedDonors.length,
          activeRequests: typedRequests.filter(r => r.status === 'active').length,
          fulfilledRequests: typedRequests.filter(r => r.status === 'fulfilled').length,
          bloodGroupDistribution: bloodGroupCounts as any,
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const deleteDonor = async (id: string) => {
    if (!confirm('Are you sure you want to delete this donor?')) return;
    
    try {
      const { error } = await supabase
        .from('donors')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Donor deleted successfully');
      fetchData();
    } catch (error) {
      console.error('Error deleting donor:', error);
      toast.error('Failed to delete donor');
    }
  };

  const toggleDonorAvailability = async (donor: Donor) => {
    try {
      const { error } = await supabase
        .from('donors')
        .update({ available: !donor.available } as any)
        .eq('id', donor.id);

      if (error) throw error;
      toast.success(`Donor ${donor.available ? 'marked unavailable' : 'marked available'}`);
      fetchData();
    } catch (error) {
      console.error('Error updating donor:', error);
      toast.error('Failed to update donor');
    }
  };

  const updateRequestStatus = async (id: string, status: 'active' | 'fulfilled' | 'closed') => {
    try {
      const { error } = await supabase
        .from('requests')
        .update({ status } as any)
        .eq('id', id);

      if (error) throw error;
      toast.success(`Request marked as ${status}`);
      fetchData();
    } catch (error) {
      console.error('Error updating request:', error);
      toast.error('Failed to update request');
    }
  };

  const deleteRequest = async (id: string) => {
    if (!confirm('Are you sure you want to delete this request?')) return;
    
    try {
      const { error } = await supabase
        .from('requests')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Request deleted successfully');
      fetchData();
    } catch (error) {
      console.error('Error deleting request:', error);
      toast.error('Failed to delete request');
    }
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <Card className="max-w-md w-full">
          <div className="text-center mb-6">
            <Lock className="w-16 h-16 mx-auto mb-4 text-red-600" />
            <h1 className="text-3xl font-bold text-gray-800">Admin Login</h1>
            <p className="text-gray-600 mt-2">Enter password to access admin panel</p>
          </div>

          <div className="space-y-4">
            <Input
              type="password"
              label="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            />
            
            <Button onClick={handleLogin} className="w-full" size="lg">
              Login
            </Button>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg text-sm text-gray-600">
            <strong>Default password:</strong> admin123 (change in .env.local)
          </div>
        </Card>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Admin Dashboard</h1>
            <p className="text-gray-600">Manage donors and blood requests</p>
          </div>
          <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
            Logout
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'dashboard'
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('donors')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'donors'
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Donors ({donors.length})
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'requests'
                ? 'text-red-600 border-b-2 border-red-600'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Requests ({requests.length})
          </button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card>
                <Users className="w-8 h-8 text-red-600 mb-2" />
                <p className="text-3xl font-bold text-gray-800">{stats.totalDonors}</p>
                <p className="text-gray-600">Total Donors</p>
              </Card>

              <Card>
                <AlertCircle className="w-8 h-8 text-orange-600 mb-2" />
                <p className="text-3xl font-bold text-gray-800">{stats.activeRequests}</p>
                <p className="text-gray-600">Active Requests</p>
              </Card>

              <Card>
                <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
                <p className="text-3xl font-bold text-gray-800">{stats.fulfilledRequests}</p>
                <p className="text-gray-600">Fulfilled</p>
              </Card>

              <Card>
                <TrendingUp className="w-8 h-8 text-blue-600 mb-2" />
                <p className="text-3xl font-bold text-gray-800">
                  {stats.activeRequests + stats.fulfilledRequests > 0
                    ? Math.round((stats.fulfilledRequests / (stats.activeRequests + stats.fulfilledRequests)) * 100)
                    : 0}%
                </p>
                <p className="text-gray-600">Success Rate</p>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Bar Chart */}
              <Card>
                <h2 className="text-xl font-semibold mb-4">Blood Group Distribution</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={stats.bloodGroupDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="bloodGroup" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#DC2626" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Pie Chart */}
              <Card>
                <h2 className="text-xl font-semibold mb-4">Donors by Blood Group</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={stats.bloodGroupDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry: any) => `${entry.bloodGroup}: ${((entry.percent || 0) * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {stats.bloodGroupDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>
          </div>
        )}

        {/* Donors Tab */}
        {activeTab === 'donors' && (
          <div>
            <Card>
              <h2 className="text-xl font-semibold mb-4">Manage Donors</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Blood Group</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">District</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Mobile</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {donors.map((donor) => (
                      <tr key={donor.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm">{donor.full_name}</td>
                        <td className="px-4 py-3">
                          <span className="inline-block bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
                            {donor.blood_group}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">{donor.district}</td>
                        <td className="px-4 py-3 text-sm">{donor.mobile_number}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-block px-2 py-1 rounded text-xs ${
                            donor.available ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {donor.available ? 'Available' : 'Unavailable'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => toggleDonorAvailability(donor)}
                            >
                              {donor.available ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                            </Button>
                            <Button
                              size="sm"
                              variant="danger"
                              onClick={() => deleteDonor(donor.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* Requests Tab */}
        {activeTab === 'requests' && (
          <div>
            <Card>
              <h2 className="text-xl font-semibold mb-4">Manage Blood Requests</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Patient</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Blood Group</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Hospital</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Needed Date</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {requests.map((request) => (
                      <tr key={request.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm">{request.patient_name}</td>
                        <td className="px-4 py-3">
                          <span className="inline-block bg-red-600 text-white px-2 py-1 rounded text-xs font-bold">
                            {request.blood_group}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm">{request.hospital_name}</td>
                        <td className="px-4 py-3 text-sm">{request.needed_date}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-block px-2 py-1 rounded text-xs ${
                            request.status === 'active' ? 'bg-orange-100 text-orange-800' :
                            request.status === 'fulfilled' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {request.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            {request.status === 'active' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateRequestStatus(request.id, 'fulfilled')}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="danger"
                              onClick={() => deleteRequest(request.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
