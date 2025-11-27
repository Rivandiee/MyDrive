// src/pages/Files/FileUpload.jsx
import React, { useState } from 'react';
import MainLayout from '../../layouts/MainLayout';
import { useNavigate } from 'react-router-dom';

const FileUpload = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [name, setName] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    setFile(f || null);
    if (f && !name) setName(f.name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('name', name);
      // TODO: kirim ke API dengan fetch/axios
      await new Promise((res) => setTimeout(res, 800));
      navigate('/files');
    } catch (err) {
      console.error(err);
      alert('Upload gagal.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <MainLayout>
      <section className="max-w-lg space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Upload File
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Pilih file dari perangkat kamu dan simpan ke sistem.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl bg-white p-4 shadow-sm border border-slate-200"
        >
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              File
            </label>
            <input
              type="file"
              onChange={handleFileChange}
              className="block w-full text-sm text-slate-700 file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-indigo-700 hover:file:bg-indigo-100"
              required
            />
            {file && (
              <p className="text-xs text-slate-400 mt-1">
                Dipilih: {file.name}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Nama file
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Nama yang tampil di sistem"
              required
            />
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/files')}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!file || isUploading}
              className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
            >
              {isUploading ? 'Mengupload...' : 'Upload'}
            </button>
          </div>
        </form>
      </section>
    </MainLayout>
  );
};

export default FileUpload;
