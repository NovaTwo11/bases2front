"use client";
import React from 'react';
import { useAuth } from '../../hooks/useAuth';

const AdminDashboard: React.FC = () => {
    const { user } = useAuth();

    return (
        <>
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Panel de Administración</h1>
            <div className="grid gap-6 md:grid-cols-4">
                <div className="rounded-lg bg-white p-6 shadow">
                    <h3 className="text-lg font-semibold text-slate-900">Total Estudiantes</h3>
                    <p className="mt-2 text-3xl font-bold text-blue-600">1,245</p>
                </div>
                <div className="rounded-lg bg-white p-6 shadow">
                    <h3 className="text-lg font-semibold text-slate-900">Total Docentes</h3>
                    <p className="mt-2 text-3xl font-bold text-green-600">89</p>
                </div>
                <div className="rounded-lg bg-white p-6 shadow">
                    <h3 className="text-lg font-semibold text-slate-900">Cursos Activos</h3>
                    <p className="mt-2 text-3xl font-bold text-purple-600">156</p>
                </div>
                <div className="rounded-lg bg-white p-6 shadow">
                    <h3 className="text-lg font-semibold text-slate-900">Matrículas</h3>
                    <p className="mt-2 text-3xl font-bold text-orange-600">5,678</p>
                </div>
            </div>
            <div className="mt-6 rounded-lg bg-white p-6 shadow">
                <h2 className="text-xl font-semibold text-slate-900">¡Bienvenido!</h2>
                <p className="mt-2 text-slate-600">
                    Hola {user?.nombre}, gestiona estudiantes, docentes y cursos desde el menú lateral.
                </p>
            </div>
        </>
    );
};

export default AdminDashboard;