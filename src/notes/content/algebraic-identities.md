Algebraic identities are the manipulation toolkit behind every algebra question in these exams: expanding, factorising, and evaluating expressions without brute-force computation. CUET PG explicitly tests Class-X-level identities (2 direct PYQs in our record: the x + 1/x chain and the cube-root conjugate trick), JMI's Class X syllabus lists polynomials and expansions, and NIMCET's algebra unit silently relies on them inside quadratics, progressions, and binomial questions. The two recorded PYQs look exotic — x²⁵⁶ + 1/x²⁵⁶ and cube roots of 2 + √3 — but both dissolve in under a minute with the right identity. This note teaches the full identity set, the two starred exam tricks, and the conditional-identity family (a + b + c = 0) that competitive papers love.

## 1. The Core Expansion Identities

An **identity** is true for ALL values of the variables (unlike an equation, true only for some). These are the atoms everything else is built from:

| Identity | Name / use |
|---|---|
| (a + b)² = a² + 2ab + b² | square of sum |
| (a − b)² = a² − 2ab + b² | square of difference |
| a² − b² = (a − b)(a + b) | difference of squares |
| (a + b + c)² = a² + b² + c² + 2(ab + bc + ca) | trinomial square |
| (a + b)³ = a³ + b³ + 3ab(a + b) | cube of sum (grouped form) |
| (a − b)³ = a³ − b³ − 3ab(a − b) | cube of difference |
| a³ + b³ = (a + b)(a² − ab + b²) | sum of cubes |
| a³ − b³ = (a − b)(a² + ab + b²) | difference of cubes |

The **grouped cube forms** (a + b)³ = a³ + b³ + 3ab(a + b) are the exam versions — they isolate a³ + b³ and expose the "sum and product" structure. Compare: expanding (a + b)³ as a³ + 3a²b + 3ab² + b³ is correct but rarely useful.

**Worked example — numeric evaluation:** 103³ without multiplication grind: (100 + 3)³ = 100³ + 3³ + 3·100·3·(103) = 1000000 + 27 + 92700 = **1092727**. The grouped form turns cubing into one small product.

**Worked example — difference of squares chains:** 2⁶⁴ − 1 = (2³² − 1)(2³² + 1) = (2¹⁶ − 1)(2¹⁶ + 1)(2³² + 1) = … — repeated a² − b² peels powers of 2 down to (2 − 1)(2 + 1)(2² + 1)(2⁴ + 1)… This is the standard "factorise/simplify a huge power" pattern: look for a difference of squares FIRST.

**Worked example — trinomial square:** if a + b + c = 9 and ab + bc + ca = 26, then a² + b² + c² = (a+b+c)² − 2(ab+bc+ca) = 81 − 52 = **29**. Every "given sum and pairwise products" question is this one line.

> **Remember:** (a + b + c)² and a² + b² + c² differ by exactly 2(ab + bc + ca). Questions constantly give you two of the three quantities and ask for the third.

## 2. The Star Identity: a³ + b³ + c³ − 3abc

**a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).**

Memorise the shape: a linear factor times a symmetric quadratic. Two consequences do all the exam work:

**Consequence 1 — the zero-sum shortcut:** if **a + b + c = 0**, then **a³ + b³ + c³ = 3abc**. Whenever a question's numbers add to zero, cube-summing collapses to a product.

**Worked example:** (−12)³ + 7³ + 5³. Check: −12 + 7 + 5 = 0 → answer = 3(−12)(7)(5) = **−1260**. No cubing at all.

**Worked example:** (x − y)³ + (y − z)³ + (z − x)³. The three bases sum to 0 → equals **3(x − y)(y − z)(z − x)**. This exact expression is a competitive-exam perennial.

**Consequence 2 — the sum-of-squares form:** a² + b² + c² − ab − bc − ca = ½[(a − b)² + (b − c)² + (c − a)²] ≥ 0, with equality iff a = b = c. So for positive reals, a³ + b³ + c³ ≥ 3abc (the AM–GM inequality for three numbers in disguise), and a³ + b³ + c³ = 3abc happens iff a + b + c = 0 OR a = b = c.

