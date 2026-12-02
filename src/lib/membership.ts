import { differenceInCalendarDays, format, parseISO } from 'date-fns';
import { MemberMembership } from '@/types/auth.types';
import { MembershipTier } from '@/types/membership.types';

export const formatRupees = (amount: number) => `Rs ${amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

export const formatValidity = (months: number) => `${months} ${months === 1 ? 'month' : 'months'}`;


// "Club Membership · Couple Membership" for the member's own tier
export const membershipCategoryLabel = (membership: MemberMembership) =>
  [membership.category, membership.subCategory].filter(Boolean).join(' · ');

export const formatMemberDate = (date: string) => format(parseISO(date), 'd MMM yyyy');

// Active unless the expiry date has passed (no expiry date = treated as active)
export function membershipStatus(membership: MemberMembership) {
  const daysLeft = membership.expiresOn
    ? differenceInCalendarDays(parseISO(membership.expiresOn), new Date())
    : undefined;
  return { active: daysLeft === undefined || daysLeft >= 0, daysLeft };
}

export interface MembershipCategoryGroup {
  id: string;
  name: string;
  tiers: MembershipTier[];
}

// Tiers grouped by IMS category (memCatID order), each group ordered by sub-category (memSubCatID), then name
export function groupTiersByCategory(tiers: MembershipTier[]): MembershipCategoryGroup[] {
  const groups = new Map<string, MembershipCategoryGroup>();
  for (const tier of tiers) {
    const id = tier.categoryId ?? tier.category ?? 'other';
    const group = groups.get(id) ?? { id, name: tier.category ?? 'Other memberships', tiers: [] };
    group.tiers.push(tier);
    groups.set(id, group);
  }
  return [...groups.values()]
    .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }))
    .map((group) => ({
      ...group,
      tiers: [...group.tiers].sort(
        (a, b) =>
          (a.subCategoryId ?? '').localeCompare(b.subCategoryId ?? '', undefined, { numeric: true }) ||
          a.name.localeCompare(b.name),
      ),
    }));
}
