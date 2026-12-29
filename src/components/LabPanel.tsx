import React, { type ReactNode } from 'react';

export default function LabPanel({title,children}:{title:string;children:ReactNode}) {
  return <section className="not-content note-panel" aria-label={title}>
    <div className="note-panel-header"><strong className="note-panel-title">{title}</strong></div>
    {children}
  </section>;
}
