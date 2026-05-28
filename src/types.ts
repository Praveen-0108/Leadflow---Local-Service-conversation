export type NicheId = 'hvac' | 'plumbing' | 'electrical';

export interface NicheConfig {
  id: NicheId;
  businessName: string;
  tagline: string;
  valueProp: string;
  primaryColor: string; // Tailwind class equivalent or raw hex
  accentColor: string;
  heroBgClass: string;
  phoneNumber: string;
  guaranteeText: string;
  ratingScore: string;
  reviewCount: number;
  featuredServices: {
    id: string;
    title: string;
    description: string;
    priceStart: number;
    benefits: string[];
    iconName: string;
  }[];
  trustPoints: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface LeadSubmission {
  id: string;
  timestamp: string;
  nicheId: NicheId;
  name: string;
  phone: string;
  email: string;
  zipCode: string;
  serviceType: string;
  message?: string;
  isSimulated: boolean;
  score: number; // Conversion scorecard out of 100
  feedback: string[];
}

export type ActivePage = 'home' | 'service' | 'contact' | 'analytics';

export interface CROAnnotation {
  id: string;
  selectorId: string;
  title: string;
  description: string;
  type: 'urgency' | 'trust' | 'friction' | 'clarity' | 'social-proof';
  impactScore: '+10%' | '+15%' | '+20%' | '+25%';
}
