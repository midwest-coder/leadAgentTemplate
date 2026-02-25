
export enum AppRole {
  CLIENT = 'CLIENT',
  AGENT = 'AGENT'
}

export interface Listing {
  id: string;
  address: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type: 'House' | 'Condo' | 'Townhouse' | 'Land';
  description: string;
  images: string[];
  coordinates: { lat: number; lng: number };
  status: 'Active' | 'Pending' | 'Sold';
  features: string[];
  yearBuilt: number;
  stories: number;
}

export interface Viewing {
  id: string;
  listingId: string;
  clientId: string;
  date: string;
  time: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface Appointment {
  id: string;
  agentId: string;
  clientId: string;
  clientName: string;
  listingId?: string;
  propertyAddress?: string; // Optional, for general consults
  date: string; // ISO Date String YYYY-MM-DD
  time: string; // HH:00 format
  type: 'Viewing' | 'Consultation' | 'Closing';
  status: 'Confirmed' | 'Pending' | 'Cancelled';
}

export interface ClientProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  savedListings: string[];
  inquiredListings?: string[]; // New field for inquiries
  budget: number;
  preferredArea: string;
  lastActive: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
}

export interface Lead {
  id: string;
  name: string;
  score: number;
  source: string;
  interest: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Closed';
}

export interface DaySchedule {
  active: boolean;
  start: string;
  end: string;
}

export interface SpecialDate {
  id: string;
  date: string; // ISO YYYY-MM-DD
  label: string;
  isOff: boolean;
  start?: string;
  end?: string;
}

export interface AgentAvailability {
  weekly: Record<string, DaySchedule>;
  specialDates: SpecialDate[];
}

// Added missing BillingProfile interface for SaaS multi-tenancy support
export interface BillingProfile {
  planName: string;
  initialFee: number;
  recurringFee: number;
  currency: string;
  startDate: string;
  nextPaymentDate: string;
  status: string;
}

// Added missing Tenant interface to define business entity structure
export interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  domain: string;
  primaryColor: string;
  secondaryColor: string;
  billing: BillingProfile;
  uiOverrides: Record<string, any>;
  createdAt: string;
  replier_api_key?: string;
}
