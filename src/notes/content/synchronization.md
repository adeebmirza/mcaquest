Synchronization is how concurrent processes share resources without corrupting data — and deadlock is what happens when they wait on each other forever. This is the largest OS block in CUET PG: 13 PYQs across 2024–2026, mixing definitions, code ordering, match-the-list, and two numerical patterns (Banker's algorithm and the deadlock-free resource count). Every recurring pattern is covered below with full working, including the NTA-dropped Banker's question and the assertion–reason subtlety from 2026.

## 1. Race Conditions & the Critical-Section Problem

A **race condition** occurs when several processes access shared data concurrently and the result depends on the order of access. Classic example: a shared `counter` starts at 5; a producer does `counter++` and a consumer does `counter--`. Each compiles to three machine steps (load register, add/sub, store). If the two interleave as load(5), load(5), +1, store(6), −1, store(4), the final value is 4 — but 6 and 5 are also possible. Same code, three answers: the order decided the result.

The code region touching shared data is the **critical section**. General structure of a process (CUET 2025 Q48): **entry section → critical section → exit section → remainder section** — request permission, do the work, release, carry on. The exam scrambles these four labels and asks you to order them: (C), (A), (D), (B).

```mermaid
flowchart TD
  A["Entry section (request permission)"] --> B["Critical section (touch shared data)"]
  B --> C["Exit section (release)"]
  C --> D[Remainder section]
  D --> A
```

A correct solution must satisfy three requirements (CUET 2026 Q45):

1. **Mutual exclusion** — at most one process inside its critical section.
2. **Progress** — if nobody is inside, only processes wanting in decide, and the choice cannot be postponed forever.
3. **Bounded waiting** — a limit exists on how many times others may enter before a waiting process gets its turn.

> **Trap:** "Race condition" listed among requirements is the classic distractor — it is the *defect to prevent*, not a requirement (CUET 2026 Q45). Requirements = mutual exclusion, progress, bounded waiting.

**Peterson's solution** (two processes, software only): shared `flag[2]` and `turn`. Process i executes `flag[i] = true; turn = j;` then busy-waits while `flag[j] && turn == j`. Setting `turn` to the *other* process is the polite move: if both raise flags simultaneously, `turn` holds one value and breaks the tie, so exactly one enters. All three requirements hold (on modern CPUs, memory barriers are needed because loads/stores may reorder).

**Hardware support:** `test_and_set(&lock)` reads-and-sets a bit **atomically**, returning the old value; `swap(&a,&b)` exchanges two booleans atomically. Spin on these to build locks: `while (test_and_set(&lock)) ;` — first caller sees false and enters, everyone else spins. Busy waiting = **spinlock**: wastes CPU but avoids a context switch, so it wins for very short critical sections on multiprocessors. Plain spinlocks do not guarantee bounded waiting unless extra bookkeeping is added.

## 2. Semaphores & Mutex

A **semaphore** S is an integer accessed only via two atomic operations: **wait (P)**: while S ≤ 0 block; then S−−. **signal (V)**: S++. A proper implementation blocks (sleeps) rather than spins, and wakes one waiter on signal — so no busy waiting in the waiting loop itself.

| Type | Range | Use |
|---|---|---|
| Counting | 0 … N | N identical resources (e.g., free buffer slots) |
| Binary | 0 or 1 | Mutual exclusion — behaves like a **mutex** |

A **mutex** is a binary lock with **ownership**: only the locker unlocks it. A binary semaphore has no owner — anyone can signal it, which is exactly what makes producer/consumer work (the producer signals `full`, the consumer waits on it). `wait(S)`/`signal(S)` on condition variables are also the vocabulary of **monitors** — a high-level construct where only one process is active inside at a time (CUET 2024 Q53 matched wait/signal ↔ condition variable).

> **Trap:** Reversing wait order causes deadlock: producer doing `wait(mutex)` *before* `wait(empty)` can hold the lock while the buffer is full — the consumer needs that same mutex to drain an item, so nobody can move. Always wait on the counting semaphore first, mutex second. Reversing the *signals* is harmless (only less prompt); reversing the *waits* is fatal.

## 3. Classic Problems

### Producer–Consumer (bounded buffer)

Semaphores: `empty = n` (free slots), `full = 0` (filled slots), `mutex = 1` (buffer lock). Invariant: empty + full = n at quiescent points.

```mermaid
sequenceDiagram
  participant P as Producer
  participant B as Buffer
  participant C as Consumer
  P->>P: wait(empty)
  P->>P: wait(mutex)
  P->>B: insert item
  P->>P: signal(mutex)
  P->>P: signal(full)
  C->>C: wait(full)
  C->>C: wait(mutex)
  C->>B: remove item
  C->>C: signal(mutex)
  C->>C: signal(empty)
```

Producer order (CUET 2026 Q49): **wait(empty) → wait(mutex) → produce & insert → signal(mutex) → signal(full)** — the exam's letter order B, D, C, E, A. The consumer mirrors it with full/empty swapped. Each wait guards a different danger: `empty` prevents overfilling, `mutex` prevents simultaneous index corruption, and the signals advertise the new state to the other side.

### Readers–Writers

Many readers may read simultaneously; a writer needs exclusive access. First reader locks the data (`wait(wrt)`), last reader releases it; a `readcount` protected by its own mutex tracks readers:

```text
Reader: wait(mutex); readcount++; if (readcount == 1) wait(wrt); signal(mutex);
        ... read ...
        wait(mutex); readcount--; if (readcount == 0) signal(wrt); signal(mutex);
Writer: wait(wrt); ... write ...; signal(wrt);
```

In this first readers–writers variant, no reader waits unless a writer holds the lock — which can starve writers if readers keep arriving. Variants flip the bias; exams usually just ask who locks first and who unlocks last.

### Dining Philosophers (CUET 2025 Q41)

Five philosophers, one chopstick (semaphore) between each pair; classically **solved using semaphores** with a limiting mechanism to break the circular wait — allow at most 4 philosophers at the table, or make one philosopher pick up right-first (asymmetric), or grab both chopsticks atomically inside a mutex. If all five grab their left chopstick simultaneously, every semaphore is 0 and everyone waits forever — a live deadlock the naive solution creates. Overlays, mutual exclusion alone, and bounded waiting (the CUET distractors) are not solutions.

## 4. Deadlock — Definition & the Four Conditions

**Deadlock:** a set of processes where each waits for an event (usually resource release) that only another process *in the same set* can cause (CUET 2025 Q37, CUET 2026 Q46). Thrashing (excessive paging), pooling and paging are the standard distractors.

**Four Coffman conditions — all must hold simultaneously** (CUET 2025 Q42):

1. **Mutual exclusion** — at least one resource is non-sharable.
2. **Hold and wait** — a process holds resources while requesting more.
3. **No preemption** — resources released only voluntarily.
4. **Circular wait** — P₀ waits for P₁'s resource, P₁ for P₂'s, …, Pₙ for P₀'s.

Circular wait implies hold and wait, so the four are not fully independent — but the exam statement "must hold simultaneously" is the keyed truth; "completely independent" is false.

**Resource-allocation graph (RAG):** processes = circles, resources = boxes; request edge P→R, assignment edge R→P. **No cycle → no deadlock.** A cycle with single-instance resources → deadlock; with multi-instance resources a cycle is only *necessary*, not sufficient (a process outside the cycle may release an instance and break it).

```mermaid
flowchart LR
  P1((P1)) -->|requests| R2["R2, held by P2"]
  R1["R1, held by P1"] -->|assigned to| P1
  P2((P2)) -->|requests| R1
  R2 -->|assigned to| P2
```

Two processes, two single-instance resources, one cycle → deadlock. This is the minimal picture behind every definition question.

> **Remember:** The request–wait protocol ("request before use, wait if unavailable, release after") is true but does **not** by itself explain deadlock — all four conditions must hold together. CUET 2026 Q51 tested exactly this assertion–reason subtlety: both statements correct, reason not the correct explanation.

## 5. Handling Deadlocks — Four Strategies

| Strategy | Idea | Examples |
|---|---|---|
| **Prevention** | Structurally break one Coffman condition | Request all resources at once (no hold&wait); total ordering of resource types (no circular wait); allow preemption |
| **Avoidance** | Grant only if system stays **safe** | Banker's algorithm (multi-instance), RAG + claim edges (single instance) |
| **Detection & recovery** | Let it happen, find cycles, fix | Wait-for graph; **recovery = process termination or resource preemption** (CUET 2025 Q43) |
| Ignore | Ostrich algorithm | What UNIX/Windows mostly do |

Prevention detail per condition: mutual exclusion can rarely be broken (printers are inherently non-sharable; spooling virtualizes them). Hold-and-wait is broken by all-or-nothing requests (low utilization, possible starvation) or release-before-request. No-preemption is broken by forcibly taking resources from a waiting requester and restarting it later (works for CPU registers/memory snapshots, not printers). Circular wait is broken by numbering resource types and requiring requests in increasing order — the most practical prevention tool.

Avoidance never prevents structurally; it inspects each request and grants only if a safe sequence still exists — that needs each process's **maximum claim** declared in advance. Detection periodically runs a cycle search (wait-for graph for single instances, a Banker's-like scan for multi-instance); recovery then aborts all deadlocked processes, or aborts one at a time (by priority/cost) until the cycle breaks, or preempts resources and rolls victims back to a safe state — watch for starvation of the repeatedly chosen victim.

