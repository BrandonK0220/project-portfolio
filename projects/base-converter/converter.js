'use strict';

function convertBase(number, sourceBase, targetBase) {
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (![sourceBase, targetBase].every((base) => Number.isInteger(base) && base >= 2 && base <= 36)) {
    throw new Error('Both bases must be integers from 2 to 36.');
  }
  const input = number.trim();
  if (!/^[+-]?[0-9A-Za-z]{1,128}$/.test(input)) {
    throw new Error('Enter 1–128 digits with an optional leading sign.');
  }
  const negative = input.startsWith('-');
  let magnitude = 0n;
  for (const char of input.replace(/^[+-]/, '').toUpperCase()) {
    const digit = alphabet.indexOf(char);
    if (digit >= sourceBase) throw new Error(`${char} is not a valid digit in base ${sourceBase}.`);
    magnitude = magnitude * BigInt(sourceBase) + BigInt(digit);
  }
  const base = BigInt(targetBase);
  const digits = [];
  while (magnitude > 0n) {
    digits.push(alphabet[Number(magnitude % base)]);
    magnitude /= base;
  }
  return digits.length ? `${negative ? '-' : ''}${digits.reverse().join('')}` : '0';
}

const converterForm = document.querySelector('#base-form');
for (const name of ['from', 'to']) {
  const select = converterForm.elements[name];
  for (let base = 2; base <= 36; base += 1) select.add(new Option(base, base));
  select.value = name === 'from' ? '16' : '10';
}

function renderConversion(event) {
  event?.preventDefault();
  const result = document.querySelector('#base-result');
  const error = document.querySelector('#base-error');
  const input = Object.fromEntries(new FormData(converterForm));
  try {
    result.value = convertBase(input.number, Number(input.from), Number(input.to));
    error.textContent = '';
  } catch (issue) {
    result.value = '';
    error.textContent = issue.message;
  }
}

converterForm.addEventListener('submit', renderConversion);
renderConversion();
