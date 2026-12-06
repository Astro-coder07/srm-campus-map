# Campus Hub – Code Guide (for showing the code to the teacher)

The app is identical to https://srmcampusmap.netlify.app. The code is in the `source-code` folder, one file per algorithm / data structure, each with a comment at the top explaining the idea, steps and time complexity.

## Algorithms

| Feature in app | File | Algorithm | Data structure | Time |
|---|---|---|---|---|
| Shortest walk | `source-code/js/algorithms/dijkstra.js` | Dijkstra | Min-heap | O((V+E) log V) |
| Fewest stops | `source-code/js/algorithms/bfs.js` | Breadth-first search | Queue | O(V+E) |
| Explore campus | `source-code/js/algorithms/dfs.js` | Depth-first search | Stack | O(V+E) |
| Cheapest cables: Prim | `source-code/js/algorithms/prim.js` | Prim's MST | Min-heap | O(E log V) |
| Cheapest cables: Kruskal | `source-code/js/algorithms/kruskal.js` | Kruskal's MST | Union-find + merge sort | O(E log E) |

## Data structures and sorting (hand written)

| File | What |
|---|---|
| `source-code/js/structures/minheap.js` | Min-heap / priority queue |
| `source-code/js/structures/trie.js` | Trie for place-name auto-suggest |
| `source-code/js/structures/queue.js` | Bounded queue helper |
| `source-code/js/sorting/mergesort.js` | Merge sort (used by Kruskal) |
| `source-code/js/data.js` | Campus graph: places, positions, roads, adjacency list, hash maps, GPS reference point |

## Live GPS

| File | What |
|---|---|
| `source-code/js/gps.js` | "Use GPS location" (watchPosition live tracking), latitude/longitude to map position, nearest place, "Choose starting point manually" |

## Other files

| File | What |
|---|---|
| `source-code/js/algorithms/helpers.js` | Step recording, path rebuilding, path length |
| `source-code/js/ui/state.js` | Selected algorithm, start/destination, `compute()` |
| `source-code/js/ui/render.js` | Draws map, result tiles, data-structure view |
| `source-code/js/ui/search.js` | Search boxes using the trie |
| `source-code/js/ui/events.js` | Buttons, map clicks, step player, road editor |
| `source-code/js/main.js` | Starts the app |
| `source-code/js/utils.js` | Small helpers |
| `source-code/css/style.css` | All styling |
| `source-code/index.html` | Page layout + script order (runs the same app from the separate files) |
| `index.html` (top level) | The same app as one self-contained file |

## How it works (one minute)

1. `data.js` builds the graph: 13 places (vertices), roads with lengths in metres (weighted edges), stored as an adjacency list.
2. The start comes from live GPS (nearest place) or is chosen manually; the destination is searched or tapped.
3. `compute()` runs the chosen algorithm. It draws nothing: it returns a list of steps (visited places, queue/heap contents, highlighted roads, a message).
4. `render.js` plays those steps back on the map with Next / Back / Play.