**Worked example:** if a = 2025, b = 2026, c = 2027, evaluate a³ + b³ + c³ − 3abc.
- a + b + c = 6078; the quadratic factor = ½[(−1)² + (−1)² + 2²] = ½(6) = 3.
- Answer: 6078 × 3 = **18234**. Consecutive integers make the differences trivial — that's why exams choose them.

```mermaid
flowchart TD
  A["See a³ + b³ + c³ − 3abc"] --> B{"a + b + c = 0?"}
  B -->|yes| C["a³ + b³ + c³ = 3abc"]
  B -->|no| D{"a = b = c?"}
  D -->|yes| E["Expression = 0"]
  D -->|no| F["(a+b+c) × ½Σ(a−b)²"]
  F --> G["Consecutive/near-equal values:<br/>differences are tiny — compute fast"]
```

> **Trick:** Before expanding ANY cube-sum, add the bases. Sum zero → 3abc, done in 10 seconds. The classic setups are (−12, 7, 5), (x−y, y−z, z−x), and arithmetic-progressions like (n−1, n, n+1) where you should first re-centre.

## 3. The x + 1/x Chain — Squaring Ladders

If **x + 1/x = k**, squaring and cubing generate every higher symmetric power:

| Want | Formula | From |
|---|---|---|
| x² + 1/x² | k² − 2 | square once |
| x³ + 1/x³ | k³ − 3k | cube (grouped form) |
| x⁴ + 1/x⁴ | (k² − 2)² − 2 | square twice |
| x⁵ + 1/x⁵ | (x²+1/x²)(x³+1/x³) − k | multiply and subtract |
| x − 1/x | ±√(k² − 4) | (x−1/x)² = (x+1/x)² − 4 |

Mirror rules for **x − 1/x = m**: x² + 1/x² = m² + 2; x³ − 1/x³ = m³ + 3m. Note the sign flips: plus-chains subtract, minus-chains add.

**Worked example:** x + 1/x = 3 → x² + 1/x² = 7 → x⁴ + 1/x⁴ = 47 → x³ + 1/x³ = 27 − 9 = 18 → x⁵ + 1/x⁵ = 7 × 18 − 3 = **123**. Each rung is one squaring or one product — a ladder, never a binomial expansion.

**The degenerate case — the actual CUET trick (CUET 2024 Q42):** x² + 1/x² = 2; find x²⁵⁶ + 1/x²⁵⁶.
- x² + 1/x² = 2 → x² + 1/x² − 2 = 0 → (x − 1/x)² = 0 → x = 1/x → x² = 1 (x = ±1).
- Then EVERY even power of x is 1: x²⁵⁶ + 1/x²⁵⁶ = 1 + 1 = **2**.
- Why it works: for real x, x² + 1/x² ≥ 2 by AM–GM, with equality ONLY at x² = 1. The value 2 is the minimum, and minima pin the variable.

> **Trap:** A huge exponent (256, 1024, …) is a signal, not a computation. Either the base collapses to ±1 (as here), or a cyclicity applies (powers of i, ω). If x² + 1/x² = 2, don't climb the ladder — recognise x = ±1 immediately. Similarly x + 1/x = 2 ⇒ x = 1 and x + 1/x = −2 ⇒ x = −1.

```mermaid
flowchart LR
  A["x + 1/x = k"] -->|"square − 2"| B["x² + 1/x² = k² − 2"]
  B -->|"square − 2"| C["x⁴ + 1/x⁴"]
  A -->|"cube − 3k"| D["x³ + 1/x³ = k³ − 3k"]
  B --> E["x⁵: (x²)(x³) − k"]
  D --> E
  B -->|"value = 2?"| F["x = ±1: all even powers = 1"]
```

## 4. Cube Roots of Conjugate Surds

The second starred trick. Expressions like x = (2 + √3)^(1/3) + (2 − √3)^(1/3) look terrifying, but **conjugate surds multiply to a rational**: (2 + √3)(2 − √3) = 4 − 3 = 1. So the two cube roots are reciprocals!

**The machine:** set t = (2 + √3)^(1/3); then 1/t = (2 − √3)^(1/3), and x = t + 1/t. Cube using the grouped identity:
x³ = t³ + 1/t³ + 3(t + 1/t) = (2 + √3) + (2 − √3) + 3x = 4 + 3x.

