CPU and computer architecture is JMI's favourite computer topic — 52 of its 2022–2025 PYQs land here — plus 15 NIMCET questions across 2022–2026. NIMCET asks numeric architecture questions (bit budgets, clock periods, control-unit design); JMI mixes architecture with fundamentals trivia. Architecture toolkit first, then a rapid-fire section for JMI's one-liners.

## 1. Von Neumann & the Stored-Program Concept

The **Von Neumann architecture** stores program instructions and data in a **single shared memory unit** (NIMCET 2023 Q108), accessed over one bus. Its characteristics: **stored-program concept**, **binary arithmetic**, and **sequential execution** — instructions are fetched and executed one after another. **Parallel processing is NOT a characteristic** (JMI 2025 Q71).

Why does one shared memory matter? The program is *just data in memory*, so the CPU can load and modify programs like any data — that makes a general-purpose computer possible. The cost: instructions and data travel over the **same bus** and cannot be fetched simultaneously, so the CPU often stalls waiting for memory — the **Von Neumann bottleneck**. Caches and pipelining largely exist to hide it.

**Harvard architecture** uses *separate* memories and buses for instructions and data, allowing simultaneous access (used in DSPs and microcontrollers). Modern CPUs use a hybrid: split L1 instruction/data caches over a unified main memory.

> **Trap:** "Separate memory for data and instructions" is Harvard, never Von Neumann; "parallel processing" is not a Von Neumann characteristic.

## 2. CPU Components & Registers

**CPU = Central Processing Unit** (JMI 2025 Q7). Three parts:

- **ALU** — arithmetic and logic operations (add, AND, compare, shift). It does *not* decode instructions.
- **Control Unit (CU)** — **fetches instructions and controls/directs their execution** (JMI 2025 Q98): generates control signals, decodes opcodes, coordinates memory and I/O. The CU is the conductor: it moves no data, it tells every unit when to move.
- **Registers** — tiny, fastest storage, inside the CPU. They top the memory hierarchy — built from the CPU's own fast logic.

| Register | Role |
|---|---|
| PC (Program Counter) | Address of the **next instruction** to fetch (NIMCET 2023 Q95) |
| IR (Instruction Register) | Holds the instruction currently being decoded/executed |
| MAR (Memory Address Register) | Holds the address for the next memory access |
| MDR/MBR (Memory Data Register) | Buffers data to/from memory — the data **communication link** to memory/peripherals (NIMCET 2024 Q99) |
| Accumulator | Default operand/result register of the ALU |
| SP (Stack Pointer) | Top of the stack |
| Flag/Status register | Condition bits: zero, carry, sign, overflow |
| Index register | Holds an offset for indexed addressing (arrays) |
| General-purpose registers | Operands and addresses under program control |

MAR's width matches the **address bus**, MDR's the **data bus** — "data transfer" questions point at MDR.

> **Trap:** MAR carries *addresses*, MDR carries *data*. "Establishes the communication link to transfer data" → **MDR**, not MAR. And the **register file** is a hardware storage block — it is *not* a field of an instruction format (NIMCET 2024 Q108; fields are opcode + source/destination operands + mode).

## 3. The Instruction Cycle

Cycle (JMI 2025 Q72): **fetch → decode → execute** (then store). Fetching plus executing one machine instruction takes a **CPU (instruction) cycle** (NIMCET 2023 Q92).

1. **Fetch:** PC → MAR → address bus; memory read; instruction arrives via data bus into MDR → IR. **PC is incremented after each fetch**; a branch/jump works by *overwriting* the PC.
2. **Decode:** the **Control Unit** interprets the opcode in IR (not the ALU).
3. **Execute:** CU signals the ALU/registers/memory; results stored, flags updated; interrupt lines checked; repeat.

