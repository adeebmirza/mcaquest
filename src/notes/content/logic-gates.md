Logic gates are the physical building blocks of every digital circuit, and their truth tables are pure memorization marks. This topic carries 11 PYQs in JMI (2022–2025), 5 in NIMCET and 4 in CUET PG — 20 questions in recent papers. The recurring patterns are: identify a gate from its behaviour or truth table, count NAND/NOR gates needed to build another gate, and recognize XOR/XNOR in word-problem disguise. This note covers all seven gates, the universality of NAND/NOR with the actual constructions, bubble-pushing, truth-table-to-expression conversion, and multi-level circuit evaluation — everything the 20 PYQs test.

## 1. The Seven Gates — One Truth Table to Rule Them All

| A | B | AND | OR | NAND | NOR | XOR | XNOR |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

NOT is the one-input gate: 0 → 1, 1 → 0 (JMI 2025 Q88 — the NOT gate performs negation; it is also called the *inverter*). Expressions: AND = A·B, OR = A+B, NAND = (AB)′, NOR = (A+B)′, XOR = A⊕B = A′B + AB′, XNOR = A⊙B = AB + A′B′.

A circuit with n inputs needs **2ⁿ truth-table rows** — a 4-input circuit needs **16** (JMI 2022 Q70). The count doubles per input because each new input can be 0 or 1 independently: 2 inputs → 4 rows, 3 → 8, 4 → 16, 5 → 32.

> **Remember:** NAND is AND followed by NOT; NOR is OR followed by NOT. The bubble on a gate symbol always means complement — on the output it negates the result, on an input it negates that input before the gate sees it.

**Controlling values** — the fastest way to reason about any gate: for AND, a 0 input *controls* (forces output 0); for OR, a 1 input controls (forces output 1). NAND and NOR inherit the same controlling inputs but flip the forced output. This one idea answers the whole "inhibit" question family below.

## 2. Identifying a Gate from Words or a Truth Table

Verbal signatures worth memorizing (all asked verbatim):

| Description | Gate |
|---|---|
| Output 1 only if **both** inputs are 1 | AND (JMI 2025 Q76, CUET 2026 Q71) |
| Output 1 if **any** input is 1 | OR (CUET 2026 Q71) |
| Output 0 only if both inputs are 1 | NAND (CUET 2026 Q71) |
| Output 1 only if both inputs are 0 | NOR (CUET 2026 Q71) |
| Output 1 only when inputs **differ** (one true, one false) | XOR (JMI 2025 Q3) |
| Output 1 only when inputs are **equal** | XNOR — the equality detector |

CUET 2026 Q71 was a straight matching of the first four rows: A-I, B-II, C-III, D-IV. Notice each definition uses "only if" precisely — AND's output is 1 *only* when both are 1, while OR's is 1 whenever *any* input is 1.

```mermaid
flowchart TD
  A["Unknown 2-input gate"] --> B{"Output at A=B=0 and A=B=1?"}
  B -->|"0 then 1"| C{"Output at the mixed rows?"}
  B -->|"1 then 0"| D{"Output at the mixed rows?"}
  B -->|"0 then 0"| E["XOR: 1 only when inputs differ"]
  B -->|"1 then 1"| F["XNOR: 1 only when inputs equal"]
  C -->|"both 0"| G["AND"]
  C -->|"both 1"| H["OR"]
  D -->|"both 1"| I["NAND"]
  D -->|"both 0"| J["NOR"]
```

**Inhibit behaviour (NIMCET 2022 Q100):** a LOW on one input *inhibits* the signal and forces the output HIGH → any 0 input gives 1 → **NAND**. Contrast: for AND a 0 input forces output LOW; for OR a 1 input forces output HIGH; for NOR a 1 input forces output LOW. "Which input value controls the output regardless of the other input?" is the same question family — answer with the controlling value table above.

