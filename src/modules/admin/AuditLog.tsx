"use client";
import React, { useState, useEffect } from 'react';
import { useApi } from '../../hooks/useApi';
import { adminService } from '../../api/adminService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorAlert } from '../../components/common/ErrorAlert';

// Interfaz basada en el modelo ADMINPF.AUDITORIA [cite: 93]
interface AuditEntry {
  id: string; // ID_AUDITORIA
  usuario: string; // USUARIO [cite: 96]
  operacion: string; // OPERACION [cite: 97]
  fecha: string; // FECHA (debería ser un string ISO) [cite: 99]
  detalle: string; // DETALLE [cite: 101]
}

const AuditLog: React.FC = () => {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const { loading, error, execute: fetchLogs } = useApi<AuditEntry[]>();

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const data = await fetchLogs(() => adminService.getAuditLog()); // [cite: 628]
      setLogs(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Registro de Auditoría</h1>

            {error && <ErrorAlert message={error} onClose={() => {}} />}

            {loading ? (
                <LoadingSpinner />
            ) : (
                <div className="overflow-x-auto rounded-lg bg-white shadow">
                  <table className="w-full">
                    <thead className="border-b-2 border-slate-300 bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Fecha</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Usuario</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Operación</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Detalle</th>
                    </tr>
                    </thead>
                    <tbody>
                    {logs.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-6 py-4 text-center text-slate-600">
                            No hay registros de auditoría.
                          </td>
                        </tr>
                    ) : (
                        logs.map((log) => (
                            <tr key={log.id} className="border-b border-slate-200">
                              <td className="px-6 py-3 text-slate-900 whitespace-nowrap">
                                {new Date(log.fecha).toLocaleString()}
                              </td>
                              <td className="px-6 py-3 text-slate-900">{log.usuario}</td>
                              <td className="px-6 py-3 text-slate-900">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                            {log.operacion}
                          </span>
                              </td>
                              <td className="px-6 py-3 text-slate-900">{log.detalle}</td>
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

export default AuditLog;