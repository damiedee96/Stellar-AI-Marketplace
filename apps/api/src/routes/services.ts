import { Router } from 'express';
import { z } from 'zod';
import { authenticate } from '../middleware/authenticate';

export const servicesRouter = Router();

const createServiceSchema = z.object({
  name:        z.string().min(3).max(100),
  description: z.string().min(10).max(2000),
  category:    z.string(),
  endpoint:    z.string().url(),
  pricing: z.object({
    model:    z.enum(['per_use', 'subscription', 'prepaid']),
    amount:   z.number().positive(),
    currency: z.string().default('XLM'),
    unit:     z.string().optional(),
  }),
  inputSchema:  z.record(z.unknown()).optional(),
  outputSchema: z.record(z.unknown()).optional(),
  tags:         z.array(z.string()).optional(),
});

/** GET /api/v1/services - Search & list services */
servicesRouter.get('/', async (req, res, next) => {
  try {
    const { q, category, payment, sort = 'relevance', page = '1', limit = '20' } = req.query;
    // TODO: implement Prisma query with filters
    res.json({
      data: [],
      meta: {
        total: 0,
        page: Number(page),
        limit: Number(limit),
        totalPages: 0,
      },
    });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/services/:id - Get service by ID */
servicesRouter.get('/:id', async (req, res, next) => {
  try {
    // TODO: fetch from Prisma
    res.json({ data: null });
  } catch (err) {
    next(err);
  }
});

/** POST /api/v1/services - Create new service (providers only) */
servicesRouter.post('/', authenticate, async (req, res, next) => {
  try {
    const data = createServiceSchema.parse(req.body);
    // TODO: persist to DB, register on Soroban contract
    res.status(201).json({ data });
  } catch (err) {
    next(err);
  }
});

/** PATCH /api/v1/services/:id - Update service */
servicesRouter.patch('/:id', authenticate, async (req, res, next) => {
  try {
    // TODO: verify ownership, update in DB
    res.json({ data: req.body });
  } catch (err) {
    next(err);
  }
});

/** DELETE /api/v1/services/:id - Remove service */
servicesRouter.delete('/:id', authenticate, async (req, res, next) => {
  try {
    // TODO: soft-delete in DB, deregister from Soroban contract
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/services/:id/schema - Machine-readable service schema for AI agents */
servicesRouter.get('/:id/schema', async (req, res, next) => {
  try {
    // Returns OpenAPI-compatible schema for AI-to-AI discovery
    res.json({
      serviceId: req.params.id,
      version:   '1.0',
      input:     {},
      output:    {},
      pricing:   {},
    });
  } catch (err) {
    next(err);
  }
});
