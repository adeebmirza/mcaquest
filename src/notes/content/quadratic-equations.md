Quadratic equations are the workhorse of MCA entrance algebra: 17 real PYQs in our record (NIMCET 8, JMI 6, CUET 3), and NIMCET's 2026 syllabus explicitly names "symmetric functions of roots" — exactly the α + β / αβ machinery that dominates its hardest questions. JMI asks one-line basics (sum of roots, repeated roots, the fundamental theorem of algebra), CUET asks discriminant ranges and sign analysis, and NIMCET asks root transformations, power-sum recurrences, and modulus equations. This note covers every one of those patterns with full working, plus the common-root condition and the "both roots greater than k" checklist that complete the standard toolkit.

## 1. Roots, Factorisation & the Basic Facts

A quadratic is ax² + bx + c = 0 with a ≠ 0. Roots come from factorisation or the formula **x = (−b ± √(b² − 4ac))/(2a)**.

**Worked example (JMI 2025 Q63):** x² − 4x + 4 = 0 → (x − 2)² = 0 → roots **2, 2** (a repeated root, not two different roots).

**Vieta's formulas** — if α, β are the roots: **α + β = −b/a** (JMI 2025 Q62) and **αβ = c/a**. Conversely, the equation with roots α, β is **x² − (sum)x + (product) = 0**. These two lines solve more exam questions than the quadratic formula itself.

**Factor-theorem shortcut (CUET 2025 Q23):** (x − 1) is a factor of 2x² − 5x + k → x = 1 satisfies it: 2 − 5 + k = 0 → **k = 3**. "x − r is a factor" ⟺ "r is a root" — substitute, don't factor.

**Fundamental theorem of algebra (JMI 2025 Q35):** every non-constant polynomial equation has **at least one complex root** (counting multiplicity, a degree-n polynomial has exactly n complex roots). Real coefficients force non-real roots to occur in conjugate pairs — so an odd-degree real polynomial always has a real root.

> **Remember:** "Sum = −b/a, product = c/a" — sign errors here are the #1 marks-lost cause. For x² + ax + b: sum = −a, product = +b.

## 2. Discriminant & Nature of Roots

**D = b² − 4ac** decides everything:

