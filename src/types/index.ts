export type AccommodationType = 'PG' | 'Room' | 'Hostel' | 'Homestay';
export type GenderPreference = 'Male' | 'Female' | 'Any';

export interface Property {
  id: string;
  name: string;
  type: AccommodationType;
  locality: string;
  landmark: string;
  rent: number;
  deposit: number;
  trustScore: number;
  safetyScore: number;
  commuteTime: string; // e.g. "15 mins"
  distance: number; // in km
  lat?: number;
  lng?: number;
  images: string[];
  amenities: string[];
  verified: boolean;
  foodIncluded: boolean;
  sharing: 'Single' | 'Double' | 'Triple' | 'Private';
  rules: string[];
  description: string;
  ownerId: string;
}

export interface Locality {
  id: string;
  name: string;
  image: string;
  avgRent: number;
  trustScore: number;
  safetyScore: number;
  commuteEstimate: string;
  transport: string[];
  foodPlaces: string[];
  summary: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userImage: string;
  rating: number;
  cleanliness: number;
  safety: number;
  ownerBehavior: number;
  comment: string;
  date: string;
  images?: string[];
  verified: boolean;
}

export interface VisitRequest {
  id: string;
  propertyId: string;
  propertyName: string;
  userId: string;
  userName: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Visited';
  moveInDate: string;
  occupation: string;
  budget: number;
  reason: string;
  tokenPaid: boolean;
  tokenRefunded?: boolean;
}
