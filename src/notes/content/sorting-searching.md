Sorting and searching is a guaranteed scorer in CUET PG (5 PYQs across 2024–2026) and JMI (2 in 2025): complexity ordering, "state after k passes" tracing, and binary-search facts. Almost every question falls to one complexity table plus three pass-identification rules. This note gives the full table, the mechanics behind each algorithm, worked pass-by-pass traces, flow diagrams, and the exact PYQ orderings with their answers.

## 1. The Master Complexity Table

**Stable** = equal keys keep their original relative order. **In-place** = O(1) extra space (merge sort's O(n) buffer and quicksort's O(log n) recursion stack are noted). **Adaptive** = runs faster on nearly-sorted input.

| Algorithm | Best | Average | Worst | Space | Stable? | In-place? |
|---|---|---|---|---|---|---|
| Bubble sort | O(n) (flagged) | O(n²) | O(n²) | O(1) | Yes | Yes |
| Selection sort | O(n²) | O(n²) | O(n²) | O(1) | **No** | Yes |
| Insertion sort | O(n) | O(n²) | O(n²) | O(1) | Yes | Yes |
| Merge sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | No |
| Quick sort | O(n log n) | O(n log n) | **O(n²)** | O(log n) stack | No | Yes |
| Heap sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No | Yes |
| Counting sort | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes | No |
| Radix sort | O(d(n+k)) | O(d(n+k)) | O(d(n+k)) | O(n+k) | Yes | No |

(k = key range, d = digit count.)

**Why stability matters:** sort students by name, then stably by marks — within each marks group, names stay alphabetical. An unstable sort scrambles the earlier ordering, which breaks multi-key sorting.

**Why the O(n²) trio is slow:** bubble, selection and insertion fix roughly one element per pass, giving n(n−1)/2 ≈ n²/2 comparisons. The O(n log n) sorts split the problem (merge, quick) or use a heap, so each element is processed only log n times.

> **Trick:** Unstable squad = **S**election, **Q**uick, **H**eap, **S**hell ("**S**hall **Q**uickly **H**eap **S**tairs"). Bubble, insertion, merge, counting are stable. Merge is the only stable O(n log n) comparison sort here.

**Choosing an algorithm** — the decision logic exams implicitly test:

```mermaid
flowchart TD
  A["Need to sort n items"] --> B{"Small-range integer keys?"}
  B -->|yes| C["Counting sort O(n+k)"]
  B -->|no| D{"Nearly sorted already?"}
  D -->|yes| E["Insertion sort O(n + inversions)"]
  D -->|no| F{"Worst-case guarantee needed?"}
  F -->|yes| G{"Only O(1) extra space?"}
  G -->|yes| H["Heap sort"]
  G -->|no| I["Merge sort (stable)"]
  F -->|no| J["Quick sort (fastest in practice)"]
```

## 2. Bubble Sort — Passes, Swaps, Best Case

Repeatedly compare adjacent pairs left-to-right, swap if out of order; each pass **bubbles the largest remaining element to the end**. At most **n−1 passes**; pass i does n−i comparisons → n(n−1)/2 total.

- **Best case O(n):** add a swap-flag; a pass with no swap means sorted — stop. Sorted input = 1 pass, n−1 comparisons, 0 swaps. Without the flag, plain bubble sort is O(n²) even on sorted input — the qualifier "with swap flag" matters in MCQs.
- **Total swaps = number of inversions** (pairs i<j with a[i]>a[j]) — each adjacent swap removes exactly one inversion, and the sort must remove them all. Worst (reverse sorted): n(n−1)/2 inversions and swaps.

One pass of the flagged version:

```mermaid
flowchart TD
  A["Start pass: i = 0, swapped = false"] --> B{"More adjacent pairs left?"}
  B -->|yes| C{"a[i] > a[i+1]?"}
  C -->|yes| D["Swap them, swapped = true"]
  C -->|no| E["i = i + 1"]
  D --> E
  E --> B
  B -->|no| F{"swapped?"}
  F -->|no| G["Sorted: stop early, O(n) best case"]
  F -->|yes| H["Largest parked at right; next pass"]
```

### Worked example — full pass sequence (CUET 2024 Q63)

