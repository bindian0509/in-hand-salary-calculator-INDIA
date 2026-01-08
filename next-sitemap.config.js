/** @type {import('next-sitemap').IConfig} */
const siteUrl =
  process.env.SITE_URL || "https://in-hand-salary-calculator-india.vercel.app";

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,
};

