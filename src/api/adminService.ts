import { apiClient } from './apiService';

export interface Student {
  id: string;
  nombre: string;
  email: string;
  programa: string;
}

export interface Teacher {
  id: string;
  nombre: string;
  email: string;
  horasSemanales: number;
}

export interface Group {
  id: string;
  codigo: string;
  asignatura: string;
  docente?: string;
  horario: string;
}

export const adminService = {
  getStudents: async () => {
    const response = await apiClient.get('/admin/students');
    return response.data;
  },

  getTeachers: async () => {
    const response = await apiClient.get('/admin/teachers');
    return response.data;
  },

  getGroups: async (periodId: string): Promise<Group[]> => {
    const response = await apiClient.get(`/admin/groups?periodId=${periodId}`);
    return response.data;
  },

  assignTeacherToGroup: async (groupId: string, teacherId: string) => {
    const response = await apiClient.post(`/admin/groups/${groupId}/assign-teacher`, {
      teacherId,
    });
    return response.data;
  },

  createStudent: async (student: Student) => {
    const response = await apiClient.post('/admin/students', student);
    return response.data;
  },

  createTeacher: async (teacher: Teacher) => {
    const response = await apiClient.post('/admin/teachers', teacher);
    return response.data;
  },

  getAuditLog: async () => {
    const response = await apiClient.get('/admin/audit-log');
    return response.data;
  },
};
