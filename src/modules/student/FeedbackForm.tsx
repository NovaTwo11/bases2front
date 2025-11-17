"use client";
import React, { useState } from 'react';
import { useForm, SubmitHandler, Controller } from 'react-hook-form'; // 1. Importar hooks
import { zodResolver } from '@hookform/resolvers/zod'; // 2. Importar resolver
import { z } from 'zod'; // 3. Importar Zod
import { ErrorAlert } from '../../components/common/ErrorAlert';
import { studentService } from '../../api/studentService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

// 4. Definir el esquema de validación con Zod (Req. NoSQL [cite: 1133-1135])
const feedbackSchema = z.object({
  subjectId: z.string().min(1, "Debes seleccionar una asignatura"),
  periodId: z.string().min(1, "Debes seleccionar un periodo"),
  comentario: z.string().optional(),
  etiquetas: z.array(z.string()).default([]), // [cite: 1135]
});

// 5. Definir el tipo basado en el esquema
type FeedbackFormData = z.infer<typeof feedbackSchema>;

const availableTags = ['exigente', 'claro', 'teórico', 'práctico', 'bien_organizado'];

const FeedbackForm: React.FC = () => {
  const [errorApi, setErrorApi] = useState('');
  const [success, setSuccess] = useState('');

  // 6. Configurar react-hook-form
  const {
    register,
    handleSubmit,
    control, // Necesario para campos controlados como los tags
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting } // Obtener estado de errores y carga
  } = useForm<FeedbackFormData>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      subjectId: '',
      periodId: '',
      comentario: '',
      etiquetas: [],
    },
  });

  const currentTags = watch('etiquetas'); // Observar el valor de las etiquetas

  // 7. Lógica para manejar los tags
  const handleTagToggle = (tag: string) => {
    const newTags = currentTags.includes(tag)
        ? currentTags.filter((t) => t !== tag)
        : [...currentTags, tag];
    setValue('etiquetas', newTags, { shouldValidate: true }); // Actualizar valor en RHF
  };

  // 8. El submit handler ahora recibe data validada
  const onSubmit: SubmitHandler<FeedbackFormData> = async (data) => {
    setErrorApi('');
    setSuccess('');
    try {
      await studentService.submitFeedback(data);
      setSuccess('Feedback enviado con éxito!');
      reset(); // Limpiar el formulario
    } catch (err) {
      setErrorApi(err instanceof Error ? err.message : 'Falló el envío del feedback');
    }
  };

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Opinión de Asignatura</h1>

            {errorApi && <ErrorAlert message={errorApi} onClose={() => setErrorApi('')} />}
            {success && (
                <div className="mb-4 rounded-lg border border-green-400 bg-green-50 p-4 text-green-700">
                  {success}
                </div>
            )}

            <div className="max-w-2xl rounded-lg bg-white p-6 shadow">
              {/* 9. Usar el handleSubmit de RHF */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-900">Asignatura</label>
                  <input
                      type="text"
                      placeholder="Selecciona la asignatura"
                      className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
                      {...register("subjectId")} // 10. Registrar el input
                  />
                  {/* 11. Mostrar error de validación */}
                  {errors.subjectId && <p className="mt-1 text-sm text-red-600">{errors.subjectId.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900">Periodo</label>
                  <input
                      type="text"
                      placeholder="Selecciona el periodo"
                      className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
                      {...register("periodId")}
                  />
                  {errors.periodId && <p className="mt-1 text-sm text-red-600">{errors.periodId.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900">Comentario</label>
                  <textarea
                      placeholder="Comparte tu opinión..."
                      rows={4}
                      className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
                      {...register("comentario")}
                  />
                  {errors.comentario && <p className="mt-1 text-sm text-red-600">{errors.comentario.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900">Etiquetas</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {availableTags.map((tag) => (
                        <button
                            key={tag}
                            type="button" // Importante que sea type="button" para no enviar el form
                            onClick={() => handleTagToggle(tag)}
                            className={`rounded px-3 py-1 text-sm font-medium ${
                                currentTags.includes(tag)
                                    ? 'bg-blue-600 text-white'
                                    : 'border border-slate-300 text-slate-700 hover:border-slate-400'
                            }`}
                        >
                          {tag}
                        </button>
                    ))}
                  </div>
                  {errors.etiquetas && <p className="mt-1 text-sm text-red-600">{errors.etiquetas.message}</p>}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting} // 12. Usar estado de carga de RHF
                    className="flex w-32 items-center justify-center rounded bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {isSubmitting ? <LoadingSpinner /> : 'Enviar Opinión'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
  );
};

export default FeedbackForm;