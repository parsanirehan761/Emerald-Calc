import { motion } from 'framer-motion';
import { useState } from 'react';
import CalculatorButton from './CalculatorButton.jsx';
import Display from './Display.jsx';
import History from './History.jsx';
import InstallButton from './InstallButton.jsx';
import ScientificPanel from './ScientificPanel.jsx';
import Toolbar from './Toolbar.jsx';

const BUTTONS = [
  { label: 'C', variant: 'function' },
  { label: '()', variant: 'function' },
  { label: '%', variant: 'function' },
  { label: '÷', variant: 'operator' },
  { label: '7' }, { label: '8' }, { label: '9' }, { label: '×', variant: 'operator' },
  { label: '4' }, { label: '5' }, { label: '6' }, { label: '−', variant: 'operator' },
  { label: '1' }, { label: '2' }, { label: '3' }, { label: '+', variant: 'operator' },
  { label: '+/−', variant: 'function' }, { label: '0' }, { label: '.' }, { label: '=', variant: 'equals' },
];

export default function Calculator({ calculator }) {
  const [historyOpen, setHistoryOpen] = useState(false);
  const { expression, result, error, history, scientific, setScientific, sound, setSound, playSound, append, clear, backspace, evaluate, toggleSign, clearHistory, restore } = calculator;

  function onButton(label) {
    if (/^\d$/.test(label)) playSound();
    if (label === 'C') clear();
    else if (label === '=') evaluate();
    else if (label === '+/−') toggleSign();
    else if (label === '()') {
      const opens = (expression.match(/\(/g) || []).length;
      const closes = (expression.match(/\)/g) || []).length;
      append(opens > closes && /[\d)%]$/.test(expression) ? ')' : '(');
    } else append(label);
  }

  return (
    <motion.main className="calculator-shell" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.65, ease: [0.2, 0.75, 0.25, 1] }}>
      <Display expression={expression} result={result} error={error} />
      <div className="calculator-controls">
        <Toolbar onHistory={() => setHistoryOpen(true)} onScientific={() => setScientific(!scientific)} onBackspace={backspace} scientific={scientific} sound={sound} onToggleSound={() => setSound(!sound)} />
        <InstallButton />
      </div>
      <div className={`keypad-area ${scientific ? 'with-scientific' : ''}`}>
        {scientific && <ScientificPanel onInput={append} />}
        <div className="keypad">
          {BUTTONS.map((button, index) => (
            <CalculatorButton key={`${button.label}-${index}`} {...button} onClick={() => onButton(button.label)} className={button.label === '0' ? 'zero-button' : ''} />
          ))}
        </div>
      </div>
      <div className="calculator-footer"><span>Designed for clarity</span><span className="footer-spark">✦</span></div>
      <History open={historyOpen} items={history} onClose={() => setHistoryOpen(false)} onClear={clearHistory} onRestore={restore} />
    </motion.main>
  );
}
