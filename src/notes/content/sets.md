Sets are the gateway topic of MCA entrance mathematics: 25 real past-year questions across the three exams (NIMCET 12, JMI 9, CUET 4), and from 2026 NIMCET officially merged this unit with **mathematical logic** (truth tables, connectives, tautology). Almost every sets question is one of five machines: counting subsets, simplifying an expression with De Morgan, a two/three-set survey, a max/min overlap bound, or a per-element counting argument. This note builds each machine from scratch, works every PYQ pattern, and adds the new logic unit so you are covered for the revised NIMCET syllabus.

## 1. Set Basics, Notation & Cardinality

A **set** is a well-defined collection of distinct objects. Order does not matter and repetitions are ignored: {1, 2, 2, 3} = {3, 1, 2}. The **cardinality** n(A) or |A| is the number of distinct elements.

- **Finite vs infinite:** a set is infinite if listing its elements never ends. {x ∈ N : x is odd} = {1, 3, 5, …} is infinite, while {x ∈ N : (x − 1)(x − 2) = 0} = {1, 2}, the primes below 199, and {x ∈ N : x⁵ − 1 = 0} = {1} are all finite (CUET 2025 Q19). To classify, just ask: does the defining condition cap the elements?
- **Empty set ϕ:** cardinality 0, a subset of every set. Note ϕ, {ϕ}, and {{ϕ}} are three different objects.
- **Nested sets — count the top-level commas.** {a} has 1 element; {{a}} has 1 element (that element is the set {a}); {a, {a}} has 2; {a, {a}, {a, {a}}} has 3. So the cardinalities in order are **1, 1, 2, 3** (JMI 2023 Q2). Brackets create a new object — a set inside a set counts as ONE element, no matter how big it is.

**Worked example (JMI 2023 Q1):** How many elements does P({ϕ, a, {a}, {{a}}}) have?
Step 1: count the base set's top-level elements: ϕ, a, {a}, {{a}} — that is 4 distinct objects.
Step 2: power set size = 2⁴ = **16**. The nesting is deliberate misdirection; only the outer count matters.

**Cartesian product:** A × B is the set of ordered pairs (a, b), so |A × B| = |A|·|B|. For A = {1, 2, 3}, B = {4, 5}: 3 × 2 = **6** pairs (JMI 2025 Q32). This is the foundation for relations — a relation on A is just a subset of A × A.

> **Trap:** n(A × B) is |A|·|B|, NOT |A| + |B| and NOT 2^(|A|+|B|). JMI offers all three as options.

## 2. Subsets & Power Sets — the 2ⁿ Family

For a set with n elements, each element is independently **in or out** of a subset, giving:

| Quantity | Formula | n = 5 |
|---|---|---|
| All subsets (= power set size) | 2ⁿ | 32 |
| Proper subsets (exclude the set itself) | 2ⁿ − 1 | 31 |
| Non-empty subsets | 2ⁿ − 1 | 31 |
| Non-empty proper subsets | 2ⁿ − 2 | 30 |
| Subsets containing a fixed element | 2ⁿ⁻¹ | 16 |
| Subsets of size k | ⁿCₖ | ⁽⁵C₂⁾ = 10 |

The number of subsets of a 5-element set is 2⁵ = **32** (JMI 2025 Q31), and |P(A)| = **2ⁿ** in general (JMI 2025 Q70).

**Worked example — power-set equation (NIMCET 2022 Q24):** |P(A)| − |P(B)| = 112 with |A| = m, |B| = n. Find the wrong statement.
- 2ᵐ − 2ⁿ = 112. Factor out the smaller power: 112 = 16 × 7 = 2⁴(2³ − 1). Since 2ᵐ − 2ⁿ = 2ⁿ(2ᵐ⁻ⁿ − 1) and the bracket is odd, match: 2ⁿ = 2⁴ and 2ᵐ⁻ⁿ − 1 = 7 → **n = 4, m = 7**.
- Check options: m + n = 11 ✓; 2n − m = 8 − 7 = 1 ✓; 3n − m = 12 − 7 = 5 ✓; 2m − n = 14 − 4 = 10 ≠ 1 ✗. Answer: **2m − n = 1** is wrong.

> **Trick:** Any equation 2ᵐ − 2ⁿ = N is solved instantly by writing N = 2ᵃ × (odd). Then n = a and 2ᵐ⁻ⁿ = odd + 1. No trial and error.

