"use client";
import React, { useState, useEffect } from 'react';
import { useApi } from '../../hooks/useApi';
import { studentService } from '../../api/studentService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorAlert } from '../../components/common/ErrorAlert';

// Interfaz basada en el modelo ADMINPF.HISTORIALACADEMICO
interface HistoryEntry {
  id: string; // ID_HISTORIAL
  asignaturaNombre: string; // (Debe venir de un JOIN)
  periodoCodigo: string; // (Debe venir de un JOIN)
  notaDefinitiva: number; // NOTA_DEFINITIVA [cite: 137]
  estado: string; // ESTADO [cite: 139]
}

const AcademicHistory: React.FC = () => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const { loading, error, execute: fetchHistory } = useApi<HistoryEntry[]>();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const data = await fetchHistory(() => studentService.getAcademicHistory()); // [cite: 645]
      setHistory(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Historial Académico</h1>

            {error && <ErrorAlert message={error} onClose={() => {}} />}

            {loading ? (
                <LoadingSpinner />
            ) : (
                <div className="overflow-x-auto rounded-lg bg-white shadow">
                  <table className="w-full">
                    <thead className="border-b-2 border-slate-300 bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Periodo</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Asignatura</th>
                      <th className="px-6 py-3 text-center font-semibold text-slate-900">Nota</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Estado</th>
                    </tr>
                    </thead>
                    <tbody>
                    {history.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-6 py-4 text-center text-slate-600">
                            No hay historial académico para mostrar.
                          </td>
                        </tr>
                    ) : (
                        history.map((entry) => (
                            <tr key={entry.id} className="border-b border-slate-200">
                              <td className="px-6 py-3 text-slate-900">{entry.periodoCodigo}</td>
                              <td className="px-6 py-3 text-slate-900">{entry.asignaturaNombre}</td>
                              <td className={`px-6 py-3 text-center font-medium ${
                                  entry.notaDefinitiva >= 3.0 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {entry.notaDefinitiva.toFixed(1)}
                              </td>
                              <td className="px-6 py-3 text-slate-900">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              entry.estado === 'APROBADO'
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-red-100 text-red-700'
                          }`}>
                            {entry.estado}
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

export default AcademicHistory;