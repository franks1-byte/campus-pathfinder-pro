# Campus Pathfinder Pro

An interactive **School Campus Navigator** featuring A* and Dijkstra shortest-path routing across multi-floor campus buildings, wheelchair-accessible filtering, room directory search, and nearest emergency exit routing.

## Key Features
- **A* & Dijkstra Routing Engine**: Weighted multi-floor graph supporting distance optimization, walking-time estimates, and step-by-step turn-by-turn directions.
- **Wheelchair-Accessible Mode**: Filters out stairways automatically and routes via elevators and ramps.
- **Emergency Exit Routing**: Computes the shortest safe path from any selected room or node to the nearest campus exit.
- **Interactive Multi-Floor SVG Map**: Click nodes directly on the map or search rooms by building, floor, or department.

## Verification

```bash
npm run test
npm run build
```
