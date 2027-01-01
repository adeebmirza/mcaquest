Boolean algebra is the algebra of two values — 0 and 1 — under AND (·), OR (+) and NOT (′). It is the highest-frequency digital-logic topic in NIMCET (17 PYQs in 2022–2026), with 3 in CUET PG and 4 in JMI: 24 questions in recent papers. Nearly every one is a simplification, identity check, or minterm count — master the law table and most take under a minute. This note covers the laws with their reasoning, De Morgan and duality, canonical forms, a repeatable simplification procedure, XOR identities, JMI's multi-variable style, and the set-algebra disguise.

## 1. Operations, Precedence and the Core Idea

A Boolean variable takes only 0 or 1. The three basic operations are tiny truth tables:

| A | B | A·B (AND) | A+B (OR) | A′ (NOT) |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

AND needs **both** inputs 1; OR needs **at least one** 1; NOT flips. Precedence: **NOT, then AND, then OR** — so A + B·C′ means A + (B·(C′)), never (A+B)·C′.

Two expressions are **equivalent** iff their truth tables match on all 2ⁿ rows — the universal fallback when algebra stalls: evaluate only the rows where the *options* differ; one disagreeing row kills an option.

**Worked micro-example:** is A + A′B equal to A + B? Test A=0: left = B, right = B ✓. Test A=1: left = 1, right = 1 ✓. Two rows, done — no algebra needed.

> **Trap:** x·x′ = **0**, not 1 (JMI 2024 Q69 asked exactly this). A variable and its complement can never both be 1, but one of them is always 1: x + x′ = 1.

## 2. The Complete Law Table

| Law | OR form | AND form |
|---|---|---|
| Identity | A + 0 = A | A·1 = A |
| Null (domination) | A + 1 = 1 | A·0 = 0 |
| Idempotent | A + A = A | A·A = A |
| Complement | A + A′ = 1 | A·A′ = 0 |
| Involution | (A′)′ = A | — |
| Commutative | A + B = B + A | AB = BA |
| Associative | A + (B+C) = (A+B)+C | A(BC) = (AB)C |
| Distributive | A + BC = (A+B)(A+C) | A(B+C) = AB + AC |
| Absorption | A + AB = A | A(A+B) = A |
| Absorption-2 | A + A′B = A + B | A(A′+B) = AB |
| Consensus | AB + A′C + BC = AB + A′C | (A+B)(A′+C)(B+C) = (A+B)(A′+C) |

Every law has a **dual mirror** (swap + ↔ · and 0 ↔ 1) — learn one column, get the other free. There is no cancellation: A + B = A + C does **not** imply B = C (take A=1), and no coefficients — A + A = A, not 2A.

Exam-critical rows, with the *why*:

- **A + AB = A:** if A=1 the sum is 1 regardless of B; if A=0 both terms are 0. B is irrelevant, so the AB term adds nothing.
- **A + A′B = A + B:** if A=1 both sides are 1; if A=0 the left reduces to B. The complemented literal "unlocks" the second term only when A fails.
- **Consensus:** BC is redundant beside AB and A′C. Why? If B=C=1, then whichever value A takes, either AB (A=1) or A′C (A=0) is already 1 — BC never contributes a new 1. Radar: spot a variable uncomplemented in one term and complemented in another; the product of the leftovers is deletable.

**Distributive law in action (NIMCET 2024 Q110):** (P+Q)(P+R) = PP + PR + PQ + QR = P + PR + PQ + QR = P(1 + R + Q) + QR = **P + QR**. NIMCET asked "P + QR is the reduced form of ___" — answer (P+Q)(P+R). JMI asked the same law with different letters (JMI 2024 Q70): A + BC is the reduced form of **(A+B)(A+C)**. The second distributive law — OR over AND — has no arithmetic analogue.

```mermaid
flowchart TD
  A["Expression F"] --> B["Dual: swap + and ·, swap 0 and 1"]
  A --> C["Complement: take the dual, then flip every literal"]
  B --> D["Variables and primes stay untouched"]
  C --> E["Same result as De Morgan on all of F"]
```

## 3. De Morgan, Duality and Complement

**De Morgan's laws — break the bar, change the operator:**
- (A + B)′ = A′·B′
- (A·B)′ = A′ + B′