> **Trap:** Banker's algorithm is **avoidance**, never recovery — a repeated CUET distractor (CUET 2025 Q43). "Non-preemption" and "circular wait" are deadlock *conditions*, not cures.

## 6. Banker's Algorithm — Full Worked Example

Each process declares its **Max** claim. **Need = Max − Allocation.** A state is **safe** if some order lets every process finish: find a process with Need ≤ Work, pretend it finishes, add its Allocation back to Work, repeat.

```mermaid
flowchart TD
  A["Work = Available; all Finish = false"] --> B{"Exists unfinished Pi with Need ≤ Work?"}
  B -->|yes| C["Work = Work + Allocation of Pi; Finish i = true"]
  C --> B
  B -->|no| D{All finished?}
  D -->|yes| E[State is SAFE]
  D -->|no| F[State is UNSAFE]
```

System with resources A, B, C; **Available = (3, 3, 2)**:

| Process | Allocation | Max | Need = Max−Alloc |
|---|---|---|---|
| P0 | 0 1 0 | 7 5 3 | 7 4 3 |
| P1 | 2 0 0 | 3 2 2 | 1 2 2 |
| P2 | 3 0 2 | 9 0 2 | 6 0 0 |
| P3 | 2 1 1 | 2 2 2 | 0 1 1 |
| P4 | 0 0 2 | 4 3 3 | 4 3 1 |

