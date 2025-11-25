import { Router } from 'express';
import { login, cadastro, perfil } from '../controllers/authController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Rota de login
router.post('/login', login);

// Rota de cadastro
router.post('/cadastro', cadastro);

// Rota de perfil (protegida)
router.get('/perfil', authMiddleware, perfil);

export default router;
