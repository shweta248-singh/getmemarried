export default function AdminAnalyticsChart({ data = [], color = 'var(--color-champagne-gold)' }) {
  const maxVal = Math.max(1, ...data.map((d) => Number(d.value || 0)));

  return (
    <div className="adm-chart-bars" role="img" aria-label="Platform Analytics Chart">
      {data.map((item) => {
        const pct = Math.max(8, Math.round((Number(item.value || 0) / maxVal) * 100));
        return (
          <div key={item.label} className="adm-chart-col">
            <span className="adm-chart-col__val">{item.displayValue ?? item.value}</span>
            <div
              className="adm-chart-col__bar"
              style={{ height: `${pct}%`, backgroundColor: item.color || color }}
            />
            <span className="adm-chart-col__lbl">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
