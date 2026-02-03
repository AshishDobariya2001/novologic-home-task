'use client';

import React from 'react';
import { useAuth } from '@/contexts';
import { LoginForm } from '@/components/auth';
import { Header } from '@/components/layout';
import { WidgetGrid, SettingsPanel } from '@/components/widgets';
import { Loader2 } from 'lucide-react';

export function Dashboard() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100">
        <Loader2 className="w-10 h-10 animate-spin text-primary-500" aria-hidden />
      </div>
    );
  }

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <Header />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <header className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">
            Your Widgets
          </h2>
          <p className="text-sm text-gray-500 mt-1.5">
            Drag to reorder · Click the gear icon to customize
          </p>
        </header>
        <WidgetGrid />
      </main>
      <SettingsPanel />
    </div>
  );
}
