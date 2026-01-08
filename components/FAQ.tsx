"use client";

export function FAQ() {
  const items = [
    {
      question: "Which salary components did you assume?",
      answer:
        "Basic is 50% of CTC, HRA is 50% (metro) or 40% (non-metro) of basic, and the balance is special allowance.",
    },
    {
      question: "How do you treat PF and professional tax?",
      answer:
        "PF is 12% of basic capped to ₹15k wage for both employee and employer. Only the employee portion reduces in-hand salary; employer PF is shown for visibility. Professional tax is ₹200/month for metro and ₹150/month for non-metro in this model.",
    },
    {
      question: "Which deductions are applied?",
      answer:
        "We include the ₹50,000 standard deduction and the employee PF contribution. You can add more under 'Other deductions' for 80C/80D investments.",
    },
    {
      question: "Can I rely on this for filing?",
      answer:
        "Use this as a planning aid. Actual liability may differ based on perquisites, bonuses, rent receipts, exemptions, surcharge caps, and employer policies.",
    },
  ];

  return (
    <section className="w-full rounded-2xl border border-white/10 bg-white/70 p-6 shadow-xl backdrop-blur dark:bg-white/5">
      <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">FAQ</p>
      <h3 className="mt-1 text-xl font-semibold text-neutral-900 dark:text-neutral-50">
        Assumptions & quick answers
      </h3>
      <div className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
        {items.map((item) => (
          <details
            key={item.question}
            className="group py-3"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-left text-sm font-semibold text-neutral-800 transition group-open:text-indigo-600 dark:text-neutral-100">
              {item.question}
              <span className="mt-0.5 text-neutral-400 group-open:text-indigo-400">+</span>
            </summary>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">{item.answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-4 text-xs text-neutral-500">
        Disclaimer: This tool is for estimation and education only. Tax law and employer policies can change; consult a tax professional for final filings.
      </p>
    </section>
  );
}

