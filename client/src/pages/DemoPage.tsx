import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { setCurrentBuild } from '../store/buildStore';
import type { PCBuild, BuildFormData } from '../types';

// Demo build data — realistic mid-range 1080p/1440p gaming build in INR
const demoFormData: BuildFormData = {
  budget: 80000,
  currency: 'INR',
  primaryPurpose: 'Gaming',
  gamingResolution: '1440p',
  targetFPS: 144,
  brandPreference: 'No Preference',
  wifiRequired: true,
  rgbPreference: 'Moderate',
  futureUpgradeFriendly: true,
  compactBuild: false,
};

const demoBuild: PCBuild = {
  CPU: {
    name: 'AMD Ryzen 5 7600X',
    description: '6-core 12-thread Zen 4 CPU, up to 5.3GHz boost. Excellent gaming performance, PCIe 5.0 support.',
    price: 16999,
    priceFormatted: '₹16,999',
  },
  GPU: {
    name: 'Sapphire Pulse RX 7700 XT 12GB',
    description: '12GB GDDR6 RDNA 3 GPU. Ideal for 1440p gaming, hardware ray tracing, FSR 3 support.',
    price: 34999,
    priceFormatted: '₹34,999',
  },
  Motherboard: {
    name: 'MSI PRO B650M-A WiFi',
    description: 'AM5 socket, DDR5 support, PCIe 4.0, built-in WiFi 6, Realtek 2.5GbE LAN.',
    price: 9999,
    priceFormatted: '₹9,999',
  },
  RAM: {
    name: 'Corsair Vengeance DDR5 32GB 5200MHz',
    description: '2x16GB DDR5-5200, EXPO/XMP 3.0 profiles, aluminium heat spreader.',
    price: 6999,
    priceFormatted: '₹6,999',
  },
  Storage: {
    name: 'WD Black SN770 1TB NVMe Gen4',
    description: 'PCIe Gen4 NVMe SSD. Sequential read up to 5150MB/s, perfect for fast game loads.',
    price: 5499,
    priceFormatted: '₹5,499',
  },
  PSU: {
    name: 'Corsair CV650 80+ Bronze 650W',
    description: '650W 80+ Bronze certified power supply. Stable power delivery for the entire build.',
    price: 3999,
    priceFormatted: '₹3,999',
  },
  Cabinet: {
    name: 'Antec NX410 Mid Tower',
    description: 'Mesh front panel for excellent airflow, 3 pre-installed ARGB fans, tempered glass side panel.',
    price: 3799,
    priceFormatted: '₹3,799',
  },
  'CPU Cooler': {
    name: 'DeepCool AK400 120mm Tower Cooler',
    description: '4 heatpipes, 120mm PWM fan, keeps Ryzen 5 7600X well within safe temps even under load.',
    price: 1999,
    priceFormatted: '₹1,999',
  },
  estimatedTotalCost: 84293,
  estimatedTotalCostFormatted: '₹84,293',
  currency: 'INR',
  gamingPerformance: {
    'Cyberpunk 2077': '1080p: 95fps, 1440p: 65fps, 4K: 38fps',
    'GTA V': '1080p: 180fps, 1440p: 140fps, 4K: 80fps',
    Valorant: '1080p: 400fps, 1440p: 280fps, 4K: 160fps',
    CS2: '1080p: 250fps, 1440p: 180fps, 4K: 95fps',
    'Forza Horizon 5': '1080p: 130fps, 1440p: 95fps, 4K: 55fps',
    Fortnite: '1080p: 200fps, 1440p: 150fps, 4K: 85fps',
    'Apex Legends': '1080p: 180fps, 1440p: 130fps, 4K: 75fps',
    'Red Dead Redemption 2': '1080p: 85fps, 1440p: 60fps, 4K: 35fps',
  },
  productivity: {
    Programming: 'Excellent — multi-core performance handles IDEs, Docker, and compilation with ease.',
    'Video Editing': 'Good — handles 1080p editing smoothly; 4K editing may need rendering time.',
    Rendering: 'Moderate — CPU rendering is capable; GPU rendering via RX 7700 XT is decent.',
    'Machine Learning': 'Limited — ROCm support for AMD is improving; CUDA-only tools require workarounds.',
  },
  upgradeSuggestions: [
    'Upgrade to RX 7800 XT for better 4K performance (~₹15,000 more)',
    'Add a second NVMe SSD for game library expansion',
    'Consider a 360mm AIO cooler for better thermals if overclocking',
    'RAM can be upgraded to 64GB DDR5 in the future using the remaining slots',
  ],
  reasoning:
    'This build maximizes 1440p gaming performance within the ₹80,000 budget. The Ryzen 5 7600X on AM5 ensures platform longevity with DDR5 support. The RX 7700 XT delivers excellent 1440p rasterisation with 12GB VRAM for future-proofing. The B650M motherboard provides a solid foundation with WiFi 6. The 650W PSU has sufficient headroom for this power envelope.',
  warnings: [
    'AMD RX 7700 XT does not support DLSS — only FSR 3 and RSR for upscaling.',
    'Build slightly exceeds ₹80K budget by ~₹4,293. Consider lower-cost cabinet to save.',
  ],
  estimatedPowerConsumption: 340,
  estimatedYearlyElectricityCost: '₹3,200',
  noiseLevel: 'Quiet',
  thermalRating: 'Good',
  upgradeScore: 82,
  buildRarity: 'Rare',
  performanceToPriceRatio: 78,
  aiTips: [
    'Enable EXPO/XMP in BIOS for full DDR5-5200 speed — it is disabled by default.',
    'Set Eco Mode on Ryzen 5 7600X for lower temps with minimal performance loss.',
    'Enable Resizable BAR (Smart Access Memory) in BIOS for ~5% GPU performance boost.',
    'Use AMD Adrenalin Software for up-to-date drivers and performance overlay.',
  ],
  performanceScores: {
    gaming: 79,
    programming: 72,
    editing: 63,
    futureProof: 80,
    overallValue: 82,
  },
};

export const DemoPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    setCurrentBuild(demoBuild, demoFormData);
    navigate('/results', { replace: true });
  }, []);

  return null;
};
