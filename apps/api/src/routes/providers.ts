import { Router } from 'express';
import { authenticate, type AuthRequest } from '../middleware/authenticate';

export const providersRouter = Router();

/** GET /api/v1/providers - List providers */
providersRouter.get('/', async (_req, res, next) => {
  try {
    res.json({ data: [], meta: { total: 0 } });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/providers/:id - Provider profile */
providersRouter.get('/:id', async (req, res, next) => {
  try {
    res.json({ data: null });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/providers/:id/services - Provider's services */
providersRouter.get('/:id/services', async (req, res, next) => {
  try {
    res.json({ data: [] });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/providers/me/dashboard - Provider analytics */
providersRouter.get('/me/dashboard', authenticate, async (req: AuthRequest, res, next) => {
  try {
    res.json({
      revenue:    { total: 0, thisMonth: 0 },
      requests:   { total: 0, thisMonth: 0 },
      services:   { active: 0, total: 0 },
      rating:     { average: 0, count: 0 },
    });
  } catch (err) {
    next(err);
  }
});
