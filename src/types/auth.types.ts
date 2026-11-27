// Member as returned by the IMS member API (GET /GetMemberDetails, `result`).
export interface MemberDetails {
  memid?: string; // e.g. "M336"
  fname?: string | null;
  lname?: string | null;
  email?: string | null;
  mob?: string | null;
  sex?: string | null; // "male" | "female" | ...
  dob?: string | null; // "M/D/YYYY"; "1/1/0001" when not set
  scheme?: string | null;
  cardExpireDate?: string | null;
  cardValue?: number | null;
}

export type Gender = 'male' | 'female' | 'other';

export interface UserSession {
  memberId?: string; // IMS member id, e.g. "M336"
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  gender?: Gender;
  dob?: string; // yyyy-MM-dd
}