**Worked example (CUET 2025 Q24):** x = (2+√3)^(1/3) + (2+√3)^(−1/3) satisfies x³ − 3x + k = 0; find k.
- The negative exponent IS the reciprocal: x = t + 1/t with t³ = 2 + √3, 1/t³ = 2 − √3.
- x³ = t³ + 1/t³ + 3x = 4 + 3x → x³ − 3x − 4 = 0. Compare with x³ − 3x + k = 0 → **k = −4**.

**General recipe:** for x = (a + √b)^(1/3) + (a − √b)^(1/3) with a² − b = 1 (so the pieces are reciprocal): x³ = 2a + 3x, i.e. **x³ − 3x − 2a = 0**. If a² − b = c ≠ 1, the product of the cube roots is c^(1/3) = p, and x³ = 2a + 3p·x — same method, keep the product symbolic.

> **Trick:** Whenever you see conjugate surds (a ± √b), compute their product FIRST. Product 1 → reciprocal pair → t + 1/t machinery. This also powers simplifications like √(3 + 2√2) = √2 + 1 (since (√2 + 1)² = 3 + 2√2) — nested-radical denesting is the same conjugate idea.

**Worked example — denesting:** √(7 − 4√3): seek (a − b)² = 7 − 4√3 with a² + b² = 7, 2ab = 4√3 → a = 2, b = √3 → **2 − √3** (positive since 2 > √3). Cube-root questions and nested radicals share this DNA.

## 5. Conditional Identities & Symmetric Evaluation

When a condition like a + b + c = 0 is given, a whole family of simplifications unlocks:

- a³ + b³ + c³ = 3abc (Section 2).
- a² + b² + c² = −2(ab + bc + ca) (from the trinomial square = 0).
- a²/(bc) + b²/(ca) + c²/(ab) = (a³ + b³ + c³)/(abc) = **3**.
- (a² + b² + c²)/(ab + bc + ca) = **−2** (when the denominator ≠ 0).
- a(b + c) + b(c + a) + c(a + b) = 2(ab + bc + ca) = −(a² + b² + c²).

**Worked example:** if a + b + c = 0, evaluate (a² + b² + c²)/(a² − bc).
- a² − bc: since b + c = −a, bc stays; note a² − bc = a² − bc, and b² + c² = (b+c)² − 2bc = a² − 2bc, so a² + b² + c² = 2a² − 2bc = 2(a² − bc).
- Ratio = **2**. Technique: eliminate one variable using the condition (c = −a − b) or express everything via a² and bc — both routes are short.

**Worked example — the reciprocal condition:** if x + y + z = 0, show x²/(yz) + y²/(zx) + z²/(xy) = 3. Common denominator xyz gives (x³ + y³ + z³)/(xyz) = 3xyz/(xyz) = 3. One identity, one line.

**Substitution sanity check:** for symmetric conditional problems, plug a concrete triple satisfying the condition — e.g. (1, 1, −2) — into the expression and the options. If the expression is constant (as exam options assume), one triple identifies the answer. (1,1,−2): a³+b³+c³ = 1+1−8 = −6 = 3(1)(1)(−2) ✓. This is a legitimate MCQ elimination weapon, not a proof.

## 6. Factorisation Patterns Beyond the Basics

Three more patterns complete the exam-level factorisation kit:

**x⁴ + x² + 1:** add and subtract x²: x⁴ + 2x² + 1 − x² = (x² + 1)² − x² = **(x² + x + 1)(x² − x + 1)**. The "complete the square, then difference of squares" move generalises: since (x² + 2)² = x⁴ + 4x² + 4, we get x⁴ + 4 = (x² + 2)² − (2x)² = (x² + 2x + 2)(x² − 2x + 2).

**Sophie Germain identity:** **a⁴ + 4b⁴ = (a² + 2b² + 2ab)(a² + 2b² − 2ab)** — same completing-the-square trick. Classic application: n⁴ + 4 is composite for n > 1, and 4⁵⁴⁵ + 5⁵⁴⁵-style divisibility puzzles reduce to it in disguise.

