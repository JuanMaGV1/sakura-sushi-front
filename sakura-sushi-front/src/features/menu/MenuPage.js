import { apiClient } from '../../../config/axiosClient';

// Datos de prueba (MOCK) basados en un restaurante de sushi
const PLATOS_MOCK = [
  {
    id: 1,
    nombre: "Sushi Roll California",
    descripcion: "Cangrejo, aguacate y pepino envueltos en arroz y alga nori.",
    precio: 24000,
    categoria: "ROLL",
    disponible: true
  },
  {
    id: 2,
    nombre: "Nigiri de Salmón",
    descripcion: "Finas láminas de salmón fresco sobre una base de arroz avinagrado.",
    precio: 18000,
    categoria: "NIGIRI",
    disponible: true
  },
  {
    id: 3,
    nombre: "Ramen Tradicional",
    descripcion: "Sopa de fideos con caldo de cerdo, huevo marinado y cebolla verde.",
    precio: 32000,
    categoria: "ENTRADA",
    disponible: true
  },
  {
    id: 4,
    nombre: "Yakimeshi de Mariscos",
    descripcion: "Arroz frito con camarones, calamar y verduras frescas.",
    precio: 28000,
    categoria: "ENTRADA",
    disponible: true
  },
  {
    id: 5,
    nombre: "Gyozas de Cerdo",
    descripcion: "Empanadillas japonesas al vapor con relleno de cerdo y jengibre.",
    precio: 15000,
    categoria: "ENTRADA",
    disponible: true
  },
  {
    id: 6,
    nombre: "Té Verde Frío",
    descripcion: "Bebida refrescante tradicional japonesa sin azúcar añadida.",
    precio: 8000,
    categoria: "BEBIDA",
    disponible: true
  }
];

export const getMenuDisponible = async () => {
  // ---- VERSIÓN REAL (Descomentar cuando Azure tenga base de datos) ----
  // const response = await apiClient.get('/menu');
  // return response.data;
  
  // ---- VERSIÓN MOCK (Para avanzar con el Front) ----
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(PLATOS_MOCK);
    }, 500); // Simulamos 0.5s de carga
  });
};