Sort 5, 8, 22, 18, 1 ascending:
- **Pass 1:** (5,8) ok; (8,22) ok; (22,18) swap; (22,1) swap → **5, 8, 18, 1, 22**
- **Pass 2:** (5,8) ok; (8,18) ok; (18,1) swap → **5, 8, 1, 18, 22**
- **Pass 3:** (5,8) ok; (8,1) swap → **5, 1, 8, 18, 22**
- **Pass 4:** (5,1) swap → **1, 5, 8, 18, 22**

Matching the question's labels: (C) 5,8,18,1,22 → (D) 5,8,1,18,22 → (A) 5,1,8,18,22 → (B) 1,5,8,18,22. Answer: **(C), (D), (A), (B)**.

**Cross-check with inversions:** the inversions in 5,8,22,18,1 are (5,1), (8,1), (22,18), (22,1), (18,1) — five pairs. The trace performed 2+1+1+1 = **5 swaps**, exactly matching. More swaps than inversions means you traced wrong.

> **Trap:** In pass-ordering MCQs, track where the largest elements sink: after pass k, the **k largest are final at the right end**. Eliminate any option violating that before tracing anything.

## 3. Selection Sort — Minimum Swaps

Pass i: find the minimum of the unsorted suffix, swap it into position i. Comparisons always n(n−1)/2 → O(n²) in *all* cases — even sorted input, because the algorithm cannot know the suffix minimum without scanning it. But **swaps ≤ n−1** — fewest of any simple sort, useful when writes are expensive (e.g. flash memory). **Unstable:** swapping the minimum across equal elements reorders them (2ₐ, 2ᵦ, 1 → 1, 2ᵦ, 2ₐ — the two 2s flipped).

**Worked example:** 29, 10, 14, 37, 13.

| Pass | Suffix minimum | Action | Array after pass |
|---|---|---|---|
| 1 | 10 | swap 29↔10 | **10**, 29, 14, 37, 13 |
| 2 | 13 | swap 29↔13 | **10, 13**, 14, 37, 29 |
| 3 | 14 | already in place | **10, 13, 14**, 37, 29 |
| 4 | 29 | swap 37↔29 | **10, 13, 14, 29, 37** |

After pass k, the **k smallest are fixed at the front in final positions**, and the tail keeps its original relative order except where swaps landed.

## 4. Insertion Sort — Nearly-Sorted & Online

Take the next element ("key") and slide it left into the sorted prefix, shifting larger elements one slot right. After pass k, the **first k+1 elements form a sorted prefix** — not necessarily final positions; they may shift later when a smaller key arrives.

- **Best O(n):** sorted input, one comparison per element, zero shifts. Nearly-sorted input (few inversions) → O(n + inversions), because each shift removes one inversion — the best choice for almost-sorted data.
- **Online:** can sort a stream as it arrives. Stable (the key stops at the first element ≤ it, so equals never leapfrog). Worst O(n²) on reverse-sorted input. Library sorts switch to insertion for small subarrays because its constant factors are tiny.

**Worked example:** 12, 11, 13, 5.
- Pass 1: key = 11; 12 > 11 shifts right, 11 lands first → **11, 12**, 13, 5
- Pass 2: key = 13; 12 < 13, no shift → **11, 12, 13**, 5
- Pass 3: key = 5; 13, 12, 11 all shift right → **5, 11, 12, 13**

Pass 3 moved *every* prefix element — prefix positions are provisional, unlike selection's front.

## 5. "State After k Passes" — Identification Rules

Given a mid-sort snapshot, identify the algorithm:

| Clue in the snapshot | Algorithm |
|---|---|
| k largest elements correct at the **right end**, rest messy | Bubble |
| k smallest elements correct at the **front**, rest in original relative order | Selection |
| First k+1 elements **sorted among themselves**, rest untouched (original order) | Insertion |
| Sorted blocks of size 2ᵏ (pairs, then quads…) | Merge (bottom-up) |
| One element in final position with smaller-left/larger-right | Quick (after 1 partition) |

**Worked identification 1:** original 8, 3, 9, 1, 7; snapshot **3, 8, 9**, 1, 7. Right end untouched → not bubble; front lacks the global minimum 1 → not selection; first three sorted, tail in original order → **insertion after pass 2**.

**Worked identification 2:** original 8, 3, 9, 1, 7; snapshot 3, 8, 1, 7, **9**. Max 9 parked at right → suspect bubble; run pass 1: (8,3) swap; (8,9) ok; (9,1) swap; (9,7) swap → 3, 8, 1, 7, 9. Exact match → **bubble after pass 1**. "Max at end" is only a hint — confirm with the actual scan.

