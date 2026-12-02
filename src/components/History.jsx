import { AnimatePresence, motion } from 'framer-motion';
import { Clock3, Trash2, X } from 'lucide-react';
import { formatResult } from '../utils/calculator.js';

export default function History({ open, items, onClose, onClear, onRestore }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button className="drawer-scrim" aria-label="Close history" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside className="history-drawer" initial={{ x: '105%' }} animate={{ x: 0 }} exit={{ x: '105%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }} aria-label="Calculation history">
            <header className="drawer-header">
              <div><Clock3 size={18} /><h2>History</h2></div>
              <button type="button" className="icon-quiet" onClick={onClose} aria-label="Close"><X size={20} /></button>
            </header>
            {items.length > 0 && <button className="clear-history" onClick={onClear} type="button"><Trash2 size={15} /> Clear history</button>}
            <div className="history-list">
              {items.length === 0 ? <p className="history-empty">Your calculations will appear here.</p> : items.map((item, index) => (
                <button className="history-item" key={`${item.date}-${index}`} onClick={() => { onRestore(item); onClose(); }} type="button">
                  <span>{item.expression.replaceAll('*', '×').replaceAll('/', '÷')}</span>
                  <strong>{formatResult(item.result)}</strong>
                </button>
              ))}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
