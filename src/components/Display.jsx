import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatResult } from '../utils/calculator.js';

export default function Display({ expression, result, error }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 1400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyResult() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="display" aria-label="Calculator display">
      <div className="display-topline">
        <span className="display-brand"><span className="brand-dot" /> EMERALD</span>
        <button className="copy-button" type="button" onClick={copyResult} aria-label="Copy result" disabled={!result}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <div className="display-content">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={expression || '0'} className="expression" initial={{ opacity: 0.45, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: 0.12 }}>
            {expression ? expression.replaceAll('*', '×').replaceAll('/', '÷').replaceAll('-', '−') : '0'}
          </motion.div>
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={result || expression || '0'} className={`result ${error ? 'has-error' : ''}`} initial={{ opacity: 0.7 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }}>
            {error || formatResult(result || expression || '0')}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="display-glow" />
    </section>
  );
}
