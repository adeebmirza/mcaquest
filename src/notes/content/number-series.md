Number series is one of the most dependable scoring areas in the reasoning section: the digest carries **31 real questions — 16 NIMCET, 9 CUET, 6 JMI** — and almost every one of them cracks with a fixed checklist of patterns tried in the right order. NIMCET asks 2–4 series items almost every year (sometimes bundled as multi-sequence or table questions), CUET opens its paper with one, and JMI mixes letter-block series into the same family. This note teaches the full attack order — differences, second differences, ratios, powers, concatenation tricks, interleaving — plus wrong-term detection, grid/row puzzles and the "algorithm" series NIMCET has started asking. Every PYQ pattern in the digest is worked step by step.

## 1. The Attack Order: Which Pattern to Try First

A series question is a search problem: the examiner hid one rule, and you must find it fast. Do **not** stare at the numbers hoping for inspiration — run this checklist in order, because it is sorted by how often each pattern appears:

1. **Differences** between consecutive terms. Constant? You have an AP.
2. **Differences of the differences** (second layer). Constant or a clean pattern (multiples of 5, 7, odd numbers…)? You have a two-layer series.
3. **Ratios** between consecutive terms (do this early if terms grow fast — doubling or faster). Constant ratio → GP; ratio drifting by ±1 → factorial-style multipliers.
4. **Multiply-and-add**: termₙ₊₁ = termₙ × k ± c, where k or c changes step by step.
5. **Powers**: compare terms with n², n³, n(n+1), and with n²±k, n³±k.
6. **Digits/concatenation**: if terms look like "39, 416, 525", the digits may be glued pieces (n followed by n²), not one number.
7. **Interleaved series**: odd positions form one chain, even positions another. Also try alternating operations (+5, −2, +5, −2…) and repeating step-cycles.
8. **Primes / special numbers** and **sum-of-previous-terms** (Fibonacci-like, or sum of previous three).

> **Trick:** Growth speed is your first clue. Slow, steady growth → differences. Explosive growth (×2 or more each step) → ratios or powers. Terms that shrink then grow, or zig-zag → interleaved or alternating operations.

```mermaid
flowchart TD
  A[Read the series] --> B{Growing fast?<br/>roughly x2 or more}
  B -->|no| C["Take differences"]
  C --> D{Constant?}
  D -->|yes| E["AP: add d"]
  D -->|no| F{Second differences clean?}
  F -->|yes| G["Two-layer series"]
  F -->|no| H["Try n², n³, n(n+1),<br/>interleaved chains"]
  B -->|yes| I["Take ratios"]
  I --> J{Constant?}
  J -->|yes| K["GP: a·rⁿ⁻¹"]
  J -->|no| L["Try x k ± c with<br/>changing k or c"]
  L --> M["Still stuck? Check digits,<br/>concatenation, primes"]
```

## 2. Difference Series: One Layer and Two Layers

**One layer (AP).** If consecutive differences are constant d, the next term is just last + d.

**Example (NIMCET 2022 Q56):** 122, 144, 166, 188, ?
Differences: 144−122 = 22, 166−144 = 22, 188−166 = 22. Constant +22, so next = 188 + 22 = **210**.

**Two layers.** When the first differences themselves form an AP, take one more layer.

**Example (NIMCET 2022 Q63):** 6, 11, 21, 36, 56, ?
First differences: 5, 10, 15, 20 — multiples of 5. Next difference = 25, so the sixth term = 56 + 25 = **81**.

**Example (NIMCET 2023 Q51):** 3, 10, 24, 45, 73, ?
Differences: 7, 14, 21, 28 — multiples of 7. Next difference = 35 → 73 + 35 = **108**.

**Example (CUET 2024 Q2):** 5, 17, 37, 65, ?, 145
Differences: 12, 20, 28 — rising by 8. Next difference = 36 → 65 + 36 = **101**; verify the tail: 101 + 44 = 145 ✓. (Hidden structure: terms are (2n)² + 1 = 4+1, 16+1, 36+1, 64+1, 100+1, 144+1.)

