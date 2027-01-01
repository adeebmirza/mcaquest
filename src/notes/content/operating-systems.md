This is the fundamentals version of Operating Systems for NIMCET (4 PYQs) and JMI (4 PYQs), where questions stay conceptual: what an OS is, system vs application software, Windows/Linux/Android facts, file systems and libraries. CUET PG goes much deeper — scheduling numericals, Banker's algorithm, paging — and those live in their own dedicated notes (OS Basics, CPU Scheduling, Synchronization, Memory Management, File & I/O Systems).

## 1. What an Operating System Is

An **operating system** is the collection of programs that controls how the computer runs and processes information (JMI 2024 Q44). Its **primary function is to manage hardware and software resources** — CPU, memory, files, devices — not to compile programs or provide internet (JMI 2025 Q85).

Two views: **resource allocator** (decides who gets CPU time, memory space, devices — resolving conflicting requests fairly and efficiently) and **control program** (supervises execution, prevents errors and misuse). It also provides the user interface: **GUI** (icons, windows, pointer — easy, heavier) or **CLI** (typed commands — fast, scriptable, low-resource).

Core functions: process management (create, schedule, terminate), memory management (allocate, protect, reclaim), file management, device/I/O management, security and protection, error detection. The OS sits as a layer between applications and hardware — no application touches the hardware directly.

```mermaid
flowchart TD
  A[Users] --> B["Applications: browser, editor, games"]
  B --> C["Shell / GUI / system call interface"]
  C --> D["Kernel: scheduling, memory, files, devices"]
  D --> E["Hardware: CPU, RAM, disk, I/O"]
```

> **Remember:** Compiler, browser, word processor = application software. OS, drivers, utilities = system software. Translating high-level code is the compiler's job, never the OS's.

## 2. System Software vs Application Software

| System software | Application software |
|---|---|
| Runs/manages the machine itself | Performs user tasks |
| OS (Linux, macOS, Android, Windows), **device drivers**, utilities, language translators | Browser, word processor, games, spreadsheets |
| Usually installed with/near the system | Installed by the user as needed |

NIMCET 2026 Q107 tested exactly this: Linux/macOS/Android **are** system software, and the kernel **does** manage CPU scheduling, memory allocation and hardware access — both true. Device drivers are **system** software even though users install them, and browsers/word processors are **applications** — both statements false. Answer: **II and III only**. The classification test is *what the software serves*: the machine (system) or the user's task (application) — not who installs it.

**Device drivers:** software that lets the OS talk to a specific hardware device (printer, GPU); one driver per device family. **Utilities:** maintenance tools — disk cleanup, defragmenter, antivirus, compression (zip), backup, file managers.

**Kernel vs shell:** the kernel is the always-running core with full hardware privileges; the shell (bash, cmd, PowerShell) interprets user commands and asks the kernel via **system calls** — the controlled doorway through which ordinary programs request privileged services (open a file, create a process, allocate memory). A common design split: **monolithic kernels** (Linux — most services in kernel space, fast) vs **microkernels** (minimal core, services as user processes, more isolated).

```mermaid
sequenceDiagram
  participant U as User program
  participant S as Shell / library
  participant K as Kernel
  U->>S: run command or call printf
  S->>K: system call (read, write, fork)
  K->>K: check permission, do the work
  K-->>S: return result
  S-->>U: output or return value
```

## 3. Types of OS — Quick Tour

| Type | One-liner |
|---|---|
| Batch | Jobs queued and run without interaction (payroll) |
| Multiprogramming / multitasking | Many jobs in memory; CPU switches on I/O waits / time slices |
| Time-sharing | Many users interact simultaneously (UNIX servers) |
| Real-time | Deadlines: hard (must meet — airbags) vs soft (streaming) |
| Distributed / network | Connected machines share resources / appear as one |
| Embedded | Dedicated function in a device (router, smart TV) |
| Mobile | Android, iOS — touch-first, power-managed |

