import OpenAI, { APIError } from 'openai';
import { buildSystemPrompt, buildUserPrompt } from './prompt';
import type { BuildFormData, PCBuild } from './types';

let openaiClient: OpenAI | null = null;

function getClient(): OpenAI {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY environment variable is not set');
    }
    openaiClient = new OpenAI({
      apiKey,
      baseURL: process.env.OPENAI_BASE_URL || undefined,
    });
  }
  return openaiClient;
}

export async function generatePCBuild(formData: BuildFormData): Promise<PCBuild> {
  const client = getClient();
  const model = process.env.OPENAI_MODEL || 'gpt-4o';

  let completion;
  try {
    completion = await client.chat.completions.create({
      model,
      messages: [
        { role: 'system', content: buildSystemPrompt() },
        { role: 'user', content: buildUserPrompt(formData) },
      ],
      temperature: 0.3,
      max_tokens: 3000,
      response_format: { type: 'json_object' },
    });
  } catch (err) {
    if (err instanceof APIError) {
      const status = err.status;
      const body = (err as APIError & { error?: { message?: string } }).error;
      const detail = body?.message || err.message;
      // Re-throw with status code in message so route handler can catch it
      throw new Error(`${status}: ${detail}`);
    }
    throw err;
  }

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error('Empty response from AI');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error('AI returned invalid JSON');
  }

  return validateAndNormalizeBuild(parsed, formData);
}

function validateAndNormalizeBuild(data: unknown, formData: BuildFormData): PCBuild {
  if (typeof data !== 'object' || data === null) {
    throw new Error('AI response is not an object');
  }

  const d = data as Record<string, unknown>;

  const requiredComponents = ['CPU', 'GPU', 'Motherboard', 'RAM', 'Storage', 'PSU', 'Cabinet', 'CPU Cooler'];

  for (const comp of requiredComponents) {
    if (!d[comp] || typeof d[comp] !== 'object') {
      throw new Error(`Missing or invalid component: ${comp}`);
    }
    const c = d[comp] as Record<string, unknown>;
    if (!c.name || !c.description || typeof c.price !== 'number') {
      throw new Error(`Component ${comp} is missing required fields`);
    }
    // Ensure priceFormatted exists
    if (!c.priceFormatted) {
      const symbol = formData.currency === 'INR' ? '₹' : formData.currency === 'USD' ? '$' : '€';
      c.priceFormatted = `${symbol}${c.price.toLocaleString()}`;
    }
  }

  // Ensure estimatedTotalCost
  if (typeof d.estimatedTotalCost !== 'number') {
    const components = requiredComponents.map((k) => (d[k] as Record<string, unknown>).price as number);
    d.estimatedTotalCost = components.reduce((sum, p) => sum + p, 0);
  }

  // Ensure currency
  if (!d.currency) {
    d.currency = formData.currency;
  }

  // Ensure estimatedTotalCostFormatted
  if (!d.estimatedTotalCostFormatted) {
    const symbol = formData.currency === 'INR' ? '₹' : formData.currency === 'USD' ? '$' : '€';
    d.estimatedTotalCostFormatted = `${symbol}${(d.estimatedTotalCost as number).toLocaleString()}`;
  }

  // Ensure arrays
  if (!Array.isArray(d.upgradeSuggestions)) d.upgradeSuggestions = [];
  if (!Array.isArray(d.warnings)) d.warnings = [];
  if (!Array.isArray(d.aiTips)) d.aiTips = [];

  // Ensure objects
  if (typeof d.gamingPerformance !== 'object' || d.gamingPerformance === null) {
    d.gamingPerformance = {};
  }
  if (typeof d.productivity !== 'object' || d.productivity === null) {
    d.productivity = {};
  }

  // Ensure reasoning
  if (!d.reasoning) d.reasoning = 'Build optimized for your requirements and budget.';

  // Ensure performance scores are valid 0-100
  if (d.performanceScores && typeof d.performanceScores === 'object') {
    const ps = d.performanceScores as Record<string, unknown>;
    const keys = ['gaming', 'programming', 'editing', 'futureProof', 'overallValue'];
    for (const k of keys) {
      if (typeof ps[k] !== 'number' || ps[k] < 0 || ps[k] > 100) {
        ps[k] = 65;
      }
    }
  }

  return d as unknown as PCBuild;
}
