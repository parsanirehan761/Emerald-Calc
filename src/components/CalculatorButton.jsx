import { motion } from 'framer-motion';

export default function CalculatorButton({ label, variant = 'number', onClick, className = '', ariaLabel }) {
  return (
    <motion.button
      type="button"
      className={`calculator-button button-${variant} ${className}`}
      onClick={onClick}
      aria-label={ariaLabel || label}
      whileTap={{ scale: 0.94, y: 2 }}
      transition={{ type: 'spring', stiffness: 440, damping: 24 }}
    >
      {label}
    </motion.button>
  );
}
