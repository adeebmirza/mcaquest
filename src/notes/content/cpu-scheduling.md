CPU scheduling decides which ready process gets the CPU next — the heart of multiprogramming. CUET PG asked 4 questions in 2025–2026, all conceptual (scheduler names, algorithm–feature matching), but the standard numerical pattern — given arrival/burst times, compute the Gantt chart and average waiting/turnaround time — is the backbone of the topic and appears whenever numericals are set. This note gives full worked tables for FCFS, SJF, SRTF and Round Robin on one shared dataset, plus worked priority and HRTN examples, so you can both match definitions verbatim and grind any table the exam throws at you.

## 1. Schedulers & Scheduling Criteria

| Scheduler | Job | Also called | Frequency |
|---|---|---|---|
| Long-term | Admits jobs into the ready queue; controls degree of multiprogramming | Job scheduler | Infrequent (seconds) |
| **Short-term** | Picks which ready process runs next | **CPU scheduler** (CUET 2025 Q36) | Very frequent (ms) — must be fast |
| Medium-term | Swaps processes out of memory and back | Swapper | Occasional |

```mermaid
flowchart LR
  A[Job pool] -->|long-term admits| B[Ready queue]
  B -->|short-term dispatches| C[CPU]
  C -->|quantum expiry| B
  C -->|I/O request| D[I/O wait queue]
  D -->|I/O done| B
  C -->|exit| E[Terminated]
  B -->|medium-term swap out| F[Suspended on disk]
  F -->|swap in| B
```

Only the short-term scheduler is called the **CPU scheduler** — "asymmetric scheduler" in the CUET 2025 option list is pure distractor. The long-term scheduler decides *how many* processes compete (a good mix of I/O-bound and CPU-bound jobs); the short-term decides *which one* runs. Time-sharing systems often have no long-term scheduler at all — every new process goes straight into the ready queue.

Criteria: **CPU utilization** (keep CPU busy, maximize), **throughput** (processes completed per unit time, maximize), **turnaround time** (submission → completion), **waiting time** (total time spent in the ready queue), **response time** (submission → *first* response — minimize all three). Interactive systems optimize response time; batch systems optimize throughput and utilization.

**Non-preemptive:** once given, the CPU is kept until the process finishes or blocks. **Preemptive:** the OS can take the CPU away (timer interrupt) — needed for RR, SRTF, preemptive priority; improves responsiveness but risks races on shared data and adds context-switch overhead.

## 2. The Master Formulas

For each process, from the Gantt chart:

- **Completion Time (CT)** = time it finishes
- **Turnaround Time (TAT) = CT − AT** (arrival time)
- **Waiting Time (WT) = TAT − BT** (burst time)
- **Response Time (RT)** = first time it gets CPU − AT (equals WT only in non-preemptive algorithms)

Why WT = TAT − BT: turnaround counts *everything* the process experienced after arrival — running plus waiting. Subtract the running part (total burst) and only queue-waiting remains. This holds even with preemption, because the bursts still sum to BT.

Average = Σ ÷ number of processes. Sanity check: **Σ TAT = Σ WT + Σ BT**, always — a free error-detector in the exam hall.

### The dataset used for every algorithm below

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

Total burst = 16, so every schedule ends at t = 16 (no idle time after t = 0).

## 3. FCFS — First Come First Served

Simple FIFO queue, non-preemptive: the process that requests the CPU first gets it first (CUET 2026 Q44 matched FCFS to exactly this description). Order of arrival: P1, P2, P3, P4.

Gantt: `| P1 0–7 | P2 7–11 | P3 11–12 | P4 12–16 |`

| Process | CT | TAT = CT−AT | WT = TAT−BT |
|---|---|---|---|
| P1 | 7 | 7 | 0 |
| P2 | 11 | 9 | 5 |
| P3 | 12 | 8 | 7 |
| P4 | 16 | 11 | 7 |

Average TAT = (7+9+8+11)/4 = 35/4 = **8.75**; average WT = (0+5+7+7)/4 = 19/4 = **4.75**. Check: 35 = 19 + 16 ✓.

> **Trap:** FCFS suffers the **convoy effect** — one long CPU-bound job makes every short job behind it wait, giving poor average waiting time (CUET 2025 Q46 matched FCFS to "often long average waiting time"). Here P3 needs just 1 unit but waits 7 behind P1's 7-unit burst. FCFS is simple and starvation-free, but never optimal.

## 4. SJF — Shortest Job First (Non-preemptive)