The evolutionary logic: batch systems wasted the CPU during I/O, so **multiprogramming** keeps several jobs in memory and switches when one waits; **time-sharing** adds a fixed time slice per user so everyone gets interactive response; **real-time** systems trade fairness for guaranteed deadlines. Deeper mechanics (process states, scheduling, utilization formula) are in the **OS Basics** note.

## 4. Windows Basics

- Developed by **Microsoft**; GUI-first; drive letters (C:\), backslash paths, case-insensitive names.
- **Registry:** central hierarchical database of Windows/app configuration.
- **NTFS** (New Technology File System): default for system disks — journaling (crash recovery), per-file permissions, compression, huge files, better disk utilization and speed than FAT32.
- **FAT32:** older, universal (cameras, pendrives), but **maximum single-file size is 4 GB** — *not* 32 GB. "FAT32 stores files up to 32 GB" is the wrong statement NIMCET 2023 Q100 asked you to spot (32 GB is a Windows *partition* formatting limit, not a file limit). exFAT removes the 4 GB cap for removable media.
- Task Manager, Disk Defragmenter, Disk Cleanup, Control Panel = built-in utilities.

> **Trap:** File limit vs partition limit. FAT32: one file ≤ 4 GB (a 5 GB movie will not copy onto a FAT32 pendrive even with 20 GB free). The "32" in FAT32 is the *address* width (32-bit FAT entries), not a size in GB.

## 5. Linux Basics

- Open-source, UNIX-like kernel started by **Linus Torvalds** (1991); distributions (Ubuntu, Fedora, Debian) bundle kernel + tools.
- Multiuser, multitasking; CLI-first with optional GUIs (GNOME, KDE); everything is a file; single directory tree rooted at `/`.
- Permissions rwx for owner/group/others (`chmod 755` → rwxr-xr-x); common commands `ls`, `cd`, `pwd`, `grep`, pipes `|`.
- macOS is **Apple's** UNIX-based OS (JMI 2024 Q62) — not Microsoft, IBM or Samsung.

## 6. Android Basics

- Mobile OS built on the **Linux kernel**, developed by Google; apps in Java/Kotlin running on ART.
- Each app sandboxed with its own user ID — process isolation by design, so one app cannot read another's data without permission.
- SD-card formats: Android natively supports **FAT32 and exFAT**, **not NTFS** (JMI 2023 Q61) — NTFS is Microsoft-proprietary.

## 7. Memory & Libraries — the Two NIMCET 2026 Traps

**Virtual memory** uses disk as an extension of RAM and gives every process its own protected address space. NIMCET 2026 Q93: 100 processes × 100 MB = 10 GB fits inside 16 GB RAM, yet VM **still helps — because it provides protection/isolation across processes**. Each process sees its own private address map, so a buggy (or malicious) process cannot scribble over another's memory. VM is *not* faster than RAM (it's backed by disk), "requirement fits in RAM" is not a reason to disable it, and VM adds protection rather than vulnerability.

**DLLs (dynamically linked libraries)** load at run time and are shared: executables get **smaller** (library code is not embedded), RAM usage **drops** (one shared copy serves all programs), and programs automatically benefit from library bug-fixes. None of those is a disadvantage — the NIMCET 2026 Q94 answer was "none of the other options". Static linking bakes library code into each executable: bigger files, duplicated RAM, no free updates — but no dependency on the library being present at run time.

> **Trap:** "Enough RAM — still benefit from VM?" Yes: **protection and isolation**, never speed. And every "DLL disadvantage" in that PYQ was actually a static-linking disadvantage flipped around.

## 8. File Management & GUI vs CLI

The OS's file system organizes data into files and folders: create/delete/rename, copy/move, search, permissions, and backup. Windows Explorer / macOS Finder / Linux file managers (Nautilus) are the GUI face; `cp`, `mv`, `rm`, `mkdir` are the CLI face. A **file extension** (.txt, .exe, .jpg) hints at type and default application; the directory tree gives every file a unique path.

