Registers, counters, decoders and multiplexers are the standard functional blocks built from flip-flops and gates — the "sequential + combinational toolkit" of digital design. CUET PG has asked 4 PYQs (2025–2026): what a register does, decoder operation order, building a 16:1 MUX from 2:1 MUXes, and matching the four data-routing blocks; JMI tests the same definitions (e.g., the purpose of a multiplexer, JMI 2025 Q77). The questions are definitional or one-formula computations — but the formulas (flip-flop counts, clock counts, frequency division, MUX trees) reward understanding *why* they work, so this note derives each one and drills it with worked examples.

## 1. Registers — Storage, Not Arithmetic

A **register** is a group of n flip-flops sharing a common clock, storing **n bits of binary information** (CUET 2026 Q68). Its fundamental job is *storage* — arithmetic is done by adders/ALU, comparison by comparators, encoding by encoders. One flip-flop holds one bit, so an 8-bit register is 8 flip-flops clocked together; the common clock is what makes all bits update as one word.

With extra gating a register can also load in parallel or shift; that gives the shift-register family. Inside a CPU, the program counter, instruction register, accumulator and status register are all just registers with different jobs attached.

## 2. Shift Registers: SISO, SIPO, PISO, PIPO

Named by how data enters and leaves (Serial = one bit per clock on one line; Parallel = all n bits at once):

| Type | In → Out | Clocks to load n bits | Clocks to get n bits out | Typical use |
|---|---|---|---|---|
| SISO | serial → serial | n | n−1 more (whole word through: 2n−1 clocks) | Delay line |
| SIPO | serial → parallel | n | 0 (read all at once) | Serial-to-parallel converter |
| PISO | parallel → serial | 1 (parallel load) | n−1 shifts after load | Parallel-to-serial converter |
| PIPO | parallel → parallel | 1 | 0 | Plain storage register |

```mermaid
flowchart LR
  D["Serial in"] --> F0["FF0"]
  F0 --> F1["FF1"]
  F1 --> F2["FF2"]
  F2 --> F3["FF3"]
  F3 --> Q["Serial out"]
  C["Common clock: one shift per pulse"] --> F0
  C --> F1
  C --> F2
  C --> F3
```

**Delay rule, derived:** on clock 1 the first bit enters stage 1; each further clock moves it one stage. Reaching stage n takes **n−1 more shifts** — that's where "n−1" comes from. Pushing a whole n-bit word through SISO end-to-end takes **2n−1 clocks**: n clocks to enter the word, then n−1 more for the *last* bit to travel from stage 1 to stage n (equivalently, the first bit exits at clock n and the last at clock 2n−1).

**Worked example — 4-bit SISO, word 1011 (leftmost bit first):**

| Clock | FF0 | FF1 | FF2 | FF3 | Note |
|---|---|---|---|---|---|
| 1 | 1 | – | – | – | first bit enters |
| 2 | 0 | 1 | – | – | |
| 3 | 1 | 0 | 1 | – | |
| 4 | 1 | 1 | 0 | 1 | word fully loaded; first bit at output |
| 5 | – | 1 | 1 | 0 | shifting out |
| 6 | – | – | 1 | 1 | |
| 7 | – | – | – | 1 | last bit at output: 2·4−1 = 7 ✓ |

Each clock shifts every bit one stage; **shifting left by one position multiplies the stored number by 2, shifting right divides by 2** (binary place value) — a favourite one-liner.

> **Trap:** Read whether the question counts "clocks to load", "clocks until the first bit reaches the output" (n−1 after loading starts), or "clocks to shift the entire word out". The options always include the neighbouring off-by-one values.

## 3. Counters: Ripple vs Synchronous

A counter cycles through states on clock pulses. A **mod-N** counter has N distinct states (0 … N−1) and needs **⌈log₂N⌉ flip-flops** — the smallest k with 2ᵏ ≥ N. Mod-10 (decade) → ⌈log₂10⌉ = **4 FFs** (16 possible states, 6 unused). Mod-16 → exactly 4; mod-5 → 3; mod-12 → 4. The unused states are why decade counters need extra reset logic: a plain 4-bit binary counter is mod-16, and gating it to recycle after 9 makes it mod-10.

| Feature | Ripple (asynchronous) | Synchronous |
|---|---|---|
| Clocking | Only FF1 gets the clock; each stage clocks the next | All FFs share the clock |
| Delay | Accumulates: n × t_pd | One t_pd (+ gate delay) |
| Max frequency | ≈ 1/(n·t_pd) | ≈ 1/(t_pd + t_gate) |
| Glitches | Intermediate ripple states appear | Clean simultaneous change |
| Hardware | Simpler (T/JK toggles chained) | More gates (next-state logic) |

