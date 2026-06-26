import { DENOM_COL_1, DENOM_COL_2 } from "../utils/denominations";

function DenomColumn({ denoms, counts, onChange }) {
  return (
    <table className="denom-table">
      <thead>
        <tr><th>Note</th><th>Qty</th><th>Total</th></tr>
      </thead>
      <tbody>
        {denoms.map((d) => (
          <tr key={d}>
            <td>{d}</td>
            <td>
              <input
                type="number" min="0" inputMode="numeric"
                value={counts[d]}
                placeholder="0"
                onChange={(e) => onChange(d, e.target.value)}
              />
            </td>
            <td className="total-cell">{(d * (parseInt(counts[d]) || 0)).toLocaleString("en-BD")}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function DenominationGrid({ counts, onChange, total, label }) {
  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <div className="card-title">{label}</div>
      <div className="two-col">
        <DenomColumn denoms={DENOM_COL_1} counts={counts} onChange={onChange} />
        <DenomColumn denoms={DENOM_COL_2} counts={counts} onChange={onChange} />
      </div>
      <table className="denom-table">
        <tbody>
          <tr className="denom-total-row">
            <td>Total</td>
            <td className="total-amt" style={{ textAlign: "right" }} colSpan={2}>
              ৳{total.toLocaleString("en-BD")}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
