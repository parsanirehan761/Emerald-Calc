import { motion } from 'framer-motion';
import { ArrowDownUp, Clock3, Sigma, Volume2, VolumeX } from 'lucide-react';

export default function Toolbar({ onHistory, onScientific, onBackspace, scientific, sound, onToggleSound }) {
  const tools = [
    { label: 'History', icon: Clock3, action: onHistory },
    { label: scientific ? 'Standard mode' : 'Scientific mode', icon: Sigma, action: onScientific, active: scientific },
    { label: 'Backspace', icon: ArrowDownUp, action: onBackspace, rotate: true },
    { label: sound ? 'Turn sound off' : 'Turn sound on', icon: sound ? Volume2 : VolumeX, action: onToggleSound, active: sound },
  ];
  return (
    <div className="toolbar">
      {tools.map(({ label, icon: Icon, action, active, rotate }) => (
        <motion.button
          key={label}
          type="button"
          className={`toolbar-button ${active ? 'active' : ''}`}
          onClick={action}
          aria-label={label}
          whileTap={{ scale: 0.9 }}
        >
          <Icon size={19} className={rotate ? 'backspace-icon' : ''} strokeWidth={1.8} />
        </motion.button>
      ))}
    </div>
  );
}
