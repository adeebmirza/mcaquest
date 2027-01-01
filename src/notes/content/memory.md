Memory and storage questions are the bread-and-butter of NIMCET Computer Awareness (15 PYQs in 2022–2026) and CUET PG (7 PYQs): unit ladders, chip-count arithmetic, cache concepts and hierarchy ordering appear almost every year. Calculations are small but trap-laden — bits vs bytes, speed vs cost, patterns vs capacity. This note covers the full storage stack from a single bit to magnetic tape, with worked chip-count and tag-size computations, both cache-timing formulas, and the disk-geometry questions NIMCET has started asking. Every PYQ pattern in the digest gets a method you can execute in under a minute.

## 1. Units & Capacity

A **bit** (binary digit, 0 or 1) is the **smallest unit of data** (NIMCET 2024 Q96). 4 bits = 1 **nibble**, 8 bits = 1 **byte**, and the ladder climbs in powers of 2¹⁰:

| Unit | Power | Bytes |
|---|---|---|
| KB (kilobyte) | 2¹⁰ | 1,024 |
| MB (megabyte) | 2²⁰ | 1,048,576 |
| GB (gigabyte) | 2³⁰ | ≈ 1.07 × 10⁹ |
| TB (terabyte) | 2⁴⁰ | ≈ 1.1 × 10¹² |
| PB (petabyte) | 2⁵⁰ | — |
| EB (exabyte) | 2⁶⁰ | — |

Beyond EB come ZB (2⁷⁰) and YB (2⁸⁰). Binary multiples are strictly KiB/MiB/GiB; disk makers use SI (1 GB = 10⁹ bytes), so a "1 TB" drive shows ≈ 931 GiB in the OS — the missing 7% is the 1000-vs-1024 gap compounded four times.

**Capacity formula:** if a memory has M locations of word size N bits, capacity = **M × N bits**. A 32K × 16 memory holds 32K × 16 bits = 32K × 2 bytes = **64 KB**. Always convert to *bits* before comparing capacities given in different shapes.

## 2. Address Bus, Address Lines & Data Lines

An **n-bit address bus addresses 2ⁿ locations**. Conversely, L locations need ⌈log₂L⌉ address lines. A chip described as **L × w** has log₂L address lines and **w data lines** — the two numbers answer two independent questions: "how many places?" and "how wide is each place?".

**Example 1 (NIMCET 2022 Q93):** the last memory location is FFFF₁₆. FFFF = 65535, so addresses 0…FFFF give 65536 = **64K locations** (a 16-bit address bus). Counting starts at 0, so the count is last + 1.

**Example 2 (CUET 2025 Q74):** a 32K × 16 memory needs how many address and data lines? 32K = 2¹⁵ → **15 address lines**; each location is 16 bits → **16 data lines**.

More quick reads: a 1K × 8 chip → 10 address, 8 data lines; 32K × 1 → 15 address, **1** data line; 64K × 32 → 16 address, 32 data. The K in "locations" is 2¹⁰ = 1024, never 1000.

> **Trap:** Address lines depend only on the *number of locations*; data lines only on the *width*. Distractors swap them (14/4, 15/4 in CUET 2025 Q74) — compute each independently and the swap can't touch you.

## 3. Memory-Chip Count Problems

Chips needed = **total capacity ÷ chip capacity — in the same units (bits!)**.

**Example 3 (NIMCET 2023 Q96):** how many 32K × 1 chips make 256 K bytes?
- Target = 256K × 8 bits (bytes → bits!)
- Chips = (256K × 8) ÷ (32K × 1) = 8 × 8 = **64**.

**Example 4 (NIMCET 2024 Q100):** 4K × 8 chips for 64 Kbytes on a 16-bit bus: each chip stores 4K × 8 = 4 KB, so 64 ÷ 4 = **16 chips**. Organization: two chips side-by-side widen the data path to 16 bits (4K × 16 per row), and 8 such rows stack to cover the full capacity — 2 wide × 8 deep = 16. The total-bits division gives the count regardless of layout; the bank picture explains how the 16-bit bus is filled.

> **Trap:** The classic distractor is 8 — forgetting bytes→bits. Write both capacities as locations × width before dividing, and the ×8 can never disappear.

