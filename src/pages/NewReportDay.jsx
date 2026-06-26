import DenominationGrid from "../components/DenominationGrid";
import { calcCashTotal } from "../utils/denominations";
import { IconSun, IconArrowRight } from "../components/icons";

export default function NewReportDay({ draft, setDraft, onCancel, onNext }) {
  const totalDayCash = calcCashTotal(draft.day);

  const updateDay = (denom, val) => {
    setDraft((prev) => ({ ...prev, day: { ...prev.day, [denom]: val } }));
  };

  return (
    <div className="page-body">
      <StepIndicator current={1} />

      <div className="two-col" style={{ gridTemplateColumns: "2.2fr 1fr" }}>
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-title">New Daily Report</div>
            <div className="field-row">
              <div className="field">
                <label>Date</label>
                <input
                  type="date"
                  value={draft.date}
                  onChange={(e) => setDraft((prev) => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div className="field">
                <label>Opening Balance</label>
                <input
                  type="number" min="0" placeholder="0"
                  value={draft.openingBalance}
                  onChange={(e) => setDraft((prev) => ({ ...prev, openingBalance: e.target.value }))}
                />
              </div>
            </div>
          </div>

          <DenominationGrid
            counts={draft.day}
            onChange={updateDay}
            total={totalDayCash}
            label="Day Cash Count"
          />

          <div className="form-actions">
            <button className="btn" onClick={onCancel}>Cancel</button>
            <button className="btn btn-primary" onClick={onNext}>
              Next: Night Entry <IconArrowRight />
            </button>
          </div>
        </div>

        <div className="card" style={{ background: "var(--amber-light)", border: "none" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--amber)", marginBottom: 12 }}>
            <IconSun />
          </div>
          <Tip text="Enter the opening balance and count of each note for the day." />
          <Tip text="The total is calculated automatically as you type." />
          <Tip text="Click Next to continue to night-shift data." />
        </div>
      </div>
    </div>
  );
}

function Tip({ text }) {
  return <p style={{ fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 12 }}>{text}</p>;
}

export function StepIndicator({ current }) {
  return (
    <div className="step-indicator">
      <span className={`step-pill ${current === 1 ? "active" : "done"}`}>
        <IconSun style={{ width: 13, height: 13 }} /> Day entry
      </span>
      <span className="step-arrow">→</span>
      <span className={`step-pill ${current === 2 ? "active" : ""}`}>
        Night entry & expenses
      </span>
      <span className="step-arrow">→</span>
      <span className="step-pill">Save report</span>
    </div>
  );
}
