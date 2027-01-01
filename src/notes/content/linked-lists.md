A linked list is a linear collection of **nodes**, where each node holds data plus a pointer to the next node — elements are chained by pointers instead of sitting in contiguous memory. CUET has asked 5 linked-list PYQs (2024–2026), all on list variants, traversal code and the linear-search pseudocode order, so precise pointer-level understanding pays directly. This note covers every variant, every pointer-step operation, and the standard interview-style algorithms exams borrow from — with the *reason* each pointer assignment happens in its particular order, because that ordering is exactly what the shuffled-statement questions test.

## 1. Node Structure & the Head Pointer

```c
struct Node {
    int data;
    struct Node *next;
};
```

Each node = **data field + link (next) field**. Notice the struct contains a pointer to *its own type* — this makes it a **self-referential structure**, the standard C way to build any linked organization (lists, trees, graphs). The list is identified by its **head** pointer (address of the first node); the last node's `next` is **NULL** in an ordinary list. An empty list is `head == NULL`. Losing the head means losing the entire list — there is no other entrance.

Memory is dynamic: `p = malloc(sizeof(struct Node));` creates a node at run time, `free(p);` releases it — the exact capability static arrays lack. Nodes scattered in memory mean **no random access**: reaching node i costs i pointer hops, so traversal/search is **O(n)**. The payoff is that insertion and deletion never move data — they only rewire arrows.

```mermaid
flowchart LR
  subgraph Singly["Singly linked list"]
    H["head"] --> n1["10 | next"] --> n2["20 | next"] --> n3["30 | NULL"]
  end
  subgraph Circular["Singly circular list"]
    m1["10 | next"] --> m2["20 | next"] --> m3["30 | next"] --> m1
  end
```

## 2. The Four Variants

| Variant | Links per node | Last node points to | Both-direction walk? |
|---|---|---|---|
| Singly linked | next | NULL | no |
| Doubly linked | prev + next | NULL (both ends) | yes |
| Singly circular | next | **first node** | forward, forever |
| Doubly circular | prev + next | first/last ring | yes, forever |

- **Circular list:** the last node's link points back to the first instead of NULL (CUET 2026 Q55 — answer "Circular"). Consequently **every node has a successor** — true only in a *singly circular* list among singly/doubly/circular options, because ordinary singly and doubly lists end in NULL (CUET 2024 Q57).
- **Doubly linked:** each node has `prev` and `next`; deletion of a given node is O(1) (no need to find its predecessor), at the cost of one extra pointer per node. The head's prev and tail's next are NULL — two sentinels to guard in code.
- **Circular applications:** round-robin CPU scheduling (cycle through processes forever), repeatedly cycling players in games, music playlists on repeat, implementing queues where rear→next = front. The common thread: the workload itself is cyclic, so the structure should be too — no special "restart at head" code needed.

> **Trap:** "Every node has a successor" ⇒ **singly circular** linked list, not plain singly or doubly. In non-circular lists the tail's next is NULL, so the tail has no successor. Also beware: traversing a circular list with `while (temp != NULL)` loops forever — the stop condition must be `temp->next != head` (or a lap counter).

## 3. Traversal & Linear Search

Walk from head until NULL:

```c
temp = head;
while (temp != NULL) {
    /* visit temp->data */
    temp = temp->next;
}
```

**Finding the last node** (CUET 2024 Q59): stop when the *link* is NULL, not the node:

```c
while (temp->link != NULL)  temp = temp->link;
```

A single `if` advances only one node — the `while` is essential. The distinction between the two loops matters: `temp != NULL` walks *past* the tail (used to visit every node), while `temp->link != NULL` stops *on* the tail (used when you need to attach something after it). Testing `temp->link != data` or `temp->data == Num` — the other CUET distractors — searches for a value, not for the structural end.

**LIST-SEARCH(L, k)** — the CLRS pseudocode CUET asked to reorder twice (2025 Q61, 2026 Q59). Correct order:

```c
x = L.head;                      /* (B)/(A): start at head        */
while (x != NIL && x.key != k)   /* (A)/(B): until end or match   */
    x = x.next;                  /* (C)/(D): advance inside loop  */
return x;                        /* (D)/(C): match or NIL         */
```