```mermaid
flowchart LR
  CLK["Clock f"] --> A["FF0 toggles: f/2"]
  A --> B["FF1 toggles: f/4"]
  B --> C["FF2 toggles: f/8"]
  C --> D["FF3 toggles: f/16"]
```

**Why ripple is slow:** FF2 cannot change until FF1's output has settled, FF3 waits for FF2, and so on — the changes *ripple* down the chain, so the worst-case settling time is n·t_pd and the next clock must wait for all of it. During the ripple, transient wrong states (e.g. 0111 → 0110 → 0100 → 0000 → 1000 when incrementing) briefly appear — the glitches synchronous counters avoid by clocking everything at once.

**Frequency division:** each ripple stage is a T flip-flop with T=1, toggling once per two input transitions, so **each stage divides the frequency by 2**. After n stages, f_out = f_in/2ⁿ. Example: 16 MHz into a 4-stage ripple counter → 16/2⁴ = **1 MHz** at the last stage; the second stage outputs 4 MHz, the third 2 MHz. A "divide-by-64" counter is 6 stages (2⁶ = 64).

**State after k pulses:** for an up-counter starting at 0, state = k mod N (then convert to binary). Example: mod-8 up counter at 000, after 13 pulses → 13 mod 8 = 5 → **101**. A down-counter gives (start − k) mod N. For a plain n-bit binary counter, N = 2ⁿ, so it just wraps naturally. Worked variant: mod-10 counter starting at 0, after 47 pulses → 47 mod 10 = 7 → 0111; starting at 3, after 47 pulses → (3+47) mod 10 = 0.

> **Trick:** "How many flip-flops for a mod-N / divide-by-N counter?" → ⌈log₂N⌉, instantly: mod-3..4 → 2, mod-5..8 → 3, mod-9..16 → 4, mod-17..32 → 5. A divide-by-32 counter needs 5 FFs and its last stage outputs f/32.

## 4. Ring and Johnson Counters

Both are shift registers with feedback, using n flip-flops:

| Counter | Feedback | States used | Unused states | Example (n=4) |
|---|---|---|---|---|
| Ring | last Q → first D | **n** | 2ⁿ − n | 1000 → 0100 → 0010 → 0001 → 1000 |
| Johnson (twisted ring) | last **Q′** → first D | **2n** | 2ⁿ − 2n | 0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001 → 0000 |

```mermaid
stateDiagram-v2
  state "1000" as A
  state "0100" as B
  state "0010" as C
  state "0001" as D
  [*] --> A
  A --> B
  B --> C
  C --> D
  D --> A
```

A ring counter circulates a single 1 (needs initialization to 100…0); it is a mod-n counter with n FFs — wasteful in flip-flops but each state is already decoded (one hot line per state, no decoder needed). That's the trade: binary counters are flip-flop-efficient but need a decoder to name each state; ring counters are decoder-free but flip-flop-hungry.

A Johnson counter is mod-2n with the same hardware — double the states for one inverter. Watch the pattern: it fills with 1s from the left, then empties from the left — the inverted feedback makes the wave of 1s reverse into a wave of 0s. To get 8 states: ring needs 8 FFs, Johnson needs 4, binary needs 3.

> **Remember:** Ring = n states, Johnson = 2n states, binary counter = 2ⁿ states. "Maximum states with n flip-flops" belongs to the binary counter; Johnson sits in the middle.

## 5. Decoders: n → 2ⁿ, with Enable

A **decoder** takes an n-bit binary code and activates exactly **one of its 2ⁿ output lines** — the one whose index equals the input code. 3-to-8 decoder: input 101 → output line Y5 active, all others inactive. A 4-to-16 decoder needs 4 inputs; an n-to-2ⁿ decoder generates **all n-variable minterms** (each output IS a minterm), which is why any combinational function = decoder + one OR gate per output.

**Worked example — full adder from a 3:8 decoder:** inputs A, B, Cᵢₙ go to the decoder's address lines. Sum = A⊕B⊕Cᵢₙ is 1 on minterms 1, 2, 4, 7 → OR those four decoder outputs. Carry = AB + BCᵢₙ + ACᵢₙ is 1 on minterms 3, 5, 6, 7 → OR those four. No simplification needed at all — the decoder already did the minterm expansion in hardware.

**Enable input:** the decoder works only when enabled; disabled → all outputs inactive. Operation order for a 3-to-8 decoder (CUET 2025 Q66):
1. Set **enable = 1** (A).
2. Apply the **3-bit input code** (C).
3. The decoder maps it to the 8 possible outputs (D).
4. Exactly **one output line activates** (B).

Sequence: **A, C, D, B** — enable first, decode last. The logic is causal: without enable nothing happens, and activation is the *result* of decoding, so it must come after the mapping step.

## 6. Encoders and Priority Encoders

