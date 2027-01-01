This note covers the search-tree family — BST, AVL, B / B+ / B* trees, red-black trees and heaps — the heart of CUET's data-structure block (5 PYQs in 2024–2026) and explicitly in the 2026 CUET PG syllabus (AVL, B, B+, B*, threaded trees, hashing). Questions are mostly worst-case complexities, "which structure for databases", and rotation/property identification; the tables and worked splits below cover every pattern that has appeared. The through-line to hold onto: a plain BST is fast *only if it stays shallow*, and every other structure here is a different engineering answer to the question "how do we guarantee shallow?" — AVL by rotations, B/B+ by wide disk-sized nodes, red-black by looser colour rules, heaps by giving up ordering entirely in exchange for perfect shape.

## 1. Binary Search Tree — Operations

**BST property:** left-subtree keys < node < right-subtree keys. **Search:** compare and go left/right — one root-leaf path, O(h). Each comparison discards an entire subtree, which is the tree version of binary search. **Insert:** search until NULL, attach the new node there — also O(h); the new key always becomes a leaf. **Inorder walk prints keys sorted** (CUET 2026 Q62 assertion–reason: both statements true, and the reason — inorder prints left subtree, then root, then right subtree — *correctly explains* why the BST property yields sorted output: every left key prints before the root, every right key after, recursively at every scale).

### Worked Example 1 — search trace
In the tree below, search 60: 60 > 50 → right; 60 < 70 → left; found at depth 2 — three comparisons instead of scanning seven nodes. Search 65: same path ends at NULL after 70's left child 60 has no right child → absent, still one path.

**Deletion — three cases:**

1. **Leaf:** detach it.
2. **One child:** splice — parent adopts the child.
3. **Two children:** replace the key with its **inorder successor** (leftmost node of the right subtree), then delete that successor node (it has at most one child, so case 1/2 applies). The inorder *predecessor* (rightmost of the left subtree) works symmetrically.

Why the successor: it is the *smallest key larger than the deleted one*, so putting it at the vacated spot keeps everything on the left smaller and everything on the right larger — the BST property survives with minimal surgery. And the successor node can't have a left child (it's leftmost), so its own deletion is always an easy case.

```mermaid
flowchart TD
  D["Delete key k at node z"] --> C{How many children?}
  C -->|none| L["Detach z from parent"]
  C -->|one| S["Parent adopts z's only child"]
  C -->|two| F["Find inorder successor: leftmost of right subtree"]
  F --> K["Copy successor key into z"]
  K --> R["Delete successor node (leaf or one child)"]
```

### Worked Example 2 — delete 30
Insert 50, 30, 70, 20, 40, 60, 80:

```text
        50
       /  \
     30    70
    / \   / \
   20 40 60 80
```

Delete 30 (two children): inorder successor = leftmost of right subtree {40} = **40**. Copy 40 into the node, delete original 40 (a leaf). Result: 50 roots 40 (children 20, —) and 70. Inorder stays sorted: 20 40 50 60 70 80 ✓. Using the predecessor instead would copy 20 up and delete the leaf 20 — a different but equally valid BST.

### Worked Example 3 — delete the root
Delete 50 from the original tree: successor = leftmost of right subtree = **60**. Root becomes 60, original 60 (a leaf) removed. Inorder: 20 30 40 50? No — 50 is gone: 20 30 40 60 70 80 ✓. The shape changes but the ordering invariant is untouched.

**Worst case:** a **skewed** BST (insert sorted data) is a chain of height n − 1: search **O(n)** (CUET 2024 Q60), insertion **O(n)** and deletion **O(n)** (CUET 2025 Q52 — answer "O(n) for insertion and O(n) for deletion"). Inserting 10, 20, 30, 40 in order produces exactly this right-leaning chain — the BST has silently degenerated into a linked list. Average on random data: O(log n).

**Which procedure is different? (CUET 2025 Q58):** TREE-MINIMUM, TREE-MAXIMUM and TREE-SUCCESSOR each follow a single path — O(h). **INORDER-WALK visits every node — Θ(n)** — the distinct one. Minimum = keep going left; maximum = keep going right; successor = one step right then leftmost (or climb to the first left-turn ancestor) — all bounded by the height, never by n.

> **Trap:** BST complexities are O(h), *not* automatically O(log n). Only balanced trees guarantee h = O(log n); exams say "worst case" precisely to trigger the skewed O(n) answer.

## 2. AVL Trees — Balance by Rotation

An AVL tree is a BST with **balance factor BF = height(left) − height(right) ∈ {−1, 0, +1}** at every node. After an insertion/deletion, walk up from the affected node; at the first node with BF = ±2, rotate:

