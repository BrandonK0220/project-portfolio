'use strict';

const githubPagesDomain = /^([a-z0-9-]+)\.github\.io$/i.exec(location.hostname);
if (githubPagesDomain) {
  const repositoryName = location.pathname.split('/').filter(Boolean)[0];
  document.querySelectorAll('[data-repo]').forEach((link) => {
    link.href = `https://github.com/${githubPagesDomain[1]}/${repositoryName}`;
    link.hidden = false;
  });
}

function renderBars(container, rows, format = (value) => value.toLocaleString('en-US')) {
  const maximum = Math.max(1, ...rows.map(([, value]) => value));
  container.replaceChildren(...rows.map(([name, value]) => {
    const item = document.createElement('li');
    item.className = 'bar-row';
    const label = document.createElement('span');
    label.textContent = name;
    const track = document.createElement('div');
    track.className = 'bar-track';
    track.setAttribute('aria-hidden', 'true');
    const fill = document.createElement('div');
    fill.className = 'bar-fill';
    fill.style.width = `${value / maximum * 100}%`;
    track.append(fill);
    const count = document.createElement('strong');
    count.className = 'bar-value';
    count.textContent = format(value);
    item.append(label, track, count);
    return item;
  }));
  if (rows.length === 0) {
    const item = document.createElement('li');
    item.textContent = 'No results for these filters.';
    container.append(item);
  }
}
