import DenominationGrid from "../components/DenominationGrid";
import { StepIndicator } from "./NewReportDay";
import {
  calcCashTotal, calcExpenseTotal, calcReceiveAmount,
  EXPENSE_FIELDS, formatBDT,
} from "../utils/denominations";
import { IconMoon, IconArrowLeft, IconCheck } from "../components/icons";

export default function NewReportNight({ draft, setDraft, onBack, onSave }) {
  const totalDayCash = calcCashTotal(draft.day);
  const totalNightCash = calcCashTotal(draft.night);
  const totalExpenses = calcExpenseTotal(draft.expenses);
  const receiveAmount = calcReceiveAmount({
    totalDayCash, totalNightCash, totalExpenses, extraIncome: draft.extraIncome,
  });

  const updateNight = (denom, val) => {
    setDraft((prev) => ({ ...prev, night: { ...prev.night, [denom]: val } }));
  };

  const updateExpense = (key, val) => {
    setDraft((prev) => ({ ...prev, expenses: { ...prev.expenses, [key]: val } }));
  };

  return (
    <div className="page-body">
      <StepIndicator current={2} />

      <div className="two-col" style={{ gridTemplateColumns: "2.2fr 1fr" }}>
        <div>
          <DenominationGrid
            counts={draft.night}
            onChange={updateNight}
            total={totalNightCash}
            label="Night Cash Count"
          />

          <div className="two-col">
            <div className="card">
              <div className="card-title">Expenses & Extra</div>
              {EXPENSE_FIELDS.map((f) => (
                <div className="expense-row" key={f.key}>
                  <label>{f.label}</label>
                  <input
                    type="number" min="0" placeholder="0"
                    value={draft.expenses[f.key]}
                    onChange={(e) => updateExpense(f.key, e.target.value)}
                  />
                </div>
              ))}
              <div className="expense-row">
                <label style={{ fontWeight: 600, color: "var(--green)" }}>Extra Income</label>
                <input
                  type="number" min="0" placeholder="0"
                  value={draft.extraIncome}
                  onChange={(e) => setDraft((prev) => ({ ...prev, extraIncome: e.target.value }))}
                />
              </div>
            </div>

            <div className="card">
              <div className="card-title">Summary</div>
              <div className="kv-list">
                <Row k="Opening Balance" v={formatBDT(draft.openingBalance)} />
                <Row k="Total Day Cash" v={formatBDT(totalDayCash)} />
                <Row k="Total Night Cash" v={formatBDT(totalNightCash)} />
                <Row k="Total Expenses" v={formatBDT(totalExpenses)} />
                <Row k="Extra Income" v={formatBDT(draft.extraIncome)} />
                <div className="kv-row total">
                  <span className="k">Receive Amount</span>
                  <span className="v" style={{ color: receiveAmount >= 0 ? "var(--green)" : "var(--red)" }}>
                    {formatBDT(receiveAmount)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button className="btn" onClick={onBack}><IconArrowLeft /> Back</button>
            <button className="btn btn-success" onClick={() => onSave({ totalDayCash, totalNightCash, totalExpenses, receiveAmount })}>
              <IconCheck /> Save Report
            </button>
          </div>
        </div>

        <div className="card" style={{ background: "#ede9fe", border: "none" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#7c3aed", marginBottom: 12 }}>
            <IconMoon />
          </div>
          <Tip text="Enter the night cash count." />
          <Tip text="Add expenses and any extra income found in the till." />
          <Tip text="The final receive amount is calculated automatically." />
          <Tip text="Click Save to store today's report." />
        </div>
      </div>
    </div>
  );
}

function Tip({ text }) {
  return <p style={{ fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 12 }}>{text}</p>;
}

function Row({ k, v }) {
  return <div className="kv-row"><span className="k">{k}</span><span className="v">{v}</span></div>;
}