Safe-sequence search, step by step (Work starts = Available):

| Step | Pick | Need ≤ Work? | Work after release (Work + Alloc) |
|---|---|---|---|
| 1 | P1 | (1,2,2) ≤ (3,3,2) ✓ | (3,3,2)+(2,0,0) = (5,3,2) |
| 2 | P3 | (0,1,1) ≤ (5,3,2) ✓ | (5,3,2)+(2,1,1) = (7,4,3) |
| 3 | P4 | (4,3,1) ≤ (7,4,3) ✓ | (7,4,3)+(0,0,2) = (7,4,5) |
| 4 | P2 | (6,0,0) ≤ (7,4,5) ✓ | (7,4,5)+(3,0,2) = (10,4,7) |
| 5 | P0 | (7,4,3) ≤ (10,4,7) ✓ | (10,4,7)+(0,1,0) = (10,5,7) |

All five finish → **⟨P1, P3, P4, P2, P0⟩ is a safe sequence** (others exist too, e.g. ⟨P1, P4, P3, P2, P0⟩; any one suffices). At step 1, P0 fails since (7,4,3) ≰ (3,3,2) — skip it and try the next process; only if *no* process fits is the state unsafe.

**Granting a request:** when Pi requests X, first check X ≤ Need and X ≤ Available; then *pretend* to grant (Available −= X, Allocation += X, Need −= X) and run the safety check. Safe → grant for real; unsafe → restore and make Pi wait. **Worked:** P1 requests (1,0,2): within Need (1,2,2) ✓, within Available (3,3,2) ✓; pretend-grant gives Available (2,3,0), and ⟨P1, P3, P4, P0, P2⟩ still finishes → grant. But then P4 requesting (3,3,0) fails Availability, and P0 requesting (0,2,0) would leave a state where nobody can finish → deny.

