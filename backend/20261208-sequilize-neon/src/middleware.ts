
// src/middlewares/auth.middleware.ts
import type { Request, Response, NextFunction } from 'express';
import { QueryTypes } from 'sequelize';
import {conectionDB } from './db/database.js';
import { User, UserRole } from './models/user.js';

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    console.log("---------------------");
console.log("---------------------");
console.log("---------------------");
console.log("authHeader middleware",authHeader)

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Token de autenticación requerido' });
    }

    const token = authHeader.split(' ')[1];

    // Busca el token crudo en neon_auth.session
    const [session] = await conectionDB.query<{ userId: string }>(
      `SELECT "userId" FROM neon_auth.session 
       WHERE token = :token AND "expiresAt" > NOW() 
       LIMIT 1`,
      {
        replacements: { token },
        type: QueryTypes.SELECT,
      }
    );

    if (!session) {
      return res.status(401).json({ message: 'Sesión inválida o expirada' });
    }

    const user = await User.findByPk(session.userId);

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado en el sistema' });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'Tu cuenta está desactivada' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Error en requireAuth:', error);
    return res.status(401).json({ message: 'Error al validar la sesión' });
  }
}

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Usuario no autenticado' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'No tienes permisos suficientes' });
    }

    next();
  };
}
