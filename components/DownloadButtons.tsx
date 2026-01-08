"use client";

import autoTable from "jspdf-autotable";
import jsPDF from "jspdf";
import { CalculationResult } from "@/lib/calculator";

type DownloadButtonsProps = {
  data: CalculationResult;
};

const currency = (value: number) =>
  value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function DownloadButtons({ data }: DownloadButtonsProps) {
  const savePdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text("In-hand Salary Report (India)", 14, 16);
    doc.setFontSize(11);
    doc.text(
      `Base: ${currency(data.breakdown.annualGross)} | City: ${data.input.cityType} | Age: ${data.input.ageBand}`,
      14,
      24,
    );
    doc.text(
      `Recommendation: ${data.recommended === "new" ? "New regime" : "Old regime"} (better take-home)`,
      14,
      32,
    );

    autoTable(doc, {
      startY: 40,
      head: [["Regime", "Monthly take-home", "Annual take-home", "Total tax", "Effective rate"]],
      body: [
        [
          "Old",
          currency(data.oldRegime.monthlyTakeHome),
          currency(data.oldRegime.annualTakeHome),
          currency(data.oldRegime.totalTax),
          `${data.oldRegime.effectiveTaxRate.toFixed(2)}%`,
        ],
        [
          "New",
          currency(data.newRegime.monthlyTakeHome),
          currency(data.newRegime.annualTakeHome),
          currency(data.newRegime.totalTax),
          `${data.newRegime.effectiveTaxRate.toFixed(2)}%`,
        ],
      ],
      styles: { fontSize: 9 },
    });

    const typedDoc = doc as jsPDF & { lastAutoTable?: { finalY?: number } };
    const nextStartY = (typedDoc.lastAutoTable?.finalY ?? 40) + 8;

    autoTable(doc, {
      startY: nextStartY,
      head: [["Component", "Monthly"]],
      body: [
        ["Gross", currency(data.breakdown.monthlyGross)],
        ["PF (employee)", currency(data.breakdown.pfEmployeeAnnual / 12)],
        ["Professional tax", currency(data.breakdown.professionalTaxAnnual / 12)],
      ],
      styles: { fontSize: 9 },
    });

    doc.save("in-hand-salary-report.pdf");
  };

  const saveCsv = () => {
    const rows = [
      ["Regime", "Monthly take-home", "Annual take-home", "Total tax", "Effective rate"],
      [
        "Old",
        data.oldRegime.monthlyTakeHome,
        data.oldRegime.annualTakeHome,
        data.oldRegime.totalTax,
        data.oldRegime.effectiveTaxRate,
      ],
      [
        "New",
        data.newRegime.monthlyTakeHome,
        data.newRegime.annualTakeHome,
        data.newRegime.totalTax,
        data.newRegime.effectiveTaxRate,
      ],
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "in-hand-salary-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={savePdf}
        className="inline-flex items-center justify-center rounded-xl border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm transition hover:-translate-y-[1px] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-100"
      >
        Download PDF
      </button>
      <button
        onClick={saveCsv}
        className="inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-neutral-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-[1px] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 dark:border-neutral-700"
      >
        Download CSV
      </button>
    </div>
  );
}

