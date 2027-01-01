Graphs are the backbone of the CUET PG data-structures block — 9 PYQs in 2024–2026, mostly complexity matching, representation properties, and BFS-vs-DFS reasoning. The same handful of facts repeats every year, so mastering traversals, representations and the four classic algorithms (Dijkstra, Bellman-Ford, Prim, Kruskal) converts this into guaranteed marks. This note covers every pattern that has appeared, with full worked traversals — and it explains *why* BFS gives shortest paths while DFS doesn't, why Dijkstra dies on negative edges, and why the two MST algorithms make different greedy bets, because those mechanisms are exactly what the statement-bundle questions probe.

## 1. Terminology You Must Know

A **graph G = (V, E)** is a set of vertices V joined by edges E.

- **Undirected:** edges are unordered pairs (travel both ways). **Directed (digraph):** ordered pairs A→B (one-way).
- **Weighted:** each edge carries a cost. Unweighted graphs treat every edge as cost 1.
- **Degree:** edges touching a vertex; digraphs split into **indegree** and **outdegree**.
- **Handshaking lemma:** Σ deg(v) = 2E for undirected graphs (each edge counted at both ends). In digraphs Σ indeg = Σ outdeg = E.
- **Path:** vertices joined by edges; **cycle:** starts and ends at the same vertex.
- **Connected (undirected):** a path exists between every pair. **Strongly connected (directed):** every vertex reaches every other *following arrow directions*; ignoring directions gives weak connectivity.
- **Complete graph Kₙ:** every pair joined — undirected edges = **n(n−1)/2**, directed = n(n−1).
- **Sparse vs dense:** sparse means E ≪ V² (roughly E ≈ V); dense means E close to V².

> **Remember:** Handshaking gives instant answers: "a graph has 6 vertices each of degree 3 — how many edges?" Σdeg = 18 = 2E → E = 9. Also, the number of odd-degree vertices is always even — so "a graph with 5 odd-degree vertices" is impossible, a neat elimination trick.

## 2. Representations: Matrix vs List

**Adjacency matrix:** a V×V grid; entry [i][j] = 1 (or the weight) if edge i→j exists. **Adjacency list:** an array of V lists; list[i] holds i's neighbours.

| Property | Adjacency matrix | Adjacency list |
|---|---|---|
| Memory | Θ(V²) — **independent of E** | Θ(V + E) — depends on E |
| Edge check (u,v)? | O(1) | O(deg(u)) |
| Scan all neighbours of u | O(V) | O(deg(u)) |
| Full traversal (BFS/DFS) | O(V²) | O(V + E) |
| Best for | **Dense** graphs | **Sparse** graphs |
| Sum of all list lengths | — | E (directed), **2E (undirected)** |

### Worked Example 1 — one graph, both representations
Undirected graph, vertices A B C D E; edges A–B, A–C, B–D, C–D, D–E (V = 5, E = 5):

```text
Adjacency lists:            Adjacency matrix (rows/cols A..E):
A: B, C                       A  B  C  D  E
B: A, D                     A 0  1  1  0  0
C: A, D                     B 1  0  0  1  0
D: B, C, E                  C 1  0  0  1  0
E: D                        D 0  1  1  0  1
                            E 0  0  0  1  0
```

List lengths: 2 + 2 + 2 + 3 + 1 = **10 = 2E** ✓ (each undirected edge stored twice). The matrix uses 25 cells regardless of E; the lists use 5 heads + 10 entries. Make the graph directed instead (A→B, A→C, B→D, C→D, D→E) and the list lengths become 2 + 1 + 1 + 1 + 0 = **5 = E** ✓ — each edge lives in exactly one list, its tail's.

```mermaid
flowchart LR
  A((A)) --- B((B))
  A --- C((C))
  B --- D((D))
  C --- D
  D --- E((E))
```

The list-length fact is a CUET favourite (CUET 2025 Q55, CUET 2026 Q61): each **directed** edge appears in exactly one list → total |E|; each **undirected** edge appears in both endpoints' lists → total 2|E|. Matrix memory is Θ(V²) *no matter how few edges exist* — "matrix memory depends on the number of edges" is **false**. An undirected matrix is also symmetric, so half of it is redundant — another reason lists win for sparse data.

