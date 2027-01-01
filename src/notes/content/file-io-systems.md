File systems organize persistent data; the I/O subsystem moves it between disk and memory. CUET PG asked 3 questions in 2025–2026 — SSTF's definition, disk-timing vocabulary, and I/O controller registers — but allocation methods, disk scheduling numericals and UNIX basics are standard exam territory. This note covers the full block with a worked head-movement example for all six scheduling algorithms, block-count numericals for indexed allocation, and diagrams for allocation layouts, the SCAN sweep, the directory tree and DMA transfer.

## 1. Files — Concept, Attributes, Operations

A **file** is a named collection of related information on secondary storage — the OS's unit of logical storage, hiding the physical block details. Attributes (kept in the directory entry / **FCB**, file control block): name (human-readable), identifier (unique number, e.g. inode number), type, location (device + block pointers), size, protection (r/w/x bits), timestamps (create/modify/access) and owner.

Operations: **create** (allocate entry + space), **open** (load attributes into an in-memory open-file table, return a handle/fd), **read**, **write** (both use a per-process current-position pointer), **reposition/seek** (move the pointer, no I/O), **delete**, **truncate** (erase contents, keep attributes). `open` exists so repeated reads skip the directory search — the directory is walked once, then every call uses the cached entry. The system-wide open-file table also holds the **open count**; the disk entry is only freed when the last user closes.

**Access methods:**

| Method | Idea | Typical use |
|---|---|---|
| Sequential | Read records in order; rewind/back one | Logs, tapes, compilers |
| Direct (relative) | Jump to any block number instantly | Databases |
| Indexed | Index block holds pointers; search index, then read | Large keyed files (ISAM) |

Indexed access builds on direct access: find the key in the index, then read the pointed record directly — the same idea that reappears in indexed allocation and UNIX inodes.

## 2. Directory Structures

The directory maps names → FCBs and supports search, create, delete, list, rename and traversal.

- **Single-level:** one directory for all users — name collisions, no grouping.
- **Two-level:** one directory per user — isolates users (a user's `test` ≠ another's `test`), but no sub-grouping; sharing needs explicit paths.
- **Tree:** hierarchical directories; **absolute** path from the root (`/home/adeeb/notes.txt`) vs **relative** path from the current directory. Deleting a directory: refuse if non-empty, or delete recursively.
- **Acyclic graph:** shared files/subdirectories via links — **hard link** = second directory entry pointing at the same FCB (reference count must hit 0 before deletion); **symbolic link** = a small file containing a pathname (can dangle if the target is deleted; deleting the target leaves a broken pointer, not lost space). Cycles are forbidden so traversal and reference counting stay correct.

```mermaid
flowchart TD
  R["/ (root)"] --> B[bin]
  R --> H[home]
  R --> E[etc]
  H --> U1[adeeb]
  H --> U2[guest]
  U1 --> N["notes.txt"]
  U1 --> P[projects]
```

## 3. Allocation Methods

The core design question: how to assign disk blocks to files so both sequential and direct access are cheap and free space is not wasted.

| | Contiguous | Linked | Indexed |
|---|---|---|---|
| Idea | File = run of consecutive blocks | Each block points to next | Index block holds all block pointers |
| Directory stores | Start block + length | First (and last) block | Index block number |
| Sequential access | Excellent | Good | Good |
| Direct access to block i | Excellent (start + i) | Poor (walk i links) | Good (1 index read + 1 data read) |
| External fragmentation | Yes | No | No |
| Growth | Hard (needs free space after end) | Easy | Limited by index block size |
| Other cost | Size must be known | Pointer space; reliability | Index block overhead |

```mermaid
flowchart LR
  subgraph Contiguous
    A1["Dir: start 25, length 4"] --> B1["blocks 25, 26, 27, 28"]
  end
  subgraph Linked
    A2["Dir: first block 9"] --> B2["9 → 16 → 1 → 10 → null"]
  end
  subgraph Indexed
    A3["Dir: index block 19"] --> B3["Index 19: 9, 16, 1, 10"]
    B3 --> C3["Data blocks anywhere"]
  end
```

