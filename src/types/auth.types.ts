// Customer as returned by the CMS API (GET /profile).
// TODO: confirm the real shape; fields are taken from the profile update/registration requests.
export interface CmsCustomer {
  id?: number;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone_number?: string;
  gender?: number | string | null; // 1 = male, 2 = female, 3 = other
  dob?: string | null;
}

export type Gender = 'male' | 'female' | 'other';

export interface UserSession {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  gender?: Gender;
  dob?: string; // yyyy-MM-dd
}
