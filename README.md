# Daily Cash Report System — Master Photostate & Telecom

A full MERN-stack web app matching the Dashboard → New Report → History → Print 4×6 flow.

---

## Project Structure

```
shop-app-v2/
├── index.html
├── package.json              ← React (frontend)
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx                ← Top-level state + navigation
│   ├── styles.css             ← All app styling
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── DenominationGrid.jsx
│   │   ├── Receipt.jsx        ← 4×6 print template
│   │   └── icons.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── NewReportDay.jsx   ← wizard step 1
│   │   ├── NewReportNight.jsx ← wizard step 2
│   │   ├── ReportsHistory.jsx
│   │   ├── ReportView.jsx
│   │   ├── Settings.jsx
│   │   ├── Backup.jsx
│   │   └── MonthlySummary.jsx
│   └── utils/
│       ├── denominations.js   ← constants + calculations
│       └── storage.js         ← localStorage helpers
└── server/
    ├── server.js
    ├── package.json
    ├── .env.example
    ├── models/
    │   ├── Report.js
    │   └── Settings.js
    └── routes/
        ├── reports.js
        └── settings.js
```

---

## Quick Start

### 1. Frontend

```bash
cd shop-app-v2
npm install
npm run dev
```
Opens at `http://localhost:5173`. **Works immediately** — all data is saved to the browser's `localStorage`, no backend required.

### 2. Backend (optional — for shared/cloud MongoDB storage)

```bash
# Install MongoDB Community Edition first:
# https://www.mongodb.com/try/download/community

cd server
npm install
cp .env.example .env
npm run dev
```
Runs at `http://localhost:5000`.

---

## How It Works (matches the flow diagram)

1. **Create New Report** — click from Dashboard or sidebar
2. **Day Entry** — enter opening balance + day cash count (auto-totals)
3. **Night Entry** — enter night cash count + expenses + extra income
4. **Auto Calculation** — Receive Amount is computed live
5. **Save Report** — stored, appears in Dashboard + History
6. **Print / Download** — 4×6 receipt-style printout
7. **History** — view, filter, edit, print, or delete any past day

---

## Connecting Frontend to MongoDB Backend

Currently the app reads/writes via `src/utils/storage.js` (localStorage). To switch to the API, replace those calls in `App.jsx` with `fetch()`:

```js
// Load all reports
const res = await fetch('http://localhost:5000/api/reports');
const data = await res.json();
setReports(data);

// Save a report
await fetch('http://localhost:5000/api/reports', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(finalized),
});

// Delete a report
await fetch(`http://localhost:5000/api/reports/${id}`, { method: 'DELETE' });
```

---

## API Endpoints

| Method | Endpoint                         | Description                          |
|--------|-----------------------------------|---------------------------------------|
| GET    | /api/reports?from=&to=&search=   | List reports, with optional filters   |
| GET    | /api/reports/:id                 | Get one full report                   |
| POST   | /api/reports                     | Create/replace a day's report (upsert)|
| DELETE | /api/reports/:id                 | Delete a report                       |
| GET    | /api/settings                    | Get shop info (name/address/phone)    |
| PUT    | /api/settings                    | Update shop info                      |

---

## Receive Amount Formula

```
Receive Amount = Total Night Cash − Total Day Cash − Total Expenses + Extra Income
```

This mirrors the shop's original paper ledger logic (night closing count minus the
day float, minus money spent, plus anything extra found). **Opening Balance** is kept
as a separate record field — it pre-fills from the previous day's Receive Amount and
is shown on the dashboard/print-out for reference, but isn't part of the formula.
If your actual bookkeeping differs, this is the one place to change it:
`src/utils/denominations.js` → `calcReceiveAmount()`.

---

## Print Output

Click any **Print** icon/button. The browser print dialog opens with:
```css
@page { size: 4in 6in; margin: 4mm; }
```
Set your printer's paper size to **4×6 inches** for an exact fit.

---

## Backup

Since data lives in the browser by default, use the **Backup** page to export a
`.json` snapshot regularly, or import one to restore on a new device/browser.