```mermaid
flowchart TD
  A["Fetch: PC to MAR via address bus"] --> B["Memory read: instruction to MDR, then IR"]
  B --> C["Increment PC"]
  C --> D["Decode: CU interprets opcode in IR"]
  D --> E["Execute: CU drives ALU, registers, memory"]
  E --> F["Store result, update flags"]
  F --> G{Interrupt pending?}
  G -->|yes| H["Run interrupt service routine"]
  G -->|no| A
  H --> A
```

**Statement pattern (NIMCET 2026 Q105):** I. PC increments after each fetch — true. II. CU fetches instructions into the IR — true. III. "ALU decodes instructions" — false (CU decodes). IV. "Registers permanently store OS files" — false (registers are tiny volatile CPU stores). Answer: **I and II only**.

> **Remember:** One instruction (fetch + execute) = one **CPU cycle**; seek/delay/real time are distractors.

## 4. Instruction Format & Bit-Budget Problems

An instruction = **opcode + operand fields**. The **opcode identifies the operation** (add, move…) (NIMCET 2026 Q101); operands supply the data or its address. Some formats add a **mode field** saying how to interpret the operand (addressing mode). The register file is hardware, never a field (NIMCET 2024 Q108).

**Budget rules:** an a-bit address field addresses **2ᵃ locations**; r registers need **⌈log₂r⌉ bits** per register field; opcode bits = total width − all other fields; distinct opcodes = 2^(opcode bits).

**Example 1 (NIMCET 2026 Q100):** 16-bit instruction, 4-bit opcode, one memory address → address bits = 16 − 4 = 12 → addressable space = 2¹² = **4096 locations**. (65,536 = 2¹⁶ is the trap: it ignores the opcode field.)

**Example 2 (NIMCET 2025 Q94):** 32-bit instructions, 6 registers, main memory 512 KB; each instruction has two register operands + one memory address. Maximum distinct instructions?
- Memory: 512 KB = 2¹⁹ bytes → **19 address bits**
- Registers: 6 ≤ 2³ → **3 bits each** → 6 bits for two fields
- Opcode bits = 32 − 19 − 6 = 7 → 2⁷ = **128 instructions**.

> **Trick:** Work memory → registers → opcode: log₂(bytes) gives address bits, ⌈log₂count⌉ bits per register field, and whatever remains is the opcode. Round register bits *up* (6 registers still need 3 bits, not 2.58).

## 5. Addressing Modes

The addressing mode says *where the operand lives*. EA = effective address — the final address actually used to fetch the operand.

| Mode | Operand / EA | Example | Note |
|---|---|---|---|
| Immediate | Operand *in* the instruction | MOV R1, #5 | Fastest; no operand fetch; constant only |
| Direct | EA = address field | LOAD 500 | One memory access |
| Indirect | EA = contents of the address field | LOAD (500) | Extra memory access; pointers |
| Register | Operand in a register | ADD R1, R2 | No memory access |
| Register-indirect | Register holds the EA | LOAD (R1) | Pointer in register |
| Indexed | EA = index register + address field | LOAD 500(X) | Array traversal |
| Relative | EA = PC + displacement | BR +24 | Position-independent code |
| Base | EA = base register + displacement | LOAD 8(B) | Relocation, records |

**Worked EA example:** memory[500] = 800, memory[800] = 25, X = 4, PC = 200. Immediate `#500` → operand 500 itself; direct `500` → memory[500] = 800; memory-indirect `(500)` → memory[800] = **25**; indexed `500(X)` → memory[504]; relative +24 → address 224. Same "500", different operands — the mode is everything.

> **Remember:** More memory visits = slower: immediate/register none, direct one, memory-indirect two or more.

## 6. Control Unit Design: Hardwired vs Microprogrammed

- **Hardwired control:** fixed logic gates/flip-flops generate signals — **faster but harder to modify** (changing the instruction set means rewiring hardware); typical of RISC.
- **Microprogrammed control:** control signals are stored as microinstructions in a control memory — **easier to implement and modify** (change firmware, not wires), slower because each control word must itself be fetched; typical of CISC.
- **Horizontal microprogramming:** each control signal gets its **own bit** in the control word → long words, high parallelism (many signals can fire in the same word).
- **Vertical microprogramming:** signals are **encoded into fields** → *shorter* words, *less* parallelism (a decoder must expand each field, and one field selects one option).

