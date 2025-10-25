'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { BLOOD_GROUPS, DISTRICTS, GENDERS } from '@/lib/constants';
import { supabase } from '@/lib/supabase';
import { CheckCircle, Upload, UserPlus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function RegisterDonor() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    full_name: '',
    gender: 'Male',
    blood_group: 'A+',
    district: '',
    upazila: '',
    address: '',
    mobile_number: '',
    last_donation_date: '',
    willing_to_donate: true,
    photo_file: null as File | null,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, photo_file: file }));
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadPhoto = async (file: File): Promise<string | null> => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `donor-photos/${fileName}`;

      const { error } = await supabase.storage
        .from('photos')
        .upload(filePath, file);

      if (error) throw error;

      const { data } = supabase.storage
        .from('photos')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error('Error uploading photo:', error);
      return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate required fields
      if (!formData.full_name || !formData.district || !formData.mobile_number) {
        toast.error('Please fill in all required fields');
        setLoading(false);
        return;
      }

      // Validate phone number (basic)
      const phoneRegex = /^(\+?880|0)?1[3-9]\d{8}$/;
      if (!phoneRegex.test(formData.mobile_number)) {
        toast.error('Please enter a valid Bangladeshi mobile number');
        setLoading(false);
        return;
      }

      // Upload photo if provided
      let photoUrl = null;
      if (formData.photo_file) {
        photoUrl = await uploadPhoto(formData.photo_file);
      }

      // Insert donor data
      const { error } = await supabase
        .from('donors')
        .insert({
          full_name: formData.full_name,
          gender: formData.gender as 'Male' | 'Female' | 'Other',
          blood_group: formData.blood_group,
          district: formData.district,
          upazila: formData.upazila || null,
          address: formData.address || null,
          mobile_number: formData.mobile_number,
          last_donation_date: formData.last_donation_date || null,
          willing_to_donate: formData.willing_to_donate,
          photo_url: photoUrl,
          available: true,
        } as any);

      if (error) throw error;

      toast.success('🎉 Thank you for registering as a donor!');
      
      // Reset form
      setFormData({
        full_name: '',
        gender: 'Male',
        blood_group: 'A+',
        district: '',
        upazila: '',
        address: '',
        mobile_number: '',
        last_donation_date: '',
        willing_to_donate: true,
        photo_file: null,
      });
      setPhotoPreview(null);

      // Redirect to donors page after 2 seconds
      setTimeout(() => {
        router.push('/donors');
      }, 2000);

    } catch (error) {
      console.error('Error registering donor:', error);
      toast.error('Failed to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <UserPlus className="w-16 h-16 mx-auto mb-4 text-red-600" />
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Become a Donor</h1>
          <p className="text-gray-600">
            Join our community of life-savers. Your information will help connect you with those in need.
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Personal Information</h2>
              <div className="space-y-4">
                <Input
                  label="Full Name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your full name"
                />

                <Select
                  label="Gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  required
                  options={[
                    { value: '', label: 'Select Gender' },
                    ...GENDERS.map(g => ({ value: g, label: g }))
                  ]}
                />

                <Select
                  label="Blood Group"
                  name="blood_group"
                  value={formData.blood_group}
                  onChange={handleInputChange}
                  required
                  options={BLOOD_GROUPS.map(bg => ({ value: bg, label: bg }))}
                />
              </div>
            </div>

            {/* Location Information */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Location</h2>
              <div className="space-y-4">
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
                  placeholder="e.g., Mirpur, Mohammadpur"
                />

                <Input
                  label="Full Address (Optional)"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Your detailed address"
                />
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Contact</h2>
              <Input
                label="Mobile Number"
                name="mobile_number"
                type="tel"
                value={formData.mobile_number}
                onChange={handleInputChange}
                required
                placeholder="+880 1XXX-XXXXXX"
              />
            </div>

            {/* Donation Information */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Donation Details</h2>
              <div className="space-y-4">
                <Input
                  label="Last Donation Date (Optional)"
                  name="last_donation_date"
                  type="date"
                  value={formData.last_donation_date}
                  onChange={handleInputChange}
                />

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="willing_to_donate"
                    name="willing_to_donate"
                    checked={formData.willing_to_donate}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                  />
                  <label htmlFor="willing_to_donate" className="ml-2 text-gray-700">
                    I am willing to donate blood when needed
                  </label>
                </div>
              </div>
            </div>

            {/* Photo Upload */}
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Photo (Optional)</h2>
              <div className="flex flex-col items-center">
                {photoPreview ? (
                  <div className="mb-4">
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="w-32 h-32 rounded-full object-cover border-4 border-red-600"
                    />
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                    <Upload className="w-12 h-12 text-gray-400" />
                  </div>
                )}
                
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                  id="photo-upload"
                />
                <label htmlFor="photo-upload">
                  <Button type="button" variant="outline" size="sm" onClick={() => document.getElementById('photo-upload')?.click()}>
                    Upload Photo
                  </Button>
                </label>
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
                  'Registering...'
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Register as Donor
                  </>
                )}
              </Button>
            </div>
          </form>
        </Card>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-600 p-4">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> You can donate blood every 3 months (90 days). 
            By registering, you help save lives in your community.
          </p>
        </div>
      </div>
    </div>
  );
}
