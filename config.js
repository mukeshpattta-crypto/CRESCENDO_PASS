/*
 * Crescendo Pass Desk – settings
 * Change only the text between the quotes.
 */
window.PASS_CONFIG = {
  // Paste your Google Apps Script "Web app URL" here (see README step 3).
  // If you leave it empty, the app runs in DEMO MODE: data stays on that one phone only.
  API_URL: "https://script.google.com/macros/s/AKfycbyjRsYpOgACCEou2ZNR3bFll8eaToOK-LcHb-JLotOgntQArbhaRYc5hpuNskdE5zoUgg/exec",

  EVENT: {
    title: "5 Years Celebration",
    host: "Crescendo Music Academy",
    dateText: "Sat, 2nd Jan 2027",
    timeText: "5:00 PM onwards",
    venue: "St. Joseph’s Convent High School, Khadki",
    address: "9 Burr Road, Pune 411003",
    validText: "ONE-TIME ENTRY · VALID ON 2 JAN 2027 ONLY",
    dateISO: "2027-01-02"
  },

  // Food coupons that a new pass gets at the start (the admin can change it per pass)
  DEFAULT_FOOD: { VIP: 4, NORMAL: 0 },

  // Payment ways shown to the admin
  PAY_MODES: ["Cash", "UPI", "Card", "Bank transfer", "Free"]
};
