// src/controllers/clientes.controller.js
// Controlador con la lógica de negocio para el CRUD de clientes

import { clientesDB } from '../db/database.js';

// GET /api/clientes — Obtener todos los clientes
export const getClientes = (req, res) => {
  try {
    const clientes = clientesDB.getAll();
    res.json({
      ok: true,
      total: clientes.length,
      data: clientes
    });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error al obtener clientes', error: error.message });
  }
};

// GET /api/clientes/:id — Obtener un cliente por ID
export const getClienteById = (req, res) => {
  try {
    const cliente = clientesDB.getById(req.params.id);
    if (!cliente) {
      return res.status(404).json({ ok: false, mensaje: `Cliente con id ${req.params.id} no encontrado` });
    }
    res.json({ ok: true, data: cliente });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error al obtener cliente', error: error.message });
  }
};

// POST /api/clientes — Crear un nuevo cliente
export const createCliente = (req, res) => {
  try {
    const { nombre, apellido, correo, telefono, direccion, rfc } = req.body;

    // Validaciones básicas
    if (!nombre || !apellido || !correo) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Los campos nombre, apellido y correo son obligatorios'
      });
    }

    // Verificar correo duplicado
    const existe = clientesDB.getAll().find(c => c.correo === correo);
    if (existe) {
      return res.status(409).json({ ok: false, mensaje: 'Ya existe un cliente con ese correo' });
    }

    const nuevo = clientesDB.create({ nombre, apellido, correo, telefono, direccion, rfc, activo: true });
    res.status(201).json({ ok: true, mensaje: 'Cliente creado exitosamente', data: nuevo });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error al crear cliente', error: error.message });
  }
};

// PUT /api/clientes/:id — Actualizar un cliente completo
export const updateCliente = (req, res) => {
  try {
    const cliente = clientesDB.getById(req.params.id);
    if (!cliente) {
      return res.status(404).json({ ok: false, mensaje: `Cliente con id ${req.params.id} no encontrado` });
    }

    const { nombre, apellido, correo, telefono, direccion, rfc, activo } = req.body;
    const actualizado = clientesDB.update(req.params.id, { nombre, apellido, correo, telefono, direccion, rfc, activo });

    res.json({ ok: true, mensaje: 'Cliente actualizado exitosamente', data: actualizado });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar cliente', error: error.message });
  }
};

// PATCH /api/clientes/:id — Actualización parcial de un cliente
export const patchCliente = (req, res) => {
  try {
    const cliente = clientesDB.getById(req.params.id);
    if (!cliente) {
      return res.status(404).json({ ok: false, mensaje: `Cliente con id ${req.params.id} no encontrado` });
    }

    const actualizado = clientesDB.update(req.params.id, req.body);
    res.json({ ok: true, mensaje: 'Cliente actualizado parcialmente', data: actualizado });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error al actualizar cliente', error: error.message });
  }
};

// DELETE /api/clientes/:id — Eliminar un cliente
export const deleteCliente = (req, res) => {
  try {
    const eliminado = clientesDB.delete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ ok: false, mensaje: `Cliente con id ${req.params.id} no encontrado` });
    }
    res.json({ ok: true, mensaje: 'Cliente eliminado exitosamente', data: eliminado });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: 'Error al eliminar cliente', error: error.message });
  }
};
