// src/pages/Files/FileEdit.jsx
import React, { useEffect, useState } from 'react';
import MainLayout from '../../layouts/MainLayout';
import { useNavigate, useParams } from 'react-router-dom';

const FileEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState('');
  const [folder, setFolder] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // TODO: fetch detail file by id
    setName('brief.pdf');
    setFolder('Project A');
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      // TODO: update ke API
      await new Promise((res) => setTimeout(res, 600));
      navigate(`/files/${id}`);
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan perubahan.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <MainLayout>
      <section className="max-w-lg space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Edit File
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ubah informasi file tanpa harus upload ulang.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl bg-white p-4 shadow-sm border border-slate-200"
        >
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Nama file
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Folder
            </label>
            <input
              type="text"
              value={folder}
              onChange={(e) => setFolder(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Misalnya: Project A"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate(`/files/${id}`)}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Batal
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate('/files')}
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
              >
                Hapus File
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
              >
                {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
              </button>
            </div>
          </div>
        </form>
      </section>
    </MainLayout>
  );
};

export default FileEdit;