**Unsafe ≠ deadlocked:** an unsafe state means deadlock is *possible* if everyone requests the maximum; safe → no deadlock possible; deadlock → always unsafe. The Banker keeps the system in the safe inner region.

> **Trick:** In exam safe-sequence questions, start with the smallest Need — it is almost always first in the intended sequence. Multiple safe sequences can exist; CUET 2024 Q49 was dropped precisely because four different listed sequences were all safe.

## 7. The Deadlock-Free Resource Formula

**n processes, each needing at most k units of one resource type R → deadlock-free iff R ≥ n(k−1) + 1.**

Logic: worst case every process holds k−1 units and asks for one more. That stalls exactly n(k−1) units; **one extra unit** lets somebody reach k, finish, and release everything — the freed units then cascade through the rest.

**Worked (CUET 2024 Q48):** n = 4, k = 5 → R ≥ 4×(5−1)+1 = **17**. With 16 units, each process could hold 4 and wait forever; 17 guarantees progress. Note 20 (= n×k) also works but is not the *minimum* — it was the first distractor option.

> **Trap:** The question asks the **minimum** — answer n(k−1)+1, not n×k. Reverse form: given R units and max need k, the max number of processes that can never deadlock is ⌊(R−1)/(k−1)⌋. Unequal needs: deadlock-free iff R ≥ Σ(kᵢ−1) + 1.

## 8. Starvation vs Deadlock

| | Deadlock | Starvation |
|---|---|---|
| Meaning | Circular wait; nobody in the set can proceed | Low-priority process waits indefinitely while others keep passing |
| Blocked processes | All wait on each other | System keeps making progress — just not for the victim |
| Cause | All four Coffman conditions | Unfair policy (priority, SJF) |
| Cure | Prevention/avoidance/detection | **Aging** |

Deadlock ⇒ starvation, but starvation does not imply deadlock. **Livelock:** processes keep changing state (politely retrying, stepping aside for each other) without progressing — like two people in a corridor endlessly mirroring each other. Busy-waiting spinlocks can livelock; blocked deadlock cannot, since nobody changes state.

## Shortcut Tricks & Exam Hacks

1. **CS requirements = MEP:** Mutual exclusion, Progress, bounded waiting. Race condition is the bug, never a requirement.
2. **CS code order:** entry → critical → exit → remainder.
3. **Producer order:** wait(empty), wait(mutex), insert, signal(mutex), signal(full). Counting semaphore before mutex, always; reversing signals is safe, reversing waits is deadlock.
4. **Deadlock needs all 4 conditions simultaneously**; breaking any one prevents it.
5. **Banker's:** Need = Max − Alloc; scan for Need ≤ Work; Work += Alloc; smallest Need first; unsafe ≠ deadlocked.
6. **Deadlock-free minimum R = n(k−1) + 1.** 4 processes × max 5 → 17; max safe processes = ⌊(R−1)/(k−1)⌋.
7. **Recovery = termination or preemption; Banker's = avoidance.** Don't mix the buckets.
8. **Dining philosophers → semaphores** (with a limit-4/odd-order/atomic-grab trick).
9. **RAG:** no cycle ⇒ no deadlock; cycle ⇒ deadlock only for single-instance resources.
10. **First reader locks, last reader unlocks** — and readcount needs its own mutex.

## FAQ — PYQ Patterns