So the sequence is **init → loop-condition → advance → return**: (B),(A),(C),(D) in 2025's labelling and A,B,D,C in 2026's. Returns NIL if k is absent — the `x != NIL` test must come *first* in the condition, because evaluating `x.key` on NIL would crash (short-circuit evaluation saves you). Worst case O(n): the key may be last or missing.

### Worked Example 1 — search trace
List 7 → 3 → 9 → NULL, search k = 9: x = node(7), key ≠ 9 → advance; x = node(3), key ≠ 9 → advance; x = node(9), condition `x.key != k` false → exit loop, return node(9). Search k = 5 instead: three advances reach NIL, first condition fails, return NIL. Either way each node is examined at most once.

## 4. Insertion — Pointer Steps

Order of pointer assignments matters: **link the new node first, then redirect the old link**, or you lose the rest of the list. The rule of thumb: never overwrite the only pointer that reaches some portion of the list until a replacement path exists.

```mermaid
flowchart TD
  A["Insert new after node p"] --> B["Step 1: new->next = p->next"]
  B --> C["Now new reaches p's old successor"]
  C --> D["Step 2: p->next = new"]
  D --> E["Chain: p -> new -> old successor"]
  F["Wrong order: p->next = new first"] --> G["Old successor's address overwritten"]
  G --> H["Rest of list orphaned: memory leak"]
```

**At head — O(1):**
```c
new->next = head;   /* 1. new node points to old first */
head = new;         /* 2. head moves to new node       */
```
Text diagram: `head → [10] → [20] → NULL` becomes `head → [5] → [10] → [20] → NULL`. Swapping these two lines would make `new->next = new` (head already moved) — a one-node self-loop.

**After a given node p — O(1):**
```c
new->next = p->next;  /* 1. new points to p's successor */
p->next = new;        /* 2. p points to new             */
```
`… [p] → [q] …` becomes `… [p] → [new] → [q] …`. Doing step 2 first would overwrite p->next and orphan q — the classic bug.

**At tail:** O(1) if a tail pointer is kept; otherwise O(n) to find the last node (the `while (temp->link != NULL)` walk above), then link it. In a **circular** list kept via a `last` pointer, both ends are O(1): insert at head is `new->next = last->next; last->next = new;`, insert at tail additionally moves `last = new` — one reason circular-with-last is the preferred queue backing.

## 5. Deletion — Pointer Steps

**Delete head — O(1):** `p = head; head = head->next; free(p);`

**Delete node after p — O(1):**
```c
q = p->next;        /* victim          */
p->next = q->next;  /* bypass victim   */
free(q);            /* release memory  */
```
`[p] → [q] → [r]` becomes `[p] → [r]`. In a **doubly** list, deleting node q itself is O(1): `q->prev->next = q->next; q->next->prev = q->prev;` (guard the NULL ends). This asymmetry is a favourite exam comparison: a singly list cannot step backwards from q to find its predecessor, so it must search from the head — O(n) — while the doubly list already stores the predecessor in `q->prev`.

Deleting by *value* in a singly list is O(n): search for the predecessor first. Every removed node must be `free`d or the program leaks memory; and never touch `q->next` *after* `free(q)` — save the bypass target before releasing.

### Worked Example 2 — delete by value
List 4 → 8 → 15 → NULL, delete 8: walk with two pointers, prev = node(4), curr = node(8); match → `prev->next = curr->next` (4 now points to 15), `free(curr)`. Result 4 → 15 → NULL. Deleting the head value 4 instead needs the special case `head = head->next` — there is no predecessor node to rewire.

## 6. Reversing a Singly Linked List — 3 Pointers

Iterative reversal in O(n) time, O(1) space:

```c
prev = NULL;  curr = head;
while (curr != NULL) {
    next = curr->next;   /* save the rest      */
    curr->next = prev;   /* flip the arrow     */
    prev = curr;         /* advance prev       */
    curr = next;         /* advance curr       */
}
head = prev;             /* prev is the new head */
```

