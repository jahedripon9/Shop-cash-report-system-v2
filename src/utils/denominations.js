// Denominations split into two columns to match the UI layout
export const DENOM_COL_1 = [1000, 500, 200, 100, 50];
export const DENOM_COL_2 = [20, 10, 5, 2, 1];
export const ALL_DENOMS = [...DENOM_COL_1, ...DENOM_COL_2];

export const EXPENSE_FIELDS = [
  { key: "internet", label: "Internet" },
  { key: "stationery", label: "Stationery" },
  { key: "snacks", label: "Tea / Snacks" },
  { key: "others", label: "Others" },
];

export const emptyCount = () =>
  ALL_DENOMS.reduce((acc, d) => ({ ...acc, [d]: "" }), {});

export const emptyExpenses = () =>
  EXPENSE_FIELDS.reduce((acc, f) => ({ ...acc, [f.key]: "" }), {});

export const calcCashTotal = (counts) =>
  ALL_DENOMS.reduce((sum, d) => sum + d * (parseInt(counts[d]) || 0), 0);

export const calcExpenseTotal = (expenses) =>
  EXPENSE_FIELDS.reduce((sum, f) => sum + (parseInt(expenses[f.key]) || 0), 0);

/**
 * Receive Amount formula.
 *
 * Mirrors the shop's original paper ledger:
 *   Night cash (closing till count) is the day's gross takings.
 *   Day cash (the float counted earlier) is subtracted back out.
 *   Expenses paid out of the till are subtracted.
 *   Any extra/unaccounted cash found is added back.
 *
 * Opening Balance is kept as a separate record field (useful for
 * audit trail / pre-filling tomorrow's opening balance) rather than
 * part of this formula. Adjust here if your business logic differs.
 */
export const calcReceiveAmount = ({ totalDayCash, totalNightCash, totalExpenses, extraIncome }) =>
  totalNightCash - totalDayCash - totalExpenses + (parseInt(extraIncome) || 0);

export const todayStr = () => new Date().toISOString().slice(0, 10);

export const formatBDT = (n) => "৳" + Math.round(n || 0).toLocaleString("en-BD");

export const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

export const formatDateSlash = (dateStr) => {
  if (!dateStr) return "";
  return dateStr.split("-").reverse().join("/");
};
