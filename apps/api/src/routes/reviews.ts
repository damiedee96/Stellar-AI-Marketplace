import { Router } from 'express';
import { z } from 'zod';
import { authenticate, type AuthRequest } from '../middleware/authenticate';

export const reviewsRouter = Router();

const reviewSchema = z.object({
  rating:  z.number().int().min(1).max(5),
  comment: z.string().min(10).max(1000).optional(),
});

/** GET /api/v1/reviews/service/:serviceId */
reviewsRouter.get('/service/:serviceId', async (req, res, next) => {
  try {
    res.json({ data: [], meta: { average: 0, total: 0 } });
  } catch (err) {
    next(err);
  }
});

/** POST /api/v1/reviews/service/:serviceId */
reviewsRouter.post('/service/:serviceId', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const data = reviewSchema.parse(req.body);
    // TODO: verify user has executed the service, save review
    res.status(201).json({ data });
  } catch (err) {
    next(err);
  }
});
