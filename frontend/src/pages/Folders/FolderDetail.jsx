// src/pages/Folders/FolderDetail.jsx
import React from 'react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import MainLayout from '../../layouts/MainLayout';
import { useNavigate, useParams } from 'react-router-dom';

const FolderDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // contoh data dummy (ganti dengan data dari API kalau sudah ada)
  const folder = {
    id,
    name: 'Project A',
    description: 'Dokumentasi dan asset untuk Project A.',
    updatedAt: '2025-11-20',
    files: [
      {
        id: 1,
        name: 'brief.pdf',
        size: '520 KB',
        url: 'https://file-examples.com/storage/fe3f3f6b2/2017/10/file-sample_150kB.pdf',
      },
      {
        id: 2,
        name: 'design.png',
        size: '1.2 MB',
        url: 'https://via.placeholder.com/600x400.png?text=Design',
      },
      {
        id: 3,
        name: 'invoice-01.pdf',
        size: '320 KB',
        url: 'https://file-examples.com/storage/fe3f3f6b2/2017/10/file-sample_150kB.pdf',
      },
    ],
  };

  const handleDownloadFolder = async () => {
    try {
      const zip = new JSZip();
      const folderZip = zip.folder(folder.name || 'folder');

      for (const file of folder.files) {
        const response = await fetch(file.url);
        const blob = await response.blob();
        folderZip.file(file.name, blob);
      }

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      saveAs(zipBlob, `${folder.name || 'folder'}.zip`);
    } catch (error) {
      console.error('Gagal membuat ZIP:', error);
      alert('Gagal mendownload folder. Coba lagi nanti.');
    }
  };

  const handleDownloadFile = async (file) => {
    try {
      const res = await fetch(file.url);
      const blob = await res.blob();
      saveAs(blob, file.name);
    } catch (e) {
      console.error(e);
      alert('Gagal mendownload file.');
    }
  };

  return (
    <MainLayout>
      <section className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Folder Detail
            </p>
            <h1 className="mt-1 text-xl font-semibold text-slate-900">
              {folder.name}
            </h1>
            <p className="mt-1 text-sm text-slate-500 max-w-xl">
              {folder.description}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Terakhir diupdate {folder.updatedAt}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleDownloadFolder}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Download Folder (.zip)
            </button>
            <button
              onClick={() => navigate(`/folders/${id}/edit`)}
              className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
            >
              Edit Folder
            </button>
            <button
              onClick={() => navigate('/folders')}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Kembali ke daftar
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Files
            </h2>
            <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
              + Upload File
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {folder.files.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between py-2"
              >
                <div>
                  <p className="text-sm font-medium text-slate-800">
                    {file.name}
                  </p>
                  <p className="text-xs text-slate-400">{file.size}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDownloadFile(file)}
                    className="text-xs text-indigo-600 hover:text-indigo-700"
                  >
                    Download
                  </button>
                  <button className="text-xs text-slate-500 hover:text-red-500">
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default FolderDetail;
