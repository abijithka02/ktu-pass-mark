import { requiredEse } from './calculator.mjs';

const form = document.querySelector('#calculator-form');
const input = document.querySelector('#internal-mark');
const error = document.querySelector('#mark-error');
const result = document.querySelector('#result');

function showError(message) {
  error.textContent = message;
  error.hidden = false;
  input.setAttribute('aria-invalid', 'true');
  result.hidden = true;
}

function clearError() {
  error.textContent = '';
  error.hidden = true;
  input.removeAttribute('aria-invalid');
}

function calculate() {
  const raw = input.value.trim();
  if (raw === '') {
    showError('Enter your internal mark to calculate your target.');
    input.focus();
    return;
  }

  const value = Number(raw);
  if (!Number.isInteger(value) || value < 0 || value > 40) {
    showError('Enter a whole number from 0 to 40.');
    input.focus();
    return;
  }

  const answer = requiredEse(value);
  clearError();
  document.querySelector('#required-mark').textContent = answer.required;
  document.querySelector('#total-needed').textContent = `${answer.forCombined} / 60`;
  document.querySelector('#final-needed').textContent = `${answer.required} / 60`;
  document.querySelector('#result-sentence').textContent = `With ${answer.internalMark}/40 internally, you need at least ${answer.required}/60 in the ESE to meet both passing conditions.`;
  result.hidden = false;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  calculate();
});

input.addEventListener('input', () => {
  clearError();
  result.hidden = true;
});

document.querySelectorAll('[data-example]').forEach((button) => {
  button.addEventListener('click', () => {
    input.value = button.dataset.example;
    calculate();
  });
});
