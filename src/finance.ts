/** Pure financial estimates. Currency: USD; annual rates are percentages. */
export function monthlyPayment(
  principal: number,
  annualRate: number,
  years: number,
) {
  const months = years * 12;
  if (principal < 0 || annualRate < 0 || years <= 0) return NaN;
  const rate = annualRate / 1200;
  return rate === 0
    ? principal / months
    : (principal * rate) / -Math.expm1(-months * Math.log1p(rate));
}
export function purchasingCapacity(
  income: number,
  debt: number,
  share: number,
  rate: number,
  years: number,
  deposit: number,
) {
  const available = Math.max(0, (income * share) / 100 - debt);
  const paymentPerDollar = monthlyPayment(1, rate, years);
  const loan = available / paymentPerDollar;
  return { available, loan, price: loan + deposit };
}
export function rentalReturn(
  price: number,
  costs: number,
  monthlyRent: number,
  occupancy: number,
  annualExpenses: number,
) {
  const investment = price + costs;
  const gross = (monthlyRent * 12 * occupancy) / 100;
  const net = gross - annualExpenses;
  return {
    investment,
    gross,
    net,
    grossYield: (gross / investment) * 100,
    netYield: (net / investment) * 100,
  };
}
export function rentalBudget(
  income: number,
  share: number,
  rent: number,
  services: number,
  maintenance: number,
  otherExpenses: number,
  depositMonths: number,
) {
  const total = rent + services + maintenance;
  const ceiling = Math.max(0, (income * share) / 100 - services - maintenance);
  return {
    total,
    ceiling,
    remaining: income - total - otherExpenses,
    entry: rent * (1 + depositMonths),
  };
}