Pick the process with the smallest **next CPU burst** among those *already arrived* (CUET 2025 Q40; CUET 2026 Q44 phrased it as "associates with each process the length of the next CPU burst"). Provably **optimal for average waiting time** among non-preemptive schedules: moving a short job before a long one reduces the short job's wait by more than it increases the long job's. Two practical problems: burst length must be **predicted**, and long jobs can **starve**.

Burst prediction uses **exponential averaging**: τₙ₊₁ = α·tₙ + (1−α)·τₙ, where tₙ is the actual last burst and τₙ the previous prediction; α = ½ weights history and recent behavior equally. I/O-bound processes tend to have short CPU bursts, so they naturally get favored.

At t = 0 only P1 has arrived → run it to 7. At t = 7 the ready set is {P2(4), P3(1), P4(4)} → P3, then tie P2/P4 broken by arrival → P2, then P4.

Gantt: `| P1 0–7 | P3 7–8 | P2 8–12 | P4 12–16 |`

| Process | CT | TAT | WT |
|---|---|---|---|
| P1 | 7 | 7 | 0 |
| P2 | 12 | 10 | 6 |
| P3 | 8 | 4 | 3 |
| P4 | 16 | 11 | 7 |

Average TAT = 32/4 = **8**; average WT = 16/4 = **4**.

> **Trap:** Never pick the globally shortest job — only among processes that have arrived by the decision instant. P3 (BT 1) cannot jump ahead of P1 which started at t = 0; SJF is non-preemptive, so P1 runs its full 7.

## 5. SRTF — Shortest Remaining Time First (Preemptive SJF)

On every arrival, compare the newcomer's burst with the running process's **remaining** time; preempt only if strictly smaller. Between arrivals nothing changes, so decision points are exactly: arrivals and completions.

Step-by-step on our data:
- t = 0: P1 runs (rem 7). t = 2: P2 arrives, 4 < 5 → preempt P1.
- t = 2: P2 runs. t = 4: P3 arrives, 1 < 2 → preempt P2.
- t = 4: P3 runs to completion at 5 (no new arrival before).
- t = 5: ready {P2 rem 2, P4(4), P1 rem 5} → P2 runs 5–7.
- t = 7: {P4(4), P1 rem 5} → P4 runs 7–11, then P1 runs 11–16.

Gantt: `| P1 0–2 | P2 2–4 | P3 4–5 | P2 5–7 | P4 7–11 | P1 11–16 |`

| Process | CT | TAT | WT |
|---|---|---|---|
| P1 | 16 | 16 | 9 |
| P2 | 7 | 5 | 1 |
| P3 | 5 | 1 | 0 |
| P4 | 11 | 6 | 2 |

Average TAT = 28/4 = **7**; average WT = 12/4 = **3**. Check: 28 = 12 + 16 ✓.

> **Remember:** SRTF gives the true minimum average waiting time overall — here 3 < SJF's 4 < FCFS's 4.75. If your SRTF average exceeds your SJF average, you made an arithmetic error. Equality is allowed when no preemption ever fires.

## 6. Round Robin (q = 2)

Each process gets at most one **time quantum q**, then goes to the back of the ready queue — FCFS + preemption (CUET 2025 Q46, CUET 2026 Q44). Convention: a process arriving at the same instant a quantum expires enters the queue **before** the preempted process (the arrival happened "during" the slice; the requeue happens at its end).

Queue evolution (q = 2):
- t = 0: [P1] → P1 runs 0–2 (rem 5); P2 arrives at 2 → [P2, P1]
- P2 runs 2–4 (rem 2); P3 arrives at 4 → [P1, P3, P2]
- P1 runs 4–6 (rem 3); P4 arrived at 5 → [P3, P2, P4, P1]
- P3 runs 6–7 (done, only 1 left) → [P2, P4, P1]
- P2 runs 7–9 (done) → [P4, P1]
- P4 runs 9–11 (rem 2) → [P1, P4]
- P1 runs 11–13 (rem 1) → [P4, P1]
- P4 runs 13–15 (done) → P1 runs 15–16 (done)

Gantt: `| P1 0–2 | P2 2–4 | P1 4–6 | P3 6–7 | P2 7–9 | P4 9–11 | P1 11–13 | P4 13–15 | P1 15–16 |`

| Process | CT | TAT | WT | RT |
|---|---|---|---|---|
| P1 | 16 | 16 | 9 | 0 |
| P2 | 9 | 7 | 3 | 0 |
| P3 | 7 | 3 | 2 | 2 |
| P4 | 15 | 10 | 6 | 4 |

