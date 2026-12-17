'use strict';

const stockFilters = document.querySelector('#inventory-controls');
const stockWarehouses = [...new Set(stockData.map((row) => row.warehouse))].sort();
for (const name of stockWarehouses) stockFilters.elements.warehouse.add(new Option(name, name));

function renderStock() {
  const { warehouse, status } = Object.fromEntries(new FormData(stockFilters));
  const rows = stockData.filter((item) => (
    (!warehouse || item.warehouse === warehouse) && (!status || item.reorder === Number(status === 'reorder'))
  ));
  document.querySelector('#stock-units').textContent = rows.reduce((total, item) => total + item.on_hand, 0);
  document.querySelector('#stock-positions').textContent = rows.length;
  document.querySelector('#stock-alerts').textContent = rows.filter((item) => item.reorder).length;
  const tbody = document.querySelector('#stock-rows');
  tbody.replaceChildren();
  for (const item of rows) {
    const row = tbody.insertRow();
    const values = [item.warehouse, item.product, item.sku, item.on_hand, item.reorder_point];
    for (const value of values) row.insertCell().textContent = value;
    const flag = row.insertCell();
    flag.textContent = item.reorder ? 'Reorder' : 'In stock';
    if (item.reorder) flag.classList.add('flag');
  }
  if (!rows.length) {
    const cell = tbody.insertRow().insertCell();
    cell.colSpan = 6;
    cell.textContent = 'No stock positions match these filters.';
  }
}

stockFilters.addEventListener('change', renderStock);
stockFilters.addEventListener('submit', (event) => event.preventDefault());
renderStock();
