const WALKING_SPEED_MPS = 1.35;

export function buildAdjacency(nodes, edges, accessibleOnly = false) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const adj = new Map(nodes.map((n) => [n.id, []]));

  for (const edge of edges) {
    if (accessibleOnly && !edge.accessible) continue;
    if (!nodeMap.has(edge.from) || !nodeMap.has(edge.to)) continue;
    adj.get(edge.from).push({ to: edge.to, dist: edge.dist, accessible: edge.accessible, kind: edge.kind || 'walk', note: edge.note });
    adj.get(edge.to).push({ to: edge.from, dist: edge.dist, accessible: edge.accessible, kind: edge.kind || 'walk', note: edge.note });
  }
  return { nodeMap, adj };
}

function heuristic(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const floorPenalty = Math.abs(a.floor - b.floor) * 12;
  return Math.hypot(dx, dy) * 0.2 + floorPenalty;
}

/**
 * Finds shortest path between two campus nodes using A* (or Dijkstra when heuristic disabled).
 */
export function findShortestPath(nodes, edges, startId, goalId, { accessibleOnly = false, algorithm = 'astar' } = {}) {
  const { nodeMap, adj } = buildAdjacency(nodes, edges, accessibleOnly);
  const start = nodeMap.get(startId);
  const goal = nodeMap.get(goalId);
  if (!start || !goal) return null;

  const gScore = new Map([[startId, 0]]);
  const fScore = new Map([[startId, algorithm === 'astar' ? heuristic(start, goal) : 0]]);
  const cameFrom = new Map();
  const open = new Set([startId]);
  const closed = new Set();

  while (open.size > 0) {
    let current = null;
    let bestF = Infinity;
    for (const id of open) {
      const f = fScore.get(id) ?? Infinity;
      if (f < bestF) {
        bestF = f;
        current = id;
      }
    }
    if (current === null) break;

    if (current === goalId) {
      const path = [];
      const steps = [];
      let cur = current;
      while (cameFrom.has(cur)) {
        const prevInfo = cameFrom.get(cur);
        path.unshift(cur);
        steps.unshift({
          from: prevInfo.from,
          to: cur,
          dist: prevInfo.edge.dist,
          kind: prevInfo.edge.kind,
          note: prevInfo.edge.note,
        });
        cur = prevInfo.from;
      }
      path.unshift(startId);
      const totalDistance = gScore.get(goalId) ?? 0;
      return {
        path,
        steps,
        totalDistance,
        estimatedSeconds: Math.round(totalDistance / WALKING_SPEED_MPS),
        accessibleOnly,
        algorithm,
      };
    }

    open.delete(current);
    closed.add(current);

    for (const neighbor of adj.get(current) || []) {
      if (closed.has(neighbor.to)) continue;
      const tentativeG = (gScore.get(current) ?? Infinity) + neighbor.dist;
      if (tentativeG < (gScore.get(neighbor.to) ?? Infinity)) {
        cameFrom.set(neighbor.to, { from: current, edge: neighbor });
        gScore.set(neighbor.to, tentativeG);
        const h = algorithm === 'astar' ? heuristic(nodeMap.get(neighbor.to), goal) : 0;
        fScore.set(neighbor.to, tentativeG + h);
        open.add(neighbor.to);
      }
    }
  }
  return null;
}

export function findNearestEmergencyExit(nodes, edges, startId, accessibleOnly = false) {
  const exits = nodes.filter((n) => n.type === 'exit');
  let best = null;
  for (const exitNode of exits) {
    const res = findShortestPath(nodes, edges, startId, exitNode.id, { accessibleOnly });
    if (res && (!best || res.totalDistance < best.totalDistance)) {
      best = { ...res, exitNode };
    }
  }
  return best;
}

export function searchDirectory(nodes, query) {
  const q = query.trim().toLowerCase();
  if (!q) return nodes;
  return nodes.filter(
    (n) =>
      n.name.toLowerCase().includes(q) ||
      n.building.toLowerCase().includes(q) ||
      n.rooms.some((r) => r.toLowerCase().includes(q))
  );
}
