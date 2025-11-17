"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

// 1. MODIFICACIÓN: Interfaz de Usuario Enriquecida
// Ahora incluimos los campos que vienen del modelo relacional
export interface User {
  id: string;
  nombre: string;
  email: string;
  rol: 'student' | 'teacher' | 'admin';

  // --- CAMPOS ENRIQUECIDOS ---

  // Para Estudiantes (vienen de ADMINPF.ESTUDIANTE)
  programa?: string;
  nivelRiesgo?: number; //
  promedioAcumulado?: number; //
  creditosAprobados?: number; //
  maxCreditosPermitidos?: number; // Este valor debería calcularlo la lógica de negocio (SQL o API)

  // Para Docentes (vienen de ADMINPF.DOCENTE o CARGADOCENTE)
  horasSemanalesAsignadas?: number; //
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Efecto para cargar desde localStorage solo en el cliente
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      const storedToken = localStorage.getItem('token');
      if (storedUser && storedToken) {
        // 2. MODIFICACIÓN: Parsear la data enriquecida
        setUser(JSON.parse(storedUser));
        setToken(storedToken);
      }
    } catch (error) {
      console.error("Error al cargar auth desde localStorage", error);
    } finally {
      setLoading(false); // Terminar de cargar
    }
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<User> => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Falló el inicio de sesión');
      }

      const data = await response.json();

      // 3. MODIFICACIÓN: Asumir que 'data.user' AHORA VIENE ENRIQUECIDO
      const userData: User = data.user;
      const newToken = data.token;

      setUser(userData);
      setToken(newToken);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', newToken);

      return userData;

    } catch (error) {
      setLoading(false);
      throw error;
    } finally {
      // No pongas setLoading(false) aquí si el login es exitoso
      // porque la página se va a redirigir
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }, []);

  // No renderizar hijos si estamos cargando el estado inicial
  if (loading && !user) {
    return null; // O un spinner
  }

  return (
      <AuthContext.Provider value={{ user, token, loading, login, logout }}>
        {children}
      </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};