A Karnaugh map (K-map) is a rearranged truth table in which physically adjacent cells differ in exactly one variable — so adjacent 1s can be merged visually into the minimal Boolean expression, no algebra needed. CUET PG has asked 5 direct PYQs (2024–2026): reading a function off a map, minimizing with don't-cares, and the method itself; NIMCET's don't-care minimization questions are K-map questions in Boolean-algebra clothing. Digital logic is legacy in the 2026 CUET syllabus but keeps appearing, so treat this as a scoring, mechanical topic. This note covers the layout rules, the complete grouping procedure, prime implicants, POS grouping, and enough worked maps to make the method automatic.

## 1. Combinational vs Sequential — Classify First

K-maps minimize **combinational** circuits: outputs depend only on the *present inputs*, and there is **no memory element** (CUET 2026 Q73). Sequential circuits contain flip-flops/latches and depend on present inputs *and past state* — their behaviour needs state tables and state diagrams, not K-maps alone.

| Combinational | Sequential |
|---|---|
| Half adder, full adder | SR flip-flop, D flip-flop |
| Multiplexer, demultiplexer | Registers, counters |
| Decoder, encoder | Latches, memory cells |

CUET 2026 Q72: half adder and full adder are combinational; SR and D flip-flops are sequential. Any statement claiming combinational circuits "depend on past inputs" or "use flip-flops to store data" is false — those describe sequential circuits.

```mermaid
flowchart TD
  A["Digital circuit"] --> B{"Contains memory (flip-flops/latches)?"}
  B -->|no| C["Combinational: output = f(present inputs)"]
  B -->|yes| D["Sequential: output = f(inputs, stored state)"]
  C --> E["Adders, MUX, DEMUX, decoder, encoder"]
  D --> F["Flip-flops, registers, counters"]
  C --> G["Minimize with K-maps"]
```

## 2. Map Layout and Gray Code

For n variables draw 2ⁿ cells. Column/row labels run in **Gray code order — 00, 01, 11, 10** — so neighbouring labels differ in one bit. *Never* use binary order 00, 01, 10, 11; that breaks adjacency and every group you draw will be wrong.

**Why Gray code is the whole trick:** the Boolean identity XY + XY′ = X says two product terms differing in one literal's polarity merge into one shorter term. Gray ordering makes *physical* neighbours exactly the *logical* neighbours where that identity applies — so "draw a rectangle of 1s" is literally "apply XY + XY′ = X repeatedly". A group of 2 cells applies it once, 4 cells twice, 8 cells three times.

**3-variable map** (rows A, columns BC), minterm numbers inside:

| A \ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | m0 | m1 | m3 | m2 |
| 1 | m4 | m5 | m7 | m6 |

**4-variable map** (rows AB, columns CD):

| AB \ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | m0 | m1 | m3 | m2 |
| 01 | m4 | m5 | m7 | m6 |
| 11 | m12 | m13 | m15 | m14 |
| 10 | m8 | m9 | m11 | m10 |

To plot F = Σm(…), put 1 in the listed cells, 0 elsewhere; put X in don't-care cells. A 2-variable map is just one row of 4 cells (or a 2×2 square). Memorize the 4-variable minterm numbering pattern — the bottom two rows are 12,13,15,14 then 8,9,11,10 (Gray order on rows too), and mis-numbering cells is the classic silent error.

> **Trap:** Exam maps may put the *single* variable on rows (C\AB) or swap which pair labels rows vs columns — CUET 2024 Q71 used rows C, columns AB; CUET 2025 Q63 used rows RS, columns PQ. Read the axis labels before plotting anything, and re-derive which variable is constant inside each group from those labels, not from habit.

## 3. Grouping Rules

1. Groups must contain **2ᵏ cells** (1, 2, 4, 8, 16) arranged as a rectangle (including squares and full rows/columns).
2. **Wrap-around adjacency:** left edge ↔ right edge, top ↔ bottom. The four corners of a 4-variable map form a valid quad. Think of the map as wrapped on a torus — every cell has exactly n neighbours.
3. Make each group **as large as possible** — bigger group, fewer literals.
4. Every 1 must be covered at least once; **overlapping groups are allowed** (A + A = A, so re-covering a 1 costs nothing).
5. **Don't-cares (X) are optional:** include an X only if it enlarges a group; never form a group of only Xs, and never cover an X "for its own sake".
6. No diagonal groups; a group may not contain a 0.