**Venn regions:** the same in/out logic counts regions. With 5 sets, every element of the universe picks a membership pattern (in/out of each set), so a full Venn diagram has 2⁵ = **32** regions (NIMCET 2026 Q4) — including the outside region. For n sets it is 2ⁿ.

**Per-element counting (the advanced machine).** Count tuples of sets by deciding, element by element, how many membership patterns are legal; then raise to the power n.

**Worked example (NIMCET 2026 Q6):** count triples (A, B, C) of subsets of {1, …, n} with (A ∩ B) ⊆ C ⊆ (A ∪ B). For one element, write membership bits (a, b, c) ∈ {0,1}³. The condition says a∧b ≤ c ≤ a∨b:

| (a, b) | forced c | choices |
|---|---|---|
| (0, 0) | c = 0 | 1 |
| (0, 1) | c free | 2 |
| (1, 0) | c free | 2 |
| (1, 1) | c = 1 | 1 |

Total 1 + 2 + 2 + 1 = 6 patterns per element, and elements are independent → **6ⁿ** triples.

```mermaid
flowchart TD
  A["Count set-tuples over n elements"] --> B["Fix ONE element"]
  B --> C["List membership bits (a, b, c)"]
  C --> D["Apply the subset conditions<br/>as bit inequalities"]
  D --> E["Count legal patterns = k"]
  E --> F["Answer = kⁿ (independence)"]
```

> **Remember:** "Number of subsets/regions/tuples" questions are almost always **kⁿ for a small k you find by hand**. Options like 5ⁿ, 6ⁿ, 7ⁿ, 8ⁿ signal this method — test one element, count cases, done in 60 seconds.

## 3. Operations, Identities & Simplification

Union A ∪ B (in either), intersection A ∩ B (in both), difference A − B = A ∩ B′, complement A′ (outside A), and **symmetric difference** A Δ B = (A − B) ∪ (B − A) — elements in **exactly one** of A, B.

Core algebra (all provable by membership tables):
- **De Morgan:** (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.
- **Distributive:** A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C), and dually.
- **Absorption:** A ∩ (A ∪ B) = A and A ∪ (A ∩ B) = A.
- A ∩ A′ = ϕ, A ∪ A′ = U, (A′)′ = A.

**Worked example — simplify (JMI 2023 Q8):** (A ∩ B′) ∪ (A ∩ B) ∪ (A′ ∩ B′).
- First two terms: A ∩ (B′ ∪ B) = A ∩ U = A.
- Then A ∪ (A′ ∩ B′) = (A ∪ A′) ∩ (A ∪ B′) = U ∩ (A ∪ B′) = **A ∪ B′**.

**Worked example — symmetric difference (NIMCET 2026 Q1):** which is NOT equal to (A Δ B) ∩ C?
(A Δ B) ∩ C = elements of C in exactly one of A, B. Test each option by regions:
- (A ∩ C) Δ (B ∩ C): distribution of Δ over ∩ — equal ✓.
- ((A ∩ Bᶜ) ∩ C) ∪ ((B ∩ Aᶜ) ∩ C): the definition itself ✓.
- (A ∩ B ∩ C)ᶜ ∩ ((A ∪ B) ∩ C): inside C, inside A ∪ B but not in both — exactly one ✓.
- (A ∩ B)ᶜ ∩ C: this also includes elements of C in **neither** A nor B — too big ✗. Answer: **(A ∩ B)ᶜ ∩ C**.

> **Trick:** For "which expression is not equal" questions, don't expand everything — track the **8 Venn regions** with a membership table, or test one clever element (e.g. an element of C outside both A and B kills the wrong option instantly).

**Worked example — proving sets equal (NIMCET 2023 Q16):** A ∩ X = B ∩ X = ϕ and A ∪ X = B ∪ X. Then:
A = A ∩ (A ∪ X) = A ∩ (B ∪ X) = (A ∩ B) ∪ (A ∩ X) = (A ∩ B) ∪ ϕ = A ∩ B.
Symmetrically B = A ∩ B. Hence **A = B**. The absorption identity is the engine — memorize it.

