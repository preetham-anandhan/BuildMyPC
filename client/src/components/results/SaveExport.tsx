import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Save, Download, Copy, Share2, Check,
  BookmarkCheck, Trash2, Calendar
} from 'lucide-react';
import { Button } from '../ui/Button';
import {
  saveBuild, deleteSavedBuild, loadSavedBuild,
  getState
} from '../../store/buildStore';
import { copyToClipboard, formatBuildAsText } from '../../utils/formatters';
import type { PCBuild, BuildFormData, SavedBuild } from '../../types';

interface SaveExportProps {
  build: PCBuild;
  formData: BuildFormData;
}

export const SaveExport: React.FC<SaveExportProps> = ({ build }) => {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [showSaveForm, setShowSaveForm] = useState(false);
  const [showSavedBuilds, setShowSavedBuilds] = useState(false);
  const savedBuilds = getState().savedBuilds;

  async function handleCopy() {
    await copyToClipboard(formatBuildAsText(build));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  async function handleShare() {
    const url = window.location.href;
    await copyToClipboard(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  function handleSave() {
    if (!saveName.trim()) return;
    saveBuild(saveName.trim());
    setSaved(true);
    setShowSaveForm(false);
    setSaveName('');
    setTimeout(() => setSaved(false), 2500);
  }

  async function handleDownloadPDF() {
    // Dynamic import to keep bundle size manageable
    const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
      import('jspdf'),
      import('html2canvas'),
    ]);

    const element = document.getElementById('results-container');
    if (!element) return;

    const canvas = await html2canvas(element, {
      backgroundColor: '#0f172a',
      scale: 1.5,
      useCORS: true,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.9);
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('buildmypc-ai-build.pdf');
  }

  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold text-white mb-6 flex items-center gap-3"
      >
        <span className="w-1 h-6 bg-rose-500 rounded-full" />
        Save & Export
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        {/* Action buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <Button
            variant="secondary"
            size="md"
            icon={saved ? <Check size={16} /> : <Save size={16} />}
            onClick={() => setShowSaveForm(true)}
            className={`w-full ${saved ? 'border-green-500/40 text-green-400' : ''}`}
          >
            {saved ? 'Saved!' : 'Save Build'}
          </Button>

          <Button
            variant="secondary"
            size="md"
            icon={<Download size={16} />}
            onClick={handleDownloadPDF}
            className="w-full"
          >
            Download PDF
          </Button>

          <Button
            variant="secondary"
            size="md"
            icon={copied ? <Check size={16} /> : <Copy size={16} />}
            onClick={handleCopy}
            className={`w-full ${copied ? 'border-green-500/40 text-green-400' : ''}`}
          >
            {copied ? 'Copied!' : 'Copy Build'}
          </Button>

          <Button
            variant="secondary"
            size="md"
            icon={<Share2 size={16} />}
            onClick={handleShare}
            className="w-full"
          >
            Share URL
          </Button>
        </div>

        {/* Save form */}
        <AnimatePresence>
          {showSaveForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex gap-3 mb-6 pt-2">
                <input
                  type="text"
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                  placeholder="Name your build (e.g. 'Gaming Build 2025')"
                  className="input-field flex-1"
                  autoFocus
                />
                <Button onClick={handleSave} disabled={!saveName.trim()}>
                  Save
                </Button>
                <Button variant="secondary" onClick={() => setShowSaveForm(false)}>
                  Cancel
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Saved builds */}
        {savedBuilds.length > 0 && (
          <div>
            <button
              onClick={() => setShowSavedBuilds(!showSavedBuilds)}
              className="flex items-center gap-2 text-sm font-semibold text-dark-300 hover:text-white transition-colors mb-3"
            >
              <BookmarkCheck size={16} className="text-brand-400" />
              Saved Builds ({savedBuilds.length})
            </button>

            <AnimatePresence>
              {showSavedBuilds && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden space-y-2"
                >
                  {savedBuilds.map((sb: SavedBuild) => (
                    <div
                      key={sb.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-dark-700/30 border border-white/5 hover:border-brand-500/20 transition-all"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-white truncate">{sb.name}</p>
                        <div className="flex items-center gap-2 text-xs text-dark-500 mt-0.5">
                          <Calendar size={11} />
                          {new Date(sb.createdAt).toLocaleDateString()}
                          <span>•</span>
                          <span>{sb.build.estimatedTotalCostFormatted}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => loadSavedBuild(sb)}
                        >
                          Load
                        </Button>
                        <button
                          onClick={() => deleteSavedBuild(sb.id)}
                          className="p-1.5 rounded-lg text-dark-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
                          aria-label="Delete saved build"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
};
