import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  DollarSign, Gamepad2, Monitor, Zap, Cpu,
  Lightbulb, TrendingUp, Sparkles,
  IndianRupee, Euro
} from 'lucide-react';
import { Button } from '../ui/Button';
import { requestBuild } from '../../store/buildStore';
import type {
  BuildFormData, Currency, PrimaryPurpose, GamingResolution,
  TargetFPS, BrandPreference, RGBPreference
} from '../../types';

const defaultFormData: BuildFormData = {
  budget: 80000,
  currency: 'INR',
  primaryPurpose: 'Gaming',
  gamingResolution: '1080p',
  targetFPS: 144,
  brandPreference: 'No Preference',
  wifiRequired: true,
  rgbPreference: 'Moderate',
  futureUpgradeFriendly: true,
  compactBuild: false,
};

const currencyConfig: Record<Currency, { symbol: string; icon: React.ReactNode; min: number; max: number; step: number; defaultVal: number }> = {
  INR: { symbol: '₹', icon: <IndianRupee size={14} />, min: 20000, max: 500000, step: 5000, defaultVal: 80000 },
  USD: { symbol: '$', icon: <DollarSign size={14} />, min: 300, max: 8000, step: 100, defaultVal: 1000 },
  EUR: { symbol: '€', icon: <Euro size={14} />, min: 300, max: 7000, step: 100, defaultVal: 900 },
};

interface SelectOption<T> { value: T; label: string }

function FormSection({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-white font-semibold text-sm">
        <span className="text-brand-400">{icon}</span>
        {title}
      </div>
      {children}
    </div>
  );
}