**Why size matters:** a group of 2ᵏ cells eliminates exactly k variables (log₂ of the group size) — the variables that change within the group vanish; the ones constant across it form the product term. Each doubling of the group is one more application of XY + XY′ = X.

| Group | Cells | Variables eliminated | Literals left in a 4-var map |
|---|---|---|---|
| Single | 1 | 0 | 4 |
| Pair | 2 | 1 | 3 |
| Quad | 4 | 2 | 2 |
| Octet | 8 | 3 | 1 |
| Full map | 16 | 4 | 0 (F = 1) |

**Reading a group:** for each variable ask "is it the same in every cell of the group?" Constant 1 → uncomplemented literal; constant 0 → complemented literal; changes → drop it. Do this variable by variable against the axis labels — never guess from the group's position.

```mermaid
flowchart TD
  A["Plot 1s, 0s, Xs on the Gray-coded map"] --> B["Find the largest possible groups (16, 8, 4, 2, 1)"]
  B --> C["Check wrap-around: edges and 4 corners"]
  C --> D{"Any 1 covered by exactly one group?"}
  D -->|yes| E["That group is essential: keep it"]
  D -->|no| F["All covered 1s are shared: pick cheapest cover"]
  E --> G["Cover leftover 1s with fewest, largest groups"]
  F --> G
  G --> H["Read each group: keep constant variables only"]
  H --> I["OR the terms: minimal SOP"]
```

## 4. Worked Examples

### Worked example 1 — 3-variable map (CUET 2024 Q71)
Map (rows C, columns AB):

| C \ AB | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |

The 1s sit at (C=0: AB = 01, 11, 10) and (C=1: AB = 11). Groups:
- Column AB=11, both rows → A=1, B=1 constant, C changes → **AB** (covers the lone bottom 1).
- Row C=0, columns 01 and 11 → B=1, C=0 constant, A changes → **BC′**.
- Row C=0, columns 11 and 10 → A=1, C=0 constant, B changes → **AC′**.

Each group covers a 1 no other group covers, so all three are essential: **F = BC′ + AB + AC′**. (Overlapping at the AB=11, C=0 cell is legal and necessary.) Could a bigger group exist? The three top 1s are not a power-of-2 rectangle, so pairs are maximal here — a reminder that "as large as possible" sometimes stops at 2.