```mermaid
flowchart TD
  A["Opcode in IR"] --> B{Control unit style?}
  B -->|hardwired| C["Fixed gates and flip-flops generate signals"]
  B -->|microprogrammed| D["Microinstructions read from control memory"]
  C --> E["Faster, rigid to modify: RISC"]
  D --> F["Flexible, slower: CISC"]
  D --> G{Control word layout?}
  G -->|horizontal| H["One bit per signal: long words, high parallelism"]
  G -->|vertical| I["Encoded fields: short words, less parallelism"]
```

**Statement pattern (NIMCET 2025 Q98):** I. hardware faster, harder to modify — true. II. horizontal = one bit per signal — true. III. "vertical gives longer words and greater parallelism" — **false**, it is the opposite. IV. microprogrammed easier to modify — true. Answer: **I, II and IV only**.

> **Trick:** Vertical = compact encoded column (shorter words); horizontal = wide row, one bit per signal (longer, more parallel).

## 7. CISC vs RISC

| Feature | CISC | RISC |
|---|---|---|
| Instructions | Many, complex, multi-step | Few, simple, single-cycle-ish |
| Length | Variable | Fixed |
| Memory ops | Arithmetic can use memory | Load/store only |
| Addressing modes | Many | Few |
| Registers | Fewer | Many |
| Control | Usually microprogrammed | Usually hardwired |
| Pipelining | Harder | Designed for it |
| Examples | x86, VAX | ARM, MIPS, RISC-V |

Why the columns pair up: fixed-length simple instructions decode in constant time → easy **pipelining** → operands must be in registers → **load/store only** + **many registers** → simple control can be **hardwired**. Memorize one chain and the table follows.

## 8. Pipelining

Pipelining overlaps instruction stages like an assembly line. Classic 5 stages: **IF** (fetch) → **ID** (decode/register read) → **EX** (execute) → **MEM** (memory access) → **WB** (write back). Every stage stays busy on a different instruction.

- n instructions on a k-stage pipeline take **k + n − 1 cycles** vs n·k without → ideal **speedup ≈ k** for large n.
- **Worked example:** 100 instructions, 5 stages → 5 + 100 − 1 = **104 cycles** vs 500 non-pipelined → speedup 500/104 ≈ **4.8**, approaching the ideal 5.
- **Hazards:** *structural* (two stages need one resource), *data* (an instruction needs a not-yet-written result — fixed by forwarding/stalls), *control* (branches change the flow — fixed by prediction/delayed branches).

**Pipeline + TLB (NIMCET 2025 Q110):** the **instruction TLB** is accessed at the **fetch** stage (the instruction address must be translated to fetch it); the **data TLB** at the **memory** stage — a data address doesn't exist until EX computes it.

## 9. Buses, Clock & Performance

A **bus** is the electronic path that carries signals between computer components (JMI 2024 Q58). Three buses:

- **Address bus** — unidirectional (CPU → memory/I/O); n lines address **2ⁿ locations**. 20 lines → 1 MB; 32 lines → 4 GB.
- **Data bus** — bidirectional; width sets how many bits move at once (word size).
- **Control bus** — read/write, interrupt, clock, reset signals.

**Clock period:** T = 1/f. **Example 3 (NIMCET 2022 Q96, NIMCET 2023 Q94):** 2500 million cycles/s = 2.5 × 10⁹ Hz → T = 1/(2.5×10⁹) = **4.0 × 10⁻¹⁰ s** (= 0.4 ns). Convert "million cycles" to ×10⁹ first to dodge the 2.50 × 10⁻¹⁰ decimal distractor.