They extend to any number of variables: (A+B+C)′ = A′B′C′ and (ABC)′ = A′+B′+C′. For nested bars work **outside-in**: break the outermost bar, change the operator directly under it, leave inner bars for the next pass.

**Worked example (NIMCET 2025 Q108):** X = ((A+B)·C)′. The outer bar sits over an AND, so it becomes an OR of the complemented parts: (A+B)′ + C′. Now break the remaining bar over the OR: **A′·B′ + C′**. The decoys either forget to flip C or break the inner bar first.

**Duality vs complement — not the same thing:**
- **Dual:** swap + ↔ · and 0 ↔ 1, leave variables (and their primes) untouched. Dual of A + A′B is A·(A′+B).
- **Complement:** dual **plus complement every literal**. Complement of A + A′B is A′·(A+B′).

Exam questions ask for one or the other, and the options always include the wrong one. By the **duality principle**, the dual of any true identity is also true — that's why the law table comes in mirrored pairs.

> **Trap:** "Complement of (A+B)′" (CUET 2026 Q66) is a *double* complement: ((A+B)′)′ = **A + B** by involution. Count the bars before applying De Morgan — two bars over the same expression cancel.

**Identity check (CUET 2024 Q68):** A + AB = A (absorption), (A+B)′ = A′B′ and (AB)′ = A′+B′ (both De Morgan laws), (A′)′ = A (involution) — **all four statements are true**.

## 4. Minterms, Maxterms, SOP and POS

For n variables the truth table has **2ⁿ rows** — hence 2ⁿ minterms and 2ⁿ maxterms (NIMCET 2023 Q97: the number of minterms in an n-variable truth table is 2ⁿ, not n² or 2ⁿ⁻¹).

- A **minterm** mᵢ is an AND of all n literals that equals 1 on exactly row i (variable uncomplemented where the row has 1). Row ABC = 101 → m₅ = AB′C.
- A **maxterm** Mᵢ is an OR of all n literals that equals 0 on exactly row i (variable complemented where the row has 1). Row 101 → M₅ = A′+B+C′.
- **Canonical SOP** = OR of minterms where F = 1, written Σm(…). **Canonical POS** = AND of maxterms where F = 0, written ΠM(…). The index lists are complementary: Σm(1,4,6) = ΠM(0,2,3,5,7) on 3 variables.

**Worked example — full round trip.** Let F(A,B,C) = 1 exactly on rows 011, 100, 111. SOP: m₃ + m₄ + m₇ = A′BC + AB′C′ + ABC. POS: the 0-rows are 0,1,2,5,6, so F = (A+B+C)(A+B+C′)(A+B′+C)(A′+B+C′)(A′+B′+C). The shorter index list is the cheaper form (here SOP: three terms vs five).

**Any truth table can be represented as an SOP, a POS, or a Karnaugh map — all of these** (NIMCET 2024 Q109). They are three views of one object: the K-map is literally the truth table rearranged for visual adjacency.

```mermaid
flowchart LR
  T["Truth table: 2ⁿ rows"] --> S["SOP: OR the minterms of the 1-rows"]
  T --> P["POS: AND the maxterms of the 0-rows"]
  T --> K["K-map: plot 1s, 0s and don't-cares"]
  S --> M["One function, three equivalent views"]
  P --> M
  K --> M
```

> **Remember:** Minterm numbering treats the first variable as the most significant bit: PQRS = 0101 is minterm 5. Also mᵢ′ = Mᵢ — the minterm and maxterm of the same index are complements (De Morgan on the literals).

## 5. Simplification — The Exam Workhorses

Strategy, in order: **factor common literals → kill X + X′ pairs → absorb → consensus → spot-check one input row**. Most NIMCET expressions die at step 1 or 2.

```mermaid
flowchart TD
  A["Expression to simplify"] --> B{"Common literal in several terms?"}
  B -->|yes| C["Factor it out; use X + X′ = 1"]
  B -->|no| D{"A + AB or A + A′B pattern?"}
  C --> D
  D -->|yes| E["Absorb: A + AB = A, A + A′B = A + B"]
  D -->|no| F{"XY + X′Z + YZ pattern?"}
  E --> F
  F -->|yes| G["Delete the consensus term YZ"]
  F -->|no| H["Spot-check one row against the options"]
  G --> H
```

### Worked example 1 (NIMCET 2022 Q91)
AB + AB′ + A′C + AC = A(B+B′) + C(A′+A) = A + C. No B survives — the expression is **unaffected by B**: the variable that vanishes is the answer.

