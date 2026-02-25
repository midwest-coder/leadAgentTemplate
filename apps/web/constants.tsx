
import { Listing, ClientProfile, Lead, Appointment } from './types';

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    address: '1420 Larimer St, Denver, CO 80202',
    price: 925000,
    beds: 3,
    baths: 2.5,
    sqft: 2100,
    type: 'Townhouse',
    description: 'Stunning industrial-chic loft in the heart of historic Larimer Square. Features original brick walls, timber beams, and a private rooftop patio with mountain views.',
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800'],
    coordinates: { lat: 39.7478, lng: -105.0001 },
    status: 'Active',
    features: ['Rooftop Deck', 'Historic Lofts', 'Mountain Views'],
    yearBuilt: 1890,
    stories: 3
  },
  {
    id: '2',
    address: '2501 Washington St, Denver, CO 80205',
    price: 745000,
    beds: 4,
    baths: 3,
    sqft: 2450,
    type: 'House',
    description: 'Beautifully renovated Victorian home in Five Points. High ceilings, original woodwork, and a modern kitchen extension that opens to a lush garden.',
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'],
    coordinates: { lat: 39.7533, lng: -104.9779 },
    status: 'Active',
    features: ['Historic Charm', 'Chef\'s Kitchen', 'Garden'],
    yearBuilt: 1905,
    stories: 2
  },
  {
    id: '3',
    address: '88 Steele St, Denver, CO 80206',
    price: 3250000,
    beds: 4,
    baths: 5,
    sqft: 4800,
    type: 'Condo',
    description: 'Ultra-luxury penthouse in Cherry Creek North. Full-service building with concierge, private elevator access, and a massive wrap-around terrace.',
    images: ['https://images.unsplash.com/photo-1600607687940-4e2003e2095b?auto=format&fit=crop&q=80&w=800'],
    coordinates: { lat: 39.7190, lng: -104.9500 },
    status: 'Active',
    features: ['Penthouse', '24/7 Concierge', 'Private Elevator'],
    yearBuilt: 2022,
    stories: 1
  },
  {
    id: '4',
    address: '1100 Cherokee St, Denver, CO 80204',
    price: 595000,
    beds: 2,
    baths: 2,
    sqft: 1450,
    type: 'Condo',
    description: 'Modern art-district condo with floor-to-ceiling windows overlooking the Golden Triangle. Steps from the Denver Art Museum.',
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800'],
    coordinates: { lat: 39.7340, lng: -104.9915 },
    status: 'Active',
    features: ['City Views', 'Garage Parking', 'Walkable'],
    yearBuilt: 2018,
    stories: 1
  }
];

export const MOCK_CLIENTS: ClientProfile[] = [
  {
    id: 'c1',
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    phone: '(303) 555-0123',
    savedListings: ['1', '3'],
    inquiredListings: ['1'], // Initial inquiry
    budget: 950000,
    preferredArea: 'Cherry Creek',
    lastActive: '2 hours ago'
  },
  {
    id: 'c2',
    name: 'Michael Chen',
    email: 'm.chen@example.com',
    phone: '(720) 555-8899',
    savedListings: ['2'],
    inquiredListings: [],
    budget: 1500000,
    preferredArea: 'Lower Highland',
    lastActive: '1 day ago'
  }
];

export const MOCK_LEADS: Lead[] = [
  { id: 'l1', name: 'Robert Smith', score: 92, source: 'Zillow', interest: 'Luxury Condos', status: 'New' },
  { id: 'l2', name: 'Emily Davis', score: 85, source: 'Direct Search', interest: 'Modern Townhouses', status: 'Contacted' },
  { id: 'l3', name: 'James Wilson', score: 78, source: 'Referral', interest: 'Historic Homes', status: 'Qualified' }
];

// Helper to get today/tomorrow formatted for mocks
const getFutureDate = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt1',
    agentId: 'agent1',
    clientId: 'c1',
    clientName: 'Sarah Johnson',
    listingId: '1',
    propertyAddress: '1420 Larimer St',
    date: getFutureDate(0), // Today
    time: '14:00',
    type: 'Viewing',
    status: 'Confirmed'
  },
  {
    id: 'apt2',
    agentId: 'agent1',
    clientId: 'c2',
    clientName: 'Michael Chen',
    listingId: '2',
    propertyAddress: '2501 Washington St',
    date: getFutureDate(1), // Tomorrow
    time: '10:00',
    type: 'Viewing',
    status: 'Confirmed'
  },
  {
    id: 'apt3',
    agentId: 'agent1',
    clientId: 'c3',
    clientName: 'David Miller',
    propertyAddress: 'Office',
    date: getFutureDate(0),
    time: '16:00',
    type: 'Consultation',
    status: 'Pending'
  }
];