**Performance factors:** clock speed, number of cores, cache size, word length and IPC are CPU parameters; the **amount of RAM does not affect CPU performance** (NIMCET 2024 Q102) — it is separate main memory.

- **MIPS** = million instructions per second = clock rate ÷ (CPI × 10⁶). **Worked:** 2 GHz CPU with CPI 4 → 2×10⁹/(4×10⁶) = **500 MIPS**. **FLOPS** measures floating-point operations/s (GFLOPS, TFLOPS).
- **Word length** = bits the CPU processes in one operation (32/64-bit).
- **GPU vs CPU:** CPU = few powerful latency-optimised cores; GPU = thousands of simple cores for parallel throughput (graphics, ML).
- **Motherboard** interconnects CPU, RAM and expansion slots; the **chipset** manages data flow between CPU, memory and peripherals. Chips are made of **silicon** (JMI 2024 Q60).
- **Multiprocessors:** tightly coupled systems share memory; loosely coupled clusters pass messages over interconnects. Tightly coupled systems are **not inherently more energy-efficient** than clusters — that claim is false (JMI 2023 Q60). They do give fault tolerance and high speed.

## 10. Firmware, Boot, Interrupts & I/O

- **BIOS = Basic Input Output System** (JMI 2025 Q91) — firmware stored in a **ROM chip**; the instructions for starting the computer (bootstrap loader) live in ROM, not RAM (JMI 2022 Q1) — RAM is empty at power-on. Power-on → BIOS runs POST → bootstrap loads the OS from disk into RAM.
- **Interrupt:** a signal suspending the current program so the CPU saves context, runs an interrupt service routine, then resumes — lets slow I/O overlap with computation.
- **I/O techniques (one-liners):** programmed I/O (CPU busy-waits), interrupt-driven I/O (device signals readiness), and **DMA** — a DMA controller transfers data **directly between memory and I/O peripherals without CPU involvement** (NIMCET 2024 Q95). Device details live in the I/O Devices note.

## 11. JMI Fundamentals Rapid-Fire

JMI's fundamentals one-liners, all asked:

### Memory & units
- Primary memory = **RAM + ROM** (JMI 2022 Q57); ROM is **non-volatile** — survives power-off (JMI 2025 Q73, JMI 2025 Q87).
- **Registers are fastest** (JMI 2022 Q58); among HDD/RAM/cache/SSD, **cache** wins (JMI 2025 Q78). Cache sits **between main memory and CPU** (JMI 2024 Q73).

```mermaid
flowchart TD
  A["Registers: inside CPU, fastest"] --> B["Cache (SRAM): between CPU and RAM"]
  B --> C["Main memory (DRAM): needs refresh"]
  C --> D["SSD then HDD: secondary storage"]
  D --> E["Optical and tape: archival, tape sequential"]
```

Down = slower, larger, cheaper per bit.

- **SRAM:** flip-flops, faster, **more power consumption** (JMI 2022 Q56). **DRAM** must be **refreshed** many times per second (capacitors leak) (JMI 2022 Q79).
- **PROM** = write-once (JMI 2022 Q59); **EPROM** = erase by **ultraviolet light**, reprogram (JMI 2022 Q60); EEPROM erases electrically. A **flash drive is NOT a ROM type** — it is secondary storage (JMI 2023 Q62); SSD/USB drives are **secondary** (JMI 2025 Q9, JMI 2022 Q80).
- **Bit** = smallest unit (JMI 2025 Q2); **nibble = 4 bits** (JMI 2024 Q47); **1 GB ≈ 10⁹ bytes** (JMI 2024 Q41); order PB < EB < ZB < YB → next-to-smallest is **exabyte** (JMI 2023 Q63). Capacity = locations × word size = **M × N** (JMI 2024 Q72).

