"use client";

import { CalculationResult, RegimeResult } from "@/lib/calculator";

type BreakdownTableProps = {
  oldResult: RegimeResult;
  newResult: RegimeResult;
  breakdown: CalculationResult["breakdown"];
};

const formatCurrency = (value: number) =>
  value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function BreakdownTable({ oldResult, newResult, breakdown }: BreakdownTableProps) {
  const rows = [
    {
      label: "Gross (monthly)",
      value: breakdown.monthlyGross,
    },
    {
      label: "PF employee (monthly)",
      value: breakdown.pfEmployeeAnnual / 12,
    },
    {
      label: "Professional tax (monthly)",
      value: breakdown.professionalTaxAnnual / 12,
    },
    {
      label: "Income tax (monthly)",
      oldValue: oldResult.monthlyTax,
      newValue: newResult.monthlyTax,
    },
    {
      label: "Take-home (monthly)",
      oldValue: oldResult.monthlyTakeHome,
      newValue: newResult.monthlyTakeHome,
    },
  ];

  return (
    <section className="w-full rounded-2xl border border-white/10 bg-white/70 p-6 shadow-xl backdrop-blur dark:bg-white/5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">Breakdown</p>
          <h3 className="mt-1 text-xl font-semibold text-neutral-900 dark:text-neutral-50">
            Monthly in-hand comparison
          </h3>
        </div>
        <div className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
          Standard deduction ₹50,000 included
        </div>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full divide-y divide-neutral-200 text-sm dark:divide-neutral-800">
          <thead>
            <tr className="text-left">
              <th className="py-3 pr-4 font-semibold text-neutral-600 dark:text-neutral-200">Item</th>
              <th className="py-3 pr-4 font-semibold text-neutral-600 dark:text-neutral-200">Old regime</th>
              <th className="py-3 font-semibold text-neutral-600 dark:text-neutral-200">New regime</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 dark:divide-neutral-900">
            {rows.map((row) => (
              <tr key={row.label} className="text-neutral-800 dark:text-neutral-200">
                <td className="py-3 pr-4 text-neutral-600 dark:text-neutral-300">{row.label}</td>
                <td className="py-3 pr-4">
                  {formatCurrency(row.oldValue ?? row.value)}
                </td>
                <td className="py-3">
                  {formatCurrency(row.newValue ?? row.value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 grid gap-3 text-sm text-neutral-500 md:grid-cols-3">
        <div className="rounded-xl bg-neutral-50 p-3 dark:bg-neutral-900/60">
          <p className="text-xs uppercase tracking-wide text-neutral-400">Basic + HRA</p>
          <p className="font-semibold text-neutral-800 dark:text-neutral-50">
            {formatCurrency(breakdown.annualBasic / 12)} + {formatCurrency(breakdown.annualHra / 12)} (monthly)
          </p>
        </div>
        <div className="rounded-xl bg-neutral-50 p-3 dark:bg-neutral-900/60">
          <p className="text-xs uppercase tracking-wide text-neutral-400">Special allowance</p>
          <p className="font-semibold text-neutral-800 dark:text-neutral-50">
            {formatCurrency(breakdown.annualSpecialAllowance / 12)} monthly
          </p>
        </div>
        <div className="rounded-xl bg-neutral-50 p-3 dark:bg-neutral-900/60">
          <p className="text-xs uppercase tracking-wide text-neutral-400">PF (employer visibility)</p>
          <p className="font-semibold text-neutral-800 dark:text-neutral-50">
            {formatCurrency(breakdown.pfEmployerAnnual)} yearly
          </p>
        </div>
      </div>
    </section>
  );
}

