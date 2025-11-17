"use client";
import React, { useState, useEffect } from 'react';
import { useApi } from '../../hooks/useApi';
import { studentService } from '../../api/studentService'; // [cite: 106]
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorAlert } from '../../components/common/ErrorAlert';

// Tipo de dato para las notas (basado en el modelo relacional)
// Esto es un EJEMPLO, debes definirlo según lo que tu API devuelva
interface GradeEntry {
  id: string;
  asignaturaNombre: string; // [cite: 764]
  codigoAsignatura: string; // [cite: 762]
  periodo: string; // [cite: 907]
  notaDefinitiva: number; // [cite: 895]
  estado: string; // [cite: 897]
}

const MyGrades: React.FC = () => {
  const [grades, setGrades] = useState<GradeEntry[]>([]);
  const { loading, error, execute: fetchGrades } = useApi<GradeEntry[]>();

  useEffect(() => {
    loadGrades();
  }, []);

  const loadGrades = async () => {
    try {
      // Usamos el servicio de estudiante para obtener las notas [cite: 110]
      const data = await fetchGrades(() => studentService.getMyGrades());
      setGrades(data);
    } catch (err) {
      // El error ya es manejado por el hook useApi
      console.error(err);
    }
  };

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Mis Notas</h1>

            {error && (
                <ErrorAlert message={error} onClose={() => { /* no-op */ }} />
            )}

            {loading ? (
                <LoadingSpinner />
            ) : (
                <div className="overflow-x-auto rounded-lg bg-white shadow">
                  <table className="w-full">
                    <thead className="border-b-2 border-slate-300 bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Código</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Asignatura</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Periodo</th>
                      <th className="px-6 py-3 text-center font-semibold text-slate-900">Nota Definitiva</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Estado</th>
                    </tr>
                    </thead>
                    <tbody>
                    {grades.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-6 py-4 text-center text-slate-600">
                            Aún no tienes notas registradas.
                          </td>
                        </tr>
                    ) : (
                        grades.map((grade) => (
                            <tr key={grade.id} className="border-b border-slate-200">
                              <td className="px-6 py-3 text-slate-900">{grade.codigoAsignatura}</td>
                              <td className="px-6 py-3 text-slate-900">{grade.asignaturaNombre}</td>
                              <td className="px-6 py-3 text-slate-900">{grade.periodo}</td>
                              <td className={`px-6 py-3 text-center font-medium ${
                                  grade.notaDefinitiva >= 3.0 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {grade.notaDefinitiva.toFixed(1)}
                              </td>
                              <td className="px-6 py-3 text-slate-900">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              grade.estado === 'APROBADO'
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-red-100 text-red-700'
                          }`}>
                            {grade.estado}
                          </span>
                              </td>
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

export default MyGrades;