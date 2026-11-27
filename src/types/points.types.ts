// Loyalty points for the logged-in member (IMS Points API, mapped server-side).
// The response shapes aren't documented yet, so every field except the numbers is optional.

export interface PointsBalance {
  division?: string; // IMS "division" (a branch or business line), when the API splits points by division
  points: number;
}

export interface PointsEntry {
  date?: string; // ISO date or datetime
  description?: string; // bill/voucher number, remarks or entry type
  division?: string;
  points: number; // positive = earned, negative = redeemed
}

export interface MemberPoints {
  total: number;
  balances: PointsBalance[]; // per division; empty when the API sends a single total
  ledger: PointsEntry[]; // newest first
}