Why the trade-offs exist: contiguous files compute block addresses arithmetically (fast) but need one big free run (fragmentation, growth pain — the same disease as contiguous memory). Linked files use any free block (no fragmentation) but a pointer chain can only be walked, and one corrupted pointer loses the tail — the FAT file system improves this by pulling all pointers into one table cached in RAM. Indexed allocation gathers pointers in one place: direct access costs one index read, but small files pay a whole index block of overhead.

**UNIX inode** = multilevel indexed: typically 12 direct pointers + single-, double-, triple-indirect pointers; small files need no extra index reads, huge files still reachable. This hybrid keeps the common case (small files) fast and the rare case (giant files) possible.

### Worked block-count numericals

**(a)** File 10 MB, block 4 KB, pointer 4 bytes → data blocks = 10240/4 = 2560; pointers per index block = 4096/4 = 1024 → index blocks = ⌈2560/1024⌉ = **3**.

**(b)** Inode with 12 direct + 1 single + 1 double + 1 triple indirect, block 1 KB, pointer 4 B → 256 pointers/block. Reach: 12 direct + 256 single + 256² double + 256³ triple = 12 + 256 + 65,536 + 16,777,216 = 16,843,020 blocks × 1 KB ≈ **16 GB**. The triple-indirect term dominates — that is the point of multilevel indexing.

**(c)** Contiguous file starting at block 25: logical block i lives at 25 + i — block 10 → **35**, one disk access. Linked: reaching block 10 costs **10 reads** (walk 0…9). Indexed: **2 reads** (index + data). Same question, three answers — read the allocation method first.

> **Trick:** "Which allocation supports direct access without external fragmentation?" → indexed. Contiguous has direct access but fragments; linked never fragments but can't jump.

## 4. Free-Space Management

- **Bit vector/bitmap:** 1 bit per block (1 = free). Simple, fast to find runs of free blocks (scan for consecutive 1s); costs memory — 1 GB disk, 4 KB blocks → 256K blocks → 256K bits = **32 KB map**. A 1 TB disk would need a 32 MB bitmap, which is why huge disks group blocks.
- **Linked list of free blocks:** zero extra space (pointers live in the free blocks themselves), slow to find contiguous runs; **grouping** stores addresses of many free blocks in one block; **counting** stores (first block, count) pairs — natural when files are contiguous.

## 5. Disk Structure & Timing

Platters → surfaces → concentric **tracks** → **sectors** (typically 512 B, the smallest transfer unit); the set of same-radius tracks across surfaces = a **cylinder** — no arm movement is needed to switch heads within a cylinder, which is why locality by cylinder matters.

- **Seek time:** move the arm to the target cylinder (the expensive part, milliseconds).
- **Rotational latency:** wait for the sector to rotate under the head; average = **half a revolution**.
- **Transfer time:** bytes ÷ transfer rate. **Access time = seek + rotational latency** (+ transfer for full service). **Disk bandwidth** = total bytes ÷ total time from first request to last transfer (CUET 2025 Q47 match).

**Worked:** 6000 RPM disk, average seek 4 ms, transfer 0.5 ms → rotation = 60000/6000 = 10 ms; average latency = 10/2 = 5 ms; total service = 4 + 5 + 0.5 = **9.5 ms**. For 7200 RPM: rotation = 60000/7200 ≈ 8.33 ms → latency ≈ **4.17 ms**.

> **Remember:** RPM → full-rotation time in ms is **60000/RPM**; latency is half of that. Seek dominates random I/O — the entire reason disk scheduling exists.

## 6. Disk Scheduling — Full Worked Example

Queue: **98, 183, 37, 122, 14, 124, 65, 67**; head starts at **53**; disk spans 0–199. Head movement = Σ |next − current| — the metric every question asks for.

**FCFS** — serve in queue order: 53→98→183→37→122→14→124→65→67.
Movement = 45+85+146+85+108+110+59+2 = **640**. Fair, no starvation, but wild swings across the platter.

