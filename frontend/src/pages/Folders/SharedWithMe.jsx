// src/pages/Folders/SharedWithMe.jsx
import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import { useNavigate } from 'react-router-dom';

const SharedWithMe = () => {
  const navigate = useNavigate();

  const files = [
    { id: 10, name: 'proposal.pdf', size: '640 KB', owner: 'Andi', folder: 'Client X' },
    { id: 11, name: 'design-review.png', size: '980 KB', owner: 'Siti', folder: 'UI Design' },
  ];

  return (
    <MainLayout>
      <section className="space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Shared With Me
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            File yang dibagikan orang lain ke akun kamu.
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
                    {file.size} • {file.folder} • dari {file.owner}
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

export default SharedWithMe;
