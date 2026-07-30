export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  suggestsForm?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  icon: string;
  deliverables: string[];
  kpis: string[];
  color: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  badge?: string;
  popular?: boolean;
  tagline: string;
  features: string[];
  recommendedFor: string;
  ctaText: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  niche: string;
  location: string;
  metricLabel: string;
  metricValue: string;
  timeframe: string;
  description: string;
  image: string;
  quote: string;
  authorRole: string;
  platforms: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  handle: string;
  service: string;
  budget: string;
  message: string;
}

export interface AuditData {
  summary: string;
  recommendations: string[];
  videoIdeas: string[];
  adStrategy: string;
  ctaText: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'instagram' | 'reels' | 'studio' | 'ads';
  categoryLabel: string;
  image: string;
  clientOrBrand: string;
  metrics?: string;
  likes?: string;
  views?: string;
  description: string;
  aspectRatio?: 'square' | 'vertical' | 'landscape';
}
