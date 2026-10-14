// Raw service as returned by GET {APPOINTMENT_API_URL}/GetServiceListForApp
export interface ServiceResponse {
  id: number;
  serviceName: string;
  mrp: number;
  serviceDuration: number; // minutes, 0 when not set
  imagePath?: string;
}

// One bookable API service, e.g. "BALINESE 90'" (id 1)
export interface ServiceOption {
  id: number;
  duration: number; // minutes, 0 when not set
  price: number; // NPR
}

// API services grouped by treatment, e.g. "Balinese" with 60/90/120 min options
export interface Service {
  id: string;
  title: string;
  image?: string;
  options: ServiceOption[]; // sorted by duration
}
