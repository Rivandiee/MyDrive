// src/layouts/MainLayout.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar kirim fungsi untuk buka sidebar */}
      <Navbar onOpenSidebar={openSidebar} />

      {/* Drawer mobile */}
      <div
        className={`fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm transition-opacity md:hidden ${
          isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeSidebar}
      >
        <aside
          className={`absolute left-0 top-0 h-full w-64 bg-white shadow-xl transition-transform ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-3 py-3 border-b border-slate-200">
            <span className="text-sm font-semibold text-slate-800">Menu</span>
            <button
              onClick={closeSidebar}
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>
          <Sidebar />
        </aside>
      </div>

      <div className="flex">
        {/* Sidebar desktop */}
        <aside className="hidden md:block w-64 bg-white border-r border-slate-200">
          <Sidebar />
        </aside>

        {/* Konten */}
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