## 4. RAM: SRAM vs DRAM

RAM is volatile read/write memory — contents vanish at power-off. Two technologies:

| Feature | SRAM | DRAM |
|---|---|---|
| Cell | Flip-flop (≈6 transistors) | 1 transistor + **capacitor** |
| Refresh | Not needed | **Periodic refresh** (charge leaks) |
| Speed | Faster | Slower |
| Density / cost per bit | Lower density, costlier | Higher density, cheaper |
| Power | More consumption (per cell activity) | Less |
| Used for | **Cache** | **Main memory** |

**Why the speed gap?** A flip-flop actively holds its state and reads instantly; a capacitor stores a tiny charge that must be sensed by a slow amplifier, and reading *drains* it (destructive read → rewrite). Refresh cycles also steal bandwidth. Density decides the roles: main memory needs gigabytes (cheap DRAM wins), cache needs nanoseconds (fast SRAM wins).

**Statement pattern (NIMCET 2025 Q109):** P: DRAM needs refresh (capacitors) — true. Q: SRAM needs no refresh (flip-flops) — true. R: "DRAM is faster than SRAM" — **false**, SRAM is faster. S: DRAM suits main memory due to density — true. Answer: **P, Q and S true; R false**.

**Circuit classification (CUET 2024 Q66):** RAM stores state, so it is a **sequential** circuit; a PLA is a fixed AND–OR array whose outputs depend only on current inputs — **combinational**. Answer: (B) and (C) only. Rule of thumb: contains storage → sequential; pure gate network → combinational.

**MOS families (CUET 2024 Q74):** PMOS = oldest and slowest; NMOS = enabled LSI (large-scale integration); CMOS = least power consumption (current flows mainly during switching); flash = non-volatile, retains data without power.

## 5. The ROM Family

ROM is non-volatile: contents survive power-off. Variants in erase-ability order:

| Type | Write/erase story |
|---|---|
| Mask ROM | Factory-programmed, never changeable |
| PROM | One-time programmable by user; then fixed |
| EPROM | Erased by **ultraviolet light**, reprogrammable (whole chip) |
| EEPROM | Erased **electrically**, byte-wise |
| Flash | EEPROM-style block erase; SSDs, pen drives, BIOS chips |

Primary (main) memory = **RAM + ROM**. The bootstrap/BIOS lives in ROM — the CPU needs instructions at power-on before any disk driver exists. A flash *drive*, however, is secondary storage — not a ROM category; "flash" names the cell technology, and the same cells appear in both roles.

> **Remember:** The erase ladder is the exam: PROM once → EPROM ultraviolet → EEPROM electrical bytes → flash electrical blocks. Each step made erasing easier and faster.

## 6. Cache Memory

Cache is a small, fast SRAM **between the CPU and RAM** (NIMCET 2024 Q105) whose purpose is to **temporarily hold frequently accessed data and instructions for faster CPU access** (NIMCET 2024 Q101). It works because of the **principle of locality of reference** (CUET 2024 Q73): recently used items are likely reused soon (**temporal** locality — loops, variables), and nearby addresses are likely used next (**spatial** locality — arrays, sequential code). A few KB of cache therefore captures ~90%+ of accesses.

```mermaid
flowchart TD
  A["CPU requests an address"] --> B["Split: tag, index, block offset"]
  B --> C["Index selects cache line or set"]
  C --> D{"Tag matches and valid bit set?"}
  D -->|hit| E["Return word from cache, time tc"]
  D -->|miss| F["Fetch whole block from RAM, time tm"]
  F --> G["Load block into cache, maybe evict a line"]
  G --> E
```

**Hit ratio & average access time:** with hit ratio h, cache time t꜀ and memory time tₘ:
- Simultaneous (parallel) lookup: **AAT = h·t꜀ + (1−h)·tₘ**
- Hierarchical (cache first, then memory): **AAT = t꜀ + (1−h)·tₘ** — every access pays t꜀, misses add tₘ.

**Example 5:** h = 0.9, t꜀ = 10 ns, tₘ = 100 ns → parallel AAT = 0.9×10 + 0.1×100 = **19 ns**; hierarchical AAT = 10 + 0.1×100 = **20 ns**. Read the question's wording: "checked simultaneously" → parallel; "on miss, memory is accessed" → hierarchical.