> **Trap:** CUET asks these as multi-statement TRUE/FALSE bundles. Memorize: directed Σlists = E; undirected Σlists = 2E; matrix Θ(V²) fixed; list Θ(V+E) edge-dependent. Dense → matrix; sparse → list (CUET 2026 Q58).

## 3. BFS — Queue, Level Order, Shortest Paths

**Breadth-First Search** explores level by level using a **queue** (CUET 2025 Q51: BFS–Queue, DFS–Stack, heap sort–Priority queue, secondary-storage indexing–B-trees). Mark source visited, enqueue it; repeatedly dequeue u, print u, enqueue each unvisited neighbour (mark visited **at enqueue time** — marking at dequeue time lets a vertex enter the queue twice). Time **O(V+E)** with lists, O(V²) with a matrix; space O(V).

Why the queue gives shortest paths: FIFO order processes all distance-k vertices before any distance-(k+1) vertex, so a vertex's *first* discovery is via a minimum-edge path. The queue is the mechanism that sorts work by distance — swap it for a stack and that guarantee evaporates.

```mermaid
flowchart TD
  S["Mark source visited, enqueue it"] --> Q{Queue empty?}
  Q -->|no| U["Dequeue u, print u"]
  U --> N["For each unvisited neighbour v"]
  N --> M["Mark v visited, set dist(v) = dist(u) + 1, enqueue v"]
  M --> Q
  Q -->|yes| E["Done: vertices printed in distance order"]
```

### Worked Example 2 — BFS and DFS on one graph

Use the graph of Example 1 (adjacency lists alphabetical): A:{B,C}, B:{A,D}, C:{A,D}, D:{B,C,E}, E:{D}.

**BFS from A** (tie-break: neighbours in alphabetical order):
1. Visit A, enqueue B, C.
2. Dequeue B → visit; enqueue D. Queue: C D.
3. Dequeue C → visit; D already discovered.
4. Dequeue D → visit; enqueue E.
5. Dequeue E → visit. Order: **A B C D E**, levels A=0, B,C=1, D=2, E=3.

Shortest path A→E has **3 edges** (A–B–D–E). BFS discovers vertices in non-decreasing distance, so first discovery is via a shortest path — **in unweighted graphs only**. With weights, a 3-edge path can beat a 2-edge path, and BFS's level logic no longer applies — that's Dijkstra's job.

