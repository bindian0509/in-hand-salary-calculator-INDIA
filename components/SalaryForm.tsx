"use client";

import {
  PROFESSIONAL_TAX_METRO,
  PROFESSIONAL_TAX_NON_METRO,
  SalaryInput,
} from "@/lib/calculator";
import React, { useState } from "react";

type SalaryFormProps = {
  values: SalaryInput;
  onChange: (values: SalaryInput) => void;
  onCalculate: () => void;
};

const formatNumber = (value: number) =>
  value.toLocaleString("en-IN", { maximumFractionDigits: 0 });

export function SalaryForm({ values, onChange, onCalculate }: SalaryFormProps) {
  const [touched, setTouched] = useState(false);
  const handleNumberChange = (key: keyof SalaryInput) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value.replace(/[^0-9.]/g, ""));
    onChange({ ...values, [key]: isNaN(next) ? 0 : next });
  };

  const isValid = values.annualBase > 0;

  return (
    <section className="w-full rounded-2xl border border-white/10 bg-white/70 p-6 shadow-xl backdrop-blur dark:bg-white/5">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">Inputs</p>
          <h2 className="mt-1 text-xl font-semibold text-neutral-900 dark:text-neutral-50">
            Enter your salary details
          </h2>
        </div>
        <p className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-200">
          FY 2024-25 slabs
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
            Annual base / CTC (₹)
          </span>
          <input
            inputMode="numeric"
            value={values.annualBase || ""}
            onChange={handleNumberChange("annualBase")}
            onBlur={() => setTouched(true)}
            className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:focus:border-indigo-400 dark:focus:ring-indigo-950"
            placeholder="e.g. 1200000"
          />
          {touched && !isValid && (
            <span className="text-xs text-amber-600">Enter a valid amount above zero.</span>
          )}
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
            City category
          </span>
          <select
            value={values.cityType}
            onChange={(event) => onChange({ ...values, cityType: event.target.value as SalaryInput["cityType"] })}
            className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:focus:border-indigo-400 dark:focus:ring-indigo-950"
          >
            <option value="metro">Metro (Delhi, Mumbai, Bengaluru, etc.)</option>
            <option value="non-metro">Non-metro / others</option>
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
            Age band
          </span>
          <select
            value={values.ageBand}
            onChange={(event) => onChange({ ...values, ageBand: event.target.value as SalaryInput["ageBand"] })}
            className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:focus:border-indigo-400 dark:focus:ring-indigo-950"
          >
            <option value="<60">Below 60</option>
            <option value="60-79">60 - 79 (Senior citizen)</option>
            <option value="80+">80 and above (Super senior)</option>
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
            Other deductions (₹, optional)
          </span>
          <input
            inputMode="numeric"
            value={values.otherDeductions ?? ""}
            onChange={handleNumberChange("otherDeductions")}
            className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:focus:border-indigo-400 dark:focus:ring-indigo-950"
            placeholder="e.g. 150000"
          />
          <span className="text-xs text-neutral-500">
            Use for 80C/80D investments beyond PF.
          </span>
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-neutral-500">
          Basic assumed at 50% of CTC. PF at 12% on ₹15k wage cap. PT: ₹
          {formatNumber(PROFESSIONAL_TAX_METRO)} metro / ₹
          {formatNumber(PROFESSIONAL_TAX_NON_METRO)} non-metro (monthly).
        </p>
        <button
          onClick={onCalculate}
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:translate-y-[-1px] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:shadow-none dark:hover:shadow-indigo-900/40"
        >
          Calculate take-home
        </button>
      </div>
    </section>
  );
}

