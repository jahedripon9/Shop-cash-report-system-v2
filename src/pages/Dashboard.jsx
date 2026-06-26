import {
  IconWallet, IconMoon, IconReceipt,
  IconPlus, IconEye, IconHistory, IconChart, IconBolt, IconSmile,
} from "../components/icons";
import { formatBDT, formatDate, todayStr } from "../utils/denominations";

export default function Dashboard({ reports, onNavigate, onViewReport, settings }) {
  const today = todayStr();
  const todayReport = reports.find((r) => r.date === today);

  const stats = todayReport || {
    openingBalance: 0, totalNightCash: 0, totalExpenses: 0, receiveAmount: 0,
  };

  return (
    <div className="page-body">
      <div className="two-col" style={{ gridTemplateColumns: "2.4fr 1fr", alignItems: "start" }}>
        <div>
          <div className="stat-grid">
            <StatCard icon={<IconWallet />} color="blue" label="Today's Opening" value={formatBDT(stats.openingBalance)} />
            <StatCard icon={<IconMoon />} color="purple" label="Today's Night Total" value={formatBDT(stats.totalNightCash)} />
            <StatCard icon={<IconReceipt />} color="red" label="Today's Expenses" value={formatBDT(stats.totalExpenses)} />
            <StatCard icon={<IconWallet />} color="green" label="Today's Receive" value={formatBDT(stats.receiveAmount)} />
          </div>

          <div className="two-col">
            <div className="card">
              <div className="card-title">Today Summary</div>
              {todayReport ? (
                <div className="kv-list">
                  <Row k="Opening Balance" v={formatBDT(todayReport.openingBalance)} />
                  <Row k="Total Day Cash" v={formatBDT(todayReport.totalDayCash)} />
                  <Row k="Total Night Cash" v={formatBDT(todayReport.totalNightCash)} />
                  <Row k="Total Expenses" v={formatBDT(todayReport.totalExpenses)} />
                  <Row k="Extra Income" v={formatBDT(todayReport.extraIncome)} />
                  <div className="kv-row total">
                    <span className="k">Receive Amount</span>
                    <span className="v">{formatBDT(todayReport.receiveAmount)}</span>
                  </div>
                </div>
              ) : (
                <div className="empty-state" style={{ padding: "28px 10px" }}>
                  <IconReceipt />
                  <p>No report saved for today yet.</p>
                </div>
              )}
            </div>

            <div className="card">
              <div className="card-title">Quick Actions</div>
              <button className="action-btn primary" onClick={() => onNavigate("new-day")}>
                <IconPlus /> Create New Report
              </button>
              <button
                className="action-btn"
                disabled={!todayReport}
                style={!todayReport ? { opacity: 0.5, cursor: "not-allowed" } : {}}
                onClick={() => todayReport && onViewReport(todayReport)}
              >
                <IconEye /> View Today's Report
              </button>
              <button className="action-btn" onClick={() => onNavigate("history")}>
                <IconHistory /> Reports History
              </button>
            </div>
          </div>
        </div>

        <div className="card" style={{ background: "var(--blue-light)", border: "none" }}>
          <div className="card-title" style={{ color: "var(--blue)" }}>Dashboard</div>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16, lineHeight: 1.5 }}>
            Get a quick overview of today's financial summary.
          </p>
          <InfoItem icon={<IconChart />} text="Today's opening, night total, expenses and final receive amount." />
          <InfoItem icon={<IconBolt />} text="Quick actions to create a new report or view history." />
          <InfoItem icon={<IconSmile />} text="Clean and easy to understand interface." />
        </div>
      </div>

      <p style={{ textAlign: "center", fontSize: 11, color: "var(--text-light)", marginTop: 24 }}>
        © {new Date().getFullYear()} {settings.shopName}. All rights reserved.
      </p>
    </div>
  );
}

function StatCard({ icon, color, label, value }) {
  const colors = {
    blue: { bg: "var(--blue-light)", fg: "var(--blue)" },
    purple: { bg: "#f3e8ff", fg: "#9333ea" },
    red: { bg: "var(--red-light)", fg: "var(--red)" },
    green: { bg: "var(--green-light)", fg: "var(--green)" },
  }[color];
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: colors.bg, color: colors.fg }}>{icon}</div>
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
      </div>
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div className="kv-row"><span className="k">{k}</span><span className="v">{v}</span></div>
  );
}

function InfoItem({ icon, text }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 14 }}>
      <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--blue)", flexShrink: 0 }}>
        {icon}
      </div>
      <p style={{ fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.5, paddingTop: 5 }}>{text}</p>
    </div>
  );
}
