"use client";
import React, { useState, useEffect } from 'react';
import { ErrorAlert } from '../../components/common/ErrorAlert';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { teacherService, GradeEntry } from '../../api/teacherService';
import { useApi } from '../../hooks/useApi';

const Gradebook: React.FC = () => {
  const [selectedGroupId, setSelectedGroupId] = useState('');
  const [grades, setGrades] = useState<GradeEntry[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { loading, execute: fetchGrades } = useApi<GradeEntry[]>();
  const { loading: loadingGroups, execute: fetchGroups } = useApi();
  const { loading: saving, execute: executeSave } = useApi();

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    try {
      const fetchedGroups = await fetchGroups(() => teacherService.getMyGroups());
      setGroups(fetchedGroups);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load groups');
    }
  };

  useEffect(() => {
    if (selectedGroupId) {
      loadGrades();
    }
  }, [selectedGroupId]);

  const loadGrades = async () => {
    try {
      const fetchedGrades = await fetchGrades(() =>
        teacherService.getGroupGrades(selectedGroupId)
      );
      setGrades(fetchedGrades);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load grades');
    }
  };

  const handleGradeChange = (index: number, field: string, value: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue) || numValue < 0 || numValue > 5) {
      setError('Grades must be between 0 and 5');
      return;
    }

    const updated = [...grades];
    (updated[index] as any)[field] = numValue;
    // Recalculate definitiva
    const g = updated[index];
    updated[index].definitiva = (g.corte1 + g.corte2 + g.actividades) / 3;
    setGrades(updated);
  };

  const handleSave = async () => {
    setError('');
    setSuccess('');
    try {
      await executeSave(() => teacherService.saveGrades(selectedGroupId, grades));
      setSuccess('Grades saved successfully!');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save grades';
      setError(message);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="flex-1">
        <div className="p-6">
          <h1 className="mb-6 text-3xl font-bold text-slate-900">Gradebook</h1>

          {error && <ErrorAlert message={error} onClose={() => setError('')} />}
          {success && (
            <div className="mb-4 rounded-lg border border-green-400 bg-green-50 p-4 text-green-700">
              {success}
            </div>
          )}

          <div className="mb-6 rounded-lg bg-white p-4 shadow">
            <label className="block text-sm font-medium text-slate-700">Select Group</label>
            {loadingGroups ? (
              <LoadingSpinner />
            ) : (
              <select
                value={selectedGroupId}
                onChange={(e) => setSelectedGroupId(e.target.value)}
                className="mt-2 w-full rounded border border-slate-300 px-3 py-2 text-slate-900"
              >
                <option value="">-- Select a group --</option>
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
              {loading ? (
                <LoadingSpinner />
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b-2 border-slate-300">
                        <tr>
                          <th className="text-left font-semibold text-slate-900">Student</th>
                          <th className="text-center font-semibold text-slate-900">Corte 1</th>
                          <th className="text-center font-semibold text-slate-900">Corte 2</th>
                          <th className="text-center font-semibold text-slate-900">Activities</th>
                          <th className="text-center font-semibold text-slate-900">Final Grade</th>
                        </tr>
                      </thead>
                      <tbody>
                        {grades.map((entry, idx) => (
                          <tr key={entry.studentId} className="border-b border-slate-200">
                            <td className="py-3 text-slate-900">{entry.estudiante}</td>
                            <td className="py-3 text-center">
                              <input
                                type="number"
                                min="0"
                                max="5"
                                step="0.1"
                                value={entry.corte1}
                                onChange={(e) => handleGradeChange(idx, 'corte1', e.target.value)}
                                className="w-16 rounded border border-slate-300 px-2 py-1 text-center text-slate-900"
                              />
                            </td>
                            <td className="py-3 text-center">
                              <input
                                type="number"
                                min="0"
                                max="5"
                                step="0.1"
                                value={entry.corte2}
                                onChange={(e) => handleGradeChange(idx, 'corte2', e.target.value)}
                                className="w-16 rounded border border-slate-300 px-2 py-1 text-center text-slate-900"
                              />
                            </td>
                            <td className="py-3 text-center">
                              <input
                                type="number"
                                min="0"
                                max="5"
                                step="0.1"
                                value={entry.actividades}
                                onChange={(e) =>
                                  handleGradeChange(idx, 'actividades', e.target.value)
                                }
                                className="w-16 rounded border border-slate-300 px-2 py-1 text-center text-slate-900"
                              />
                            </td>
                            <td className="py-3 text-center font-medium text-blue-600">
                              {entry.definitiva.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <button
                    onClick={handleSave}
                    disabled={saving || grades.length === 0}
                    className="mt-6 rounded bg-green-600 px-6 py-2 font-medium text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gradebook;
