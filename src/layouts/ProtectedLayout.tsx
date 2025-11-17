'use client';
import { useAuth } from '../hooks/useAuth';
import { useRouter } from 'next/navigation';
import { Sidebar } from '../components/common/Sidebar';
import { AppHeader } from '../components/common/AppHeader';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import React, { useEffect, useState } from 'react'; // 1. Importar useEffect y useState

interface ProtectedLayoutProps {
    children: React.ReactNode;
    requiredRoles: string[]; //
}

export default function ProtectedLayout({ children, requiredRoles }: ProtectedLayoutProps) {
    const { user, loading: authLoading } = useAuth(); // 2. Obtener el estado de carga de useAuth
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true); // 3. Estado local para esta comprobación

    useEffect(() => {
        // 4. No hacer nada hasta que el contexto de Auth termine de cargar
        if (authLoading) {
            return;
        }

        // 5. Si no hay usuario, redirigir al login
        if (!user) {
            router.push('/login');
            return;
        }

        // 6. Si hay usuario, pero su rol no coincide, redirigir a su dashboard
        if (requiredRoles.length > 0 && !requiredRoles.includes(user.rol)) {
            router.push(`/${user.rol}`);
            return;
        }

        // 7. Si llegamos aquí, el usuario está autenticado y tiene el rol correcto
        setIsChecking(false);

    }, [user, authLoading, router, requiredRoles]); // 8. Dependencias del efecto

    // 9. Mostrar un spinner mientras se carga el auth O mientras se comprueban los roles
    if (authLoading || isChecking) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-900">
                <LoadingSpinner />
            </div>
        );
    }

    // 10. Si todo está bien, renderizar la página protegida
    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar />
            <div className="flex-1">
                <AppHeader />
                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}