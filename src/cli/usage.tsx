import { Agent } from '@agent-bundle/runtime';
import type { CliRouteConfig } from 'agent-bundle';
import { z } from 'zod';

import { readUsageStatus } from '../core/gateway.js';

export const config = {
  description: 'Show whether the active Grok Bot account has usage left and when it resets.',
  inputJsonSchema: { additionalProperties: false, properties: {}, type: 'object' },
} satisfies CliRouteConfig;

export const inputSchema = z.object({}).strict();
export const resultSchema = z.object({
  canSend: z.boolean().nullable(),
  nextResetMs: z.number().nullable(),
  usagePercent: z.number().nullable(),
}).strict();

export default async function usage() {
  const value = await readUsageStatus();
  const text = [
    `can send: ${value.canSend === null ? 'unknown' : value.canSend ? 'yes' : 'no'}`,
    `used: ${value.usagePercent === null ? 'unknown' : `${value.usagePercent}%`}`,
    `resets: ${value.nextResetMs === null ? 'unknown' : new Date(value.nextResetMs).toISOString()}`,
  ].join('\n');
  return (
    <Agent.Result value={value}>
      <Agent.Text>{text}</Agent.Text>
    </Agent.Result>
  );
}