**Example (CUET 2026 Q12, chains A and C):**
- A: 4, 7, 12, 19, 28, ? → differences 3, 5, 7, 9 (odd numbers) → next difference 11 → **39**.
- C: 125, 80, 45, 20, ? → differences −45, −35, −25 (shrinking by 10) → next −15 → **5**.

> **Remember:** Always verify a two-layer guess against the *last* given term, not just the next one. In CUET 2024 Q2 the check 101 + 44 = 145 confirms both the missing term and the rule in one line.

**Sum twist (NIMCET 2026 Q73):** 72, 69, 66, … continues while terms stay positive; find the maximum possible sum. Terms fall by 3: the 24th term is 72 − 23×3 = 3 (the 25th would be 0, which is not positive). Sum = (24/2)(72 + 3) = 12 × 75 = **900**. This is just the AP sum Sₙ = n/2 (first + last) wearing a series costume.

## 3. Ratio Series: GP, Changing Multipliers, and ×k ± c

If terms roughly double or more each step, divide consecutive terms.

**Pure GP.** nth term = a·rⁿ⁻¹.
- **(CUET 2024 Q1):** 7, 14, 28, … → r = 2, 10th term = 7 × 2⁹ = 7 × 512 = **3584**.
- **(JMI 2024 Q92):** 2, 6, 18, 54, … → r = 3, 8th term = 2 × 3⁷ = 2 × 2187 = **4374**.

> **Trick:** Memorize 2¹…2¹⁰ (2, 4, 8, 16, 32, 64, 128, 256, 512, 1024) and 3¹…3⁷ (3, 9, 27, 81, 243, 729, 2187). GP questions then need zero computation beyond one multiplication.

**Division ladders (CUET 2026 Q1):** 240, ?, 120, 40, 10, 2. Read right-to-left: 2×5 = 10, 10×4 = 40, 40×3 = 120 — divisors run ÷1, ÷2, ÷3, ÷4, ÷5. So the missing second term = 240 ÷ 1 = **240**. When a series ends in tiny numbers like 10, 2, always test dividing by 1, 2, 3, 4, 5.

**×k − c (CUET 2025 Q10):** 2, 7, 27, 107, 427, ?
Check 2×4−1 = 7 ✓, 7×4−1 = 27 ✓, 27×4−1 = 107 ✓, 107×4−1 = 427 ✓. Next = 427×4 − 1 = **1707**. The tell: each term is *slightly less* than 4× the previous.

**Symmetric multipliers (NIMCET 2025 Q62):** 3, 6, 18, 72, ?, 432.
Ratios: 2, 3, 4, … and the last ratio 432/? must close the pattern. The multipliers run 2, 3, 4, 3, 2 (up then down, mirror-symmetric): 72 × 3 = **216**, and 216 × 2 = 432 ✓.

**Changing multiplier with changing add-on (NIMCET 2025 Q81):** three sequences at once —
- 8, 17, 33, 67, 133, ? → rule ×2 ± 1 alternating: 8×2+1 = 17, 17×2−1 = 33, 33×2+1 = 67, 67×2−1 = 133, so next = 133×2+1 = **267**.
- 7, 23, 67, 203, 607, ? → ×3 ± 2 alternating: 7×3+2 = 23, 23×3−2 = 67, …, next = 607×3+2 = **1823**.
- 6, 27, 105, 423, 1689, ? → ×4 ± 3 alternating: 6×4+3 = 27, 27×4−3 = 105, …, next = 1689×4+3 = **6759**.

Answer: **267, 1823, 6759**. Notice the family structure: ×2±1, ×3±2, ×4±3 — the add-on is always (multiplier − 1), and the sign alternates starting with +.

> **Trap:** In ×k±c series, verify the rule on **at least three** transitions before committing. Many series fit ×2+1 for one step by accident; only a rule that survives every step is real.

## 4. Power Series: n², n³, n(n+1) and Their Shifts

Keep squares up to 20² = 400 and cubes up to 10³ = 1000 at your fingertips. Then compare each term to the nearest square/cube.

**Example (NIMCET 2025 Q58):** 4, 9, 16, 25, ?, 49 → 2², 3², 4², 5², ?, 7² → missing = 6² = **36**.

