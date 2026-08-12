import { StellarAIClient } from './client';
import type { ExecutionResult } from './types';

export interface ExecuteParams {
  serviceId:   string;
  accessToken: string;
  input:       Record<string, unknown>;
  async?:      boolean;
}

/**
 * ExecutionService — trigger AI services after payment and poll results.
 *
 * @example
 * ```ts
 * const exec = new ExecutionService(client);
 * const result = await exec.run({
 *   serviceId:   'svc-123',
 *   accessToken: 'ACCESS_TOKEN',
 *   input:       { prompt: 'Summarize this document...' },
 * });
 * ```
 */
export class ExecutionService extends StellarAIClient {
  async run(params: ExecuteParams): Promise<ExecutionResult> {
    const { data } = await this.http.post<ExecutionResult>('/execute', params);
    return data;
  }

  async pollJob(jobId: string): Promise<ExecutionResult> {
    const { data } = await this.http.get<ExecutionResult>(`/execute/jobs/${jobId}`);
    return data;
  }

  /**
   * Run an async job and poll until completion.
   */
  async runAndWait(
    params: ExecuteParams,
    opts?: { intervalMs?: number; timeoutMs?: number }
  ): Promise<ExecutionResult> {
    const result = await this.run({ ...params, async: true });
    if (result.status === 'completed') return result;

    const intervalMs  = opts?.intervalMs  ?? 2_000;
    const timeoutMs   = opts?.timeoutMs   ?? 120_000;
    const deadline    = Date.now() + timeoutMs;

    while (Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, intervalMs));
      const poll = await this.pollJob(result.jobId);
      if (poll.status === 'completed' || poll.status === 'failed') {
        return poll;
      }
    }

    throw new Error(`Job ${result.jobId} timed out after ${timeoutMs}ms`);
  }
}
