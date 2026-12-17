'use strict';

// Consolidated Statements of Income, fiscal 2025 Form 10-K, USD millions.
const results = [
  { year: 2023, revenue: 45754, income: 11311 },
  { year: 2024, revenue: 47061, income: 9992 },
  { year: 2025, revenue: 47941, income: 13762 },
].map((row) => ({ ...row, margin: row.income / row.revenue * 100 }));

const billions = (millions) => `$${(millions / 1000).toFixed(2)}B`;
const percentage = (value) => `${value.toFixed(1)}%`;

for (const row of results) {
  const element = document.querySelector('#financial-table').insertRow();
  for (const value of [row.year, billions(row.revenue), billions(row.income), percentage(row.margin)]) {
    element.insertCell().textContent = value;
  }
}

const metric = document.querySelector('#financial-metric');
function updateFinancials() {
  const key = metric.value;
  const rows = results.map((row) => [row.year, row[key]]);
  renderBars(document.querySelector('#financial-bars'), rows, key === 'margin' ? percentage : billions);
}

metric.addEventListener('change', updateFinancials);
updateFinancials();
