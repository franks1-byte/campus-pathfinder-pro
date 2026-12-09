import { CAMPUS_EDGES, CAMPUS_NODES } from './campusData.js';
import { findNearestEmergencyExit, findShortestPath, searchDirectory } from './router.js';

const startSelect = document.getElementById('start-select');
const goalSelect = document.getElementById('goal-select');
const algoSelect = document.getElementById('algo-select');
const accessibleToggle = document.getElementById('accessible-toggle');
const exitBtn = document.getElementById('exit-btn');
const mapSvg = document.getElementById('campus-map');
const routeSummary = document.getElementById('route-summary');
const directionsList = document.getElementById('directions-list');
const dirSearch = document.getElementById('dir-search');
const dirList = document.getElementById('dir-list');

let activeFloor = 'all';

function populateSelects() {
  const options = CAMPUS_NODES.map(
    (n) => `<option value="${n.id}">[${n.floor}F] ${n.name}</option>`
  ).join('');
  startSelect.innerHTML = options;
  goalSelect.innerHTML = options;
  startSelect.value = 'main_gate';
  goalSelect.value = 'cs_lab_2f';
}

function renderDirectory() {
  const matches = searchDirectory(CAMPUS_NODES, dirSearch.value);
  dirList.innerHTML = matches
    .map(
      (n) => `
      <div class="dir-item" data-id="${n.id}">
        <strong>[${n.floor}F] ${n.name}</strong> · <span style="color:#38bdf8">${n.building}</span>
        <div class="dir-rooms">${n.rooms.join(' · ')}</div>
      </div>`
    )
    .join('');

  for (const el of dirList.querySelectorAll('.dir-item')) {
    el.addEventListener('click', () => {
      goalSelect.value = el.dataset.id;
      updateRoute();
    });
  }
}

function updateRoute(forcedResult = null) {
  const result =
    forcedResult ||
    findShortestPath(CAMPUS_NODES, CAMPUS_EDGES, startSelect.value, goalSelect.value, {
      accessibleOnly: accessibleToggle.checked,
      algorithm: algoSelect.value,
    });

  if (!result) {
    routeSummary.textContent = 'No accessible route found';
    directionsList.innerHTML = '<li>No valid path under current constraints.</li>';
    renderMap([]);
    return;
  }

  routeSummary.textContent = `${result.totalDistance}m · ~${result.estimatedSeconds}s walk (${result.algorithm.toUpperCase()})`;
  directionsList.innerHTML = result.steps.length
    ? result.steps
        .map((s) => `<li>${s.note} <span style="color:#38bdf8">(${s.dist}m)</span></li>`)
        .join('')
    : '<li>You are already at your destination.</li>';

  renderMap(result.path);
}

function renderMap(pathIds) {
  const nodeMap = new Map(CAMPUS_NODES.map((n) => [n.id, n]));
  const pathEdgeSet = new Set();
  for (let i = 0; i < pathIds.length - 1; i++) {
    pathEdgeSet.add(`${pathIds[i]}->${pathIds[i + 1]}`);
    pathEdgeSet.add(`${pathIds[i + 1]}->${pathIds[i]}`);
  }

  const edgesSvg = CAMPUS_EDGES.map((e) => {
    const a = nodeMap.get(e.from);
    const b = nodeMap.get(e.to);
    if (!a || !b) return '';
    const onRoute = pathEdgeSet.has(`${e.from}->${e.to}`);
    const dim = activeFloor !== 'all' && String(a.floor) !== activeFloor && String(b.floor) !== activeFloor;
    const stroke = onRoute ? '#38bdf8' : e.accessible ? '#334155' : '#f97316';
    const dash = e.accessible ? '' : 'stroke-dasharray="5 4"';
    return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${onRoute ? 4.5 : 2}" ${dash} opacity="${dim ? 0.18 : 1}" />`;
  }).join('');

  const nodesSvg = CAMPUS_NODES.map((n) => {
    const isStart = n.id === startSelect.value;
    const isGoal = n.id === goalSelect.value;
    const inPath = pathIds.includes(n.id);
    const dim = activeFloor !== 'all' && String(n.floor) !== activeFloor;
    const fill = isStart ? '#22c55e' : isGoal ? '#f43f5e' : inPath ? '#38bdf8' : n.floor === 2 ? '#a855f7' : '#475569';
    return `
      <g class="map-node" data-id="${n.id}" style="cursor:pointer" opacity="${dim ? 0.22 : 1}">
        <circle cx="${n.x}" cy="${n.y}" r="${isStart || isGoal ? 13 : 9.5}" fill="${fill}" stroke="#0f172a" stroke-width="2.5" />
        <text x="${n.x}" y="${n.y - 14}" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="600">${n.name}</text>
      </g>`;
  }).join('');

  mapSvg.innerHTML = edgesSvg + nodesSvg;

  for (const g of mapSvg.querySelectorAll('.map-node')) {
    g.addEventListener('click', () => {
      goalSelect.value = g.dataset.id;
      updateRoute();
    });
  }
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeFloor = btn.dataset.floor;
    updateRoute();
  });
});

startSelect.addEventListener('change', () => updateRoute());
goalSelect.addEventListener('change', () => updateRoute());
algoSelect.addEventListener('change', () => updateRoute());
accessibleToggle.addEventListener('change', () => updateRoute());
dirSearch.addEventListener('input', renderDirectory);

exitBtn.addEventListener('click', () => {
  const nearest = findNearestEmergencyExit(
    CAMPUS_NODES,
    CAMPUS_EDGES,
    startSelect.value,
    accessibleToggle.checked
  );
  if (nearest) {
    goalSelect.value = nearest.exitNode.id;
    updateRoute(nearest);
  }
});

populateSelects();
renderDirectory();
updateRoute();
