import express from 'express';
import cors from 'cors';
import authRoutes from './router.js';
import { requireAuth, requireRole } from './middleware.js';
import { UserRole } from './models/user.js';

const app:express.Express= express();

// Middlewares globales
app.use(cors());
app.use(express.json());

// Ruta básica para verificar que el servidor responde
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', message: 'API de gestión de ventas y stock activa' });
});

// Rutas de autenticación (/register, /login, /me)
app.use('/api/auth', authRoutes);

// Ruta de prueba protegida por rol ADMIN
app.get('/api/admin-only', requireAuth, requireRole(UserRole.ADMIN), (req, res) => {
  res.json({
    message: `Bienvenido administrador ${req.user?.name}`,
    role: req.user?.role,
  });
});

export default app;
