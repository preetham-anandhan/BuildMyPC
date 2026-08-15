// Shared types for BuildMyPC AI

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
  gamingPerformance: GamingPerformance;
  productivity: ProductivityPerformance;
  upgradeSuggestions: string[];
  reasoning: string;
  warnings: string[];
  // Bonus fields
  estimatedPowerConsumption?: number; // in Watts
  estimatedYearlyElectricityCost?: string;
  noiseLevel?: 'Silent' | 'Quiet' | 'Moderate' | 'Loud';
  thermalRating?: 'Excellent' | 'Good' | 'Average' | 'Poor';
  upgradeScore?: number; // 0-100
  buildRarity?: 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';
  performanceToPriceRatio?: number; // 0-100
  aiTips?: string[];
  performanceScores?: PerformanceScores;
}

export interface PerformanceScores {
  gaming: number;       // 0-100
  programming: number;  // 0-100
  editing: number;      // 0-100
  futureProof: number;  // 0-100
  overallValue: number; // 0-100
}

export interface GenerateBuildRequest {
  formData: BuildFormData;
}

export interface GenerateBuildResponse {
  success: boolean;
  build?: PCBuild;
  error?: string;
}

export interface FPSData {
  game: string;
  ultra1080p: number;
  ultra1440p: number;
  ultra4K: number;
  settings?: string;
}

export interface SavedBuild {
  id: string;
  name: string;
  createdAt: string;
  formData: BuildFormData;
  build: PCBuild;
}
