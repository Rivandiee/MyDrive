// src/pages/Dashboard/ShortcutBar.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const shortcuts = [
  {
    label: 'Buat Folder',
    desc: 'Tambah folder baru.',
    to: '/folders/create',
    color: 'bg-indigo-50 text-indigo-700',
  },
  {
    label: 'Upload File',
    desc: 'Unggah dokumen.',
    to: '/files/upload',
    color: 'bg-emerald-50 text-emerald-700',
  },
  {
    label: 'Lihat Semua Files',
    desc: 'Buka daftar file.',
    to: '/files',
    color: 'bg-slate-50 text-slate-700',
  },
];

const ShortcutBar = () => {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
      <h2 className="text-sm font-semibold text-slate-900">
        Pintasan cepat
      </h2>
      <div className="space-y-2">
        {shortcuts.map((item) => (
          <button
            key={item.label}
            onClick={() => navigate(item.to)}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm shadow-sm hover:shadow-md transition ${item.color}`}
          >
            <div>
              <p className="font-medium">{item.label}</p>
              <p className="text-xs opacity-80">{item.desc}</p>
            </div>
            <span className="text-xs opacity-70">→</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShortcutBar;
