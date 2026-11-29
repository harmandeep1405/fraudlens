export default function TransactionTable({ rows }) {
  if (rows.length === 0) {
    return <p className="empty">No transactions match. Try a different search or clear the filter.</p>;
  }
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Date</th><th>Account</th><th>Merchant</th><th>City</th><th>Amount</th><th>Flags</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.date}</td>
              <td>{t.account}</td>
              <td>{t.merchant}</td>
              <td>{t.city}, {t.country}</td>
              <td>${t.amount.toFixed(2)}</td>
              <td>
                {t.flags.length === 0 ? <span className="ok">Clear</span> : t.flags.map((f) => <span key={f} className="badge">{f}</span>)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
