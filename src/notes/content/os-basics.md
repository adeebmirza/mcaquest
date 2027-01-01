An operating system (OS) is the system software that manages hardware and software resources and acts as the interface between the user and the machine. CUET PG has asked 5 questions from this block in 2024–2026 — all theory: fork() counting, OS layering, system calls, thread cancellation and IPC models. This note covers the full process/thread vocabulary the exam draws from, the process-state machine behind every diagram question, plus the one formula (CPU utilization) you must know cold.

## 1. What an OS Is — Goals & Functions

**Goals:** convenience (easy interface), efficiency (resource utilization), ability to evolve, and protection. These goals sometimes conflict — giving every user maximum convenience can waste resources — so an OS is always a compromise. The OS plays two roles: a **resource allocator** (decides who gets CPU time, memory, files, I/O devices, and for how long) and a **control program** (supervises execution so errors and improper use of the computer are prevented).

Core functions: process management (create, schedule, terminate, synchronize), memory management (allocate, track, protect), file management (create/delete files and directories, map to secondary storage), I/O/device management (drivers, buffering, interrupts), security/protection (authentication, access control), and providing the user interface (GUI or CLI).

> **Remember:** The kernel is the one program running at all times; everything else is a system program or an application program. At power-on a small **bootstrap program** (in firmware/ROM) loads the kernel and starts it — "Bootstrap Program" is a recurring distractor in system-call questions.

## 2. Types of Operating Systems

| Type | Key idea | Weakness / note |
|---|---|---|
| Batch | Similar jobs grouped, executed without user interaction | No interaction; CPU idles during I/O |
| Multiprogramming | Several jobs in memory; CPU switches when one waits for I/O | Maximizes CPU utilization |
| Multitasking / Time-sharing | Logical extension: switching so fast users interact with each job | Response time goal (< 1 s); uses RR scheduling |
| Real-time (hard) | Deadline **must** be met (airbag, pacemaker) | Missing deadline = system failure |
| Real-time (soft) | Deadline preferred, occasional miss tolerable (streaming) | Priority-based scheduling |
| Distributed | Autonomous machines connected by network appear as one system | Loose coupling; resource sharing, reliability |
| Network OS | Machines stay independent but share files/resources | Runs on a server (Windows Server) |
| Embedded | Fixed, dedicated function inside a device (router, TV) | Minimal resources, often RTOS |

The progression to understand: in a **batch** system the CPU sits idle whenever the running job does I/O. **Multiprogramming** fixes this — keep several jobs in memory, and when one blocks on I/O the OS switches the CPU to another. The goal metric is **CPU utilization**. **Time-sharing** pushes switching further: switch on a timer even if nobody blocks, so each user gets interactive response; the goal metric shifts to **response time**. Multiprogramming is about keeping the CPU busy; time-sharing is about keeping the *user* productive.

### Multiprogramming degree & CPU utilization

If each process spends fraction **p** of its time waiting for I/O and **n** processes are in memory (degree of multiprogramming), the probability all n wait simultaneously is pⁿ (assuming independent waits), so the CPU is busy the rest of the time:

**CPU utilization = 1 − pⁿ**

**Worked example:** p = 0.8 (80% I/O wait), n = 4 → 1 − 0.8⁴ = 1 − 0.4096 = 0.5904 ≈ **59%**. With p = 0.5, n = 4 → 1 − 0.0625 = **93.75%**. Diminishing returns at p = 0.8: n = 1 → 20%, n = 2 → 36%, n = 4 → 59%, n = 6 → ≈74% — each extra process buys less while consuming memory. Utilization cannot rise forever by cramming in processes.

> **Trick:** 0.8² = 0.64, 0.8³ = 0.512, 0.8⁴ = 0.4096 — memorize these three and utilization questions become one subtraction. For p = 0.5, pⁿ is just 1/2ⁿ.

## 3. Process Concept & the PCB

A **process** is a program in execution — an active entity, unlike the passive program file on disk. In memory a process occupies four sections: **text** (the code), **data** (globals), **heap** (dynamically allocated memory, grows upward) and **stack** (function frames, locals, return addresses; grows downward). The stack and heap grow toward each other; the OS keeps them apart.

The OS represents each process by a **Process Control Block (PCB)** — the single data structure that makes a process resumable:

- Process ID (PID) and **process state**
- **Program counter** — address of the next instruction
- CPU registers (saved on every switch)
- CPU-scheduling info: priority, scheduling-queue pointers
- Memory-management info: base/limit registers or page tables
- Accounting info: CPU time used, time limits, job numbers
- I/O status: list of open files, allocated devices

