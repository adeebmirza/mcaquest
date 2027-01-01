An array is a fixed-size, ordered collection of elements of the **same data type** stored in **contiguous memory locations** — the most fundamental linear data structure, and the base on which stacks, queues, heaps and matrices are built. CUET has asked direct array questions (1 PYQ on index-set length), and array facts also appear inside JMI's data-structure questions. Almost every array question is either an address-arithmetic numerical or a one-line property check, so the formulas below are worth memorizing exactly. This note teaches the *why* behind each formula — once you understand that an address is just "base + how many elements to skip × element size", you can re-derive every row-major/column-major variant under exam pressure instead of relying on memory.

## 1. What an Array Is

An array `A` of n elements stores A[0], A[1], …, A[n−1] back-to-back in memory. Because every element has the same size w (bytes), the address of any element is computable in one multiplication and one addition — this is why array indexing is **O(1) random access**. The CPU never walks through earlier elements; it *calculates* where element i must live. No other basic structure offers this: a linked list must follow i pointers to reach node i, which is exactly the trade-off tested in comparison questions.

Key properties:

- **Homogeneous:** all elements share one data type (int, float, char…). Homogeneity is what makes the single size w valid for every element — a mixed-type collection could not use one formula.
- **Contiguous:** element i sits immediately before element i+1 in memory. This also gives arrays excellent **cache locality**: reading A[0] pulls A[1], A[2], … into the cache line for free.
- **Fixed size:** a static array's size is decided at compile time; you cannot grow it at run time. JMI 2024 Q78 tested exactly this — the correct statement was "users can only allocate the memory at the compile time" (dynamic run-time allocation needs `malloc`, i.e., a pointer-based array, and arrays are *linear*, not non-linear).
- **Index set:** indices run from a lower bound L to an upper bound U. The number of elements is **U − L + 1**. Indices 1…10 give 10 − 1 + 1 = 10 elements (CUET 2026 Q63).

```mermaid
flowchart LR
  subgraph Memory["Contiguous memory, int = 4 bytes"]
    a0["A[0] at 1000"] --> a1["A[1] at 1004"]
    a1 --> a2["A[2] at 1008"]
    a2 --> a3["A[3] at 1012"]
    a3 --> a4["... A[i] at 1000 + 4i"]
  end
```

> **Trap:** The element-count formula is Upper − Lower **+ 1**, not − 1. The "+1" counts both endpoints: the fence-post idea — 10 fence posts need only 9 gaps, so gaps (U − L) undercount posts by one. Options in CUET differ only in that sign.

## 2. Address of an Element in a 1D Array

If the array starts at address **Base** and each element occupies **w** bytes:

**Address(A[i]) = Base + (i − L) × w**, where L is the lower bound.

Read it as a sentence: "to reach element i, skip the (i − L) elements that come before it, each w bytes wide, starting from Base." For the usual C convention L = 0 this reduces to the famous **Base + i × w**. The subtraction of L exists because the *first* element must sit exactly at Base — plugging i = L must zero out the offset.

```mermaid
flowchart TD
  S["Given: Base, w, bounds L to U, target i"] --> C["Count elements before i: offset = i - L"]
  C --> M["Bytes to skip = offset x w"]
  M --> A["Address = Base + offset x w"]
  A --> V{"Check: i = L gives Base?"}
  V -->|yes| OK["Formula applied correctly"]
  V -->|no| F["You forgot to subtract L"]
```

### Worked Example 1 — zero-based
`int A[10]` starts at address 1000, int = 4 bytes. Address of A[6] = 1000 + 6 × 4 = **1024**. Sanity check: A[0] = 1000 ✓, and the last element A[9] = 1036, so the array occupies bytes 1000–1039, exactly 40 bytes = 10 × 4 ✓.

### Worked Example 2 — non-zero lower bound
An array A[3…12] of 2-byte elements starts at 2000. Number of elements = 12 − 3 + 1 = **10**. Address of A[7] = 2000 + (7 − 3) × 2 = 2000 + 8 = **2008**. A careless "Base + i × w" would give 2014 — off by L × w = 6 bytes, which is precisely the distractor examiners plant.

### Worked Example 3 — negative lower bound
A[−5…10] of 4-byte elements, Base = 3000. Count = 10 − (−5) + 1 = **16 elements**. Address of A[0] = 3000 + (0 − (−5)) × 4 = 3000 + 20 = **3020** — element 0 is the *sixth* cell, not the first. Address of A[−5] = 3000 + 0 = 3000 ✓. Negative bounds feel exotic but the formula never changes; only the arithmetic of "i − L" does.

