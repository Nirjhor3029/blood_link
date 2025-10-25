'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { BLOOD_GROUPS, DISTRICTS } from '@/lib/constants';
import { supabase } from '@/lib/supabase';
import { canDonateBlood, formatDate, getSMSLink, getTelLink, getWhatsAppLink } from '@/lib/utils';
import { Donor } from '@/types/database';
import { Calendar, Filter, MapPin, MessageCircle, Phone, Search, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export const dynamic = 'force-dynamic';

export default function FindDonors() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [filteredDonors, setFilteredDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  const [filters, setFilters] = useState({
    blood_group: '',
    district: '',
    available_only: true,
    search_name: '',
  });

  useEffect(() => {
    fetchDonors();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [donors, filters]);

  const fetchDonors = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('donors')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDonors(data || []);
    } catch (error) {
      console.error('Error fetching donors:', error);
      toast.error('Failed to load donors');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...donors];

    if (filters.blood_group) {
      filtered = filtered.filter(d => d.blood_group === filters.blood_group);
    }

    if (filters.district) {
      filtered = filtered.filter(d => d.district === filters.district);
    }

    if (filters.available_only) {
      filtered = filtered.filter(d => 
        d.available && 
        d.willing_to_donate && 
        canDonateBlood(d.last_donation_date)
      );
    }

    if (filters.search_name) {
      filtered = filtered.filter(d => 
        d.full_name.toLowerCase().includes(filters.search_name.toLowerCase())
      );
    }

    setFilteredDonors(filtered);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const resetFilters = () => {
    setFilters({
      blood_group: '',
      district: '',
      available_only: true,
      search_name: '',
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Search className="w-16 h-16 mx-auto mb-4 text-red-600" />
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Find Blood Donors</h1>
          <p className="text-gray-600">
            Search for blood donors by blood group and location
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Search Filters</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="w-4 h-4 mr-2" />
              {showFilters ? 'Hide' : 'Show'} Filters
            </Button>
          </div>

          {showFilters && (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Select
                  label="Blood Group"
                  name="blood_group"
                  value={filters.blood_group}
                  onChange={handleFilterChange}
                  options={[
                    { value: '', label: 'All Blood Groups' },
                    ...BLOOD_GROUPS.map(bg => ({ value: bg, label: bg }))
                  ]}
                />

                <Select
                  label="District"
                  name="district"
                  value={filters.district}
                  onChange={handleFilterChange}
                  options={[
                    { value: '', label: 'All Districts' },
                    ...DISTRICTS.map(d => ({ value: d, label: d }))
                  ]}
                />
              </div>

              <Input
                label="Search by Name"
                name="search_name"
                value={filters.search_name}
                onChange={handleFilterChange}
                placeholder="Enter donor name"
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="available_only"
                    name="available_only"
                    checked={filters.available_only}
                    onChange={handleFilterChange}
                    className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                  />
                  <label htmlFor="available_only" className="ml-2 text-gray-700">
                    Show only available donors
                  </label>
                </div>

                <Button variant="outline" size="sm" onClick={resetFilters}>
                  Reset Filters
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Found <strong className="text-red-600">{filteredDonors.length}</strong> donor(s)
          </p>
        </div>

        {/* Donors List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading donors...</p>
          </div>
        ) : filteredDonors.length === 0 ? (
          <Card className="text-center py-12">
            <User className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Donors Found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your filters or check back later
            </p>
            <Button variant="outline" onClick={resetFilters}>
              Clear Filters
            </Button>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDonors.map((donor) => (
              <Card key={donor.id} className="hover:shadow-xl transition-shadow">
                {/* Photo */}
                <div className="flex justify-center mb-4">
                  {donor.photo_url ? (
                    <img
                      src={donor.photo_url}
                      alt={donor.full_name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-red-600"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center border-4 border-red-600">
                      <User className="w-12 h-12 text-red-600" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{donor.full_name}</h3>
                  <div className="inline-block bg-red-600 text-white px-4 py-1 rounded-full font-bold text-lg mt-2">
                    {donor.blood_group}
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-red-600" />
                    <span>{donor.district}{donor.upazila && `, ${donor.upazila}`}</span>
                  </div>
                  
                  {donor.last_donation_date && (
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-red-600" />
                      <span>Last donation: {formatDate(donor.last_donation_date)}</span>
                    </div>
                  )}

                  <div className="flex items-center">
                    <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                      canDonateBlood(donor.last_donation_date) ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></span>
                    <span className="text-xs">
                      {canDonateBlood(donor.last_donation_date) 
                        ? 'Available to donate' 
                        : 'Recently donated'}
                    </span>
                  </div>
                </div>

                {/* Contact Buttons */}
                <div className="flex gap-2">
                  <a
                    href={getTelLink(donor.mobile_number)}
                    className="flex-1"
                  >
                    <Button variant="primary" size="sm" className="w-full">
                      <Phone className="w-4 h-4 mr-1" />
                      Call
                    </Button>
                  </a>
                  
                  <a
                    href={getSMSLink(donor.mobile_number, `Hi ${donor.full_name}, I need ${donor.blood_group} blood. Can you help?`)}
                    className="flex-1"
                  >
                    <Button variant="secondary" size="sm" className="w-full">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      SMS
                    </Button>
                  </a>
                  
                  <a
                    href={getWhatsAppLink(donor.mobile_number, `Hi ${donor.full_name}, I need ${donor.blood_group} blood. Can you help?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button variant="outline" size="sm" className="w-full">
                      WhatsApp
                    </Button>
                  </a>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
