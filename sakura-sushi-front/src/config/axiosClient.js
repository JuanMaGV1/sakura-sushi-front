import axios from 'axios';

const BASE_URL = 'https://sakura-sushi-api-juan-hucwbpdmajc4gcd6.mexicocentral-01.azurewebsites.net/api/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});