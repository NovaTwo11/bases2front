"use client";
import React from 'react';
import { useAuth } from '../../hooks/useAuth';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Panel del Docente</h1>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-lg bg-white p-6 shadow">
                <h3 className="text-lg font-semibold text-slate-900">Grupos Activos</h3>
                <p className="mt-2 text-3xl font-bold text-blue-600">4</p>
                <p className="text-sm text-slate-600">Este periodo</p>
              </div>
              <div className="rounded-lg bg-white p-6 shadow">
                <h3 className="text-lg font-semibold text-slate-900">Total Estudiantes</h3>
                <p className="mt-2 text-3xl font-bold text-green-600">127</p>
                <p className="text-sm text-slate-600">En todos los grupos</p>
              </div>
              <div className="rounded-lg bg-white p-6 shadow">
                <h3 className="text-lg font-semibold text-slate-900">Horas Semanales</h3>
                <p className="mt-2 text-3xl font-bold text-purple-600">12</p>
                <p className="text-sm text-slate-600">Asignadas</p>
              </div>
            </div>
            <div className="mt-6 rounded-lg bg-white p-6 shadow">
              <h2 className="text-xl font-semibold text-slate-900">¡Bienvenido!</h2>
              <p className="mt-2 text-slate-600">
                Hola {user?.nombre}, gestiona tus grupos y notas desde el menú lateral.
              </p>
            </div>
          </div>
        </div>
      </div>
  );
};

export default TeacherDashboard;