Hashing, recursion and parameter passing form a compact CUET PG cluster (3 PYQs in 2025): recurrence matching, O(1) hashing lookup, and collision-resolution identification. JMI's C papers additionally test recursion output tracing and parameter-passing behaviour (the e(--x) archetype, JMI 2023 Q50). This note covers hash tables end-to-end with full probing traces, recursion mechanics with call-stack diagrams, recurrence solving, and parameter-passing modes with verified C outputs.

## 1. Hashing Basics

A **hash table** stores keys in an array of m slots using a **hash function** h(k) that computes the slot directly from the key — the standard choice is the **division method h(k) = k mod m** (m ideally prime, away from powers of 2). Search, insert, delete are **O(1) average** — *independent of n* (CUET 2025 Q56: hashing is the search whose time doesn't depend on the number of elements; binary/linear/jump search all depend on n). The address comes from the key itself, not from comparing against other elements — that is the whole trick.

**Why m prime?** If m = 2ᵖ, k mod m keeps only the low p bits of k — keys differing in higher bits all collide. A prime m mixes all bits into the slot, spreading patterned keys evenly. Other classic hash functions: **multiplication** (h(k) = ⌊m·frac(k·A)⌋, A ≈ 0.618) and **folding** (split the key into chunks and add them).

- **Collision:** two keys hash to the same slot (unavoidable when the key universe exceeds m — pigeonhole principle).
- **Load factor α = n/m** (n keys, m slots). Chaining allows α > 1; open addressing requires α ≤ 1 and performance collapses as α → 1.
- **Rehashing:** when α crosses a threshold (≈0.75 for open addressing), allocate a bigger table (usually ~2×, next prime) and re-insert every key — O(n) occasionally, amortized O(1) per insert. Re-insertion is mandatory: addresses depend on m.
- Good hash functions spread keys uniformly; **universal hashing** picks a function randomly from a family to defeat adversarial inputs. It is a *function-choice* strategy, not a collision-resolution scheme — a favourite wrong option (CUET 2025 Q59).

## 2. Collision Resolution I — Chaining

Each slot holds a **linked list of all keys hashing to it** — that is the definition CUET 2025 Q59 tested (answer: chaining, not universal hashing or probing). Insert at head: O(1). Search: hash, then walk the list.

- Expected list length = α → unsuccessful search ≈ α comparisons, successful ≈ 1 + α/2.
- Pros: simple deletion (unlink the node), α may exceed 1, no clustering. Cons: pointer overhead, cache-unfriendly.

### Worked example — chaining insert and search

m = 7, h(k) = k mod 7. Insert 50, 700, 76, 85, 92, 73, 101 (head insertion):

| Key | k mod 7 | Slot |
|---|---|---|
| 50 | 1 | 1 |
| 700 | 0 | 0 |
| 76 | 6 | 6 |
| 85 | 1 | 1 (chain) |
| 92 | 1 | 1 (chain) |
| 73 | 3 | 3 |
| 101 | 3 | 3 (chain) |

Slot 1's list (head first): 92 → 85 → 50. Slot 3: 101 → 73. Searching 92 costs 1 comparison (at the head); searching 50 or absent 8 (home 1) costs 3 — the whole chain. α = 7/7 = 1 and the table still works — chaining tolerates α > 1.

```mermaid
flowchart TD
  A["Key k arrives, compute h(k)"] --> B{"Slot occupied?"}
  B -->|no| C["Store key in slot"]
  B -->|yes| D{"Which scheme?"}
  D -->|chaining| E["Append to slot's linked list"]
  D -->|linear probing| F["Try h+1, h+2, ... mod m"]
  D -->|quadratic probing| G["Try h+1, h+4, h+9, ... mod m"]
  D -->|double hashing| H["Try h + i*h2(k) mod m"]
  F --> I["First empty slot wins"]
  G --> I
  H --> I
```

## 3. Collision Resolution II — Open Addressing

All keys live **inside the table**; on collision, probe other slots by a fixed sequence. Search follows the *same* sequence until it finds the key or hits an empty slot.

**Linear probing:** h(k, i) = (h′(k) + i) mod m, i = 0, 1, 2… — check the next slot, wrap around. Suffers **primary clustering**: long runs of occupied slots grow and merge, slowing every key that hashes anywhere into the run.

**Quadratic probing:** h(k, i) = (h′(k) + c₁i + c₂i²) mod m (often just + i²). Breaks primary clusters but keys with the same home slot still follow the *same* probe sequence — **secondary clustering**. With m prime and α < 0.5, an empty slot is guaranteed to be found.

**Double hashing:** h(k, i) = (h₁(k) + i·h₂(k)) mod m. The step size h₂(k) depends on the key, so even same-home keys probe differently — the best spread. **h₂(k) must be coprime with m** (else you cycle through only a fraction of the table): pick m prime and h₂(k) = 1 + (k mod (m−1)), or m = 2ᵏ and h₂ odd.

**Deletion trap:** you cannot just empty a slot — it would break probe chains passing through it (a later key's search would stop early at the hole and wrongly report "absent"). Mark slots **DELETED** (tombstone) instead: search skips over it, insert may reuse it.

### Worked example — linear probing insert sequence

m = 10, h(k) = k mod 10. Insert 23, 43, 13, 27, 33:

| Key | Home | Probes (slots tried) | Collisions | Final slot |
|---|---|---|---|---|
| 23 | 3 | 3 | 0 | 3 |
| 43 | 3 | 3, 4 | 1 | 4 |
| 13 | 3 | 3, 4, 5 | 2 | 5 |
| 27 | 7 | 7 | 0 | 7 |
| 33 | 3 | 3, 4, 5, 6 | 3 | 6 |

Total collisions = 1+2+0+3 = **6**; slots 3–6 form a primary cluster. Searching 33 later costs 4 probes; searching 53 (home 3) walks 3,4,5,6,7 then stops at empty 8 → 6 probes, unsuccessful.

### Same keys, quadratic probing (h + i²) — order matters

Insert in the same order 23, 43, 13, 27, 33 into a fresh m = 10 table:
- 23 → 3. 43: 3 busy → 3+1 = 4. 13: 3, 4 busy → 3+4 = **7** (empty *at this moment* — 27 hasn't been inserted yet).
- 27: home 7 now busy → 7+1 = 8. 33: 3, 4, 7 busy → 3+9 = 12 mod 10 = **2**.

Final slots: 23→3, 43→4, 13→7, 27→8, 33→2; collisions = 0+1+2+1+3 = 7, but **no adjacent run builds up**. Always simulate in the given insertion order — occupancy changes as you go.

### Double hashing example

m = 13, h₁(k) = k mod 13, h₂(k) = 1 + (k mod 12). Insert 14, 27, 40 — all home slot 1:
- 14 → slot 1.
- 27: h₂ = 1 + 3 = 4 → probe 1+4 = 5 → slot 5.
- 40: h₂ = 1 + 4 = 5 → probe 1+5 = 6 → slot 6.

Same home slot, *different* probe paths — secondary clustering gone.

> **Remember:** Expected probes ≈ **1/(1−α)** (uniform-hashing estimate for an unsuccessful open-addressing search). At α = 0.9 that's ~10 probes per miss — why rehashing at 0.75 matters. Chaining: ≈ 1 + α.

## 4. Recursion Mechanics

A **recursive function** calls itself on a smaller input; every call gets a fresh **activation record** (parameters, locals, return address) pushed on the **call stack** (CUET's matching: recursion ↔ stack). Two mandatory parts: a **base case** (stops recursion) and a **recursive case** that strictly moves toward it. Missing/shrinking-too-slow base case → stack overflow. Most tracing errors come from computing values while descending instead of while unwinding.

### Trace 1 — factorial

```c
int fact(int n){ if(n <= 1) return 1; return n * fact(n-1); }
```

fact(4): pushes fact(4)→fact(3)→fact(2)→fact(1). fact(1) returns 1; fact(2) returns 2×1=2; fact(3) returns 3×2=6; fact(4) returns 4×6=**24**. Stack depth 4; multiplications happen **while unwinding**, not while descending.

```mermaid
flowchart LR
  subgraph Winding
    A["call fact(4)"] --> B["call fact(3)"]
    B --> C["call fact(2)"]
    C --> D["fact(1): base case"]
  end
  subgraph Unwinding
    D --> E["returns 1"]
    E --> F["fact(2) returns 2"]
    F --> G["fact(3) returns 6"]
    G --> H["fact(4) returns 24"]
  end
```

### Trace 2 — fibonacci

```c
int fib(int n){ if(n <= 1) return n; return fib(n-1) + fib(n-2); }
```

fib(5) = fib(4)+fib(3) = (fib(3)+fib(2)) + (fib(2)+fib(1)) … values: fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=**5**. Total calls C(n) = C(n−1)+C(n−2)+1 with C(0)=C(1)=1: C(2)=3, C(3)=5, C(4)=9, C(5)=**15 calls** — exponential ≈ 2ⁿ, the classic "why naive recursion is slow" example. The waste: fib(3) is computed twice, fib(2) three times — the same subproblems recur. **Memoization** (cache each fib(k) once) collapses it to O(n) time; bottom-up iteration does it in O(1) space.

### Trace 3 — Tower of Hanoi

Move n disks A→C using B: move n−1 A→B, move disk n A→C, move n−1 B→C. Moves **T(n) = 2T(n−1)+1 = 2ⁿ − 1**. For n=3 (7 moves): A→C, A→B, C→B, A→C, B→A, B→C, A→C. n=5 → 31; n=64 → 2⁶⁴−1.

**Recursion vs iteration:** recursion = clearer code for tree/divide-conquer problems, but call overhead + O(depth) stack space; iteration = faster, O(1) space, uglier for trees. Any recursion can be converted to iteration with an explicit stack. **Tail recursion** (recursive call is the *last* action, nothing pending after it) can be optimized by compilers into a loop, O(1) stack:

```c
int factTail(int n, int acc){ if(n <= 1) return acc; return factTail(n-1, n*acc); }
```

factTail(4, 1) → factTail(3, 4) → factTail(2, 12) → factTail(1, 24) → 24. Nothing is pending after the call, so frames can be reused; plain fact is **not** tail-recursive (`n *` waits on the stack).

### Static locals inside recursion

A `static` local is initialized **once** and shared by *all* calls — it does not get a fresh copy per activation:

```c
#include <stdio.h>
int f(int n){ static int s = 0; s += n; if(n > 0) f(n-1); return s; }
int main(void){ printf("%d", f(3)); return 0; }
```

Trace: f(3): s=3 → f(2): s=5 → f(1): s=6 → f(0): s=6, returns 6; every level then returns the same shared s. Output: **6** (with a non-static `int s = 0`, each frame would return its own n-sum: f(3) would return 3).

## 5. Recurrences — Match the Algorithm (CUET 2025 Q53)

| Algorithm | Recurrence | Solution |
|---|---|---|
| Binary search | T(n) = T(n/2) + c | O(log n) |
| Merge sort | T(n) = 2T(n/2) + Θ(n) | O(n log n) |
| Quicksort (worst partition) | T(n) = T(n−1) + Θ(n) | O(n²) |
| Linear search (recursive) | T(n) = T(n−1) + c | O(n) |
| Tower of Hanoi | T(n) = 2T(n−1) + 1 | O(2ⁿ) |

**Why each solves that way — unroll it:**
- T(n) = T(n/2) + c: halve until n = 1 → log₂n levels, c work each → c·log₂n.
- T(n) = 2T(n/2) + n: recursion tree — level i has 2ⁱ nodes each costing n/2ⁱ → every level costs n; log₂n levels → n log₂n.
- T(n) = T(n−1) + n: n + (n−1) + … + 1 = n(n+1)/2 → n².
- T(n) = 2T(n−1) + 1: add 1 to both sides — T(n)+1 = 2(T(n−1)+1), a doubling sequence → T(n)+1 = 2ⁿ(T(0)+1) → T(n) = 2ⁿ − 1 with T(0) = 0.

> **Trick:** Read the recurrence's shape: n/2 → halving → log; 2T(n/2) → two halves → n log n (with linear merge); T(n−1)+Θ(n) → arithmetic sum → n²; T(n−1)+c → n; 2T(n−1) → doubling → 2ⁿ. Coefficient in front of T = branching factor; argument = shrink rate; added term = work per call.

## 6. Parameter Passing Modes

**Call by value:** the function gets a *copy*; changes never reach the caller. C's only native mode for scalars.

```c
#include <stdio.h>
void f(int x){ x = x + 10; }
int main(void){ int a = 5; f(a); printf("%d", a); return 0; }
```

Output: **5** — f modified its own copy.

**Call by reference:** the function receives the caller's storage (via pointers in C, `&` in C++); changes are visible outside. This is how C does swap:

```c
#include <stdio.h>
void swap(int *x, int *y){ int t = *x; *x = *y; *y = t; }
int main(void){ int a = 5, b = 9; swap(&a, &b); printf("%d %d", a, b); return 0; }
```

Output: **9 5**. A swap taking plain `int` parameters would print `5 9` — the classic pass-by-value trap. (Arrays passed to functions always behave reference-like: the array decays to a pointer.)

**Call by name** (Algol-style, not in C): the argument expression is re-evaluated *at every use* inside the function, like textual substitution (thunks). **Call by copy-restore (value-result):** copy in at call, copy back at return. They differ when arguments **alias** — refer to overlapping storage. Concrete trace with `i = 1; A[1] = 10; A[2] = 20;` and `swap(i, A[i])` (swap body: `t = x; x = y; y = t;`):
- **Call by name:** x means `i`, y means `A[i]`, re-evaluated each use. t = i = 1; then i = A[i] = A[1] = 10; then A[i] = A[10] = t = 1 — writes land in a *different* cell because i changed mid-swap. Final: i = 10, A[1] = 10 unchanged, A[10] = 1.
- **Copy-restore:** copy in x = 1, y = A[1] = 10; swap locally → x = 10, y = 1; copy back: i = 10 and A[i] — evaluated at return, i is now 10 → A[10] = 1 (implementations differ on whether copy-back addresses are fixed at call or return — aliasing makes copy-restore ill-defined).

Exam point: **C supports only call by value; reference effect is simulated with pointers.** Under aliasing, name ≠ copy-restore ≠ reference — three different final states from the same swap.

> **Trap:** "What does this print after calling f(a)?" — if the parameter is a plain value, the caller's variable is untouched; if it's a pointer dereferenced inside, it changed. Follow the asterisks, not the intuition.

## 7. Recursion Output-Tracing Patterns (JMI Style)

JMI loves double-recursive functions with pre-decrement arguments. The archetype (JMI 2023 Q50):

```c
void e(int x){ if(x > 0){ e(--x); printf("%2d", x); e(--x); } }
```

Trace e(3) carefully — each `--x` mutates the *local* x before the call:
1. e(3): first `--x` → x=2, call e(2).
2. e(2): `--x` → x=1, call e(1).
3. e(1): `--x` → x=0, call e(0) → does nothing. Print x = **0**. Second `--x` → x=−1, e(−1) → nothing. Return.
4. Back in e(2): print x = **1**. Second `--x` → x=0, e(0) → nothing. Return.
5. Back in e(3): print x = **2**. Second `--x` → x=1, call e(1) → prints **0** (as in step 3).

Output: **0 1 2 0**. The call tree, in execution order (left child runs first):

```mermaid
flowchart TD
  A["e(3): x drops to 2"] --> B["1st: e(2), x drops to 1"]
  A --> C["print 2"]
  C --> D["2nd: e(1) prints 0"]
  B --> E["1st: e(1), x drops to 0"]
  B --> F["print 1"]
  F --> G["2nd: e(0) nothing"]
  E --> H["e(0) nothing"]
  H --> I["print 0"]
  I --> J["e(-1) nothing"]
```

Method: draw the call tree, label each frame's *current* x after every decrement, print at the marked position. Never assume x keeps its original value across a recursive call that decrements it. The second e(1) in step 5 is a **fresh frame** — it replays the whole step-3 subtree, which is why 0 appears twice.

## Shortcut Tricks & Exam Hacks

1. **Hashing = O(1) average, independent of n** — the only search with that property; worst case O(n) (all keys collide).
2. **Chaining = linked list per slot; open addressing = all keys in the table.** Linear → primary clustering; quadratic → secondary; double hashing → best, h₂ coprime with m.
3. **α = n/m**; expected probes ≈ 1/(1−α); rehash near α ≈ 0.75 (re-insert everything — addresses depend on m).
4. **Probe-count questions:** simulate the insert table slot by slot *in the given order*; collisions = probes − 1 per key.
5. **Recurrence shapes:** n/2 → log n; 2T(n/2)+n → n log n; T(n−1)+n → n²; T(n−1)+c → n; 2T(n−1)+1 → 2ⁿ.
6. **Hanoi moves = 2ⁿ − 1**; naive fib calls ≈ 2ⁿ (fib(5) = 15 calls, value 5); memoization → O(n).
7. **Recursion runs on the call stack**; values compute while *unwinding*; tail recursion can become a loop; static locals are shared across all recursive frames.
8. **C = call by value only**; swap needs pointers; open-addressing deletion needs tombstones.
9. **e(--x) tracing:** track each frame's current x after every decrement; repeated calls replay full subtrees.

## FAQ — PYQ Patterns

### Q: In which search is the time independent of the number of elements n?
Hashing — the slot address is computed from the key itself, O(1) average. Binary, linear and jump search all grow with n. CUET 2025 Q56.

### Q: All elements hashing to the same slot go into one linked list — which technique?
Chaining. Linear/quadratic probing are open addressing (keys stay in the table); universal hashing is a function-family choice, not a collision-resolution scheme. CUET 2025 Q59.

### Q: Match algorithms to recurrences — binary search, merge sort, worst quicksort, linear search?
Binary search T(n/2)+c; merge sort 2T(n/2)+Θ(n); worst-partition quicksort T(n−1)+Θ(n); linear search T(n−1)+c. Answer pairing: (A)-(I), (B)-(II), (C)-(III), (D)-(IV). CUET 2025 Q53.

### Q: How do I trace a recursive function like e(3) with e(--x); printf; e(--x);?
Build the call tree, track each frame's local x after every decrement, and emit prints in execution order: 0, 1, 2, then the second e(1) prints 0 → 0 1 2 0. JMI 2023 Q50.

### Q: Why doesn't swap(a, b) with plain int parameters work in C?
C passes copies (call by value); the function swaps its own locals. Pass addresses and dereference: swap(&a, &b) with int* parameters. Standard JMI/NIMCET output-tracing trap.

### Q: How many probes/collisions does a given insert sequence cause?
Simulate slot by slot in insertion order: home = k mod m; on occupancy follow the scheme's sequence (+i linear, +i² quadratic, +i·h₂ double) to the first empty slot. Collisions per key = probes − 1; sum across keys. Standard CUET-style hashing trace.

## Quick Revision Sheet

- h(k) = k mod m (m prime — powers of 2 keep only low bits); collision = same slot (pigeonhole); α = n/m.
- Chaining: list per slot, search ≈ 1+α/2 successful, α can exceed 1, easy deletion.
- Open addressing: linear (+i, primary clustering), quadratic (+i², secondary), double (+i·h₂, h₂ coprime m); tombstones for deletion.
- Expected probes ≈ 1/(1−α); rehash (≈2× size, re-insert all) when α ≈ 0.75.
- Hashing O(1) average — independent of n; worst O(n). Universal hashing = random function choice, not collision resolution.
- Recursion: base case + smaller subproblem; activation records on the call stack; results flow up while unwinding.
- fact(4)=24; fib(5)=5 with 15 calls; Hanoi(n) = 2ⁿ−1 moves (n=3 → 7, n=5 → 31).
- Tail recursion → compiler can loop it (nothing pending after the call); static local shared across frames.
- Recurrences: T(n/2)+c → log n; 2T(n/2)+n → n log n; T(n−1)+n → n²; T(n−1)+c → n; 2T(n−1)+1 → 2ⁿ.
- C: call by value only; pointers simulate reference; arrays decay to pointers; copy-restore ≠ call by name under aliasing.
- e(--x) tracing: decrement mutates the frame's local before the call; repeated calls replay full subtrees (e(3) → 0 1 2 0).