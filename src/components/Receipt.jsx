import { DENOM_COL_1, DENOM_COL_2, EXPENSE_FIELDS, formatDateSlash } from "../utils/denominations";

export default function Receipt({ report, settings }) {
  if (!report) return null;
  const {
    date, openingBalance, day, night, expenses, extraIncome,
    totalDayCash, totalNightCash, totalExpenses, receiveAmount,
  } = report;

  const usedIn = (counts, list) => list.filter((d) => parseInt(counts[d]) > 0);

  return (
    <div className="receipt" id="receipt-print-area">
      <div className="receipt-header">
        <div className="shop">{settings.shopName}</div>
        <div className="addr">{settings.address} · Cell: {settings.phone}</div>
        <div className="meta">Date: {formatDateSlash(date)}</div>
      </div>

      <div className="receipt-cols">
        <div className="receipt-col">
          <div className="receipt-col-title">Day</div>
          {[...DENOM_COL_1, ...DENOM_COL_2].filter(d => parseInt(day[d]) > 0).map((d) => (
            <div className="receipt-row" key={d}>
              <span>৳{d} × {day[d]}</span>
              <span>{(d * parseInt(day[d])).toLocaleString()}</span>
            </div>
          ))}
          <div className="receipt-row receipt-total"><span>Total Day</span><span>{totalDayCash.toLocaleString()}</span></div>
        </div>
        <div className="receipt-col">
          <div className="receipt-col-title">Night</div>
          {[...DENOM_COL_1, ...DENOM_COL_2].filter(d => parseInt(night[d]) > 0).map((d) => (
            <div className="receipt-row" key={d}>
              <span>৳{d} × {night[d]}</span>
              <span>{(d * parseInt(night[d])).toLocaleString()}</span>
            </div>
          ))}
          <div className="receipt-row receipt-total"><span>Total Night</span><span>{totalNightCash.toLocaleString()}</span></div>
        </div>
      </div>

      <div>
        <div className="receipt-summary-row"><span>Opening Balance</span><span>{(parseInt(openingBalance) || 0).toLocaleString()}</span></div>
        <div className="receipt-summary-row"><span>Total Night Cash</span><span>{totalNightCash.toLocaleString()}</span></div>
        <div className="receipt-summary-row"><span>Total Day Cash</span><span>-{totalDayCash.toLocaleString()}</span></div>
        {EXPENSE_FIELDS.map((f) => {
          const val = parseInt(expenses[f.key]) || 0;
          if (!val) return null;
          return (
            <div className="receipt-summary-row" key={f.key}>
              <span>{f.label}</span><span>-{val.toLocaleString()}</span>
            </div>
          );
        })}
        {parseInt(extraIncome) > 0 && (
          <div className="receipt-summary-row"><span>Extra Income</span><span>+{parseInt(extraIncome).toLocaleString()}</span></div>
        )}
        <div className="receipt-summary-row big"><span>Receive Amount</span><span>{receiveAmount.toLocaleString()}</span></div>
      </div>

      <div className="receipt-footer">Alhamdulillah · {report.submittedBy || "Staff"}</div>
    </div>
  );
}
