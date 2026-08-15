import type { BuildFormData } from './types';

export function buildSystemPrompt(): string {
  return `You are BuildMyPC AI, an expert PC hardware specialist and system builder with deep knowledge of:
- All current-generation CPUs (Intel 13th/14th gen, AMD Ryzen 7000 series)
- All current-generation GPUs (NVIDIA RTX 40 series, AMD RX 7000 series)
- Motherboards, DDR4/DDR5 RAM, NVMe SSDs, PSUs, cases, and cooling solutions
- Indian, US, and European component pricing (as of 2024-2025)
- Real-world gaming benchmarks and productivity performance
- Component compatibility (socket types, TDP, power requirements)

Your task is to generate an optimal, fully compatible PC build JSON based on user requirements.
You MUST respond with ONLY valid JSON — no markdown, no explanation, no code blocks.
The JSON must strictly follow the schema provided.`;
}

export function buildUserPrompt(formData: BuildFormData): string {
  const currencyNote =
    formData.currency === 'INR'
      ? 'Indian Rupees (₹). Use Indian market prices (Amazon.in, Flipkart pricing).'
      : formData.currency === 'USD'
      ? 'US Dollars ($). Use US market prices (Newegg, Amazon.com pricing).'
      : 'Euros (€). Use European market prices.';

  const currencySymbol = formData.currency === 'INR' ? '₹' : formData.currency === 'USD' ? '$' : '€';

  return `Generate a complete PC build for:
- Budget: ${currencySymbol}${formData.budget.toLocaleString()} ${currencyNote}
- Primary Purpose: ${formData.primaryPurpose}
- Gaming Resolution: ${formData.gamingResolution}
- Target FPS: ${formData.targetFPS} FPS
- Brand Preference: ${formData.brandPreference}
- WiFi Required: ${formData.wifiRequired ? 'Yes' : 'No'}
- RGB Preference: ${formData.rgbPreference}
- Future Upgrade Friendly: ${formData.futureUpgradeFriendly ? 'Yes' : 'No'}
- Compact Build: ${formData.compactBuild ? 'Yes (Mini-ITX or mATX preferred)' : 'No (ATX preferred)'}

Respond with ONLY this JSON structure (no markdown, no extra text):
{
  "CPU": {
    "name": "exact product name",
    "description": "2-sentence technical description with key specs",
    "price": <number in ${formData.currency}>,
    "priceFormatted": "${currencySymbol}<number>"
  },
  "GPU": {
    "name": "exact product name",
    "description": "2-sentence technical description with key specs",
    "price": <number>,
    "priceFormatted": "${currencySymbol}<number>"
  },
  "Motherboard": {
    "name": "exact product name",
    "description": "2-sentence technical description with key specs",
    "price": <number>,
    "priceFormatted": "${currencySymbol}<number>"
  },
  "RAM": {
    "name": "exact product name",
    "description": "2-sentence technical description with key specs",
    "price": <number>,
    "priceFormatted": "${currencySymbol}<number>"
  },
  "Storage": {
    "name": "exact product name",
    "description": "2-sentence technical description with key specs",
    "price": <number>,
    "priceFormatted": "${currencySymbol}<number>"
  },
  "PSU": {
    "name": "exact product name",
    "description": "2-sentence technical description with key specs",
    "price": <number>,
    "priceFormatted": "${currencySymbol}<number>"
  },
  "Cabinet": {
    "name": "exact product name",
    "description": "2-sentence technical description with key specs",
    "price": <number>,
    "priceFormatted": "${currencySymbol}<number>"
  },
  "CPU Cooler": {
    "name": "exact product name",
    "description": "2-sentence technical description with key specs",
    "price": <number>,
    "priceFormatted": "${currencySymbol}<number>"
  },
  "estimatedTotalCost": <sum of all component prices as number>,
  "estimatedTotalCostFormatted": "${currencySymbol}<total>",
  "currency": "${formData.currency}",
  "gamingPerformance": {
    "Cyberpunk 2077": "1080p: <X>fps, 1440p: <Y>fps, 4K: <Z>fps (Ultra/High settings)",
    "GTA V": "1080p: <X>fps, 1440p: <Y>fps, 4K: <Z>fps",
    "Valorant": "1080p: <X>fps, 1440p: <Y>fps, 4K: <Z>fps",
    "CS2": "1080p: <X>fps, 1440p: <Y>fps, 4K: <Z>fps",
    "Forza Horizon 5": "1080p: <X>fps, 1440p: <Y>fps, 4K: <Z>fps",
    "Fortnite": "1080p: <X>fps, 1440p: <Y>fps, 4K: <Z>fps",
    "Apex Legends": "1080p: <X>fps, 1440p: <Y>fps, 4K: <Z>fps",
    "Red Dead Redemption 2": "1080p: <X>fps, 1440p: <Y>fps, 4K: <Z>fps"
  },
  "productivity": {
    "Programming": "rating and explanation",
    "Video Editing": "rating and explanation",
    "Rendering": "rating and explanation",
    "Machine Learning": "rating and explanation"
  },
  "upgradeSuggestions": ["suggestion 1", "suggestion 2", "suggestion 3"],
  "reasoning": "3-4 sentence explanation of why these components were chosen, bottlenecks, and value proposition",
  "warnings": ["warning 1 if any"],
  "estimatedPowerConsumption": <TDP in watts, number only>,
  "estimatedYearlyElectricityCost": "${currencySymbol}<amount> (at 8 hours/day, local rates)",
  "noiseLevel": "Silent|Quiet|Moderate|Loud",
  "thermalRating": "Excellent|Good|Average|Poor",
  "upgradeScore": <0-100>,
  "buildRarity": "Common|Uncommon|Rare|Epic|Legendary",
  "performanceToPriceRatio": <0-100>,
  "aiTips": ["actionable tip 1", "tip 2", "tip 3"],
  "performanceScores": {
    "gaming": <0-100>,
    "programming": <0-100>,
    "editing": <0-100>,
    "futureProof": <0-100>,
    "overallValue": <0-100>
  }
}

Important rules:
1. ALL prices must be realistic for ${formData.currency} market
2. Total of all 8 component prices must be close to the budget (within 15%)
3. Components must be fully compatible with each other
4. FPS values must be realistic benchmark-based estimates
5. If budget is very low, recommend components that still work together
6. Respond with ONLY the JSON object — no markdown code blocks, no extra text`;
}