| Case | Where inserted | BF pattern | Fix |
|---|---|---|---|
| LL | left subtree of left child | +2, child +1 | single **right** rotation |
| RR | right subtree of right child | −2, child −1 | single **left** rotation |
| LR | right subtree of left child | +2, child −1 | **left** on child, then **right** on node |
| RL | left subtree of right child | −2, child +1 | **right** on child, then **left** on node |

Mnemonic: the case name reads root→child→grandchild direction; **LL/RR need one rotation, LR/RL need two** (double rotation = straighten the "zig-zag" into a line first, then rotate the line). A rotation is just three pointer rewrites — the middle key rises, the outer key sinks, and the middle subtree changes parents — so it is O(1) and preserves inorder order.

```mermaid
flowchart TD
  U["Node with BF = +2 or -2"] --> Q{Insertion path shape?}
  Q -->|"left-left (LL)"| A["Single right rotation at node"]
  Q -->|"right-right (RR)"| B["Single left rotation at node"]
  Q -->|"left-right (LR)"| C["Left rotate child, then right rotate node"]
  Q -->|"right-left (RL)"| D["Right rotate child, then left rotate node"]
  A --> E["Balanced: all BF in -1, 0, +1"]
  B --> E
  C --> E
  D --> E
```

### Worked Example 4 — RR then RL
Insert 10, 20, 30: node 10 has BF −2, right child BF −1 → **RR**, left-rotate at 10 → 20 roots 10 and 30. Insert 10, 30, 20: node 10 BF −2, right child 30 BF +1 → **RL**: right-rotate at 30 (20 up, 30 right), then left-rotate at 10 → 20 roots 10 and 30. Both sequences contain the same keys but exercise different cases — the *insertion order*, not the key set, decides the rotation.

### Worked Example 5 — LR double rotation
Insert 30, 10, 20: node 30 BF +2, left child 10 BF −1 → **LR**. Step 1: left-rotate at 10 → 20 becomes the left child of 30 with 10 as its left child (now an LL line). Step 2: right-rotate at 30 → 20 roots 10 and 30. Inorder throughout: 10, 20, 30 — rotations never disturb sorted order.

**Minimum nodes of AVL height h:** N(h) = N(h−1) + N(h−2) + 1, N(0) = 1, N(1) = 2 (a tallest-possible AVL tree has one subtree of height h−1 and one of h−2 — the worst balance still allowed):

| h | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| N(h) | 1 | 2 | 4 | 7 | 12 | 20 | 33 |

(Fibonacci-like: N(h) = F₍ₕ₊₃₎ − 1.) Inverting gives height ≤ 1.44 log₂(n + 2) − 0.33 = **O(log n)**, so AVL search/insert/delete are all **O(log n) worst case**; rotations themselves are O(1) pointer changes, and an insertion needs at most one (single or double) rotation.

## 3. B-Trees — Balanced for Disk

A **B-tree of order m** is a balanced multiway search tree tuned for disk blocks:

- Each node has **at most m children and m − 1 keys**; keys sorted, child subtrees fall between adjacent keys.
- Every internal node except the root has **at least ⌈m/2⌉ children** (⌈m/2⌉ − 1 keys); the root needs only 2 children if non-leaf.
- **All leaves at the same level** — perfect balance, guaranteed.
- Growth is upward: overflow → **split** the node, promote the median key to the parent (recursively — a B-tree grows taller only when the root splits).

Search/insert/delete: **O(log n)** node visits, each node read = one disk access — the point of making nodes wide. With m = 200 (a realistic disk-block fan-out), a million keys need only about 3 node reads; a binary tree would need ~20. That is why disk structures are multiway, not binary.

```mermaid
flowchart TD
  I["Insert key into leaf"] --> F{"Leaf now has m keys (overflow)?"}
  F -->|no| D["Done: still balanced"]
  F -->|yes| S["Split leaf around median key"]
  S --> P["Promote median to parent"]
  P --> Q{"Parent overflows too?"}
  Q -->|yes| S2["Split parent, promote its median"]
  S2 --> Q
  Q -->|no| E["All leaves remain at same level"]
```

### Worked Example 6 — insert into an order-3 B-tree (max 2 keys)
Insert 10, 20 → node [10, 20]. Insert 5 → [5, 10, 20] overflows → promote median **10**: root [10], leaves [5], [20]. Insert 6 → leaf [5, 6]. Insert 12 → leaf [12, 20]. Insert 30 → [12, 20, 30] overflows → promote **20** to root: root [10, 20], leaves [5, 6], [12], [30]. All leaves still at one level ✓. (Order 3: min ⌈3/2⌉ = 2 children per internal node — satisfied.) One more insert, say 40: leaf [30, 40] fine; then 50 → [30, 40, 50] splits, promoting 40 → root [10, 20, 40] overflows (3 keys > 2) → root splits, median 20 becomes the new root — the tree just grew its second level, upward as promised.