An **encoder** does the reverse: 2ⁿ input lines → n-bit binary code of the active line (decimal-to-BCD: 10 lines → 4 bits). A plain encoder assumes *exactly one* input active — two active lines produce a meaningless OR-mix of codes. A **priority encoder** resolves simultaneous requests: it encodes the highest-priority active input (used for interrupt handling, where several devices may request at once); a "valid" output flags whether any input is active at all, distinguishing "input 0 active" from "nothing active".

## 7. Multiplexers: Many → One

A **multiplexer (MUX)** is a data selector: **2ⁿ data inputs, n select lines, 1 output** — the select code chooses which input reaches the output (JMI 2025 Q77: "select one input from multiple inputs"). 8:1 MUX → 3 select lines; 16:1 → 4. Output = Σ (select-minterm · data input): for a 4:1 MUX, Y = S₁′S₀′I₀ + S₁′S₀I₁ + S₁S₀′I₂ + S₁S₀I₃. Each select combination "opens the gate" for exactly one data input — the formula is just the decoder-plus-AND-OR structure written out.

### Building big MUXes from 2:1 MUXes (CUET 2025 Q72)
An n:1 MUX needs **n − 1** 2:1 MUXes in a tree. Why n−1: each 2:1 MUX reduces the number of candidate signals by one (two in, one out), and you must reduce n candidates to 1 — so exactly n−1 reductions. For 16:1: levels of 8 + 4 + 2 + 1 = **15**. Similarly 8:1 = 7, 4:1 = 3. (General rule: building a 2ⁿ:1 MUX from 2ᵏ:1 MUXes needs (2ⁿ−1)/(2ᵏ−1) units — e.g., 16:1 from 4:1 = 15/3 = 5.)

```mermaid
flowchart TD
  I["16 data inputs"] --> L1["Level 1: 8 MUXes (2:1)"]
  L1 --> L2["Level 2: 4 MUXes (2:1)"]
  L2 --> L3["Level 3: 2 MUXes (2:1)"]
  L3 --> L4["Level 4: 1 MUX (2:1)"]
  L4 --> Y["1 output: 8+4+2+1 = 15 MUXes"]
```

### MUX as a universal logic implementer
A 2ⁿ:1 MUX realizes **any n-variable function**: connect select lines to the variables and wire each data input Iᵢ to the function's value on row i (0 or 1). Better: a 2ⁿ⁻¹:1 MUX handles n variables by feeding the *last variable* (or its complement, 0, 1) into the data inputs — halving the MUX size for one extra inverter at most.

**Worked example:** F(A,B,C) = Σm(1,2,6,7) using a 4:1 MUX with select S₁=A, S₀=B:
- AB=00 → rows m0=0, m1=1 → F follows C → I₀ = **C**
- AB=01 → m2=1, m3=0 → F follows C′ → I₁ = **C′**
- AB=10 → m4=0, m5=0 → I₂ = **0**
- AB=11 → m6=1, m7=1 → I₃ = **1**

One 4:1 MUX + one inverter implements the function — no gates to minimize. The method: group the truth table by the select variables, and in each 2-row block ask whether F is constant 0, constant 1, equal to the leftover variable, or its complement.

## 8. Demultiplexers and the Master Matching Table

A **demultiplexer (DEMUX)** routes **one input to one of 2ⁿ outputs**, chosen by n select lines — the mirror of a MUX ("one-to-many distributor"). A decoder with an enable is exactly a DEMUX: the enable carries the data, the address inputs act as select lines. That equivalence is why the same chip can be sold as either, and why "decoder with enable = DEMUX" is a standard one-line assertion.

The four-block match (CUET 2026 Q70):

| Block | Function | Shape |
|---|---|---|
| Decoder | binary code → one of 2ⁿ outputs | n in → 2ⁿ out |
| Multiplexer | selects one input out of many | 2ⁿ data + n select → 1 out |
| Encoder | one active line of 2ⁿ → binary code | 2ⁿ in → n out |
| Demultiplexer | routes one input to one of several outputs | 1 data + n select → 2ⁿ out |

> **Trick:** MUX/DEMUX are about *data* (many→one / one→many); encoder/decoder are about *codes* (line↔binary). "Select" in the sentence → MUX; "routes to outputs" → DEMUX; "converts to binary code" → encoder; "activates an output line" → decoder.

## Shortcut Tricks & Exam Hacks