Why three pointers: flipping `curr->next` destroys the only route to the remaining nodes, so `next` must save that route *before* the flip; `prev` remembers where the flipped arrow should point. Each iteration converts one arrow; the invariant is "everything left of curr is already reversed, headed by prev".

```mermaid
flowchart TD
  S["prev = NULL, curr = head"] --> C{curr != NULL?}
  C -->|yes| N["next = curr->next (save)"]
  N --> F["curr->next = prev (flip)"]
  F --> P["prev = curr (advance)"]
  P --> A["curr = next (advance)"]
  A --> C
  C -->|no| H["head = prev: reversal done"]
```

Trace on 1→2→3→NULL: after pass 1, `1→NULL`, prev=1; pass 2, `2→1→NULL`; pass 3, `3→2→1→NULL`; head = 3. Each arrow flips exactly once. Note the new head is **prev**, not curr — curr is NULL when the loop exits, a classic off-by-one option in MCQs.

> **Trick:** Reciting "save, flip, advance, advance" fixes the four-line loop in memory. The most common wrong option in MCQs reverses without saving `next`, which truncates the list.

## 7. Standard Two-Pointer Algorithms

**Cycle detection — Floyd's tortoise & hare:** slow moves 1 step, fast moves 2. If they ever meet, a cycle exists; if fast reaches NULL, no cycle. O(n) time, O(1) space. Why it works: once both pointers are inside the cycle, the gap between them shrinks by exactly 1 per step (relative speed 2 − 1 = 1), so they must collide within one lap — they can never "jump over" each other. To find the cycle's start: reset slow to head, then move both 1 step at a time — they meet at the entry node.

### Worked Example 3 — Floyd on a lasso
List 1→2→3→4→5→back to 3 (cycle 3→4→5→3). Steps (slow, fast): (1,1) → (2,3) → (3,5) → (4,4) — meet at 4, cycle confirmed in 3 iterations. Hashing visited nodes also detects the cycle but costs O(n) extra space; Floyd is the O(1)-space answer exams want.

**Finding the middle:** slow 1 step, fast 2 steps from head; when fast hits the end, **slow is at the middle** (second middle for even length, with the `fast && fast->next` loop). One pass, O(n) — fast covers the list at double speed, so when it finishes n steps slow has done n/2. On 1→2→3→4→5: fast ends at 5 after 2 double-steps, slow sits at 3 ✓.

**Merging two sorted lists:** repeatedly compare the two heads, splice the smaller node onto the result, advance that list; attach the remainder when one runs out. O(n + m) time, O(1) extra space (relinking nodes, no new allocation). Merging 1→4→7 with 2→3→9: take 1, 2, 3, 4, then attach 7 and 9's remainders in order → 1→2→3→4→7→9. This merge is the heart of merge sort on lists — and lists are the one structure where merge sort needs no auxiliary array, since splicing is free.

## 8. Linked List vs Array

| Feature | Array | Linked List |
|---|---|---|
| Random access | O(1) via Base + i×w | O(n) traversal |
| Insert/delete at front | O(n) shifting | O(1) |
| Insert/delete after known node | O(n) | O(1) |
| Search (unsorted) | O(n) | O(n) |
| Size | fixed (static, compile-time) | dynamic (malloc/free) |
| Memory per element | data only | data + 1 pointer (singly) or 2 (doubly) |
| Cache locality | excellent — contiguous | poor — pointer chasing |
| Binary search | yes, if sorted | impractical (no O(1) middle) |

> **Remember:** Lists win on *structural change* (splice = pointer swap); arrays win on *access* and cache performance. A list also never needs a contiguous block, so it can use fragmented free memory. Binary search dies on lists because even *reaching* the middle costs O(n), wiping out the halving benefit.

## 9. Complexity Summary

| Operation | Singly | Doubly (node given) | Circular singly |
|---|---|---|---|
| Insert at head | O(1) | O(1) | O(1) (fix last→first) |
| Insert at tail | O(n) / O(1) with tail ptr | O(1) with tail ptr | O(1) via last pointer |
| Delete given node | O(n) (need predecessor)* | O(1) | O(n)* |
| Search / traverse | O(n) | O(n) | O(n) |
| Reverse | O(n) | O(n) | O(n) |