**Mapping** decides where a memory block may sit in cache: **direct** (exactly one line: block number mod line count), **fully associative** (any line), **set-associative** (any line within one set: set = block mod set count). An address splits into **tag | set/line index | block offset**; more associativity → fewer index bits → more tag bits (fully associative has *no* index).

**Example 6 — direct-mapped tag:** 32-bit address, 16 KB cache, 64-byte blocks. Offset = log₂64 = 6 bits; lines = 16K ÷ 64 = 256 → index = 8 bits; tag = 32 − 8 − 6 = **18 bits**.

**Example 7 — TLB tag (NIMCET 2023 Q107, NIMCET 2024 Q103):** 32-bit virtual addresses, 4 KB pages, 128-entry TLB, 4-way set associative.
- Page offset = log₂4K = 12 bits → virtual page number = 32 − 12 = **20 bits**
- Sets = 128 ÷ 4 = 32 → index = 5 bits
- TLB tag = 20 − 5 = **15 bits**. (The TLB stores page numbers, not full addresses — start from the VPN, not the 32 bits.)

```mermaid
flowchart LR
  A["32-bit virtual address"] --> B["Page offset: 12 bits, 4 KB page"]
  A --> C["VPN: 20 bits"]
  C --> D["Set index: 5 bits, 32 sets"]
  C --> E["TLB tag: 15 bits"]
```

**Transfer units (NIMCET 2025 Q106):** CPU operates on **words**, cache↔memory transfers move **blocks (lines)**, OS memory management uses **pages** → CPU–Word, Cache–Block, Memory–Page. Each layer moves data in the chunk size that suits it: words for computation, blocks to exploit spatial locality, pages to amortize disk transfers.

> **Remember:** A **buffer** (NIMCET 2023 Q105) compensates for *different data-flow rates* between devices (e.g. CPU → printer). Cache bridges a *speed* gap; a buffer a *rate* gap. Same "temporary storage" wording, different purpose — the exam swaps them constantly.

## 7. Memory Hierarchy: Speed, Cost, Size

The pyramid, fastest/smallest/costliest at the top: **Registers → Cache → RAM → SSD/HDD → Optical → Magnetic tape**. Going down: slower, larger, cheaper per bit. The hierarchy exists because fast technology is expensive — you buy a little speed (registers, cache) and a lot of cheapness (disk, tape), and locality makes the blend behave almost like all-fast memory.

```mermaid
flowchart TD
  R["Registers: fastest, smallest, costliest per bit"] --> C["Cache (SRAM)"]
  C --> M["Main memory (DRAM)"]
  M --> S["SSD, then HDD"]
  S --> O["Optical disk"]
  O --> T["Magnetic tape: slowest, cheapest, largest"]
```

- **Speed, slowest → fastest (NIMCET 2026 Q96):** Hard Drive → RAM → Cache → CPU Registers. Fastest → slowest (CUET 2025 Q64): Registers → Cache → RAM → HDD. Same ladder, read in both directions — check which end the question starts from.
- **Cost per bit, cheapest → costliest (CUET 2024 Q70):** Magnetic tape < Optical disk < Magnetic disk < DRAM < SRAM — the exact reverse of speed.
- **Description matching (NIMCET 2026 Q102):** SSD = non-volatile long-term storage; cache = high-speed buffer between CPU and RAM; RAM = volatile main memory in active use; registers = fastest, smallest processor storage.

**Reading a word from memory (CUET 2026 Q75), in order:**
1. **MAR** sends the address to the memory chips
2. the address is placed on the **address bus**
3. the **control unit** issues the read signal
4. the data is retrieved into the **MDR**

(MAR holds addresses; MDR holds data — the names tell you the roles.)

```mermaid
flowchart LR
  A["1. MAR supplies the address"] --> B["2. Address placed on address bus"]
  B --> C["3. Control unit issues read signal"]
  C --> D["4. Data retrieved into MDR"]
```

**Virtual memory:** the OS extends RAM with disk space; page tables translate logical (virtual) to physical addresses, and the TLB caches recent translations — which is why the TLB tag question above lives in this topic. A missing page triggers a page fault and a disk fetch, the slowest step in the whole hierarchy.

