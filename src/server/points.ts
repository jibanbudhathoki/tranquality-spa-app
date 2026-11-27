import 'server-only';

import { MemberPoints, PointsBalance, PointsEntry } from '@/types/points.types';
import { ApiError } from './http';
import { pointsFetch } from './member-service';

// GET /GetDivisionWisePoint (total, per division) and GET /GetPoints (ledger), both with the member's
// Bearer token. Neither response shape is documented: the only example is the "no points" case,
// 400 { status: "error", result: "No records found" }. The mappers below find fields by name, and the
// field names are logged once so they can be tightened when real data is seen.

type Row = Record<string, unknown>;

const isRow = (value: unknown): value is Row => typeof value === 'object' && value !== null && !Array.isArray(value);

const toNumber = (value: unknown): number | undefined => {
  const n = typeof value === 'string' ? Number(value.replace(/,/g, '')) : value;
  return typeof n === 'number' && Number.isFinite(n) ? n : undefined;
};

// First field whose name matches, e.g. pick(row, /date/i)
function pick(row: Row, pattern: RegExp, exclude?: RegExp): unknown {
  const key = Object.keys(row).find((k) => pattern.test(k) && !exclude?.test(k));
  return key === undefined ? undefined : row[key];
}

const pickText = (row: Row, pattern: RegExp, exclude?: RegExp) => {
  const value = pick(row, pattern, exclude);
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
};

// The rows are the result itself, or the first array inside it ({ list: [...] }, { data: [...] })
function rowsOf(result: unknown): Row[] {
  if (Array.isArray(result)) return result.filter(isRow);
  if (isRow(result)) {
    const nested = Object.values(result).find(Array.isArray);
    return nested ? nested.filter(isRow) : [result];
  }
  return [];
}

const logged = new Set<string>();
function logShape(label: string, rows: Row[]) {
  if (logged.has(label) || rows.length === 0) return;
  logged.add(label);
  console.info(`[points] ${label} fields:`, Object.keys(rows[0]).join(', '));
}

// "No records found" is a 400; treat it as nothing
async function fetchResult(path: string, token: string): Promise<unknown> {
  try {
    return (await pointsFetch<unknown>(path, { token, cache: 'no-store' })).result;
  } catch (error) {
    if (error instanceof ApiError && error.status === 400 && /no records/i.test(error.message)) return null;
    throw error;
  }
}

const DIVISION = /division|branch|outlet/i;
const POINTS = /point|balance|total/i;

function mapBalances(result: unknown): { total: number; balances: PointsBalance[] } {
  const direct = toNumber(result);
  if (direct !== undefined) return { total: direct, balances: [] };

  const rows = rowsOf(result);
  logShape('GetDivisionWisePoint', rows);
  const balances = rows.flatMap((row): PointsBalance[] => {
    const points = toNumber(pick(row, /balance|remaining|available/i)) ?? toNumber(pick(row, POINTS, DIVISION));
    if (points === undefined) return [];
    return [{ division: pickText(row, DIVISION) ?? pickText(row, /name/i), points }];
  });
  return { total: balances.reduce((sum, b) => sum + b.points, 0), balances: balances.length > 1 ? balances : [] };
}

function mapEntry(row: Row): PointsEntry | null {
  // Separate earned/redeemed columns, or one signed points column
  const earned = toNumber(pick(row, /earn|credit|\bin\b|added/i));
  const redeemed = toNumber(pick(row, /redeem|debit|\bout\b|used|spent/i));
  const single = toNumber(pick(row, /point/i, /earn|redeem|credit|debit|balance|total/i));
  const points = earned !== undefined || redeemed !== undefined ? (earned ?? 0) - Math.abs(redeemed ?? 0) : single;
  if (points === undefined) return null;

  const dateValue = pickText(row, /date|time|created/i);
  const date = dateValue && !Number.isNaN(Date.parse(dateValue)) ? new Date(dateValue).toISOString() : undefined;
  return {
    date,
    description:
      pickText(row, /remark|narration|desc|particular|type|reason/i) ?? pickText(row, /bill|voucher|vchr|invoice|ref/i),
    division: pickText(row, DIVISION),
    points,
  };
}

function mapLedger(result: unknown): PointsEntry[] {
  const rows = rowsOf(result);
  logShape('GetPoints', rows);
  return rows
    .map(mapEntry)
    .filter((entry): entry is PointsEntry => entry !== null)
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}

export async function getMemberPoints(token: string): Promise<MemberPoints> {
  const [totals, ledger] = await Promise.all([
    fetchResult('/GetDivisionWisePoint', token),
    fetchResult('/GetPoints', token),
  ]);
  return { ...mapBalances(totals), ledger: mapLedger(ledger) };
}
