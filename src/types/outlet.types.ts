// Raw outlet as returned by GET {APPOINTMENT_API_URL}/getOutlet
export interface OutletResponse {
  branchId: string;
  branchName: string;
  address?: string;
  phone?: string;
  email?: string;
  dbId?: string;
  imageUrl?: string;
}

export interface Outlet {
  id: string; // branch code, e.g. "TSK"
  name: string; // short display name, e.g. "Kupondole"
  fullName: string; // branchName as sent by the API
  address?: string;
  phone?: string;
  email?: string;
  imageUrl?: string;
}
