import React from 'react';

export default function Metric({ label, value, hint, icon: Icon, tone = 'violet' }) {
  return (
    <div className={`metric-tile metric-${tone}`}>
      <div className="metric-top"><span>{label}</span>{Icon && <Icon size={16} strokeWidth={1.8} />}</div>
      <strong>{value ?? '—'}</strong>
      {hint && <small>{hint}</small>}
    </div>
  );
}
