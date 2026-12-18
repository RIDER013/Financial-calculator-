export const CONFIG = {
  appName: "CalcFin WRA",
  defaultCurrency: "₹",
  currencies: [
    { symbol: "₹", name: "Indian Rupee (INR)", code: "INR" },
    { symbol: "$", name: "US Dollar (USD)", code: "USD" },
    { symbol: "€", name: "Euro (EUR)", code: "EUR" },
    { symbol: "£", name: "British Pound (GBP)", code: "GBP" },
  ],
  defaultThemeColor: "#0284C7", // Sky Blue
  ppfYearlyLimit: 150000, // ₹1,50,000 max yearly deposit for PPF
  adConfig: {
    enabled: false,
    bannerText: "Sponsored Ad Placeholder (AdMob / Banner)",
  }
};
