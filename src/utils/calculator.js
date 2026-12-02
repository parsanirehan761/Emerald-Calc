const FUNCTIONS = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  sqrt: Math.sqrt,
  log: Math.log10,
  ln: Math.log,
  abs: Math.abs,
};

const PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2, 'u+': 3, 'u-': 3, '^': 4 };

function tokenize(expression) {
  const tokens = [];
  const source = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-');
  let index = 0;
  while (index < source.length) {
    const rest = source.slice(index);
    const number = rest.match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);
    const name = rest.match(/^[a-zA-Z]+/);
    if (/^\s/.test(source[index])) {
      index += 1;
    } else if (number) {
      tokens.push({ type: 'number', value: Number(number[0]) });
      index += number[0].length;
    } else if (name) {
      tokens.push({ type: 'name', value: name[0].toLowerCase() });
      index += name[0].length;
    } else if ('+-*/^()%!'.includes(source[index])) {
      tokens.push({ type: source[index] === '(' || source[index] === ')' ? 'paren' : 'operator', value: source[index] });
      index += 1;
    } else {
      throw new Error('Invalid expression');
    }
  }
  return tokens;
}

function factorial(value) {
  if (!Number.isInteger(value) || value < 0 || value > 170) throw new Error('Invalid factorial');
  let result = 1;
  for (let number = 2; number <= value; number += 1) result *= number;
  return result;
}

export function calculate(expression) {
  const tokens = tokenize(expression);
  if (!tokens.length) throw new Error('Enter an expression');

  const output = [];
  const operators = [];
  let expectsValue = true;

  tokens.forEach((token) => {
    if (token.type === 'number') {
      if (!expectsValue) throw new Error('Invalid expression');
      output.push(token);
      expectsValue = false;
      return;
    }
    if (token.type === 'name') {
      if (!expectsValue) throw new Error('Invalid expression');
      if (token.value === 'pi' || token.value === 'π') {
        output.push({ type: 'number', value: Math.PI });
        expectsValue = false;
      } else if (token.value === 'e') {
        output.push({ type: 'number', value: Math.E });
        expectsValue = false;
      } else if (FUNCTIONS[token.value]) {
        operators.push({ type: 'function', value: token.value });
      } else {
        throw new Error('Unknown function');
      }
      return;
    }
    if (token.value === '(') {
      if (!expectsValue) throw new Error('Invalid expression');
      operators.push(token);
      expectsValue = true;
      return;
    }
    if (token.value === ')') {
      if (expectsValue) throw new Error('Invalid expression');
      while (operators.length && operators[operators.length - 1].value !== '(') output.push(operators.pop());
      if (!operators.length) throw new Error('Mismatched brackets');
      operators.pop();
      if (operators.length && operators[operators.length - 1].type === 'function') output.push(operators.pop());
      expectsValue = false;
      return;
    }
    if (token.value === '%' || token.value === '!') {
      if (expectsValue) throw new Error('Invalid expression');
      output.push(token);
      return;
    }

    const operator = expectsValue && (token.value === '+' || token.value === '-') ? `u${token.value}` : token.value;
    if (expectsValue && !operator.startsWith('u')) throw new Error('Invalid expression');
    const precedence = PRECEDENCE[operator];
    if (precedence === undefined) throw new Error('Invalid expression');
    while (!operator.startsWith('u') && operators.length) {
      const top = operators[operators.length - 1];
      if (top.type !== 'operator') break;
      const topPrecedence = PRECEDENCE[top.value];
      const rightAssociative = operator === '^' || operator.startsWith('u');
      if (topPrecedence < precedence || (rightAssociative && topPrecedence === precedence)) break;
      output.push(operators.pop());
    }
    operators.push({ type: 'operator', value: operator });
    expectsValue = true;
  });

  if (expectsValue) throw new Error('Incomplete expression');
  while (operators.length) {
    const operator = operators.pop();
    if (operator.value === '(') throw new Error('Mismatched brackets');
    output.push(operator);
  }

  const stack = [];
  output.forEach((token) => {
    if (token.type === 'number') {
      stack.push(token.value);
    } else if (token.type === 'function') {
      const value = stack.pop();
      if (value === undefined) throw new Error('Invalid expression');
      stack.push(FUNCTIONS[token.value](value));
    } else if (token.value === '%' || token.value === '!') {
      const value = stack.pop();
      if (value === undefined) throw new Error('Invalid expression');
      stack.push(token.value === '%' ? value / 100 : factorial(value));
    } else if (token.value === 'u+' || token.value === 'u-') {
      const value = stack.pop();
      if (value === undefined) throw new Error('Invalid expression');
      stack.push(token.value === 'u-' ? -value : value);
    } else {
      const right = stack.pop();
      const left = stack.pop();
      if (left === undefined || right === undefined) throw new Error('Invalid expression');
      if (token.value === '+') stack.push(left + right);
      if (token.value === '-') stack.push(left - right);
      if (token.value === '*') stack.push(left * right);
      if (token.value === '/') {
        if (right === 0) throw new Error('Cannot divide by zero');
        stack.push(left / right);
      }
      if (token.value === '^') stack.push(left ** right);
    }
  });

  if (stack.length !== 1 || !Number.isFinite(stack[0])) throw new Error('Result is not a finite number');
  return Number(stack[0].toPrecision(12)).toString();
}

export function formatResult(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return String(value);
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 10 }).format(number);
}