**Infinite families (JMI 2023 Q3, Q4):** for Aᵢ = {1, 2, …, i}, every positive integer eventually appears, so ∪Aᵢ = **Z⁺** (the union grows). For Aᵢ = {−i, i}, the union collects every nonzero integer, **Z − {0}**, but no single element survives in ALL sets, so ∩Aᵢ = **ϕ**. Union = "appears somewhere"; intersection = "appears everywhere".

## 4. Two-Set Counting & Survey Problems

The master formula: **n(A ∪ B) = n(A) + n(B) − n(A ∩ B)**. Rearranged, it answers every two-set survey:

| Want | Formula |
|---|---|
| Both | n(A) + n(B) − n(A ∪ B) |
| Exactly one ("only one game") | n(A) + n(B) − 2·n(A ∩ B) |
| Only A | n(A) − n(A ∩ B) |
| Neither | U − n(A ∪ B) |
| At least one | n(A ∪ B) |

**Worked example (CUET 2024 Q26):** 200 students; 120 football, 50 cricket, 30 both. Only football = 120 − 30 = 90; only cricket = 50 − 30 = 20; exactly one game = 90 + 20 = **110**. (The 200 is a decoy — 60 play nothing.)

**Worked example (JMI 2023 Q11):** 30 students take both Maths and Chemistry; these 30 are 10% of Maths and 12% of Chemistry. Maths = 30/0.10 = 300; Chemistry = 30/0.12 = 250. At least one = 300 + 250 − 30 = **520**.

**Worked example — matching drill (CUET 2025 Q17):** n(X) = 17, n(Y) = 23, n(X ∪ Y) = 38 → n(X ∩ Y) = 17 + 23 − 38 = **2**. n(X) = 28, n(Y) = 32, n(X ∩ Y) = 10 → union = **50**. Scaling a set element-wise (7X = {7x : x ∈ X} or Y/2) is a bijection, so counts don't change: n(7X) = **10**, n(Y/2) = **20**. Match: (A)-(IV), (B)-(III), (C)-(II), (D)-(I).

> **Remember:** Multiplying or dividing every element of a finite set by a nonzero constant preserves cardinality — distinct inputs give distinct outputs.

**Max/min overlap (NIMCET 2022 Q43):** 200 people, all like tea or coffee; 60% tea (120), 72% coffee (144). Let x = number liking both.
- **Maximum x:** the smaller set can sit entirely inside the larger → x ≤ min(120, 144) = **120**.
- **Minimum x:** the union cannot exceed the universe → x ≥ 120 + 144 − 200 = **64**.
So 64 ≤ x ≤ 120 and n − m = 120 − 64 = **56**.

General rule: **max(0, a + b − U) ≤ n(A ∩ B) ≤ min(a, b)**. If the problem says everyone likes at least one, the union is exactly U, which pins x = a + b − U; here the "either" phrasing still allows slack, so both bounds are live.

```mermaid
flowchart TD
  A["Survey counting problem"] --> B{"How many sets?"}
  B -->|two| C["n(A∪B) = nA + nB − n(A∩B)"]
  B -->|three| D["Inclusion–exclusion (Section 5)"]
  C --> E{"What is asked?"}
  E -->|"exactly one"| F["nA + nB − 2·both"]
  E -->|"neither"| G["U − union"]
  E -->|"max/min both"| H["min(a,b) and max(0, a+b−U)"]
```

## 5. Three Sets — Inclusion–Exclusion

**n(A∪B∪C) = ΣSingles − ΣPairs + Triple**, i.e. n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C).

Derived region formulas (draw the 7-region Venn once and these are obvious):
- **Exactly two** = ΣPairs − 3·Triple.
- **Exactly one** = ΣSingles − 2·ΣPairs + 3·Triple.
- **At least two** = ΣPairs − 2·Triple.

**Worked example (CUET 2026 Q21):** 100 students; only-M 15, only-S 12, only-P 8; P∩M 40, P∩S 20, M∩S 10; total P 65; find those taking none.
- Let x = all three. Physics-only = 65 − 40 − 20 + x = 8 → **x = 3**. (Subtracting both pair intersections removes the triple twice, so add it back once.)
- Pair-only regions: P∩M only = 40 − 3 = 37; P∩S only = 17; M∩S only = 7.
- Union = 15 + 12 + 8 + 37 + 17 + 7 + 3 = 99 → none = 100 − 99 = **1**.

> **Trap:** "40 offered Physics and Mathematics" INCLUDES the all-three students. "40 offered Physics and Mathematics ONLY" does not. Read the word "only" like your marks depend on it — because they do.