> **Trap:** During a context switch the CPU does **no useful user work** — it only saves one PCB and loads another. Pure overhead. A question saying "context switching improves throughput" is false.

## 4. Process States — the 5-State Model

```mermaid
stateDiagram-v2
  [*] --> New
  New --> Ready: admitted
  Ready --> Running: dispatch
  Running --> Ready: interrupt or quantum expiry
  Running --> Waiting: I/O or event wait
  Waiting --> Ready: I/O completion
  Running --> Terminated: exit
  Terminated --> [*]
```

| Transition | Trigger |
|---|---|
| new → ready | Admitted by long-term scheduler |
| ready → running | Dispatcher selects it (short-term scheduler) |
| running → ready | Interrupt / time-quantum expiry (preemption) |
| running → waiting | Process requests I/O or waits for an event |
| waiting → ready | I/O completes / event occurs |
| running → terminated | exit() or error |

Why the machine has exactly these arrows: only **one** process per CPU can be running; many can be ready (waiting for the CPU) or waiting (blocked on different events). A blocked process cannot grab the CPU the instant its I/O finishes — the CPU may be busy — so it lands in **ready** and competes for dispatch.

> **Trap:** waiting → running is **impossible** — a process must pass through ready first. Likewise ready → waiting is impossible; only the *running* process can request I/O. Exam diagram questions live on these two illegal arrows.

Some systems add **suspended-ready** and **suspended-blocked** states when the medium-term scheduler swaps a process out to disk; swap-in returns it to the corresponding non-suspended state.

## 5. Threads vs Processes

A **thread** is the basic unit of CPU utilization inside a process: it has its own thread ID, program counter, register set and stack, recorded in a small **TCB (Thread Control Block)**. Threads of one process **share** the code section, data section, heap and OS resources (open files, signals). Four classic benefits of multithreading: **responsiveness** (UI stays alive while work runs), **resource sharing** (no IPC setup needed), **economy** (creation and switching are far cheaper than processes), and **scalability** (threads run in parallel on multiple cores).

| Aspect | Process | Thread |
|---|---|---|
| Address space | Own, isolated | Shared within the process |
| Creation / switch cost | High | Low (no memory-map change) |
| Communication | IPC needed | Direct via shared memory |
| Crash impact | Isolated | One thread can kill the whole process |

**User vs kernel threads:** user threads are managed by a library (fast, kernel unaware); kernel threads are managed by the OS (true parallelism, costlier). Multithreading models:

- **Many-to-one:** many user threads → one kernel thread; one blocking call blocks all; no true parallelism.
- **One-to-one:** each user thread maps to a kernel thread (Linux, Windows); real concurrency, creation overhead per thread.
- **Many-to-many:** many user threads multiplexed over a smaller/equal set of kernel threads; best of both — blocking one user thread need not block the process.

**Thread cancellation:** *asynchronous* terminates the target immediately (may leak resources or leave shared data inconsistent); **deferred** lets the target periodically check a flag and terminate itself in an orderly fashion — the default, safer mechanism (CUET 2026 Q42). The exam phrasing to recognize: "periodically checks whether it should terminate" ⇒ deferred.

## 6. Context Switch & the Dispatcher

A **context switch** saves the state of the running process into its PCB and loads the saved state of the next one: save registers + PC → update PCB and move it to the proper queue → select next process → restore its PCB state → resume. Switch time is pure overhead (typically microseconds), depending on memory speed, register count and hardware support.

The **dispatcher** is the module that actually hands the CPU to the process chosen by the short-term scheduler. Its three jobs: perform the context switch, switch to **user mode**, and jump to the right location in the user program. The delay it takes to stop one process and start another is **dispatch latency** — critical for real-time systems.

> **Remember:** Scheduler = *chooses* who runs next (policy). Dispatcher = *performs* the switch (mechanism). Threads of the same process switch cheaper than processes — the address space stays the same.

## 7. System Calls

A **system call** is the programming interface to OS services. Executing one raises a **software interrupt (trap)** that switches the CPU from user mode to kernel mode — "an event signaled by an interrupt from software executing a special instruction" is exactly the definition CUET 2026 Q41 tested. The mode bit matters: privileged instructions (I/O, halt, timer set) run only in kernel mode, so a user program *must* go through a system call to get them done.

```mermaid
sequenceDiagram
  participant U as User program
  participant K as Kernel
  U->>K: trap instruction (system call)
  K->>K: switch to kernel mode, verify arguments
  K->>K: execute the requested service
  K-->>U: return value, back to user mode
```

| Category | Examples (UNIX) |
|---|---|
| Process control | fork, exec, wait, exit |
| File management | open, read, write, close |
| Device management | ioctl, read, write |
| Information | getpid, time |
| Communication | pipe, shmget, mmap |
| Protection | chmod, umask |

