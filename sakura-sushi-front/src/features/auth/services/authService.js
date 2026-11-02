import { apiClient } from '../../../config/axiosClient';

export const loginUsuario = async (email, password) => {
  // El endpoint de login de tu backend es POST /auth/login
  const response = await apiClient.post('/auth/login', { email, password });
  return response.data; 
  // Retorna: { token, email, nombre, rol }
};