| D | Roots | Graph of y = ax² + bx + c |
|---|---|---|
| D > 0 | two distinct real roots | cuts x-axis twice |
| D = 0 | equal real roots (−b/2a) | touches x-axis |
| D < 0 | conjugate complex pair | never meets x-axis |
| D ≥ 0 | real (the exam's usual wording) | touches or cuts |

Also: D a perfect square (with rational a, b, c) ⇒ rational roots; a > 0 and D < 0 ⇒ ax² + bx + c > 0 for ALL x.

**Worked example (CUET 2024 Q23):** x² + 4x + α² − 3α = 0 has real roots; find α.
- D ≥ 0: 16 − 4(α² − 3α) ≥ 0 → α² − 3α − 4 ≤ 0 → (α − 4)(α + 1) ≤ 0.
- A upward parabola in α is ≤ 0 BETWEEN its roots → **α ∈ [−1, 4]**.

> **Trap:** "Real roots" means D ≥ 0 (equal allowed); "distinct real roots" means D > 0. And when the parameter inequality flips to ≤ 0, the answer is the CLOSED INTERVAL between roots, not the outside. Options deliberately offer both.

```mermaid
flowchart TD
  A["ax² + bx + c = 0"] --> B["Compute D = b² − 4ac"]
  B --> C{"Sign of D?"}
  C -->|"D > 0"| D["Two distinct real roots"]
  C -->|"D = 0"| E["Equal roots at x = −b/2a"]
  C -->|"D < 0"| F["Complex conjugate pair"]
  D --> G{"D a perfect square?"}
  G -->|yes| H["Rational roots — factorisable"]
  G -->|no| I["Irrational conjugate pair"]
```

**Extremum fact:** ax² + bx + c has its vertex at x = −b/2a with value **−D/4a** — minimum if a > 0, maximum if a < 0. Used constantly in modulus-graph questions below.

## 3. Symmetric Functions & Power Sums of Roots

Any symmetric expression in α, β reduces to s = α + β and p = αβ:
- α² + β² = s² − 2p
- α³ + β³ = s³ − 3ps
- α⁴ + β⁴ = (s² − 2p)² − 2p²
- (α − β)² = s² − 4p = D/a²
- α/β + β/α = (s² − 2p)/p

**Worked example — trig roots (NIMCET 2022 Q11):** roots of x² + px + q = 0 are tan 30° and tan 15°. Then s = −p, product = q, and
tan 45° = tan(30° + 15°) = (tan30° + tan15°)/(1 − tan30°tan15°) = −p/(1 − q) = 1 → −p = 1 − q → p = q − 1.
So 2 + p − q = 2 + (q − 1) − q = **1**. The addition formula bridges Vieta and trigonometry.

**Worked example — ratio inequality (JMI 2023 Q15):** roots of 2x² + 6x + a = 0 with α/β + β/α < 2.
- s = −3, p = a/2 → α² + β² = 9 − a. So α/β + β/α = (9 − a)/(a/2) = 18/a − 2 < 2 → 18/a < 4.
- Case a < 0: 18/a is negative < 4 ✓ always. Case a > 0: multiply safely → 18 < 4a → a > 9/2.
- Answer: **a < 0 or a > 9/2**.

> **Trap:** Never multiply an inequality by a parameter of unknown sign. Split into a > 0 and a < 0 cases — JMI's options include "a > 9/2" alone precisely to catch students who forgot negative a.

**Power-sum recurrence (the NIMCET machine):** let Aₙ = αⁿ + βⁿ. Since α satisfies α² = −(b/a)α − c/a (same for β), multiplying by αⁿ⁻¹ and adding gives a linear recurrence for Aₙ.

**Worked example (NIMCET 2022 Q32):** roots of x² − x − 1 = 0, Aₙ = αⁿ + βⁿ. Here α² = α + 1, so αⁿ⁺¹ = αⁿ + αⁿ⁻¹, likewise β → **Aₙ₊₁ = Aₙ + Aₙ₋₁** (Fibonacci!). AM of Aₙ₋₁ and Aₙ = (Aₙ₋₁ + Aₙ)/2 = **(1/2)Aₙ₊₁**.

**Worked example (NIMCET 2025 Q14):** x + y = 1, x² + y² = 2, A = x⁵ + y⁵, N = number of solution pairs; find AN.
- xy = ((x+y)² − (x²+y²))/2 = (1 − 2)/2 = −1/2.
- sₙ = (x+y)sₙ₋₁ − xy·sₙ₋₂ = sₙ₋₁ + ½sₙ₋₂. s₁ = 1, s₂ = 2 → s₃ = 5/2, s₄ = 7/2, s₅ = 7/2 + 5/4 = **19/4**.
- x, y are the two roots of t² − t − ½ = 0 (D = 3 > 0, distinct), so the ordered pairs are (x,y) and (y,x): N = 2. AN = (19/4)(2) = **19/2**.

> **Trick:** For xⁿ + yⁿ with known x + y and xy, NEVER expand binomials — run the recurrence sₙ = s·sₙ₋₁ − p·sₙ₋₂. Five terms take 30 seconds.

## 4. Transforming Roots — Building New Equations

Two methods, and knowing which to use saves minutes:

**Method A — substitution (best when the new root is a fractional-linear function of the old).** If y = (x + 2)/(x − 1), invert: x = (y + 2)/(y − 1), substitute into the original equation, clear denominators.

**Worked example (NIMCET 2026 Q22):** roots of ax² + bx + c = 0 are α, β; find the equation with roots (α+2)/(α−1), (β+2)/(β−1).
- y = (x+2)/(x−1) → x = (y+2)/(y−1). Substitute: a(y+2)² + b(y+2)(y−1) + c(y−1)² = 0.
- Expand: y²(a + b + c) + y(4a + b − 2c) + (4a − 2b + c) = 0.
- Answer: **(a+b+c)x² + (4a+b−2c)x + (4a−2b+c) = 0**.
- Sanity checks: coefficient of y² = f(1) = a + b + c; constant = value tied to f(−2) = 4a − 2b + c. The given conditions a+b+c ≠ 0 and 4a−2b+c ≠ 0 keep it genuinely quadratic with nonzero roots.

**Method B — Vieta on the new roots (best for symmetric messes).** Compute new sum and new product from s, p, then write x² − Sx + P = 0.

**Worked example (NIMCET 2025 Q39):** roots of x² + ax + b = 0 are α, β (ab ≠ 0); build the equation with roots 1/(α³ + α), 1/(β³ + β).
- s = −a, p = b. Note α³ + α = α(α² + 1).
- New product P = 1/[αβ(α²+1)(β²+1)] = 1/[b((αβ)² + α² + β² + 1)] = 1/[b(b² + a² − 2b + 1)].
- New sum S = [(α³+β³) + (α+β)]/[(α³+α)(β³+β)]. Numerator: (s³ − 3ps) + s = −a³ + 3ab − a = −(a³ + a − 3ab).
- x² − Sx + P = 0; multiply through by b(b² + 1 + a² − 2b): **b(b²+1+a²−2b)x² + (a³+a−3ab)x + 1 = 0**.

> **Trick:** Reciprocal roots ⇒ reverse the coefficients: ax² + bx + c = 0 has root-reciprocals satisfying cx² + bx + a = 0. Shift roots by k ⇒ replace x by x − k. Scale roots by k ⇒ replace x by x/k. These three cover most transformation MCQs in one line.

```mermaid
flowchart TD
  A["Equation with transformed roots"] --> B{"Transformation type?"}
  B -->|"reciprocal 1/α"| C["Reverse coefficients:<br/>cx² + bx + a = 0"]
  B -->|"shift α + k"| D["Replace x by x − k"]
  B -->|"scale kα"| E["Replace x by x/k"]
  B -->|"(α+p)/(α+q) form"| F["Invert y = (x+p)/(x+q),<br/>substitute, clear denominators"]
  B -->|"symmetric mess"| G["Compute new S and P via Vieta,<br/>write x² − Sx + P = 0"]
```

## 5. Common Roots

**Exactly one common root:** subtract the two equations (after matching x² coefficients) — the difference is LINEAR, giving the common root directly.

**Worked example (JMI 2024 Q8):** x² + ax + b = 0 and x² + bx + a = 0 (a ≠ b) share exactly one root. Subtract: (a − b)x + (b − a) = 0 → x = 1. Substitute: 1 + a + b = 0 → **a + b = −1**.

**The general condition** for a₁x² + b₁x + c₁ = 0 and a₂x² + b₂x + c₂ = 0 to share a root:
**(c₁a₂ − c₂a₁)² = (a₁b₂ − a₂b₁)(b₁c₂ − b₂c₁)**.
(Both roots common ⟺ a₁/a₂ = b₁/b₂ = c₁/c₂.)

**Worked example (JMI 2022 Q46):** x² + bx − 1 = 0 and x² + x + b = 0 share a root.
- (c₁a₂ − c₂a₁)² = (−1 − b)²; (a₁b₂ − a₂b₁) = 1 − b; (b₁c₂ − b₂c₁) = b² + 1.
- (1 + b)² = (1 − b)(b² + 1) → 1 + 2b + b² = 1 + b² − b − b³ → b³ + 3b = 0 → b(b² + 3) = 0.
- b = 0 or b = ±i√3. Among the given options only **−i√3** appears (b² = −3) — that is the keyed answer. Note b = 0 genuinely works too (common root x = −1) but is not offered; pick from what's on the paper.

> **Trick:** When both equations are monic (x² coefficient 1), just subtract — the common root pops out as x = (c₂ − c₁)/(b₁ − b₂). Use the big condition only when subtraction is messy or the answer is a parameter condition.

## 6. Sign Analysis & Location of Roots

For a > 0, the parabola is negative strictly BETWEEN its roots and positive outside. For a cubic (x − r₁)(x − r₂)(x − r₃) with r₁ < r₂ < r₃, signs alternate: −, +, −, + across the four intervals (**wavy-curve method**: start positive on the far right, flip at each simple root).

**Worked example (CUET 2024 Q18):** integer α > 2; exactly 10 positive integers satisfy (x − α)(x − 2α)(x − α²) < 0.
- Order the roots: α < 2α < α² (since α > 2). Negative regions: x < α and 2α < x < α².
- Positive integers below α: 1 … α − 1 → α − 1 of them. Between 2α and α²: 2α + 1 … α² − 1 → α² − 2α − 1 of them.
- Total: α² − α − 2 = 10 → α² − α − 12 = 0 → (α − 4)(α + 3) = 0 → **α = 4** (reject −3 since α > 2).

**Both roots greater than k — the three-condition checklist** (for a > 0; multiply f(k) by a in general):
1. **D ≥ 0** (roots exist),
2. **a·f(k) > 0** (k is outside the root interval),
3. **−b/2a > k** (vertex on the correct side, so k is left of BOTH roots).

All three are needed: f(k) > 0 alone allows k to sit right of both roots. For both roots LESS than k, flip condition 3 to −b/2a < k. For k strictly between the roots, the single condition **a·f(k) < 0** suffices (then D > 0 automatically).

**Example:** for which m do both roots of x² − 2mx + m² − 1 = 0 exceed 1? Roots are m ± 1, so directly m − 1 > 1 → m > 2. Checklist verification: D = 4 > 0 ✓; f(1) = 1 − 2m + m² − 1 = m(m − 2) > 0; vertex m > 1 → intersect: m > 2 ✓. When roots are explicit, solve directly; the checklist is for parameter-heavy cases.

```mermaid
flowchart TD
  A["Both roots > k? (a > 0)"] --> B["1. D = b² − 4ac ≥ 0"]
  B --> C["2. f(k) > 0"]
  C --> D["3. vertex −b/2a > k"]
  D --> E["Intersect all three conditions"]
  F["k between the roots?"] --> G["Just f(k) < 0 (D > 0 automatic)"]
```

## 7. Modulus & Reducible Equations

**Graph method for |quadratic| = a (NIMCET 2023 Q25):** |x² − 6x + 8| = a has four real solutions — find a.
- x² − 6x + 8 = (x − 3)² − 1: vertex (3, −1). Taking modulus reflects the below-axis part up → **W-shape** with local maximum 1 at x = 3.
- The horizontal line y = a cuts the W in 4 points exactly when 0 < a < 1 (at a = 1: 3 points; a > 1: 2 points; a = 0: 2 points).
- Answer: **a ∈ (0, 1)**.

> **Trick:** For |ax² + bx + c| = k, sketch the W (or M) and count intersections. The magic height is |vertex value| = |D|/(4|a|): four solutions ⟺ 0 < k < |D|/(4|a|) (when D > 0).

**The |A + B| = |A| + |B| identity (NIMCET 2023 Q43):** solve |x − 6| = |x² − 4x| − |x² − 5x + 6|.
- Notice x² − 4x = (x² − 5x + 6) + (x − 6). With A = x² − 5x + 6, B = x − 6 the equation reads |A + B| = |A| + |B|.
- Equality in the triangle inequality holds ⟺ **AB ≥ 0**: (x − 2)(x − 3)(x − 6) ≥ 0.
- Wavy curve: **x ∈ [2, 3] ∪ [6, ∞)**. No case-bashing needed — spot the decomposition.

**Substitution reducible to quadratic (NIMCET 2026 Q24):** positive reals with 2√(x+y) − 3√(y+z) = 2 and 4x − 5y − 9z = 8; evaluate √((20x + 38y + 18z + 1)/(9y + 9z + 2)).
- Let u = √(x+y), v = √(y+z). Key observation: 4x − 5y − 9z = 4(x+y) − 9(y+z) = 4u² − 9v² = (2u − 3v)(2u + 3v).
- Given 2u − 3v = 2: 2(2u + 3v) = 8 → 2u + 3v = 4 → u = 3/2, v = 1/3.
- Numerator: 20x + 38y + 18z = 20(x+y) + 18(y+z) = 20u² + 18v² = 45 + 2 = 47, plus 1 → 48. Denominator: 9(y+z) + 2 = 9v² + 2 = 3. √(48/3) = **4**.
- Lesson: regroup the linear combination to match the substituted blocks (x+y) and (y+z); difference of squares then finishes it.

Other standard reducible forms to recognise: equations in x² (biquadratic ax⁴ + bx² + c: put t = x², keep t ≥ 0), exponential forms like 4ˣ − 5·2ˣ + 4 = 0 (t = 2ˣ > 0), and x + 1/x forms (multiply through by x). **Always back-substitute and reject values violating the substitution's range** — t = 2ˣ can never be negative.

## Shortcut Tricks & Exam Hacks

1. **Vieta first:** sum −b/a, product c/a; equation from roots x² − Sx + P = 0. "x − r is a factor" ⇒ plug in r.
2. **Symmetric reductions:** α² + β² = s² − 2p; α³ + β³ = s³ − 3ps; (α−β)² = s² − 4p; α/β + β/α = (s²−2p)/p.
3. **Power sums:** sₙ = s·sₙ₋₁ − p·sₙ₋₂. For x² − x − 1 it's Fibonacci: Aₙ₊₁ = Aₙ + Aₙ₋₁.
4. **Root transformations:** reciprocals reverse coefficients; shift x → x − k; scale x → x/k; fractional-linear → invert and substitute.
5. **Common root of two monic quadratics: subtract.** General condition (c₁a₂ − c₂a₁)² = (a₁b₂ − a₂b₁)(b₁c₂ − b₂c₁).
6. **Real roots ⇒ D ≥ 0** (closed interval answers); distinct ⇒ D > 0. Parameter inequalities: never multiply by unknown-sign quantities.
7. **Both roots > k:** D ≥ 0 AND a·f(k) > 0 AND −b/2a > k. k between roots: just a·f(k) < 0.
8. **Wavy curve** for polynomial inequalities: alternate signs from the right; count integers in each negative block.
9. **|quadratic| = k:** four solutions ⟺ 0 < k < |D|/(4|a|) — the W's local-max height (a = leading coefficient).
10. **|A + B| = |A| + |B| ⟺ AB ≥ 0** — look for hidden decompositions before case-splitting.
11. **Vertex value = −D/4a at x = −b/2a** — max/min questions in one line.
12. **tan-addition bridge:** if roots are tan A, tan B, then tan(A+B) = −p/(1 − q) for x² + px + q.

## FAQ — PYQ Patterns

### Q: What are the sum and product of roots, and how do I use the factor theorem?
Sum = −b/a, product = c/a (JMI 2025 Q62). x² − 4x + 4 = (x−2)² gives repeated root 2 (JMI 2025 Q63). (x − 1) a factor of 2x² − 5x + k ⇒ k = 3 by substitution (CUET 2025 Q23). Every non-constant polynomial has at least one complex root — fundamental theorem of algebra (JMI 2025 Q35).

### Q: How do I find the parameter range for real roots?
D ≥ 0: 16 − 4(α² − 3α) ≥ 0 → (α − 4)(α + 1) ≤ 0 → α ∈ [−1, 4]. CUET 2024 Q23. Closed interval because equal roots count as real.

### Q: How do I handle roots that are tangents, or ratio conditions like α/β + β/α < 2?
tan(30° + 15°) = −p/(1 − q) = 1 gives 2 + p − q = 1 (NIMCET 2022 Q11). α/β + β/α = 18/a − 2 < 2 → split by sign of a: a < 0 or a > 9/2 (JMI 2023 Q15).

### Q: How do I compute αⁿ + βⁿ or x⁵ + y⁵ without expanding?
Recurrence sₙ = s·sₙ₋₁ − p·sₙ₋₂. For x² − x − 1: Aₙ₊₁ = Aₙ + Aₙ₋₁, so AM of Aₙ₋₁, Aₙ = Aₙ₊₁/2 (NIMCET 2022 Q32). x+y = 1, x²+y² = 2 → xy = −½, s₅ = 19/4, N = 2 pairs, AN = 19/2 (NIMCET 2025 Q14).

### Q: How do I build the equation whose roots are transformed versions of the old ones?
Fractional-linear (α+2)/(α−1): invert and substitute → (a+b+c)x² + (4a+b−2c)x + (4a−2b+c) = 0 (NIMCET 2026 Q22). Symmetric expressions 1/(α³+α): compute new S, P via Vieta → b(b²+1+a²−2b)x² + (a³+a−3ab)x + 1 = 0 (NIMCET 2025 Q39).

### Q: How do I find parameters for a common root?
Monic pairs: subtract → common root x = 1 → a + b = −1 (JMI 2024 Q8). General: (c₁a₂−c₂a₁)² = (a₁b₂−a₂b₁)(b₁c₂−b₂c₁) gives b(b²+3) = 0; keyed option −i√3 (JMI 2022 Q46 — b = 0 also works but isn't offered).

### Q: How do I count integer solutions of a cubic inequality?
Order the roots (α < 2α < α² for α > 2), wavy-curve the signs, count integers in negative blocks: (α−1) + (α²−2α−1) = 10 → α = 4 (CUET 2024 Q18).

### Q: When does |quadratic| = a have four solutions?
0 < a < local-max height of the W = |vertex value|. |x²−6x+8| has height 1 → a ∈ (0, 1) (NIMCET 2023 Q25).

### Q: How do I solve equations mixing several moduli, or with √ blocks?
Look for |A+B| = |A|+|B| (⟺ AB ≥ 0): the modulus equation reduces to (x−2)(x−3)(x−6) ≥ 0 → [2,3] ∪ [6,∞) (NIMCET 2023 Q43). For √-blocks, substitute u, v and regroup the linear equation as a difference of squares → answer 4 (NIMCET 2026 Q24).

### Q: What guarantees both roots exceed a number k?
Three conditions: D ≥ 0, a·f(k) > 0, vertex −b/2a > k. Standard NIMCET/JMI pattern; f(k) > 0 alone is insufficient because k could lie beyond both roots.

## Quick Revision Sheet

- Roots: (−b ± √D)/2a; Vieta: α + β = −b/a, αβ = c/a; build x² − Sx + P = 0.
- D > 0 distinct real; D = 0 equal; D < 0 conjugate complex; real ⇒ D ≥ 0.
- Vertex x = −b/2a, extreme value −D/4a; a > 0, D < 0 ⇒ always positive.
- α² + β² = s² − 2p; α³ + β³ = s³ − 3ps; (α − β)² = s² − 4p; α/β + β/α = (s² − 2p)/p.
- sₙ = αⁿ + βⁿ: sₙ = s·sₙ₋₁ − p·sₙ₋₂; x² − x − 1 → Fibonacci.
- Transformations: reciprocal → reverse coefficients; +k → x−k; ×k → x/k; (x+p)/(x+q) → invert-substitute.
- Common root: subtract monic equations; condition (c₁a₂−c₂a₁)² = (a₁b₂−a₂b₁)(b₁c₂−b₂c₁); both common ⇒ proportional coefficients.
- Both roots > k: D ≥ 0, a·f(k) > 0, −b/2a > k; k between roots ⟺ a·f(k) < 0.
- Wavy curve: signs alternate right-to-left at simple roots; negative between roots when a > 0.
- |quad| = k: 4 solutions ⟺ 0 < k < |D|/(4|a|); W-graph local max = |vertex value|.
- |A+B| = |A| + |B| ⟺ AB ≥ 0.
- Reducible: t = x², t = 2ˣ, t = √(block) — respect t's range on back-substitution.
- tan A, tan B roots of x² + px + q ⇒ tan(A+B) = −p/(1−q).
- FTA: every non-constant polynomial has ≥ 1 complex root; real coefficients ⇒ conjugate pairs.