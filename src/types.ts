export interface BenefitProduct {
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  colorBg: string;
  colorText: string;
  accentColor: string;
  iconName: string;
  cardStyle: 'multicredito' | 'multidebito' | 'alimentacao' | 'cesta' | 'combustivel' | 'presente';
  patCompliant: boolean;
  idealFor: string;
  features: string[];
  highlight: string;
  tagline: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  companySize: string;
  metrics: string;
  avatar: string;
}

export interface CredenciadaPlace {
  id: string;
  name: string;
  category: 'alimentacao' | 'refeicao' | 'combustivel' | 'farmacia' | 'presente';
  address: string;
  distance: string;
  city: string;
  rating: number;
  acceptedCards: string[];
}

export interface CalculatorState {
  employees: number;
  mainGoal: string;
  selectedBenefits: string[];
  averageSalary: number;
}

export interface LeadFormData {
  name: string;
  company: string;
  employees: string;
  selectedBenefit: string;
  email: string;
  phone: string;
  notes?: string;
}