*O(1) trick: copy the successor's data into the node and delete the successor — fails for the tail, and is invalid if other pointers reference the successor node. Know it as a trick question answer, not as production practice.

## Shortcut Tricks & Exam Hacks

1. **Every node has a successor ⇒ singly circular list.** NULL-terminated lists always have one node without a successor.
2. **Last node code: `while (temp->link != NULL) temp = temp->link;`** — while, not if; test the link, not the data.
3. **LIST-SEARCH order: head → while(x≠NIL && x.key≠k) → x = x.next → return x.** CUET asked this twice with shuffled labels — identify the four *roles*, never memorize letters.
4. **Insert: link new node FIRST, redirect old link SECOND.** Reverse order orphans the list.
5. **Reverse = save, flip, advance, advance**; new head is `prev`, not `curr`.
6. **Slow/fast pointers:** meeting ⇒ cycle; fast at end ⇒ slow at middle. Both O(n), O(1) space.
7. **Doubly list deletes a given node in O(1)**; singly needs the predecessor (O(n)) — a favourite comparison.
8. **Circular lists = round-robin anything** (CPU scheduling, repeated playlists); stop traversal at head, never at NULL.
9. **Self-referential struct** = a struct containing a pointer to its own type — the definition behind every node.

## FAQ — PYQ Patterns

### Q: In which linked list does every node have a successor?
Singly circular linked list — the last node links back to the first, so no node ends in NULL. Ordinary singly and doubly lists have a tail with next = NULL. CUET 2024 Q57.

### Q: Which code finds the last node of a singly linked list?
`while (temp->link != NULL) temp = temp->link;` — loop until the next pointer is NULL. An `if` advances just one node; comparing data or link against a value searches, not traverses. CUET 2024 Q59.

### Q: What is the correct order of LIST-SEARCH(L, k) pseudocode?
Initialize x = L.head, then `while (x ≠ NIL and x.key ≠ k)`, advance `x = x.next` inside the loop, finally `return x`. CUET 2025 Q61 (B,A,C,D) and CUET 2026 Q59 (A,B,D,C) — same algorithm, different labels; always identify the four roles, not the letters.

### Q: In which list does the last node's link point to the first node?
Circular linked list — traversal can continue round the ring instead of stopping at NULL. CUET 2026 Q55.

### Q: How do I detect a cycle in O(1) extra space?
Floyd's algorithm: slow pointer steps 1, fast steps 2; they meet iff a cycle exists (the gap shrinks by 1 per step inside the loop). Hashing visited nodes also works but costs O(n) space.

### Q: Why is insertion at the head of a list O(1) but O(n) in an array?
A list only rewires two pointers (new->next = head; head = new). An array must shift all n elements one slot right to keep memory contiguous.

### Q: How do I reverse a list without extra memory?
Three pointers prev/curr/next: save the rest, flip curr's arrow to prev, advance both. O(n) time, O(1) space; new head = prev. Recursive reversal also works but uses O(n) call-stack space.

## Quick Revision Sheet

- Node = data + next (self-referential struct); head points to first; last->next = NULL (ordinary) or first (circular).
- Singly: one-way; doubly: prev + next, O(1) delete of given node; circular: every node has a successor.
- Traversal/search O(n); no random access; malloc creates nodes, free releases them.
- Last node: while (temp->link != NULL) temp = temp->link.
- LIST-SEARCH: x = head → while x≠NIL && key≠k → x = x.next → return x (NIL check first).
- Insert after p: new->next = p->next; p->next = new (order matters!).
- Delete after p: q = p->next; p->next = q->next; free(q).
- Reverse: prev/curr/next 3-pointer loop — save, flip, advance, advance; head = prev, O(n)/O(1).
- Floyd cycle: 1-step vs 2-step meet (gap closes by 1/step); middle: slow at centre when fast ends.
- Merge sorted lists: compare heads, splice smaller, O(n+m), O(1) extra space.
- Arrays: O(1) access, cache-friendly, fixed size; lists: O(1) splices, dynamic, pointer overhead.