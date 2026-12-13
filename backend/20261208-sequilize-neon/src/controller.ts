import type { Request, Response } from 'express';
import { User, UserRole } from './models/user.js';

const NEON_AUTH_URL = process.env.NEON_AUTH_URL!;

export async function register(req: Request, res: Response) {
  try {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ message: 'Email, contraseña y nombre son obligatorios' });
    }

    // 1. Crear el usuario en Neon Auth (esquema neon_auth)
    const neonResponse = await fetch(`${NEON_AUTH_URL}/sign-up/email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Origin': process.env.FRONTEND_URL || 'http://localhost:3000',
      },
      body: JSON.stringify({ email, password, name }),
    });

    const data = await neonResponse.json();

    console.log("data que responde fetch register", data);

    if (!neonResponse.ok) {
      return res.status(neonResponse.status).json({
        message: data.message || 'Error al registrar usuario en Neon Auth',
      });
    }

    // Extraer el UUID generado por Neon Auth y el JWT
    const neonUserId = data.user?.id;
    const token = neonResponse.headers.get('set-auth-jwt') || data.token;

    // 2. Asignar rol de negocio (el primer usuario del sistema es ADMIN por defecto)
    const totalUsers = await User.count();
    const assignedRole =
      totalUsers === 0
        ? UserRole.ADMIN
        : Object.values(UserRole).includes(role)
          ? role
          : UserRole.SELLER;

    // 3. Crear el usuario en tu tabla de negocio (esquema public)
    const localUser = await User.create({
      id: neonUserId,
      email,
      name,
      role: assignedRole,
      isActive: true,
    });

    return res.status(201).json({
      message: 'Usuario registrado correctamente',
      token,
      user: localUser,
    });
  } catch (error) {
    console.error('Error en register:', error);
    return res.status(500).json({ message: 'Error interno al registrar usuario' });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email y contraseña son obligatorios' });
    }

    // 1. Autenticar credenciales contra Neon Auth
    const neonResponse = await fetch(`${NEON_AUTH_URL}/sign-in/email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Origin': process.env.FRONTEND_URL || 'http://localhost:3000',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await neonResponse.json();
    console.log("---------------------");
    console.log("---------------------");
    console.log("---------------------");

    console.log("data que responde fetch login", data);
    console.log("---------------------");
    console.log("---------------------");
    console.log("---------------------");

    if (!neonResponse.ok) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const neonUserId = data.user?.id;
    const token = neonResponse.headers.get('set-auth-jwt') || data.token;

    // 2. Buscar datos de negocio en Sequelize (rol y estado activo)
    const localUser = await User.findByPk(neonUserId);

    if (!localUser) {
      return res.status(404).json({ message: 'Perfil de negocio no encontrado' });
    }

    if (!localUser.isActive) {
      return res.status(403).json({ message: 'Usuario desactivado. Contacta al administrador.' });
    }

    return res.status(200).json({
      message: 'Inicio de sesión exitoso',
      token,
      user: localUser,
    });
  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({ message: 'Error interno al iniciar sesión' });
  }
}
