'use strict';

const criteria = ['Data preparation', 'Microsoft integration', 'Visual exploration', 'Reporting'];
const platforms = [
  { name: 'Alteryx', ratings: [5, 3, 2, 2], fit: 'Visual data preparation and repeatable automation.' },
  { name: 'Microsoft Power BI', ratings: [4, 5, 4, 5], fit: 'Microsoft-centered modeling, dashboards, and reporting.' },
  { name: 'Tableau', ratings: [3, 3, 5, 4], fit: 'Interactive visual exploration and presentation.' },
];
const scenarios = {
  reporting: [2, 5, 2, 5],
  preparation: [5, 0, 0, 1],
  visualization: [0, 0, 5, 2],
};

const form = document.querySelector('#platform-form');
const scenario = document.querySelector('#scenario');
const weights = [];

for (const [index, name] of criteria.entries()) {
  const row = document.createElement('div');
  row.className = 'slider-row';
  const label = document.createElement('label');
  label.htmlFor = `priority-${index}`;
  label.textContent = name;
  const input = document.createElement('input');
  input.id = label.htmlFor;
  input.type = 'range';
  input.min = '0';
  input.max = '5';
  const output = document.createElement('output');
  output.setAttribute('for', input.id);
  row.append(label, input, output);
  document.querySelector('#platform-weights').append(row);
  weights.push({ input, output });
}

const heading = document.querySelector('#platform-columns').insertRow();
for (const label of ['Platform', ...criteria, 'Typical use']) {
  const cell = document.createElement('th');
  cell.scope = 'col';
  cell.textContent = label;
  heading.append(cell);
}
for (const platform of platforms) {
  const row = document.querySelector('#platform-scores').insertRow();
  for (const value of [platform.name, ...platform.ratings, platform.fit]) row.insertCell().textContent = value;
}

function renderPlatformScores() {
  const priorities = weights.map(({ input, output }) => {
    output.value = input.value;
    return Number(input.value);
  });
  const total = priorities.reduce((sum, value) => sum + value, 0);
  const note = document.querySelector('#platform-winner');
  const chart = document.querySelector('#platform-ranking');
  if (!total) {
    note.textContent = 'Give at least one criterion a weight to rank the platforms.';
    chart.replaceChildren();
    return;
  }
  const totals = platforms.map(({ name, ratings }) => [
    name, ratings.reduce((sum, rating, index) => sum + rating * priorities[index], 0),
  ]).sort((a, b) => b[1] - a[1]);
  const leaders = totals.filter((row) => row[1] === totals[0][1]).map(([name]) => name);
  note.textContent = leaders.length === 1 ? `Highest score in this exercise: ${leaders[0]}` : `Tied for highest score in this exercise: ${leaders.join(', ')}`;
  renderBars(chart, totals.map(([name, score]) => [name, score / total]), (score) => `${score.toFixed(2)} / 5`);
}

function applyScenario() {
  const selected = scenarios[scenario.value];
  if (selected) weights.forEach(({ input }, index) => { input.value = selected[index]; });
  renderPlatformScores();
}

scenario.addEventListener('change', applyScenario);
form.addEventListener('input', (event) => {
  if (event.target.type === 'range') {
    scenario.value = 'custom';
    renderPlatformScores();
  }
});
form.addEventListener('submit', (event) => event.preventDefault());
applyScenario();
