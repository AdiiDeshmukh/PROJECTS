/**
 * Indian Rupee (INR / ₹) formatting utilities.
 * Uses the `en-IN` numbering system (e.g., 1,450 and 1,25,000).
 */
const inrNumberFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

export function formatINRNumber(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return inrNumberFormatter.format(safe);
}

export function formatINR(amount: number): string {
  return `₹${formatINRNumber(amount)}`;
}
