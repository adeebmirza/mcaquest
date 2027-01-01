Stacks (LIFO) and queues (FIFO) are the two restricted-access linear structures, and together with priority queues they form a reliable scoring block: CUET has asked 4 PYQs and JMI 2 in recent papers — mostly "which is / isn't an application", implementation choices, and O(1)-vs-O(n) complexity matching. The conversion and evaluation algorithms below are the mechanical core; once you can trace a stack on paper, every question in this topic is a free mark. This note also explains *why* LIFO is the natural shape of recursion and *why* the circular queue's modulo line exists — understanding the mechanism makes the application lists impossible to mix up.

## 1. Stack — Last In, First Out

A stack allows insertion and deletion at **one end only, called the top**. The last element pushed is the first popped — **LIFO** (JMI 2025 Q5: the true statement is "It follows Last In, First Out order"; a stack *is* a linear structure, but it is not FIFO and not a type of queue). Think of a stack of plates: you can only touch the top plate, and the plate you put down last is the one you pick up first.

| Operation | Meaning | Complexity |
|---|---|---|
| push(x) | insert x at top | O(1) |
| pop() | remove & return top | O(1) |
| peek()/top() | read top without removing | O(1) |
| isEmpty / isFull | status checks | O(1) |

- **Overflow:** pushing onto a full (array) stack.
- **Underflow:** popping from an empty stack.

```mermaid
flowchart TD
  A["push(x) requested"] --> B{"top == n - 1 ?"}
  B -->|yes| C["Overflow: reject"]
  B -->|no| D["top = top + 1; S[top] = x"]
  E["pop() requested"] --> F{"top == -1 ?"}
  F -->|yes| G["Underflow: reject"]
  F -->|no| H["x = S[top]; top = top - 1; return x"]
```

**Array implementation:** `int S[n]; int top = −1;` — push: `S[++top] = x;` pop: `return S[top−−];`. Full when `top == n−1`, empty when `top == −1`. The sentinel −1 works because it is one *below* the first valid slot: the first push pre-increments to 0. Trace push 10, 20, 30 then one pop on n = 5: top goes −1 → 0 → 1 → 2, S = [10, 20, 30, _, _]; pop returns 30 and top drops to 1. The cells above top still hold old values but are logically gone — a stack never clears memory, it just moves the boundary.

**Linked implementation:** push = insert at head, pop = delete head; both O(1), no fixed capacity, so overflow only when memory itself runs out.

```c
push:  new->next = top;  top = new;
pop:   p = top;  top = top->next;  x = p->data;  free(p);
```

### Applications of stacks (memorize this list)
Recursion & function-call management (activation records on the call stack), Tower of Hanoi, expression conversion (infix → postfix/prefix) and postfix evaluation, parenthesis matching, undo/redo in editors, browser back button, DFS and backtracking.

**Why recursion is LIFO:** each call pushes an *activation record* (parameters, locals, return address); the most recent call must finish first so control can return to its caller. Tracing factorial(3): push f(3) → push f(2) → push f(1); f(1) returns 1 and pops, f(2) returns 2×1 = 2 and pops, f(3) returns 3×2 = 6 and pops. Unwinding order is exactly reverse of calling order — that is the whole reason a stack, not a queue, manages calls. Runaway recursion exhausts the fixed call-stack region: the famous *stack overflow*.

**Tower of Hanoi:** moving n disks needs T(n) = 2T(n−1) + 1 = **2ⁿ − 1** moves (3 disks → 7, 4 disks → 15); the recursive solution is a textbook stack workload.

> **Trap:** CUET loves "which is NOT a stack application". A **voter polling station** is first-come-first-served → a *queue* (CUET 2024 Q61). A **priority queue** serves by priority (heap), not LIFO → also *not* a stack application (CUET 2026 Q52). Tower of Hanoi, recursion, postfix evaluation and parentheses matching are always genuine stack uses.