**Example (NIMCET 2025 Q53):** 2, 6, 12, 20, 30, ?
These sit between consecutive squares, so test products: 1×2, 2×3, 3×4, 4×5, 5×6 → **pronic numbers n(n+1)**. Next = 6×7 = **42**. Equivalently n² + n. Differences 4, 6, 8, 10 also give it (next difference 12 → 30 + 12 = 42), which is why the difference-first checklist finds this even if you miss the power structure.

**Shifted squares:** patterns n² + 1 (2, 5, 10, 17, 26, 37…), n² − 1 (3, 8, 15, 24…), (2n)² + 1 (CUET 2024 Q2 above) are all standard. If terms sit *one or two away* from famous squares, test the shift immediately.

> **Remember:** A series whose differences are the odd numbers 3, 5, 7, 9… is always a square series (since (n+1)² − n² = 2n+1). Differences that are even numbers 4, 6, 8… mean n(n+1) or n²+n-type.

## 5. Concatenation and Digit-Pattern Series

Some "numbers" are actually **glued digits**. The giveaway: term lengths jump around (2-digit, 3-digit, 4-digit) and leading digits march 2, 3, 4, 5…

**Example (NIMCET 2023 Q59):** 39, 416, 525, ?, 749, 864.
Split each term as n | n²: 3|9, 4|16, 5|25, ?|?, 7|49, 8|64. The missing term is 6|36 = **636**.

**Example (NIMCET 2026 Q67):** 28, 327, 464, 5125, ?
Same trick with cubes: 2|8, 3|27, 4|64, 5|125 → next = 6|216 = **6216**.

**Triplet version (CUET 2025 Q1):** 3, 10, 27, 4, 16, 64, 5, 25, 125 — one term wrong.
Group in threes: (3, 9, 27), (4, 16, 64), (5, 25, 125) should each be n, n², n³. The second entry of the first triplet is 10 but must be 3² = 9 → wrong term = **10**.

> **Trick:** When the first digits of successive terms increase by 1 (2…, 3…, 4…, 5…), suspect concatenation before doing any arithmetic. Split off the leading digit and test whether the rest is its square, cube, or double.

## 6. Interleaved, Alternating and Block-Series Patterns

**Interleaved pairs (NIMCET 2023 Q70):** 17, 20, 9, 12, 5, 6, 3, 2, ?, ?
Split into pairs: (17,20), (9,12), (5,6), (3,2). First elements: 17, 9, 5, 3 → steps −8, −4, −2 (halving) → next −1 → **2**. Second elements: 20, 12, 6, 2 → steps −8, −6, −4 → next −2 → **0**. Answer: **(2, 0)**.

**Alternating operations (CUET 2026 Q12, chain B):** 28, 33, 31, 36, ?, 39 → +5, −2, +5, −2, +5 → missing = 36 − 2 = **34** (check: 34 + 5 = 39 ✓).

**Sum of previous three (CUET 2026 Q12, chain D):** 1, 3, 4, 8, 15, 27, ? → 1+3+4 = 8, 3+4+8 = 15, 4+8+15 = 27 → next = 8+15+27 = **50**. (Tribonacci — if differences look chaotic, test "each term = sum of previous 2 or 3".)

**Repeating step-cycle, wrong term (JMI 2022 Q93):** 31, 29, 31, 30, 28, 30, 29, 27, 26.
Steps should cycle (−2, +2, −1): 31→29→31→30→28→30→29→27→**29**→28… After 27 the cycle demands +2 → 29, but the series shows 26. Wrong term = **26**.

**Letter-block series (JMI 2023 Q99):** b, a, a, b, ?, a, b, a, ?, b, b, a, ?, ?
Look for a repeating block. The 6-letter block **baabba** fits every visible letter: baab|ba? → position 5 = b; baabba|?? → position 9 = a; positions 13, 14 = b, a. Fillers: **baba**. (Full series: baabba baabba ba.)

**Interleaved letter chains (JMI 2023 Q100):** Z, L, X, J, V, H, T, F, ?, ?
Odd positions: Z, X, V, T → back 2 each → **R**. Even positions: L, J, H, F → back 2 each → **D**. Answer: **R, D**.