**Staircase switches (NIMCET 2023 Q98):** two switches, either one can turn the bulb ON or OFF *irrespective of the other switch*. Flipping any input must flip the output — that is exactly XOR (the output is 1 when the switch states differ). This is NIMCET's favourite word problem; the two-way switch logic is **XOR**, not OR. Why not OR? With OR, once one switch is ON the other switch loses control — the bulb could not be turned OFF from the other floor.

**XOR truth table (NIMCET 2025 Q96):** for inputs 00, 01, 10, 11 the output column is **0, 1, 1, 0**. XNOR is the exact inverse: 1, 0, 0, 1. The decoy tables in that question were AND-like and XNOR columns — check the two mixed rows first.

**Circuit recognition (CUET 2025 Q75):** a circuit whose output simplifies to A′B′ + AB is 1 exactly when A = B → **XNOR gate**. Whenever a circuit question ends in "same output as which gate?", simplify to one of the seven signatures above.

> **Trick:** To identify a gate from an unfamiliar truth table, check the all-0s and all-1s rows: AND (0,1), OR (0,1), NAND (1,0), NOR (1,0), XOR (0,0), XNOR (1,1); one mixed row breaks the remaining ties.

## 3. Universal Gates: NAND and NOR

**NAND and NOR are universal** — any Boolean function can be built from either alone (CUET 2026 Q65, JMI 2022 Q67). AND, OR, XOR are *not* universal. Why NAND suffices: every Boolean function can be written with AND, OR and NOT (SOP form proves it), and NAND alone builds all three — so NAND builds everything. This is also why chip libraries and CMOS design favour NAND: one gate type, any function.

Basic constructions from NAND:
- **NOT:** tie both inputs together — NAND(A, A) = (A·A)′ = A′ (JMI 2022 Q68). **1 gate.**
- **AND:** NAND then invert: (AB)′ fed to a tied-input NAND → AB. **2 gates.**
- **OR:** invert both inputs, then NAND: NAND(A′, B′) = (A′B′)′ = A + B (De Morgan). **3 gates.**

```mermaid
flowchart LR
  N["NAND gate alone"] -->|"tie inputs: 1 gate"| T["NOT"]
  N -->|"NAND + NOT: 2 gates"| A["AND"]
  T -->|"invert both inputs, then NAND: 3 gates"| O["OR"]
  A --> U["Any Boolean function (SOP)"]
  O --> U
  T --> U
```

NOR mirrors everything: NOT = 1 NOR, OR = 2 NORs, AND = 3 NORs (invert inputs, then NOR gives (A′+B′)′ = AB).

| Target | From NANDs | From NORs |
|---|---|---|
| NOT | 1 | 1 |
| AND | 2 | 3 |
| OR | 3 | 2 |
| NAND | 1 | 4 |
| NOR | 4 | 1 |
| XOR | 4 | 5 |
| XNOR | 5 | 4 |

The table is symmetric under swapping NAND↔NOR and AND↔OR — that's De Morgan duality again, so you only memorize half of it.

### Worked example — NOR from NANDs (NIMCET 2023 Q93)
Minimum NAND gates to realize NOR(A, B):
1. G1 = NAND(A, A) = A′
2. G2 = NAND(B, B) = B′
3. G3 = NAND(A′, B′) = A + B
4. G4 = NAND(G3, G3) = (A+B)′ = NOR ✓

**4 NAND gates.** The pattern to internalize: building the *opposite-family* gate costs 4 (NOR from NAND, NAND from NOR); building XOR costs 4 NANDs but 5 NORs. A tempting wrong route is "NOR = NOT of OR = 3+1 = 4" — right count here, but for XOR the naive build (2 NOT + 2 AND + 1 OR, all in NANDs) costs far more than the optimized 4, so learn the optimized circuits, not just the sums.

> **Trap:** "Minimum NAND gates to implement expression E" is a *simplification* question first. NIMCET 2022 Q97's expression AB + AB′C + AB′C′ collapsed to A — a wire — answer 0 gates. Simplify, then count.

