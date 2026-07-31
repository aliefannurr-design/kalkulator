let currentInput = '0';
let previousInput = '';
let operator = null;
let resetDisplay = false;

const resultElement = document.getElementById('result');
const historyElement = document.getElementById('history');

function updateDisplay() {
  resultElement.innerText = currentInput;
  if (operator !== null) {
    historyElement.innerText = `${previousInput} ${getOperatorSymbol(operator)}`;
  } else {
    historyElement.innerText = '';
  }
}

function getOperatorSymbol(op) {
  switch (op) {
    case '+': return '+';
    case '-': return '−';
    case '*': return '×';
    case '/': return '÷';
    case '%': return '%';
    default: return '';
  }
}

function appendNumber(number) {
  if (currentInput === '0' || resetDisplay) {
    currentInput = number;
    resetDisplay = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function appendDot() {
  if (resetDisplay) {
    currentInput = '0.';
    resetDisplay = false;
  } else if (!currentInput.includes('.')) {
    currentInput += '.';
  }
  updateDisplay();
}

function appendOperator(op) {
  if (operator !== null && !resetDisplay) {
    calculate();
  }
  previousInput = currentInput;
  operator = op;
  resetDisplay = true;
  updateDisplay();
}

function calculate() {
  if (operator === null || resetDisplay) return;

  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  let result = 0;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      if (current === 0) {
        alert('Tidak dapat membagi dengan nol!');
        clearDisplay();
        return;
      }
      result = prev / current;
      break;
    case '%':
      result = (prev * current) / 100;
      break;
    default:
      return;
  }

  // Pembulatan otomatis untuk menghindari isu presisi desimal JavaScript
  currentInput = Math.round(result * 1e8) / 1e8 + '';
  historyElement.innerText = `${previousInput} ${getOperatorSymbol(operator)} ${current} =`;
  operator = null;
  resetDisplay = true;
  resultElement.innerText = currentInput;
}

function clearDisplay() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  resetDisplay = false;
  updateDisplay();
}

function backspace() {
  if (resetDisplay) return;
  if (currentInput.length === 1) {
    currentInput = '0';
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
}

// Dukungan Input dari Keyboard
document.addEventListener('keydown', (event) => {
  const key = event.key;
  if (!isNaN(key)) appendNumber(key);
  if (key === '.') appendDot();
  if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') appendOperator(key);
  if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculate();
  }
  if (key === 'Backspace') backspace();
  if (key === 'Escape') clearDisplay();
});