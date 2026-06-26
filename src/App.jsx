import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Receipt from "./components/Receipt";
import Dashboard from "./pages/Dashboard";
import NewReportDay from "./pages/NewReportDay";
import NewReportNight from "./pages/NewReportNight";
import ReportsHistory from "./pages/ReportsHistory";
import ReportView from "./pages/ReportView";
import Settings from "./pages/Settings";
import Backup from "./pages/Backup";
import MonthlySummary from "./pages/MonthlySummary";
import { IconCalendar } from "./components/icons";
import { emptyCount, emptyExpenses, todayStr } from "./utils/denominations";
import { loadReports, saveReports, loadSettings, saveSettings } from "./utils/storage";

const PAGE_TITLES = {
  dashboard: "Dashboard",
  "new-day": "New Daily Report",
  "new-night": "Night Entry & Expenses",
  history: "Reports History",
  view: "Report Details",
  settings: "Settings",
  backup: "Backup & Restore",
  "monthly-summary": "Monthly Summary",
};

const blankDraft = (openingBalance = "") => ({
  id: null,
  date: todayStr(),
  openingBalance,
  day: emptyCount(),
  night: emptyCount(),
  expenses: emptyExpenses(),
  extraIncome: "",
  submittedBy: "Jahed",
});

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [reports, setReports] = useState([]);
  const [settings, setSettings] = useState(loadSettings());
  const [draft, setDraft] = useState(blankDraft());
  const [selectedReport, setSelectedReport] = useState(null);
  const [printQueued, setPrintQueued] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setReports(loadReports());
  }, []);

  useEffect(() => {
    if (printQueued) {
      const t = setTimeout(() => {
        window.print();
        setPrintQueued(null);
      }, 150);
      return () => clearTimeout(t);
    }
  }, [printQueued]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const navigate = (key) => {
    if (key === "logout") {
      showToast("No authentication is configured in this demo build.");
      return;
    }
    if (key === "new-day") {
      // Pre-fill opening balance with the most recent report's receive amount
      const latest = reports[0];
      setDraft(blankDraft(latest ? String(latest.receiveAmount) : ""));
    }
    setPage(key);
  };

  const goToNight = () => setPage("new-night");
  const goBackToDay = () => setPage("new-day");

  const saveReport = (totals) => {
    const finalized = {
      ...draft,
      id: draft.id || Date.now(),
      ...totals,
    };
    const updated = [finalized, ...reports.filter((r) => r.id !== finalized.id && r.date !== finalized.date)];
    updated.sort((a, b) => b.date.localeCompare(a.date));
    setReports(updated);
    saveReports(updated);
    showToast("Report saved successfully!");
    setPage("dashboard");
  };

  const viewReport = (report) => {
    setSelectedReport(report);
    setPage("view");
  };

  const editReport = (report) => {
    setDraft({
      id: report.id,
      date: report.date,
      openingBalance: String(report.openingBalance || ""),
      day: report.day,
      night: report.night,
      expenses: report.expenses,
      extraIncome: String(report.extraIncome || ""),
      submittedBy: report.submittedBy || "Jahed",
    });
    setPage("new-day");
  };

  const deleteReport = (id) => {
    const updated = reports.filter((r) => r.id !== id);
    setReports(updated);
    saveReports(updated);
    showToast("Report deleted.");
    setPage("history");
  };

  const printReport = (report) => {
    setSelectedReport(report);
    setPrintQueued(report);
  };

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const handleImported = () => {
    setReports(loadReports());
    setSettings(loadSettings());
  };

  const todayLabel = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "2-digit", month: "short", year: "numeric" });

  return (
    <div className="app-shell">
      <Sidebar page={page} onNavigate={navigate} shopName={settings.shopName} />

      <div className="main">
        <div className="page-header">
          <h1>{PAGE_TITLES[page]}</h1>
          {page === "dashboard" && (
            <div className="date-pill"><IconCalendar style={{ width: 14, height: 14 }} /> {todayLabel}</div>
          )}
        </div>

        {page === "dashboard" && (
          <Dashboard reports={reports} onNavigate={navigate} onViewReport={viewReport} settings={settings} />
        )}

        {page === "new-day" && (
          <NewReportDay draft={draft} setDraft={setDraft} onCancel={() => navigate("dashboard")} onNext={goToNight} />
        )}

        {page === "new-night" && (
          <NewReportNight draft={draft} setDraft={setDraft} onBack={goBackToDay} onSave={saveReport} />
        )}

        {page === "history" && (
          <ReportsHistory
            reports={reports}
            onView={viewReport}
            onPrint={printReport}
            onEdit={editReport}
            onDelete={deleteReport}
          />
        )}

        {page === "view" && (
          <ReportView
            report={selectedReport}
            settings={settings}
            onBack={() => setPage("history")}
            onPrint={printReport}
            onEdit={editReport}
            onDelete={deleteReport}
          />
        )}

        {page === "settings" && (
          <Settings settings={settings} onSave={handleSaveSettings} />
        )}

        {page === "backup" && (
          <Backup onImported={handleImported} />
        )}

        {page === "monthly-summary" && (
          <MonthlySummary reports={reports} />
        )}
      </div>

      {/* Kept off-screen on screen; @media print rules in styles.css reveal only this. */}
      <div className="print-only-wrapper">
        <Receipt report={selectedReport} settings={settings} />
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
