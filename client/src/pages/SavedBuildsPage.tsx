import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Trash2, ArrowRight, Calendar } from 'lucide-react';
import { getState, subscribe, deleteSavedBuild, loadSavedBuild } from '../store/buildStore';
import { Button } from '../components/ui/Button';
import type { SavedBuild } from '../types';

export const SavedBuildsPage: React.FC = () => {
  const navigate = useNavigate();
  const [, forceUpdate] = React.useState(0);

  useEffect(() => {
    const unsub = subscribe(() => forceUpdate((n) => n + 1));
    return () => unsub();
  }, []);

  const { savedBuilds } = getState();

  function handleLoad(sb: SavedBuild) {
    loadSavedBuild(sb);
    navigate('/results');
  }

  function handleDelete(id: string) {
    if (confirm('Delete this saved build?')) {
      deleteSavedBuild(id);
    }
  }

  return (
    <div className="min-h-screen bg-dark-950 pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
            <Bookmark className="text-brand-400" size={28} />
            Saved Builds
          </h1>
          <p className="text-dark-400">Your locally saved PC builds</p>
        </motion.div>

        {savedBuilds.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-dark-700/50 flex items-center justify-center text-dark-500 mx-auto mb-4">
              <Bookmark size={28} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">No saved builds yet</h3>
            <p className="text-dark-400 text-sm mb-6">
              Generate a build and save it to access it later.
            </p>
            <Button onClick={() => navigate('/build')} icon={<ArrowRight size={16} />}>
              Generate Your First Build
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedBuilds.map((sb: SavedBuild, i: number) => (
              <motion.div
                key={sb.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="glass-card p-5 hover:border-brand-500/30 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-white truncate">{sb.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-dark-500 mt-1">
                      <Calendar size={11} />
                      {new Date(sb.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(sb.id)}
                    className="p-1.5 rounded-lg text-dark-600 hover:text-red-400 hover:bg-red-500/10 transition-all flex-shrink-0"
                    aria-label="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-400">Purpose</span>
                    <span className="text-white font-medium">{sb.formData.primaryPurpose}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-400">CPU</span>
                    <span className="text-white font-medium truncate max-w-[60%] text-right">{sb.build.CPU.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-400">GPU</span>
                    <span className="text-white font-medium truncate max-w-[60%] text-right">{sb.build.GPU.name}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <span className="text-xl font-black text-white">{sb.build.estimatedTotalCostFormatted}</span>
                  <Button
                    size="sm"
                    icon={<ArrowRight size={14} />}
                    iconPosition="right"
                    onClick={() => handleLoad(sb)}
                  >
                    View Build
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