## 4. Bubbled Equivalents — De Morgan on Symbols

De Morgan gives every gate a second symbol:
- (AB)′ = A′ + B′ → **NAND = bubbled-input OR** (OR gate with inverted inputs).
- (A+B)′ = A′B′ → **NOR = bubbled-input AND**.
- AND = bubbled-input NOR; OR = bubbled-input NAND.

Rule: *change the gate shape and move the bubbles* (inputs ↔ output). This is why the OR-from-3-NANDs circuit works: two input inverters + NAND = bubbled OR = plain OR. In cascades, a bubble meeting a bubble cancels — read multi-level NAND circuits without writing every intermediate expression.

**Worked micro-example:** a two-level NAND–NAND network NAND(NAND(A,B), NAND(C,D)) = ((AB)′·(CD)′)′ = AB + CD. Pushing bubbles turns the second-level NAND into a bubbled-input OR, the first-level bubbles cancel against it, and you can *see* the AND–OR (SOP) structure directly. This is the standard fact "NAND–NAND realizes SOP; NOR–NOR realizes POS" — worth remembering as a one-liner.

## 5. XOR/XNOR from Basic Gates, and the Half Adder

**XOR = A′B + AB′** (JMI 2024 Q71): needs 2 NOTs + 2 ANDs + 1 OR from basic gates — so XOR is constructible from **AND, OR and NOT gates** together (JMI 2022 Q69), not from AND+NOT alone or OR+NOT alone. Why not AND+NOT? Those build only NAND-family functions and can never produce the "1 at mixed rows, 0 at 11" shape without an OR to sum the two product terms.

**XOR from 4 NANDs** (worth knowing cold):
1. G1 = NAND(A, B) = (AB)′
2. G2 = NAND(A, G1) = (A·(AB)′)′ = (AB′)′
3. G3 = NAND(B, G1) = (A′B)′
4. G4 = NAND(G2, G3) = AB′ + A′B = A ⊕ B ✓

```mermaid
flowchart LR
  A["A"] --> G1["G1 = NAND(A,B)"]
  B["B"] --> G1
  A --> G2["G2 = NAND(A,G1)"]
  G1 --> G2
  B --> G3["G3 = NAND(B,G1)"]
  G1 --> G3
  G2 --> G4["G4 = NAND(G2,G3)"]
  G3 --> G4
  G4 --> X["A XOR B"]
```

Step 2's algebra in detail: A·(AB)′ = A·(A′+B′) = AA′ + AB′ = AB′ — the shared G1 is what saves gates versus the naive build. Add a fifth NAND as an inverter → XNOR. From NORs the counts flip: XNOR takes 4, XOR takes 5.

**Half adder (CUET 2026 Q64):** adds two 1-bit numbers A, B. **Two inputs, two outputs:** Sum = A ⊕ B, Carry = A·B. One XOR + one AND gate. Check the arithmetic: 1+1 = 10₂ → Sum 0, Carry 1 ✓; 1+0 = 01₂ → Sum 1, Carry 0 ✓. (The full adder adds a carry-in: 3 inputs, Sum = A⊕B⊕Cᵢₙ, Carry = AB + BCᵢₙ + ACᵢₙ — the majority function.)

```mermaid
flowchart LR
  A["A"] --> X["XOR gate"]
  B["B"] --> X
  A --> N["AND gate"]
  B --> N
  X --> S["Sum = A XOR B"]
  N --> C["Carry = A·B"]
```

## 6. Truth Table → Boolean Expression

Method: mark the rows where F = 1, write each row's minterm (input 1 → variable, input 0 → complemented variable), OR them together, then simplify. This always works — it is the canonical SOP construction — and simplification afterwards is optional unless the question asks for a minimal form.