## 4. B+ Trees — the Database Index

A **B+ tree** moves *all* data records (or record pointers) to the **leaves**; internal nodes hold only **separator keys — duplicates of leaf keys** used purely for navigation. Leaves are **linked left-to-right** into a sorted chain.

Consequences:

- **Range queries** ("all keys 20…50") = descend once, then walk the leaf chain — no bouncing through internal nodes. A plain B-tree must do a full inorder dance across levels for the same query.
- Internal nodes hold more keys per disk block (no data payload) → **wider fan-out, shorter tree, fewer disk reads**.
- Every search costs the same root-to-leaf path — uniform performance; in a B-tree a lucky key can be found at an internal node early, but the worst case is what indexes are engineered for.

That is why **B+ trees are the standard database/file-system index** (CUET 2024 Q58: among B+ tree, linked list, queue, stack — answer **B+ tree**). MySQL's InnoDB and most file systems (NTFS, ext4, HFS+) use B+ variants.

**B\* tree** variant: on overflow, first **redistribute to a sibling**; split only when both are full, turning 2 full nodes into 3 nodes each **⅔ full** (vs ½ in B-trees) — denser nodes, fewer splits. **Red-black tree** (one-liner): a BST coloured red/black with black root, no red-red parent-child edge, and equal black counts on all root-leaf paths → height ≤ 2 log₂(n + 1), O(log n) operations with fewer rotations than AVL — the usual choice for language-library maps/sets, where cheaper updates matter more than AVL's slightly tighter height.

## 5. Heaps — Complete Binary Trees in an Array

A **heap** is a **complete binary tree** with the heap-order property: in a **max-heap** every parent ≥ its children (root = maximum); a **min-heap** mirrors it. No left/right ordering — a heap is *not* a BST; you cannot search an arbitrary key faster than O(n), and inorder traversal is meaningless. What you get instead: the extreme element always at the root, and perfect shape.

Stored level-by-level in an array, **0-based**: children of i at **2i + 1, 2i + 2**; parent at **⌊(i − 1)/2⌋**. (1-based, as in CLRS/CUET: 2i, 2i + 1, ⌊i/2⌋.) Completeness guarantees height ⌊log₂n⌋ and zero pointer overhead.

