export type UserRole = 'admin' | 'operator' | 'support' | 'driver' | 'passenger';

export type RideStatus =
  | 'requested'
  | 'searching'
  | 'assigned'
  | 'arriving'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export const RIDE_STATUS_FLOW: RideStatus[] = [
  'requested',
  'searching',
  'assigned',
  'arriving',
  'in_progress',
  'completed',
  'cancelled'
];
