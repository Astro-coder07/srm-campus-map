# SRM Campus Map (CampusHub)

An interactive campus navigation and graph-algorithm visualizer built with vanilla HTML, CSS, and modular JavaScript. Explore SRM campus locations, compute optimal walking paths, visualize Minimum Spanning Trees, and locate nearby landmarks using real-time GPS and classic Data Structures & Algorithms.

**Live Demo:** [srmcampusmap.netlify.app](https://srmcampusmap.netlify.app)

---

## Features & DSA Implementations

* **Shortest Path & Graph Traversal**
  * **Dijkstra's Algorithm (`dijkstra.js`):** Computes the shortest weighted path between any two campus buildings using a custom Min-Heap priority queue.
  * **Breadth-First Search (`bfs.js`):** Finds paths with the fewest intermediate stops/edges using a Queue.
  * **Depth-First Search (`dfs.js`):** Explores reachable campus routes and graph connectivity.
* **Minimum Spanning Tree (MST)**
  * **Kruskal's Algorithm (`kruskal.js`):** Connects all campus buildings with minimal total pathway distance by sorting edges and avoiding cycles.
  * **Prim's Algorithm (`prim.js`):** Grows an optimal spanning network starting from a selected campus node.
* **Custom Data Structures & Sorting**
  * **Trie (`trie.js`):** Powers fast prefix-based autocomplete search across campus buildings and facilities.
  * **Min-Heap (`minheap.js`):** Optimizes minimum-distance extraction in Dijkstra's and Prim's algorithms.
  * **Queue (`queue.js`):** Manages level-order node traversal for BFS.
  * **Merge Sort (`mergesort.js`):** Sorts campus locations, distances, and search results in $O(n \log n)$ time.
* **Live GPS Integration (`gps.js`):** Uses the browser Geolocation API to track your real-time position on campus and identify the nearest building.

---

## Project Structure

```text
├── index.html                  # Standalone production entry point
├── README.md                   # Project overview and setup guide
├── CODE_GUIDE.md               # Detailed architecture & algorithm walkthrough
├── start-windows.bat           # One-click local server launcher for Windows
├── start-mac-linux.sh          # One-click local server launcher for macOS/Linux
└── source-code/                # Modular source files
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
