import { Router } from 'express';
import { z } from 'zod';
import { authenticate, type AuthRequest } from '../middleware/authenticate';
import { AppError } from '../middleware/errorHandler';

export const paymentsRouter = Router();

const initPaymentSchema = z.object({
  serviceId:    z.string().uuid(),
  pricingModel: z.enum(['per_use', 'subscription', 'prepaid']),
  quantity:     z.number().int().positive().optional().default(1),
  asset:        z.string().default('XLM'),
});

/**
 * POST /api/v1/payments/initiate
 * Returns a Stellar transaction XDR for the client wallet to sign.
 */
paymentsRouter.post('/initiate', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const data = initPaymentSchema.parse(req.body);
    // TODO:
    // 1. Look up service pricing
    // 2. Build Stellar payment transaction via stellar-sdk
    // 3. Return unsigned XDR for wallet to sign
    res.json({
      transactionXdr: 'UNSIGNED_XDR_PLACEHOLDER',
      networkPassphrase: process.env.STELLAR_NETWORK_PASSPHRASE,
      amount: '0',
      asset:  data.asset,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/payments/confirm
 * Client submits signed XDR; server submits to Stellar and creates access token.
 */
paymentsRouter.post('/confirm', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { signedXdr, serviceId } = req.body;
    if (!signedXdr || !serviceId) {
      throw new AppError(400, 'signedXdr and serviceId are required');
    }
    // TODO:
    // 1. Submit signed XDR to Horizon
    // 2. Verify transaction was successful
    // 3. Issue service access token / credits
    res.json({
      success:     true,
      txHash:      'TX_HASH_PLACEHOLDER',
      accessToken: 'ACCESS_TOKEN_PLACEHOLDER',
      expiresAt:   new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/payments/history - User's payment history */
paymentsRouter.get('/history', authenticate, async (req: AuthRequest, res, next) => {
  try {
    // TODO: query DB for user transactions
    res.json({ data: [], meta: { total: 0 } });
  } catch (err) {
    next(err);
  }
});

/** GET /api/v1/payments/balance - Prepaid credit balance */
paymentsRouter.get('/balance', authenticate, async (req: AuthRequest, res, next) => {
  try {
    // TODO: query user's prepaid credits by service
    res.json({ data: [] });
  } catch (err) {
    next(err);
  }
});
