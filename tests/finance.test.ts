import test from "node:test";
import assert from "node:assert/strict";
import { monthlyPayment, purchasingCapacity, rentalBudget, rentalReturn } from "../src/finance.ts";

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 0.01, `${actual} ≈ ${expected}`);
test("mortgage: level payment, editable price, and zero interest", () => {
  near(monthlyPayment(200000, 6, 30), 1199.1);
  near(monthlyPayment(120000, 0, 10), 1000);
  near(monthlyPayment(400000, 6, 30), 2398.2);
  assert.ok(Number.isNaN(monthlyPayment(100000, 5, 0)));
});
test("purchasing capacity subtracts debt and adds a cash deposit", () => {
  const r = purchasingCapacity(5000, 300, 30, 0, 20, 25000);
  near(r.available, 1200);
  near(r.loan, 288000);
  near(r.price, 313000);
  near(purchasingCapacity(1000, 900, 30, 6, 20, 0).price, 0);
});
test("rental return accounts for costs, vacancy, and negative cash flow", () => {
  const r = rentalReturn(200000, 10000, 1500, 90, 4200);
  near(r.investment, 210000);
  near(r.gross, 16200);
  near(r.net, 12000);
  near(r.netYield, 5.7142857);
  assert.ok(rentalReturn(200000, 0, 500, 50, 12000).netYield < 0);
});
test("rental budget includes services, maintenance, other expenses and deposit", () => {
  const r = rentalBudget(4000, 30, 800, 100, 50, 1000, 2);
  assert.deepEqual(r, { total: 950, ceiling: 1050, remaining: 2050, entry: 2400 });
});
