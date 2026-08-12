import axios, { type AxiosInstance } from 'axios';
import type { StellarAIClientConfig } from './types';

export class StellarAIClient {
  protected http: AxiosInstance;
  public readonly config: StellarAIClientConfig;

  constructor(config: StellarAIClientConfig) {
    this.config = config;
    this.http = axios.create({
      baseURL: `${config.apiUrl}/api/v1`,
      headers: {
        'Content-Type': 'application/json',
        ...(config.authToken
          ? { Authorization: `Bearer ${config.authToken}` }
          : {}),
      },
    });

    // Attach auth token to every request if updated
    this.http.interceptors.request.use((req) => {
      if (this.config.authToken) {
        req.headers.Authorization = `Bearer ${this.config.authToken}`;
      }
      return req;
    });
  }

  setAuthToken(token: string): void {
    (this.config as { authToken: string }).authToken = token;
  }
}
