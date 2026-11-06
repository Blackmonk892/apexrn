export type TxStatus = 'settled' | 'pending' | 'declined' | 'refund';
export type TxCategory = 'Groceries' | 'Dining' | 'Transport' | 'Bills' | 'Transfers' | 'Income';

export interface Transaction {
  id: string;
  merchant: string;
  category: TxCategory;
  /** Signed amount in cents: negative leaves the account. */
  cents: number;
  date: string;
  status: TxStatus;
}

export interface Recipient {
  id: string;
  name: string;
  handle: string;
}

export const ACCOUNT = {
  holder: 'Maya Okafor',
  last4: '4417',
  phoneLast4: '0193',
  expiry: '09/29',
  monthlyLimitCents: 250000,
};

export const OPENING_BALANCE_CENTS = 418256;

export const TRANSACTIONS: Transaction[] = [
  { id: 't1', merchant: 'Trader Joe’s', category: 'Groceries', cents: -8420, date: 'Today, 6:42 PM', status: 'pending' },
  { id: 't2', merchant: 'Northwind Payroll', category: 'Income', cents: 240000, date: 'Today, 9:00 AM', status: 'settled' },
  { id: 't3', merchant: 'Lyft', category: 'Transport', cents: -1875, date: 'Yesterday', status: 'settled' },
  { id: 't4', merchant: 'Blue Bottle Coffee', category: 'Dining', cents: -650, date: 'Yesterday', status: 'settled' },
  { id: 't5', merchant: 'PG&E Utilities', category: 'Bills', cents: -11233, date: 'Nov 3', status: 'declined' },
  { id: 't6', merchant: 'Uniqlo', category: 'Groceries', cents: 3990, date: 'Nov 2', status: 'refund' },
  { id: 't7', merchant: 'Dana Whitfield', category: 'Transfers', cents: 4500, date: 'Nov 2', status: 'settled' },
  { id: 't8', merchant: 'Comcast Xfinity', category: 'Bills', cents: -7999, date: 'Nov 1', status: 'settled' },
  { id: 't9', merchant: 'Tartine Bakery', category: 'Dining', cents: -2215, date: 'Oct 31', status: 'settled' },
  { id: 't10', merchant: 'BART Clipper', category: 'Transport', cents: -4000, date: 'Oct 30', status: 'settled' },
  { id: 't11', merchant: 'Rainbow Grocery', category: 'Groceries', cents: -6312, date: 'Oct 29', status: 'settled' },
];

export const RECIPIENTS: Recipient[] = [
  { id: 'r1', name: 'Dana Whitfield', handle: '@danaw' },
  { id: 'r2', name: 'Theo Marchetti', handle: '@theom' },
  { id: 'r3', name: 'Priya Raman', handle: '@priya.r' },
  { id: 'r4', name: 'Sam Oduya', handle: '@samo' },
  { id: 'r5', name: 'Lena Kowalski', handle: '@lenak' },
];

export const FILTER_CATEGORIES: TxCategory[] = ['Groceries', 'Dining', 'Transport', 'Bills', 'Transfers'];

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatMoney(cents: number): string {
  return usd.format(Math.abs(cents) / 100);
}

export function formatSigned(cents: number): string {
  return `${cents < 0 ? '−' : '+'}${formatMoney(cents)}`;
}

export const STATUS_BADGE: Record<TxStatus, { label: string; variant: 'success' | 'warning' | 'destructive' } | null> = {
  settled: null,
  pending: { label: 'Pending', variant: 'warning' },
  declined: { label: 'Declined', variant: 'destructive' },
  refund: { label: 'Refund', variant: 'success' },
};
