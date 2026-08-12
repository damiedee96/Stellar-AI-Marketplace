import { StellarAIClient } from './client';
import type { PaymentResult, ConfirmPaymentResult, PricingModel } from './types';

export interface InitiatePaymentParams {
  serviceId:    string;
  pricingModel: PricingModel;
  quantity?:    number;
  asset?:       string;
}

/**
 * PaymentService — handles Stellar-based payments for AI services.
 *
 * @example
 * ```ts
 * const payment = new PaymentService(client);
 * const { transactionXdr } = await payment.initiate({
 *   serviceId: 'svc-123',
 *   pricingModel: 'per_use',
 * });
 * // Sign transactionXdr with Freighter or Albedo wallet
 * const result = await payment.confirm({ signedXdr, serviceId: 'svc-123' });
 * ```
 */
export class PaymentService extends StellarAIClient {
  async initiate(params: InitiatePaymentParams): Promise<PaymentResult> {
    const { data } = await this.http.post<PaymentResult>('/payments/initiate', params);
    return data;
  }

  async confirm(params: { signedXdr: string; serviceId: string }): Promise<ConfirmPaymentResult> {
    const { data } = await this.http.post<ConfirmPaymentResult>('/payments/confirm', params);
    return data;
  }

  async getHistory(params?: { page?: number; limit?: number }) {
    const { data } = await this.http.get('/payments/history', { params });
    return data;
  }

  async getBalance() {
    const { data } = await this.http.get('/payments/balance');
    return data;
  }
}