## 2. Precedence & Associativity

| Operator | Precedence | Associativity |
|---|---|---|
| ( ) | highest (forces order) | — |
| ^ (exponent) | high | **right to left** |
| × ÷ % | medium | left to right |
| + − | low | left to right |

Associativity decides ties: `a − b − c` = `(a − b) − c` (left), but `a ^ b ^ c` = `a ^ (b ^ c)` (right). The asymmetry is mathematical, not arbitrary: (2³)² = 64 while 2^(3²) = 512, and convention reads towers of exponents top-down. In conversion algorithms this means: on equal precedence, pop the stack top **unless the incoming operator is right-associative** — for `2^3^2`, the second `^` does *not* evict the first, giving postfix `2 3 2 ^ ^` = 2^9 = 512.

## 3. Infix → Postfix (Shunting-Yard with a Stack)

Scan left to right:

1. **Operand** → append to output.
2. **`(`** → push.
3. **`)`** → pop to output until `(` is popped (discard the pair).
4. **Operator op** → while stack top is an operator of **higher precedence, or equal precedence and op is left-associative**, pop it to output; then push op.
5. End of input → pop everything remaining.

The invariant: the stack holds operators whose *left* operand is done but whose *right* operand might still be extended by a higher-precedence operator — so they wait, LIFO, until something weaker arrives.

```mermaid
flowchart TD
  T["Read next token"] --> Q{Token type?}
  Q -->|operand| O["Append to output"]
  Q -->|"("| P["Push onto stack"]
  Q -->|")"| R["Pop to output until '(' removed"]
  Q -->|operator| C{"Top has higher prec, or equal and left-assoc?"}
  C -->|yes| D["Pop top to output, re-check"]
  D --> C
  C -->|no| E["Push operator"]
  O --> T
  P --> T
  R --> T
  E --> T
```