**Worked example — maximum all-three (NIMCET 2024 Q31):** 50 students; passed M 37, P 24, C 43; caps: M∩P ≤ 19, M∩C ≤ 29, P∩C ≤ 20. Maximize t = all three.
- Inclusion–exclusion with union ≤ 50: 37 + 24 + 43 − ΣPairs + t ≤ 50 → t ≤ ΣPairs − 54.
- ΣPairs is capped at 19 + 29 + 20 = 68 → t ≤ 68 − 54 = **14**, and 14 is achievable while respecting every cap. Answer: **14**.
- Method: push the pair intersections to their maximum allowed values; the triple grows with them.

**Counting integers with inclusion–exclusion (NIMCET 2025 Q18):** even integers between 99 and 999 that are multiples of neither 3 nor 5.
- Evens in 100–998: (998 − 100)/2 + 1 = **450**.
- Even multiples of 3 = multiples of 6: 102 … 996 → **150**. Even multiples of 5 = multiples of 10: 100 … 990 → **90**. Even multiples of 15 = multiples of 30: 120 … 990 → **30**.
- Answer: 450 − 150 − 90 + 30 = **240**.

> **Trick:** "Even and not divisible by 3 or 5" = count in the arithmetic progression of step 2, then remove steps 6 and 10, add back step 30. Count of multiples of d in [a, b] = ⌊b/d⌋ − ⌊(a−1)/d⌋.

## 6. Sets Defined by Conditions (Integer Solutions)

NIMCET loves sets like X = {(x, y) : equation, x, y ∈ Z}. The method: **bound the variables, enumerate the few survivors, then apply the second condition.**

**Worked example (NIMCET 2024 Q37):** X = {(x, y) : x² + 2y² = 3, x, y ∈ Z}, Y = {(x, y) : x > y}. Find |X ∩ Y|.
- 2y² ≤ 3 forces y ∈ {−1, 0, 1}; y = 0 gives x² = 3 (no integer x); y = ±1 gives x = ±1. So X = {(1,1), (1,−1), (−1,1), (−1,−1)}.
- x > y keeps only (1, −1) → |X ∩ Y| = **1**.

**Transcription flag (NIMCET 2024 Q24):** the recorded condition "x² − 2ʸ" is truncated in our PYQ source; the official key gives cardinality **2** for natural-number tuples. Treat the exact constant cautiously, but the method is standard: for each small y, check whether 2ʸ + c is a perfect square, and kill large y with a squeeze (2ʸ + c lies strictly between consecutive squares) or a modular test (squares are ≡ 0 or 1 mod 4, so e.g. 2ʸ + 2 ≡ 2 mod 4 is never a square for y ≥ 2). Bound → test → count.

## 7. The New Logic Unit (NIMCET 2026+)

NIMCET's revised unit is "Set Theory **and Logic**". You need connectives, truth tables, and equivalence laws — the same algebra as sets, with ∧ = ∩, ∨ = ∪, ¬ = complement.

| p | q | p ∧ q | p ∨ q | p ⇒ q | p ⇔ q |
|---|---|---|---|---|---|
| T | T | T | T | T | T |
| T | F | F | T | F | F |
| F | T | F | T | T | F |
| F | F | F | F | T | T |

Key facts: **p ⇒ q ≡ ¬p ∨ q**; it is false ONLY when p is true and q is false. **Contrapositive:** p ⇒ q ≡ ¬q ⇒ ¬p (always equivalent). Converse (q ⇒ p) and inverse (¬p ⇒ ¬q) are equivalent to each other but NOT to the original. **De Morgan:** ¬(p ∨ q) ≡ ¬p ∧ ¬q; ¬(p ∧ q) ≡ ¬p ∨ ¬q. A **tautology** is true in every row; a **contradiction** false in every row.

**Worked example — negation (NIMCET 2023 Q38):** negate ¬S ∨ (¬R ∧ S).
¬(¬S ∨ (¬R ∧ S)) = S ∧ ¬(¬R ∧ S) = S ∧ (R ∨ ¬S) = (S ∧ R) ∨ (S ∧ ¬S) = **S ∧ R**.
Notice the pattern: S ∧ (anything ∨ ¬S) collapses to S ∧ anything.

