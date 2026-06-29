'use client';

import React, { ReactNode } from 'react';

interface MainLayoutProps {
  children: ReactNode;
}

/**
 * Main layout wrapper for the application
 */
export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-kanban-purple to-kanban-blue bg-clip-text text-transparent">
                Kanban Board
              </h1>
              <p className="text-slate-600 mt-1 font-medium">Organize your workflow efficiently</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 text-center text-sm text-slate-600">
          <p>&copy; 2024 Kanban Board. Built with Next.js and React.</p>
        </div>
      </footer>
    </div>
  );
}
