# FinCalc Pro - Mobile Financial Calculator Suite

A complete mobile-first financial calculator web application built with React, Vite, and Tailwind CSS. It runs fully offline with no backend or API keys required, optimized for mobile devices (360px wide phone feel).

---

## Features
- **10 Calculators**: EMI, SIP, SWP, Lumpsum, FD, RD, PPF, GST, Interest (Simple & Compound), and Loan Compare.
- **Pure Formulas & Tests**: Accurate calculations with automated verification tests.
- **Export & Share**: Generate PDF reports with jsPDF and share via Web Share API or download.
- **History & Settings**: Save calculations to localStorage, toggle dark/light mode, Indian or international number formatting, and currency symbols.
- **100% Private**: No permissions required (no camera, location, or login).

---

## Getting Started

### 1. Installation
Ensure Node.js is installed, then install dependencies:
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 3. Production Build
```bash
npm run build
```

---

## How to Reskin
1. **Colors**: Open `src/theme.css` and modify the CSS variables (`--color-primary`, `--color-background`, etc.) for both `:root` (light mode) and `.dark` (dark mode).
2. **App Name**: Open `src/config.js` to change `appName`, default currency, or PPF yearly deposit limits.

---

## How to Add a New Calculator
1. Create a new formula file in `src/formulas/myCalc.js` exporting a pure calculation function.
2. Register the calculator in `src/calculatorsConfig.js` with its metadata, default inputs, and result mappings.
3. Add input field renderers in `src/screens/Calculator.tsx` if custom input controls are needed.

---

## Wrapping into an Android Project (APK)
This app can easily be wrapped into a native Android application using **Capacitor** or **Cordova**:

1. Install Capacitor:
   ```bash
   npm install @capacitor/core @capacitor/cli
   npx cap init
   ```
2. Build the web app:
   ```bash
   npm run build
   ```
3. Add Android platform:
   ```bash
   npm install @capacitor/android
   npx cap add android
   ```
4. Open Android Studio and build APK:
   ```bash
   npx cap open android
   ```
