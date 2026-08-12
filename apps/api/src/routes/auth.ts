import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { AppError } from '../middleware/errorHandler';
import { authenticate, type AuthRequest } from '../middleware/authenticate';

export const authRouter = Router();

const registerSchema = z.object({
  email:    z.string().email(),
  password: z.string().min(8),
  name:     z.string().min(2),
  role:     z.enum(['buyer', 'provider']).default('buyer'),
});

const loginSchema = z.object({
  email:    z.string().email(),
  password: z.string().min(1),
});

/** POST /api/v1/auth/register */
authRouter.post('/register', async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);
    // TODO: check existing user via Prisma
    const hashedPassword = await bcrypt.hash(data.password, 12);
    // TODO: create user in DB
    const token = jwt.sign(
      { id: 'placeholder-id', email: data.email, role: data.role },
      process.env.JWT_SECRET || 'dev-secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
    res.status(201).json({ token, user: { email: data.email, name: data.name, role: data.role } });
  } catch (err) {
    next(err);
  }
});

/** POST /api/v1/auth/login */
authRouter.post('/login', async (req, res, next) => {
  try {
    const { email, password } = loginSchema.parse(req.body);
    // TODO: lookup user via Prisma and verify password
    const token = jwt.sign(
      { id: 'placeholder-id', email, role: 'provider' },
      process.env.JWT_SECRET || 'dev-secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
    res.json({ token });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/auth/me */
authRouter.get('/me', authenticate, (req: AuthRequest, res) => {
  res.json({ user: req.user });
});

/** POST /api/v1/auth/wallet - Stellar wallet auth */
authRouter.post('/wallet', async (req, res, next) => {
  try {
    const { publicKey, signedChallenge } = req.body;
    if (!publicKey || !signedChallenge) {
      throw new AppError(400, 'publicKey and signedChallenge are required', 'INVALID_REQUEST');
    }
    // TODO: verify Stellar transaction envelope signature
    const token = jwt.sign(
      { id: publicKey, walletAddress: publicKey, role: 'buyer' },
      process.env.JWT_SECRET || 'dev-secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
    res.json({ token });
  } catch (err) {
    next(err);
  }
});
