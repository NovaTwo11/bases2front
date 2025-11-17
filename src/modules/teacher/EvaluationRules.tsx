"use client";
import React, { useState, useEffect } from 'react';
import { useApi } from '../../hooks/useApi';
import { teacherService } from '../../api/teacherService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { ErrorAlert } from '../../components/common/ErrorAlert';
import { useForm, SubmitHandler, useFieldArray, Controller, watch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Trash2 } from 'lucide-react';

// Interfaz para los grupos del docente
interface TeacherGroup {
  id: string;
  asignatura: string;
  codigo: string;
}

// Esquema para un ítem de evaluación [cite: 82-92]
const itemSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  porcentaje: z.number({ coerce: true }).min(1, "Min 1%").max(100, "Max 100%"),
});

// Esquema principal del formulario
const rulesSchema = z.object({
  items: z.array(itemSchema).min(1, "Debes añadir al menos un ítem"),
}).refine(data => {
  // Validación de la suma 100%
  const total = data.items.reduce((sum, item) => sum + (item.porcentaje || 0), 0);
  return total === 100;
}, {
  message: "La suma de los porcentajes debe ser exactamente 100%",
  path: ["items"], // Error global para el array de ítems
});

type RulesFormData = z.infer<typeof rulesSchema>;

const EvaluationRules: React.FC = () => {
  const [selectedGroupId, setSelectedGroupId] = useState('');
  const [groups, setGroups] = useState<TeacherGroup[]>([]);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState('');

  const { loading: loadingGroups, execute: fetchGroups } = useApi<TeacherGroup[]>();
  const { loading: saving, execute: saveRules } = useApi();

  const { register, handleSubmit, control, reset, watch, formState: { errors } } = useForm<RulesFormData>({
    resolver: zodResolver(rulesSchema),
    defaultValues: {
      items: [{ nombre: 'Corte 1', porcentaje: 30 }]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  // Observar los ítems para calcular el total
  const watchedItems = watch("items");
  const totalPercentage = watchedItems.reduce((sum, item) => sum + (item.porcentaje || 0), 0);

  useEffect(() => {
    // Cargar los grupos del docente
    (async () => {
      try {
        const data = await fetchGroups(() => teacherService.getMyGroups());
        setGroups(data);
      } catch (err) {
        setApiError(err instanceof Error ? err.message : 'Error al cargar grupos');
      }
    })();
  }, []);

  const onSubmit: SubmitHandler<RulesFormData> = async (data) => {
    if (!selectedGroupId) {
      setApiError("Por favor, selecciona un grupo primero.");
      return;
    }
    setApiError('');
    setSuccess('');
    try {
      await saveRules(() => teacherService.setEvaluationRules(selectedGroupId, data.items)); // [cite: 651]
      setSuccess('Reglas de evaluación guardadas con éxito.');
      reset();
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Error al guardar las reglas');
    }
  };

  return (
      <div className="flex min-h-screen bg-slate-50">
        <div className="flex-1">
          <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Reglas de Evaluación</h1>

            {apiError && <ErrorAlert message={apiError} onClose={() => setApiError('')} />}
            {success && (
                <div className="mb-4 rounded-lg border border-green-400 bg-green-50 p-4 text-green-700">
                  {success}
                </div>
            )}

            <div className="mb-6 rounded-lg bg-white p-4 shadow">
              <label className="block text-sm font-medium text-slate-700">Selecciona un Grupo</label>
              {loadingGroups ? (
                  <LoadingSpinner />
              ) : (
                  <select
                      value={selectedGroupId}
                      onChange={(e) => setSelectedGroupId(e.target.value)}
                      className="mt-2 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
                  >
                    <option value="">-- Selecciona un grupo --</option>
                    {groups.map((group) => (
                        <option key={group.id} value={group.id}>
                          {group.asignatura} - {group.codigo}
                        </option>
                    ))}
                  </select>
              )}
            </div>

            {selectedGroupId && (
                <div className="rounded-lg bg-white p-6 shadow">
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="space-y-4">
                      {fields.map((field, index) => (
                          <div key={field.id} className="flex items-end gap-3">
                            <div className="flex-1">
                              <label className="text-sm font-medium text-slate-700">Nombre del Ítem</label>
                              <input
                                  {...register(`items.${index}.nombre`)}
                                  placeholder="Ej: Parcial 1"
                                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
                              />
                              {errors.items?.[index]?.nombre && <p className="mt-1 text-sm text-red-600">{errors.items[index].nombre.message}</p>}
                            </div>
                            <div className="w-24">
                              <label className="text-sm font-medium text-slate-700">Porcentaje %</label>
                              <input
                                  type="number"
                                  {...register(`items.${index}.porcentaje`)}
                                  placeholder="Ej: 30"
                                  className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
                              />
                              {errors.items?.[index]?.porcentaje && <p className="mt-1 text-sm text-red-600">{errors.items[index].porcentaje.message}</p>}
                            </div>
                            <button
                                type="button"
                                onClick={() => remove(index)}
                                className="rounded bg-red-100 p-2 text-red-600 hover:bg-red-200"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                      ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => append({ nombre: '', porcentaje: 10 })}
                        className="mt-4 rounded border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50"
                    >
                      Añadir Ítem
                    </button>

                    <div className="mt-6 border-t pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-slate-900">Total:</span>
                        <span className={`text-2xl font-bold ${totalPercentage === 100 ? 'text-green-600' : 'text-red-600'}`}>
                      {totalPercentage}%
                    </span>
                      </div>
                      {errors.items && (
                          <p className="mt-2 text-center text-sm text-red-600">{errors.items.message}</p>
                      )}
                    </div>

                    <button
                        type="submit"
                        disabled={saving || totalPercentage !== 100}
                        className="mt-6 w-full rounded bg-green-600 py-2 font-medium text-white hover:bg-green-700 disabled:opacity-50"
                    >
                      {saving ? 'Guardando...' : 'Guardar Reglas'}
                    </button>
                  </form>
                </div>
            )}
          </div>
        </div>
      </div>
  );
};

export default EvaluationRules;