### Codes
- ASCII: 7-bit code (stored in a byte); **'A' = 65 = 01000001₂** (JMI 2025 Q75, JMI 2025 Q92); 'a' = 97, '0' = 48, space = 32. Codes above 127 are not standard ASCII.
- Pairings: **BCD = 4 bits per digit — "BCD–7 bit" is wrong**; ASCII 7/8-bit and EBCDIC 8-bit are acceptable pairings (JMI 2023 Q57). **ISCII** was created for Indian scripts (JMI 2023 Q43).

### Software
- The **operating system** controls how the computer functions and provides the user interface (JMI 2022 Q77).
- System software: OS, compilers, linkers, **interpreters** (language processors) (JMI 2025 Q83). **MS Word is application software** (JMI 2025 Q80). **Disk Defragmenter = utility program** (JMI 2023 Q41).
- **MATLAB** = numerical computing for scientists (JMI 2024 Q54); **Oracle** = database (JMI 2024 Q63); **HTML** = language of web pages (JMI 2022 Q75); **Python** conceived in the **late 1980s** by Guido van Rossum (JMI 2022 Q78).

### Devices & general trivia
- **MICR = Magnetic Ink Character Recognition** — C stands for **Character** (JMI 2022 Q3). **Formatting** divides a disk into tracks and sectors (JMI 2022 Q2).
- **Joystick** = games, flight/training simulators, robot control (JMI 2024 Q59); keyboards have **12 function keys** F1–F12 (JMI 2024 Q64); screen **resolution = number of pixels** (JMI 2024 Q43); smartphones use **Secure Digital (microSD)** cards (JMI 2022 Q73).
- **Phishing** = fraudulent trustworthy-looking mail asking for banking details (JMI 2022 Q72); **computer forensics** = gathering digital evidence for court (JMI 2024 Q45); **e-commerce** = buying/selling over the Internet (JMI 2024 Q51).
- **Skype** is a VoIP app (JMI 2022 Q74); WhatsApp, FaceTime and IMO **all support VoIP** — "none of these" is the odd-one-out answer (JMI 2023 Q58).
- **Charles Babbage** = father of the computer (JMI 2024 Q57); **Tim Berners-Lee** coined "Semantic Web" (Web 3.0) (JMI 2023 Q80).

## Shortcut Tricks & Exam Hacks

1. **Clock period = 1/f.** "2500 million cycles/s" = 2.5 GHz → 0.4 ns = 4×10⁻¹⁰ s.
2. **Bit budgets:** address bits = log₂(memory bytes); register bits = ⌈log₂count⌉; opcode = leftovers; opcodes = 2^leftovers.
3. **PC = next instruction; IR = current instruction; MAR = address; MDR = data.**
4. **CU fetches/decodes/controls; ALU computes.** Any statement swapping these is false.
5. **Von Neumann = one memory for data + instructions, sequential.** Harvard = two. "Parallel processing" is not a Von Neumann trait.
6. **Vertical microprogramming = shorter words, less parallelism** (encoded); horizontal = one bit per signal.
7. **Pipeline:** k+n−1 cycles, ideal speedup ≈ k; instruction TLB at fetch, data TLB at memory stage.
8. **DMA = memory ↔ I/O without the CPU.** RAM amount is not a CPU performance parameter.
9. **ASCII anchors:** 'A'=65=01000001₂, 'a'=97, '0'=48; BCD is 4-bit, never 7; >127 is not ASCII.
10. **BIOS/bootstrap lives in ROM**; PROM once, EPROM by UV light, EEPROM electrically.

## FAQ — PYQ Patterns

### Q: A processor runs at 2500 million cycles per second — what is its clock period?
T = 1/(2.5×10⁹) = 4.0×10⁻¹⁰ s. NIMCET 2022 Q96, NIMCET 2023 Q94.

### Q: Which register tracks the next instruction? Which carries data between CPU and peripherals?
Program Counter (NIMCET 2023 Q95); MDR — MAR holds only addresses (NIMCET 2024 Q99).