### Worked example 2 (NIMCET 2022 Q94)
(X+Y)(X+Y′)(X′+Y): first (X+Y)(X+Y′) = X + YY′ = X (dual distributive); then X(X′+Y) = XX′ + XY = **XY**.

### Worked example 3 (NIMCET 2022 Q99)
(A+C)(AD+AD′) + AC + C: AD+AD′ = A(D+D′) = A, so (A+C)A + AC + C = A + AC + C = A + C (absorption twice) = **A + C**.

### Worked example 4 — gate counting (NIMCET 2022 Q97)
AB + AB′C + AB′C′ = AB + AB′(C+C′) = AB + AB′ = A(B+B′) = A — a plain wire, so **0 NAND gates**. Simplify *before* counting hardware.

### Worked example 5 (CUET 2025 Q73)
a′b′ + ab + a′b: a′b′ + a′b = a′(b′+b) = a′; then a′ + ab = (a′+a)(a′+b) = **a′ + b** (absorption-2).

### Worked example 6 — POS combining (NIMCET 2026 Q110)
(x+y′+z′)(x+y′+z)(x+y+z′): since (A+z′)(A+z) = A + zz′ = A, the first two factors collapse to x+y′. Then (x+y′)(x+y+z′) = x + y′(y+z′) = x + y′y + y′z′ = **x + y′z′**.

### Worked example 7 — expand, kill zeros (NIMCET 2025 Q103)
Y = (A + BC′)(A′B + C): multiply out all four products: A·A′B = 0, A·C = AC, BC′·A′B = A′BC′, BC′·C = 0 → Y = **AC + A′BC′**. Expansion is safe here — the X·X′ = 0 kills do the cleaning.

### Worked example 8 — majority function (NIMCET 2023 Q102)
xyz + xyz′ + x′yz + xy′z: xyz + xyz′ = xy; then xy + x′yz = xy + yz and xy + xy′z = xy + xz (absorption-2). Total: **xy + yz + xz** — the 3-input majority (output 1 when at least two inputs are 1), also the full-adder carry. (The printed question shows the last term as "zy′z", a transcription slip for xy′z — the keyed answer xy+yz+xz confirms the intended term.)

### Worked example 9 — factoring chain (NIMCET 2023 Q104)
PQ + P′QR + P′QR′S = Q(P + P′R + P′R′S) = Q(P + R + R′S) = Q(P + R + S) = **PQ + QR + QS** (absorption-2 applied twice, peeling one complemented literal per pass). Some transcriptions print the third term as P′Q′R′S; the official answer PQ+QR+QS matches P′QR′S, so read it that way.

## 6. XOR and XNOR Identities

XOR: A ⊕ B = A′B + AB′ (1 when inputs **differ**). XNOR: A ⊙ B = AB + A′B′ (1 when inputs are **equal**); A ⊙ B = (A ⊕ B)′. XOR chains can be regrouped freely (associative, commutative).

| Identity | Result |
|---|---|
| A ⊕ A | 0 |
| A ⊕ A′ | 1 |
| A ⊕ 0 | A |
| A ⊕ 1 | A′ |
| A ⊙ A | 1 |
| A ⊙ 0 | A′ |
| A ⊙ 1 | A |
| A′ ⊕ B′ | A ⊕ B (complement both → unchanged) |
| A′ ⊕ B | A ⊙ B (complement one → inverted) |

Why the last two rows work: complementing one input flips every XOR output ("differ" ↔ "equal"); doing it twice restores the original. A chain of XORs is an **odd-ones detector**: A ⊕ B ⊕ C = 1 iff an odd number of inputs are 1 — the parity function used in error detection.

**Worked example (NIMCET 2023 Q109 — find the FALSE statement):** test (P ⊕ P′) ⊕ Q = (P ⊙ P′) ⊙ Q′. Left: P⊕P′ = 1, so 1⊕Q = Q′. Right: P⊙P′ = 0, so 0⊙Q′ = (Q′)′ = Q. Q′ ≠ Q → **false**, and this is the keyed answer. The remaining options are the standard complement identities from the table (one option is garbled in transcription — P̅⊕Q̅ = P⊙Q would also be false as printed; the intended true form is P̅⊕Q̅ = P⊕Q, and the key marks the (P⊕P′)⊕Q statement).

