// src/pages/Dashboard/DashboardPage.jsx
import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import QuickStats from './QuickStats';
import RecentActivity from './RecentActivity';
import ShortcutBar from './ShortcutBar';

const DashboardPage = () => {
  return (
    <MainLayout>
      <section className="space-y-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ringkasan cepat folder, file, dan aktivitas terbaru.
          </p>
        </div>

        <QuickStats />

        <div className="grid gap-6 lg:grid-cols-[2fr,1.3fr]">
          <RecentActivity />
          <ShortcutBar />
        </div>
      </section>
    </MainLayout>
  );
};

export default DashboardPage;
