import { useMemo } from "react";
import { formatBDT } from "../utils/denominations";
import { IconSummary } from "../components/icons";

export default function MonthlySummary({ reports }) {
  const byMonth = useMemo(() => {
    const groups = {};
    reports.forEach((r) => {
      const month = r.date.slice(0, 7); // YYYY-MM
      if (!groups[month]) groups[month] = { receive: 0, expenses: 0, count: 0 };
      groups[month].receive += r.receiveAmount;
      groups[month].expenses += r.totalExpenses;
      groups[month].count += 1;
    });
    return Object.entries(groups).sort((a, b) => b[0].localeCompare(a[0]));
  }, [reports]);

  const monthLabel = (m) => {
    const [y, mo] = m.split("-");
    return new Date(y, mo - 1).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  };

  if (reports.length === 0) {
    return (
      <div className="page-body">
        <div className="empty-state">
          <IconSummary />
          <p>No data yet. Save a few daily reports to see monthly trends here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-body">
      <div className="card">
        <div className="card-title">Monthly Summary</div>
        <table className="history-table">
          <thead>
            <tr><th>Month</th><th>Reports</th><th>Total Expenses</th><th>Total Receive</th></tr>
          </thead>
          <tbody>
            {byMonth.map(([month, data]) => (
              <tr key={month}>
                <td>{monthLabel(month)}</td>
                <td>{data.count}</td>
                <td className="amount-cell">{formatBDT(data.expenses)}</td>
                <td className="amount-cell" style={{ fontWeight: 600, color: "var(--green)" }}>{formatBDT(data.receive)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