**Implication (NIMCET 2025 Q104):** B → C = B′ + C (false only at B=1, C=0). For (A ⊕ B)·(B → C) = 1 you need A ≠ B **and** B→C true. Check the options: (0,0,0) fails XOR; (0,1,0) fails both; (1,1,1) fails XOR; **(1,0,1)**: XOR = 1, B=0 makes the implication true → output 1.

> **Trick:** For "which row outputs 1?" questions, evaluate each option row directly — kill it at the first 0 factor. Never simplify the whole expression first.

## 7. Harder Multi-Variable Problems (JMI Style)

JMI's 5-variable questions yield to **splitting on a shared variable** (F = X′·F at X=0 + X·F at X=1) plus aggressive absorption.

### Worked example 10 — counting terms (JMI 2023 Q64)
(A+B′+C+E′)(A+B′+D′+E)(B′+C′+D′+E′): every factor contains B′, so split on B. B=0 makes every factor 1 → term **B′**. B=1: (A+C+E′)(A+D′+E) = A + CD′ + CE + D′E′ (second distributive law, then EE′ = 0); multiplying by (C′+D′+E′) and absorbing gives AC′ + AD′ + AE′ + CD′ + D′E′, where AD′ is redundant (consensus: its halves sit in AC′ and CD′). Total: B′ + AC′ + AE′ + CD′ + D′E′ → **5 terms**.

### Worked example 11 — consensus by coverage (JMI 2023 Q65)
A′CD′E + A′B′D′ + ABCE + ABD = **A′B′D′ + ABD + BCD′E**. Reasoning by coverage: split A′CD′E on B — the B=0 half is inside A′B′D′, the B=1 half is BCD′E. Split ABCE on D — the D=1 half is inside ABD, the D=0 half is BCD′E. Conversely every row of BCD′E is covered by the original four terms, so the three-term form is exactly equal. The look-alike option ACD′E is wrong — it adds the uncovered row A=1, B=0, C=1, D=0, E=1 (original expression is 0 there).

> **Trick:** When two options differ by one term, test only rows where that term is 1 and the rest of the expression is 0 — one counterexample settles it.

### Worked example 12 — don't-cares (NIMCET 2023 Q101)
F(P,Q,R,S) = Σm(0,2,5,7,8,10,13,15) with 2, 7, 8, 13 don't-care. Required 1s: only 0, 5, 10, 15. Q′S′ covers {0,2,8,10}; QS covers {5,7,13,15}. F = **Q′S′ + QS** = Q ⊙ S — P and R vanish entirely. Don't-cares are free fuel: use them only to enlarge groups (method in the K-Maps notes).

## 8. Boolean Algebra in Disguise: Sets and Venn Diagrams

Set algebra *is* Boolean algebra: ∪ = OR, ∩ = AND, ᶜ = NOT — every law transfers, De Morgan included: (R∪M)ᶜ = Rᶜ∩Mᶜ. Translate the English first: **or → ∪, and/but → ∩, not/no/neither → ᶜ**.

**NIMCET 2025 Q101:** "river or mountain but no desert" = **(R ∪ M) ∩ Dᶜ**. The decoy (R∪M) − (R∩M) removes only the overlap, not the deserts.

**NIMCET 2024 Q104** (circle = employed, square = social worker, triangle = illiterate, rectangle = truthful): "neither truthful nor illiterate among the employed only" = inside the circle, outside all three other shapes → the circle-only region, numbered **8** in the figure. Convert every "only/neither/nor" into an inside/outside constraint and read the surviving region.

## Shortcut Tricks & Exam Hacks

1. **Factor first, expand last** — common literals + (X+X′)=1 collapse most NIMCET expressions instantly.
2. **A + A′B = A + B** and **A + AB = A** handle 80% of "reduced form" options.
3. **Consensus radar:** XY + X′Z + YZ → delete YZ immediately.
4. **Simplify before counting gates** — the answer may be 0 (a wire).
5. **Dual = swap operators/constants; complement = dual + flip every literal.**
6. **Option-testing beats algebra:** find one row where options differ, evaluate F there. For "which row gives 1", plug rows in directly.
7. **XOR chains count parity**; complementing one input flips XOR/XNOR, complementing both changes nothing.
8. **POS products:** two factors differing in one literal's polarity merge to the common part — (A+z)(A+z′) = A.
9. **5-variable monsters:** split on the variable present in every factor; one branch usually collapses to a single literal.
10. **Sets/Venn:** or→∪, and/but→∩, not→ᶜ before touching the options.

