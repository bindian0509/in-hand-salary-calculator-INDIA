# India In-Hand Salary Calculator (Old vs New Regime)

Interactive, SEO-first salary calculator for India (FY 2024-25). Compare old vs new tax regimes, see monthly take-home with PF + professional tax assumptions, and export PDF/CSV.

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- jsPDF + autotable for PDF exports
- next-sitemap for sitemap/robots generation

## Quick start
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Calculation assumptions (simple mode)
- Basic = 50% of annual CTC; HRA = 50% (metro) or 40% (non-metro) of basic; remainder = special allowance.
- Standard deduction ₹50,000 included for both regimes.
- PF: 12% employee + 12% employer on basic, capped to ₹15k wage for calculation; only employee PF reduces take-home.
- Professional tax: ₹200/month (metro) and ₹150/month (non-metro) in this model.
- Tax slabs: FY 2024-25 for both regimes, 4% cess, surcharge bands applied.
- Optional “Other deductions” lets you add 80C/80D style amounts.

## Download options
- PDF: Summary with recommended regime, monthly/annual take-home, and deduction breakdown.
- CSV: Side-by-side regime comparison for further analysis.

## Deploy (free tier friendly)
- Vercel recommended:
  ```bash
  npm run build
  vercel deploy  # or connect repo in Vercel dashboard
  ```
- Set `SITE_URL` env in Vercel (or your host) for accurate sitemap generation.
- `npm run build` triggers `next-sitemap` to generate `sitemap.xml` and `robots.txt`.

## Notes
- This tool is an estimator, not tax advice. Actual liability depends on employer policies, perquisites, rent proofs, and evolving tax rules.
