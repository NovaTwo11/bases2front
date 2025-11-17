'use client';
import Link from 'next/link';

export default function NotFoundPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
            <div className="text-center">
                <h1 className="mb-4 text-6xl font-bold text-slate-900">404</h1>
                <p className="mb-8 text-xl text-slate-600">Página no encontrada</p>
                <Link href="/" className="rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700">
                    Volver al inicio
                </Link>
            </div>
        </div>
    );
}