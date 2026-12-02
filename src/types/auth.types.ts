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

// The member's current tier, from GetMemberDetails `scheme` (a tier id) + `cardExpireDate`
export interface MemberMembership {
  tierId: string;
  name: string;
  category?: string; // "Club Membership"
  subCategory?: string; // "Couple Membership"
  validityMonths: number;
  expiresOn?: string; // yyyy-MM-dd
}

export interface UserSession {
  memberId?: string; // IMS member id, e.g. "M336"
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  gender?: Gender;
  dob?: string; // yyyy-MM-dd
  membership?: MemberMembership; // undefined when the member has no tier
}
