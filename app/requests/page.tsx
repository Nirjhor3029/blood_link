'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { supabase } from '@/lib/supabase';
import { formatDate, getSMSLink, getTelLink, getWhatsAppLink } from '@/lib/utils';
import { BloodRequest } from '@/types/database';
import { AlertCircle, Calendar, Clock, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export const dynamic = 'force-dynamic';

export default function ViewRequests() {
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'fulfilled'>('active');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('requests')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRequests(data || []);
    } catch (error) {
      console.error('Error fetching requests:', error);
      toast.error('Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  const filteredRequests = requests.filter(req => {
    if (filter === 'all') return true;
    return req.status === filter;
  });

  const shareRequest = (request: BloodRequest) => {
    const message = `🩸 URGENT BLOOD NEEDED!

Patient: ${request.patient_name}
Blood Group: ${request.blood_group}
Units: ${request.units_needed}
Hospital: ${request.hospital_name}
Location: ${request.district}
Needed By: ${request.needed_date}

Contact: ${request.contact_number}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Blood Request - BloodLink',
        text: message,
      });
    } else {
      navigator.clipboard.writeText(message);
      toast.success('Request details copied to clipboard!');
    }
  };

  const getUrgencyColor = (neededDate: string) => {
    const today = new Date();
    const needed = new Date(neededDate);
    const diffDays = Math.ceil((needed.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 1) return 'bg-red-600';
    if (diffDays <= 3) return 'bg-orange-600';
    return 'bg-yellow-600';
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-600" />
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Blood Requests</h1>
          <p className="text-gray-600">
            Help save lives by responding to urgent blood requests
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <Button
            variant={filter === 'active' ? 'primary' : 'outline'}
            onClick={() => setFilter('active')}
          >
            Active ({requests.filter(r => r.status === 'active').length})
          </Button>
          <Button
            variant={filter === 'fulfilled' ? 'primary' : 'outline'}
            onClick={() => setFilter('fulfilled')}
          >
            Fulfilled ({requests.filter(r => r.status === 'fulfilled').length})
          </Button>
          <Button
            variant={filter === 'all' ? 'primary' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All ({requests.length})
          </Button>
        </div>

        {/* Requests List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading requests...</p>
          </div>
        ) : filteredRequests.length === 0 ? (
          <Card className="text-center py-12">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Requests Found</h3>
            <p className="text-gray-600">
              {filter === 'active' 
                ? 'There are no active blood requests at the moment.' 
                : 'No requests in this category.'}
            </p>
          </Card>
        ) : (
          <div className="space-y-6">
            {filteredRequests.map((request) => (
              <Card key={request.id} className={`border-l-4 ${
                request.status === 'active' ? 'border-red-600' : 'border-gray-400'
              }`}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                  {/* Main Info */}
                  <div className="flex-1 mb-4 md:mb-0">
                    {/* Blood Group Badge */}
                    <div className="inline-block bg-red-600 text-white px-6 py-2 rounded-full font-bold text-2xl mb-4">
                      {request.blood_group}
                    </div>

                    {/* Status Badge */}
                    {request.status === 'fulfilled' && (
                      <span className="ml-4 inline-block bg-green-600 text-white px-4 py-1 rounded-full text-sm">
                        Fulfilled
                      </span>
                    )}

                    {/* Patient Info */}
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {request.patient_name}
                    </h3>

                    <div className="space-y-2 text-gray-600 mb-4">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-red-600" />
                        <span>{request.hospital_name}, {request.district}</span>
                      </div>

                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-red-600" />
                        <span>Needed by: <strong>{formatDate(request.needed_date)}</strong></span>
                      </div>

                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-red-600" />
                        <span>Units required: <strong>{request.units_needed}</strong></span>
                      </div>

                      {request.additional_message && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm italic">{request.additional_message}</p>
                        </div>
                      )}
                    </div>

                    {/* Urgency Indicator */}
                    <div className="flex items-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-white text-xs font-semibold ${getUrgencyColor(request.needed_date)}`}>
                        {new Date(request.needed_date) <= new Date() 
                          ? 'URGENT!' 
                          : `${Math.ceil((new Date(request.needed_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining`}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {request.status === 'active' && (
                    <div className="flex flex-col gap-2 md:ml-6">
                      <a href={getTelLink(request.contact_number)}>
                        <Button variant="primary" size="sm" className="w-full md:w-auto">
                          <Phone className="w-4 h-4 mr-2" />
                          Call Now
                        </Button>
                      </a>

                      <a href={getSMSLink(request.contact_number, `Hi, I can help with ${request.blood_group} blood for ${request.patient_name}`)}>
                        <Button variant="secondary" size="sm" className="w-full md:w-auto">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Send SMS
                        </Button>
                      </a>

                      <a
                        href={getWhatsAppLink(request.contact_number, `Hi, I saw your blood request for ${request.patient_name}. I can help with ${request.blood_group} blood.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="outline" size="sm" className="w-full md:w-auto">
                          WhatsApp
                        </Button>
                      </a>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => shareRequest(request)}
                        className="w-full md:w-auto"
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
                  Posted on {formatDate(request.created_at)}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
