import React from 'react';
import { HeroSection } from '../components/landing/HeroSection';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Sparkles, ArrowRight } from 'lucide-react';

const steps = [
  { step: '01', title: 'Set Your Budget', desc: 'Enter your budget in INR, USD, or EUR and select your primary purpose.' },
  { step: '02', title: 'Configure Preferences', desc: 'Choose resolution, FPS target, brand preference, and other options.' },
  { step: '03', title: 'AI Generates Build', desc: 'GPT-4 analyzes thousands of components and finds the perfect build.' },
  { step: '04', title: 'Review & Export', desc: 'View detailed specs, performance scores, FPS estimates, and export your build.' },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturesSection />

      {/* How it works */}
      <section className="py-24 px-6 bg-dark-950">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-300 text-sm font-medium mb-6">
              How It Works
            </span>
            <h2 className="text-4xl font-black text-white mb-4">
              From budget to build in{' '}
              <span className="gradient-text">4 simple steps</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 rounded-2xl bg-dark-800/40 border border-white/5 hover:border-brand-500/20 transition-all"
              >
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-dark-600 z-10" />
                )}
                <div className="text-4xl font-black text-dark-700 mb-4 font-mono">{s.step}</div>
                <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/40 via-brand-800/20 to-brand-900/40" />
        <motion.div
          className="relative z-10 max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to build your{' '}
            <span className="gradient-text">dream PC?</span>
          </h2>
          <p className="text-dark-400 text-lg mb-8">
            Join thousands of builders who trust AI to optimize their PC builds.
          </p>
          <Button
            size="xl"
            icon={<Sparkles size={20} />}
            iconPosition="left"
            onClick={() => navigate('/build')}
          >
            Generate My Build Now
            <ArrowRight size={18} className="ml-1" />
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5 text-center">
        <p className="text-dark-500 text-sm">
          © {new Date().getFullYear()} BuildMyPC AI. Powered by OpenAI GPT-4.
        </p>
      </footer>
    </div>
  );
};
