import { StellarAIClient } from './client';
import type { AIService } from './types';

export interface SearchServicesParams {
  q?:        string;
  category?: string;
  payment?:  string;
  sort?:     'relevance' | 'rating' | 'newest' | 'price_asc' | 'price_desc';
  page?:     number;
  limit?:    number;
}

export interface ServiceListResponse {
  data: AIService[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

/**
 * ServiceRegistry — discover and manage AI services on the marketplace.
 *
 * @example
 * ```ts
 * const client = new StellarAIClient({ apiUrl: 'https://api.stellerai.market' });
 * const registry = new ServiceRegistry(client);
 * const { data } = await registry.search({ category: 'Language & Chat' });
 * ```
 */
export class ServiceRegistry extends StellarAIClient {
  async search(params: SearchServicesParams = {}): Promise<ServiceListResponse> {
    const { data } = await this.http.get<ServiceListResponse>('/services', { params });
    return data;
  }

  async getById(id: string): Promise<AIService> {
    const { data } = await this.http.get<{ data: AIService }>(`/services/${id}`);
    return data.data;
  }

  /**
   * Returns machine-readable service schema for AI-to-AI discovery.
   */
  async getSchema(id: string): Promise<Record<string, unknown>> {
    const { data } = await this.http.get<Record<string, unknown>>(`/services/${id}/schema`);
    return data;
  }

  async create(service: Partial<AIService>): Promise<AIService> {
    const { data } = await this.http.post<{ data: AIService }>('/services', service);
    return data.data;
  }
}
