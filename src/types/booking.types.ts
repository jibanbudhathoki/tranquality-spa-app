export interface Booking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  locationId: string;
  locationName: string;
  serviceId: string;
  serviceTitle: string;
  servicePrice: number;
  date: string;
  timeSlot: string;
  notes?: string;
  status: 'Confirmed' | 'Completed' | 'Pending';
  createdAt: string;
}

export interface CreateBookingPayload {
  fullName: string;
  email: string;
  phone: string;
  locationId: string;
  locationName: string;
  serviceId: string;
  serviceTitle: string;
  servicePrice: number;
  date: string;
  timeSlot: string;
  notes?: string;
}