**Worked example — counting true rows (NIMCET 2026 Q7):** how many triples (p, q, r) make (¬p ∨ q) ⇒ r true?
- An implication fails only when the antecedent is true and r is false.
- ¬p ∨ q is false only at (p, q) = (T, F); so among the 4 rows with r = F, exactly 3 have a true antecedent → 3 failing rows.
- True rows = 8 − 3 = **5**.

> **Trick:** Never build the full 8-row table for "how many rows are true". Count the FALSE rows of the implication (antecedent true ∧ consequent false) and subtract from 2ⁿ. Antecedent ¬p ∨ q is true in 3 of 4 rows — that's the whole computation.

```mermaid
flowchart TD
  A["Evaluate (¬p ∨ q) ⇒ r"] --> B{"r true?"}
  B -->|yes| C["Implication TRUE<br/>(4 rows)"]
  B -->|no| D{"¬p ∨ q true?"}
  D -->|"yes (3 rows)"| E["FALSE row"]
  D -->|"no: p=T, q=F"| F["TRUE row (vacuous)"]
  C --> G["True count = 8 − 3 = 5"]
  E --> G
  F --> G
```

## Shortcut Tricks & Exam Hacks

1. **2ᵐ − 2ⁿ = N:** write N = 2ᵃ × odd → n = a, m = a + log₂(odd + 1). 112 = 2⁴·7 → (m, n) = (7, 4).
2. **Subset family:** 2ⁿ total, 2ⁿ − 1 proper, 2ⁿ − 2 non-empty proper, ⁿCₖ of size k. Venn regions for n sets = 2ⁿ.
3. **kⁿ counting:** for tuples of sets with membership constraints, count legal bit-patterns for ONE element, raise to n. (A∩B) ⊆ C ⊆ (A∪B) → 6ⁿ.
4. **Exactly one** = a + b − 2·both; **exactly two (3 sets)** = ΣPairs − 3·Triple; **none** = U − union.
5. **Overlap bounds:** max(0, a + b − U) ≤ both ≤ min(a, b). Max all-three = Σ(pair caps) − (ΣSingles − U) when positive.
6. **Multiples of d in [a, b]:** ⌊b/d⌋ − ⌊(a−1)/d⌋. Filter evens first, then I–E with LCMs (6, 10, 30).
7. **Expression equality:** test one boundary element (in C, outside A and B) or use an 8-region membership table instead of expanding.
8. **Nested braces:** count top-level commas only; {a, {a}} has 2 elements, not 3.
9. **Implication row counts:** false rows = (antecedent-true rows) with consequent false; p ⇒ q ≡ ¬p ∨ q; contrapositive ¬q ⇒ ¬p is the ONLY guaranteed equivalent form.
10. **Negation simplification:** push ¬ inward with De Morgan, then collapse S ∧ ¬S = false, S ∨ ¬S = true.

## FAQ — PYQ Patterns

### Q: How do I solve power-set equations like |P(A)| − |P(B)| = 112?
Convert to 2ᵐ − 2ⁿ = 112, factor 112 = 2⁴(2³ − 1), read off n = 4, m = 7, then test each option. NIMCET 2022 Q24 asked exactly this ("choose the wrong option").

### Q: How do I find the maximum and minimum number who like both?
Max = min of the two set sizes; min = a + b − U (floored at 0). Tea 120, coffee 144, U = 200 → 64 ≤ x ≤ 120, difference 56. NIMCET 2022 Q43.

### Q: If A ∩ X = B ∩ X = ϕ and A ∪ X = B ∪ X, what can I conclude?
A = B. Use absorption: A = A ∩ (A ∪ X) = A ∩ (B ∪ X) = A ∩ B, and symmetrically B = A ∩ B. NIMCET 2023 Q16.

### Q: How do I negate and simplify a compound statement like ¬S ∨ (¬R ∧ S)?
De Morgan inward: S ∧ (R ∨ ¬S) = (S ∧ R) ∨ (S ∧ ¬S) = S ∧ R. NIMCET 2023 Q38 — logic is now an official NIMCET unit.

### Q: How do I count natural/integer solution tuples of a Diophantine set condition?
Bound one variable, enumerate survivors, apply the extra condition. x² + 2y² = 3 gives (±1, ±1); x > y keeps only (1, −1) → 1 element (NIMCET 2024 Q37). The related NIMCET 2024 Q24 has a truncated condition in our record (key: cardinality 2) — use square-squeezing and mod-4 tests for such equations.

