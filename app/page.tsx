"use client";

import { BreakdownTable } from "@/components/BreakdownTable";
import { DownloadButtons } from "@/components/DownloadButtons";
import { FAQ } from "@/components/FAQ";
import { ResultCards } from "@/components/ResultCards";
import { SalaryForm } from "@/components/SalaryForm";
import {
  CalculationResult,
  SalaryInput,
  calculateTakeHome,
} from "@/lib/calculator";
import Link from "next/link";
import { useMemo, useState } from "react";

const defaultInput: SalaryInput = {
  annualBase: 1_200_000,
  cityType: "metro",
  ageBand: "<60",
  otherDeductions: 0,
};

export default function Home() {
  const [input, setInput] = useState<SalaryInput>(defaultInput);
  const [result, setResult] = useState<CalculationResult>(() => calculateTakeHome(defaultInput));

  const formatMoney = (value: number) =>
    value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  const formatPercent = (value: number) => `${value.toFixed(2)}%`;

  const heroStats = useMemo(
    () => [
      {
        label: "Monthly take-home",
        value: formatMoney(
          result.recommended === "new" ? result.newRegime.monthlyTakeHome : result.oldRegime.monthlyTakeHome,
        ),
      },
      {
        label: "Effective tax rate",
        value: formatPercent(
          result.recommended === "new"
            ? result.newRegime.effectiveTaxRate
            : result.oldRegime.effectiveTaxRate,
        ),
      },
      {
        label: "PF deducted",
        value: `${formatMoney(Math.round(result.breakdown.pfEmployeeAnnual / 12))}/mo`,
      },
    ],
    [result],
  );

  const handleCalculate = () => {
    setResult(calculateTakeHome(input));
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 pb-12 text-neutral-900 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950 dark:text-neutral-50">
      <div className="pointer-events-none absolute inset-x-0 top-[-120px] z-0 m-auto h-[380px] w-[520px] rounded-full bg-indigo-500/20 blur-[120px] dark:bg-indigo-500/15" />
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-8 px-4 pt-12 sm:px-8">
        <header className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/80 p-8 shadow-2xl backdrop-blur dark:bg-white/5">
          <div className="flex flex-wrap items-center justify-center gap-4 text-center">
            <div>
              <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-4xl font-black leading-tight text-transparent sm:text-5xl md:text-6xl">
                India in-hand salary calculator
              </h1>
              <h2 className="mt-3 text-xl font-semibold leading-tight text-neutral-900 dark:text-neutral-50 sm:text-2xl">
                Compare old vs new regime and see your monthly take-home instantly.
              </h2>
            </div>
          </div>
          <p className="text-lg text-neutral-600 dark:text-neutral-300">
            Built for FY 2024-25 slabs with standard deduction, PF, professional tax assumptions, and smart regime recommendation. Export a PDF or CSV to share with HR or your CA.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/simulator"
              className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-[1px] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:shadow-none dark:hover:shadow-indigo-900/40"
            >
              <span role="img" aria-label="chart">📈</span>
              <span className="flex flex-col text-left leading-tight">
                <span className="text-sm font-semibold">View CTC → monthly take-home chart</span>
                <span className="text-[11px] font-medium text-white/85">New regime · slider from ₹12L to ₹2.5Cr</span>
              </span>
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-neutral-50 px-4 py-3 text-sm font-semibold text-neutral-800 shadow-sm dark:bg-neutral-900/50 dark:text-neutral-100"
              >
                <p className="text-xs uppercase tracking-wide text-neutral-400">{stat.label}</p>
                <p className="mt-1 text-lg">{stat.value}</p>
              </div>
            ))}
          </div>
        </header>

        <SalaryForm values={input} onChange={setInput} onCalculate={handleCalculate} />

        <ResultCards
          oldResult={result.oldRegime}
          newResult={result.newRegime}
          recommended={result.recommended}
          annualGross={result.breakdown.annualGross}
        />

        <BreakdownTable
          oldResult={result.oldRegime}
          newResult={result.newRegime}
          breakdown={result.breakdown}
        />

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900 dark:bg-indigo-950/40">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">Download your report</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">
              Save as PDF for a formatted summary or CSV for further analysis.
            </p>
          </div>
          <DownloadButtons data={result} />
        </div>

        <FAQ />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Which salary components did you assume?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Basic is 50% of CTC, HRA is 50% (metro) or 40% (non-metro) of basic, and the balance is special allowance.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do you treat PF and professional tax?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "PF is 12% of basic capped to ₹15k wage for both employee and employer; only employee PF reduces in-hand. Professional tax is ₹200/month for metro and ₹150/month for non-metro in this model.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Which deductions are applied?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Includes ₹50,000 standard deduction and employee PF. You can add more under 'Other deductions' for 80C/80D investments.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can I rely on this for filing?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Use this for estimation; actual liability can vary by perquisites, bonuses, rent proofs, exemptions, surcharge caps, and employer policy.",
                  },
                },
              ],
            }),
          }}
        />
      </div>
    </main>
  );
}
