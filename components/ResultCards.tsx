"use client";

import { RegimeResult, TaxRegime } from "@/lib/calculator";

type ResultCardsProps = {
  oldResult: RegimeResult;
  newResult: RegimeResult;
  recommended: TaxRegime;
  annualGross: number;
};

const formatMoney = (value: number) =>
  value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

type RegimeCardProps = {
  title: string;
  result: RegimeResult;
  highlighted: boolean;
};

function RegimeCard({ title, result, highlighted }: RegimeCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/70 p-5 shadow-lg backdrop-blur dark:bg-white/5">
      {highlighted && (
        <span className="absolute right-3 top-3 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-100">
          Recommended
        </span>
      )}
      <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">{title}</p>
      <h3 className="mt-2 text-3xl font-bold text-neutral-900 dark:text-neutral-50">
        {formatMoney(result.monthlyTakeHome)}
        <span className="ml-1 text-sm font-medium text-neutral-500">monthly</span>
      </h3>
      <p className="mt-2 text-sm text-neutral-500">
        Yearly take-home:{" "}
        <span className="font-semibold text-neutral-800 dark:text-neutral-200">
          {formatMoney(result.annualTakeHome)}
        </span>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-neutral-500">
        <div>
          <p className="text-xs uppercase tracking-wide text-neutral-400">Total tax</p>
          <p className="font-semibold text-neutral-800 dark:text-neutral-200">
            {formatMoney(result.totalTax)}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-neutral-400">Effective rate</p>
          <p className="font-semibold text-neutral-800 dark:text-neutral-200">
            {result.effectiveTaxRate.toFixed(2)}%
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-neutral-400">Base tax</p>
          <p className="font-semibold text-neutral-800 dark:text-neutral-200">
            {formatMoney(result.baseTax)}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-neutral-400">Cess + surcharge</p>
          <p className="font-semibold text-neutral-800 dark:text-neutral-200">
            {formatMoney(result.cess + result.surcharge)}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ResultCards({ oldResult, newResult, recommended, annualGross }: ResultCardsProps) {
  const delta = newResult.annualTakeHome - oldResult.annualTakeHome;
  const monthlyDelta = delta / 12;
  const betterRegime = recommended === "new" ? newResult : oldResult;

  return (
    <section className="grid w-full gap-5 md:grid-cols-2">
      <div className="col-span-full flex flex-col gap-1 rounded-2xl border border-white/10 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-5 text-white shadow-xl">
        <p className="text-sm uppercase tracking-[0.18em] text-white/70">Recommendation</p>
        <h2 className="text-2xl font-semibold">
          {recommended === "new" ? "New regime edges ahead" : "Old regime still better"} by{" "}
          {formatMoney(Math.abs(monthlyDelta))}/month
        </h2>
        <p className="text-sm text-white/80">
          You keep {formatMoney(betterRegime.annualTakeHome)} of {formatMoney(annualGross)} annual base.
        </p>
      </div>
      <RegimeCard title="Old regime" result={oldResult} highlighted={recommended === "old"} />
      <RegimeCard title="New regime" result={newResult} highlighted={recommended === "new"} />
    </section>
  );
}