> **Remember:** Selection vs insertion both fix the front — selection's front holds the *globally smallest* k (final positions); insertion's prefix is merely *locally sorted*, tail bit-for-bit original.

## 6. Merge Sort — Divide & Conquer, Stable

Split in half, recursively sort each half, **merge** two sorted halves in O(n). Recurrence **T(n) = 2T(n/2) + Θ(n) → O(n log n)** in *every* case (CUET 2025 Q53's matching): the recursion tree has log₂n levels, each doing Θ(n) total merge work. O(n) auxiliary space; stable if the merge takes from the left half on ties. The choice when worst-case guarantees matter (also external sorting — merging runs from disk).

```mermaid
flowchart TD
  A["[38, 27, 43, 3]"] -->|split| B["[38, 27]"]
  A -->|split| C["[43, 3]"]
  B -->|sort halves| D["[27, 38]"]
  C -->|sort halves| E["[3, 43]"]
  D -->|"merge O(n)"| F["[3, 27, 38, 43]"]
  E -->|"merge O(n)"| F
```

**Merge trace:** [3, 8, 12] + [1, 5, 9]: 3vs1 → 1; 3vs5 → 3; 8vs5 → 5; 8vs9 → 8; 12vs9 → 9; append 12 → **1, 3, 5, 8, 9, 12**. Each comparison emits one element → at most n−1 comparisons, linear.

## 7. Quick Sort — Partition, Pivot, Worst Case

Pick a **pivot**, partition so smaller elements go left and larger right (pivot lands in its final position), recurse on both sides. Unlike merge sort, the hard work happens *before* the recursive calls — no merge step is needed.

- **Partition schemes:** Lomuto (last element pivot, one scan with a boundary index) and Hoare (two pointers from both ends, fewer swaps). Both O(n).
- **Average/best O(n log n):** balanced splits; best pivot = **median**, giving two equal halves and the merge-sort-like recurrence 2T(n/2)+Θ(n).
- **Worst O(n²):** 1 : n−1 splits every time — **first/last-element pivot on sorted or reverse-sorted input**. Recurrence T(n) = T(n−1) + Θ(n) = Θ(n + (n−1) + … ) = O(n²).
- **Randomized quicksort** picks the pivot **randomly** — the *only* difference from plain quicksort (CUET 2025 Q60): partitioning, output and asymptotic bounds are unchanged; worst-case inputs just become improbable (expected O(n log n) on any input). Median-of-three (first, middle, last) is another fix.

**Partition example (Lomuto, last pivot), step by step:** 7, 2, 9, 4, 5 → pivot 5, boundary i marks the "smaller zone".
- 7 > 5: leave. 2 < 5: swap into zone → 2, 7, 9, 4 | 5. 9 > 5: leave. 4 < 5: swap with 7 → 2, 4, 9, 7 | 5.
- Finally swap pivot with the first "large" element: 2, 4, **5**, 7, 9 — 5 is final; recurse on {2,4} and {7,9}.

> **Trap:** "Quicksort worst case" questions love sorted input + fixed pivot. And in complexity *ordering* questions, quicksort's **expected** O(n log n) sits with merge sort, below bubble's O(n²).

## 8. Heap Sort — In-Place O(n log n)

Build a **max-heap** in O(n) (bottom-up heapify — most nodes are near the leaves and sift only a little, so the sum converges to linear, not n log n), then repeatedly swap the root (maximum) with the last heap element, shrink the heap, and sift the new root down (O(log n)). n−1 extractions → **O(n log n) in all cases**, **O(1) extra space**, **unstable** (heap swaps leapfrog equal keys). The heap is a **priority queue** (CUET's matching favourite). No quicksort-style O(n²) worst case, but poorer cache behaviour.

**Worked trace:** [4, 10, 3, 5, 1]. Build-heap → [10, 5, 3, 4, 1]. Then extract:
- swap 10↔1, sift: [5, 4, 3, 1 | **10**]
- swap 5↔1, sift: [4, 1, 3 | **5, 10**]
- swap 4↔3, sift: [3, 1 | **4, 5, 10**]
- swap 3↔1: [**1, 3, 4, 5, 10**] — sorted; each fix costs O(log n), not a full pass.

## 9. Linear vs Binary Search

**Linear search:** scan until found; works on *any* array or list, sorted or not. Worst **O(n)**, best O(1) (JMI 2025 Q96). Recurrence T(n) = T(n−1) + c. Average successful search checks (n+1)/2 elements — still O(n).

**Binary search:** needs a **sorted** array with random access. Compare the middle, discard half each step. Worst **O(log n)** (JMI 2025 Q86), best **O(1)** (target at middle). Recurrence T(n) = T(n/2) + c. Max comparisons = **⌊log₂n⌋ + 1** — you can halve n only ⌊log₂n⌋ times before one candidate remains. Impractical on linked lists — no O(1) middle access.

| n | Max binary-search comparisons |
|---|---|
| 100 | 7 |
| 1000 | 10 |
| 10⁶ | 20 |

```mermaid
flowchart TD
  A["lo = 0, hi = n - 1"] --> B{"lo <= hi?"}
  B -->|no| C["Not found"]
  B -->|yes| D["mid = (lo + hi) / 2"]
  D --> E{"a[mid] = target?"}
  E -->|yes| F["Found at mid"]
  E -->|"a[mid] < target"| G["lo = mid + 1"]
  E -->|"a[mid] > target"| H["hi = mid - 1"]
  G --> B
  H --> B
```

### Worked trace — binary search

Sorted array (indices 0–8): 2, 5, 8, 12, 16, 23, 38, 56, 72. Search 23:
1. lo=0, hi=8, mid=4 → a[4]=16 < 23 → lo=5.
2. lo=5, hi=8, mid=6 → a[6]=38 > 23 → hi=5.
3. lo=5, hi=5, mid=5 → a[5]=23 = target → **found at index 5 in 3 comparisons**.

Search 20 (absent): mid 16 → lo=5; mid 38 → hi=5; mid 23 > 20 → hi=4 < lo → **not found, 3 comparisons**. The loop exits when lo crosses hi — an empty interval.

## 10. Non-Comparison Sorts & the Ω(n log n) Barrier

Any **comparison-based** sort needs **Ω(n log n)** comparisons in the worst case: a decision tree distinguishing all n! input orders has n! leaves, so its height ≥ log₂(n!) ≈ n log₂n. Merge and heap sort attain the bound.

**Counting sort:** count occurrences of each key in 0…k, emit in order (prefix sums give stable placement). **O(n+k)** — linear when k = O(n); integer keys, small range, no comparisons.
**Worked example:** keys 2, 5, 3, 0, 2, 3, 0, 3 (k = 5). Counts: [2, 0, 1, 3, 2, 0]. Prefix sums [2, 2, 3, 6, 8, 8] tell each key its last output slot; emitting → **0, 0, 2, 2, 3, 3, 3, 5**. Total work ≈ n + k, no comparisons.

**Radix sort:** sort digit by digit, least-significant first, with a **stable** subsort per digit. d digits, base k → **O(d(n+k))**. Stability is *essential* — an unstable digit sort destroys previous digit order.
**Worked example:** 170, 45, 75, 90, 802, 24, 2, 66 → by units: 170, 90, 802, 2, 24, 45, 75, 66 → by tens: 802, 2, 24, 45, 66, 170, 75, 90 → by hundreds: **2, 24, 45, 66, 75, 90, 170, 802**. Note 802 vs 2: equal tens digit 0 keeps units order (2 before 802) — that is stability doing the work.

## 11. Complexity-Ordering PYQs — Solved

The recurring CUET format: arrange four operations by increasing cost. Anchors: O(1) < O(log n) < O(n) < O(n log n) < O(n²).

- **CUET 2024 Q65:** binary search worst O(log n) < insertion best O(n) < merge worst O(n log n) < bubble worst O(n²) → **(C), (A), (D), (B)**.
- **CUET 2025 Q54:** delete head of singly linked list O(1) < binary search O(log n) < merge worst O(n log n) < bubble worst O(n²) → **(B), (C), (D), (A)**. Head deletion is O(1) because you only re-point the head pointer — no traversal.
- **CUET 2026 Q56:** binary search best O(1) < linear search worst O(n) < quicksort expected O(n log n) < bubble worst O(n²) → **C, A, B, D**.

> **Trick:** Watch the case qualifier — *best*-case binary search is O(1), *best*-case insertion/bubble is O(n), *worst*-case merge/heap stays O(n log n), *worst*-case quicksort jumps to O(n²). The qualifier decides the ordering, not the algorithm name.

## Shortcut Tricks & Exam Hacks

1. **One ladder solves ordering MCQs:** O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³).
2. **After k passes:** bubble → k largest parked at right; selection → k smallest final at left; insertion → first k+1 locally sorted, tail untouched.
3. **Bubble:** swaps = inversion count; flagged best case O(n); passes ≤ n−1. Cross-check any trace against the inversion count.
4. **Selection:** swaps ≤ n−1 (minimum writes), always O(n²) comparisons, unstable — no best case exists.
5. **Quicksort worst O(n²)** = sorted input + first/last pivot; randomized version differs **only in pivot selection**.
6. **Merge:** stable, O(n) space, O(n log n) guaranteed; **heap:** unstable, in-place, O(n log n) guaranteed, build-heap O(n).
7. **Binary search:** sorted + random access; max ⌊log₂n⌋+1 comparisons; halving recurrence T(n/2)+c.
8. **Ω(n log n)** lower bound applies only to *comparison* sorts — counting/radix dodge it by not comparing.
9. **Nearly-sorted → insertion**; small key range → counting; external/huge data → merge; worst-case guarantee + O(1) space → heap.

## FAQ — PYQ Patterns

### Q: Which pass sequence does bubble sort produce on 5, 8, 22, 18, 1?
5,8,18,1,22 → 5,8,1,18,22 → 5,1,8,18,22 → 1,5,8,18,22 — largest sinks right each pass. Answer (C),(D),(A),(B). CUET 2024 Q63.

### Q: Order these by increasing complexity — binary search, insertion best, merge worst, bubble worst?
O(log n) < O(n) < O(n log n) < O(n²). Variants add linked-list head deletion O(1) at the bottom (CUET 2025 Q54) or binary-search best O(1) with linear-search worst O(n) and quicksort expected O(n log n) (CUET 2026 Q56). CUET 2024 Q65.

### Q: How do quicksort and randomized quicksort differ?
Only in **pivot selection** — random instead of fixed. Partition logic, output and asymptotic bounds are identical; randomization makes the O(n²) worst case improbable on any input. CUET 2025 Q60.

### Q: What is binary search's time complexity on a sorted array?
O(log n) — halving each step; at most ⌊log₂n⌋+1 comparisons. JMI 2025 Q86.

### Q: What is linear search's complexity on an unsorted array?
O(n) — every element may need checking; the only option for unsorted or sequentially linked data. JMI 2025 Q96.

### Q: Given a mid-sort snapshot, which algorithm produced it?
k largest final at right → bubble; k globally smallest at front → selection; locally sorted prefix with original tail → insertion; sorted 2ᵏ blocks → bottom-up merge; one final-position pivot → quick. Verify by re-running one pass. Standard CUET/JMI tracing pattern built on the pass mechanics above.

## Quick Revision Sheet

- Ladder: O(1) < O(log n) < O(n) < O(n log n) < O(n²).
- O(n²) trio: bubble, selection, insertion; in-place; bubble & insertion stable, selection not.
- Bubble best O(n) with swap flag; swaps = inversions; ≤ n−1 passes; pass i does n−i comparisons.
- Selection: ≤ n−1 swaps, unstable, no best case; comparisons always n(n−1)/2.
- Insertion: best O(n), online, stable, adaptive O(n + inversions), ideal for nearly-sorted data.
- Merge: 2T(n/2)+Θ(n) → O(n log n) always, stable, O(n) space; merge of two sorted lists ≤ n−1 comparisons.
- Quick: avg O(n log n), worst O(n²) (sorted + fixed pivot), median pivot best, unstable; partition puts pivot in final position.
- Heap: O(n log n) always, in-place, unstable; build-heap O(n); heap = priority queue.
- Counting O(n+k), radix O(d(n+k)) — non-comparison, stable; radix needs a stable subsort; comparison barrier Ω(n log n) from n! decision-tree leaves.
- Binary search: sorted, O(log n), best O(1), max ⌊log₂n⌋+1 comparisons (1000 → 10); linear search O(n) anywhere, best O(1).
- Head deletion in a singly linked list: O(1).