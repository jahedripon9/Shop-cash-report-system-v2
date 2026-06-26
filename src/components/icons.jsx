// Lightweight inline icon set — no external icon library dependency.
// Each icon accepts standard SVG props (className, style, etc.)

const base = (props) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  ...props,
});

export const IconDashboard = (p) => (
  <svg {...base(p)}><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>
);
export const IconPlus = (p) => (
  <svg {...base(p)}><path d="M12 5v14M5 12h14"/></svg>
);
export const IconHistory = (p) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
);
export const IconSummary = (p) => (
  <svg {...base(p)}><path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/></svg>
);
export const IconSettings = (p) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009.07 19a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 005 14.6a1.65 1.65 0 00-1.51-1H3.4a2 2 0 110-4H3.5A1.65 1.65 0 005 8.6a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 008.4 4.27a1.65 1.65 0 001-1.51V2.6a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019 8.4c.2.34.5.6.86.74a1.65 1.65 0 001-1.51V7.4a2 2 0 114 0z"/></svg>
);
export const IconBackup = (p) => (
  <svg {...base(p)}><path d="M21 12a9 9 0 10-9 9c2.5 0 4.7-1.1 6.2-2.8M21 12v6M21 12h-6"/></svg>
);
export const IconLogout = (p) => (
  <svg {...base(p)}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>
);
export const IconWallet = (p) => (
  <svg {...base(p)}><rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20M16 14h2"/></svg>
);
export const IconMoon = (p) => (
  <svg {...base(p)}><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>
);
export const IconSun = (p) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
);
export const IconReceipt = (p) => (
  <svg {...base(p)}><path d="M4 2h16v20l-3-2-2 2-2-2-2 2-2-2-2 2-3-2V2z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>
);
export const IconCalendar = (p) => (
  <svg {...base(p)}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
);
export const IconEye = (p) => (
  <svg {...base(p)}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>
);
export const IconPrinter = (p) => (
  <svg {...base(p)}><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z"/></svg>
);
export const IconEdit = (p) => (
  <svg {...base(p)}><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
);
export const IconTrash = (p) => (
  <svg {...base(p)}><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
);
export const IconArrowRight = (p) => (
  <svg {...base(p)}><path d="M5 12h14M13 5l7 7-7 7"/></svg>
);
export const IconArrowLeft = (p) => (
  <svg {...base(p)}><path d="M19 12H5M11 19l-7-7 7-7"/></svg>
);
export const IconChevronLeft = (p) => (
  <svg {...base(p)}><path d="M15 18l-6-6 6-6"/></svg>
);
export const IconChevronRight = (p) => (
  <svg {...base(p)}><path d="M9 18l6-6-6-6"/></svg>
);
export const IconDownload = (p) => (
  <svg {...base(p)}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
);
export const IconUpload = (p) => (
  <svg {...base(p)}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
);
export const IconCheck = (p) => (
  <svg {...base(p)}><path d="M20 6L9 17l-5-5"/></svg>
);
export const IconSmile = (p) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg>
);
export const IconBolt = (p) => (
  <svg {...base(p)}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
);
export const IconChart = (p) => (
  <svg {...base(p)}><path d="M3 3v18h18"/><rect x="7" y="13" width="3" height="5"/><rect x="12" y="9" width="3" height="9"/><rect x="17" y="6" width="3" height="12"/></svg>
);
export const IconSearch = (p) => (
  <svg {...base(p)}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
);