| GUI | CLI |
|---|---|
| Point-and-click, visual, easy to learn | Typed commands, steep but precise |
| Heavier on resources | Light, scriptable, automatable |
| Windows Explorer, Finder | bash, cmd, PowerShell |

For allocation methods, inodes, disk scheduling and UNIX/Windows details see **File & I/O Systems**; for paging and virtual-memory mechanics see **Memory Management**; for process states, scheduling algorithms and deadlocks see **OS Basics**, **CPU Scheduling** and **Synchronization**.

## Shortcut Tricks & Exam Hacks

1. **OS = manages hardware + software resources.** Compiling/translating code is never an OS function.
2. **Drivers and utilities = system software**, even when the user installs them; browsers/office = applications.
3. **FAT32 file cap = 4 GB** (32 GB is a partition-format limit — the classic wrong statement).
4. **Android SD cards: FAT32 + exFAT yes, NTFS no.**
5. **macOS = Apple; Linux kernel = Torvalds; Windows/NTFS/registry = Microsoft.**
6. **VM helps even when RAM suffices** — protection/isolation, never speed.
7. **DLL advantages:** smaller exe, shared RAM, automatic bug-fixes — none is a disadvantage.
8. **GUI easy/heavy; CLI fast/scriptable.** Kernel = core; shell = command interpreter; system calls = the doorway between them.
9. **Hard real-time = must meet deadline (airbag); soft = degraded but alive (streaming).**

## FAQ — PYQ Patterns

### Q: What is the primary function of an operating system?
Manage hardware and software resources — CPU, memory, files, devices — and act as the user–hardware interface (JMI 2025 Q85). Compiling/connectivity are distractors. The "collection of programs that controls how the computer runs" definition was JMI 2024 Q44.

### Q: Which statements correctly separate system software from application software?
II and III only: Linux/macOS/Android are system software, and the kernel manages scheduling, memory and hardware access. Drivers are system (not application) software; browsers and word processors are applications — I and IV false. NIMCET 2026 Q107.

### Q: Which statement about FAT32 and NTFS is wrong?
"FAT32 stores individual files up to 32 GB" — the real file limit is 4 GB. NTFS is faster, uses disk better, and stands for New Technology File System. NIMCET 2023 Q100.

### Q: Which file system is not supported for SD cards on Android?
NTFS. Android natively handles FAT32 and exFAT. JMI 2023 Q61.

### Q: 16 GB RAM, 100 processes needing 100 MB each — does virtual memory still help?
Yes: 10 GB fits, but VM gives each process a protected, isolated address space. It is not faster than RAM and adds no security vulnerability. NIMCET 2026 Q93.

### Q: What is a genuine disadvantage of DLLs vs static linking?
None of the usual claims: DLLs shrink executables, share RAM and inherit library bug-fixes. "None of the other options" was the keyed answer. NIMCET 2026 Q94.

### Q: Who develops macOS?
Apple. It is UNIX-based; Microsoft makes Windows, and Linux is the open-source kernel by Linus Torvalds. JMI 2024 Q62.

## Quick Revision Sheet

- OS: resource allocator + control program + interface; manages processes, memory, files, devices, security.
- System software: OS, drivers, utilities, translators; applications: browser, office, games.
- Types: batch, multiprogramming/multitasking, time-sharing, hard/soft real-time, distributed, network, embedded, mobile.
- Windows: Microsoft, registry, NTFS (journaling, permissions); FAT32 file cap 4 GB; exFAT for big removable files.
- Linux: open source, Torvalds 1991, multiuser; single tree from /; rwx permissions, ls/cd/chmod/grep, pipes.
- macOS: Apple, UNIX-based. Android: Linux kernel, Google; FAT32/exFAT on SD, not NTFS.
- Virtual memory: disk-backed extension of RAM + per-process protection; never faster than RAM.
- DLL: smaller executables, shared memory, automatic updates; static linking duplicates code.
- GUI vs CLI: visual/heavy vs typed/scriptable; kernel = core, shell = interpreter, system calls = doorway.
- Deep CUET numericals live in the dedicated OS topic notes.