# Finora Calc - Mobile Financial Calculator Suite

A complete mobile-first financial calculator web application built with React, Vite, and Tailwind CSS. It runs fully offline with no backend required, optimized for mobile devices (360px wide phone feel).

---

## Features
- **11 Calculators**: EMI, SIP, SWP, Lumpsum, FD, RD, PPF, GST, Interest (Simple & Compound), Loan Affordability, and Loan Compare.
- **Pure Formulas & Tests**: Accurate calculations with automated verification tests (`src/formulas/tests.js`).
- **Export & Share**: Generate PDF reports with jsPDF and share via Capacitor native Share/Filesystem or Web Share API / download.
- **History & Settings**: Save calculations to localStorage, toggle dark/light mode, Indian or international number formatting, and currency symbols.
- **Offline Assistant**: A built-in rule-based Assistant explains calculator topics and solves basic arithmetic without an AI API.
- **100% Private**: No permissions required (no camera, location, or login).

## Calculation assumptions

- **PPF:** Assumes each yearly deposit is made by 5 April and the interest rate remains constant throughout the tenure.
- **SWP:** Assumes the monthly return is applied first, followed by the withdrawal at month-end.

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

## How to Reskin & Configure

### Reskinning Colors
Open `src/theme.css` and modify the CSS variables (`--color-primary`, `--color-background`, etc.) for both `:root` (light mode) and `.dark` (dark mode).

### Changing App Name, App ID, and AdMob ID
1. **App Name**: Update `appName` in `src/config.js` and `"name"` in `package.json` & `metadata.json`.
2. **App ID (Capacitor)**: Open `capacitor.config.json` (or create one) and change the `appId` (e.g. `com.yourname.finoracalc`).
3. **AdMob ID**: Update the banner ad placeholder in `src/config.js` or integrate your AdMob SDK plugin for Capacitor (e.g. `@capacitor-community/admob`).

---

## How to Build the Android APK

The project already includes Capacitor configuration and the Android platform workflow.

### Build locally
1. Build the web application:
   ```bash
   npm run build
   ```
2. Sync the web assets to Android:
   ```bash
   npx cap sync android
   ```
3. Open Android Studio:
   ```bash
   npx cap open android
   ```
   In Android Studio, go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

### Build with GitHub Actions
The included workflow at `.github/workflows/android-apk.yml` runs automatically when changes are pushed to the `main` branch, or can be started manually from the Actions tab. It builds and verifies a **debug APK**, then uploads it as a workflow artifact.

---

## Version 1.1.0 — Changelog

- Fixed PDF export: rupee amounts now print correctly as "Rs.".
- Added the Loan Affordability calculator (11 calculators in total).
- Added an offline, rule-based Assistant for calculator explanations and basic arithmetic.
- Documented the PPF and SWP calculation assumptions.
- Improved the visibility of the EMI amortization schedule.
- Updated this README with reskinning and build instructions.
