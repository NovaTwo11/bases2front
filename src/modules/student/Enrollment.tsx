"use client";
import React, { useState, useEffect } from 'react';
import { ErrorAlert } from '../../components/common/ErrorAlert';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { studentService, Subject } from '../../api/studentService';
import { useApi } from '../../hooks/useApi';
import { useAuth } from '../../hooks/useAuth'; // 1. Importar useAuth

const Enrollment: React.FC = () => {
  const [periodId] = useState('2024-1');
  const [availableSubjects, setAvailableSubjects] = useState<Subject[]>([]);
  const [selectedSubjects, setSelectedSubjects] = useState<Subject[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { loading: loadingSubjects, execute: fetchSubjects } = useApi<Subject[]>();
  const { loading: enrolling, execute: executeEnroll } = useApi();

  // 2. Obtener el usuario enriquecido del contexto
  const { user } = useAuth();

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      const subjects = await fetchSubjects(() =>
          studentService.getOfferedSubjects(periodId)
      );
      setAvailableSubjects(subjects);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load subjects');
    }
  };

  const handleSelectSubject = (subject: Subject) => {
    if (!selectedSubjects.find((s) => s.id === subject.id)) {
      setSelectedSubjects([...selectedSubjects, subject]);
      setAvailableSubjects(availableSubjects.filter((s) => s.id !== subject.id));
    }
  };

  const handleRemoveSubject = (subject: Subject) => {
    setSelectedSubjects(selectedSubjects.filter((s) => s.id !== subject.id));
    setAvailableSubjects([...availableSubjects, subject]);
  };

  const handleEnroll = async () => {
    setError('');
    setSuccess('');

    // 3. Lógica de validación (idealmente el backend también la hace)
    if (totalCredits > (user?.maxCreditosPermitidos ?? 99)) {
      setError('Has excedido el número máximo de créditos permitidos.');
      return;
    }

    try {
      await executeEnroll(() =>
          studentService.enrollSubjects(selectedSubjects.map((s) => s.id))
      );
      setSuccess('Successfully enrolled in courses!');
      setSelectedSubjects([]);
      await loadSubjects();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Enrollment failed';
      setError(message);
    }
  };

  const totalCredits = selectedSubjects.reduce((sum, s) => sum + s.creditos, 0);

  // 4. Determinar los créditos máximos (con un valor por defecto)
  const maxCredits = user?.maxCreditosPermitidos ?? 21; // 21 por defecto si no hay info

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Matrícula de Asignaturas</h1>

            {error && <ErrorAlert message={error} onClose={() => setError('')} />}
            {success && (
                <div className="mb-4 rounded-lg border border-green-400 bg-green-50 p-4 text-green-700">
                  {success}
                </div>
            )}

            {/* 5. NUEVO: Resumen de Estado Académico */}
            <div className="mb-6 rounded-lg border border-blue-300 bg-blue-50 p-4 shadow">
              <h3 className="text-lg font-semibold text-blue-900">Tu Resumen Académico</h3>
              <div className="mt-2 grid grid-cols-2 gap-4 text-sm text-blue-800">
                <p>
                  <strong>Nivel de Riesgo:</strong> {user?.nivelRiesgo ?? 'No definido'}
                  <span className="text-xs text-blue-600"> (Según Req. #4)</span>
                </p>
                <p>
                  <strong>Promedio Acumulado:</strong> {user?.promedioAcumulado?.toFixed(2) ?? 'N/A'}
                </p>
                <p>
                  <strong>Créditos Aprobados:</strong> {user?.creditosAprobados ?? 'N/A'}
                </p>
                <p>
                  <strong>Créditos Máx. Permitidos:</strong> {maxCredits}
                </p>
              </div>
            </div>


            <div className="grid gap-6 lg:grid-cols-2">
              {/* Cursos Disponibles */}
              <div className="rounded-lg bg-white p-6 shadow">
                <h2 className="mb-4 text-xl font-semibold text-slate-900">Asignaturas Disponibles</h2>
                {loadingSubjects ? (
                    <LoadingSpinner />
                ) : (
                    <div className="space-y-2">
                      {availableSubjects.length === 0 ? (
                          <p className="text-slate-600">No hay asignaturas disponibles</p>
                      ) : (
                          availableSubjects.map((subject) => (
                              <div
                                  key={subject.id}
                                  className="flex items-center justify-between rounded border border-slate-200 p-3 hover:bg-slate-50"
                              >
                                <div className="flex-1">
                                  <p className="font-medium text-slate-900">{subject.nombre}</p>
                                  <p className="text-sm text-slate-600">
                                    {subject.codigo} • {subject.creditos} créditos • {subject.horario}
                                  </p>
                                  <p className="text-xs text-slate-500">
                                    {subject.cuposRestantes} cupos restantes
                                  </p>
                                </div>
                                <button
                                    onClick={() => handleSelectSubject(subject)}
                                    className="ml-2 rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
                                >
                                  Añadir
                                </button>
                              </div>
                          ))
                      )}
                    </div>
                )}
              </div>

              {/* Carrito de Matrícula */}
              <div className="rounded-lg bg-white p-6 shadow">
                <h2 className="mb-4 text-xl font-semibold text-slate-900">Carrito de Matrícula</h2>
                <div className="space-y-2">
                  {selectedSubjects.length === 0 ? (
                      <p className="text-slate-600">No hay asignaturas seleccionadas</p>
                  ) : (
                      selectedSubjects.map((subject) => (
                          <div
                              key={subject.id}
                              className="flex items-center justify-between rounded border border-blue-200 bg-blue-50 p-3"
                          >
                            <div>
                              <p className="font-medium text-slate-900">{subject.nombre}</p>
                              <p className="text-sm text-slate-600">{subject.creditos} créditos</p>
                            </div>
                            <button
                                onClick={() => handleRemoveSubject(subject)}
                                className="text-red-600 hover:text-red-700"
                            >
                              Quitar
                            </button>
                          </div>
                      ))
                  )}
                </div>

                <div className="mt-4 border-t border-slate-200 pt-4">
                  <div className="mb-4 flex justify-between">
                    <span className="font-medium text-slate-900">Créditos Totales:</span>
                    {/* 6. MODIFICACIÓN: Mostrar el máximo */}
                    <span className={`text-lg font-semibold ${totalCredits > maxCredits ? 'text-red-600' : 'text-blue-600'}`}>
                        {totalCredits} / {maxCredits}
                   </span>
                  </div>
                  <button
                      onClick={handleEnroll}
                      disabled={selectedSubjects.length === 0 || enrolling || totalCredits > maxCredits}
                      className="w-full rounded bg-green-600 py-2 font-medium text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    {enrolling ? 'Matriculando...' : 'Confirmar Matrícula'}
                  </button>
                  {totalCredits > maxCredits && (
                      <p className="mt-2 text-center text-sm text-red-600">
                        No puedes matricular más créditos de los permitidos.
                      </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Enrollment;