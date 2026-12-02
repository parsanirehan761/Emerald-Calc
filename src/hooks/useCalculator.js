import { useCallback, useEffect, useState } from 'react';
import { calculate } from '../utils/calculator.js';
import { playKeySound } from '../utils/keySound.js';

const HISTORY_KEY = 'emerald-calc-history';
const SETTINGS_KEY = 'emerald-calc-settings';

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function useCalculator() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [history, setHistory] = useState(() => readStorage(HISTORY_KEY, []));
  const [scientific, setScientific] = useState(() => readStorage(SETTINGS_KEY, { scientific: false }).scientific);
  const [sound, setSound] = useState(() => readStorage(SETTINGS_KEY, { sound: true }).sound !== false);
  const [justEvaluated, setJustEvaluated] = useState(false);

  useEffect(() => localStorage.setItem(HISTORY_KEY, JSON.stringify(history)), [history]);
  useEffect(() => localStorage.setItem(SETTINGS_KEY, JSON.stringify({ scientific, sound })), [scientific, sound]);

  const playSound = useCallback(() => {
    if (sound) playKeySound();
  }, [sound]);

  const append = useCallback((value) => {
    setError('');
    setJustEvaluated(false);
    setExpression((current) => {
      const base = justEvaluated && /[\d.]$/.test(value) ? '' : current;
      if (/^\d$/.test(value)) {
        if (/\d+\.$/.test(base)) return `${base}${value}`;
        if (/(?:^|[+\-×÷*/(])0$/.test(base)) return `${base.slice(0, -1)}${value}`;
      }
      if (value === '.') {
        const operand = base.split(/[+\-×÷*/()]/).pop();
        if (operand.includes('.')) return base;
        return `${base || '0'}.`;
      }
      if (/^[+×÷−*/]$/.test(value)) {
        if (!base) return value === '−' || value === '-' ? '-' : '';
        return /[+×÷−*/]$/.test(base) ? `${base.slice(0, -1)}${value}` : `${base}${value}`;
      }
      return `${base}${value}`;
    });
  }, [justEvaluated]);

  const clear = useCallback(() => {
    setExpression('');
    setResult('');
    setError('');
    setJustEvaluated(false);
  }, []);

  const backspace = useCallback(() => {
    setError('');
    setJustEvaluated(false);
    setExpression((value) => value.slice(0, -1));
  }, []);

  const evaluate = useCallback(() => {
    if (!expression) return;
    try {
      const value = calculate(expression);
      setResult(value);
      setError('');
      setHistory((items) => [{ expression, result: value, date: Date.now() }, ...items].slice(0, 50));
      setExpression(value);
      setJustEvaluated(true);
    } catch (evaluationError) {
      setError(evaluationError.message);
    }
  }, [expression]);

  const toggleSign = useCallback(() => {
    setError('');
    setExpression((current) => {
      if (!current) return '-';
      const match = current.match(/(\d*\.?\d+)(?!.*\d)/);
      if (!match) return current.startsWith('-') ? current.slice(1) : `-${current}`;
      const start = match.index;
      const before = current.slice(0, start);
      const number = match[0];
      return before.endsWith('-') ? `${before.slice(0, -1)}${number}` : `${before}-${number}`;
    });
    setJustEvaluated(false);
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  const restore = useCallback((item) => {
    setExpression(item.result);
    setResult(item.result);
    setError('');
    setJustEvaluated(true);
  }, []);

  return {
    expression, result, error, history, scientific, setScientific, append,
    clear, backspace, evaluate, toggleSign, clearHistory, restore, sound, setSound, playSound,
  };
}
