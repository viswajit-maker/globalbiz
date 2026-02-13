
export enum UserStatus {
  UNVERIFIED = 'UNVERIFIED',
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

export enum BusinessCategory {
  MANUFACTURING = 'Manufacturing',
  EXPORTS = 'Exports',
  SERVICES = 'Services',
  LOGISTICS = 'Logistics',
  AGRITECH = 'AgriTech',
  TEXTILES = 'Textiles'
}

export interface BusinessUser {
  id: string;
  name: string;
  companyName: string;
  status: UserStatus;
  isPremium: boolean;
  isSustainable: boolean;
  industry: BusinessCategory;
  country: string;
  gstin?: string;
  rating: number;
  deliveryPerformance: number;
  preferredLanguage?: string;
}

export interface Listing {
  id: string;
  type: 'PRODUCT' | 'NEED';
  ownerId: string;
  title: string;
  description: string;
  category: BusinessCategory;
  priceRange: string;
  moq: string;
  leadTime: string;
  images: string[];
  sustainabilityScore: number;
  location: string;
  exportAvailability: boolean;
  certificateId?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
  translatedText?: string;
}

export interface Dispute {
  id: string;
  buyerId: string;
  sellerId: string;
  listingId: string;
  reason: string;
  status: 'OPEN' | 'RESOLVED' | 'ESCALATED';
  createdAt: Date;
}

export interface PendingVerification {
  id: string;
  userId: string;
  companyName: string;
  documentType: string;
  documentUrl: string;
  submittedAt: Date;
}
