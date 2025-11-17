// app/login/page.tsx
"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../src/hooks/useAuth';
import { ErrorAlert } from '../../src/components/common/ErrorAlert';
import { LoadingSpinner } from '../../src/components/common/LoadingSpinner';
import { Mail, Lock, Building2 } from 'lucide-react'; // Importar íconos

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, loading, user } = useAuth();
    const router = useRouter();

    // Redirige al usuario si ya está logueado
    useEffect(() => {
        if (user) {
            router.push(`/${user.rol}`); // Redirige a /admin, /student, etc.
        }
    }, [user, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const loggedInUser = await login(email, password);
            router.push(`/${loggedInUser.rol}`);
        } catch (err) {
            // Mostrar el mensaje de error de la API o uno genérico
            setError(err instanceof Error ? err.message : 'Error al iniciar sesión');
        }
    };

    // Muestra un spinner mientras se valida la sesión
    if (loading || user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-900">
                <LoadingSpinner />
            </div>
        );
    }

    // JSX del formulario mejorado
    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 px-4">
            <div className="w-full max-w-md">
                <div className="rounded-xl bg-white p-8 shadow-2xl">

                    {/* Encabezado con Icono */}
                    <div className="flex flex-col items-center mb-6">
                        <div className="bg-blue-600 p-3 rounded-full mb-4">
                            <Building2 className="h-8 w-8 text-white" />
                        </div>
                        <h1 className="text-center text-3xl font-bold text-slate-900">
                            Sistema Académico
                        </h1>
                    </div>

                    {error && <ErrorAlert message={error} onClose={() => setError('')} />}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Campo de Correo con Icono */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Correo Electrónico
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                    <Mail className="h-5 w-5 text-slate-400" />
                                </span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-md border border-slate-300 px-3 py-2 pl-10 text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    required
                                    placeholder="usuario@uni.edu"
                                />
                            </div>
                        </div>

                        {/* Campo de Contraseña con Icono */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Contraseña
                            </label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </span>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full rounded-md border border-slate-300 px-3 py-2 pl-10 text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                    required
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {/* Botón de Login Mejorado */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-md bg-primary py-3 font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50"                        >
                            {loading ? 'Ingresando...' : 'Ingresar'}
                        </button>
                    </form>

                    {/* Cuentas de Demo (Menos prominente) */}
                    <div className="mt-8 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500">
                        <p><strong>Cuentas de Demostración:</strong></p>
                        <p>Estudiante: student@uni.edu / pass123</p>
                        <p>Profesor: teacher@uni.edu / pass123</p>
                        <p>Admin: admin@uni.edu / pass123</p>
                    </div>
                </div>
            </div>
        </div>
    );
};