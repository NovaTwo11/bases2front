"use client";
import React from 'react';
import Link from 'next/link';

const ReportsDashboard: React.FC = () => {
  // Los IDs (risk-by-period) se mantienen en inglés para que coincidan con las rutas (URLs)
  const reports = [
    {
      id: 'risk-by-period',
      title: 'Riesgo por Periodo',
      description: 'Analizar los niveles de riesgo de los estudiantes'
    },
    {
      id: 'enrollment-load',
      title: 'Carga de Matrícula',
      description: 'Ver estadísticas de inscripción de cursos'
    },
    {
      id: 'grade-distribution',
      title: 'Distribución de Notas',
      description: 'Analíticas sobre las calificaciones'
    },
    {
      id: 'occupation',
      title: 'Reporte de Ocupación',
      description: 'Tasas de ocupación de los cursos'
    },
  ];

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Reportes</h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reports.map((report) => (
                  <Link
                      key={report.id}
                      href={`/reports/${report.id}`}
                      className="rounded-lg bg-white p-6 shadow transition-shadow hover:shadow-lg"
                  >
                    <h3 className="text-lg font-semibold text-slate-900">{report.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{report.description}</p>
                  </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
  );
};

export default ReportsDashboard;