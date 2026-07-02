export interface Service {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  iconName: string; // Will map to Lucide icons dynamically
  category: 'restorative' | 'cosmetic' | 'preventive' | 'surgical' | 'orthodontics';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  avatarUrl: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'clinic' | 'equipment' | 'patients';
  imageUrl: string;
}

export interface AppointmentBooking {
  name: string;
  mobile: string;
  treatment: string;
  date: string;
  message: string;
}
