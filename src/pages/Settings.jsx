import { useState } from "react";
import { IconCheck } from "../components/icons";

export default function Settings({ settings, onSave }) {
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page-body">
      <div className="card" style={{ maxWidth: 480 }}>
        <div className="card-title">Shop Information</div>
        <p style={{ fontSize: 12.5, color: "var(--text-muted)", marginBottom: 16 }}>
          This information appears on the header of every printed report.
        </p>

        <div className="field" style={{ marginBottom: 14 }}>
          <label>Shop name</label>
          <input type="text" value={form.shopName} onChange={(e) => setForm({ ...form, shopName: e.target.value })} />
        </div>
        <div className="field" style={{ marginBottom: 14 }}>
          <label>Address</label>
          <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        <div className="field" style={{ marginBottom: 18 }}>
          <label>Phone</label>
          <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>

        <button className="btn btn-primary" onClick={handleSave}>
          <IconCheck /> Save settings
        </button>
        {saved && <span style={{ marginLeft: 12, fontSize: 13, color: "var(--green)" }}>Saved!</span>}
      </div>
    </div>
  );
}
