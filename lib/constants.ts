import { BloodGroup } from '@/types/database';

export const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

export const DISTRICTS = [
  'Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 'Barisal', 'Sylhet', 'Rangpur', 'Mymensingh',
  'Comilla', 'Gazipur', 'Narayanganj', 'Narsingdi', 'Tangail', 'Jamalpur', 'Sherpur',
  'Netrokona', 'Kishoreganj', 'Manikganj', 'Munshiganj', 'Faridpur', 'Gopalganj',
  'Madaripur', 'Rajbari', 'Shariatpur', 'Cox\'s Bazar', 'Feni', 'Noakhali', 'Lakshmipur',
  'Chandpur', 'Brahmanbaria', 'Rangamati', 'Bandarban', 'Khagrachari', 'Bogra', 'Pabna',
  'Sirajganj', 'Natore', 'Naogaon', 'Chapainawabganj', 'Joypurhat', 'Jessore', 'Satkhira',
  'Kushtia', 'Chuadanga', 'Meherpur', 'Narail', 'Magura', 'Jhenaidah', 'Bagerhat',
  'Pirojpur', 'Jhalokati', 'Patuakhali', 'Barguna', 'Bhola', 'Sunamganj', 'Habiganj',
  'Moulvibazar', 'Dinajpur', 'Thakurgaon', 'Panchagarh', 'Nilphamari', 'Lalmonirhat',
  'Kurigram', 'Gaibandha'
];

export const GENDERS = ['Male', 'Female', 'Other'] as const;