> **Remember:** Always subtract the lower bound first. Forgetting "− L" is the single most common mistake in address numericals with bounds like A[−5…10] or A[1…10].

## 3. Two-Dimensional Arrays: Row-Major vs Column-Major

A 2D array A with rows Lr…Ur and columns Lc…Uc has Nr = Ur − Lr + 1 rows and Nc = Uc − Lc + 1 columns. Memory is linear, so the matrix must be **flattened** — and there are exactly two natural ways to do it:

- **Row-major (C, C++, Python/NumPy default):** store row 0 completely, then row 1, … The *column* index varies fastest.
- **Column-major (Fortran, MATLAB):** store column 0 completely, then column 1, … The *row* index varies fastest.

**Row-major:** Addr(A[i][j]) = Base + w × [ (i − Lr) × Nc + (j − Lc) ]

**Column-major:** Addr(A[i][j]) = Base + w × [ (j − Lc) × Nr + (i − Lr) ]

Read them as: "skip whole rows (or columns) before mine, then skip elements within my row (or column)." In row-major you skip (i − Lr) complete rows of **Nc** elements each; in column-major you skip (j − Lc) complete columns of **Nr** elements each. Mixing up which count multiplies which offset is the classic error — the diagram below fixes it visually for a 2×3 matrix (Nr = 2, Nc = 3, zero-based):

```mermaid
flowchart TD
  subgraph RM["Row-major: row 0 then row 1"]
    r0["a00"] --> r1["a01"] --> r2["a02"] --> r3["a10"] --> r4["a11"] --> r5["a12"]
  end
  subgraph CM["Column-major: col 0, col 1, col 2"]
    c0["a00"] --> c1["a10"] --> c2["a01"] --> c3["a11"] --> c4["a02"] --> c5["a12"]
  end
```

Notice a00 is first in both orders and a12 is last in both — the *interior* elements are what shuffle. For a square matrix accessed on the diagonal (i = j), both formulas even give the same address; differences appear only off-diagonal.

### Worked Example 4 — both orders on one matrix
A[1…4][1…5] (Nr = 4, Nc = 5), Base = 1000, w = 2 bytes. Find A[3][4].

- Row-major: 1000 + 2 × [(3 − 1) × 5 + (4 − 1)] = 1000 + 2 × [10 + 3] = 1000 + 26 = **1026**.
- Column-major: 1000 + 2 × [(4 − 1) × 4 + (3 − 1)] = 1000 + 2 × [12 + 2] = 1000 + 28 = **1028**.

### Worked Example 5 — non-zero lower bounds on both axes
A[2…5][3…7] (Nr = 4, Nc = 5), Base = 500, w = 4. Find A[4][6].

- Row-major: 500 + 4 × [(4 − 2) × 5 + (6 − 3)] = 500 + 4 × 13 = **552**.
- Column-major: 500 + 4 × [(6 − 3) × 4 + (4 − 2)] = 500 + 4 × 14 = **556**.

Verify with the first element A[2][3]: row-major gives 500 + 4 × [0 × 5 + 0] = 500 ✓; column-major gives 500 + 4 × [0 × 4 + 0] = 500 ✓.

**3D arrays** extend the same idea: for A[d1][d2][d3], row-major address = Base + w × [i × (d2 × d3) + j × d3 + k] (zero-based) — the last index varies fastest, each earlier index skips whole "planes" or "rows" of the later dimensions. Worked micro-example: A[2][3][4], w = 2, Base = 100, find A[1][2][3]: offset = 1 × 12 + 2 × 4 + 3 = 23 elements → 100 + 46 = **146**. Exams rarely go beyond stating the pattern, but the plane-skipping logic is identical to 2D.

> **Trick:** Sanity-check with the *first* element: plugging i = Lr, j = Lc must give exactly Base in both formulas. If it doesn't, you've swapped Nr and Nc.

## 4. Cost of Insertion and Deletion

Contiguity is a double-edged sword: to keep elements packed, inserting or deleting in the middle forces **shifting**. The picture to hold in your head: making room at position k means every element from k onward slides one slot, like books on a full shelf.

| Operation | Work needed | Complexity |
|---|---|---|
| Access A[i] | one address computation | O(1) |
| Insert at end (space free) | write one cell | O(1) |
| Insert at position k (1-based, n elements) | shift n − k + 1 elements right | O(n) |
| Delete at position k | shift n − k elements left | O(n) |
| Search (unsorted) | scan | O(n) |
| Search (sorted, binary search) | halve repeatedly | O(log n) |

