import { adminDb } from './admin.config';

export interface AgentNote {
  text: string;
  authorId: string;
  updatedAt: string;
}

export interface Property {
  id: string; // The Firestore Document ID
  mls_id: string;
  organization_id: string; // Multi-tenant isolation boundary

  address: string;
  price: number;
  status: 'active' | 'pending' | 'sold';

  bedrooms: number | null;
  bathrooms: number | null;
  sqft: number | null;

  images: string[];

  // SaaS Specific Data: Ensures MLS sync doesn't overwrite agent annotations
  agent_notes: AgentNote[];

  createdAt: FirebaseFirestore.Timestamp;
  updatedAt: FirebaseFirestore.Timestamp;
}

// Helper to get strictly typed collection references
export const getPropertiesCollection = () => {
  return adminDb.collection('listings') as FirebaseFirestore.CollectionReference<Property>;
};
