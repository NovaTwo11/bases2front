import { apiClient } from './apiService';

export interface GradeEntry {
  studentId: string;
  estudiante: string;
  corte1: number;
  corte2: number;
  actividades: number;
  definitiva: number;
}

export const teacherService = {
  getMyGroups: async () => {
    const response = await apiClient.get('/teacher/groups');
    return response.data;
  },

  getGroupGrades: async (groupId: string): Promise<GradeEntry[]> => {
    const response = await apiClient.get(`/teacher/groups/${groupId}/grades`);
    return response.data;
  },

  saveGrades: async (groupId: string, grades: GradeEntry[]) => {
    const response = await apiClient.post(`/teacher/groups/${groupId}/grades`, { grades });
    return response.data;
  },

  setEvaluationRules: async (groupId: string, rules: { nombre: string; porcentaje: number }[]) => {
    const response = await apiClient.post(`/teacher/groups/${groupId}/evaluation-rules`, { rules });
    return response.data;
  },
};