**SSTF** — nearest request first (CUET 2025 Q39: "looks for the track closest to the current head"): 53→65→67→37→14→98→122→124→183.
Movement = 12+2+30+23+84+24+2+59 = **236**. Greedy SJF-of-disks: big wins, but far tracks can **starve** while nearby requests keep arriving; not globally optimal.

**SCAN** (elevator, start toward 0) — sweep to 0, reverse, sweep up: 53→37→14→**0**→65→67→98→122→124→183.
Movement = (53−0) + (183−0) = 53+183 = **236**. Touches the disk end even with no request there. A request just *behind* the head waits for the full down-and-up sweep — SCAN's unfairness.

```mermaid
flowchart LR
  S["Start 53"] -->|16| A[37]
  A -->|23| B[14]
  B -->|14| C["End 0, reverse"]
  C -->|65| D[65]
  D -->|2| E[67]
  E -->|31| F[98]
  F -->|24| G[122]
  G -->|2| H[124]
  H -->|59| I[183]
```

**C-SCAN** (start toward 199) — sweep up serving, jump to 0 *without servicing*, sweep up again: 53→65→67→98→122→124→183→**199**→**0**→14→37.
Movement = (199−53) + 199 + 37 = 146+199+37 = **382** (counting the return jump, the usual textbook convention). Treats the disk as circular; **uniform wait times** — edges of the disk are no longer punished.

**LOOK** (toward low, like SCAN but reverse at the *last request*, not the end): 53→37→14→65→67→98→122→124→183.
Movement = (53−14) + (183−14) = 39+169 = **208**.

**C-LOOK** (toward high; jump back to lowest request): 53→65→67→98→122→124→183→14→37.
Movement = (183−53) + (183−14) + (37−14) = 130+169+23 = **322**.

| Algorithm | Service order (from 53) | Total movement |
|---|---|---|
| FCFS | 98,183,37,122,14,124,65,67 | 640 |
| SSTF | 65,67,37,14,98,122,124,183 | 236 |
| SCAN (to 0) | 37,14,0,65,67,98,122,124,183 | 236 |
| C-SCAN (up) | 65,…,183,199,0,14,37 | 382 |
| LOOK (to low) | 37,14,65,67,98,122,124,183 | 208 |
| C-LOOK (up) | 65,67,98,122,124,183,14,37 | 322 |

> **Trap:** SCAN/C-SCAN go to the physical end (0 or 199); LOOK/C-LOOK stop at the last *request*. And check the stated starting direction — reversing it changes SCAN-family answers. Some papers exclude the C-SCAN return jump from movement; follow the question's convention.

## 7. RAID — Redundancy Arrays

Multiple disks give speed (parallel transfers) and/or reliability (redundancy); RAID levels choose the mix.

| Level | Scheme | Survives | Space cost | Min disks |
|---|---|---|---|---|
| 0 | Striping, no redundancy | Nothing — one failure loses all | 0 | 2 |
| 1 | Mirroring (full copy) | One disk of each pair | 2× space | 2 |
| 5 | Striping + distributed parity | Any one disk | 1 disk | 3 |
| 6 | Double distributed parity | Any two disks | 2 disks | 4 |
| 10 | Stripe of mirrors | One per mirror pair | 2× space | 4 |

RAID 5 spreads parity across all disks (no single parity-disk bottleneck, unlike RAID 4); a failed disk's data is reconstructed by XOR-ing the survivors. Reliability metric: **MTTF** — mirroring's effective MTTF grows quadratically with single-disk MTTF because both copies must fail before repair.

## 8. I/O Hardware — Polling, Interrupts, DMA

The controller exposes four registers (CUET 2026 Q50): **command/context** (host writes to start an operation), **status** (host reads bits like busy/done/error), **data-in** (host reads input), **data-out** (host writes output). Mnemonic: command and data-out are *written* by the host; status and data-in are *read*.

| Method | Who does the transfer | CPU cost |
|---|---|---|
| Polling (programmed I/O) | CPU spins checking status, moves every byte | Highest — busy-wait |
| Interrupt-driven | CPU free until device raises an interrupt per unit | One interrupt per byte/word |
| **DMA** | DMA controller moves a whole block to/from RAM, interrupts **once** at the end | Lowest — best for disks |

