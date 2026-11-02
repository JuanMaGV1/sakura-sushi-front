import axios from 'axios';

// Recuerda asegurarte de que esta sea tu URL real de Azure
const BASE_URL = 'https://sakura-sushi-api-juan-hucwbpdmajc4gcd6.mexicocentral-01.azurewebsites.net/api/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    // Buscamos el token en el navegador
    const token = localStorage.getItem('token');
    
    // Si existe, lo agregamos a los headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);