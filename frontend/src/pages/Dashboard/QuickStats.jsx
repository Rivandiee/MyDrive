// src/pages/Dashboard/QuickStats.jsx
import React from 'react';

const cards = [
  {
    label: 'Total Folders',
    value: '24',
    desc: 'Semua folder aktif.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    label: 'Total Files',
    value: '120',
    desc: 'Dokumen tersimpan.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    label: 'Shared With You',
    value: '5',
    desc: 'Folder dibagikan.',
    color: 'bg-sky-50 text-sky-600',
  },
];

const QuickStats = () => {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            {card.label}
          </p>
          <div className="mt-2 flex items-end justify-between">
            <p className="text-2xl font-semibold text-slate-900">
              {card.value}
            </p>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${card.color}`}
            >
              Live
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {card.desc}
          </p>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;