### Worked example 1 (NIMCET 2024 Q93)
F(x,y,z) is 1 at rows 010, 101, 111 only. Minterms: x′yz′ + xy′z + xyz. So **F = x′yz′ + xy′z + xyz** (which further reduces: xy′z + xyz = xz, giving x′yz′ + xz). The printed NIMCET key controversially marked "None of these", but the minterm reading is unambiguous and matches the third option exactly — trust the method: read the 1-rows, AND each row, OR the results. If a key ever disagrees with a mechanical truth-table reading, the reading wins.

### Worked example 2 (JMI 2022 Q71)
F(A,B,C) = Σ(0,1,6,7). Rows 000, 001 share A=0, B=0 → A′B′ (C eliminated). Rows 110, 111 share A=1, B=1 → AB. **F = A′B′ + AB = A ⊙ B** — an XNOR of A and B, independent of C. Pairs of adjacent minterms always merge by dropping the variable that changes: XY + XY′ = X. That single identity is the entire engine behind both this question and K-maps.

### Equivalent options (JMI 2022 Q66)
When a "simplify F" question lists several look-alike options, reduce the *options* too: AB′ + B′ + A′B = B′(A+1) + A′B = B′ + A′B = **A′ + B′** (absorption twice). JMI 2022 Q66 had three options — AB′+B′+A′B, AB′+A′+A′B, and A′+B′+A′B — that all collapse to A′ + B′; the keyed answer is that family, and the odd one out is A′B + AB′ (XOR). Honest flag: the printed term list of F in that paper is garbled in transcription (it includes ABC, which A′+B′ would make 0), so don't force the algebra on F — the reliably tested skill is recognizing algebraically equivalent options. Simplify your result, simplify each option, match.

> **Trick:** Duplicate terms in a sum are free to delete: X + X = X (idempotent law). Combine C and C′ twins first — that single move solved half of JMI's simplification PYQs.

## 7. Evaluating Multi-Level Circuits

For a cascade of gates, label every gate output and evaluate left to right — never try to write one giant expression first. For a single-row question this is pure arithmetic; for a "find the function" question, carry symbols through the same stages.

### Worked example
F = NAND( NAND(A,B), OR(B,C) ) with A=1, B=0, C=1:
1. G1 = NAND(1,0) = (1·0)′ = 1
2. G2 = OR(0,1) = 1
3. F = NAND(1,1) = **0**

If asked for the *function* rather than one row, substitute symbols: G1 = (AB)′, G2 = B+C, F = ((AB)′·(B+C))′ = AB + (B+C)′ = AB + B′C′ (De Morgan on the outer NAND, then on the OR). Check the same row: 1·0 + 0·0 = 0 ✓ — always cross-verify the symbolic result on one concrete row.

Component-definition questions like "purpose of a multiplexer?" (JMI 2025 Q77): a MUX **selects one input from many** — full treatment in the Registers, Counters & Multiplexers notes.

## Shortcut Tricks & Exam Hacks

1. **Memorize the output column** for 00, 01, 10, 11: AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001.
2. **0 forces output 1 → NAND; 1 forces output 0 → NOR; 0 forces 0 → AND; 1 forces 1 → OR.**
3. **Either switch toggles the bulb → XOR.** Any "flip one input, output flips" behaviour is XOR.
4. **NAND/NOR are the only universal gates.** Tied inputs → inverter.
5. **Gate counts:** same-family cheap (AND from NAND = 2), opposite-family = 4, XOR = 4 NANDs / 5 NORs, XNOR = 5 NANDs / 4 NORs.
6. **Simplify before counting gates** — 0-gate answers are real NIMCET answers.
7. **Bubble-pushing:** NAND = bubbled OR, NOR = bubbled AND; cancel meeting bubbles. NAND–NAND = SOP, NOR–NOR = POS.
8. **Adjacent minterm pairs merge** by deleting the changing variable; simplify the options as well as the question.
9. **n inputs → 2ⁿ rows** — instant for "how many truth-table entries" one-liners.
10. **Half adder = XOR + AND** (2 in, 2 out); full adder adds carry-in (3 in, 2 out).