Average TAT = 36/4 = **9**; average WT = 20/4 = **5**; average RT = (0+0+2+4)/4 = **1.5**. Nobody waits more than (n−1)·q before its first turn — that bounded response is RR's whole point.

**Quantum trade-offs:** q → ∞ gives FCFS; q → 0 gives processor sharing but context-switch overhead explodes (if q equals the switch time, half the CPU is wasted switching). Rule of thumb: q should be large compared to switch time, and ~80% of bursts should fit in one quantum. RR shines on **response time**, not average WT (here WT 5 > FCFS 4.75 — that is normal, not an error).

## 7. Priority, HRTN & Multilevel Queues

**Priority scheduling:** CPU goes to the highest-priority process (CUET 2026 Q44); preemptive or not; internally SJF is priority scheduling with priority = 1/predicted burst. Priorities may be **internal** (computed from time limits, memory needs, burst ratios) or **external** (set by users/administrators, importance, payment). Problem: **starvation** (indefinite blocking of low priority) → fix with **aging** (gradually raise the priority of long-waiting processes, e.g. +1 every 15 minutes).

**Worked priority example (non-preemptive, smaller number = higher priority):** P1 (AT 0, BT 4, pri 3), P2 (AT 1, BT 3, pri 1), P3 (AT 2, BT 1, pri 2). At t = 0 only P1 → runs 0–4. At t = 4 both P2 and P3 are ready; P2 has priority 1 → runs 4–7; P3 runs 7–8. WT: P1 = 0, P2 = 4−1 = 3, P3 = 7−2 = 5 → average **8/3 ≈ 2.67**.

**HRTN (Highest Response Ratio Next):** non-preemptive; pick max **response ratio = (waiting time + burst) ÷ burst**. Short jobs get high ratios immediately (small denominator); long jobs' ratios grow as they wait → **no starvation**. **Worked:** at a decision instant the ready set is A (waited 6, burst 3) and B (waited 4, burst 2): RR(A) = (6+3)/3 = 3, RR(B) = (4+2)/2 = 3 — tie; break by earlier arrival or shorter burst per the question's convention. If B had waited 5: RR(B) = 3.5 > 3 → B wins despite A waiting longer. HRTN balances SJF's short-job bias against FCFS's fairness.

**Multilevel queue:** ready queue split into fixed classes (system processes, interactive foreground RR, batch background FCFS); each process is **permanently assigned** to one queue; higher queues usually have absolute priority. **Multilevel feedback queue:** processes **move between queues** — used a full quantum → demoted (probably CPU-bound); waited too long → promoted (aging). Most general and most complex scheduler (CUET 2025 Q46 matching).

```mermaid
flowchart TD
  A[New job] --> Q0["Queue 0: RR, q = 8"]
  Q0 -->|uses full quantum| Q1["Queue 1: RR, q = 16"]
  Q1 -->|uses full quantum| Q2["Queue 2: FCFS"]
  Q2 -->|aging: waited too long| Q1
```

The feedback design *approximates SJF without knowing bursts*: short/interactive jobs finish inside the top quantum and stay high; CPU hogs sink to the bottom and run only when the top is empty.

### Choosing an algorithm at a glance

```mermaid
flowchart TD
  A{Preemption allowed?} -->|no| B{Minimize average waiting?}
  A -->|yes| C{Primary goal?}
  B -->|yes| D["SJF (starvation risk)"]
  B -->|no| E["FCFS (simple, convoy effect)"]
  C -->|min avg waiting| F[SRTF]
  C -->|response and fairness| G[Round Robin]
  C -->|importance ordering| H["Priority + aging"]
```

### Result comparison (same dataset)

| Algorithm | Avg TAT | Avg WT | Preemptive | Key risk |
|---|---|---|---|---|
| FCFS | 8.75 | 4.75 | No | Convoy effect |
| SJF | 8 | 4 | No | Starvation, burst prediction |
| SRTF | 7 | 3 | Yes | Starvation, overhead |
| RR (q=2) | 9 | 5 | Yes | Poor WT if q badly chosen |

> **Trick:** Match-the-list questions recycle four fixed pairings: FCFS ↔ long average WT; RR ↔ FCFS + preemption; multilevel queue ↔ permanent queue assignment; feedback queue ↔ movement between queues. Learn these verbatim (CUET 2025 Q46, CUET 2026 Q44). The CUET 2026 variant swaps in: FCFS ↔ first request served first; SJF ↔ next-CPU-burst length; priority ↔ highest priority; RR ↔ preemption to switch.

## Shortcut Tricks & Exam Hacks