### Q: What is true about Von Neumann architecture and the instruction cycle?
Single memory for data + instructions, stored-program, binary, sequential — not parallel (NIMCET 2023 Q108, JMI 2025 Q71); cycle = fetch → decode → execute (JMI 2025 Q72); fetch + execute of one instruction = CPU cycle (NIMCET 2023 Q92).

### Q: Which transfer bypasses the CPU? What does not affect CPU performance?
DMA moves data between memory and I/O directly (NIMCET 2024 Q95). Amount of RAM is not a CPU parameter — clock, cores and cache are (NIMCET 2024 Q102).

### Q: How do I solve instruction-format sizing questions?
Subtract field widths from the instruction length: 16−4 opcode → 2¹² = 4096 locations (NIMCET 2026 Q100); 32−19−6 = 7 opcode bits → 128 instructions (NIMCET 2025 Q94). Opcode identifies the operation (NIMCET 2026 Q101); a register file is not an instruction field (NIMCET 2024 Q108).

### Q: Which control-unit statements are correct?
I, II, IV: hardware is faster/rigid; horizontal gives each signal a bit; microprogrammed is easier to modify. Vertical uses shorter encoded words with less parallelism, so III is false. NIMCET 2025 Q98.

### Q: Which fetch–decode–execute statements are true? When are the TLBs accessed in a pipeline?
I and II only: PC increments after fetch; CU fetches into the IR. The ALU doesn't decode; registers don't store OS files permanently (NIMCET 2026 Q105). The CU's main function is fetching and controlling execution (JMI 2025 Q98). Instruction TLB at fetch, data TLB at memory stage (NIMCET 2025 Q110).

### Q: Which code pairing is wrong? Which code is for Indian scripts?
"BCD – 7 bit" — BCD is 4 bits/digit; EBCDIC 8-bit, ASCII 7/8-bit (JMI 2023 Q57). ISCII (JMI 2023 Q43). 'A' = 65 = 01000001₂ (JMI 2025 Q75, JMI 2025 Q92).

### Q: Next-to-smallest among petabyte, exabyte, zettabyte, yottabyte?
Exabyte — order PB < EB < ZB < YB (JMI 2023 Q63). 1 GB ≈ 10⁹ bytes (JMI 2024 Q41), nibble = 4 bits (JMI 2024 Q47), capacity = M×N (JMI 2024 Q72).

## Quick Revision Sheet

- Von Neumann: one memory for data+instructions, stored program, binary, sequential; Harvard: separate.
- CPU = ALU (computes) + CU (fetch/decode/control) + registers (fastest storage).
- PC next instruction; IR current; MAR address; MDR data; SP stack top; flags Z/C/S/O.
- Cycle: fetch (PC→MAR→MDR→IR, PC++) → decode (CU) → execute; one instruction = CPU cycle.
- Instruction = opcode + operands; budget: addr = log₂bytes, reg = ⌈log₂count⌉, opcode = rest.
- Addressing: immediate (in instruction), direct, indirect, register, reg-indirect, indexed, PC-relative, base.
- Hardwired fast/rigid; microprogrammed flexible; horizontal = bit/signal; vertical = encoded, shorter.
- RISC: few fixed-length simple instrs, load/store, many regs, hardwired; CISC opposite.
- Pipeline k stages: k+n−1 cycles, speedup ≈ k; hazards structural/data/control; iTLB@fetch, dTLB@memory.
- Buses: address (n → 2ⁿ), data (width), control. T = 1/f; MIPS = f/(CPI×10⁶); FLOPS for FP.
- RAM amount ≠ CPU performance; GPU = many simple cores; chips = silicon; BIOS = ROM firmware.
- DMA: memory↔I/O without CPU; interrupt → ISR → resume.
- ASCII 'A'=65; BCD 4-bit; ISCII Indian; PROM once; EPROM UV; DRAM refresh; SRAM fast/power-hungry.
- Software: OS/compiler/linker/interpreter = system; MS Word = application; defragmenter = utility.