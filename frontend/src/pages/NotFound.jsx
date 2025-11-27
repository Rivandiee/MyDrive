// src/pages/NotFound.jsx
import { useNavigate } from 'react-router-dom';
import React from "react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
          Maaf, halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
        </p>

        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
          >
            Kembali ke Dashboard
          </button>
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-slate-600 hover:text-slate-900"
          >
            Kembali ke halaman sebelumnya
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
