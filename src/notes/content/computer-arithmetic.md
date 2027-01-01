Computer arithmetic is the hardware side of number crunching — adders, Booth multiplication, binary division — bundled in the syllabus with error-detection and correction codes (parity, Hamming, CRC, checksum). The digest shows 2 CUET questions (2024–2025); the topic is legacy for CUET PG but explicitly in NIMCET's 2026 scope, so treat it as live. Questions are formula-driven: know the recoding table, the 2ʳ ≥ m+r+1 rule and the d_min formulas and you can score full marks quickly. This note walks every algorithm step by step with full register traces, so you can reproduce them on paper under exam pressure — not just recognize the names.

## 1. Adders: Half and Full

The **half adder** adds two 1-bit numbers and outputs Sum and Carry, but has **no carry input** — that is exactly how CUET 2024 Q72 phrases it. Answer: **half adder**.

- Half adder: Sum = A ⊕ B, Carry = A·B. (1+1 = 10: sum 0, carry 1 — the XOR and AND capture exactly this.)
- **Full adder**: adds A, B *and* a carry-in C: Sum = A ⊕ B ⊕ C, Carry-out = A·B + C·(A ⊕ B). Built from two half adders plus an OR gate: the first half adder computes A⊕B, the second adds C to it, and either stage's carry can produce the final carry.

| A | B | Cᵢₙ | Sum | Cₒᵤₜ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

```mermaid
flowchart LR
  A["Inputs A, B"] --> H1["Half adder 1"]
  H1 -->|"S1 = A XOR B"| H2["Half adder 2"]
  Cin["Carry-in C"] --> H2
  H2 --> S["Sum = A XOR B XOR C"]
  H1 -->|"C1 = A AND B"| OR["OR gate"]
  H2 -->|"C2 = C AND S1"| OR
  OR --> Cout[Carry-out]
```

An n-bit **ripple-carry adder** chains n full adders, each carry feeding the next; its delay grows linearly with n because bit 31 cannot finish until the carry has rippled through 31 stages. **Carry-lookahead adders** fix this by computing carries in advance: define generate Gᵢ = Aᵢ·Bᵢ (this stage creates a carry regardless of input) and propagate Pᵢ = Aᵢ ⊕ Bᵢ (this stage passes an incoming carry along). Then Cᵢ₊₁ = Gᵢ + Pᵢ·Cᵢ, and expanding this recurrence gives every carry directly from the inputs in two gate levels — faster hardware, more gates. A half subtractor similarly gives Difference = A ⊕ B and Borrow = A′·B.

> **Remember:** Half = 2 inputs, 2 outputs. Full = 3 inputs (carry-in included), 2 outputs. "Cannot handle carry input" → half adder, every time.

## 2. Subtraction, Carry vs Overflow

Hardware subtracts by adding the 2's complement (full toolkit in the Complements note): A − B = A + (B′ + 1), with the carry-in of the adder set to 1 to supply the "+1" for free — one adder, one inverter row, zero extra hardware.

- **Carry-out** = unsigned overflow: the result exceeded 2ⁿ − 1.
- **Signed overflow** = carry into the sign bit ⊕ carry out of the sign bit = 1 (equivalently, same-sign operands gave an opposite-sign result).

The two flags are independent: `11111111 + 11111111` (−1 + −1 = −2) has carry-out 1 but no signed overflow; `0101 + 0100` (5 + 4 in 4 bits) has no carry-out but overflows to −7. The CPU sets both flags on every addition; which one *matters* depends on whether your program treats the operands as signed or unsigned.

## 3. Booth's Algorithm (Signed Multiplication)