**Sum/difference of odd powers:** aⁿ + bⁿ is divisible by a + b for odd n; aⁿ − bⁿ is always divisible by a − b (and by a + b for even n). E.g. x⁵ + 1 = (x + 1)(x⁴ − x³ + x² − x + 1). This underlies remainder questions: 7¹⁰³ + 1 is divisible by 8 since 7 + 1 = 8 and 103 is odd.

**Worked example — simplify a rational monster:** (a³ + b³)/(a² − ab + b²) = a + b directly from the sum-of-cubes factorisation. So (2.7³ + 1.3³)/(2.7² − 2.7×1.3 + 1.3²) = 2.7 + 1.3 = **4**. Decimal-heavy fraction questions are ALWAYS a factored identity in disguise — match the denominator to a² ± ab + b² or (a ± b)² and cancel.

**Worked example — evaluate with (a+b+c):** if a + b + c = 6 and a² + b² + c² = 14, find ab + bc + ca: (36 − 14)/2 = **11**. And a³ + b³ + c³ − 3abc = 6 × (14 − 11) = **18**. Two identities chained — the standard two-step.

```mermaid
flowchart TD
  A["Factorisation problem"] --> B{"Shape?"}
  B -->|"two terms, even powers"| C["Difference of squares a² − b²"]
  B -->|"two cubes"| D["a³ ± b³ formulas"]
  B -->|"three cubes − 3abc"| E["(a+b+c)(a²+b²+c²−ab−bc−ca)"]
  B -->|"x⁴ + x² + 1 or a⁴ + 4b⁴"| F["Complete the square,<br/>then difference of squares"]
  B -->|"decimal fraction"| G["Match denominator to a factor,<br/>cancel to a ± b"]
```

## 7. Exam Strategy for Identity Questions

1. **Read the target, not the expression.** Asked for x²⁵⁶ + 1/x²⁵⁶? Expect collapse (±1) or cyclicity — not 256 squarings. Asked for a numeric cube-sum? Add the bases first.
2. **Count degrees.** In "find k" problems like x³ − 3x + k = 0, build the monic polynomial the expression satisfies and compare coefficients term by term.
3. **Verify with one substitution.** After deriving an identity-based answer, plug a small legal value (x = 1, or (a,b,c) = (1,1,−2)) to catch sign slips.
4. **Sign discipline in chains:** x + 1/x = k ⇒ x² + 1/x² = k² − 2 (subtract); x − 1/x = m ⇒ x² + 1/x² = m² + 2 (add). Mixing these is the most common error.

## Shortcut Tricks & Exam Hacks

1. **a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc.** Add the bases before touching any cube. (x−y)³ + (y−z)³ + (z−x)³ = 3(x−y)(y−z)(z−x).
2. **a³ + b³ + c³ − 3abc = (a+b+c)·½[(a−b)² + (b−c)² + (c−a)²].** Consecutive integers → quadratic factor is 3.
3. **x + 1/x ladder:** k → k² − 2 → (k²−2)² − 2; cube rung k³ − 3k; fifth rung (x²)(x³) − k. Minus version flips the ±2 and ±3m signs.
4. **x² + 1/x² = 2 ⇒ x = ±1** (AM–GM equality) — all even powers equal 1, so any tower like x²⁵⁶ + 1/x²⁵⁶ = 2 instantly.
5. **Conjugate surds: multiply first.** (2+√3)(2−√3) = 1 → cube roots are reciprocals → x = t + 1/t → x³ − 3x = t³ + 1/t³ = 2a.
6. **x⁴ + x² + 1 = (x²+x+1)(x²−x+1); a⁴ + 4b⁴ = (a²+2ab+2b²)(a²−2ab+2b²)** — complete the square, then a² − b².
7. **Decimal fractions:** (a³+b³)/(a²−ab+b²) = a + b; (a³−b³)/(a²+ab+b²) = a − b; (a²−b²)/(a−b) = a + b.
8. **Divisibility:** a − b | aⁿ − bⁿ always; a + b | aⁿ + bⁿ for odd n; a + b | aⁿ − bⁿ for even n.
9. **Two-of-three rule:** (a+b+c)², a²+b²+c², ab+bc+ca — any two give the third.
10. **MCQ elimination:** substitute a concrete legal triple/value into expression and options; constants must match.
11. **Nested radicals:** √(a ± 2√b) = √m ± √n where m + n = a, mn = b.
12. **Grouped cubes for mental arithmetic:** 103³ = 100³ + 3³ + 3·100·3·103.

