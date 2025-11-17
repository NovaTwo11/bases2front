// src/components/common/AppHeader.tsx
"use client";
import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';

export const AppHeader: React.FC = () => {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
      // Añade 'border-b' y 'bg-white'
      <header className="bg-white text-slate-900 shadow-sm border-b border-slate-200 h-[65px]">
        <div className="flex items-center justify-between px-6 h-full">
          {/* Este espacio puede servir para "Breadcrumbs" en el futuro */}
          <div></div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">{user?.nombre}</span>
            <button
                onClick={handleLogout}
                className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>
  );
};