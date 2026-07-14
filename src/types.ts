export interface Medicine {
  id: string;
  name: string;
  category: string;
  type: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Equipment' | 'Supplements' | 'Vitamins' | 'Skin Care' | 'Baby Care' | 'Hygiene' | 'Orthopedic' | 'Diabetic';
  price: string;
  description: string;
  inStock: boolean;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
  icon: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  longDescription: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  role?: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface HealthTip {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: 'Store Front' | 'Shelves' | 'Products' | 'Medical Equipment' | 'Customers';
}
