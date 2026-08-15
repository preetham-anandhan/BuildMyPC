import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { generatePCBuild } from '../openai';

const router = Router();

// Validation schema
const BuildFormSchema = z.object({
  formData: z.object({
    budget: z.number().min(100).max(10000000),
    currency: z.enum(['INR', 'USD', 'EUR']),
    primaryPurpose: z.enum([
      'Gaming',
      'Streaming',
      'Programming',
      'Video Editing',
      'AI / Machine Learning',
      'General Use',
    ]),
    gamingResolution: z.enum(['1080p', '1440p', '4K']),
    targetFPS: z.union([z.literal(60), z.literal(120), z.literal(144), z.literal(240)]),
    brandPreference: z.enum([
      'No Preference',
      'AMD',
      'Intel',
      'NVIDIA',
      'AMD GPU',
    ]),
    wifiRequired: z.boolean(),
    rgbPreference: z.enum(['Minimal', 'Moderate', 'Maximum RGB']),
    futureUpgradeFriendly: z.boolean(),
    compactBuild: z.boolean(),
  }),
});

router.post('/generate-build', async (req: Request, res: Response) => {
  // Validate input
  const result = BuildFormSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      error: 'Invalid request: ' + result.error.issues.map((i) => i.message).join(', '),
    });
  }

  const { formData } = result.data;

  // Budget sanity check
  const minBudgets: Record<string, number> = { INR: 20000, USD: 300, EUR: 280 };
  if (formData.budget < minBudgets[formData.currency]) {
    return res.status(400).json({
      success: false,
      error: `Minimum budget is ${formData.currency} ${minBudgets[formData.currency].toLocaleString()}`,
    });
  }

  try {
    const build = await generatePCBuild(formData);
    return res.json({ success: true, build });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';

    // Surface API key errors clearly
    if (message.includes('OPENAI_API_KEY')) {
      return res.status(500).json({
        success: false,
        error: 'OpenAI API key not configured. Please set OPENAI_API_KEY in server environment.',
      });
    }

    // OpenAI API errors
    if (message.includes('429') || message.toLowerCase().includes('rate limit') || message.toLowerCase().includes('quota')) {
      return res.status(429).json({
        success: false,
        error: 'OpenAI quota exceeded. Your API key has run out of credits. Please add billing at platform.openai.com → Settings → Billing.',
      });
    }

    // Invalid API key
    if (message.includes('401') || message.toLowerCase().includes('invalid') || message.toLowerCase().includes('incorrect api key')) {
      return res.status(401).json({
        success: false,
        error: 'Invalid OpenAI API key. Please check your OPENAI_API_KEY in server/.env',
      });
    }

    console.error('[generate-build] Error:', message);
    return res.status(500).json({
      success: false,
      error: `Failed to generate build: ${message}`,
    });
  }
});

export default router;