```mermaid
sequenceDiagram
  participant C as CPU
  participant D as DMA controller
  participant M as Memory
  C->>D: set buffer address, byte count, command
  D->>M: transfer whole block directly
  M-->>D: data acknowledged
  D-->>C: single interrupt when block done
```

The CPU only sets up the transfer descriptor (where, how many, direction) and is then free; the DMA controller "steals" memory cycles (**cycle stealing**) while the block moves. Without DMA the CPU would babysit every byte of a disk read.

**Buffering** (speed matching, in RAM — also adapts mismatched transfer sizes and supports copy semantics), **caching** (copy of data in faster storage for reuse), **spooling** (disk queue for a device like a printer) — spooling is buffering for *concurrent* jobs; caching keeps copies, buffering may hold the only copy.

## 9. UNIX Basics

**Everything is a file** — regular files, directories, devices (/dev), pipes. Tree rooted at `/`; permissions per file for **owner / group / others**, each triplet **r w x**:

- `r` = 4, `w` = 2, `x` = 1 → `rwxr-xr--` = (4+2+1)(4+0+1)(4+0+0) = **754**. `chmod 755 file` → rwxr-xr-x (owner full, others read+execute) — the standard for scripts/directories; 644 = rw-r--r-- for plain files.
- Common commands: `ls` (list), `cd` (change dir), `pwd`, `mkdir`, `rm`, `cp`, `mv`, `cat`, `grep pattern file` (search lines), `chmod` (permissions), `ps` (processes), `kill` (signal a process).
- **Pipe** `|` connects one command's stdout to the next's stdin: `ls | grep txt` lists only names containing "txt". Redirection: `>` file (write/truncate), `>>` (append), `<` (input). `wc -l`, `sort`, `head`/`tail` complete the classic pipeline toolkit: `cat log | grep ERROR | wc -l` counts error lines.
- On a directory, `x` means *traverse* (enter/pass through), `r` means list names, `w` (+x) means create/delete entries — a favorite conceptual twist.

## 10. Windows Basics & UNIX vs Windows

Windows: GUI-first, drive letters (C:\), **registry** = hierarchical database of OS/app settings, NTFS default file system, backslash paths, case-insensitive names.