## FAQ — PYQ Patterns

### Q: How do I find which variable an expression is "unaffected by"?
Simplify: AB + AB′ + A′C + AC = A + C — the variable that vanishes (B) is the answer (NIMCET 2022 Q91).

### Q: Can the minimum NAND-gate count really be 0?
Yes: AB + AB′C + AB′C′ = A, a direct wire (NIMCET 2022 Q97). Simplify before counting.

### Q: How many minterms does an n-variable truth table have?
2ⁿ — one per row (NIMCET 2023 Q97). Same count for maxterms.

### Q: Which representations can capture any truth table?
All of them: SOP, POS and Karnaugh map are equivalent views of one function (NIMCET 2024 Q109).

### Q: Are A+AB=A, (A+B)′=A′B′, (A′)′=A and (AB)′=A′+B′ all valid?
Yes — absorption, both De Morgan laws, involution (CUET 2024 Q68).

### Q: What is the complement of an already-barred expression like (A+B)′?
The bars cancel: ((A+B)′)′ = A+B by involution (CUET 2026 Q66).

### Q: Which is false: x+y=y+x, x·y=y·x, x·x′=1, x+x′=1?
x·x′ = 1 is false; it equals 0 (JMI 2024 Q69).

### Q: Minimum-variable form of a′b′ + ab + a′b?
a′ + b, via a′(b′+b) = a′ then absorption-2 (CUET 2025 Q73).

### Q: "P + QR" or "A + BC" is the reduced form of what?
(P+Q)(P+R) and (A+B)(A+C) respectively — the second distributive law, asked by NIMCET 2024 Q110 and JMI 2024 Q70.

### Q: Is (P⊕P′)⊕Q = (P⊙P′)⊙Q′ correct?
No: left = 1⊕Q = Q′, right = 0⊙Q′ = Q (NIMCET 2023 Q109).

### Q: Which row makes (A⊕B)·(B→C) true?
A=1, B=0, C=1: inputs differ and B=0 satisfies the implication (NIMCET 2025 Q104). Remember B→C = B′+C.

### Q: How do I count SOP terms of a 5-variable POS product?
Split on the variable common to every factor, expand and absorb each branch. JMI 2023 Q64 → 5 terms; JMI 2023 Q65 → A′B′D′ + ABD + BCD′E by consensus/coverage.

### Q: How do don't-cares help minimization?
Treat each don't-care as 1 only when it enlarges a group. Σm(0,2,5,7,8,10,13,15) with 2,7,8,13 don't-care collapses to Q′S′ + QS (NIMCET 2023 Q101).

### Q: "River or mountain but no desert" as a set expression?
(R ∪ M) ∩ Dᶜ (NIMCET 2025 Q101). Venn-region counting (NIMCET 2024 Q104) is the same algebra: apply every inside/outside condition and read the surviving region.

## Quick Revision Sheet

- Precedence: ′ then · then +. Equivalence = identical truth tables; test rows where options differ.
- A+0=A, A·1=A, A+1=1, A·0=0, A+A=A, A·A=A, A+A′=1, A·A′=0, (A′)′=A.
- Distributive both ways: A(B+C)=AB+AC and A+BC=(A+B)(A+C).
- Absorption: A+AB=A; A+A′B=A+B. Consensus: AB+A′C+BC=AB+A′C.
- De Morgan: (A+B)′=A′B′; (AB)′=A′+B′. Break bars outside-in. Dual swaps +/· and 0/1 only; complement = dual + flip literals.
- n variables → 2ⁿ rows/minterms/maxterms; SOP = Σ 1-rows, POS = Π 0-rows; index lists complementary; mᵢ′ = Mᵢ.
- A⊕B = A′B+AB′ (differ); A⊙B = AB+A′B′ (equal); A⊕0=A, A⊕1=A′, A⊕A=0, A⊕A′=1.
- XOR chain = odd-ones detector; complement one input → invert, both → unchanged; B→C = B′+C.
- Majority/full-adder carry: xy+yz+xz. Simplify before counting gates (0 is possible).
- Sets: ∪=+, ∩=·, ᶜ=′; or→∪, but/and→∩, not→ᶜ.