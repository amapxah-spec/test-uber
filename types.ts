
export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface RideOption {
  id: string;
  name: string;
  pricePerKm: number;
  image: string;
  description: string;
}

export interface Trip {
  id: string;
  date: string;
  from: string;
  to: string;
  price: number;
  status: 'completed' | 'canceled';
}

export enum AppScreen {
  HOME = 'home',
  ACTIVITY = 'activity',
  ACCOUNT = 'account',
  BOOKING = 'booking'
}
