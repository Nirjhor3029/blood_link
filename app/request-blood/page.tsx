'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { BLOOD_GROUPS, DISTRICTS } from '@/lib/constants';
import { supabase } from '@/lib/supabase';
import { AlertCircle, CheckCircle, Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function RequestBlood() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    patient_name: '',
    blood_group: 'A+',
    units_needed: 1,
    hospital_name: '',
    district: '',
    upazila: '',
    contact_number: '',
    needed_date: '',
    additional_message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate required fields
      if (!formData.patient_name || !formData.hospital_name || !formData.district || 
          !formData.contact_number || !formData.needed_date) {
        toast.error('Please fill in all required fields');
        setLoading(false);
        return;
      }

      // Validate phone number
      const phoneRegex = /^(\+?880|0)?1[3-9]\d{8}$/;
      if (!phoneRegex.test(formData.contact_number)) {
        toast.error('Please enter a valid Bangladeshi mobile number');
        setLoading(false);
        return;
      }

      // Insert blood request
      const { error } = await supabase
        .from('requests')
        .insert({
          patient_name: formData.patient_name,
          blood_group: formData.blood_group,
          units_needed: Number(formData.units_needed),
          hospital_name: formData.hospital_name,
          district: formData.district,
          upazila: formData.upazila || null,
          contact_number: formData.contact_number,
          needed_date: formData.needed_date,
          additional_message: formData.additional_message || null,
          status: 'active',
        } as any);

      if (error) throw error;

      toast.success('🩸 Blood request posted successfully!');
      
      // Reset form
      setFormData({
        patient_name: '',
        blood_group: 'A+',
        units_needed: 1,
        hospital_name: '',
        district: '',
        upazila: '',
        contact_number: '',
        needed_date: '',
        additional_message: '',
      });

      // Redirect to requests page
      setTimeout(() => {
        router.push('/requests');
      }, 2000);

    } catch (error) {
      console.error('Error posting request:', error);
      toast.error('Failed to post request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <AlertCircle className="w-16 h-16 mx-auto mb-4 text-red-600" />
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Request Blood</h1>
          <p className="text-gray-600">
            Post an urgent blood request and connect with donors in your area
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Patient Information */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Patient Information</h2>
              <div className="space-y-4">
                <Input
                  label="Patient Name"
                  name="patient_name"
                  value={formData.patient_name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter patient's full name"
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <Select
                    label="Blood Group Required"
                    name="blood_group"
                    value={formData.blood_group}
                    onChange={handleInputChange}
                    required
                    options={BLOOD_GROUPS.map(bg => ({ value: bg, label: bg }))}
                  />

                  <Input
                    label="Units Needed"
                    name="units_needed"
                    type="number"
                    min="1"
                    max="10"
                    value={formData.units_needed}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Location Information */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Location</h2>
              <div className="space-y-4">
                <Input
                  label="Hospital Name"
                  name="hospital_name"
                  value={formData.hospital_name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter hospital name"
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <Select
                    label="District"
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    required
                    options={[
                      { value: '', label: 'Select District' },
                      ...DISTRICTS.map(d => ({ value: d, label: d }))
                    ]}
                  />

                  <Input
                    label="Upazila / City"
                    name="upazila"
                    value={formData.upazila}
                    onChange={handleInputChange}
                    placeholder="e.g., Mirpur"
                  />
                </div>
              </div>
            </div>

            {/* Contact & Urgency */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Contact & Urgency</h2>
              <div className="space-y-4">
                <Input
                  label="Contact Number"
                  name="contact_number"
                  type="tel"
                  value={formData.contact_number}
                  onChange={handleInputChange}
                  required
                  placeholder="+880 1XXX-XXXXXX"
                />

                <Input
                  label="Blood Needed By"
                  name="needed_date"
                  type="date"
                  value={formData.needed_date}
                  onChange={handleInputChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    name="additional_message"
                    value={formData.additional_message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition"
                    placeholder="Any additional details about the urgency or special requirements..."
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading ? (
                  'Posting Request...'
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Post Blood Request
                  </>
                )}
              </Button>
            </div>
          </form>
        </Card>

        {/* Info Box */}
        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-600 p-4">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> Your request will be visible to all donors. 
            Please ensure your contact information is correct so donors can reach you.
          </p>
        </div>

        {/* Help Section */}
        <Card className="mt-6 bg-red-50">
          <div className="flex items-start">
            <Heart className="w-8 h-8 text-red-600 mr-4 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Emergency Tips</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Contact multiple donors to increase your chances</li>
                <li>• Verify blood group compatibility before accepting</li>
                <li>• Ensure donor is healthy and eligible to donate</li>
                <li>• All donations should be done at certified blood banks</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
