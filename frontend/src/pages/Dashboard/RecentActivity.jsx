// src/pages/Dashboard/RecentActivity.jsx
import React from 'react';

const activities = [
  {
    id: 1,
    title: 'Upload file invoice-01.pdf',
    time: '5 menit lalu',
    meta: 'Invoices',
  },
  {
    id: 2,
    title: 'Edit folder UI Design',
    time: '30 menit lalu',
    meta: 'UI Design',
  },
  {
    id: 3,
    title: 'Buat folder Project B',
    time: '1 jam lalu',
    meta: 'Project B',
  },
];

const RecentActivity = () => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">
          Aktivitas terbaru
        </h2>
        <span className="text-xs text-slate-400">
          24 jam terakhir
        </span>
      </div>

      <div className="space-y-2">
        {activities.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between rounded-xl px-2 py-2 hover:bg-slate-50"
          >
            <div className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {item.title}
                </p>
                <p className="text-xs text-slate-400">
                  {item.meta} • {item.time}
                </p>
              </div>
            </div>
            <span className="text-xs text-slate-400">
              →
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