## 8. Secondary Storage

**HDD:** stacked magnetic **platters**, each with two **surfaces**; each surface has concentric **tracks**, each track is divided into **sectors** (traditionally 512 B). The set of same-radius tracks across all surfaces is a **cylinder**. Access time = **seek time** (arm moves to track) + **rotational latency** (sector spins under head) + transfer time. Seeks and spins are *mechanical* — milliseconds; head switching is *electronic* — negligible.

**Example 8 — cylinder reading (NIMCET 2026 Q92):** 2 disks, 4 surfaces, 5000 tracks, 2000 sectors per track. How many sectors are readable *without mechanical head movement*? Switching heads is electronic, so all surfaces at the current radius are readable: 4 × 2000 = **8000 sectors** (one cylinder). Track count is irrelevant — moving between tracks needs a seek.

**Example 9 — capacity from geometry:** the same drive stores 4 surfaces × 5000 tracks × 2000 sectors × 512 bytes = 40,000,000 × 512 ≈ **20.48 GB** (SI). Capacity = surfaces × tracks × sectors × sector size — a standard follow-up formula.

**Example 10 — rotational latency:** at 7200 RPM, one revolution takes 60/7200 ≈ 8.33 ms; average latency is half a revolution ≈ **4.17 ms**. Add ~8–10 ms average seek and you see why HDDs feel slow next to SSDs.

**Speed ranking of secondary storage (NIMCET 2025 Q105):** **SSD** (flash, no moving parts) > HDD (mechanical seek + spin) > optical drive (CD/DVD, laser) > magnetic tape. Tape is **sequential access** (must pass earlier records to reach a later one) — cheapest and slowest, used for archival backup.

**Flash storage:** SSDs, USB pen drives and SD cards use non-volatile flash: no motors, shock-resistant, fast random access; a USB drive is **secondary** storage even though its cells are ROM-family technology.

> **Trick:** "Without head movement" = one cylinder = surfaces × sectors-per-track. "Average rotational latency" = half a revolution. Two formulas cover every disk-timing question NIMCET has asked.

## Shortcut Tricks & Exam Hacks

1. **Units:** bit < nibble (4) < byte (8) < KB < MB < GB < TB < PB < EB < ZB < YB, each ×2¹⁰. 1 GB ≈ 10⁹ bytes.
2. **n address bits → 2ⁿ locations.** Last address FFFF → 64K (count = last + 1). L × w chip: log₂L address lines, w data lines.
3. **Chip count = target ÷ chip capacity in BITS.** 256 KB with 32K×1 chips = 64, not 8.
4. **SRAM:** flip-flops, fast, costly, no refresh, cache. **DRAM:** capacitors, refresh, dense, cheap, main memory.
5. **ROM ladder:** PROM one-time → EPROM ultraviolet → EEPROM electrical → flash blocks.
6. **Cache = locality**; sits between CPU and RAM; AAT = h·t꜀ + (1−h)·tₘ (parallel) or t꜀ + (1−h)·tₘ (hierarchical).
7. **Set-associative tags:** tag = address bits − offset bits − log₂(sets); sets = entries ÷ ways. TLB starts from the VPN, not the full address.
8. **Units of transfer:** CPU–word, cache–block, memory–page. Buffer = rate matching, cache = speed matching.
9. **Speed ↑:** tape < optical < HDD < SSD < RAM < cache < registers. **Cost/bit ↑:** tape < optical < disk < DRAM < SRAM — exact reverses.
10. **Read sequence:** MAR → address bus → control signal → MDR.
11. **One cylinder = surfaces × sectors/track** readable without seeks; head switching is electronic. Capacity = surfaces × tracks × sectors × sector size.
12. **Rotational latency:** average = half a revolution = 30/RPM seconds (7200 RPM → ≈4.17 ms).

## FAQ — PYQ Patterns

### Q: What is the smallest unit of data?
The bit. A nibble is 4 bits, a byte 8 bits, KB 1024 bytes. NIMCET 2024 Q96.

