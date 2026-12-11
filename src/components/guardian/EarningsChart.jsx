export default function EarningsChart({ data = [] }) {
  const max = Math.max(...data.map((d) => d.amount), 1);

  return (
    <div>
      <div className="gdn-chart" role="img" aria-label="Monthly Commission Earnings Chart (Demo Data)">
        {data.map((item) => {
          const heightPct = Math.max(14, Math.round((item.amount / max) * 100));
          return (
            <div key={item.month} className="gdn-chart__col">
              <span className="gdn-chart__value">₹{(item.amount / 1000).toFixed(0)}k</span>
              <div
                className="gdn-chart__bar"
                style={{ height: `${heightPct}%` }}
                title={`${item.month}: ₹${item.amount.toLocaleString('en-IN')} (Demo)`}
              />
              <span className="gdn-chart__label">{item.month}</span>
            </div>
          );
        })}
      </div>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.65rem', textAlign: 'center' }}>
        Sample monthly commission demonstration figures (INR) — no live payout system connected.
      </p>
    </div>
  );
}