### Worked Example 6 — counting the shifts
Array [10, 20, 30, 40, 50] (n = 5). Insert 25 at position 3 (1-based): elements 30, 40, 50 shift right — n − k + 1 = 5 − 3 + 1 = **3 shifts**, giving [10, 20, 25, 30, 40, 50]. Delete position 2 (value 20): elements 30, 40, 50 shift left — n − k = **3 shifts**. Inserting at the front shifts all n elements (worst case); on average n/2 shift — still O(n). This shift cost is precisely the weakness linked lists remove: a list splices a node with two pointer writes and zero data movement.

**Dynamic arrays** (C's `malloc`/`realloc`, C++ `vector`, Java `ArrayList`) grow by allocating a bigger block and copying — an occasional O(n) resize, but *amortized* O(1) append if capacity doubles each time. A static array cannot do any of this: its size is baked in at compile time (JMI 2024 Q78).

## 5. Sparse Matrices

A **sparse matrix** is one where most entries are zero (rule of thumb: non-zeros ≪ total cells). Storing every zero wastes both memory and scan time — a 1000×1000 matrix with 500 non-zeros would spend 99.95% of its million cells on zeros.

**Triples (3-tuple) representation:** store only non-zero entries as (row, column, value), plus one **header row** giving (number of rows, number of columns, number of non-zeros t). Total storage = **3 × (t + 1)** cells instead of m × n.

### Worked Example 7
A 5 × 6 matrix (30 cells) has 4 non-zeros: 7 at (1,2), 3 at (2,5), 9 at (4,1), 5 at (5,6).

| Row | Col | Value |
|---|---|---|
| 5 | 6 | 4 |
| 1 | 2 | 7 |
| 2 | 5 | 3 |
| 4 | 1 | 9 |
| 5 | 6 | 5 |

Storage: 3 × 5 = **15 cells vs 30** — half the memory, and it shrinks further as the matrix grows sparser. Break-even: triples win only when 3(t + 1) < m × n, i.e. roughly when fewer than a third of the cells are non-zero.

**Transpose:** swap the row and column of every triple, keep the header's (m, n, t) as (n, m, t), then reorder triples by the new row index. Element (1,2,7) becomes (2,1,7). Naively scanning columns takes O(n × t); the **fast transpose** runs in **O(n + t)** in two passes:

1. **Count** how many triples sit in each column c → count[c].
2. **Prefix-sum** the counts to get each column's starting position in the output: start[0] = 0, start[c] = start[c−1] + count[c−1].
3. **Place** each triple once at start[its column], incrementing that position.

For Example 7: columns of the triples are 2, 5, 1, 6 → counts (col 1…6) = 1,1,0,0,1,1 → starts = 0,1,2,2,2,3. Triple (1,2,7) has column 2 → output slot 1; (4,1,9) has column 1 → slot 0; and so on — each triple moved exactly once, no repeated column scans.

> **Remember:** Sparse storage wins only when 3(t + 1) < m × n. For a dense matrix the triples form actually uses *more* space (3 cells per element instead of 1).

## 6. Strings as Character Arrays

In C, a string is a `char` array terminated by the null character **`\0`** (ASCII 0). `"MCA"` needs **4 bytes**: 'M', 'C', 'A', '\0'. The terminator exists because C stores no length field — every string function discovers the end by scanning for `\0`.

- **Length** (what `strlen` returns) = number of characters before `\0` → 3 for "MCA"; computed by scanning, **O(n)**.
- **Size** (what `sizeof` returns) = allocated array bytes → 4 here (or more, e.g. `char s[20] = "MCA"` has size 20, length 3); known at compile time, O(1).

| String operation | How it works | Complexity |
|---|---|---|
| Length (strlen) | scan until `\0` | O(n) |
| Copy (strcpy) | copy chars + terminator | O(n) |
| Concatenate (strcat) | find end of first, append second | O(n + m) |
| Compare (strcmp) | char-by-char until difference | O(min(n, m)) |
| Access s[i] | array indexing | O(1) |

### Worked Example 8 — sizeof vs strlen
`char s[20] = "MCA";` → `sizeof(s)` = **20** (the declared array), `strlen(s)` = **3** (chars before `\0`). `char t[] = "MCA";` → `sizeof(t)` = **4** (compiler sizes it to fit, terminator included), `strlen(t)` = 3. And `strlen("a\0b")` = **1** — the scan stops at the first `\0`, even though the literal occupies 4 bytes.

> **Trap:** Forgetting the `\0` slot: copying a length-n string into an n-byte array overflows by one. Also, `strlen` is O(n), *not* O(1) — C does not store the length anywhere.

## 7. Arrays vs Linked Lists

| Feature | Array | Linked List |
|---|---|---|
| Memory layout | contiguous | scattered nodes |
| Random access A[i] | O(1) | O(n) traversal |
| Insert/delete at front | O(n) shifting | O(1) pointer change |
| Size | fixed at compile time (static) | grows/shrinks at run time |
| Memory overhead | none per element | one (or two) pointers per node |
| Cache locality | excellent (sequential) | poor (pointer chasing) |
| Binary search | possible if sorted | not practical |

Use arrays for lookup-heavy, size-known data; linked lists for frequent insert/delete with unknown size. The deeper reason binary search fails on lists: each "look at the middle" step itself costs O(n) without random access, destroying the log n halving advantage. And a list can exploit *fragmented* free memory — it never needs one big contiguous block, which matters when large allocations fail.

## Shortcut Tricks & Exam Hacks

1. **Element count = U − L + 1.** Both endpoints count (CUET 2026 Q63).
2. **1D address = Base + (i − L) × w.** Subtract the lower bound before multiplying.
3. **Row-major: rows first — multiply the row offset by Nc.** Column-major: multiply the column offset by Nr. Chant: "row-major skips rows of width Nc".
4. **Check formulas at the first element** — must return Base exactly.
5. **Middle insert/delete = O(n)** because of shifting; access is always O(1). Shift counts: insert at k shifts n − k + 1; delete at k shifts n − k.
6. **Sparse triples cost 3(t + 1)** including the header (m, n, t); transpose = swap row/col + re-sort; fast transpose O(n + t).
7. **String size = length + 1** for `\0`; strlen is O(n), sizeof is compile-time.
8. **Static arrays: compile-time size, linear structure, homogeneous type** — the three facts JMI's array statement question turns on.
9. **Negative bounds change nothing:** offset is still i − L; with L = −5, element 0 sits 5 cells in.

## FAQ — PYQ Patterns

### Q: How do I get the number of elements from an array's index bounds?
Upper bound − Lower bound + 1. Indices 1 to 10 give 10 − 1 + 1 = 10 elements; the distractors flip signs or drop the +1. CUET 2026 Q63.

### Q: Which statement about arrays is correct — run-time or compile-time allocation?
A (static) array's memory is allocated at compile time; its size cannot change afterwards. Arrays are linear and homogeneous, so any option calling them "non-linear" is wrong. JMI 2024 Q78.

### Q: How do I compute the address of A[i][j] in row-major and column-major order?
Row-major: Base + w × [(i − Lr) × Nc + (j − Lc)]; column-major: Base + w × [(j − Lc) × Nr + (i − Lr)]. For A[1…4][1…5], Base 1000, w = 2, A[3][4] is 1026 row-major and 1028 column-major. A standard NIMCET/CUET-style numerical — plug in carefully and verify the first element returns Base.

### Q: Why store a sparse matrix as triples, and how is it transposed?
Only t non-zeros plus a header are stored: 3(t + 1) cells vs m × n. Transpose by swapping each triple's row and column and reordering by the new row; fast transpose counts per column, prefix-sums the starting positions and places each triple once — O(n + t).

### Q: What is the difference between the length and the size of a string?
Length counts characters before `\0` (strlen, O(n)); size is the allocated byte count including the terminator (sizeof, compile-time). "MCA" has length 3 but needs 4 bytes; `char s[20] = "MCA"` has length 3, size 20.

### Q: Why is array access O(1) but insertion O(n)?
Access is pure arithmetic — Base + offset — with no dependence on n. Insertion must preserve contiguity, so on average n/2 elements shift one slot; that data movement is the O(n).

## Quick Revision Sheet

- Array: same type, contiguous, fixed size, linear; static size fixed at compile time.
- Count of elements = U − L + 1; 1D address = Base + (i − L) × w → O(1) access.
- Row-major: Base + w[(i − Lr)·Nc + (j − Lc)]; column-major: Base + w[(j − Lc)·Nr + (i − Lr)].
- 3D row-major: last index varies fastest; offset = i·d2·d3 + j·d3 + k.
- Insert/delete in middle: O(n) shifts (n − k + 1 / n − k elements); end insert O(1); amortized O(1) for doubling dynamic arrays.
- Sparse matrix: header (m, n, t) + t triples (row, col, value); space 3(t + 1); wins iff 3(t+1) < mn.
- Fast transpose: count per column → prefix sums → place once; O(n + t).
- String = char array + `\0`; size = length + 1; strlen O(n), strcat O(n + m).
- Array beats list on access & cache; list beats array on front insert & dynamic size.