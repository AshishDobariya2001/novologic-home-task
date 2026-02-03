'use client';

import React from 'react';
import { useAuth, useWidgets } from '@/contexts';
import { Button } from '@/components/ui';
import { LayoutDashboard, LogOut, Plus, Type, Hash } from 'lucide-react';

export function Header() {
  const { user, logout } = useAuth();
  const { addWidget, isLoading } = useWidgets();

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/80 sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-primary-600 text-white shadow-sm">
              <LayoutDashboard size={22} aria-hidden />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-semibold text-gray-900 truncate">
                Widget Dashboard
              </h1>
              <p className="text-xs text-gray-500 truncate">Welcome, {user?.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="relative group">
              <Button variant="secondary" size="sm" disabled={isLoading}>
                <Plus size={16} className="mr-1.5" aria-hidden />
                Add Widget
              </Button>
              <div className="absolute right-0 mt-1.5 w-52 bg-white border border-gray-200 rounded-xl shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <button
                  type="button"
                  onClick={() => addWidget('text')}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg mx-1"
                >
                  <Type size={18} className="text-primary-500" />
                  Text Widget
                </button>
                <button
                  type="button"
                  onClick={() => addWidget('counter')}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg mx-1"
                >
                  <Hash size={18} className="text-primary-500" />
                  Counter Widget
                </button>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut size={16} className="mr-1.5" aria-hidden />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
