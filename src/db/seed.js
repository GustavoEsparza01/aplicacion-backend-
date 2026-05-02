// src/db/seed.js
// Script para crear y poblar la base de datos con datos de prueba
// Ejecutar con: npm run seed

import { clientesDB } from './database.js';

console.log('🌱 Iniciando seed de la base de datos...\n');

// Limpiar datos existentes
clientesDB.reset();
console.log('🗑️  Base de datos limpiada.\n');

// Datos de prueba
const clientesPrueba = [
  {
    nombre: 'Juan',
    apellido: 'García López',
    correo: 'juan.garcia@email.com',
    telefono: '993-100-2001',
    direccion: 'Av. Paseo Tabasco 1000, Villahermosa, Tabasco',
    rfc: 'GALJ850312AB3',
    activo: true
  },
  {
    nombre: 'María',
    apellido: 'Hernández Ruiz',
    correo: 'maria.hernandez@email.com',
    telefono: '993-100-2002',
    direccion: 'Calle Méndez 45, Centro, Villahermosa, Tabasco',
    rfc: 'HERM920714CD5',
    activo: true
  },
  {
    nombre: 'Carlos',
    apellido: 'Martínez Pérez',
    correo: 'carlos.martinez@email.com',
    telefono: '993-100-2003',
    direccion: 'Blvd. Adolfo Ruiz Cortines 2000, Tabasco',
    rfc: 'MAPC780901EF7',
    activo: true
  },
  {
    nombre: 'Ana',
    apellido: 'López Torres',
    correo: 'ana.lopez@email.com',
    telefono: '993-100-2004',
    direccion: 'Col. Atasta de Serra, Villahermosa, Tabasco',
    rfc: 'LOTA950623GH9',
    activo: true
  },
  {
    nombre: 'Pedro',
    apellido: 'Sánchez Gómez',
    correo: 'pedro.sanchez@email.com',
    telefono: '993-100-2005',
    direccion: 'Av. Universidad s/n, Villahermosa, Tabasco',
    rfc: 'SAGP881105IJ1',
    activo: false
  }
];

// Insertar cada cliente
clientesPrueba.forEach(cliente => {
  const creado = clientesDB.create(cliente);
  console.log(`✅ Cliente creado: [${creado.id}] ${creado.nombre} ${creado.apellido}`);
});

console.log(`\n🎉 Seed completado. ${clientesPrueba.length} clientes insertados.`);
