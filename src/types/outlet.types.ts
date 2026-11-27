// Raw outlet as returned by GET {APPOINTMENT_API_URL}/getOutlet
export interface OutletResponse {
  branchId: string;
  branchName: string;
  address?: string;
  phone?: string;
  email?: string;
  dbId?: string;
  imageUrl?: string;
  Lat?: number | null;
  Lng?: number | null;
  SearchName?: string | null; // Google Maps listing name, e.g. "Tranquility Spa - The Soaltee Kathmandu"
  GMapsUrl?: string | null;
  ApplePlaceId?: string | null;
  CustomerViewableOutlet?: boolean | null; // missing on internal branches (head office, central)
}

export interface Outlet {
  id: string; // branch code, e.g. "TSK"
  name: string; // short display name, e.g. "Kupondole"
  fullName: string; // branchName as sent by the API
  address?: string;
  phone?: string;
  email?: string;
  imageUrl?: string; // 300x300 co-branded logo on white, not a photo
  venue?: string; // hotel or landmark from the Maps listing, e.g. "The Soaltee Kathmandu"
  lat?: number;
  lng?: number;
  mapsUrl?: string; // Google Maps place link
  customerViewable: boolean; // a spa customers can visit (false for head office / central); lat/lng may still be missing
}
