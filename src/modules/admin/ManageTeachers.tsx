"use client";
import React, { useState, useEffect } from 'react';
import { useApi } from '../../hooks/useApi';
import { adminService, Teacher } from '../../api/adminService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorAlert } from '../../components/common/ErrorAlert';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// Esquema de validación para un nuevo docente
const teacherSchema = z.object({
  id: z.string().min(1, "El ID es requerido"),
  nombre: z.string().min(3, "El nombre es requerido"),
  email: z.string().email("Debe ser un email válido"),
  horasSemanales: z.number({ coerce: true }).min(8, "Mínimo 8 horas").max(16, "Máximo 16 horas"), //
});

type TeacherFormData = z.infer<typeof teacherSchema>;

const ManageTeachers: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [apiError, setApiError] = useState('');

  const { loading, error, execute: fetchTeachers } = useApi<Teacher[]>();
  const { loading: creating, error: createError, execute: createTeacher } = useApi<Teacher>();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<TeacherFormData>({
    resolver: zodResolver(teacherSchema)
  });

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    setApiError('');
    try {
      const data = await fetchTeachers(() => adminService.getTeachers()); //
      setTeachers(data);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Error al cargar docentes');
    }
  };

  const onSubmit: SubmitHandler<TeacherFormData> = async (data) => {
    setApiError('');
    try {
      await createTeacher(() => adminService.createTeacher(data)); //
      setShowModal(false);
      reset();
      await loadTeachers();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Error al crear docente');
    }
  };

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <h1 className="text-3xl font-bold text-slate-900">Gestionar Docentes</h1>
              <button
                  onClick={() => setShowModal(true)}
                  className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
              >
                Crear Docente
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
                      <th className="px-6 py-3 text-left font-semibold text-slate-900">Horas Sem.</th>
                    </tr>
                    </thead>
                    <tbody>
                    {teachers.map((teacher) => (
                        <tr key={teacher.id} className="border-b border-slate-200">
                          <td className="px-6 py-3 text-slate-900">{teacher.id}</td>
                          <td className="px-6 py-3 text-slate-900">{teacher.nombre}</td>
                          <td className="px-6 py-3 text-slate-900">{teacher.email}</td>
                          <td className="px-6 py-3 text-slate-900">{teacher.horasSemanales}</td>
                        </tr>
                    ))}
                    </tbody>
                  </table>
                </div>
            )}
          </div>
        </div>

        {/* Modal para Crear Docente */}
        {showModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
                <h2 className="mb-4 text-2xl font-bold text-slate-900">Nuevo Docente</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">ID Docente</label>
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
                    <label className="block text-sm font-medium text-slate-700">Horas Semanales Asignadas</label>
                    <input type="number" {...register("horasSemanales")} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900" />
                    {errors.horasSemanales && <p className="mt-1 text-sm text-red-600">{errors.horasSemanales.message}</p>}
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

export default ManageTeachers;