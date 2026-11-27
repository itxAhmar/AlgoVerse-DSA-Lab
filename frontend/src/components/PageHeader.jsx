import React from 'react';

export default function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div><div className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>
      {action && <div className="page-heading-action">{action}</div>}
    </div>
  );
}