1. **Draw the Gantt first, then one CT/TAT/WT table** — never compute per-process in your head.
2. **TAT = CT − AT, WT = TAT − BT**; check Σ TAT = Σ WT + Σ BT (here 35 = 19 + 16 for FCFS).
3. **Ordering check:** avg WT(SRTF) ≤ avg WT(SJF) ≤ avg WT(FCFS). RR may beat or lose to FCFS on WT but wins on RT.
4. **SJF/SRTF only choose among arrived processes**; tie-break by earlier arrival (then PID).
5. **SRTF preempts only if new burst < remaining**, strictly — equal means continue. Decision points = arrivals + completions only.
6. **RR queue rule:** newly arrived enters before the just-preempted process at the same timestamp.
7. **q → ∞ = FCFS; tiny q = overhead dominates.** CPU scheduler = short-term scheduler only.
8. **Starvation pairs:** SJF/SRTF/priority starve long or low-priority jobs; cure = aging; HRTN avoids starvation by design.
9. **Idle time:** if the CPU has nothing at t = 0 (first arrival > 0), insert an idle stretch — total schedule length = Σ BT + idle.
10. **RT ≠ WT under preemption.** RT counts only until the *first* CPU grant; WT counts all ready-queue time.

## FAQ — PYQ Patterns

### Q: Which scheduler is also called the CPU scheduler?
Only the short-term scheduler — it selects which ready process runs next. Long-term admits jobs; medium-term swaps. "Asymmetric scheduler" is a distractor. CUET 2025.

### Q: Which algorithm prefers the process with the shortest burst time?
SJF. It picks the smallest next CPU burst and is optimal for average waiting time among non-preemptive algorithms; its preemptive version is SRTF. CUET 2025.

### Q: How do I match algorithms to features (FCFS, RR, multilevel, feedback)?
FCFS → often long average waiting time; RR → FCFS + preemption; multilevel queue → permanent assignment to one queue; multilevel feedback → processes move between queues. Both CUET 2025 and CUET 2026 tested this exact set, with priority = highest priority and SJF = next-burst-length as the alternate phrasing.

### Q: Given AT/BT for several processes, how do I compute average waiting time under any algorithm?
Build the Gantt chart (respect arrivals and preemption rules), read each CT, then TAT = CT − AT and WT = TAT − BT; average the WT column. For our dataset: FCFS 4.75, SJF 4, SRTF 3, RR(2) 5.

### Q: Why does Round Robin sometimes show a worse average waiting time than FCFS?
RR deliberately slices long jobs so short jobs respond quickly; the long job's waiting stretches, raising the mean. RR optimizes response time and fairness, not average WT.

### Q: What happens to Round Robin when the time quantum is very large or very small?
Very large q degenerates to FCFS; very small q makes context-switch overhead dominate useful work. Choose q large relative to switch cost, with most bursts fitting inside one quantum.

### Q: How does HRTN avoid starvation while still favoring short jobs?
Response ratio = (W + B)/B. A short job starts with a high ratio; a long job's ratio climbs as W grows, so it eventually beats newcomers. Compute the ratio at each decision instant and pick the maximum.

### Q: How is the next CPU burst predicted for SJF?
Exponential averaging: τₙ₊₁ = α·tₙ + (1−α)·τₙ — a weighted blend of the last actual burst and the previous prediction. Recent behavior and history both matter; α = ½ is the standard default.

## Quick Revision Sheet

- Short-term = CPU scheduler; long-term = degree of multiprogramming; medium-term = swapping.
- CT from Gantt; TAT = CT − AT; WT = TAT − BT; RT = first-CPU − AT; Σ TAT = Σ WT + Σ BT.
- FCFS: FIFO, non-preemptive, convoy effect, long avg WT, starvation-free.
- SJF: shortest burst among arrived; optimal non-preemptive avg WT; starvation; bursts predicted by τₙ₊₁ = α·tₙ + (1−α)·τₙ.
- SRTF: preempt when new burst < remaining; globally optimal avg WT; decide at arrivals/completions.
- RR: quantum q, ready queue FIFO with requeue; new arrival enters before requeued process; q→∞ = FCFS; great RT, mediocre WT.
- Priority: highest priority runs; starvation fixed by aging. HRTN: max (W+B)/B, starvation-free, non-preemptive.
- Multilevel queue = fixed classes, permanent assignment; feedback queue = promotion/demotion between queues; approximates SJF.
- Dataset results: FCFS (8.75, 4.75), SJF (8, 4), SRTF (7, 3), RR2 (9, 5) as (avg TAT, avg WT); RR avg RT = 1.5.