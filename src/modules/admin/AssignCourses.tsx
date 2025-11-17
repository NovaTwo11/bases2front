"use client";
import React, { useState, useEffect } from 'react';
import { ErrorAlert } from '../../components/common/ErrorAlert';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { adminService, Group, Teacher } from '../../api/adminService';
import { useApi } from '../../hooks/useApi';

const AssignCourses: React.FC = () => {
  const [periodId] = useState('2024-1');
  const [groups, setGroups] = useState<Group[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [selectedTeachers, setSelectedTeachers] = useState<{ [key: string]: string }>({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { loading: loadingGroups, execute: fetchGroups } = useApi();
  const { loading: loadingTeachers, execute: fetchTeachers } = useApi();
  const { loading: assigning, execute: executeAssign } = useApi();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [groupsData, teachersData] = await Promise.all([
        fetchGroups(() => adminService.getGroups(periodId)),
        fetchTeachers(() => adminService.getTeachers()),
      ]);
      setGroups(groupsData);
      setTeachers(teachersData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    }
  };

  const handleAssignTeacher = async (groupId: string, teacherId: string) => {
    setError('');
    setSuccess('');
    try {
      await executeAssign(() => adminService.assignTeacherToGroup(groupId, teacherId));
      setSuccess('Teacher assigned successfully!');
      setSelectedTeachers({
        ...selectedTeachers,
        [groupId]: teacherId,
      });
      await loadData();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Assignment failed';
      setError(message);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="flex-1">
        <div className="p-6">
          <h1 className="mb-6 text-3xl font-bold text-slate-900">Assign Teachers to Courses</h1>

          {error && <ErrorAlert message={error} onClose={() => setError('')} />}
          {success && (
            <div className="mb-4 rounded-lg border border-green-400 bg-green-50 p-4 text-green-700">
              {success}
            </div>
          )}

          {loadingGroups || loadingTeachers ? (
            <LoadingSpinner />
          ) : (
            <div className="overflow-x-auto rounded-lg bg-white shadow">
              <table className="w-full">
                <thead className="border-b-2 border-slate-300 bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-slate-900">Code</th>
                    <th className="px-6 py-3 text-left font-semibold text-slate-900">Subject</th>
                    <th className="px-6 py-3 text-left font-semibold text-slate-900">Schedule</th>
                    <th className="px-6 py-3 text-left font-semibold text-slate-900">
                      Assign Teacher
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {groups.map((group) => (
                    <tr key={group.id} className="border-b border-slate-200">
                      <td className="px-6 py-3 text-slate-900">{group.codigo}</td>
                      <td className="px-6 py-3 text-slate-900">{group.asignatura}</td>
                      <td className="px-6 py-3 text-slate-900">{group.horario}</td>
                      <td className="px-6 py-3">
                        <select
                          value={selectedTeachers[group.id] || ''}
                          onChange={(e) =>
                            handleAssignTeacher(group.id, e.target.value)
                          }
                          className="rounded border border-slate-300 px-3 py-1 text-slate-900"
                          disabled={assigning}
                        >
                          <option value="">-- Select teacher --</option>
                          {teachers.map((teacher) => (
                            <option key={teacher.id} value={teacher.id}>
                              {teacher.nombre} ({teacher.horasSemanales}h)
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssignCourses;
