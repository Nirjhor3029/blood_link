export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-';

export interface Database {
  public: {
    Tables: {
      donors: {
        Row: Donor;
        Insert: Omit<Donor, 'id' | 'created_at'>;
        Update: Partial<Omit<Donor, 'id' | 'created_at'>>;
      };
      requests: {
        Row: BloodRequest;
        Insert: Omit<BloodRequest, 'id' | 'created_at'>;
        Update: Partial<Omit<BloodRequest, 'id' | 'created_at'>>;
      };
    };
  };
}

export interface Donor {
  id: string;
  full_name: string;
  gender: 'Male' | 'Female' | 'Other';
  blood_group: BloodGroup;
  district: string;
  upazila?: string;
  address?: string;
  mobile_number: string;
  last_donation_date?: string;
  willing_to_donate: boolean;
  photo_url?: string;
  available: boolean;
  created_at: string;
}

export interface BloodRequest {
  id: string;
  patient_name: string;
  blood_group: BloodGroup;
  units_needed: number;
  hospital_name: string;
  district: string;
  upazila?: string;
  contact_number: string;
  needed_date: string;
  additional_message?: string;
  status: 'active' | 'fulfilled' | 'closed';
  created_at: string;
}

export interface DashboardStats {
  totalDonors: number;
  activeRequests: number;
  fulfilledRequests: number;
  bloodGroupDistribution: {
    bloodGroup: BloodGroup;
    count: number;
  }[];
}
