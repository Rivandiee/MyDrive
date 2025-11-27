// src/components/Navbar.jsx
import React from 'react';

const Navbar = ({ onOpenSidebar }) => {
  return (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
      <div className="mx-auto flex items-center justify-between px-4 py-3 md:px-8">
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-semibold">
            A
          </span>
          <span className="font-semibold text-slate-800">Admin Panel</span>
        </div>

        {/* Ikon garis tiga: hanya muncul di mobile */}
        <button
          onClick={onOpenSidebar}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Open menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Aksi kanan (desktop) */}
        <div className="hidden items-center gap-4 md:flex">
          <button className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
            User
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
