"use client";
import React, { useState, useEffect } from 'react';
import { useApi } from '../../hooks/useApi';
import { teacherService } from '../../api/teacherService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorAlert } from '../../components/common/ErrorAlert';

// Interfaz basada en el modelo ADMINPF.GRUPO [cite: 45]
interface GroupEntry {
  id: string; // ID_GRUPO
  codigo: string; // (No está en el modelo, pero sí en tu API) [cite: 621]
  asignatura: string; // (JOIN con ASIGNATURA)
  horario: string; // HORARIO [cite: 71]
  salon: string; // (JOIN con SALON)
  cupoMaximo: number; // CUPO_MAXIMO [cite: 69]
  // Faltaría un conteo de matriculados
}

const MyGroups: React.FC = () => {
  const [groups, setGroups] = useState<GroupEntry[]>([]);
  const { loading, error, execute: fetchGroups } = useApi<GroupEntry[]>();

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    try {
      const data = await fetchGroups(() => teacherService.getMyGroups()); // [cite: 648]
      setGroups(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Mis Grupos</h1>

            {error && <ErrorAlert message={error} onClose={() => {}} />}

            {loading ? (
                <LoadingSpinner />
            ) : (
                <div className="overflow-x-auto rounded-lg bg-white shadow">
                  <table className="w-full">
                    <thead className="border-b-2 border-slate-300 bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Código</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Asignatura</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Horario</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Salón</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Cupo</th>
                    </tr>
                    </thead>
                    <tbody>
                    {groups.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-6 py-4 text-center text-slate-600">
                            No tienes grupos asignados para este periodo.
                          </td>
                        </tr>
                    ) : (
                        groups.map((group) => (
                            <tr key={group.id} className="border-b border-slate-200">
                              <td className="px-6 py-3 text-slate-900">{group.codigo}</td>
                              <td className="px-6 py-3 text-slate-900">{group.asignatura}</td>
                              <td className="px-6 py-3 text-slate-900">{group.horario}</td>
                              <td className="px-6 py-3 text-slate-900">{group.salon}</td>
                              <td className="px-6 py-3 text-slate-900">{group.cupoMaximo}</td>
                            </tr>
                        ))
                    )}
                    </tbody>
                  </table>
                </div>
            )}
          </div>
        </div>
      </div>
  );
};

export default MyGroups;