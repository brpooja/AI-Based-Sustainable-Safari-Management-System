
export interface SafariOption {
  id: string;
  name: string;
  price: number;
  type: 'Jeep' | 'Canter' | 'Elephant' | 'Boat';
  capacity: number;
  description: string;
}

export interface NearbyActivity {
  name: string;
  type: string;
  distance: string;
  description: string;
}

export interface Sanctuary {
  id: string;
  name: string;
  state: string;
  description: string;
  imageUrl: string;
  bestTimeToVisit: string;
  timings: string;
  entryFee: {
    indian: number;
    foreigner: number;
  };
  safariOptions: SafariOption[];
  nearbyActivities: NearbyActivity[];
  accommodations: Accommodation[];
  restaurants: Restaurant[];
  officialWebsite: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Accommodation {
  name: string;
  type: string;
  isGreen: boolean;
  priceRange: string;
  imageUrl: string;
}

export interface Restaurant {
  name: string;
  cuisine: string;
  rating: number;
}

export interface Visitor {
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  idType: number; // 1: Aadhar, 2: Voter ID, 3: Passport
  idNumber: string;
}

export interface Booking {
  id: string;
  sanctuaryId: string;
  sanctuaryName: string;
  date: string;
  safariId: string;
  safariName: string;
  visitors: Visitor[];
  totalAmount: number;
  contribution: number;
  status: 'Confirmed' | 'Cancelled';
  email: string;
  bookedAt: string;
  donateToEcoFund?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  age: number;
  location: string;
}

export interface StateImpact {
  state: string;
  forestCover: number; // in sq km
  rangerFund: number; // in Crores INR
  wildlifeDensity: number; // index
  carbonSequestration: number; // in tonnes
}