### Q: How do I maximize the number who passed all three subjects given pair caps?
Inclusion–exclusion with union ≤ total: t ≤ ΣPairs − (ΣSingles − U) = 68 − 54 = 14. NIMCET 2024 Q31.

### Q: How many evens in a range avoid multiples of 3 and 5?
Count evens (450), subtract multiples of 6 (150) and 10 (90), add back multiples of 30 (30) → 240. NIMCET 2025 Q18.

### Q: Which expression is NOT equal to (A Δ B) ∩ C, and how do I simplify union-of-intersection expressions?
(A ∩ B)ᶜ ∩ C — it wrongly includes elements of C in neither A nor B. Δ means "exactly one of". NIMCET 2026 Q1. For simplification, factor common sets and use distributivity: (A∩B′) ∪ (A∩B) ∪ (A′∩B′) = A ∪ (A′∩B′) = A ∪ B′ (JMI 2023 Q8).

### Q: How many regions does a 5-set Venn diagram have? How many set-tuples satisfy (A∩B) ⊆ C ⊆ (A∪B)?
Regions: 2⁵ = 32 (NIMCET 2026 Q4). Tuples: count per-element bit patterns — 6 legal patterns → 6ⁿ (NIMCET 2026 Q6).

### Q: How many rows make (¬p ∨ q) ⇒ r true?
Count false rows: r false and antecedent true happens in 3 rows → 8 − 3 = 5 true. NIMCET 2026 Q7.

### Q: How do I handle "only one game", percentage enrolments, and match-the-column surveys?
Exactly one = a + b − 2·both (CUET 2024 Q26: 110). Percentages: both = 10% of M = 12% of C → M = 300, C = 250, union 520 (JMI 2023 Q11). Matching: standard formulas plus "scaling preserves count" (CUET 2025 Q17). Three-set "none" problems: solve for the triple from the 'only' region, then sum all 7 regions (CUET 2026 Q21: answer 1).

### Q: How do I count elements of nested sets, infinite unions, and Cartesian products?
Top-level commas only: P({ϕ, a, {a}, {{a}}}) = 2⁴ = 16 (JMI 2023 Q1); cardinalities 1, 1, 2, 3 (JMI 2023 Q2). ∪{1..i} = Z⁺ (JMI 2023 Q3); ∪{−i, i} = Z − {0}, ∩ = ϕ (JMI 2023 Q4). |A × B| = 3 × 2 = 6 (JMI 2025 Q32); subsets of 5 elements = 32 (JMI 2025 Q31); |P(A)| = 2ⁿ (JMI 2025 Q70). Which set is infinite? Unbounded condition — the odd naturals (CUET 2025 Q19).

## Quick Revision Sheet

- n(A∪B) = nA + nB − n(A∩B); neither = U − union; exactly one = nA + nB − 2·both.
- 3 sets: union = ΣS − ΣP + T; exactly two = ΣP − 3T; exactly one = ΣS − 2ΣP + 3T; at least two = ΣP − 2T.
- Overlap: max(0, a + b − U) ≤ both ≤ min(a, b).
- Subsets 2ⁿ; proper 2ⁿ − 1; non-empty proper 2ⁿ − 2; size-k ⁿCₖ; Venn regions 2ⁿ; |A × B| = |A||B|.
- 2ᵐ − 2ⁿ = N → factor N = 2ᵃ·odd.
- Per-element bit counting: legal patterns k → answer kⁿ ((A∩B) ⊆ C ⊆ (A∪B) → 6ⁿ).
- De Morgan: (A∪B)′ = A′∩B′; absorption A ∩ (A ∪ X) = A; A Δ B = exactly one of A, B.
- Multiples of d in [a,b]: ⌊b/d⌋ − ⌊(a−1)/d⌋; I–E with LCM steps.
- Squares mod 4 are 0 or 1 — kills most x² = 2ʸ + c cases.
- p ⇒ q ≡ ¬p ∨ q ≡ ¬q ⇒ ¬p (contrapositive); false only T ⇒ F.
- Tautology = all rows true; count false rows of implications, subtract from 2ⁿ.
- ¬(p ∨ q) = ¬p ∧ ¬q; S ∧ (R ∨ ¬S) = S ∧ R.