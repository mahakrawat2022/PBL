import { GRAPH, distance } from "./location";

// 🟢 DIJKSTRA (SHORTEST PATH)
export function dijkstra(start, end) {
  const dist = {};
  const prev = {};
  const visited = new Set();

  Object.keys(GRAPH).forEach(node => {
    dist[node] = Infinity;
    prev[node] = null;
  });

  dist[start] = 0;

  while (true) {
    let closest = null;

    for (let node in dist) {
      if (!visited.has(node) && (closest === null || dist[node] < dist[closest])) {
        closest = node;
      }
    }

    if (closest === null) break;
    if (closest === end) break;

    visited.add(closest);

    GRAPH[closest].connected_to.forEach(neighbor => {
      const d = distance(GRAPH[closest].coords, GRAPH[neighbor].coords);
      const newDist = dist[closest] + d;

      if (newDist < dist[neighbor]) {
        dist[neighbor] = newDist;
        prev[neighbor] = closest;
      }
    });
  }

  const path = [];
  let curr = end;

  while (curr) {
    path.unshift(curr);
    curr = prev[curr];
  }

  return { path, distance: dist[end] };
}

// 🔴 ALL PATHS (DFS)
export function findAllPaths(start, end) {
  const result = [];

  function dfs(node, visited, path, totalDist) {
    if (node === end) {
      result.push({ path: [...path], distance: totalDist });
      return;
    }

    for (let neighbor of GRAPH[node].connected_to) {
      if (!visited.has(neighbor)) {
        const d = distance(GRAPH[node].coords, GRAPH[neighbor].coords);

        visited.add(neighbor);
        path.push(neighbor);

        dfs(neighbor, visited, path, totalDist + d);

        path.pop();
        visited.delete(neighbor);
      }
    }
  }

  dfs(start, new Set([start]), [start], 0);

  return result;
}