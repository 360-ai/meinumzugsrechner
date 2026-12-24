/** Sum user-entered gross amounts. Empty or invalid fields never silently become zero. */
export function parseBudgetAmount(value: string): number | null {
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(value.trim())) return null;
  const amount = Number(value.trim().replace(",", "."));
  return Number.isFinite(amount) && amount >= 0 && amount <= 1_000_000 ? Math.round(amount * 100) : null;
}
export function sumBudget(values: string[]): number | null {
  const amounts = values.map(parseBudgetAmount);
  return amounts.some(amount => amount === null) ? null : amounts.reduce<number>((sum, amount) => sum + (amount ?? 0), 0) / 100;
}
