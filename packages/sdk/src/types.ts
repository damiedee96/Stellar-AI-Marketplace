export type PricingModel = 'per_use' | 'subscription' | 'prepaid';

export interface ServicePricing {
  model:    PricingModel;
  amount:   string;     // decimal string
  currency: string;     // default 'XLM'
  unit?:    string;
}

export interface AIService {
  id:           string;
  name:         string;
  slug:         string;
  description:  string;
  category:     string;
  tags:         string[];
  endpoint:     string;
  status:       'DRAFT' | 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  isVerified:   boolean;
  pricing:      ServicePricing;
  inputSchema?: Record<string, unknown>;
  outputSchema?:Record<string, unknown>;
  provider: {
    id:           string;
    name:         string;
    walletAddress?: string;
    isVerified:   boolean;
  };
  rating?:      number;
  reviewCount?: number;
  createdAt:    string;
}

export interface PaymentResult {
  transactionXdr:    string;
  networkPassphrase: string;
  amount:            string;
  asset:             string;
}

export interface ConfirmPaymentResult {
  success:     boolean;
  txHash:      string;
  accessToken: string;
  expiresAt:   string;
}

export interface ExecutionResult {
  jobId:   string;
  status:  'queued' | 'processing' | 'completed' | 'failed';
  output?: Record<string, unknown>;
  usage?: {
    tokens:    number;
    latencyMs: number;
  };
  pollUrl?: string;
}

export interface StellarAIClientConfig {
  apiUrl:       string;
  authToken?:   string;
  stellarNetwork?: 'testnet' | 'mainnet';
}
