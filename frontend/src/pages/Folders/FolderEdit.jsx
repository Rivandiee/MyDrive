// src/pages/Folders/FolderEdit.jsx
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import React from "react";

const FolderEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // contoh data awal (nanti bisa diganti fetch API)
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    // TODO: fetch detail folder berdasarkan id
    // sementara dummy:
    setName('Project A');
    setDescription('Dokumentasi dan asset untuk Project A.');
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: update API / state global
    navigate(`/folders/${id}`);
  };

  return (
    <MainLayout>
      <section className="max-w-lg space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Edit Folder
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Perbarui informasi folder sesuai kebutuhan kamu.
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
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate(`/folders/${id}`)}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              Batal
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate('/folders')}
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
              >
                Hapus Folder
              </button>
              <button
                type="submit"
                className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        </form>
      </section>
    </MainLayout>
  );
};

export default FolderEdit;