Parameters reach the OS three ways: in **registers** (fastest, few parameters), in a **memory block/table** whose address is passed in a register (Linux uses this for many parameters), or pushed on the **stack** and popped by the OS.

### fork / exec / wait

- **fork()** creates a child that is a duplicate of the parent; returns **0 in the child**, child's PID in the parent, negative on failure.
- **exec()** replaces the process image with a new program (PID unchanged) — the usual fork-then-exec pattern runs a *different* program in the child.
- **wait()** makes the parent block until a child terminates; without it a finished child lingers as a **zombie** until reaped. If the parent dies first, children are **orphans** (re-parented to init).

**Counting pattern (CUET 2024 Q52):** n consecutive `fork();` calls double the process count each time → **2ⁿ total processes, 2ⁿ − 1 new children**. Four forks: 2⁴ = 16 processes → **15 children** (the original is not a child). The tree for two forks:

```mermaid
flowchart TD
  A["Original process"] -->|fork 1| B["Parent continues"]
  A -->|fork 1| C["Child 1"]
  B -->|fork 2| D["Parent final"]
  B -->|fork 2| E["Child 2"]
  C -->|fork 2| F["Child 1 final"]
  C -->|fork 2| G["Child 3"]
```

Two forks → 4 processes, 3 children — the doubling is visible. **Worked with operators:** `fork() && fork()` — the parent gets a non-zero PID (true) so it runs the second fork; the child gets 0 (false) and short-circuits past it. Total = **3 processes** (2 children), not 4. `fork() || fork()` — the parent's non-zero return is true so it *skips* the second fork; only the child runs it. Also **3 processes**.

> **Trick:** Count with a tree, not the plain 2ⁿ rule, whenever && or || appears. Draw one branch per fork actually executed on each path.

## 8. Kernel Structure — Kernel vs Shell

The **kernel** is the core: scheduling, memory, devices, system-call handling. The **shell** is the command interpreter (an outer layer) that reads user commands and invokes system calls — it is *not* part of the kernel.

```mermaid
flowchart TD
  A[Users] --> B["Shell / GUI (command interpreter)"]
  B --> C["System programs and libraries"]
  C --> D["System call interface (trap)"]
  D --> E["Kernel: CPU, memory, files, devices"]
  E --> F[Hardware]
```

| Monolithic kernel | Microkernel |
|---|---|
| All services (FS, drivers, scheduling) in kernel space | Only essentials in kernel; rest as user-space servers |
| Fast (direct function calls) | Slower (message passing between modules) |
| A driver bug can crash the OS | More reliable & easier to extend |
| Linux, traditional UNIX, MS-DOS-style | Mach, QNX, Minix |

Why the trade-off exists: in a monolithic design a file-system call is a plain function call inside kernel space — fast, but any bug anywhere runs with full privilege. A microkernel keeps only IPC, basic scheduling and low-level memory in the kernel; file systems and drivers become user-space servers that talk by messages — each message costs a switch, but a crashed driver can be restarted without killing the OS. Modern systems are hybrids: Linux is monolithic with loadable modules; macOS/Windows mix a Mach-style core with large kernel components.

**Layered example (CUET 2025 Q49):** MS-DOS from innermost to outermost = ROM BIOS device drivers → MS-DOS device drivers → resident system program (kernel) → application program, i.e. **(A), (C), (B), (D)**. Hardware-adjacent code sits innermost; applications outermost. MS-DOS was not strictly layered (applications could bypass layers and hit the BIOS directly) but the exam wants this order.

## 9. IPC, Spooling & Buffering

Cooperating processes need **Interprocess Communication**, built on exactly two fundamental models (CUET 2026 Q43): **shared memory** (a common region both map; fast after setup, but the processes must synchronize their accesses) and **message passing** (send/receive via the OS; works across machines, no shared variables, better for small data and distributed systems). "Cascading termination" (children killed when parent exits) is *not* an IPC model — neither is "cooperating", which just describes the processes.

Concrete mechanisms map onto the two models: shared-memory segments and memory-mapped files → shared memory; pipes, message queues and sockets → message passing. Message passing may be **blocking (synchronous)** or **non-blocking (asynchronous)** at either end, with zero/bounded/unbounded capacity links.

| | Buffering | Spooling |
|---|---|---|
| Purpose | Match speed between producer & consumer | Overlap I/O of one job with computation of others |
| Storage | Main memory (RAM buffer) | Disk acts as a huge queue |
| Classic use | Keyboard/stream buffer | Printer queue (Simultaneous Peripheral Operations On-Line) |
| Jobs handled | One job's data stream | Many jobs queued at once |

