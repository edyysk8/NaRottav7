export type User = {
  id: string;
  fullName?: string;
  email: string;
  role: string;
};

export type Driver = {
  id: string;
  fullName: string;
  email: string;
  isApproved: boolean;
  isOnline: boolean;
};

export type Ride = {
  id: string;
  passenger_id?: string;
  driver_id?: string;
  status: string;
  estimated_price?: number;
  final_price?: number;
};
