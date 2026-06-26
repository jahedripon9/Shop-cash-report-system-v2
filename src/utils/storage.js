const REPORTS_KEY = "shop_reports_v2";
const SETTINGS_KEY = "shop_settings_v2";

export const DEFAULT_SETTINGS = {
  shopName: "Master Photostate & Telecom",
  address: "15, Surma Market, Sylhet-3100",
  phone: "01726 308391",
};

export function loadReports() {
  try {
    const raw = localStorage.getItem(REPORTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveReports(reports) {
  localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
}

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function exportBackup() {
  const data = {
    reports: loadReports(),
    settings: loadSettings(),
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
}

export function importBackup(jsonString) {
  const data = JSON.parse(jsonString);
  if (data.reports) saveReports(data.reports);
  if (data.settings) saveSettings(data.settings);
  return data;
}
