// src/pages/Folders/FolderList.jsx
import React, { useState } from 'react';
import MainLayout from '../../layouts/MainLayout';
import CardItem from '../../components/CardItem';
import { useNavigate } from 'react-router-dom';

const FolderList = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const folders = [
    {
      id: 1,
      name: 'Project A',
      description: 'Dokumentasi dan asset untuk Project A.',
      filesCount: 12,
    },
    {
      id: 2,
      name: 'UI Design',
      description: 'Wireframe dan desain Figma.',
      filesCount: 8,
    },
    {
      id: 3,
      name: 'Invoices',
      description: 'Semua invoice klien.',
      filesCount: 32,
    },
  ];

  const handleOpenFolder = (id) => {
    // arahkan ke halaman Files dengan query folder
    navigate(`/files?folder=${id}`);
  };

  const filteredFolders = folders.filter((folder) =>
    folder.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Folders
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Kelola semua folder dokumen kamu di satu tempat.
            </p>
          </div>

          <button
            onClick={() => navigate('/folders/create')}
            className="mt-2 inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
          >
            + New Folder
          </button>
        </div>

        {/* Search bar */}
        <div className="relative max-w-xs">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400 text-sm">
            🔍
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari folder..."
            className="w-full rounded-lg border border-slate-300 bg-white px-8 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredFolders.map((folder) => (
            <CardItem
              key={folder.id}
              title={folder.name}
              description={folder.description}
              meta={`${folder.filesCount} files`}
              onClick={() => handleOpenFolder(folder.id)}
            />
          ))}

          {filteredFolders.length === 0 && (
            <p className="text-sm text-slate-500">
              Folder tidak ditemukan.
            </p>
          )}
        </div>
      </section>
    </MainLayout>
  );
};

export default FolderList;
