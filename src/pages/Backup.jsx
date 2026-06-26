import { useRef, useState } from "react";
import { exportBackup, importBackup } from "../utils/storage";
import { IconDownload, IconUpload } from "../components/icons";

export default function Backup({ onImported }) {
  const fileInput = useRef();
  const [msg, setMsg] = useState("");

  const handleExport = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shop-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        importBackup(ev.target.result);
        setMsg("Backup restored successfully. Reloading…");
        onImported();
        setTimeout(() => setMsg(""), 3000);
      } catch {
        setMsg("Invalid backup file.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="page-body">
      <div className="card" style={{ maxWidth: 480 }}>
        <div className="card-title">Backup & Restore</div>
        <p style={{ fontSize: 12.5, color: "var(--text-muted)", marginBottom: 18 }}>
          All data is stored locally in this browser. Export a backup file regularly,
          especially before clearing browser data or switching devices.
        </p>

        <button className="action-btn primary" onClick={handleExport}>
          <IconDownload /> Export backup (.json)
        </button>
        <button className="action-btn" onClick={() => fileInput.current.click()}>
          <IconUpload /> Import backup file
        </button>
        <input ref={fileInput} type="file" accept=".json" style={{ display: "none" }} onChange={handleImport} />

        {msg && <p style={{ fontSize: 13, color: "var(--green)", marginTop: 12 }}>{msg}</p>}
      </div>
    </div>
  );
}
