import { Router } from 'express';
import { register, login } from './controller.js';
import { requireAuth } from './middleware.js';

const router :Router= Router();

router.post('/register', register);
router.post('/login', login);

// Endpoint útil para que el frontend recupere el perfil actual con el token
router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

export default router;