### Worked Example 1 — (A + B) × C − D
| Token | Stack (bottom→top) | Output |
|---|---|---|
| ( | ( | |
| A | ( | A |
| + | ( + | A |
| B | ( + | A B |
| ) | — | A B + |
| × | × | A B + |
| C | × | A B + C |
| − | − (× popped: higher prec) | A B + C × |
| D | − | A B + C × D |
| end | — | A B + C × D − |

Postfix: **AB+C×D−**.

### Worked Example 2 — A + B × C − D ÷ E
B × C binds first, D ÷ E next, then left-to-right + and −: **ABC×+DE÷−**. Check by evaluating shape: ((A + (B×C)) − (D÷E)). ✓

### Worked Example 3 — equal precedence, left associativity
`A − B + C`: on `+`, the top `−` has equal precedence and `+` is left-associative → pop `−` first. Output **AB−C+** = (A−B)+C. If you wrongly kept `−` on the stack you'd emit ABC+− = A−(B+C) — a different value. Equal-precedence handling is where most conversion errors happen.

### Infix → Prefix
Mirror method: reverse the infix (swapping `(` ↔ `)`), run the postfix algorithm with associativity ties flipped, then reverse the result. Direct shortcut for simple cases: fully parenthesize, then move each operator before its operands.

`(A + B) × C − D` → fully parenthesized `(((A+B)×C)−D)` → **−×+ABCD**. Verify: − ( × ( + A B ) C ) D = (A+B)×C − D ✓. Similarly `A + B × C` → **+A×BC**.

> **Trick:** Postfix = operators in the order they *execute*; prefix = operators moved to the front of their operand groups. No parentheses are ever needed in either form — precedence and position encode everything, which is why compilers and calculators use them.

## 4. Postfix Evaluation

Scan left to right: operand → push; operator → pop **two** (first pop = right operand, second = left), apply, push result. One pass, O(n) time, O(n) stack space; a valid postfix expression ends with exactly one value on the stack.

### Worked Example 4 — 5 3 + 8 2 − ×
| Token | Stack |
|---|---|
| 5, 3 | 5, 3 |
| + | 8 (5+3) |
| 8, 2 | 8, 8, 2 |
| − | 8, 6 (8−2) |
| × | 48 (8×6) |

Answer: **48**.

### Worked Example 5 — division order and exponents
`6 2 ÷` → pop 2 (right), pop 6 (left) → 6 ÷ 2 = **3**. `2 3 2 ^ ^` → inner ^ pops 2, 3 → 3² = 9; outer ^ pops 9, 2 → 2⁹ = **512** — confirming the right-associative conversion of 2^3^2.

> **Trap:** For − and ÷ the operand order matters: `6 2 −` = 6 − 2 = 4, not 2 − 6. Second-popped is the left operand.

## 5. Parenthesis Balancing

Scan the string: push every opening bracket; on a closing bracket, pop and check it matches the same type. Balanced iff no mismatch, no pop-on-empty, and the stack is **empty at the end**. `({[]})` balances; `([)]` fails (mismatched pop — the innermost open bracket must close first, which is LIFO by definition); `(()` fails (non-empty at end); `())` fails (pop on empty). O(n) time, O(n) space. This is the same mechanism compilers use to match braces, and the reason nested HTML/XML tags need a stack, not a counter — a counter can't detect the `([)]` cross-nesting error.

## 6. Queue — First In, First Out

Insert at the **rear** (enqueue), delete at the **front** (dequeue) — FIFO. Both O(1) with proper pointers. Fairness is the point: the earliest arrival leaves first, which models every real-world waiting line.

**Linear array queue:** `front` and `rear` indices. Enqueue: `Q[++rear] = x`. Dequeue: `return Q[front++]`. **The defect:** after several dequeues, front marches right and the vacated slots at the left can never be reused — the queue reports "full" (`rear == n−1`) while empty cells sit unused. Concretely, with n = 5: enqueue a,b,c,d,e (rear = 4), dequeue a,b,c (front = 3), then enqueue f fails even though slots 0–2 are empty. Shifting elements left to reclaim them costs O(n) per enqueue — unacceptable.

### Circular queue — the fix
Treat the array as a ring: indices wrap with **% n**. When rear reaches n−1, the next slot is 0, so the vacated front cells get reused and both operations stay O(1).

- Enqueue: `rear = (rear + 1) % n; Q[rear] = x;`
- Dequeue: `x = Q[front]; front = (front + 1) % n;`
- **Empty:** `front == −1` (sentinel convention).
- **Full:** `(rear + 1) % n == front`.

```mermaid
flowchart TD
  E["enqueue(x)"] --> F{"(rear + 1) % n == front ?"}
  F -->|yes| G["Queue full: reject"]
  F -->|no| H["rear = (rear + 1) % n; Q[rear] = x"]
  D["dequeue()"] --> I{"Queue empty?"}
  I -->|yes| J["Underflow: reject"]
  I -->|no| K["x = Q[front]; front = (front + 1) % n"]
  H --> W["rear wraps n-1 to 0, reusing freed slots"]
  K --> W
```

With the "sacrifice one slot" convention (front = rear = 0 start), full is `(rear + 1) % n == front` and empty is `front == rear`; a separate count or flag distinguishes them if all n slots are used — otherwise full and empty look identical, which is exactly why one slot is sacrificed.

### Worked Example 6 — wrap-around trace (n = 5, sacrifice-one-slot, front = rear = 0)
Enqueue a, b, c: rear 1, 2, 3; cells 1–3 hold a, b, c. Dequeue twice: front = 3? No — front advances 1, 2, returning a, b. Enqueue d, e: rear = 4, then (4+1)%5 = **0** — e lands in slot 0, the wrap in action. Now (rear+1)%n = 1 ≠ front = 2, so one more enqueue fits: f at slot 1, rear = 1, and (1+1)%5 = 2 == front → **full** with 4 live items in 5 slots. Every freed slot was reused; a linear queue would have died at rear = 4.

> **Remember:** The circular queue exists purely to reuse the front slots a linear queue wastes. Every wrap is `(index + 1) % n` — that single line is the most-asked formula here.

## 7. Deque (Double-Ended Queue)

Insertion and deletion are allowed at **both ends**: insertFront, insertRear, deleteFront, deleteRear — all O(1) in a doubly linked implementation or circular array.

- **Input-restricted deque:** insertion at one end only, deletion at both.
- **Output-restricted deque:** deletion at one end only, insertion at both.

A deque can simulate both a stack (use one end for insert and delete) and a queue (insert rear, delete front) — so it is the most *general* of the three, and any "which structure can act as both stack and queue" question points to it. Sliding-window maximum problems use a deque: candidates enter at the rear, expired or dominated candidates leave from either end, keeping the current maximum at the front in amortized O(1) per step.

## 8. Priority Queue

Each element carries a **priority**; deletion always removes the highest-priority (or lowest, in a min-priority queue) element — *not* the oldest. Insertion places elements by priority order (or anywhere, if a heap re-orders on delete). Ties are usually broken by arrival order, but the defining rule is priority first.

**Implementations (CUET 2024 Q56):** arrays, **heaps**, and linked lists are all valid — answer "(A), (C) and (D) only". A "Fibonacci *tree*" is not a priority-queue structure; the real variant is the Fibonacci **heap**, and the option's wording is the trap.

| Implementation | Insert | Delete-max/min | Peek |
|---|---|---|---|
| Unsorted array/list | O(1) | O(n) scan | O(n) |
| Sorted array/list | O(n) | O(1) | O(1) |
| Binary heap | O(log n) | O(log n) | O(1) |

The **binary heap** is the standard choice because it balances both operations at O(log n) (details in the Advanced Trees note). Applications: Dijkstra's shortest path, Prim's MST, Huffman coding, OS priority scheduling, event-driven simulation — every algorithm that repeatedly asks "give me the smallest/largest pending item".

## 9. Applications & Complexity Match-Up

**Queue applications:** CPU/process scheduling (ready queue), printer spooling, BFS traversal, keyboard/IO buffers, producer–consumer pipelines, call-center and polling-station lines (FCFS). The unifying test: does the *oldest* pending item deserve service next? If yes → queue; if the *newest* → stack; if the *most important* → priority queue.

**Complexity facts CUET 2026 Q60 mixed together:** deletion from a queue = **O(1)**; insertion (push) into a stack = **O(1)**; worst-case BST search = **O(n)** (skewed tree); quick sort worst case = **O(n²)**. So only queue-deletion and stack-push share the same order — answer "A and C only".

| Operation | Structure | Time |
|---|---|---|
| push / pop / peek | stack | O(1) |
| enqueue / dequeue | (circular) queue | O(1) |
| insert / delete both ends | deque | O(1) |
| insert / delete-max | binary-heap priority queue | O(log n) |
| search | stack/queue (no order) | O(n) |

> **Trap:** Don't confuse "worst-case BST search O(n)" with "average O(log n)", or quick sort's worst O(n²) with its average O(n log n). CUET's matching questions deliberately mix worst and average cases.

## Shortcut Tricks & Exam Hacks

1. **Stack = LIFO, queue = FIFO** — one line answers a whole JMI question (2025 Q5).
2. **NOT-a-stack list:** polling station (queue), priority queue (heap), BFS (queue), CPU FCFS scheduling (queue).
3. **NOT-a-queue list:** undo, recursion, Tower of Hanoi, DFS, parenthesis matching, postfix evaluation.
4. **Priority queue = array or linked list or heap**; "Fibonacci tree" is a decoy for Fibonacci heap.
5. **Postfix eval: second pop is the LEFT operand** for − and ÷.
6. **Precedence chant:** parentheses > ^ (right-assoc) > × ÷ % > + − (left-assoc).
7. **Circular queue full: (rear + 1) % n == front**; every advance is (i + 1) % n.
8. **O(1) club:** stack push/pop, queue enqueue/dequeue, deque ends. Heap ops are O(log n); scans are O(n).
9. **Hanoi moves = 2ⁿ − 1**; overflow = push on full, underflow = pop on empty — one-liners that appear as fill-in blanks.
10. **Equal precedence + left-assoc ⇒ pop before push**; right-assoc (^) ⇒ keep the old operator on the stack.

## FAQ — PYQ Patterns

### Q: Which of these is NOT an application of a stack?
Anything served in arrival or priority order. A voter polling station is FCFS → queue (CUET 2024 Q61); a priority queue is heap-ordered, not LIFO (CUET 2026 Q52). Tower of Hanoi, recursion, postfix evaluation and parenthesis matching are all stack applications.

### Q: What are the valid ways to implement a priority queue?
Arrays, linked lists and heaps — (A), (C), (D) only. The option "Fibonacci tree" is wrong because the actual structure is the Fibonacci *heap*. CUET 2024 Q56.

### Q: Which operations share the same order of complexity: queue deletion, worst-case BST search, stack insertion, quick sort worst case?
Queue deletion O(1) and stack insertion O(1) match; BST worst-case search is O(n) and quick sort worst case O(n²). Answer: A and C only. CUET 2026 Q60.

### Q: Is a stack FIFO or LIFO? Is it linear?
LIFO — last pushed, first popped. It is a linear data structure but not a queue variant. JMI 2025 Q5.

### Q: Can array memory be allocated at run time?
Not for a static array — its size is fixed at compile time; run-time sizing needs dynamic allocation (malloc) behind a pointer. Arrays are linear, homogeneous structures. JMI 2024 Q78.

### Q: How do I convert (A + B) × C − D to postfix and prefix?
Postfix by stack scan: AB+C×D−. Prefix by moving each operator before its operands: −×+ABCD. Evaluate either mentally to confirm it equals (A+B)×C − D.

### Q: Why does a circular queue beat a linear queue?
A linear queue can't reuse slots vacated by dequeues (rear hits n−1 while the front is empty). Wrapping indices with (i + 1) % n reuses them; full is (rear + 1) % n == front, keeping enqueue/dequeue O(1).

### Q: How does a stack implement recursion?
Each call pushes an activation record (locals, parameters, return address); returns pop in reverse call order — LIFO. factorial(3) pushes f(3), f(2), f(1) and unwinds 1 → 2 → 6. Too many nested calls overflow the fixed call stack.

## Quick Revision Sheet

- Stack: LIFO; push/pop/peek O(1); overflow = push when full, underflow = pop when empty.
- Array stack: top = −1 empty, top = n−1 full; push S[++top], pop S[top−−]. Linked stack: head ops, no capacity limit.
- Stack uses: recursion, Hanoi (2ⁿ − 1 moves), undo, expression conversion/eval, parenthesis matching, DFS, backtracking.
- Precedence: ( ) > ^ (R→L) > × ÷ % (L→R) > + − (L→R).
- Infix→postfix: operands out; pop higher-or-equal-precedence operators before pushing (except right-assoc ties); ')' pops to '('.
- Postfix eval: push operands; operator pops two (2nd pop = left operand); 5 3 + 8 2 − × = 48; 2 3 2 ^ ^ = 512.
- Queue: FIFO; enqueue rear, dequeue front, both O(1); circular wrap (i + 1) % n; full: (rear+1)%n == front.
- Deque: both ends O(1); input-/output-restricted variants; simulates stack and queue; sliding-window maximum.
- Priority queue: array/list/heap; heap gives O(log n) insert & delete, O(1) peek.
- Queue uses: CPU scheduling, BFS, buffers, spooling, FCFS lines.