## FAQ — PYQ Patterns

### Q: If x² + 1/x² = 2, how do I evaluate a gigantic power like x²⁵⁶ + 1/x²⁵⁶?
Recognise the AM–GM equality case: (x − 1/x)² = 0 → x² = 1 → every even power is 1 → answer 2. Asked in CUET 2024 Q42. The huge exponent is a hint to look for collapse, not to iterate the squaring ladder.

### Q: How do I handle x = (2+√3)^(1/3) + (2+√3)^(−1/3) and find k in x³ − 3x + k = 0?
The conjugate product (2+√3)(2−√3) = 1 makes the two cube roots reciprocals: x = t + 1/t. Cube: x³ = t³ + 1/t³ + 3x = 4 + 3x → x³ − 3x − 4 = 0 → k = −4. Asked in CUET 2025 Q24. General form: x³ − 3x − 2a = 0 when the surd pair is a ± √(a²−1).

### Q: What do I do when a question gives a + b + c = 0 (standard competitive pattern)?
Use the conditional family: a³ + b³ + c³ = 3abc; a² + b² + c² = −2(ab+bc+ca); Σa²/(bc) = 3. These follow from the star identity and the trinomial square — no exam citation needed, they are the standard toolkit underlying Class-X polynomial questions in CUET and JMI.

### Q: How do I climb from x + 1/x = k to higher powers (standard pattern)?
Square for the 2nd rung (k² − 2), cube for the 3rd (k³ − 3k), square again for the 4th, multiply rungs 2×3 and subtract k for the 5th. For x − 1/x, flip the correction signs. This ladder is the general method behind the CUET 2024 power question's family.

### Q: How do I simplify decimal-heavy fractions or factorise x⁴ + x² + 1 (standard pattern)?
Match the denominator to an identity factor: (a³+b³)/(a²−ab+b²) = a + b. For x⁴ + x² + 1, add/subtract x² to get (x²+1)² − x² = (x²+x+1)(x²−x+1); the same move gives Sophie Germain a⁴ + 4b⁴. These are the factorisation staples of the CUET/JMI Class-X polynomials syllabus.

## Quick Revision Sheet

- (a ± b)² = a² ± 2ab + b²; a² − b² = (a−b)(a+b); (a+b+c)² = Σa² + 2Σab.
- (a + b)³ = a³ + b³ + 3ab(a+b); a³ ± b³ = (a ± b)(a² ∓ ab + b²).
- a³ + b³ + c³ − 3abc = (a+b+c)(a²+b²+c²−ab−bc−ca) = (a+b+c)·½Σ(a−b)².
- a + b + c = 0 ⇒ a³+b³+c³ = 3abc; Σa² = −2Σab; Σa²/(bc) = 3.
- a = b = c ⇒ a³+b³+c³ − 3abc = 0; for positives, a³+b³+c³ ≥ 3abc (AM–GM).
- x + 1/x = k: x²+1/x² = k²−2; x³+1/x³ = k³−3k; x⁴+1/x⁴ = (k²−2)²−2; x⁵+1/x⁵ = (x²rung)(x³rung) − k.
- x − 1/x = m: x²+1/x² = m²+2; x³−1/x³ = m³+3m; (x−1/x)² = (x+1/x)² − 4.
- x² + 1/x² = 2 ⇒ x = ±1 ⇒ all even powers 1; x + 1/x = ±2 ⇒ x = ±1.
- Conjugate surds: (a+√b)(a−√b) = a²−b; product 1 → reciprocal cube roots → x³ − 3x = 2a.
- x⁴ + x² + 1 = (x²+x+1)(x²−x+1); a⁴ + 4b⁴ = (a²+2ab+2b²)(a²−2ab+2b²).
- a−b divides aⁿ−bⁿ; a+b divides aⁿ+bⁿ (n odd) and aⁿ−bⁿ (n even).
- (a³±b³)/(a²∓ab+b²) = a ± b — decimal fractions cancel instantly.
- √(a ± 2√b) = √m ± √n with m+n = a, mn = b.
- Strategy: add bases before cubing; huge exponent ⇒ collapse/cyclicity; verify with one substitution.