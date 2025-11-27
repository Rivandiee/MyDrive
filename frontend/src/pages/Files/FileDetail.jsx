// src/pages/Files/FileDetail.jsx
import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import { useNavigate, useParams } from 'react-router-dom';
import { saveAs } from 'file-saver';

const FileDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Contoh data dummy (nanti ganti dari API)
  const file = {
    id,
    name: 'brief.pdf',
    size: '520 KB',
    folder: 'Project A',
    uploadedAt: '2025-11-20',
    url: 'https://file-examples.com/storage/fe3f3f6b2/2017/10/file-sample_150kB.pdf',
    type: 'pdf', // 'pdf' | 'image' | 'other'
  };

  const handleDownload = async () => {
    try {
      const res = await fetch(file.url);
      const blob = await res.blob();
      saveAs(blob, file.name);
    } catch (e) {
      console.error(e);
      alert('Gagal mendownload file.');
    }
  };

  const renderPreview = () => {
    if (file.type === 'pdf') {
      return (
        <iframe
          title={file.name}
          src={file.url}
          className="w-full h-96 rounded-xl border border-slate-200"
        />
      );
    }

    if (file.type === 'image') {
      return (
        <img
          src={file.url}
          alt={file.name}
          className="w-full max-h-96 object-contain rounded-xl border border-slate-200 bg-slate-50"
        />
      );
    }

    return (
      <p className="text-sm text-slate-500">
        Preview belum tersedia untuk tipe file ini. Silakan gunakan tombol Download.
      </p>
    );
  };

  return (
    <MainLayout>
      <section className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              File Detail
            </p>
            <h1 className="mt-1 text-xl font-semibold text-slate-900">
              {file.name}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {file.size} • {file.folder}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Diupload pada {file.uploadedAt}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleDownload}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Download
            </button>
            <button
              onClick={() => navigate(`/files/${id}/edit`)}
              className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
            >
              Edit
            </button>
            <button
              onClick={() => navigate('/files')}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Kembali ke daftar
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold text-slate-800">
            Preview
          </h2>
          {renderPreview()}
        </div>
      </section>
    </MainLayout>
  );
};

export default FileDetail;
