// Server-side types (mirrors shared types)

export type Currency = 'INR' | 'USD' | 'EUR';

export type PrimaryPurpose =
  | 'Gaming'
  | 'Streaming'
  | 'Programming'
  | 'Video Editing'
  | 'AI / Machine Learning'
  | 'General Use';

export type GamingResolution = '1080p' | '1440p' | '4K';

export type TargetFPS = 60 | 120 | 144 | 240;

export type BrandPreference =
  | 'No Preference'
  | 'AMD'
  | 'Intel'
  | 'NVIDIA'
  | 'AMD GPU';

export type RGBPreference = 'Minimal' | 'Moderate' | 'Maximum RGB';

export interface BuildFormData {
  budget: number;
  currency: Currency;
  primaryPurpose: PrimaryPurpose;
  gamingResolution: GamingResolution;
  targetFPS: TargetFPS;
  brandPreference: BrandPreference;
  wifiRequired: boolean;
  rgbPreference: RGBPreference;
  futureUpgradeFriendly: boolean;
  compactBuild: boolean;
}

export interface PCComponent {
  name: string;
  description: string;
  price: number;
  priceFormatted: string;
}

export interface PCBuild {
  CPU: PCComponent;
  GPU: PCComponent;
  Motherboard: PCComponent;
  RAM: PCComponent;
  Storage: PCComponent;
  PSU: PCComponent;
  Cabinet: PCComponent;
  'CPU Cooler': PCComponent;
  estimatedTotalCost: number;
  estimatedTotalCostFormatted: string;
  currency: Currency;
  gamingPerformance: Record<string, string>;
  productivity: Record<string, string>;
  upgradeSuggestions: string[];
  reasoning: string;
  warnings: string[];
  estimatedPowerConsumption?: number;
  estimatedYearlyElectricityCost?: string;
  noiseLevel?: string;
  thermalRating?: string;
  upgradeScore?: number;
  buildRarity?: string;
  performanceToPriceRatio?: number;
  aiTips?: string[];
  performanceScores?: {
    gaming: number;
    programming: number;
    editing: number;
    futureProof: number;
    overallValue: number;
  };
}
