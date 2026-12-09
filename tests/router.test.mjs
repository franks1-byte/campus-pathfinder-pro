import assert from 'node:assert/strict';
import test from 'node:test';
import { CAMPUS_EDGES, CAMPUS_NODES } from '../src/campusData.js';
import { findNearestEmergencyExit, findShortestPath, searchDirectory } from '../src/router.js';

test('A* and Dijkstra agree on optimal multi-floor route cost', () => {
  const astar = findShortestPath(CAMPUS_NODES, CAMPUS_EDGES, 'main_gate', 'cs_lab_2f', {
    accessibleOnly: false,
    algorithm: 'astar',
  });
  const dijkstra = findShortestPath(CAMPUS_NODES, CAMPUS_EDGES, 'main_gate', 'cs_lab_2f', {
    accessibleOnly: false,
    algorithm: 'dijkstra',
  });
  assert.ok(astar && dijkstra);
  assert.equal(astar.totalDistance, dijkstra.totalDistance);
  assert.equal(astar.path[0], 'main_gate');
  assert.equal(astar.path.at(-1), 'cs_lab_2f');
});

test('Accessible mode excludes stairs and routes via North Elevator', () => {
  const route = findShortestPath(CAMPUS_NODES, CAMPUS_EDGES, 'eng_lobby', 'robotics_2f', {
    accessibleOnly: true,
  });
  assert.ok(route);
  assert.equal(route.path.includes('sci_stairs'), false);
  assert.equal(route.path.includes('elev_1f'), true);
  assert.equal(route.path.includes('elev_2f'), true);
});

test('findNearestEmergencyExit locates closest campus exit', () => {
  const nearest = findNearestEmergencyExit(CAMPUS_NODES, CAMPUS_EDGES, 'cafeteria', true);
  assert.ok(nearest);
  assert.equal(nearest.exitNode.id, 'main_gate');
});

test('searchDirectory matches room numbers and building names', () => {
  const matches = searchDirectory(CAMPUS_NODES, 'S-208');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].id, 'robotics_2f');
});