### Q: If FFFF is the last memory location, what is the memory size?
FFFF₁₆ = 65535 → 65536 = 64K locations (addresses start at 0). NIMCET 2022 Q93.

### Q: How many 32K × 1 RAM chips give 256 K bytes?
256K×8 ÷ 32K×1 = 64 (bytes→bits ×8). NIMCET 2023 Q96; 4K×8 chips for 64 KB → 16 (NIMCET 2024 Q100).

### Q: How many address and data lines does a 32K × 16 memory need?
2¹⁵ locations → 15 address lines; width 16 → 16 data lines. CUET 2025 Q74.

### Q: What is the minimum TLB tag size (32-bit VA, 4 KB pages, 128 entries, 4-way)?
VPN = 20 bits; 32 sets → 5 index bits; tag = 15 bits. NIMCET 2023 Q107, NIMCET 2024 Q103.

### Q: Which DRAM/SRAM statements are true?
DRAM refresh, SRAM no-refresh and DRAM density for main memory are true; "DRAM is faster" is false — SRAM is faster. NIMCET 2025 Q109.

### Q: What is cache for, where does it sit, and why does it work?
It temporarily holds frequently used data/instructions between CPU and RAM, exploiting locality of reference (temporal + spatial). NIMCET 2024 Q101/Q105; CUET 2024 Q73.

### Q: Which device compensates for differing data-flow rates between devices?
A buffer (rate matching); cache does speed matching. NIMCET 2023 Q105.

### Q: What are the transfer units at CPU, cache and main memory?
Word, block (line), page respectively. NIMCET 2025 Q106.

### Q: Order memories by speed and by cost per bit.
Slow→fast: HDD → RAM → cache → registers (NIMCET 2026 Q96); fast→slow: registers → cache → RAM → HDD (CUET 2025 Q64). Cheap→costly: tape < optical < disk < DRAM < SRAM (CUET 2024 Q70). Description matching: SSD long-term non-volatile, cache CPU–RAM buffer, RAM volatile active memory, registers fastest/smallest (NIMCET 2026 Q102).

### Q: Is RAM combinational or sequential? What about a PLA?
RAM stores state → sequential; PLA → combinational. PMOS oldest/slowest, NMOS enabled LSI, CMOS least power, flash non-volatile. CUET 2024 Q66/Q74.

### Q: How many disk sectors can be read without mechanical head movement?
One cylinder = surfaces × sectors/track = 4 × 2000 = 8000; head switching is electronic. NIMCET 2026 Q92. SSD is the fastest secondary device (NIMCET 2025 Q105).

### Q: What is the correct sequence for reading data from memory?
MAR → address bus → control-unit read signal → MDR. CUET 2026 Q75.

## Quick Revision Sheet

- Bit smallest; nibble = 4 bits; byte = 8; KB…YB in ×2¹⁰ steps (2¹⁰…2⁸⁰).
- Capacity = locations × word size (M × N bits).
- 2ⁿ addresses from n lines; FFFF last → 64K; L×w chip → log₂L address, w data.
- Chips = total bits ÷ chip bits (bytes × 8 first!).
- SRAM: flip-flop, no refresh, fast, cache. DRAM: capacitor, refresh, dense, main memory.
- RAM sequential; PLA combinational. CMOS lowest power; PMOS oldest; NMOS enabled LSI.
- PROM once; EPROM UV; EEPROM electrical; flash = block-erase EEPROM; primary = RAM + ROM.
- Cache: locality (temporal + spatial), between CPU & RAM; AAT = h·t꜀+(1−h)·tₘ (parallel), t꜀+(1−h)·tₘ (hierarchical).
- Tag = address bits − offset − index; sets = entries ÷ ways; fully associative has no index.
- TLB example: 32-bit, 4 KB, 128 entries 4-way → 20 − 5 = 15-bit tag.
- CPU word / cache block / memory page; buffer = rate matching.
- Hierarchy: registers > cache > RAM > SSD > HDD > optical > tape (speed); cost/bit reverses.
- HDD: seek + rotational latency (avg = half revolution); cylinder = surfaces × sectors/track.
- Disk capacity = surfaces × tracks × sectors × sector size; tape is sequential access.
- Read: MAR → address bus → CU read signal → MDR. Virtual memory: page tables + TLB.