"use client";
import React, { useState, useEffect } from 'react';
import { useApi } from '../../hooks/useApi';
import { adminService, Student } from '../../api/adminService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorAlert } from '../../components/common/ErrorAlert';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// Esquema de validación para un nuevo estudiante
const studentSchema = z.object({
  // [cite: 86]
  id: z.string().min(1, "El ID es requerido"), // Asumiendo que el ID se genera o pide
  nombre: z.string().min(3, "El nombre es requerido"), // [cite: 86]
  email: z.string().email("Debe ser un email válido"), // [cite: 86]
  programa: z.string().min(1, "El programa es requerido"), // [cite: 86]
});

type StudentFormData = z.infer<typeof studentSchema>;

const ManageStudents: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [apiError, setApiError] = useState('');

  const { loading, error, execute: fetchStudents } = useApi<Student[]>();
  const { loading: creating, error: createError, execute: createStudent } = useApi<Student>();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema)
  });

  // Cargar estudiantes al montar el componente
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    setApiError('');
    try {
      const data = await fetchStudents(() => adminService.getStudents());
      setStudents(data);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Error al cargar estudiantes');
    }
  };

  // Handler para crear un estudiante
  const onSubmit: SubmitHandler<StudentFormData> = async (data) => {
    setApiError('');
    try {
      await createStudent(() => adminService.createStudent(data));
      setShowModal(false); // Ocultar modal
      reset(); // Limpiar formulario
      await loadStudents(); // Recargar lista
    } catch (err) {
      // El error de creación ya se maneja en 'createError' de useApi
      // pero podemos setear uno general si queremos
      setApiError(err instanceof Error ? err.message : 'Error al crear estudiante');
    }
  };

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <h1 className="text-3xl font-bold text-slate-900">Gestionar Estudiantes</h1>
              <button
                  onClick={() => setShowModal(true)}
                  className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
              >
                Crear Estudiante
              </button>
            </div>

            {(error || createError || apiError) && (
                <ErrorAlert message={error || createError || apiError} onClose={() => setApiError('')} />
            )}

            {loading ? (
                <LoadingSpinner />
            ) : (
                <div className="overflow-x-auto rounded-lg bg-white shadow">
                  <table className="w-full">
                    <thead className="border-b-2 border-slate-300 bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">ID</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Nombre</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Email</th>
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Programa</th>
                    </tr>
                    </thead>
                    <tbody>
                    {students.map((student) => (
                        <tr key={student.id} className="border-b border-slate-200">
                          <td className="px-6 py-3 text-slate-900">{student.id}</td>
                          <td className="px-6 py-3 text-slate-900">{student.nombre}</td>
                          <td className="px-6 py-3 text-slate-900">{student.email}</td>
                          <td className="px-6 py-3 text-slate-900">{student.programa}</td>
                        </tr>
                    ))}
                    </tbody>
                  </table>
                </div>
            )}
          </div>
        </div>

        {/* Modal para Crear Estudiante */}
        {showModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
                <h2 className="mb-4 text-2xl font-bold text-slate-900">Nuevo Estudiante</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  {/* ID, Nombre, Email, Programa */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700">ID Estudiante</label>
                    <input {...register("id")} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900" />
                    {errors.id && <p className="mt-1 text-sm text-red-600">{errors.id.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Nombre Completo</label>
                    <input {...register("nombre")} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900" />
                    {errors.nombre && <p className="mt-1 text-sm text-red-600">{errors.nombre.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Email</label>
                    <input {...register("email")} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900" />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Programa</label>
                    <input {...register("programa")} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900" />
                    {errors.programa && <p className="mt-1 text-sm text-red-600">{errors.programa.message}</p>}
                  </div>

                  <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={() => setShowModal(false)}
                        className="rounded border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Cancelar
                    </button>
                    <button
                        type="submit"
                        disabled={creating}
                        className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      {creating ? 'Creando...' : 'Crear'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
        )}
      </div>
  );
};

export default ManageStudents;