// src/routes/clientes.routes.js
// Definición de rutas para el recurso clientes

import { Router } from 'express';
import {
  getClientes,
  getClienteById,
  createCliente,
  updateCliente,
  patchCliente,
  deleteCliente
} from '../controllers/clientes.controller.js';

const router = Router();

// GET    /api/clientes         → listar todos
// POST   /api/clientes         → crear nuevo
router.route('/')
  .get(getClientes)
  .post(createCliente);

// GET    /api/clientes/:id     → obtener por ID
// PUT    /api/clientes/:id     → actualizar completo
// PATCH  /api/clientes/:id     → actualizar parcial
// DELETE /api/clientes/:id     → eliminar
router.route('/:id')
  .get(getClienteById)
  .put(updateCliente)
  .patch(patchCliente)
  .delete(deleteCliente);

export default router;
