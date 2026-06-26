import Receipt from "../components/Receipt";
import { formatBDT, formatDate } from "../utils/denominations";
import { IconArrowLeft, IconPrinter, IconEdit, IconTrash } from "../components/icons";

export default function ReportView({ report, settings, onBack, onPrint, onEdit, onDelete }) {
  if (!report) return null;

  return (
    <div className="page-body">
      <button className="btn" style={{ marginBottom: 16 }} onClick={onBack}>
        <IconArrowLeft /> Back to history
      </button>

      <div className="two-col" style={{ gridTemplateColumns: "1.3fr 1fr" }}>
        <div className="card">
          <div className="card-title">{formatDate(report.date)} — Full Report</div>
          <div className="kv-list">
            <Row k="Opening Balance" v={formatBDT(report.openingBalance)} />
            <Row k="Total Day Cash" v={formatBDT(report.totalDayCash)} />
            <Row k="Total Night Cash" v={formatBDT(report.totalNightCash)} />
            <Row k="Total Expenses" v={formatBDT(report.totalExpenses)} />
            <Row k="Extra Income" v={formatBDT(report.extraIncome)} />
            <div className="kv-row total">
              <span className="k">Receive Amount</span>
              <span className="v">{formatBDT(report.receiveAmount)}</span>
            </div>
          </div>

          <div className="form-actions">
            <button className="btn btn-danger" onClick={() => onDelete(report.id)}><IconTrash /> Delete</button>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn" onClick={() => onEdit(report)}><IconEdit /> Edit</button>
              <button className="btn btn-primary" onClick={() => onPrint(report)}><IconPrinter /> Print 4×6</button>
            </div>
          </div>
        </div>

        <div className="print-preview-wrap">
          <Receipt report={report} settings={settings} />
        </div>
      </div>
    </div>
  );
}

function Row({ k, v }) {
  return <div className="kv-row"><span className="k">{k}</span><span className="v">{v}</span></div>;
}
