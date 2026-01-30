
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
