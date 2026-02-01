'use client';

import { useMemo, useState } from 'react';

export default function InteractiveChecklist({ sections }) {
  const [state, setState] = useState(() =>
    sections.map((section) => section.items.map(() => false)),
  );

  const completion = useMemo(() => {
    const flat = state.flat();
    const done = flat.filter(Boolean).length;
    return Math.round((done / flat.length) * 100);
  }, [state]);

  const toggleItem = (groupIndex, itemIndex) => {
    setState((current) =>
      current.map((group, gi) =>
        group.map((value, ii) => {
          if (gi === groupIndex && ii === itemIndex) {
            return !value;
          }
          return value;
        }),
      ),
    );
  };

  return (
    <div className="card">
      <div className="badge">
        <ProgressIcon /> Checklist interativo • {completion}% concluído
      </div>
      <div className="progress">
        <div className="progress-bar" style={{ width: `${completion}%` }} />
      </div>
      <div className="checklist">
        {sections.map((section, groupIndex) => (
          <div className="checklist-section" key={section.title}>
            <h3>{section.title}</h3>
            <ul>
              {section.items.map((item, itemIndex) => {
                const checked = state[groupIndex][itemIndex];
                return (
                  <li key={item.title}>
                    <label>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(groupIndex, itemIndex)}
                      />
                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.detail}</small>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgressIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 12a8 8 0 1 1 16 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.4"
      />
      <path
        d="M4 12a8 8 0 0 0 8 8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m9 12 2 2 4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

