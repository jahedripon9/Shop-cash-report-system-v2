import {
  IconDashboard, IconPlus, IconHistory, IconSummary,
  IconSettings, IconBackup, IconLogout, IconReceipt,
} from "./icons";

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: IconDashboard },
  { key: "new-day", label: "New Report", icon: IconPlus },
  { key: "history", label: "Reports History", icon: IconHistory },
  { key: "monthly-summary", label: "Summary", icon: IconSummary },
  { key: "settings", label: "Settings", icon: IconSettings },
  { key: "backup", label: "Backup", icon: IconBackup },
];

export default function Sidebar({ page, onNavigate, shopName }) {
  // Highlight "New Report" for both wizard steps
  const isActive = (key) => {
    if (key === "new-day") return page === "new-day" || page === "new-night";
    return page === key;
  };

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <div className="logo"><IconReceipt /></div>
        <div className="name">{shopName}</div>
      </div>

      <div className="sidebar-nav">
        {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            className={`sidebar-link ${isActive(key) ? "active" : ""}`}
            onClick={() => onNavigate(key)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <button className="sidebar-link" onClick={() => onNavigate("logout")}>
          <IconLogout />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
