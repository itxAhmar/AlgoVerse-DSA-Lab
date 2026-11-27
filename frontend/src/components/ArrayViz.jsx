import React from 'react';

export default function ArrayViz({ values = [], active = [], secondary = [], sortedFrom = -1, compact = false }) {
  if (!values.length) return <div className="empty-viz"><span className="empty-viz-mark">∅</span><p>Your data will appear here.</p></div>;
  const magnitude = Math.max(1, ...values.map((v) => Math.abs(Number(v))));
  const activeSet = new Set(active);
  const secondarySet = new Set(secondary);
  return (
    <div className={`array-viz ${compact ? 'array-viz-compact' : ''}`} role="img" aria-label={`Array with ${values.length} values`}>
      {values.map((value, index) => {
        const height = Math.max(9, Math.round((Math.abs(Number(value)) / magnitude) * (compact ? 72 : 148)));
        const state = activeSet.has(index) ? 'active' : secondarySet.has(index) ? 'secondary' : index >= sortedFrom && sortedFrom >= 0 ? 'sorted' : '';
        return (
          <div className="array-cell" key={`${index}-${value}`}>
            <div className={`array-bar ${state}`} style={{ height: `${height}px` }}>
              <span className="array-value">{value}</span>
            </div>
            <span className="array-index">{index}</span>
          </div>
        );
      })}
    </div>
  );
}