**Mirror-pair letter series (JMI 2024 Q93):** FAG, GAF, HAI, IAH, ?
Terms pair up as reversals: FAG/GAF, HAI/IAH. First letters advance F, (G), H, (I), **J**; middles A, A, A…; the next *forward* term is **JAK** (its partner would be KAJ).

**Meaningful sequence (JMI 2024 Q91):** Word, Paragraph, Sentence, Letters, Phrase → size order: Letters → Word → Phrase → Sentence → Paragraph = **4, 1, 5, 3, 2**. (These "arrange logically" items are covered fully in the Dictionary Order notes.)

```mermaid
flowchart LR
  subgraph Odd positions
    A1["Z (26)"] --> A2["X (24)"] --> A3["V (22)"] --> A4["T (20)"] --> A5["R (18)"]
  end
  subgraph Even positions
    B1["L (12)"] --> B2["J (10)"] --> B3["H (8)"] --> B4["F (6)"] --> B5["D (4)"]
  end
```

> **Trap:** A zig-zag series (up, down, up, down) is almost never one rule applied to all terms. Split odd/even positions *first*; only if both chains look random, try alternating operations on the single chain.

## 7. Wrong-Term Questions: Squeeze From Both Ends

"Find the wrong number" needs a different discipline: a wrong term corrupts **two** differences (the one into it and the one out of it). So find the region where *two consecutive* differences misbehave — the term between them is the suspect. Then rebuild the series and check that **every term after the fix** falls in line.

**Example (NIMCET 2022 Q74):** 30, −5, −45, −90, −145, −195, −255.
Differences: −35, −40, −45, −55, −50, −60. They should run −35, −40, −45, −50, −55, −60. The pair (−55, −50) is out of order around −145. Replace: −90 − 50 = **−140**; then −140 − 55 = −195 ✓ and −195 − 60 = −255 ✓. Wrong term = **−145**.

**Example (NIMCET 2022 Q75):** 2, 5, 10, 17, 26, 38, 50, 65.
Recognize n² + 1: 2, 5, 10, 17, 26, **37**, 50, 65. The 6th term 38 should be 37 → wrong term = **38**. Note how the tail (50, 65) confirms the rule — if you had "fixed" the rule instead of the term, the tail would break.

> **Trick:** In wrong-term questions the correct answer is usually mid-series, and the last two terms are almost always correct — use them to lock the rule before hunting the error.

## 8. Tables, Grids and Algorithm Series

NIMCET and CUET increasingly hide the series inside a grid or a loop. Strategy: find the rule using the **complete** rows/columns, verify on a second complete row, then apply to the incomplete one.

**Row-chained series (NIMCET 2025 Q73):**
rows (2, 8, 12), (8, 40, 45), (40, 240, 246), (?, ?, ?).
Each row starts with the previous row's middle term. Within a row: ×k then +k with k = 4, 5, 6, 7: 2×4 = 8, 8+4 = 12; 8×5 = 40, 40+5 = 45; 40×6 = 240, 240+6 = 246. Next row: **240, 240×7 = 1680, 1680+7 = 1687**.

**Row formula (NIMCET 2026 Q74):** rows (4,5,3,2,0), (7,3,4,4,21), (6,4,4,5,22), (9,6,5,5,?).
Test last = first×fourth − second − third: 4×2−5−3 = 0 ✓; 7×4−3−4 = 21 ✓; 6×5−4−4 = 22 ✓. So ? = 9×5 − 6 − 5 = **34**.

**Grid propagation (CUET 2024 Q12):**
4 5 6 / 4 ? 15 / 4 13 28. Rule: each cell = cell above + cell to its left. 4+5 = **9**; check 6+9 = 15 ✓, 9+4 = 13 ✓, 15+13 = 28 ✓.

**Row product rule (CUET 2025 Q6):** rows (72, 24, 6), (96, 16, 12), (108, ?, 18).
First = (second × third) ÷ 2: 24×6/2 = 72 ✓, 16×12/2 = 96 ✓. So ? = 108×2 ÷ 18 = **12**.

**Similar-set matching (CUET 2026 Q17):** given (3, 18, 36) = (n, 6n, 12n). Check options: (4, 24, 48) ✓ and (5, 30, 60) ✓; (5, 25, 50) is (n, 5n, 10n) ✗; (2, 10, 16) ✗. Answer: **C and D only**.

