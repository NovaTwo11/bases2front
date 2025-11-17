import { apiClient } from './apiService';

export interface Subject {
  id: string;
  codigo: string;
  nombre: string;
  creditos: number;
  horario: string;
  cuposRestantes: number;
}

export interface EnrollmentResponse {
  success: boolean;
  message?: string;
}

export const studentService = {
  getOfferedSubjects: async (periodId: string): Promise<Subject[]> => {
    const response = await apiClient.get(`/student/subjects?periodId=${periodId}`);
    return response.data;
  },

  enrollSubjects: async (subjectIds: string[]): Promise<EnrollmentResponse> => {
    const response = await apiClient.post('/student/enroll', { subjectIds });
    return response.data;
  },

  getMyGrades: async () => {
    const response = await apiClient.get('/student/grades');
    return response.data;
  },

  getAcademicHistory: async () => {
    const response = await apiClient.get('/student/academic-history');
    return response.data;
  },

  submitFeedback: async (feedback: {
    subjectId: string;
    periodId: string;
    comentario: string;
    etiquetas: string[];
  }) => {
    const response = await apiClient.post('/student/feedback', feedback);
    return response.data;
  },
};
