// Re-export all shared types and add client-specific types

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

export interface GamingPerformance {
  'Cyberpunk 2077': string;
  'GTA V': string;
  Valorant: string;
  CS2: string;
  'Forza Horizon 5': string;
  Fortnite?: string;
  'Apex Legends'?: string;
  'Red Dead Redemption 2'?: string;
}

export interface ProductivityPerformance {
  Programming: string;
  'Video Editing': string;
  Rendering: string;
  'Machine Learning': string;
}

export interface PerformanceScores {
  gaming: number;
  programming: number;
  editing: number;
  futureProof: number;
  overallValue: number;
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
  gamingPerformance: GamingPerformance;
  productivity: ProductivityPerformance;
  upgradeSuggestions: string[];
  reasoning: string;
  warnings: string[];
  estimatedPowerConsumption?: number;
  estimatedYearlyElectricityCost?: string;
  noiseLevel?: 'Silent' | 'Quiet' | 'Moderate' | 'Loud';
  thermalRating?: 'Excellent' | 'Good' | 'Average' | 'Poor';
  upgradeScore?: number;
  buildRarity?: 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';
  performanceToPriceRatio?: number;
  aiTips?: string[];
  performanceScores?: PerformanceScores;
}

export interface SavedBuild {
  id: string;
  name: string;
  createdAt: string;
  formData: BuildFormData;
  build: PCBuild;
}

export interface AppState {
  currentBuild: PCBuild | null;
  compareBuild: PCBuild | null;
  currentFormData: BuildFormData | null;
  savedBuilds: SavedBuild[];
  isLoading: boolean;
  loadingMessage: string;
  error: string | null;
}

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
};

export const CURRENCY_MULTIPLIERS: Record<Currency, number> = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
};
