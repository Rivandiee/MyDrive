// src/pages/Folders/MyFiles.jsx
import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import { useNavigate } from 'react-router-dom';

const MyFiles = () => {
  const navigate = useNavigate();

  const files = [
    { id: 1, name: 'brief.pdf', size: '520 KB', folder: 'Project A' },
    { id: 2, name: 'design.png', size: '1.2 MB', folder: 'UI Design' },
    { id: 3, name: 'notes.txt', size: '12 KB', folder: 'Project B' },
  ];

  return (
    <MainLayout>
      <section className="space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            My Files
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Semua file yang kamu miliki di semua folder.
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
                    {file.size} • {file.folder}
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

export default MyFiles;
