import CalculatorButton from './CalculatorButton.jsx';

const FUNCTIONS = ['sin(', 'cos(', 'tan(', 'log(', 'ln(', '√(', 'π', 'e', '^', '!', '(', ')'];

export default function ScientificPanel({ onInput }) {
  return (
    <div className="scientific-panel" aria-label="Scientific functions">
      {FUNCTIONS.map((label) => (
        <CalculatorButton
          key={label}
          label={label}
          variant="science"
          onClick={() => onInput(label === '√(' ? 'sqrt(' : label)}
        />
      ))}
    </div>
  );
}
