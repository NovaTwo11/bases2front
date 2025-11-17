"use client";
import React from 'react';
import Link from 'next/link';
import { useAuth } from '../../hooks/useAuth';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  BookCopy,
  ScrollText,
  LineChart,
  GraduationCap,
  ClipboardList,
  MessageSquare,
  History,
  University, // Ícono para el logo
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const pathname = usePathname();

  const getMenuItems = () => {
    if (!user) return [];

    switch (user.rol) {
      case 'student':
        return [
          { label: 'Panel Principal', path: '/student', icon: LayoutDashboard },
          { label: 'Matricular', path: '/student/enrollment', icon: BookCopy },
          { label: 'Mis Notas', path: '/student/grades', icon: ClipboardList },
          { label: 'Historial Académico', path: '/student/history', icon: History },
          { label: 'Opinión', path: '/student/feedback', icon: MessageSquare },
        ];
      case 'teacher':
        return [
          { label: 'Panel Principal', path: '/teacher', icon: LayoutDashboard },
          { label: 'Mis Grupos', path: '/teacher/groups', icon: Briefcase },
          { label: 'Registrar Notas', path: '/teacher/gradebook', icon: ClipboardList },
          { label: 'Reglas de Evaluación', path: '/teacher/evaluation-rules', icon: ScrollText },
        ];
      case 'admin':
        return [
          { label: 'Panel Principal', path: '/admin', icon: LayoutDashboard },
          { label: 'Gestionar Estudiantes', path: '/admin/students', icon: GraduationCap },
          { label: 'Gestionar Docentes', path: '/admin/teachers', icon: Users },
          { label: 'Asignar Cursos', path: '/admin/assign-courses', icon: BookCopy },
          { label: 'Auditoría', path: '/admin/audit-log', icon: ScrollText },
          { label: 'Reportes', path: '/reports', icon: LineChart },
        ];
      default:
        return [];
    }
  };

  const items = getMenuItems();

  // --- LÓGICA DE RUTA ACTIVA MEJORADA ---
  const getIsActive = (itemPath: string) => {
    // Los "Paneles Principales" solo deben estar activos en la ruta exacta
    if (itemPath === '/student' || itemPath === '/teacher' || itemPath === '/admin') {
      return pathname === itemPath;
    }
    // Todos los demás enlaces deben estar activos si la ruta actual COMIENZA con su path
    // Ej: /admin/students estará activo si el pathname es /admin/students
    return pathname.startsWith(itemPath);
  };
  // --- FIN DE LA MEJORA ---

  return (
      // Aplicamos los colores CSS semánticos de tu globals.css
      <aside className="flex w-64 flex-col bg-sidebar text-sidebar-foreground">
        {/* Encabezado del Sidebar (Branding) */}
        <div className="flex h-[65px] items-center border-b border-sidebar-border p-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-sidebar-foreground">
            <University className="h-7 w-7" />
            <span>Sistema Académico</span>
          </Link>
        </div>

        {/* Menú de Navegación Mejorado */}
        <nav className="flex flex-col gap-1 p-4">
          {items.map((item) => {
            const isActive = getIsActive(item.path); // Usamos la nueva lógica
            const Icon = item.icon;

            return (
                <Link
                    key={item.path}
                    href={item.path}
                    // Lógica de clases para el estado activo (¡la tuya ya era correcta!)
                    className={`
                flex items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-colors
                ${
                        isActive
                            ? 'bg-sidebar-primary text-sidebar-primary-foreground' // Estilo activo
                            : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground' // Estilo inactivo
                    }
              `}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
            );
          })}
        </nav>
      </aside>
  );
};