import { apiClient } from '../../../config/axiosClient';

export const getMenuDisponible = async () => {
  const response = await apiClient.get('/menu');
  return response.data;
};