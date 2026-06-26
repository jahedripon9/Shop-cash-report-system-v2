import { useState, useMemo } from "react";
import { formatBDT, formatDate } from "../utils/denominations";
import {
  IconEye, IconPrinter, IconEdit, IconTrash,
  IconChevronLeft, IconChevronRight, IconHistory,
} from "../components/icons";

const PAGE_SIZE = 8;

export default function ReportsHistory({ reports, onView, onPrint, onEdit, onDelete }) {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      if (fromDate && r.date < fromDate) return false;
      if (toDate && r.date > toDate) return false;
      if (search && !r.submittedBy?.toLowerCase().includes(search.toLowerCase()) && !r.date.includes(search)) return false;
      return true;
    });
  }, [reports, fromDate, toDate, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="page-body">
      <div className="card">
        <div className="card-title">Reports History</div>

        <div className="filter-bar">
          <input type="date" value={fromDate} onChange={(e) => { setFromDate(e.target.value); setPage(1); }} />
          <span className="sep">to</span>
          <input type="date" value={toDate} onChange={(e) => { setToDate(e.target.value); setPage(1); }} />
          <input
            type="text" placeholder="Search by name or date…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <IconHistory />
            <p>No reports found{reports.length > 0 ? " for this filter." : ". Save your first report to see it here."}</p>
          </div>
        ) : (
          <>
            <table className="history-table">
              <thead>
                <tr>
                  <th>Date</th><th>Opening</th><th>Night Total</th><th>Expenses</th>
                  <th>Extra</th><th>Receive</th><th>Status</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((r) => (
                  <tr key={r.id}>
                    <td>{formatDate(r.date)}</td>
                    <td className="amount-cell">{formatBDT(r.openingBalance)}</td>
                    <td className="amount-cell">{formatBDT(r.totalNightCash)}</td>
                    <td className="amount-cell">{formatBDT(r.totalExpenses)}</td>
                    <td className="amount-cell">{formatBDT(r.extraIncome)}</td>
                    <td className="amount-cell" style={{ fontWeight: 600 }}>{formatBDT(r.receiveAmount)}</td>
                    <td><span className="status-badge">Closed</span></td>
                    <td>
                      <div className="row-actions">
                        <button className="icon-action" title="View" onClick={() => onView(r)}><IconEye /></button>
                        <button className="icon-action" title="Print" onClick={() => onPrint(r)}><IconPrinter /></button>
                        <button className="icon-action" title="Edit" onClick={() => onEdit(r)}><IconEdit /></button>
                        <button className="icon-action danger" title="Delete" onClick={() => onDelete(r.id)}><IconTrash /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="pagination-row">
              <span>Showing {(page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} entries</span>
              <div className="page-btns">
                <button className="page-btn" disabled={page === 1} onClick={() => setPage((p) => p - 1)}><IconChevronLeft /></button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button key={n} className={`page-btn ${n === page ? "active" : ""}`} onClick={() => setPage(n)}>{n}</button>
                ))}
                <button className="page-btn" disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}><IconChevronRight /></button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="card" style={{ marginTop: 16, background: "var(--blue-light)", border: "none" }}>
        <ul style={{ fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.9, paddingLeft: 18 }}>
          <li>View all previous reports.</li>
          <li>Search by date range or staff name.</li>
          <li>View, print, edit, or delete any report.</li>
        </ul>
      </div>
    </div>
  );
}