### Q: What is the minimum number of resource units so n processes with max need k never deadlock?
n(k−1)+1: park k−1 units in every process, then one spare unit unblocks somebody. For 4 processes needing 5 each, the answer is 17, not 20. CUET 2024.

### Q: How do I check which sequences are safe in a Banker's-algorithm question?
Compute Need = Max − Allocation, set Work = Available, and simulate each proposed order: every step needs Need ≤ Work, then Work += Allocation. In CUET 2024 Q49 (dropped by NTA) with Available (4,4,5) and Needs P1(7,4,3), P2(1,2,2), P3(6,0,0), P4(0,1,1), all four listed sequences — including P4→P2→P3→P1 — turned out safe, which is why no option was correct.

### Q: Processes blocked waiting for resources held by each other — what is this called?
Deadlock (the deadlock state). Thrashing is excessive paging, pooling is resource reuse — standard distractors. CUET 2025 and CUET 2026 both asked the definition verbatim.

### Q: Do the four deadlock conditions have to hold together?
Yes — mutual exclusion, hold and wait, no preemption and circular wait must hold **simultaneously**. They are not independent alternatives. CUET 2025.

### Q: Which of these recovers from a deadlock that has already occurred?
Process termination (or resource preemption). Banker's algorithm prevents entering unsafe states beforehand — it cannot fix an existing deadlock. CUET 2025.

### Q: What is the correct semaphore operation order for the producer in the bounded-buffer problem?
wait(empty) → wait(mutex) → produce/insert → signal(mutex) → signal(full): B, D, C, E, A. Waiting on mutex before empty risks deadlock with a full buffer. CUET 2026.

### Q: What must a critical-section solution satisfy, and what is the code layout?
Mutual exclusion, progress, bounded waiting; layout entry → critical → exit → remainder — (C), (A), (D), (B). CUET 2025 and CUET 2026.

### Q: When is a schedule conflict serializable?
When it can be transformed into a serial schedule by swaps of **non-conflicting** operations — such swaps preserve the order of every conflicting pair. (A DBMS cousin of concurrency that CUET 2024 slipped into the OS block.)

### Q: Match: critical region, working set, deadlock, wait/signal?
Critical region → mutual exclusion; working set → principle of locality; deadlock → circular wait; wait/signal → condition variable. CUET 2024.

### Q: Does the request–wait–release protocol explain why deadlocks occur?
Both facts are true, but the protocol alone is not the explanation — deadlock additionally needs all four Coffman conditions at once. CUET 2026 assertion–reason: both correct, reason not the correct explanation.

### Q: How can the dining philosophers problem be solved?
Use of semaphores — one per chopstick plus a limiting mechanism (at most 4 at the table, one asymmetric philosopher, or atomic both-chopstick pickup) to break circular wait. CUET 2025.

## Quick Revision Sheet

- Race condition = order-dependent shared-data result; fix inside critical sections.
- CS solution: mutual exclusion + progress + bounded waiting; entry/critical/exit/remainder.
- Peterson: flags + turn (2 processes); test-and-set/swap: atomic hardware locks (spinlocks).
- Semaphore: wait(P) decrements/blocks, signal(V) increments; counting vs binary; mutex = owned binary lock; monitors use wait/signal on condition variables.
- Producer: wait(empty), wait(mutex), insert, signal(mutex), signal(full); consumer mirrors; empty + full = n.
- Readers–writers: first reader locks, last unlocks; writers exclusive. Philosophers: semaphores + limit 4.
- Deadlock: all 4 Coffman conditions simultaneously; RAG cycle necessary (sufficient only for single instances).
- Prevention breaks a condition; avoidance = Banker's (safe states); detection + recovery = kill/preempt; or ignore (ostrich).
- Banker's: Need = Max − Alloc; safe sequence via Need ≤ Work, Work += Alloc; request granted only if pretend-state stays safe; unsafe ≠ deadlock.
- Deadlock-free iff R ≥ n(k−1)+1 (unequal: Σ(kᵢ−1)+1); starvation cured by aging; deadlock ≠ starvation ≠ livelock.