// src/pages/Folders/Recent.jsx
import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import { useNavigate } from 'react-router-dom';

const Recent = () => {
  const navigate = useNavigate();

  const files = [
    { id: 20, name: 'invoice-02.pdf', size: '300 KB', time: '5 menit lalu', folder: 'Invoices' },
    { id: 21, name: 'landing-page.png', size: '2.1 MB', time: '30 menit lalu', folder: 'UI Design' },
    { id: 22, name: 'timeline.xlsx', size: '220 KB', time: '2 jam lalu', folder: 'Project B' },
  ];

  return (
    <MainLayout>
      <section className="space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Recent Files
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            File yang terakhir kali kamu buka atau ubah.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="divide-y divide-slate-100">
            {files.map((file) => (
              <button
                key={file.id}
                onClick={() => navigate(`/files/${file.id}`)}
                className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-slate-50"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {file.name}
                  </p>
                  <p className="text-xs text-slate-400">
                    {file.size} • {file.folder} • {file.time}
                  </p>
                </div>
                <span className="text-xs text-slate-400">Detail →</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Recent;