**Algorithm series (NIMCET 2026 Q82):** X = 2, Y = 4; each iteration X ← X·Y/2, then Y ← Y+1; stop when X ≥ 3000.
Trace: (2,4) → X = 2×4/2 = 4, Y = 5 → X = 4×5/2 = 10, Y = 6 → X = 10×6/2 = 30, Y = 7 → X = 30×7/2 = 105, Y = 8 → X = 105×8/2 = 420, Y = 9 → X = 420×9/2 = 1890, Y = 10 → X = 1890×10/2 = **9450** ≥ 3000 → stop. Final X = **9450**. Just simulate carefully in a two-column table — no cleverness needed, only clean bookkeeping.

```mermaid
flowchart TD
  A["Complete rows available"] --> B["Guess rule from row 1"]
  B --> C{"Holds on row 2?"}
  C -->|yes| D["Apply to missing row"]
  C -->|no| E["Try: above+left, products,<br/>first x fourth - middle"]
  E --> B
  D --> F["Sanity-check magnitude<br/>vs previous rows"]
```

## Shortcut Tricks & Exam Hacks

1. **The 60-second ladder:** differences → second differences → ratios → ×k±c → squares/cubes → digits → interleaved. If nothing fires in 60 seconds, mark and move; series questions are cheap marks but can be time traps.
2. **Growth-speed triage:** additive growth (terms within ~2× of each other late in the series) → difference family; multiplicative growth → ratio family.
3. **Memorize:** squares 1–20, cubes 1–10, powers of 2 up to 1024, powers of 3 up to 2187, primes up to 50 (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47).
4. **Odd differences 3, 5, 7, 9 → squares.** Even differences 4, 6, 8 → n(n+1). Differences that are themselves ×2 → next difference doubles.
5. **Leading digits marching 2, 3, 4, 5 → concatenation** (n|n² or n|n³). No arithmetic needed.
6. **Zig-zag → split odd/even positions immediately.** Up-down-up-down with fixed steps → alternating operations.
7. **Wrong term = the term between two bad differences.** Rebuild and verify the entire tail.
8. **Verify every rule on ≥3 transitions** (and on the final given term) before computing the answer — options are designed to catch one-step coincidences.
9. **Multi-sequence questions (NIMCET 2025 Q81 style):** solve the easiest chain first and eliminate options — often one chain kills three options.
10. **AP sum shortcut:** "continue while positive" = find last positive term, then Sₙ = n/2(first + last).

## FAQ — PYQ Patterns

### Q: The differences aren't constant — what next?
Take differences of the differences. 6, 11, 21, 36, 56 has differences 5, 10, 15, 20 → next 25 → 81 (NIMCET 2022 Q63). Same idea with multiples of 7 gave 108 (NIMCET 2023 Q51) and steps of 8 gave 101 (CUET 2024 Q2).

### Q: Terms grow explosively — how do I find the nth term fast?
Test ratios: constant r means GP, aₙ = a·rⁿ⁻¹. 7, 14, 28… → 7×2⁹ = 3584 (CUET 2024 Q1); 2, 6, 18, 54… → 2×3⁷ = 4374 (JMI 2024 Q92).

### Q: Each term is a bit less (or more) than k times the previous — what rule is this?
Multiply-and-add: ×4−1 produced 1707 (CUET 2025 Q10); ×2±1, ×3±2, ×4±3 with alternating signs produced 267, 1823, 6759 (NIMCET 2025 Q81). Verify on three transitions.

### Q: The multipliers change every step — is there a pattern to them?
Yes: they can climb (÷1, ÷2, ÷3, ÷4, ÷5 gave 240 in CUET 2026 Q1) or mirror (2, 3, 4, 3, 2 gave 216 in NIMCET 2025 Q62). Write the ratio list explicitly; the pattern in the ratios is the answer.

### Q: How do I spot square / pronic series instantly?
Compare with memorized squares. 4, 9, 16, 25, ?, 49 → 36 (NIMCET 2025 Q58). 2, 6, 12, 20, 30 = n(n+1) → 42 (NIMCET 2025 Q53). Odd-number differences are the square-series fingerprint.

