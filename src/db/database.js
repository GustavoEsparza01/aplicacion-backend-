// src/db/database.js
// Base de datos simulada con archivo JSON (compatible con cualquier entorno Node.js)
// En producción se puede reemplazar por MySQL, PostgreSQL, etc.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.join(__dirname, 'data.json');

// Estructura inicial de la base de datos
const defaultData = {
  clientes: [],
  nextId: 1
};

// Leer base de datos del archivo
export function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    writeDB(defaultData);
    return { ...defaultData };
  }
  const raw = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(raw);
}

// Escribir base de datos al archivo
export function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// Helpers de clientes
export const clientesDB = {
  getAll: () => readDB().clientes,

  getById: (id) => {
    const db = readDB();
    return db.clientes.find(c => c.id === parseInt(id)) || null;
  },

  create: (cliente) => {
    const db = readDB();
    const nuevo = { id: db.nextId++, ...cliente, createdAt: new Date().toISOString() };
    db.clientes.push(nuevo);
    writeDB(db);
    return nuevo;
  },

  update: (id, datos) => {
    const db = readDB();
    const idx = db.clientes.findIndex(c => c.id === parseInt(id));
    if (idx === -1) return null;
    db.clientes[idx] = { ...db.clientes[idx], ...datos, updatedAt: new Date().toISOString() };
    writeDB(db);
    return db.clientes[idx];
  },

  delete: (id) => {
    const db = readDB();
    const idx = db.clientes.findIndex(c => c.id === parseInt(id));
    if (idx === -1) return null;
    const eliminado = db.clientes.splice(idx, 1)[0];
    writeDB(db);
    return eliminado;
  },

  reset: () => {
    writeDB(defaultData);
  }
};
