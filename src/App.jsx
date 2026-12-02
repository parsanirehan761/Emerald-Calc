import { useEffect } from 'react';
import Calculator from './components/Calculator.jsx';
import { useCalculator } from './hooks/useCalculator.js';

export default function App() {
  const calculator = useCalculator();

  useEffect(() => {
    function onKeyDown(event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const { key } = event;
      if (/^\d$/.test(key) || key === '.') {
        calculator.append(key);
        if (/^\d$/.test(key)) calculator.playSound();
      }
      else if (key === '+') calculator.append('+');
      else if (key === '-') calculator.append('−');
      else if (key === '*') calculator.append('×');
      else if (key === '/') { event.preventDefault(); calculator.append('÷'); }
      else if (key === '%') calculator.append('%');
      else if (key === '(' || key === ')') calculator.append(key);
      else if (key === 'Enter' || key === '=') { event.preventDefault(); calculator.evaluate(); }
      else if (key === 'Backspace') calculator.backspace();
      else if (key === 'Escape' || key.toLowerCase() === 'c') calculator.clear();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [calculator]);

  return <div className="app-backdrop"><div className="background-orbit orbit-one" /><div className="background-orbit orbit-two" /><Calculator calculator={calculator} /></div>;
}
