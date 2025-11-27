// src/pages/Folders/FolderCreate.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import React from "react";

const FolderCreate = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: simpan ke API / state global
    navigate('/folders');
  };

  return (
    <MainLayout>
      <section className="max-w-lg space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Buat Folder Baru
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Tambahkan folder baru untuk mengorganisir dokumen kamu.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-4 shadow-sm border border-slate-200">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Nama Folder
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Misalnya: Project A"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Deskripsi
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Opsional, jelaskan isi folder."
            />
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate('/folders')}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
            >
              Simpan
            </button>
          </div>
        </form>
      </section>
    </MainLayout>
  );
};

export default FolderCreate;