- **Insert:** append at the next free slot, **bubble up** (swap with parent while larger) — O(log n).
- **Delete-max:** move the last element to the root, shrink size, **heapify down** (swap with the larger child while smaller) — O(log n). The last element is used because removing it is the only deletion that preserves completeness.
- **Build-heap:** heapify all internal nodes bottom-up, from index ⌊n/2⌋ − 1 down to 0 — **O(n)**, not O(n log n), because most nodes are near the leaves and sift down only a little.
- **Heapsort:** build-heap + n delete-maxes → O(n log n), in place, no worst-case blowup (unlike quick sort's O(n²)).

### Worked Example 7 — insert 15 into max-heap [20, 12, 18, 8, 10]
Append: [20, 12, 18, 8, 10, **15**] at index 5; parent index ⌊(5−1)/2⌋ = 2 holds 18 ≥ 15 → stop. One comparison, heap stays [20, 12, 18, 8, 10, 15]. If we'd inserted 25: 25 > 18 → swap; 25 > 20 → swap → [25, 12, 20, 8, 10, 18].

### Worked Example 8 — delete-max on [20, 12, 18, 8, 10]
Return 20; move last element 10 to root: [10, 12, 18, 8]; heapify down: larger child of 10 is 18 → swap → [18, 12, 10, 8]; 10 now a leaf → stop. Two levels touched, O(log n) ✓.

Heaps implement **priority queues** (insert and delete-max both O(log n), peek O(1)) — the array/linked-list alternatives cost O(n) for one of the two operations.

## 6. Comparison Table

| Structure | Search | Insert | Delete | Balance guarantee | Typical use |
|---|---|---|---|---|---|
| BST | O(h): O(log n) avg, **O(n)** worst | same | same | none | ordered maps (with random data) |
| AVL | O(log n) | O(log n) | O(log n) | BF ∈ {−1, 0, 1} | in-memory lookup-heavy sets |
| B-tree (order m) | O(log n) | O(log n) | O(log n) | all leaves same level | disk indexes, file systems |
| B+ tree | O(log n) | O(log n) | O(log n) | same + linked leaves | **database indexes, ranges** |
| Red-black | O(log n) | O(log n) | O(log n) | black-height equal | language libraries (map/set) |
| Heap | O(n) (no order) | O(log n) | O(log n) delete-max | complete shape | priority queue, heapsort |

> **Remember:** Heaps are for *priority* access (max/min), search trees are for *ordered* access. "Find arbitrary key fast" → BST family; "repeatedly take the biggest" → heap; "on disk with range scans" → B+.

## Shortcut Tricks & Exam Hacks

1. **"Worst case" + BST = O(n)** for search, insert *and* delete — the skewed chain (CUET 2024 Q60, 2025 Q52).
2. **INORDER-WALK is Θ(n)**; minimum/maximum/successor are O(h) — the odd one out is always the walk (CUET 2025 Q58).
3. **Inorder of BST = sorted**, *because* inorder prints left, root, right — assertion-reason pairs both true with R explaining A (CUET 2026 Q62).
4. **Database index → B+ tree**, every time; the linked leaves are the giveaway for range queries.
5. **AVL rotation picker:** same-direction pair (LL/RR) → one rotation; zig-zag (LR/RL) → two, child first.
6. **AVL min nodes: 1, 2, 4, 7, 12, 20, 33** — each = previous two + 1.
7. **B-tree order m:** ≤ m children, ≤ m − 1 keys, ≥ ⌈m/2⌉ children (non-root); all leaves level-equal; splits promote the median; trees grow only at the root.
8. **Heap indices (0-based): 2i + 1, 2i + 2, ⌊(i − 1)/2⌋**; build-heap O(n); insert/delete O(log n).
9. **Two-child BST deletion → inorder successor** = leftmost of right subtree (or predecessor = rightmost of left); the successor never has a left child.
10. **AVL = strict balance, more rotations; red-black = loose balance, fewer rotations** — lookup-heavy → AVL, update-heavy → red-black.

## FAQ — PYQ Patterns

### Q: Which data structure is most appropriate for implementing a database?
B+ tree — balanced disk-sized nodes give O(log n) search/insert, all data sits at linked leaves, and range queries walk the leaf chain. Lists, queues and stacks have no ordered search. CUET 2024 Q58.

### Q: Worst-case search time in a completely skewed BST with n elements?
O(n). The tree degenerates into a chain of height n − 1, so a search may touch every node. CUET 2024 Q60.

### Q: Worst-case complexity of insertion and deletion in a BST?
O(n) for both — each follows a root-leaf path, which is length n in a skewed tree. Only self-balancing trees (AVL, red-black, B/B+) guarantee O(log n). CUET 2025 Q52.

### Q: Which BST procedure has a different running time: successor, maximum, inorder-walk, minimum?
INORDER-WALK: Θ(n) because it prints all nodes; the other three follow one path in O(h). CUET 2025 Q58.

### Q: Assertion: BST property lets an inorder walk print keys sorted. Reason: inorder prints the root between its left and right subtrees. Evaluate.
Both correct, and R explains A: left keys < root < right keys, printed left-root-right, yields ascending order globally by recursion. CUET 2026 Q62.

### Q: When do I use a double rotation in an AVL tree?
When the insertion is a zig-zag: right subtree of the left child (LR) or left subtree of the right child (RL). Rotate the child toward the grandchild first, then rotate the unbalanced node the opposite way.

### Q: Why is build-heap O(n) when n inserts would be O(n log n)?
Bottom-up heapifying sifts each node *down* by its height; most nodes are leaves/near-leaves with tiny heights, and Σ (nodes at height k) × k over a complete tree telescopes to O(n). Inserts bubble *up*, and most nodes are far from the root — the opposite cost profile.

### Q: How does a B-tree stay balanced without rotations?
It never lets a node get too empty or too full: overflow splits and promotes the median upward, underflow borrows from a sibling or merges. Since height changes only when the root splits, all leaves are always at the same level.

## Quick Revision Sheet

- BST: left < node < right; inorder sorted; ops O(h); skewed worst O(n) for search/insert/delete.
- Delete two-child node: copy inorder successor (leftmost of right subtree), delete it; predecessor works too.
- Min/max/successor O(h); inorder-walk Θ(n).
- AVL: BF = hL − hR ∈ {−1, 0, +1}; LL→right, RR→left, LR→left-then-right, RL→right-then-left; rotations O(1).
- AVL min nodes N(h) = N(h−1) + N(h−2) + 1: 1, 2, 4, 7, 12, 20, 33; height ≈ 1.44 log₂n.
- B-tree order m: ≤ m children / m − 1 keys; ≥ ⌈m/2⌉ children; all leaves same level; split promotes median.
- B+: keys duplicated internally, data only at linked leaves → range queries → DB indexes.
- B*: sibling redistribution, nodes ⅔ full. Red-black: black root, no red-red, equal black paths; height ≤ 2 log₂(n+1).
- Heap: complete tree; 0-based children 2i+1/2i+2, parent ⌊(i−1)/2⌋; bubble-up insert, heapify-down delete.
- Build-heap O(n); heap ops O(log n); heapsort O(n log n) in place; heap = priority queue, not a search tree.