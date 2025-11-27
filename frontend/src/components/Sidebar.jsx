// src/components/Sidebar.jsx
import React from 'react';

import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const linkBase =
    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors';
  const linkInactive = 'text-slate-600 hover:bg-slate-50 hover:text-slate-900';
  const linkActive = 'bg-indigo-50 text-indigo-600';

  return (
    <nav className="flex h-full flex-col px-3 py-4">
      <span className="px-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Menu
      </span>

      <div className="mt-2 space-y-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          <span className="text-lg">📊</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/folders"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? linkActive : linkInactive}`
          }
        >
          <span className="text-lg">📁</span>
          <span>Folders</span>
        </NavLink>
      </div>

      <div className="mt-auto border-t border-slate-100 pt-4">
        <button className="w-full rounded-lg bg-slate-100 px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-200">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
