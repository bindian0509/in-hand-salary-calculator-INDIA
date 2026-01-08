"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { calculateTakeHome } from "@/lib/calculator";

const MIN_CTC = 1_200_000; // 12 LPA
const MAX_CTC = 25_000_000; // 2.5 Cr
const STEP = 100_000;

const formatMoney = (value: number) =>
  value.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

const formatAxisLabel = (value: number) =>
  value >= 10_000_000 ? `${(value / 10_000_000).toFixed(1)} Cr` : `${(value / 100_000).toFixed(0)} L`;

const getMonthlyInHand = (annualBase: number) =>
  calculateTakeHome({
    annualBase,
    cityType: "metro",
    ageBand: "<60",
    otherDeductions: 0,
  }).newRegime.monthlyTakeHome;

export default function SimulatorPage() {
  const [annualCtc, setAnnualCtc] = useState(1_200_000);

  const chartData = useMemo(() => {
    const chartWidth = 100;
    const chartHeight = 60;
    const left = 12;
    const right = 8;
    const top = 8;
    const bottom = 12;
    const innerWidth = chartWidth - left - right;
    const innerHeight = chartHeight - top - bottom;

    const points = Array.from({ length: 11 }, (_, idx) => {
      const value = MIN_CTC + ((MAX_CTC - MIN_CTC) / 10) * idx;
      return {
        annual: Math.round(value),
        monthly: getMonthlyInHand(value),
      };
    });
    const maxMonthly = Math.max(...points.map((p) => p.monthly));

    const xScale = (annual: number) =>
      left + ((annual - MIN_CTC) / (MAX_CTC - MIN_CTC)) * innerWidth;
    const yScale = (monthly: number) =>
      top + (1 - monthly / maxMonthly) * innerHeight;

    const toPoint = (p: { annual: number; monthly: number }) => `${xScale(p.annual)},${yScale(p.monthly)}`;

    return {
      points,
      polyline: points.map(toPoint).join(" "),
      maxMonthly,
      xScale,
      yScale,
      viewBox: { width: chartWidth, height: chartHeight, left, top, bottom, right, innerWidth, innerHeight },
    };
  }, []);

  const selectedMonthly = useMemo(() => getMonthlyInHand(annualCtc), [annualCtc]);
  const selectedX = chartData.xScale(annualCtc);
  const selectedY = chartData.yScale(selectedMonthly);
  const xTicks = Array.from({ length: 6 }, (_, idx) => MIN_CTC + ((MAX_CTC - MIN_CTC) / 5) * idx);
  const yTicks = Array.from({ length: 5 }, (_, idx) => (chartData.maxMonthly / 4) * idx);
  const badgeLeft = `${(selectedX / chartData.viewBox.width) * 100}%`;
  const badgeTop = `${(selectedY / chartData.viewBox.height) * 100}%`;

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 pb-12 text-neutral-900 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-950 dark:text-neutral-50">
      <div className="pointer-events-none absolute inset-x-0 top-[-140px] z-0 m-auto h-[380px] w-[520px] rounded-full bg-indigo-500/20 blur-[120px] dark:bg-indigo-500/15" />
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col gap-10 px-4 pt-12 sm:px-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/80 p-8 shadow-2xl backdrop-blur dark:bg-white/5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-neutral-500">
                Interactive graph
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight text-neutral-900 dark:text-neutral-50 sm:text-4xl">
                New regime in-hand salary vs CTC
              </h1>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                Assumes metro city, age &lt; 60, standard deduction, and standard EPF (12% on wage cap).
              </p>
            </div>
            <Link
              href="/"
              className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-800 shadow-sm transition hover:-translate-y-[1px] hover:shadow-md dark:border-neutral-700 dark:text-neutral-100"
            >
              Back to calculator
            </Link>
          </div>
        </header>

        <section className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/80 p-8 shadow-xl backdrop-blur dark:bg-white/5">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">Annual CTC</p>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
                  {formatMoney(annualCtc)} / year
                </h2>
                <p className="text-sm text-neutral-500">
                  Adjust the slider to see monthly in-hand under the new regime.
                </p>
              </div>
              <div className="rounded-xl bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-100">
                Monthly take-home: {formatMoney(selectedMonthly)}
              </div>
            </div>

            <input
              type="range"
              min={MIN_CTC}
              max={MAX_CTC}
              step={STEP}
              value={annualCtc}
              onChange={(event) => setAnnualCtc(Number(event.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-neutral-500">
              <span>{formatAxisLabel(MIN_CTC)}</span>
              <span>{formatAxisLabel(MAX_CTC)}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                Monthly in-hand (new regime)
              </h3>
              <p className="text-xs uppercase tracking-wide text-neutral-500">
                Std deduction · EPF applied
              </p>
            </div>
            <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-neutral-100 bg-white dark:border-neutral-800 dark:bg-neutral-950">
              <svg viewBox={`0 0 ${chartData.viewBox.width} ${chartData.viewBox.height}`} className="h-full w-full">
                <defs>
                  <linearGradient id="lineGradient" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
                {/* Axes */}
                <line
                  x1={chartData.viewBox.left}
                  y1={chartData.viewBox.top + chartData.viewBox.innerHeight}
                  x2={chartData.viewBox.width - chartData.viewBox.right}
                  y2={chartData.viewBox.top + chartData.viewBox.innerHeight}
                  stroke="#e5e7eb"
                  strokeWidth="0.4"
                />
                <line
                  x1={chartData.viewBox.left}
                  y1={chartData.viewBox.top}
                  x2={chartData.viewBox.left}
                  y2={chartData.viewBox.top + chartData.viewBox.innerHeight}
                  stroke="#e5e7eb"
                  strokeWidth="0.4"
                />
                {/* X ticks */}
                {xTicks.map((tick) => {
                  const x = chartData.xScale(tick);
                  const axisY = chartData.viewBox.top + chartData.viewBox.innerHeight;
                  return (
                    <g key={tick}>
                      <line x1={x} x2={x} y1={axisY} y2={axisY - 1.5} stroke="#cbd5e1" strokeWidth="0.3" />
                      <text x={x} y={axisY + 4} fontSize="2.5" fill="#94a3b8" textAnchor="middle">
                        {formatAxisLabel(tick)}
                      </text>
                    </g>
                  );
                })}
                {/* Y ticks */}
                {yTicks.map((tick) => {
                  const y = chartData.yScale(tick);
                  return (
                    <g key={tick}>
                      <line
                        x1={chartData.viewBox.left}
                        x2={chartData.viewBox.width - chartData.viewBox.right}
                        y1={y}
                        y2={y}
                        stroke="#f1f5f9"
                        strokeWidth="0.2"
                      />
                      <text
                        x={chartData.viewBox.left - 1.5}
                        y={y + 1}
                        fontSize="2.5"
                        fill="#94a3b8"
                        textAnchor="end"
                      >
                        {formatMoney(tick)}
                      </text>
                    </g>
                  );
                })}
                <polyline
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="1.8"
                  points={chartData.polyline}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <line
                  x1={selectedX}
                  x2={selectedX}
                  y1={chartData.viewBox.top}
                  y2={chartData.viewBox.top + chartData.viewBox.innerHeight}
                  stroke="#e5e7eb"
                  strokeDasharray="2 2"
                />
                <circle cx={selectedX} cy={selectedY} r={1.8} fill="#6366f1" />
              </svg>
              <div
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-[120%] whitespace-nowrap rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-neutral-800 shadow-sm backdrop-blur dark:bg-neutral-900/80 dark:text-neutral-50"
                style={{ left: badgeLeft, top: badgeTop }}
              >
                {formatMoney(selectedMonthly)} / mo
              </div>
              <div className="absolute bottom-3 left-3 rounded-lg bg-white/80 px-3 py-2 text-xs font-semibold text-neutral-800 shadow-sm backdrop-blur dark:bg-neutral-900/70 dark:text-neutral-100">
                {formatAxisLabel(annualCtc)} · {formatMoney(selectedMonthly)} / month
              </div>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">
              👉 Figures include: ₹50,000 standard deduction, EPF 12% on ₹15k wage base. Use this to sense how take-home scales across 12 LPA to 2.5 Cr under the new regime.
            </p>
            <b>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">
              ✅ Observation: The curve is almost linear with a slight flattening at higher CTCs. Progressive slabs add tax faster at the top end, while fixed deductions (standard deduction, PF/PT caps) matter less proportionally as CTC grows.
            </p> </b>
          </div>
        </section>
      </div>
    </main>
  );
}