## FAQ — PYQ Patterns

### Q: A LOW input inhibits the signal and the output goes HIGH — which gate?
NAND: any 0 input forces output 1 while blocking the other input's effect (NIMCET 2022 Q100).

### Q: Two staircase switches each control one bulb independently — which gate models this?
XOR — flipping either switch flips the bulb; output 1 when the states differ (NIMCET 2023 Q98). OR fails because one ON switch would lock the bulb ON.

### Q: What is the correct 2-input XOR truth table?
Outputs 0, 1, 1, 0 for inputs 00, 01, 10, 11 — 1 only when inputs differ (NIMCET 2025 Q96). XNOR is its complement, the equality detector.

### Q: How many NAND gates does a NOR gate need?
4: invert A, invert B, NAND the complements to get A+B, invert the result (NIMCET 2023 Q93). NAND from NORs also takes 4.

### Q: A circuit's output is A′B′ + AB — what single gate is it equivalent to?
XNOR: output 1 exactly when the inputs are equal (CUET 2025 Q75).

### Q: How many inputs and outputs does a half adder have?
Two inputs (A, B) and two outputs: Sum = A⊕B, Carry = A·B (CUET 2026 Q64).

### Q: Which gates are universal, and what does tying a NAND's inputs together give?
NAND and NOR are universal (CUET 2026 Q65, JMI 2022 Q67). Tied-input NAND = NOT gate (JMI 2022 Q68).

### Q: Match AND/OR/NAND/NOR to their verbal definitions.
AND: 1 only if both are 1; OR: 1 if any input is 1; NAND: 0 only if both are 1; NOR: 1 only if both are 0 (CUET 2026 Q71).

### Q: What is the Boolean expression of XOR, and which basic gates build it?
A⊕B = A′B + AB′ (JMI 2024 Q71), built from AND, OR and NOT gates together (JMI 2022 Q69). From NANDs alone it takes 4 gates.

### Q: How do I get an expression from a truth table, or simplify Σm lists?
OR the minterms of the 1-rows (NIMCET 2024 Q93: rows 010,101,111 → x′yz′+xy′z+xyz). Merge adjacent pairs: Σ(0,1,6,7) → A′B′+AB (JMI 2022 Q71). Simplify look-alike options too — they may be algebraically identical (JMI 2022 Q66).

### Q: How many truth-table rows does a 4-input circuit need?
2⁴ = 16 (JMI 2022 Q70). Related one-liners: "one true, the other false" → XOR (JMI 2025 Q3); "both true" → AND (JMI 2025 Q76); negation → NOT (JMI 2025 Q88).

### Q: What is the purpose of a multiplexer?
Select one input from multiple inputs and route it to a single output (JMI 2025 Q77) — a data selector, not storage or arithmetic.

## Quick Revision Sheet

- Output columns (00,01,10,11): AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110, XNOR 1001.
- n inputs → 2ⁿ rows. NOT = inverter (1 input).
- Universal: NAND, NOR only. NOT = 1 tied-input gate.
- From NAND: AND 2, OR 3, NOR 4, XOR 4, XNOR 5. From NOR: OR 2, AND 3, NAND 4, XNOR 4, XOR 5.
- NAND = bubbled OR; NOR = bubbled AND (De Morgan symbols). NAND–NAND = SOP; NOR–NOR = POS.
- XOR = A′B+AB′ = differ-detector = staircase switches = odd-parity; XNOR = AB+A′B′ = equality.
- Half adder: 2 in, 2 out (Sum XOR, Carry AND); full adder: 3 in, carry = AB+BCᵢₙ+ACᵢₙ.
- Truth table → SOP: OR the 1-row minterms; adjacent pairs drop the changing variable (XY+XY′=X).
- Cascades: label gate outputs, evaluate stage by stage; verify symbolic results on one row.
- MUX = selects one of many inputs (JMI definition one-liner).