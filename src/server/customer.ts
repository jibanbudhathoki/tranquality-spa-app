import 'server-only';

import { Gender, MemberDetails, MemberMembership, UserSession } from '@/types/auth.types';
import { ChangePasswordSchema, LoginSchema, SignupSchema, VerifySignupSchema } from '@/schemas/auth.schema';
import { ApiError } from './http';
import { getCompanyId, memberFetch } from './member-service';
import { getMembershipTiers } from './memberships';

const GENDERS: Gender[] = ['male', 'female', 'other'];

// IMS sends dates as "M/D/YYYY" (or an ISO string), with year 1 meaning "not set"
function parseMemberDate(value?: string | null): string | undefined {
  if (!value) return undefined;
  const us = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  const iso = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const [year, month, day] = us ? [us[3], us[1], us[2]] : iso ? [iso[1], iso[2], iso[3]] : [];
  if (!year || !month || !day || Number(year) < 1900) return undefined;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

export function mapMember(raw: MemberDetails): UserSession {
  const firstName = raw.fname?.trim() ?? '';
  const lastName = raw.lname?.trim() ?? '';
  const sex = raw.sex?.trim().toLowerCase() as Gender | undefined;
  return {
    memberId: raw.memid ?? undefined,
    firstName,
    lastName,
    fullName: [firstName, lastName].filter(Boolean).join(' '),
    email: raw.email ?? '',
    phone: raw.mob ?? '',
    gender: sex && GENDERS.includes(sex) ? sex : undefined,
    dob: parseMemberDate(raw.dob),
  };
}

// POST /getLogin { mobile, Password, mode: "LOGIN", companyid } -> result.token ("Bearer eyJ...")
export async function loginCustomer({ phone, password }: LoginSchema): Promise<string> {
  const response = await memberFetch<{ memid: string; token: string }>('/getLogin', {
    method: 'POST',
    cache: 'no-store',
    json: { mobile: phone, Password: password, mode: 'LOGIN', companyid: getCompanyId() },
  });
  const token = response.result?.token?.replace(/^Bearer\s+/i, '');
  if (!token) throw new ApiError('Member API /getLogin returned no token');
  return token;
}

// Step 1: POST /registerMember. IMS checks the details and sends an OTP (by SMS or email; not confirmed which);
// the member is only created once the OTP is validated. Calling it again resends the OTP.
export async function startRegistration(input: SignupSchema): Promise<void> {
  await memberFetch<string>(`/registerMember?companyid=${encodeURIComponent(getCompanyId())}`, {
    method: 'POST',
    cache: 'no-store',
    json: {
      fname: input.firstName,
      lname: input.lastName,
      email: input.email,
      mob: input.phone,
      // Postman sends "Male" and "1990-11-20"; GetMemberDetails returns sex lower-cased
      sex: input.gender ? input.gender[0].toUpperCase() + input.gender.slice(1) : undefined,
      dob: input.dob,
      pwd: input.password,
      mode: 'add',
    },
  });
}

// Step 2: POST /OtpValidation creates the member, then log in to get a token.
export async function completeRegistration(input: VerifySignupSchema): Promise<string> {
  await memberFetch<string>(`/OtpValidation?companyid=${encodeURIComponent(getCompanyId())}`, {
    method: 'POST',
    cache: 'no-store',
    json: {
      otp: input.otp,
      mobile: input.phone,
      email: input.email,
      deviceToken: 'web',
      companyid: '',
      mode: 'add',
      memId: '',
    },
  });
  return loginCustomer({ phone: input.phone, password: input.password });
}

// `scheme` looks like a tier id ("SchemeA", "MemType005"); matched against the tier list by id, then by name.
// Unknown values (and the "SchemeN" placeholder, which isn't in the list) mean no membership.
// Logged once until the mapping is confirmed against a member with a tier.
let schemeLogged = false;
async function resolveMembership(raw: MemberDetails): Promise<MemberMembership | undefined> {
  const scheme = raw.scheme?.trim();
  if (!schemeLogged && scheme) {
    schemeLogged = true;
    console.info('[member] GetMemberDetails scheme:', JSON.stringify(raw.scheme), 'cardExpireDate:', JSON.stringify(raw.cardExpireDate));
  }
  if (!scheme) return undefined;
  const tiers = await getMembershipTiers();
  const tier =
    tiers.find((t) => t.id.toLowerCase() === scheme.toLowerCase()) ??
    tiers.find((t) => t.name.toLowerCase() === scheme.toLowerCase());
  if (!tier) return undefined;
  return {
    tierId: tier.id,
    name: tier.name,
    category: tier.category,
    subCategory: tier.subCategory,
    validityMonths: tier.validityMonths,
    expiresOn: parseMemberDate(raw.cardExpireDate),
  };
}

// GET /GetMemberDetails with the member's Bearer token
export async function getCustomerProfile(token: string): Promise<UserSession> {
  const response = await memberFetch<MemberDetails>('/GetMemberDetails', { token, cache: 'no-store' });
  return { ...mapMember(response.result), membership: await resolveMembership(response.result) };
}

// The member id (memid, e.g. "M336") of the logged-in member, or undefined when logged out or unknown.
// Used where IMS wants a customerId in the body (getTimeSlotForService).
export async function getSessionMemberId(token: string | undefined): Promise<string | undefined> {
  if (!token) return undefined;
  try {
    return (await getCustomerProfile(token)).memberId;
  } catch {
    return undefined;
  }
}

// POST /ChangePassword { oldPassword, newPassword } with the member's Bearer token
export async function changeCustomerPassword(token: string, input: ChangePasswordSchema): Promise<void> {
  await memberFetch<string>('/ChangePassword', {
    method: 'POST',
    cache: 'no-store',
    token,
    json: { oldPassword: input.currentPassword, newPassword: input.newPassword },
  });
}

// The IMS member API has no profile update or logout endpoint yet (see /api/auth/profile and /logout).

// Forgot password: IMS has no reset endpoint yet, so /account/forgot-password asks members to contact the spa.