### Q: Terms like 39, 416, 525 or 28, 327, 464 make no arithmetic sense — why?
They are concatenations: n followed by n² (missing 636, NIMCET 2023 Q59) or n followed by n³ (next 6216, NIMCET 2026 Q67). Split the leading digit off.

### Q: How do I find the wrong term in a series?
Locate two consecutive misbehaving differences; the term between them is wrong. −145 should be −140 (NIMCET 2022 Q74); 38 should be 37 in the n²+1 series (NIMCET 2022 Q75); 26 breaks the (−2,+2,−1) cycle (JMI 2022 Q93); 10 should be 9 in the n, n², n³ triplets (CUET 2025 Q1). Always re-verify the tail.

### Q: The series zig-zags or comes in pairs — what do I do?
Split interleaved chains: pairs (17,20), (9,12), (5,6), (3,2) gave (2,0) (NIMCET 2023 Q70); Z, L, X, J… splits into two back-by-2 letter chains → R, D (JMI 2023 Q100). For single-chain zig-zag try alternating +5, −2 → 34 (CUET 2026 Q12 B).

### Q: What if each term is the sum of earlier terms?
Fibonacci-type: sum of previous three gave 8+15+27 = 50 (CUET 2026 Q12 D). Test sums of previous 2 or 3 whenever differences look chaotic but growth is moderate.

### Q: How do I solve letter-block series like b, a, a, b, ?, a, b, a…?
Find the repeating block (here baabba) and fill blanks by position → baba (JMI 2023 Q99). For word-terms like FAG, GAF, HAI, IAH, check reversal pairing → JAK (JMI 2024 Q93).

### Q: How do I crack number grids and row puzzles?
Derive the rule from complete rows and verify on a second row: first×fourth−second−third → 34 (NIMCET 2026 Q74); (second×third)/2 → 12 (CUET 2025 Q6); above+left → 9 (CUET 2024 Q12); chained rows ×k then +k → 240, 1680, 1687 (NIMCET 2025 Q73).

### Q: A question gives an update loop (X = XY/2, Y = Y+1) — is there a formula?
No — simulate. Tabulate (X, Y) per iteration until the stop condition: 4, 10, 30, 105, 420, 1890, 9450 → stop at 9450 (NIMCET 2026 Q82). Careful arithmetic beats cleverness here.

### Q: "Continue while positive, maximize the sum" — how?
It's a finite AP: last positive term of 72, 69, 66… is 3 (24 terms), sum = 12×75 = 900 (NIMCET 2026 Q73).

### Q: Which option-set is "similar to (3, 18, 36)"?
Extract the template (n, 6n, 12n) and test each option: (4, 24, 48) and (5, 30, 60) pass (CUET 2026 Q17). For "arrange in meaningful sequence", order by size/containment: Letters → Word → Phrase → Sentence → Paragraph (JMI 2024 Q91).

## Quick Revision Sheet

- Attack order: differences → 2nd differences → ratios → ×k±c → n²/n³/n(n+1) → concatenation → interleaved → primes/sums.
- AP: next = last + d; Sₙ = n/2(first + last); "while positive" → last positive term.
- GP: aₙ = a·rⁿ⁻¹; 2⁹ = 512, 3⁷ = 2187.
- Odd differences → squares; even differences 4, 6, 8… → n(n+1); differences ×2 → doubling steps.
- ×k±c families: ×4−1; ×2±1 / ×3±2 / ×4±3 alternating signs; multipliers may climb (÷1…÷5) or mirror (2,3,4,3,2).
- Concatenation: n|n² (39, 416, 525, 636…) and n|n³ (28, 327, 464, 5125, 6216); triplets n, n², n³.
- Zig-zag → odd/even chains; fixed up-down steps → alternating ops; chaotic diffs → sum of previous 2–3.
- Wrong term sits between two bad differences; rebuild and check the whole tail.
- Grids: rule from complete rows, verify twice; common rules — above+left, (b×c)/2, a×d−b−c, chained ×k then +k.
- Letter blocks repeat (baabba); letter pairs reverse (FAG/GAF); interleaved letters step by constant gaps.
- Algorithm series: simulate in a table; verify every guessed rule on ≥3 transitions.