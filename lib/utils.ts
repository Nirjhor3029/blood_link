import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatPhoneNumber(phone: string): string {
  // Format: +880-XXXX-XXXXXX or keep as is
  return phone.replace(/(\+?\d{3})(\d{4})(\d{6})/, '$1-$2-$3');
}

export function getWhatsAppLink(phone: string, message: string = ''): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getSMSLink(phone: string, message: string = ''): string {
  return `sms:${phone}?body=${encodeURIComponent(message)}`;
}

export function getTelLink(phone: string): string {
  return `tel:${phone}`;
}

export function canDonateBlood(lastDonationDate: string | null | undefined): boolean {
  if (!lastDonationDate) return true;
  
  const lastDonation = new Date(lastDonationDate);
  const today = new Date();
  const daysDiff = Math.floor((today.getTime() - lastDonation.getTime()) / (1000 * 60 * 60 * 24));
  
  return daysDiff >= 90; // 90 days minimum gap
}

export function getDaysUntilCanDonate(lastDonationDate: string): number {
  const lastDonation = new Date(lastDonationDate);
  const today = new Date();
  const daysDiff = Math.floor((today.getTime() - lastDonation.getTime()) / (1000 * 60 * 60 * 24));
  
  return Math.max(0, 90 - daysDiff);
}
