import { apiClient } from './apiService';

export const reportService = {
  getRiskByPeriod: async (filters: { periodId?: string; program?: string; sede?: string }) => {
    const response = await apiClient.get('/reports/risk-by-period', { params: filters });
    return response.data;
  },

  getEnrollmentLoad: async (filters: { periodId?: string; program?: string; sede?: string }) => {
    const response = await apiClient.get('/reports/enrollment-load', { params: filters });
    return response.data;
  },

  getGradeDistribution: async (filters: {
    periodId?: string;
    program?: string;
    sede?: string;
  }) => {
    const response = await apiClient.get('/reports/grade-distribution', { params: filters });
    return response.data;
  },

  getOccupationReport: async (filters: { periodId?: string; program?: string; sede?: string }) => {
    const response = await apiClient.get('/reports/occupation', { params: filters });
    return response.data;
  },
};