1. **mod-N counter → ⌈log₂N⌉ flip-flops**; unused states = 2ᵏ − N.
2. **Each ripple stage halves the frequency:** n stages → f/2ⁿ. Divide-by-64 → 6 stages.
3. **State after k pulses = k mod N** (up-counter from 0); convert to binary at the end; add the start value if nonzero.
4. **Ring n states, Johnson 2n, binary 2ⁿ** — with the same n flip-flops.
5. **n:1 MUX from 2:1 MUXes = n − 1 units** (tree: n/2 + n/4 + … + 1); each MUX removes one candidate.
6. **MUX select lines = ⌈log₂(inputs)⌉**; DEMUX outputs = 2^(select lines).
7. **MUX implements logic without simplification:** variables on selects, truth-table values (or C/C′/0/1) on data inputs.
8. **Decoder order: enable → apply code → decode → activate one line.** Enable gates everything.
9. **Decoder + OR = any function** — outputs are minterms; full adder = OR(1,2,4,7) and OR(3,5,6,7).
10. **Shift left ×2, shift right ÷2**; SISO word through n stages = 2n−1 clocks.

## FAQ — PYQ Patterns

### Q: What is the correct operating sequence of a 3-to-8 decoder?
Enable set to 1 → apply the 3-bit input code → decoder maps it to 8 possible outputs → exactly one output line activates: A, C, D, B (CUET 2025 Q66).

### Q: How many 2:1 multiplexers make a 16:1 multiplexer?
15 — a tree of 8 + 4 + 2 + 1. In general an n:1 MUX needs n−1 2:1 MUXes (CUET 2025 Q72).

### Q: What is the fundamental function of a register?
Store binary information: n flip-flops on a common clock hold n bits. Arithmetic, comparison and encoding belong to other units (CUET 2026 Q68).

### Q: Match decoder, multiplexer, encoder, demultiplexer to their functions.
Decoder: binary → 2ⁿ outputs; MUX: selects one input out of many; encoder: 2ⁿ inputs → binary code; DEMUX: routes one input to several outputs (CUET 2026 Q70). The purpose of a multiplexer alone was JMI 2025 Q77.

### Q: How many flip-flops does a mod-10 or mod-12 counter need?
⌈log₂10⌉ = 4 and ⌈log₂12⌉ = 4 (both fit in 16 states). A mod-10 counter leaves 6 unused states.

### Q: What is the output frequency of a ripple counter's last stage, and why is it slower than a synchronous counter?
f_in/2ⁿ for n stages (16 MHz ÷ 16 = 1 MHz for 4 stages). Ripple delays add up stage by stage, so f_max ≈ 1/(n·t_pd); a synchronous counter clocks all flip-flops together, f_max ≈ 1/(t_pd + t_gate).

### Q: A mod-8 up-counter starts at 0 — what is its state after 13 clock pulses?
13 mod 8 = 5 = 101. Counters wrap at their modulus, so always reduce the pulse count mod N first.

### Q: How do ring and Johnson counters differ?
Ring feeds Q back and cycles n one-hot states; Johnson feeds Q′ back and cycles 2n states. With 4 flip-flops: ring = mod-4, Johnson = mod-8; a binary counter would give 16.

### Q: How do I implement a Boolean function with a MUX?
Variables to the select lines; each data input gets the function's value for that select combination — 0, 1, or the leftover variable/its complement. Σm(1,2,6,7) on a 4:1 MUX (selects A,B) needs I₀=C, I₁=C′, I₂=0, I₃=1.

### Q: How many clocks does an n-bit shift register need?
Load serially: n clocks. First bit reaches the last stage: n−1 shifts after it enters. Whole word through an n-stage SISO: 2n−1 clocks. PIPO loads in 1. Read the question's endpoint carefully — the off-by-one options are deliberate.

## Quick Revision Sheet

- Register = n clocked flip-flops storing n bits; shift types SISO/SIPO/PISO/PIPO.
- SISO full word through n stages: 2n−1 clocks; first bit reaches the end after n−1 shifts; PIPO loads in 1.
- Shift left ×2, shift right ÷2.
- mod-N counter: ⌈log₂N⌉ FFs; unused states 2ᵏ−N; state after k pulses = (start + k) mod N.
- Ripple: stage-by-stage clocking, f/2 per stage, f_max ≈ 1/(n·t_pd), transient glitches; synchronous: common clock, f_max ≈ 1/(t_pd + t_gate).
- Ring counter: n states (one hot, decoder-free); Johnson: 2n states (inverted feedback); binary: 2ⁿ.
- Decoder n→2ⁿ (one active output, enable required); generates all minterms → decoder+OR = any function (full adder: Sum OR(1,2,4,7), Carry OR(3,5,6,7)).
- Decoder sequence: enable → code → map → activate (A, C, D, B).
- Encoder 2ⁿ→n; priority encoder picks the highest-priority active input, valid flag.
- MUX: 2ⁿ inputs, n selects, 1 output; n:1 from (n−1) 2:1 MUXes; 16:1 from 4:1 = 5; universal function implementer.
- DEMUX: 1 input, n selects, 2ⁿ outputs = decoder with enable as data.