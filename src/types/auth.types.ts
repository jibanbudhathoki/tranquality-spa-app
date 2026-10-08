export interface UserSession {
  fullName: string;
  email: string;
  phone: string;
  memberId?: string;
  membershipType?: string;
  membershipExpiry?: string;
}

export interface LoginPayload {
  phone: string;
  password: string;
}

export interface SignupPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}
