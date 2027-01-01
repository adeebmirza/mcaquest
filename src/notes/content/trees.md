A tree is a hierarchical, non-linear structure of nodes connected by edges with one distinguished **root** and no cycles; binary trees (≤ 2 children per node) are the exam's centre of gravity. CUET has asked 3 tree PYQs (2024–2026) — classifying a tree, heap index arithmetic, and expression trees — and the counting formulas and traversals below underpin the BST/AVL/B-tree questions in the Advanced Trees note. Trees matter because hierarchy buys logarithms: whenever data branches instead of chaining, a search touches one node per *level*, and a binary tree with n nodes can have as few as ⌊log₂n⌋ + 1 levels. Everything in this note flows from that single idea.

## 1. Terminology

- **Root:** the unique top node (no parent). **Leaf:** node with no children (degree 0).
- **Degree of a node:** its number of children; **degree of a tree:** the maximum node degree.
- **Level:** root is at level 0; a child sits one level below its parent. (Some books start at level 1 — check the question's convention.)
- **Depth of a node:** number of edges from root to it. **Height of a tree:** number of **edges** on the longest root-to-leaf path.
- **Sibling:** nodes sharing a parent. **Ancestor/descendant:** any node on the path from the root down to a node / below it.
- A tree with n nodes has exactly **n − 1 edges** — every node except the root contributes exactly one edge from its parent.

> **Remember:** This note uses **height = edge count**, so a single-node tree has height 0 and a 3-level perfect tree has height 2. If a question defines height as the number of levels, every "h" below shifts by 1 — read the definition before plugging in.

## 2. Binary Tree Types

| Type | Condition |
|---|---|
| Full (strict/proper) | every node has **0 or 2** children — never 1 |
| Complete | all levels filled except possibly the last, which is filled **left to right** |
| Perfect | all leaves at the same level, every internal node has 2 children |
| Skewed | every node has only one child — a chain (left-skewed / right-skewed) |
| Balanced | left and right subtree heights differ by ≤ 1 at every node (AVL sense) |

Implications: perfect ⇒ complete and perfect ⇒ full; complete does **not** imply full (it may have one lone left child); full does not imply complete. A quick way to keep them apart: *full* is about **child counts** (0 or 2), *complete* is about **packing order** (left-justified), *perfect* demands **both** plus equal leaf depth. Heaps must be complete (that's what makes array storage gapless); AVL trees must be balanced but need not be complete.

**Classification example (CUET 2024 Q62):** root 105 with left child 165 and right child 125. The BST property demands left < root, but 165 > 105 — so it is neither a BST nor an AVL search tree; it is simply a **binary tree**. Value placement decides BST-ness; shape alone never does.

```mermaid
flowchart TD
  r["105 (root)"] --> l["165 (left child)"]
  r --> rr["125 (right child)"]
  l --> q{"165 > 105: left must be smaller"}
  q --> v["BST property violated"]
  v --> a["Answer: plain binary tree"]
```

## 3. Counting Formulas (Height = Edges, Root at Level 0)

- **Max nodes at level l = 2ˡ.** Level 0: 1, level 1: 2, level 2: 4, level 3: 8. Each level can double the previous one — that is the branching factor at work.
- **Max nodes in a tree of height h = 2ʰ⁺¹ − 1** (sum 1 + 2 + 4 + … + 2ʰ, a geometric series). Height 2 → 7 nodes; height 3 → 15.
- **Min height for n nodes = ⌊log₂n⌋** (equivalently ⌈log₂(n + 1)⌉ − 1) — pack levels fully. n = 10 → ⌊log₂10⌋ = 3.
- **Max height for n nodes = n − 1** — the skewed chain.
- A **perfect** tree of height h has 2ʰ leaves and 2ʰ − 1 internal nodes — in a perfect tree, leaves outnumber internal nodes by exactly one.

### Worked Example 1 — height bounds
n = 100 nodes: minimum height ⌊log₂100⌋ = **6** (levels 0–5 hold 63 nodes, level 6 takes the remaining 37); maximum height **99** (chain). So a binary tree on 100 nodes has height anywhere in [6, 99] — the entire motivation for self-balancing trees is squeezing toward the lower end.

> **Trick:** If height is counted in *levels* (single node = height 1), max nodes = 2ʰ − 1 and min height = ⌈log₂(n + 1)⌉. Options usually differ by exactly one level — spot the convention.

## 4. The Full-Tree Node Relation n₀ = n₂ + 1

Let n₀, n₁, n₂ count nodes with 0, 1, 2 children. Always:

**n = n₀ + n₁ + n₂**, and counting edges two ways (n − 1 edges; each node contributes its child-count): n − 1 = n₁ + 2n₂. Subtracting gives **n₀ = n₂ + 1** — *in any binary tree*, leaves exceed two-child nodes by exactly one. The proof is just double-counting edges: once from the child side (every non-root has one incoming edge), once from the parent side (each node emits its degree).

In a **full** binary tree n₁ = 0, so n = 2n₀ − 1 = 2n₂ + 1 (always odd — a quick elimination filter: any "full binary tree with 20 nodes" option is impossible).

### Worked Example 2
A full binary tree has 15 nodes. Leaves n₀ = (n + 1)/2 = **8**, internal n₂ = 7. Check: 8 = 7 + 1 ✓.

### Worked Example 3
A binary tree has 12 leaves and 5 one-child nodes. Then n₂ = n₀ − 1 = 11, total n = 12 + 5 + 11 = **28**.

## 5. Traversals

Fixed visiting orders (L = left subtree, R = right, N = node itself):

- **Inorder (L N R)** — sorted output on a BST.
- **Preorder (N L R)** — copy/serialize a tree; prefix expression.
- **Postorder (L R N)** — delete/free a tree (children before parent); postfix expression.
- **Level order** — BFS with a queue, level by level.

All are O(n) time; DFS traversals use O(h) stack space, level order O(width) queue space. Each DFS order is the *same recursion* with the "visit" line moved — before both recursive calls (pre), between them (in), or after both (post):

```mermaid
flowchart TD
  V["visit(node)"] --> C{Which order?}
  C -->|preorder| P["Print node, then left, then right"]
  C -->|inorder| I["Left subtree, print node, right subtree"]
  C -->|postorder| Q["Left subtree, right subtree, print node"]
  C -->|level order| B["Queue: dequeue node, enqueue children"]
```

### Worked Example 4 — one tree, all four orders

```text
        A
       / \
      B   C
     / \   \
    D   E   F
```

- **Inorder:** left of A = (D B E), then A, then right of A = (C F) → **D B E A C F**.
- **Preorder:** A, then B D E, then C F → **A B D E C F**.
- **Postorder:** D E B, then F C, then A → **D E B F C A**.
- **Level order:** **A B C D E F**.

> **Trap:** C has only a right child F. Inorder still visits C *before* F (node before right subtree); postorder visits F before C. Single-child nodes are where careless traces go wrong.

## 6. Reconstructing a Tree from Traversals

- **Inorder + preorder → unique tree.** Preorder's first element is the root; locate it in inorder — everything left is the left subtree, everything right the right subtree; recurse on the matching preorder slices.
- **Inorder + postorder → unique tree.** Same idea, but postorder's **last** element is the root.
- **Preorder + postorder → NOT unique** in general: with a single-child node you cannot tell whether the child is left or right (both orders agree). Unique only for full binary trees.

Why inorder is indispensable: pre/post tell you *who the root is*, but only inorder tells you *how the remaining keys split* around it. Without that split, a lone child B under root A could be a left or right child — two different trees with identical pre (A B) and post (B A).

```mermaid
flowchart TD
  S["Given inorder + preorder"] --> R["Root = first key of preorder"]
  R --> F["Find root in inorder"]
  F --> L["Keys left of root = left subtree"]
  F --> G["Keys right of root = right subtree"]
  L --> T["Recurse with matching preorder slices"]
  G --> T
  T --> D["Unique tree rebuilt"]
```

### Worked Example 5 — rebuild from inorder D B E A C F, preorder A B D E C F
1. Preorder starts with **A** → root. Inorder splits: left {D, B, E}, right {C, F}.
2. Left preorder B D E → root **B**; inorder D B E → D left of B, E right.
3. Right preorder C F → root **C**; inorder C F → nothing left, **F right child** of C.

Result: exactly the tree of Example 4. ✓

### Worked Example 6 — rebuild from inorder + postorder
Inorder D B E A F C, postorder D E B F C A: postorder's **last** key A is the root; inorder splits left {D,B,E}, right {F,C}. Right postorder slice F C → last key C is the subtree root; inorder F C puts F to C's *left*. Note how the same key set with a different inorder yields a different shape — inorder is the load-bearing input.

## 7. Binary Search Trees & Expression Trees

**BST property:** for every node, left-subtree keys < node's key < right-subtree keys. Consequence: **inorder traversal of a BST is sorted** — the most-tested BST fact. Search/insert follow one root-leaf path: O(h) — O(log n) balanced, O(n) skewed. Deletion's three cases (leaf; one child; two children → inorder successor) are worked in the Advanced Trees note.

**Expression tree (CUET 2026 Q54):** a tree representing an arithmetic expression — **operands at the leaves, operators at internal nodes**. For (A + B) × C:

```text
      ×
     / \
    +   C
   / \
  A   B
```

Inorder → infix `A + B × C` (parentheses lost — inorder alone can't recover grouping); postorder → postfix `A B + C ×`; preorder → prefix `× + A B C`. The tree *is* the fully-parenthesized structure, which is why post/pre orders need no parentheses.

**Building it from postfix uses a stack:** push operand nodes; on an operator, pop two nodes (first pop = right child, second = left), make them its children, push the new subtree. Trace `A B + C ×`: push A, push B; `+` pops B (right), A (left) → subtree (+, A, B), push it; push C; `×` pops C (right), + (left) → the tree above; one node remains — the root. This mirrors postfix *evaluation* exactly, except the stack carries subtrees instead of numbers.

## 8. Heap Index Arithmetic

A heap is a complete binary tree stored in an array. With **1-based indexing** (CLRS convention, used by CUET 2025 Q62):

- Parent(i) = ⌊i/2⌋, Left(i) = 2i, Right(i) = 2i + 1.

From an index i you can compute parent/left/right — but the **heap size cannot** be derived from i; it is a separately stored attribute. With 0-based indexing: children 2i + 1, 2i + 2; parent ⌊(i − 1)/2⌋. Quick check with 1-based i = 3: parent 1, children 6, 7 — node 3 is the root's right child, and its children sit at the start of level 2 ✓. The arithmetic works *because* completeness leaves no gaps: level-by-level placement makes positions predictable, which is why heaps need no pointers at all.

## 9. Threaded Binary Trees

A binary tree with n nodes has **n + 1 NULL links** (2n links total, n − 1 used by edges). A **threaded** tree reuses those NULLs:

- NULL **left** pointer → **inorder predecessor** (a "thread").
- NULL **right** pointer → **inorder successor**.

**Inorder threading** is done during one inorder walk, remembering the previously visited node; a flag bit per link distinguishes child pointers from threads. Right-threaded trees (only right NULLs used) allow **inorder traversal without a stack or recursion** — follow threads to successors: from a node, go to its right child's leftmost descendant, or just follow the thread if the right link is a thread. Double-threaded trees also support reverse inorder. Explicitly in CUET's 2026 syllabus. The payoff: traversal in O(n) time and **O(1) auxiliary space**, versus O(h) stack space for ordinary recursion.

## 10. General Tree → Binary Tree Conversion

Any general (k-ary) tree converts to a binary tree via the **left-child, right-sibling** rule: left pointer = **first child**; right pointer = **next sibling**. The root's right subtree is empty (no siblings). This is how arbitrary hierarchies (file systems, org charts) are stored with just two pointers per node — the same node layout as a binary tree, reinterpreted.

## 11. Counting Distinct Trees — Catalan Numbers

The number of distinct **BSTs with n distinct keys** (equivalently, distinct binary-tree *shapes* with n nodes) is the Catalan number:

**Cₙ = (2n)! / ((n + 1)! × n!)**

| n | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Cₙ | 1 | 1 | 2 | 5 | 14 | 42 |

With keys {1, 2, 3}: **5** BSTs — each key can root, with the smaller/larger keys split around it: root 1 (2 ways to arrange {2,3} on the right), root 2 (1 way: 1 left, 3 right), root 3 (2 ways on the left) → 2 + 1 + 2 = 5. That decomposition is the Catalan recurrence Cₙ = Σ Cₖ·Cₙ₋₁₋ₖ. If the n nodes are *labelled* but order-free (plain binary trees, not BSTs), multiply by n!: Cₙ × n! — e.g. 3 labelled nodes give 5 × 6 = 30 binary trees.

> **Trap:** "Distinct BSTs with n keys" = Cₙ (sorted order fixes each shape's labelling); "distinct binary trees with n labelled nodes" = Cₙ × n!.

## Shortcut Tricks & Exam Hacks

1. **Left child > root ⇒ not a BST** — one comparison decides (CUET 2024 Q62).
2. **Max nodes: level l → 2ˡ; height h → 2ʰ⁺¹ − 1** (edges convention). Levels convention: 2ʰ − 1.
3. **Leaves = two-child nodes + 1** in every binary tree; full tree with n nodes has (n + 1)/2 leaves and an odd node count.
4. **Inorder of BST = sorted.** If a traversal option isn't sorted, it's not the inorder of that BST.
5. **Root finders:** preorder = first element; postorder = last element; inorder alone never determines the tree.
6. **Pre + post can't rebuild** a tree with single-child nodes — the standard "insufficient pair" answer.
7. **1-based heap: parent ⌊i/2⌋, children 2i, 2i + 1; size is stored, never computed from i.**
8. **Catalan ladder 1, 1, 2, 5, 14, 42** — memorize through C₅; most questions use n ≤ 4.
9. **n nodes ⇒ n − 1 edges ⇒ n + 1 NULL links** — the fact behind threading.
10. **Full ≠ complete ≠ perfect:** child-count rule vs left-packing rule vs both — sort the definitions before answering classification MCQs.

## FAQ — PYQ Patterns

### Q: Root 105, left child 165, right child 125 — what kind of tree is this?
A plain binary tree. BST (hence AVL search tree) requires left < root < right, but 165 > 105 breaks it. CUET 2024 Q62.

### Q: Given heap index i, what can't be computed?
Heap size. Parent(i) = ⌊i/2⌋, Left(i) = 2i, Right(i) = 2i + 1 follow from i (1-based); the element count is stored separately. CUET 2025 Q62.

### Q: What is a tree used to represent arithmetic expressions called?
An expression tree — operators at internal nodes, operands at leaves; inorder = infix, postorder = postfix, preorder = prefix. CUET 2026 Q54.

### Q: How do I rebuild a tree from inorder and preorder?
Preorder's first key is the root; split inorder there into left/right key sets and recurse on matching preorder slices. Inorder + postorder works with postorder's last key as root; pre + post alone is ambiguous for single-child nodes.

### Q: How many distinct BSTs can be made with 3 keys?
C₃ = 5 (ladder: 1, 1, 2, 5, 14, 42 for n = 0…5). With labelled nodes and no ordering rule it is Cₙ × n! instead — 30 for 3 labelled nodes.

### Q: What is a threaded binary tree good for?
It replaces the n + 1 NULL links with inorder predecessor/successor threads, enabling stack-free, recursion-free inorder traversal in O(1) auxiliary space.

### Q: What are the minimum and maximum heights of a binary tree with n nodes?
Minimum ⌊log₂n⌋ (fully packed levels), maximum n − 1 (skewed chain). For n = 100: 6 and 99. Balanced-tree structures exist to keep the height near the minimum.

## Quick Revision Sheet

- n nodes ⇒ n − 1 edges; height = longest root-leaf edge count (single node: h = 0); n + 1 NULL links.
- Max nodes: level l = 2ˡ; height h = 2ʰ⁺¹ − 1; min height ⌊log₂n⌋; max height n − 1.
- Full: 0 or 2 children; complete: last level left-packed; perfect: all leaves same depth; skewed: chain.
- n = n₀ + n₁ + n₂ and n₀ = n₂ + 1; full tree: n = 2n₀ − 1 (odd).
- Inorder LNR, preorder NLR, postorder LRN, level order BFS — all O(n); DFS space O(h).
- Rebuild: inorder + (pre or post) unique; pre + post ambiguous for single-child nodes.
- BST: left < node < right; inorder sorted; ops O(h).
- Expression tree: leaves operands, internal operators; postorder = postfix; build from postfix with a subtree stack.
- Heap 1-based: ⌊i/2⌋, 2i, 2i + 1; 0-based: ⌊(i−1)/2⌋, 2i + 1, 2i + 2; size is stored, not derivable.
- Threaded tree: NULLs → inorder pred/succ, stack-free traversal. General → binary: left = first child, right = next sibling.
- Catalan Cₙ = (2n)!/((n+1)!n!): 1, 1, 2, 5, 14, 42; BSTs with n keys = Cₙ; labelled trees = Cₙ·n!.