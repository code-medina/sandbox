import dotenv from 'dotenv';
dotenv.config({ path: ['.env.local', '.env'] });

import express, { type Request, type Response, type NextFunction } from 'express';
import { createAuthClient } from '@neondatabase/auth';

const app = express();
app.use(express.json());

const authUrl = process.env.NEON_AUTH_URL || process.env.NEON_AUTH_BASE_URL;
if (!authUrl) {
  throw new Error('Falta NEON_AUTH_URL en .env o .env.local');
}

// 1. Solo pasamos la URL al crear el cliente
const auth = createAuthClient(authUrl);

// Encabezado Origin reutilizable para llamadas desde el backend
const serverHeaders = {
  Origin: 'http://localhost:3000',
};

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

// 2. REGISTRO
app.post('/register', async (req: Request, res: Response) => {
  const { email, password, name } = req.body;

  const { data, error } = await auth.signUp.email({
    email,
    password,
    name,
    fetchOptions: {
      headers: serverHeaders,
    },
  });

  if (error || !data) {
    return res.status(400).json({ error: error?.message || 'Error al registrar' });
  }

  console.log("data que responde signUp emai neon auth", data);
  return res.status(201).json({
    mensaje: 'Usuario creado en neon_auth.user',
    user: data.user,
    token: data.token,
  });
});

// 3. LOGIN
app.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const { data, error } = await auth.signIn.email({
    email,
    password,
    fetchOptions: {
      headers: serverHeaders,
    },
  });

  if (error || !data) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  return res.json({
    user: data.user,
    token: data.token,
  });
});

// 4. MIDDLEWARE SIMPLE
async function verificarSesion(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Falta token en Authorization' });
  }

  const { data, error } = await auth.getSession({
    fetchOptions: {
      headers: {
        ...serverHeaders,
        Authorization: `Bearer ${token}`,
      },
    },
  });

  if (error || !data?.session || !data?.user) {
    return res.status(401).json({ error: 'Sesión inválida o expirada' });
  }

  req.userId = data.user.id;
  next();
}

// 5. RUTA PROTEGIDA
app.get('/perfil', verificarSesion, (req: Request, res: Response) => {
  res.json({
    mensaje: '¡Sesión validada por Neon!',
    userId: req.userId,
  });
});

app.listen(3000, () => console.log('Sandbox corriendo en http://localhost:3000'));

