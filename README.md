# Finora Calc - Mobile Financial Calculator Suite

A complete mobile-first financial calculator web application built with React, Vite, and Tailwind CSS. It runs fully offline with no backend required, optimized for mobile devices (360px wide phone feel).

---

## Features
- **10 Calculators**: EMI, SIP, SWP, Lumpsum, FD, RD, PPF, GST, Interest (Simple & Compound), and Loan Compare.
- **Pure Formulas & Tests**: Accurate calculations with automated verification tests (`src/formulas/tests.js`).
- **Export & Share**: Generate PDF reports with jsPDF and share via Capacitor native Share/Filesystem or Web Share API / download.
- **History & Settings**: Save calculations to localStorage, toggle dark/light mode, Indian or international number formatting, and currency symbols.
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

### Reskinming Colors
Open `src/theme.css` and modify the CSS variables (`--color-primary`, `--color-background`, etc.) for both `:root` (light mode) and `.dark` (dark mode).

### Changing App Name, App ID, and AdMob ID
1. **App Name**: Update `appName` in `src/config.js` and `"name"` in `package.json` & `metadata.json`.
2. **App ID (Capacitor)**: Open `capacitor.config.json` (or create one) and change the `appId` (e.g. `com.yourname.finoracalc`).
3. **AdMob ID**: Update the banner ad placeholder in `src/config.js` or integrate your AdMob SDK plugin for Capacitor (e.g. `@capacitor-community/admob`).

---

## How to Build the Android APK

1. Initialize and build the web app:
   ```bash
   npm run build
   ```
2. Install Capacitor and add Android platform:
   ```bash
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap init
   ```
3. Add the Android platform:
   ```bash
   npx cap add android
   ```
4. Sync web assets to Android:
   ```bash
   npx cap sync
   ```
5. Open Android Studio to build and generate the signed APK:
   ```bash
   npx cap open android
   ```
   In Android Studio, go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