**DFS from A** (alphabetical tie-break): A → B → D → C (D's list: B visited, C new) → C dead-ends, backtrack to D → E. Order: **A B D C E**. DFS uses a **stack** (explicit or the recursion call stack), runs in **O(V+E)**, and *backtracks at dead ends* — that exact wording was CUET 2026 Q53's answer. Notice DFS reached C via A–B–D–C (3 edges) even though A–C is 1 edge: proof by example that DFS distances are not shortest.

> **Trap:** Traversal order depends on the neighbour tie-break rule (alphabetical / numeric / insertion order) — if options differ, check which rule produces each. DFS can reach a vertex along a *longer* path, so it never guarantees shortest distance.

**BFS vs DFS — the most repeated CUET pair** (2025 Q50, Q57):
- BFS **always** finds shortest paths in unweighted graphs; DFS **does not guarantee** it. "Finding minimum distance in an unweighted graph optimally" is *not* a DFS application (CUET 2025 Q50).
- DFS applications: topological sort, strongly connected components (Kosaraju/Tarjan), cycle detection, maze/puzzle solving, path existence.
- BFS applications: unweighted shortest path, level-order traversal, bipartite check, connected components, peer-to-peer neighbour discovery.

## 4. Applications of Traversals

- **Connected components:** each fresh BFS/DFS start from an unvisited vertex = one component. Counting restarts counts components.
- **Cycle detection:** undirected — a visited neighbour that isn't your parent. Directed — a back edge to a vertex currently *on the DFS stack* (grey in the white/grey/black colouring); an edge to an already-finished (black) vertex is a cross/forward edge, not a cycle.
- **Bipartite check:** BFS 2-colouring — alternate colours by level; an edge joining same-coloured vertices fails. Bipartite ⇔ **no odd-length cycle**, because an odd cycle forces two adjacent vertices to share a level parity.
- **Strongly connected components:** Kosaraju — DFS, reverse graph, DFS again in decreasing finish order.

## 5. Topological Sort (DAG Only)

A **topological order** lists vertices so every edge u→v has u before v — the schedule of tasks with prerequisites. Exists **iff the graph is a DAG** (directed acyclic): a cycle would demand each of its vertices precede itself. Two methods, both O(V+E):

1. **DFS method:** push each vertex onto a stack when it *finishes*; pop for the order (CUET 2026 Q57 matched topological sort with DFS). Finishing time works because u finishes after everything it can reach — so reverse-finish order puts prerequisites first.
2. **Kahn's algorithm:** enqueue all indegree-0 vertices; repeatedly remove u, append to order, decrement neighbours' indegrees, enqueue any that hit 0. Fewer than V vertices output → cycle → no order exists (the stuck vertices are exactly those trapped behind the cycle).

### Worked Example 3 — Kahn

DAG: A→C, B→C, B→D, C→D, D→E. Indegrees: A=0, B=0, C=2, D=2, E=1.
1. Queue {A, B}. Take A → C drops to 1. Order: A.
2. Take B → C drops to 0 (enqueue), D drops to 1. Order: A B.
3. Take C → D drops to 0 (enqueue). Order: A B C.
4. Take D → E drops to 0. Order: A B C D.
5. Take E. Final order: **A B C D E** (not unique — B A C D E is equally valid; any indegree-0 vertex may go next).

> **Remember:** Topological sort with adjacency list = O(n+m) — the (D)–(IV) match in CUET 2024 Q64. Kahn uses a queue, DFS a stack; a priority queue only for the lexicographically smallest order.

## 6. Shortest Paths: Dijkstra vs Bellman-Ford

**Dijkstra (greedy):** maintain dist[] (source 0, rest ∞). Repeatedly pick the unvisited vertex with minimum dist, finalize it, and **relax** its edges: if dist[u] + w(u,v) < dist[v], update. Array implementation → **O(V²)**; binary heap → **O((V+E) log V)**. **Fails with negative edges** — a finalized vertex is never revisited even if a later negative edge could improve it. The greedy bet is "the closest unfinished vertex can't get closer via anything farther away", which is true only when all edges add non-negative cost.

```mermaid
flowchart TD
  I["dist[source] = 0, others infinity"] --> P["Pick unfinished vertex u with min dist"]
  P --> F["Finalize u"]
  F --> R["Relax each edge u to v"]
  R --> C{"dist[u] + w < dist[v] ?"}
  C -->|yes| U["dist[v] = dist[u] + w"]
  C -->|no| K["Keep dist[v]"]
  U --> Q{Unfinished vertices left?}
  K --> Q
  Q -->|yes| P
  Q -->|no| D["All distances final (non-negative weights only)"]
```

### Worked Example 4 — Dijkstra

Weighted digraph: A→B 4, A→C 1, C→B 2, B→D 5, C→D 8. Source A.
1. dist: A=0, B=∞, C=∞, D=∞. Pick A (0). Relax: B=4, C=1.
2. Pick C (1). Relax: B = min(4, 1+2) = **3**; D = 1+8 = 9.
3. Pick B (3). Relax: D = min(9, 3+5) = **8**.
4. Pick D (8). Final distances: **A=0, B=3, C=1, D=8**. Note B's path is A–C–B, not the direct edge — relaxation is what discovers the detour that wins.

**Bellman-Ford:** relax **all E edges, V−1 times** (a shortest path has ≤ V−1 edges; each full pass guarantees at least one more edge of every shortest path is "locked in"). **O(V·E)** = O(nm) — CUET 2024 Q64's (A)–(III). Handles **negative edges**; if one extra pass (the V-th) still improves any distance, a **negative-weight cycle** is reachable — you can loop it forever, shrinking cost.

### Worked Example 5 — Bellman-Ford pass
Same digraph, source A: after pass 1 (edges in order A→B, A→C, C→B, B→D, C→D): B=4→(C→B) 3, C=1, D=min(3+5, 1+8)=8. Pass 2 changes nothing → already converged (V−1 = 3 passes allowed, early stop is a standard optimization). Final: 0, 3, 1, 8 — same as Dijkstra, as it must be on non-negative weights.

| Feature | Dijkstra | Bellman-Ford |
|---|---|---|
| Strategy | Greedy | Edge relaxation × (V−1) |
| Time | O(V²) array; O((V+E) log V) heap | O(V·E) |
| Negative edges | ✗ fails | ✓ works |
| Detects negative cycle | ✗ | ✓ (V-th pass) |
| Unweighted graphs | BFS is simpler: O(V+E) | overkill |

> **Trick:** CUET 2024 Q64's matching as one line: Bellman-Ford → O(nm); Dijkstra → O(V²) (array); Prim (heap) → O((V+E) log V); topo sort (list) → O(n+m). "Dijkstra with binary heap" switches the answer to O((V+E) log V).

## 7. Minimum Spanning Tree: Kruskal vs Prim

An **MST** connects all V vertices with exactly **V−1 edges**, no cycles, minimum total weight (undirected, weighted, connected graphs). Total weight is unique; the tree may not be if weights tie. Both algorithms are greedy and both are justified by the **cut property**: the cheapest edge crossing any partition of the vertices is safe to include in some MST — Kruskal applies it to component cuts, Prim to the tree-vs-rest cut.

**Kruskal:** sort edges by weight; scan cheapest-first, accept an edge iff it joins two different components (union-find), reject cycles. Stop at V−1 edges. **O(E log E)** (sorting dominates; union-find is near-linear). Best for **sparse** graphs. Intermediate state is a *forest* that merges into one tree.

**Prim:** grow one tree from any vertex; repeatedly add the cheapest edge from the tree to a non-tree vertex. Array version O(V²) — good for **dense** graphs; heap version **O((V+E) log V)** (CUET 2024 Q64's (C)–(II)). Intermediate state is always a *single connected tree*.

### Worked Example 6 — Kruskal

Undirected weighted graph on A B C D E; edges: A–C 1, B–C 2, A–B 4, B–D 5, D–E 7, C–D 8. Sorted: 1(AC), 2(BC), 4(AB), 5(BD), 7(DE), 8(CD).
1. AC 1 → accept {A,C}.
2. BC 2 → accept {A,B,C}.
3. AB 4 → **reject** (cycle — A and B already in one component).
4. BD 5 → accept {A,B,C,D}.
5. DE 7 → accept — 4 edges = V−1, stop.
MST {AC, BC, BD, DE}, weight **1+2+5+7 = 15**. Prim from A picks the same edges: C(1), B(2), D(5), E(7) — different route to the answer, identical total, as the theory promises.

| Feature | Kruskal | Prim |
|---|---|---|
| Approach | Sort edges + union-find | Grow tree via min crossing edge |
| Time | O(E log E) | O(V²) array / O((V+E) log V) heap |
| Better for | Sparse graphs | Dense graphs |
| Data structure | Disjoint set (union-find) | Priority queue |
| Intermediate state | Forest of trees | Single connected tree |

> **Trap:** Both are **greedy**, both need connected undirected graphs. Dijkstra minimizes distance *from one source*; Prim minimizes *total tree weight* — similar code, different key: Dijkstra's priority is dist[u] + w, Prim's is just w. That one-line difference is a classic assertion-reason setup.

## Shortcut Tricks & Exam Hacks

1. **BFS = Queue = shortest path (unweighted); DFS = Stack = backtracking = topological sort/SCC.** Nearly every CUET graph MCQ reduces to this line.
2. **Σ adjacency-list lengths:** directed E, undirected 2E. Matrix memory Θ(V²) is edge-independent.
3. **Complexity one-liner:** Bellman-Ford O(VE) · Dijkstra O(V²)/O((V+E)log V) · Prim heap O((V+E)log V) · Kruskal O(E log E) · topo sort & BFS/DFS O(V+E).
4. **Negative edges → Bellman-Ford; negative cycle detection → Bellman-Ford's V-th pass.** Dijkstra is out.
5. **Complete graph edges = n(n−1)/2** (undirected); Σdeg = 2E always; odd-degree vertices come in pairs.
6. **Dense → matrix + Prim(array); sparse → list + Kruskal.**
7. **MST has exactly V−1 edges**; if Kruskal accepts fewer, the graph is disconnected.
8. **Topological order exists ⇔ DAG**; Kahn's leftover vertices (indegree never 0) prove a cycle. Order is generally not unique.
9. **BFS marks visited at enqueue**, not dequeue — otherwise duplicates enter the queue.
10. **Prim vs Dijkstra key:** Prim ranks by edge weight w; Dijkstra by accumulated dist + w — same skeleton, different objective.

## FAQ — PYQ Patterns

### Q: Which algorithm matches which complexity — Bellman-Ford, Dijkstra, Prim, topological sort?
Bellman-Ford → O(nm); array-based Dijkstra → O(V²); heap-based Prim → O((V+E) log V); topological sort with adjacency lists → O(n+m). CUET 2024 Q64.

### Q: Which is NOT an application of DFS?
Finding minimum distance in an unweighted graph *optimally* — that needs BFS. DFS does topological sort, strongly connected components and maze solving. CUET 2025 Q50.

### Q: BFS and DFS — who guarantees shortest paths in an unweighted graph?
BFS always does (discovery in increasing distance); DFS does not. CUET 2025 Q57.

### Q: Which statements about adjacency lists and matrices are true?
Directed: sum of list lengths = |E|; undirected: 2|E|. Matrix needs Θ(V²) regardless of |E|; list memory Θ(V+E) is edge-dependent; matrices suit dense graphs. "Matrix memory depends on edge count" is false. CUET 2025 Q55, CUET 2026 Q61.

### Q: Which search backtracks when it hits a dead end?
Depth-first search — deepest along each branch, then backtrack. BFS expands level by level. CUET 2026 Q53.

### Q: Match: MST, topological sort, recursion, AVL trees?
MST → Kruskal; topological sort → DFS; recursion → stack; AVL → height-balanced (CUET 2026 Q57). Companion matching: BFS → shortest paths, sparse graph → adjacency list, collision resolution → open addressing, linked list → self-referential structures (CUET 2026 Q58).

### Q: What data structures do BFS, DFS and heap sort use?
Queue, stack, and a heap acting as a priority queue; secondary-storage file indexing uses B-trees. CUET 2025 Q51.

### Q: How many edges does a complete graph have, and how do degrees check out?
Undirected Kₙ: n(n−1)/2 edges; directed: n(n−1). Handshaking: Σdeg = 2E — e.g. 6 vertices of degree 3 give E = 9, and odd-degree vertex counts must be even.

## Quick Revision Sheet

- Σdeg = 2E; complete undirected graph: n(n−1)/2 edges; odd-degree vertices come in pairs.
- Matrix Θ(V²), edge check O(1), dense graphs; list Θ(V+E), sparse graphs; Σlist lengths E for directed / 2E for undirected.
- BFS: queue, level order, O(V+E), unweighted shortest paths, bipartite check; mark visited at enqueue.
- DFS: stack/recursion, O(V+E), backtracking, topo sort, SCC, cycle detection; distances not shortest.
- Connected: path between all pairs; strongly connected: directed paths both ways for every pair.
- Topological sort: DAG only; Kahn (indegree + queue) or DFS finish-stack; O(V+E); order not unique.
- Dijkstra: greedy, O(V²) or O((V+E)log V), no negative edges.
- Bellman-Ford: O(VE), V−1 relaxation passes, negative edges OK, V-th pass detects negative cycles.
- Kruskal: sort + union-find, O(E log E), sparse, forest→tree; Prim: grow tree, O(V²) dense / heap O((V+E)log V).
- MST: V−1 edges, minimum total weight (unique weight, maybe multiple trees), undirected connected weighted graphs; cut property justifies both greedy algorithms.