function OptionGrid<T extends string | number>({
  options, value, onChange, cols = 2
}: {
  options: SelectOption<T>[];
  value: T;
  onChange: (v: T) => void;
  cols?: number;
}) {
  const gridClass = cols === 3 ? 'grid-cols-3' : cols === 4 ? 'grid-cols-4' : cols === 2 ? 'grid-cols-2' : 'grid-cols-1';
  return (
    <div className={`grid ${gridClass} gap-2`}>
      {options.map((opt) => (
        <button
          key={String(opt.value)}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`
            px-3 py-2.5 rounded-xl text-sm font-medium text-center transition-all duration-200
            ${value === opt.value
              ? 'bg-brand-600 text-white shadow-glow-blue border border-brand-500'
              : 'bg-dark-700/50 text-dark-300 hover:text-white hover:bg-dark-600/50 border border-white/5 hover:border-white/10'
            }
          `}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-dark-300">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition-all duration-200 ${value ? 'bg-brand-600' : 'bg-dark-600'}`}
        role="switch"
        aria-checked={value}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${value ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </button>
    </div>
  );
}

export const BuildForm: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<BuildFormData>(defaultFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingMsg, setLoadingMsg] = useState('');

  const cfg = currencyConfig[form.currency];

  function update<K extends keyof BuildFormData>(key: K, value: BuildFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleCurrencyChange(currency: Currency) {
    const newCfg = currencyConfig[currency];
    setForm((prev) => ({ ...prev, currency, budget: newCfg.defaultVal }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.budget < cfg.min) {
      setError(`Minimum budget is ${cfg.symbol}${cfg.min.toLocaleString()}`);
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      await requestBuild(form, (msg) => setLoadingMsg(msg));
      navigate('/results');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate build');
      setIsSubmitting(false);
    }
  }

  if (isSubmitting) {
    return <LoadingOverlay message={loadingMsg} />;
  }

  return (
    <div className="min-h-screen bg-dark-950 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-medium mb-4">
            <Sparkles size={14} />
            AI Build Generator
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
            Configure Your Build
          </h1>
          <p className="text-dark-400">Tell the AI what you need and get a perfect PC build.</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          {/* Budget */}
          <div className="glass-card p-6 space-y-5">
            <FormSection title="Budget & Currency" icon={<DollarSign size={16} />}>
              {/* Currency */}
              <OptionGrid<Currency>
                options={[
                  { value: 'INR', label: '₹ INR' },
                  { value: 'USD', label: '$ USD' },
                  { value: 'EUR', label: '€ EUR' },
                ]}
                value={form.currency}
                onChange={handleCurrencyChange}
                cols={3}
              />

              {/* Budget slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dark-400">Budget</span>
                  <span className="text-xl font-bold text-white">
                    {cfg.symbol}{form.budget.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min={cfg.min}
                  max={cfg.max}
                  step={cfg.step}
                  value={form.budget}
                  onChange={(e) => update('budget', Number(e.target.value))}
                  className="w-full"
                  aria-label="Budget"
                />
                <div className="flex justify-between text-xs text-dark-600">
                  <span>{cfg.symbol}{cfg.min.toLocaleString()}</span>
                  <span>{cfg.symbol}{cfg.max.toLocaleString()}</span>
                </div>
              </div>

              {/* Manual budget input */}
              <input
                type="number"
                value={form.budget}
                min={cfg.min}
                max={cfg.max}
                onChange={(e) => update('budget', Math.min(cfg.max, Math.max(cfg.min, Number(e.target.value))))}
                className="input-field text-right font-mono"
                placeholder={`Enter budget (${cfg.symbol})`}
                aria-label="Budget input"
              />
            </FormSection>
          </div>

          {/* Purpose & Resolution */}
          <div className="glass-card p-6 space-y-6">
            <FormSection title="Primary Purpose" icon={<Gamepad2 size={16} />}>
              <OptionGrid<PrimaryPurpose>
                options={[
                  { value: 'Gaming', label: '🎮 Gaming' },
                  { value: 'Streaming', label: '📡 Streaming' },
                  { value: 'Programming', label: '💻 Programming' },
                  { value: 'Video Editing', label: '🎬 Video Editing' },
                  { value: 'AI / Machine Learning', label: '🤖 AI / ML' },
                  { value: 'General Use', label: '🖥️ General Use' },
                ]}
                value={form.primaryPurpose}
                onChange={(v) => update('primaryPurpose', v)}
                cols={2}
              />
            </FormSection>

            <FormSection title="Gaming Resolution" icon={<Monitor size={16} />}>
              <OptionGrid<GamingResolution>
                options={[
                  { value: '1080p', label: '1080p' },
                  { value: '1440p', label: '1440p' },
                  { value: '4K', label: '4K' },
                ]}
                value={form.gamingResolution}
                onChange={(v) => update('gamingResolution', v)}
                cols={3}
              />
            </FormSection>

            <FormSection title="Target FPS" icon={<Zap size={16} />}>
              <OptionGrid<TargetFPS>
                options={[
                  { value: 60, label: '60 FPS' },
                  { value: 120, label: '120 FPS' },
                  { value: 144, label: '144 FPS' },
                  { value: 240, label: '240 FPS' },
                ]}
                value={form.targetFPS}
                onChange={(v) => update('targetFPS', v)}
                cols={4}
              />
            </FormSection>
          </div>

          {/* Brand & Preferences */}
          <div className="glass-card p-6 space-y-6">
            <FormSection title="Brand Preference" icon={<Cpu size={16} />}>
              <OptionGrid<BrandPreference>
                options={[
                  { value: 'No Preference', label: 'No Preference' },
                  { value: 'AMD', label: 'AMD CPU' },
                  { value: 'Intel', label: 'Intel CPU' },
                  { value: 'NVIDIA', label: 'NVIDIA GPU' },
                  { value: 'AMD GPU', label: 'AMD GPU' },
                ]}
                value={form.brandPreference}
                onChange={(v) => update('brandPreference', v)}
                cols={2}
              />
            </FormSection>

            <FormSection title="RGB Preference" icon={<Lightbulb size={16} />}>
              <OptionGrid<RGBPreference>
                options={[
                  { value: 'Minimal', label: '⬛ Minimal' },
                  { value: 'Moderate', label: '💡 Moderate' },
                  { value: 'Maximum RGB', label: '🌈 Maximum RGB' },
                ]}
                value={form.rgbPreference}
                onChange={(v) => update('rgbPreference', v)}
                cols={3}
              />
            </FormSection>
          </div>

          {/* Toggles */}
          <div className="glass-card p-6 space-y-4">
            <div className="text-white font-semibold text-sm flex items-center gap-2 mb-4">
              <TrendingUp size={16} className="text-brand-400" />
              Additional Options
            </div>
            <Toggle
              label="WiFi Required"
              value={form.wifiRequired}
              onChange={(v) => update('wifiRequired', v)}
            />
            <div className="border-t border-white/5" />
            <Toggle
              label="Future Upgrade Friendly"
              value={form.futureUpgradeFriendly}
              onChange={(v) => update('futureUpgradeFriendly', v)}
            />
            <div className="border-t border-white/5" />
            <Toggle
              label="Compact Build (Mini-ITX / mATX)"
              value={form.compactBuild}
              onChange={(v) => update('compactBuild', v)}
            />
          </div>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          {/* Submit */}
          <Button
            type="submit"
            size="xl"
            icon={<Sparkles size={20} />}
            loading={isSubmitting}
            className="w-full"
          >
            Generate My PC Build
          </Button>
        </motion.form>
      </div>
    </div>
  );
};

// Loading overlay used during form submission
const loadingMessages = [
  'Analyzing your requirements...',
  'Finding the best CPU for your budget...',
  'Selecting the optimal GPU...',
  'Checking component compatibility...',
  'Estimating FPS performance...',
  'Calculating productivity scores...',
  'Optimizing build for best value...',
  'Finalizing your perfect PC build...',
];

function LoadingOverlay({ message }: { message: string }) {
  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-4">
      <div className="text-center max-w-md w-full">
        {/* Animated circuit board */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-brand-500/20"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-4 rounded-full border-2 border-brand-400/30"
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-8 rounded-full border-2 border-brand-300/40"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles size={28} className="text-brand-400" />
            </motion.div>
          </div>
        </div>

        <motion.h2
          className="text-2xl font-bold text-white mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Building Your Perfect PC
        </motion.h2>

        <motion.p
          key={message}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-brand-400 text-sm font-medium mb-8"
        >
          {message || loadingMessages[0]}
        </motion.p>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-brand-500"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>

        <p className="text-dark-500 text-xs mt-6">This usually takes 10-20 seconds</p>
      </div>
    </div>
  );
}
