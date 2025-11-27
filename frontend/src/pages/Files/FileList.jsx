// src/pages/Files/FileList.jsx
import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import { useNavigate, useSearchParams } from 'react-router-dom';

const FileList = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeFolderId = searchParams.get('folder');

  // contoh data dummy file (nanti bisa diganti dari API)
  const files = [
    {
      id: 1,
      name: 'brief.pdf',
      size: '520 KB',
      folderId: '1',
      folderName: 'Project A',
    },
    {
      id: 2,
      name: 'design.png',
      size: '1.2 MB',
      folderId: '2',
      folderName: 'UI Design',
    },
    {
      id: 3,
      name: 'invoice-01.pdf',
      size: '320 KB',
      folderId: '3',
      folderName: 'Invoices',
    },
    {
      id: 4,
      name: 'notes.txt',
      size: '12 KB',
      folderId: '1',
      folderName: 'Project A',
    },
  ];

  const visibleFiles = activeFolderId
    ? files.filter((f) => String(f.folderId) === String(activeFolderId))
    : files;

  return (
    <MainLayout>
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              {activeFolderId ? `Files (Folder ${activeFolderId})` : 'Files'}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {activeFolderId
                ? 'Menampilkan file di dalam folder yang kamu pilih.'
                : 'Lihat dan kelola semua file yang sudah di-upload.'}
            </p>
          </div>

          <button
            onClick={() => navigate('/files/upload')}
            className="mt-2 inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
          >
            + Upload File
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          {visibleFiles.length === 0 ? (
            <p className="px-4 py-6 text-sm text-slate-500">
              Belum ada file untuk folder ini.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {visibleFiles.map((file) => (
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
                      {file.size} • {file.folderName}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400">Detail →</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
};

export default FileList;