| | UNIX/Linux | Windows |
|---|---|---|
| Interface | CLI-first (shells: bash), GUI optional | GUI-first (PowerShell/cmd available) |
| File system | ext4, XFS… | **NTFS** (journaling, permissions, quotas), FAT32/exFAT for removable |
| Naming | Case-sensitive, `/` separator, single tree | Case-insensitive, `\`, drive letters |
| Config | Plain text files (/etc) | Registry |
| Devices | Files in /dev | Drive letters / device manager |
| Licensing | Mostly open source | Proprietary (Microsoft) |

**FAT32 vs NTFS:** FAT32 max file size **4 GB** (simple, universal — cameras, USB sticks); NTFS supports huge files, journaling (crash-consistent metadata), compression, per-file security — faster and safer for system disks. Journaling means a crash mid-update replays or discards a logged transaction instead of corrupting the directory structure.

> **Remember:** Buffering smooths one stream; caching reuses copies; spooling queues many jobs on disk. RAID 0 = speed only, 1 = mirror, 5 = parity across ≥ 3 disks.

## Shortcut Tricks & Exam Hacks

1. **Head movement = Σ |consecutive positions|** — include end-of-disk visits for SCAN/C-SCAN, exclude for LOOK/C-LOOK.
2. **SSTF = nearest track** (starvation possible); SCAN = elevator; C-variants = one-way service + jump back (uniform waits).
3. **Avg rotational latency = half revolution**; RPM → rotation ms = 60000/RPM (6000 RPM → 10 ms → latency 5 ms).
4. **Pointers per index block = block size ÷ pointer size** (4 KB/4 B = 1024); index blocks = ⌈data blocks ÷ pointers⌉.
5. **Permission octal:** r=4, w=2, x=1 per triplet — 755 = rwxr-xr-x, 644 = rw-r--r--.
6. **DMA interrupts once per block**, polling never leaves the CPU free, interrupts fire per unit.
7. **Allocation triangle:** contiguous = fast + fragments; linked = no fragments + slow seek; indexed = both good + overhead.
8. **Register roles:** command = write-to-start; status = read-bits; data-in = read-input; data-out = write-output.
9. **Access cost to block i:** contiguous 1 read, linked i reads, indexed 2 reads.
10. **Bitmap size = (disk ÷ block) bits ÷ 8** — 1 GB/4 KB → 32 KB.

## FAQ — PYQ Patterns

### Q: Which disk scheduling algorithm services the track closest to the current head position?
SSTF (Shortest Seek Time First). LOOK also moves toward nearby requests but as a sweep, not a nearest-first choice; SCAN sweeps to the end. CUET 2025.

### Q: Match seek time, access time, rotational latency and disk bandwidth to their definitions.
Seek = arm moves to the cylinder; rotational latency = sector rotates to the head; access time = seek + latency; bandwidth = bytes transferred ÷ total time from first request to last completion. CUET 2025.

### Q: What do the four I/O controller registers do?
Command (context) register: written by the host to start a command; status: bits read by the host; data-in: read by the host for input; data-out: written by the host for output. CUET 2026.

### Q: How do I compute total head movement for a request queue?
Fix the start and direction, write the service order, sum absolute differences. For queue 98,183,37,122,14,124,65,67 from 53: FCFS 640, SSTF 236, SCAN(→0) 236, C-SCAN(→up) 382, LOOK 208, C-LOOK 322.

### Q: How many index blocks does a 10 MB file need with 4 KB blocks and 4-byte pointers?
2560 data blocks; each index block holds 1024 pointers → ⌈2560/1024⌉ = 3 index blocks.

### Q: What is the average rotational latency of a 7200 RPM disk?
Rotation = 60000/7200 ≈ 8.33 ms → average latency ≈ 4.17 ms (half a turn). Add seek and transfer for full service time.

### Q: Which allocation method gives direct access without external fragmentation?
Indexed — the index block turns "block i" into one lookup plus one data read, and blocks can sit anywhere. Contiguous fragments; linked cannot jump.

### Q: Why is DMA preferred over interrupt-driven I/O for disks?
Interrupt-driven I/O costs one interrupt per byte/word; DMA moves the entire block between device and RAM and interrupts the CPU only once at completion — orders of magnitude less CPU involvement for large transfers.

## Quick Revision Sheet

- File attributes live in the directory/FCB; open caches them; access: sequential, direct, indexed.
- Directories: single → two-level → tree → acyclic graph (hard link = shared FCB + refcount; symlink = pathname, can dangle).
- Allocation: contiguous (direct access, external fragmentation), linked (no fragmentation, sequential only), indexed (inode = 12 direct + single/double/triple indirect).
- Access to block i: contiguous 1 read, linked i, indexed 2. Pointers/block = block size ÷ pointer size.
- Free space: bit vector (fast, costs RAM: 1 GB/4 KB → 32 KB) or linked free list (grouping/counting).
- Disk: platter/track/sector/cylinder; access = seek + latency; avg latency = half revolution = 30000/RPM ms.
- Movement for the classic queue from 53: FCFS 640, SSTF 236, SCAN 236, C-SCAN 382, LOOK 208, C-LOOK 322.
- RAID 0 stripe; 1 mirror; 5 distributed parity (≥3 disks, survives 1 failure); 6 double parity; 10 mirrored stripes.
- I/O: polling (busy), interrupts (per unit), DMA (per block, cycle stealing); command/status/data-in/data-out registers.
- UNIX: everything is a file; rwx = 4/2/1 (755, 644); ls, cd, chmod, grep; pipe `|` chains stdout→stdin; > truncates, >> appends.
- Windows: NTFS (journaling, security) vs FAT32 (4 GB file cap); registry; GUI; UNIX case-sensitive, Windows not.