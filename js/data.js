/**
 * ZOTAF INVESTMENT LIMITED — SITE DATA
 * ------------------------------------
 * This is the ONLY file you should need to edit to keep the site up to date.
 * Change prices, contact details, or the WhatsApp number right here.
 *
 * After editing, just save the file and refresh index.html (or redeploy).
 * No build step, no compiling — this file is loaded directly by the browser.
 */

window.ZOTAF_DATA = {
  // ===== COMPANY IDENTITY =====
  companyName: "Zotaf Investments Limited",
  shortName: "Zotaf",
  tagline: "Reliable fuel, gas and petrochemical supply across Nigeria",

  // ===== CONTACT DETAILS =====
  whatsappNumber: "2348023193285",

  email: "info@zotafinvestment.com",      // PLACEHOLDER: confirm real company email
  phone: "+234 802 319 3285",
  address: "No. 3B Folashade Idewu Close, Magodo Phase II, Lagos",

  // ISO date string — update whenever you refresh prices.
  lastUpdated: "2026-12-19",

  // ===== TRUST / COMPLIANCE PLACEHOLDERS =====
  // These are shown in the "Why Zotaf" section. Replace with real figures before launch.
  compliance: {
    cacNumber: "RC 1321135",
    nmdpraLicence: "PLACEHOLDER: NMDPRA Licence No. XXXXXXXX",
    depots: [
      "PLACEHOLDER: Depot location 1 (e.g. Apapa, Lagos)",
      "PLACEHOLDER: Depot location 2 (e.g. Port Harcourt)",
      "PLACEHOLDER: Depot location 3 (e.g. Warri)"
    ]
  },

  // ===== PRODUCTS =====
  // category must be one of: "fuels", "gas", "petrochemicals"
  products: [
    {
      id: "pms",
      category: "fuels",
      name: "Premium Motor Spirit (PMS)",
      code: "PMS",
      description: "Premium-grade petrol for vehicles, generators and industrial engines, supplied in bulk from licensed depots nationwide.",
      price: 1055,
      currency: "NGN",
      unit: "litre",
      minOrder: "33,000 litres (1 tanker)",
      delivery: "Delivery within 24–72 hours depending on location and depot availability."
    },
    {
      id: "ago",
      category: "fuels",
      name: "Automotive Gas Oil (AGO)",
      code: "AGO",
      description: "Low-sulphur diesel for haulage, heavy machinery and backup power, sourced directly from certified terminals.",
      price: 1380,
      currency: "NGN",
      unit: "litre",
      minOrder: "33,000 litres (1 tanker)",
      delivery: "Delivery within 24–72 hours depending on location and depot availability."
    },
    {
      id: "lpg",
      category: "gas",
      name: "Liquefied Petroleum Gas (LPG)",
      code: "LPG",
      // CONFIRM UNIT WITH CLIENT, likely per kg
      description: "Cooking gas supplied in bulk to plants, retailers and distributors, handled under strict safety protocols.",
      price: 1000,
      currency: "NGN",
      unit: "MT", // CONFIRM UNIT WITH CLIENT, likely per kg
      minOrder: "5 MT",
      delivery: "Delivery within 48–96 hours, subject to haulage and plant scheduling."
    },
    {
      id: "polypropylene",
      category: "petrochemicals",
      name: "Polypropylene",
      code: "PP",
      description: "Industrial-grade polypropylene resin for packaging, textile and manufacturing use, supplied in standard export packaging.",
      price: 1065,
      currency: "USD",
      unit: "ton",
      minOrder: "1 container (approx. 24 tons)",
      delivery: "Delivery within 2–4 weeks depending on shipping schedule and port clearance."
    }
  ]
};
