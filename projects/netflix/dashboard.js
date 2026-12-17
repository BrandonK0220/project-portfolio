'use strict';

const filters = document.querySelector('#catalog-filters');
const yearOptions = [...new Set(netflixCatalog.map((row) => row[2]).filter(Boolean))].sort((a, b) => a - b);
for (const name of ['from', 'to']) {
  for (const year of yearOptions) filters.elements[name].add(new Option(year, year));
}

function countLabels(rows, getLabels) {
  const counts = new Map();
  for (const row of rows) {
    for (const label of getLabels(row)) counts.set(label, (counts.get(label) || 0) + 1);
  }
  return [...counts];
}

function topLabels(rows, getLabels) {
  return countLabels(rows, getLabels)
    .sort(([nameA, countA], [nameB, countB]) => countB - countA || nameA.localeCompare(nameB))
    .slice(0, 7);
}

function renderCatalog() {
  const { type, from, to } = Object.fromEntries(new FormData(filters));
  const invalidYears = from && to && Number(from) > Number(to);
  document.querySelector('#catalog-error').textContent = invalidYears ? 'Choose an end year at or after the start year.' : '';
  const rows = invalidYears ? [] : netflixCatalog.filter(([, titleType, addedYear]) => (
    (!type || titleType === type) && (!from || addedYear >= Number(from)) &&
    (!to || (addedYear !== null && addedYear <= Number(to)))
  ));
  const datedAges = rows.filter(([, , added, released]) => added !== null && added >= released)
    .map(([, , added, released]) => added - released);
  const films = rows.filter(([, titleType]) => titleType === 'Movie').length;
  document.querySelector('#title-count').textContent = rows.length.toLocaleString('en-US');
  document.querySelector('#film-share').textContent = rows.length ? `${(100 * films / rows.length).toFixed(1)}%` : '—';
  document.querySelector('#title-age').textContent = datedAges.length
    ? (datedAges.reduce((sum, year) => sum + year, 0) / datedAges.length).toFixed(1) : '—';

  const years = countLabels(rows, ([, , added]) => added === null ? [] : [added]).sort(([a], [b]) => a - b);
  renderBars(document.querySelector('#year-bars'), years);
  renderBars(document.querySelector('#country-bars'), topLabels(rows, ([, , , , , countries]) => countries));
  renderBars(document.querySelector('#rating-bars'), topLabels(rows, ([, , , , rating]) => [rating]));
}

filters.addEventListener('change', renderCatalog);
filters.addEventListener('reset', () => requestAnimationFrame(renderCatalog));
filters.addEventListener('submit', (event) => event.preventDefault());
renderCatalog();