> **Remember:** Spooling = disk-based buffering for slow *shared* devices; it lets several jobs "use" the printer at once by queuing their output files. Caching, by contrast, keeps a *copy* of data in faster storage for reuse — a buffer may hold the only copy.

## Shortcut Tricks & Exam Hacks

1. **fork counting:** n plain forks → 2ⁿ processes, 2ⁿ − 1 children. 3 forks → 7, 4 forks → 15. With && or ||, draw the tree instead.
2. **CPU utilization = 1 − pⁿ**; compute pⁿ by repeated squaring (0.8⁴ = 0.64² = 0.4096).
3. **Illegal state arrows:** waiting → running and ready → waiting never exist; new lands in ready, never running.
4. **Scheduler picks, dispatcher switches.** Short-term = CPU scheduler; long-term controls degree of multiprogramming; medium-term swaps.
5. **System call = trap = software interrupt**; it flips user mode → kernel mode. Bootstrap program is the distractor.
6. **Deferred cancellation = orderly self-check; asynchronous = immediate kill.** "Periodically checks" is the keyword.
7. **IPC has exactly two models:** shared memory and message passing.
8. **Layering questions:** order is hardware-side innermost → application outermost.
9. **Thread shares code/data/heap/files; owns PC, registers, stack.** Switching threads of one process skips the address-space change.
10. **Zombie = finished child not yet waited for; orphan = child whose parent died.**

## FAQ — PYQ Patterns

### Q: How many child processes do four consecutive fork() calls create?
Each fork doubles the count: 2⁴ = 16 total processes, minus the 1 original → 15 children. Watch the wording — "total processes" would be 16, "children created" is 15. CUET 2024.

### Q: What is the innermost-to-outermost order of MS-DOS layers?
ROM BIOS device drivers → MS-DOS device drivers → resident system program → application programs: (A), (C), (B), (D). Anything touching hardware directly sits closest to the center. CUET 2025.

### Q: An event is signaled by software executing a special instruction that causes an interrupt — what is it called?
A system call. It is a deliberate trap into the kernel, unlike a hardware interrupt raised by a device. CUET 2026.

### Q: The target thread periodically checks whether it should terminate and exits in an orderly way — which cancellation is this?
Deferred cancellation. Asynchronous cancellation kills the thread immediately, which can leave resources inconsistent. CUET 2026.

### Q: Which are the fundamental IPC models for cooperating processes?
Shared memory and message passing only. Cascading termination and "cooperating" are related vocabulary, not communication models — a classic distractor pair. CUET 2026.

### Q: If processes wait 80% of their time for I/O, how many in memory give ~59% CPU utilization?
1 − 0.8ⁿ = 0.5904 when n = 4, since 0.8⁴ = 0.4096. The formula assumes independent I/O waits.

### Q: Which process state transitions are impossible in the 5-state model?
waiting → running (must go through ready) and ready → waiting (only a running process can block). New → running is also impossible — admission lands in ready.

### Q: What is the difference between the scheduler and the dispatcher?
The short-term scheduler *selects* the next ready process (policy); the dispatcher *performs* the context switch, mode change and jump (mechanism). Dispatch latency is the dispatcher's stop-one-start-next delay.

## Quick Revision Sheet

- OS = resource allocator + control program + user/hardware interface; kernel always resident; bootstrap loads it.
- Types: batch, multiprogramming (utilization), time-sharing (response time), hard vs soft RT, distributed, network, embedded.
- CPU utilization = 1 − pⁿ (p = I/O-wait fraction, n = degree of multiprogramming).
- Process memory: text, data, heap (up), stack (down). PCB: PID, state, PC, registers, scheduling info, memory info, accounting, I/O status.
- 5 states: new, ready, running, waiting, terminated; waiting → ready on I/O completion; waiting → running and ready → waiting impossible.
- Thread = PC + registers + stack + TCB; shares code, data, heap, files. Benefits: responsiveness, sharing, economy, scalability. Models: many-to-one, one-to-one, many-to-many.
- Context switch = pure overhead; dispatcher performs it; dispatch latency = stop-one-start-next delay.
- fork → 0 in child, PID in parent; n forks → 2ⁿ − 1 children; && / || short-circuit → count with a tree; exec replaces image; wait blocks parent (else zombie).
- System call = trap → kernel mode; parameters via registers, block, or stack.
- Monolithic = fast/fragile (Linux); microkernel = message-passing/robust (Mach, QNX). Shell is outside the kernel.
- IPC: shared memory + message passing. Spooling = disk queue (printer); buffering = RAM speed-matching; caching = reusable copy.