### Worked example 2 — 4-variable map with don't-cares (CUET 2025 Q63)
Map (rows RS, columns PQ; X = don't-care, blank = 0):

| RS \ PQ | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| 00 | 1 | 1 | 0 | 1 |
| 01 | X | 0 | 0 | 0 |
| 11 | X | 0 | 0 | 0 |
| 10 | 1 | 1 | 0 | X |

Two quads, both using wrap-around between the top and bottom rows:
- Columns PQ = 00, 01 with rows RS = 00, 10 → P=0, S=0 constant → **P′S′** (four 1s).
- Columns PQ = 00, 10 (wrap-around!) with rows RS = 00, 10 → Q=0, S=0 constant → **Q′S′** (three 1s + the X at PQ=10, RS=10).

**F = Q′S′ + P′S′** = S′(P′ + Q′). The Xs in column 00, rows 01/11 are simply left unused — they don't help any group. Two quads beat any pairing of the five 1s.

```mermaid
flowchart TD
  A["Don't-care cell X"] --> B{"Does treating X as 1 enlarge a group of 1s?"}
  B -->|yes| C["Include X: bigger group, fewer literals"]
  B -->|no| D["Leave X unused (treat as 0)"]
  C --> E["Never group Xs alone; X adds no coverage duty"]
  D --> E
```

### Worked example 3 — corner quad
F(A,B,C,D) = Σm(0,2,8,10). These are the four corners: 0000, 0010, 1000, 1010. All share B=0, D=0 → one quad → **F = B′D′**. Beginners draw two pairs and get 4 literals; the wrap-around quad gives 2.

### Worked example 4 — octet
F(A,B,C,D) = Σm(1,3,5,7,9,11,13,15). These are all cells with D=1 (columns CD = 01 and 11, every row). Eight cells = octet → three variables eliminated → **F = D**. Similarly Σm(0,1,2,3,8,9,10,11) fills rows AB=00 and AB=10 (top–bottom wrap) → B=0 constant → **F = B′**. Whenever half the map is 1, look for a one-literal answer before drawing anything smaller.

### Worked example 5 — the NIMCET don't-care function, without don't-cares
F(A,B,C,D) = Σm(0,2,5,7,8,10,13,15) with *no* don't-cares: corners-type quad {0,2,8,10} → B′D′; middle quad {5,7,13,15} → BD. **F = B′D′ + BD = B ⊙ D**. Compare NIMCET 2023 Q101 (Boolean-algebra notes): with 2,7,8,13 as don't-cares the same 1-pattern collapses to Q′S′ + QS in its P,Q,R,S labelling — same shape, and the don't-cares are exactly what let the two quads absorb the required minterms.

> **Trick:** Check the four corners and the four edges *first* on every 4-variable map — wrap-around groups are the most-missed simplification, and CUET's don't-care question hinged on exactly that.

## 5. Prime Implicants, Essential Prime Implicants and the Procedure

- **Implicant:** any valid group of 1s (with optional Xs) — any product term that implies F.
- **Prime implicant (PI):** a group that cannot be enlarged further — not contained in any bigger group.
- **Essential prime implicant (EPI):** a PI that covers at least one 1 covered by *no other PI*. EPIs must appear in every minimal SOP.

**Counting PIs:** list all maximal groups, counting overlaps separately. Example: F(A,B,C) = Σm(0,1,5,7). Maximal pairs: (0,1) = A′B′, (1,5) = B′C, (5,7) = AC → **3 prime implicants**. m0 lies only in A′B′ and m7 only in AC → those two are **essential**; together they already cover 0,1,5,7, so B′C is a redundant PI. Minimal F = **A′B′ + AC**. This is the standard "how many PIs / how many EPIs" trap: the counts differ (3 vs 2), and the middle PI is legal but unnecessary.

**The standard procedure, in order (CUET 2026 Q74):**
1. **Plot** the truth-table 1s/0s on the map (B).
2. **Draw groups** of adjacent 1s (or 0s) in sizes 2ᵏ (D).
3. **Identify prime and essential prime implicants** (C).
4. **Write the minimized SOP/POS** (A).

So the answer sequence is **B, D, C, A**. After taking all EPIs, cover any leftover 1s with the fewest/largest remaining PIs. Why EPIs first? Because they are forced — no minimal answer can omit them — so taking them first shrinks the remaining choice to a small covering problem you can usually eyeball.

**Cyclic map (no EPIs):** F(A,B,C,D) = Σm(0,1,2,5,6,7) has six maximal pairs — (0,1) = A′B′C′, (0,2) = A′B′D′, (1,5) = A′C′D, (5,7) = A′BD, (2,6) = A′CD′, (6,7) = A′BC — and no quad fits. Every 1 belongs to exactly two PIs, so there are **no essential PIs**; a minimal cover is any three alternating pairs, e.g. (0,1) + (5,7) + (2,6) → A′B′C′ + A′BD + A′CD′. Two lessons: EPI-first is a shortcut, not a guarantee — when no 1 is exclusively owned, choose the cheapest cover by trial; and always verify a "pair" is maximal by trying to grow it to a quad in all four directions, including wrap-around.

## 6. POS from the 0s

Grouping the **0s** gives a minimal SOP for **F′**; complement it with De Morgan to get a minimal POS for F. Shortcut: read each 0-group directly as a *sum* term with inverted polarity (constant 0 → uncomplemented variable, constant 1 → complemented).

**Example:** F(A,B,C) = Σm(0,1,4,5,6,7). The 0s are m2, m3 (A=0, B=1) → F′ = A′B → F = (A′B)′ = **A + B′**. Cross-check with the 1s: rows 4–7 give A, rows 0–1 give A′B′, and A + A′B′ = A + B′ ✓. Choose SOP when 1s are few, POS when 0s are few — six 1s versus two 0s made this a one-group problem from the 0 side.

**Reading the shortcut directly:** the 0-group has A=0, B=1 constant; as a maxterm-style sum that is (A + B′) — flip the polarity you'd use for a 1-group. Each 0-group contributes one sum factor; AND them for the minimal POS.

> **Remember:** Don't-care cells may be treated as 0 when grouping the 0s, just as they may be treated as 1 when grouping the 1s — whichever helps, per group. An X can even be 1 for one group and 0 for another; it has no fixed value.

## Shortcut Tricks & Exam Hacks

1. **Gray order 00, 01, 11, 10 always** — if a printed map uses another order, re-plot it before grouping.
2. **Corners and edges first:** four corners = quad; full row/column = quad in a 4-var map; top–bottom and left–right wrap.
3. **Group of 2ᵏ cells kills k variables:** quad → 2 literals, octet → 1 literal (4-var map). Half the map filled → hunt a 1-literal answer.
4. **X is a wildcard, not a duty:** use a don't-care only when it doubles a group's size.
5. **Biggest groups first**, then EPI check ("does any 1 belong to only this group?"), then mop up leftovers.
6. **Overlap freely** — reusing a 1 to enlarge another group is always legal and usually required.
7. **Few 0s? Group the 0s** and De Morgan into POS instead of struggling with scattered 1s.
8. **PI count ≠ EPI count** — count maximal groups for PIs, exclusive-1 owners for EPIs.
9. **Verify in 10 seconds:** pick one minterm inside your answer and one outside; evaluate your expression at both.
10. **Read axis labels first** — CUET swaps which variables label rows vs columns.

## FAQ — PYQ Patterns

### Q: How do I read the function off a given K-map?
Find the maximal groups of 1s (wrap-around allowed), keep only the variables constant within each group, and OR the terms. CUET 2024 Q71's map gave groups AB, BC′, AC′ → F = BC′ + AB + AC′.

### Q: How do don't-cares change the minimization?
Each X may join a group if it enlarges it (treated as 1), or be ignored (treated as 0). In CUET 2025 Q63 one X completed the wrap-around quad Q′S′, giving the minimal F = Q′S′ + P′S′; the other Xs stayed unused. Never group Xs alone.

### Q: Which circuits are combinational — half adder, full adder, SR flip-flop, D flip-flop?
Half adder and full adder only (CUET 2026 Q72). Their outputs depend purely on current inputs; flip-flops hold state and are clocked, hence sequential.

### Q: What are the defining characteristics of a combinational circuit?
Output depends only on present inputs, and there is no memory element (CUET 2026 Q73). "Depends on past inputs" and "uses flip-flops" are sequential-circuit properties.

### Q: What is the correct order of K-map simplification steps?
Plot outputs → draw 2ᵏ-sized groups → identify prime/essential prime implicants → write the minimized SOP/POS, i.e. B, D, C, A (CUET 2026 Q74).

### Q: What's the difference between a prime implicant and an essential prime implicant?
A PI is a maximal group (cannot grow); an EPI is a PI owning at least one 1 that no other PI covers. EPIs are mandatory in the answer; other PIs are optional cover choices. F = Σm(0,1,5,7) has 3 PIs but only 2 EPIs (A′B′ and AC).

### Q: How do I get a minimal POS instead of SOP?
Group the 0s to get F′, then apply De Morgan. 0s at m2, m3 give F′ = A′B, so F = A + B′. Use whichever polarity has fewer cells to group.

### Q: Why must groups be powers of 2, and why does wrap-around work?
Each doubling applies XY + XY′ = X once, eliminating one variable — a 3-cell group has no such algebra. Gray ordering makes opposite edges differ in one bit, so edge cells are logical neighbours and corners form valid quads.

## Quick Revision Sheet

- K-map = truth table in Gray-code adjacency; n variables → 2ⁿ cells.
- Labels: 00, 01, 11, 10 on both axes; adjacency includes wrap-around and 4 corners.
- Groups: rectangles of 2ᵏ cells; overlap OK; no 0s; no diagonals; X optional.
- 2ᵏ cells eliminate k variables: pair→3, quad→2, octet→1 literals (4-var).
- Engine: XY + XY′ = X; Gray code makes physical neighbours logical neighbours.
- PI = maximal group; EPI = PI with an exclusive 1; minimal SOP = all EPIs + cheapest cover of the rest.
- Procedure: plot → group → PIs/EPIs → expression (B, D, C, A).
- POS: group 0s → F′ → De Morgan; read 0-groups with flipped polarity.
- Combinational (no memory): adders, MUX, decoder, encoder. Sequential: flip-flops, registers, counters.
- Corners quad: Σm(0,2,8,10) = B′D′; octet examples: Σm(1,3,5,7,9,11,13,15) = D.