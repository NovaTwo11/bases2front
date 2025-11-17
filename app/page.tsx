'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../src/hooks/useAuth';
import { LoadingSpinner } from '../src/components/common/LoadingSpinner';

export default function Page() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push(`/${user.rol}`); // Envía a /admin, /student, /teacher
    } else {
      router.push('/login'); // Envía a la página de login
    }
  }, [user, router]);

  // Muestra un spinner mientras redirige
  return <LoadingSpinner />;
}