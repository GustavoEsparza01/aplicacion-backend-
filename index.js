// index.js — Punto de entrada de la aplicación
import express from 'express';
import cors from 'cors';
import clientesRoutes from './src/routes/clientes.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ─────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());                        // Parsear body como JSON
app.use(express.urlencoded({ extended: true })); // Parsear body tipo form

// ── Ruta de bienvenida ───────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    mensaje: '🚀 API de Clientes funcionando',
    version: '1.0.0',
    endpoints: {
      clientes: '/api/clientes'
    }
  });
});

// ── Rutas de la API ──────────────────────────────────────────────────────────
app.use('/api/clientes', clientesRoutes);

// ── Ruta 404 ─────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: `Ruta ${req.originalUrl} no encontrada` });
});

// ── Arrancar servidor ────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📋  Endpoints disponibles:`);
  console.log(`    GET    http://localhost:${PORT}/api/clientes`);
  console.log(`    GET    http://localhost:${PORT}/api/clientes/:id`);
  console.log(`    POST   http://localhost:${PORT}/api/clientes`);
  console.log(`    PUT    http://localhost:${PORT}/api/clientes/:id`);
  console.log(`    PATCH  http://localhost:${PORT}/api/clientes/:id`);
  console.log(`    DELETE http://localhost:${PORT}/api/clientes/:id\n`);
});