Booth's algorithm multiplies 2's-complement numbers in exactly **n steps** (n = operand width), handling negatives with no special casing. Registers: A (accumulator, starts 0), Q (multiplier), M (multiplicand), plus a 1-bit Q₋₁ (starts 0). Each step examines the pair **Q₀Q₋₁** (Q's least significant bit and the extra bit):

| Q₀Q₋₁ | Action |
|---|---|
| 0 0 | Arithmetic right shift only |
| 0 1 | A ← A + M, then shift |
| 1 0 | A ← A − M, then shift |
| 1 1 | Arithmetic right shift only |

The shift is an **arithmetic right shift** of the combined A:Q:Q₋₁ — A's sign bit is replicated, Q's LSB moves into Q₋₁. After n steps the product sits in A:Q (2n bits).

**Why it works — the recoding view:** the pair Q₀Q₋₁ detects the *edges of runs of 1s*. A 01 pair is the right end of a run (start adding), a 10 pair is the left end (subtract to close it). Algebraically, a run of 1s from bit i to bit j equals 2ʲ⁺¹ − 2ⁱ — one add and one subtract instead of j−i+1 additions. A multiplier like 01111110 (126) needs only two operations instead of six. This is also why Booth handles negatives for free: a negative multiplier is mostly 1s, i.e., one long run.

```mermaid
flowchart TD
  A["Init: A=0, Q=multiplier, M=multiplicand, Qm1=0"] --> B{"Inspect Q0 and Qm1"}
  B -->|"01"| C["A = A + M"]
  B -->|"10"| D["A = A - M"]
  B -->|"00 or 11"| E[No arithmetic]
  C --> F["Arithmetic right shift A:Q:Qm1"]
  D --> F
  E --> F
  F --> G["count = count - 1"]
  G --> H{"count = 0?"}
  H -->|no| B
  H -->|yes| I["Product in A:Q, 2n bits"]
```

### Worked Example 1 — 3 × (−4) in 4 bits

M = 0011 (3), Q = 1100 (−4), A = 0000, Q₋₁ = 0.

| Step | Q₀Q₋₁ | Operation | A | Q | Q₋₁ |
|---|---|---|---|---|---|
| start | — | — | 0000 | 1100 | 0 |
| 1 | 00 | shift only | 0000 | 0110 | 0 |
| 2 | 00 | shift only | 0000 | 0011 | 0 |
| 3 | 10 | A−M = 1101, shift | 1110 | 1001 | 1 |
| 4 | 11 | shift only | 1111 | 0100 | 1 |

Product = A:Q = `11110100` = 244 − 256 = **−12**. ✓ (Recoding check: Q = 1100 recodes to −1×2² = −4, so one subtraction suffices.)

### Worked Example 2 — (−3) × 4 in 4 bits (negative multiplicand)

M = 1101 (−3), Q = 0100 (4), A = 0000, Q₋₁ = 0.

| Step | Q₀Q₋₁ | Operation | A | Q | Q₋₁ |
|---|---|---|---|---|---|
| start | — | — | 0000 | 0100 | 0 |
| 1 | 00 | shift only | 0000 | 0010 | 0 |
| 2 | 00 | shift only | 0000 | 0001 | 0 |
| 3 | 10 | A−M = 0000+0011 = 0011, shift | 0001 | 1000 | 1 |
| 4 | 01 | A+M = 0001+1101 = 1110, shift | 1111 | 0100 | 0 |

Product = `11110100` = **−12** again. ✓ Note A − M with negative M becomes an *addition* of |M| (subtracting 1101 = adding its complement 0011), and the arithmetic shift copies A's sign bit — in step 4, shifting `1110 1000 1` gives A = `1111`, not `0111`.

> **Trick:** 01 → add, 10 → subtract, 00/11 → just shift. Always n steps, always *arithmetic* shift (sign bit copies itself). Forgetting the sign-replicating shift is the classic Booth mistake — it turns every negative product into garbage.

## 4. Binary Division: Restoring & Non-Restoring

Both algorithms use registers A (remainder, starts 0), Q (dividend), M (divisor), and run n steps of *shift-left then subtract*. They are binary long division mechanized: each step asks "does the divisor fit into the current partial remainder?" — yes → quotient bit 1, no → quotient bit 0.

**Restoring division, each step:** shift A:Q left one bit; A ← A − M; if A < 0, **restore** A ← A + M and set Q₀ = 0, else set Q₀ = 1. After n steps: quotient in Q, remainder in A.

**Example 3 — 7 ÷ 2 (4 bits), full trace:** M = 0010, A = 0000, Q = 0111.

| Step | After shift (A, Q) | A − M | Negative? | Action | Q |
|---|---|---|---|---|---|
| 1 | 0000, 111_ | 1110 | yes | restore A=0000, Q₀=0 | 1110 |
| 2 | 0001, 110_ | 1111 | yes | restore A=0001, Q₀=0 | 1100 |
| 3 | 0011, 100_ | 0001 | no | keep, Q₀=1 | 1001 |
| 4 | 0011, 001_ | 0001 | no | keep, Q₀=1 | 0011 |

Final Q = **0011 = 3**, A = **0001 = 1**. ✓ (7 = 2×3 + 1.)

```mermaid
flowchart TD
  A["Init: A=0, Q=dividend, M=divisor"] --> B["Shift A:Q left one bit"]
  B --> C["A = A - M"]
  C --> D{"A negative?"}
  D -->|yes| E["Restore: A = A + M, set Q0 = 0"]
  D -->|no| F["Keep A, set Q0 = 1"]
  E --> G{"n steps done?"}
  F --> G
  G -->|no| B
  G -->|yes| H["Quotient in Q, remainder in A"]
```

**Non-restoring division:** skip the restore — if A < 0, next step shifts and *adds* M instead of subtracting; if A ≥ 0, shift and subtract. Why equivalent: restoring computes (A + M), then shifts (×2), then subtracts M: net 2A + M. Non-restoring shifts the negative A first (×2) then adds M: also 2A + M. Same value, one operation saved per failed step. One final correction: if A ends negative, add M once.

**Example 4 — 7 ÷ 2 non-restoring, full trace:** M = 0010, A = 0000, Q = 0111.

| Step | Shift A:Q left | A ± M | Sign | Q₀ | A after |
|---|---|---|---|---|---|
| 1 | A=0000, Q=111_ | A−M = 1110 | − | 0 | 1110 |
| 2 | A=1101, Q=110_ | A+M = 1111 | − | 0 | 1111 |
| 3 | A=1111, Q=100_ | A+M = 0001 | + | 1 | 0001 |
| 4 | A=0011, Q=001_ | A−M = 0001 | + | 1 | 0001 |

A ends non-negative → no correction. Q = **0011 = 3**, A = **0001 = 1** — identical to restoring, with no restore additions. ✓

> **Remember:** Restoring = subtract, undo if negative. Non-restoring = never undo; alternate add/subtract based on the sign, fix up at the end. Quotient bit rule is the same in both: negative → 0, non-negative → 1.

## 5. Parity: The Cheapest Error Detector

Append one **parity bit** so the total number of 1s is even (**even parity**) or odd (**odd parity**).

**Example 5:** data `1011001` has four 1s (already even) → even-parity bit = **0**, transmitted `10110010`; odd-parity bit would be 1.

The receiver recounts: a mismatch means an **odd number of bit flips** occurred. Parity **detects any single-bit error but cannot correct it** (it doesn't know *which* bit flipped) and misses all 2-bit errors — two flips restore the parity. Hamming distance of a parity code = 2 → detect 1, correct 0. Cost: one bit per word, one XOR tree — that cheapness is why parity guarded RAM for decades.

## 6. Hamming Code: Single-Error Correction

Parity bits sit at positions **1, 2, 4, 8, …** (powers of 2); data bits fill positions 3, 5, 6, 7, 9, … Position p's parity bit checks all positions whose binary expansion contains p's bit:

| Parity | Check set (up to position 7) |
|---|---|
| p₁ (position 1) | 1, 3, 5, 7 |
| p₂ (position 2) | 2, 3, 6, 7 |
| p₄ (position 4) | 4, 5, 6, 7 |

Every position belongs to a *unique combination* of check sets — position 5 = 101₂ is checked by p₁ and p₄ only. That uniqueness is what makes the failed-check pattern point at the culprit.

**How many parity bits r for m data bits?** The smallest r with **2ʳ ≥ m + r + 1**. Reason: r check bits produce 2ʳ syndromes, which must name "no error" plus each of the m + r possible single-error positions. For m = 4: r = 3 (8 ≥ 8). For m = 8: r = 4 (16 ≥ 13). For m = 16: r = 5 (32 ≥ 22).

### Worked Example 6 — encode data 1011 (even parity)

Layout (positions 1–7): p₁ p₂ d₁ p₄ d₂ d₃ d₄ = p₁ p₂ 1 p₄ 0 1 1.
- p₁ checks {1,3,5,7}: data there = 1,0,1 → two 1s, even → **p₁ = 0**.
- p₂ checks {2,3,6,7}: 1,1,1 → three 1s, odd → **p₂ = 1**.
- p₄ checks {4,5,6,7}: 0,1,1 → two 1s, even → **p₄ = 0**.
- Codeword: **0110011**.

### Worked Example 7 — decode with an error

Suppose bit 5 flips: received `0110111`. Recompute the three checks (1 = failed):
- c₁ over {1,3,5,7} = 0,1,1,1 → odd → **1**
- c₂ over {2,3,6,7} = 1,1,1,1 → even → **0**
- c₄ over {4,5,6,7} = 0,1,1,1 → odd → **1**

Syndrome c₄c₂c₁ = 101₂ = **5** → bit 5 is wrong; flip it back → `0110011`. ✓ Syndrome 000 means no (single) error.

```mermaid
flowchart TD
  A["m data bits"] --> B["Find smallest r with 2^r at least m+r+1"]
  B --> C["Parity at 1, 2, 4, 8; data at 3, 5, 6, 7"]
  C --> D["Set each parity for even coverage"]
  D --> E[Transmit codeword]
  E --> F["Receiver recomputes checks c1, c2, c4"]
  F --> G{"Syndrome = 0?"}
  G -->|yes| H["Accept: no single error"]
  G -->|no| I["Syndrome = error position; flip that bit"]
```

> **Trick:** The syndrome *is* the error position in binary — that is the whole magic of placing parity at powers of 2. Standard Hamming corrects 1 bit (d_min = 3); adding an overall parity bit (SECDED — single error correction, double error detection) also detects 2-bit errors, which is what server ECC memory actually uses.

## 7. CRC (Cyclic Redundancy Check)

Treat bit strings as polynomials over GF(2): addition = XOR (**modulo-2 arithmetic**, no carries/borrows). `1011` = x³ + x + 1. Sender and receiver agree on a generator G of degree k.

**Sender:** append k zeros to the data, divide by G using XOR long division, and replace the zeros with the k-bit remainder. The transmitted frame is exactly divisible by G. **Receiver:** divide the frame by G — remainder 0 → accept, nonzero → error.

### Worked Example 8 — data 1101, generator 1011 (k = 3)

Append 3 zeros → `1101000`. XOR-divide by 1011:
- 1101 ⊕ 1011 = 0110 → bring down 0 → 1100
- 1100 ⊕ 1011 = 0111 → bring down 0 → 1110
- 1110 ⊕ 1011 = 0101 → bring down 0 → 1010
- 1010 ⊕ 1011 = 0001 → remainder **001**

Transmitted frame: **1101001**. Check: dividing 1101001 by 1011 — the last bring-down is 1, giving 1011 ⊕ 1011 = 0000, remainder 000. ✓

**Why CRC is strong:** an error pattern E corrupts frame T into T ⊕ E; the receiver misses it only if G divides E. No single-bit error xⁱ is divisible by a G with ≥ 2 terms; any burst of length ≤ k (a polynomial of degree < k) cannot be divisible by a degree-k G; and if G has the factor (x+1), every odd-weight error is caught. CRC detects all single-bit errors, all odd numbers of errors (with the x+1 factor), and all bursts up to length k. It *detects*, it does not correct — used in Ethernet, storage, ZIP.

## 8. Checksum, Hamming Distance & Code Families

**Checksum:** split data into fixed-width words, add them with **1's-complement (end-around carry) addition**, and transmit the **complement** of the sum. The receiver adds all words *plus* the checksum: an all-1s result means no detected error. Used in IP/TCP headers — weaker than CRC (reordered words go unnoticed) but cheap in software.

**Hamming distance** between two codewords = number of positions that differ = popcount(x ⊕ y). The **minimum distance d_min** of a code decides its power:

- Detect up to **d_min − 1** errors (fewer flips can never land on another valid codeword).
- Correct up to **⌊(d_min − 1)/2⌋** errors (nearest-codeword decoding stays unambiguous).
- To guarantee correction of up to p errors: **d_min ≥ 2p + 1** (CUET 2025 Q67 — answer **2p+1**). Picture a "sphere" of radius p around each codeword — all words within p flips of it. For every corrupted word to decode back to its *own* codeword, the spheres must not overlap, so centres must be more than 2p apart, i.e. at least 2p+1.
- To detect d errors: d_min ≥ d + 1. To correct p *and* detect q > p: d_min ≥ p + q + 1.

Examples: single parity bit → d_min = 2 (detect 1, correct 0); classic Hamming code → d_min = 3 (correct 1 or detect 2); repetition-3 code {000, 111} → d_min = 3; a d_min = 5 code corrects 2 errors or detects 4.

**Block vs convolutional:** block codes encode each k-bit block independently into an n-bit codeword (Hamming, CRC, parity); convolutional codes stream data through a shift-register encoder with memory, output depending on current *and* previous bits (decoded by Viterbi). The d_min formulas above are for block codes — exactly the wording of CUET 2025 Q67.

## Shortcut Tricks & Exam Hacks

1. **"No carry input"** → half adder. Sum = A⊕B, Carry = AB; full adder adds Cᵢₙ.
2. **Booth pairs:** 01 add, 10 subtract, 00/11 shift; exactly n steps; arithmetic right shift preserves A's sign.
3. **Booth sanity check:** decode operands to decimal, multiply, compare with A:Q decoded as 2n-bit 2's complement.
4. **Restoring division:** subtract, restore if negative (Q₀=0); non-restoring alternates add/subtract with one final fix-up. Quotient bit: negative → 0, else 1.
5. **Hamming sizing:** smallest r with 2ʳ ≥ m+r+1. m=4→r=3, m=8→r=4, m=16→r=5.
6. **Parity positions 1,2,4,8**; syndrome read as binary = error position; 0 = clean.
7. **CRC:** append degree(G) zeros, XOR-divide, send remainder in their place; receiver's remainder must be 0.
8. **Distance formulas:** detect d−1, correct ⌊(d−1)/2⌋; correct p needs 2p+1; detect d needs d+1.
9. **Parity detects, Hamming corrects, CRC detects bursts, checksum is 1's-comp sum complemented.**
10. Carry-out (unsigned) and signed overflow (sign-bit carry XOR) are different flags — check which the question means.
11. **Carry-lookahead:** G = A·B, P = A⊕B, Cᵢ₊₁ = G + P·Cᵢ — kills the ripple delay.

## FAQ — PYQ Patterns

### Q: Which circuit adds two 1-bit numbers but cannot accept a carry input?
The half adder: Sum = A⊕B, Carry = A·B, only two inputs. The full adder additionally takes a carry-in (Sum = A⊕B⊕C). CUET 2024 Q72.

### Q: What minimum Hamming distance guarantees correction of up to p errors?
d_min ≥ 2p+1. Each codeword needs a non-overlapping correction sphere of radius p, so codewords must be at least 2p+1 apart; in general a code corrects ⌊(d_min−1)/2⌋ errors and detects d_min−1. CUET 2025 Q67.

### Q: How do I encode 4 data bits into a Hamming code?
r = 3 since 2³ ≥ 4+3+1. Place parity at positions 1, 2, 4 and data at 3, 5, 6, 7; set each parity for even coverage of its check set. Data 1011 → 0110011; on receipt, the failed-check bits form a binary syndrome equal to the corrupted position.

### Q: How does Booth's algorithm handle a negative multiplier or multiplicand?
Automatically — the Q₀Q₋₁ recoding (01 add, 10 subtract, 00/11 shift) with arithmetic right shifts produces the correct 2's-complement product in n steps. 3 × (−4): 0011 × 1100 → 11110100 = −12, with only one subtraction because 1100 recodes to −2². (−3) × 4 gives the same product with the add/subtract roles swapped.

### Q: How is a CRC remainder computed?
Append k zeros (k = generator degree) to the data and divide using XOR instead of subtraction; the k-bit remainder replaces the zeros. Data 1101 with G = 1011 → remainder 001 → frame 1101001, which divides cleanly at the receiver.

### Q: What is the difference between restoring and non-restoring division?
Restoring undoes a negative partial remainder immediately (A ← A + M, quotient bit 0); non-restoring keeps it and adds M after the next shift instead, with one final correction if A ends negative. Both give the same quotient and remainder — 7 ÷ 2 → Q = 0011, R = 0001 either way.

## Quick Revision Sheet

- Half adder: S = A⊕B, C = AB (no carry-in). Full: S = A⊕B⊕C, C = AB + C(A⊕B).
- n-bit ripple adder: n full adders; carry-lookahead: Cᵢ₊₁ = Gᵢ + PᵢCᵢ, G = AB, P = A⊕B.
- Signed overflow = carry-in ⊕ carry-out at sign bit; carry-out alone = unsigned overflow.
- Booth: 01→+M, 10→−M, 00/11→shift; n steps; arithmetic right shift of A:Q:Q₋₁.
- Restoring: shift-left, A−M, restore if negative. Non-restoring: add/subtract by sign, final fix-up.
- Parity: 1 extra bit; detects single (odd-count) errors, no correction; d_min = 2.
- Hamming: 2ʳ ≥ m+r+1; parity at 1,2,4,8; syndrome = error position; d_min = 3; SECDED adds overall parity.
- CRC: modulo-2 (XOR) division; append remainder; receiver remainder 0 = OK; bursts ≤ k detected.
- Checksum: end-around-carry sum, complemented; receiver total = all 1s.
- Detect d_min−1; correct ⌊(d_min−1)/2⌋; correct p ⇒ d_min ≥ 2p+1; detect d ⇒ d_min ≥ d+1.
- Block codes: independent blocks; convolutional: shift-register memory, Viterbi decoding.