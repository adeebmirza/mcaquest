Complex numbers extend the reals so that every polynomial has roots — the engine behind quadratics with negative discriminant, roots of unity, and elegant geometry in the plane. Scope check first: **CUET PG SCQP09 excludes complex numbers entirely**, and NIMCET's revised 2026 unit list no longer names them — yet NIMCET asked roots of unity as recently as 2023, and **JMI J-CAT explicitly includes them** (Class XII NCERT), with 5 PYQs in our record against NIMCET's 1. Prepare this topic for JMI and as NIMCET insurance; the good news is that the asked patterns are few and highly mechanical: powers of i, conjugate/argument identities, triangle-inequality bounds, distance minimisation, roots of unity, and loci. This note covers all of them plus the ω-toolkit that any of these exams can spring.

## 1. The Imaginary Unit & Powers of i

Define **i = √(−1)**, so i² = −1. A complex number is z = a + bi (a = real part Re z, b = imaginary part Im z). The square root of a negative number is imaginary: √(−9) = √9·√(−1) = **3i** (principal value) (JMI 2025 Q34).

Powers of i cycle with period 4:

| n mod 4 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| iⁿ | 1 | i | −1 | −i |

**Worked example:** i²⁰²⁷: 2027 mod 4 = 3 → i²⁰²⁷ = −i. And i⁻¹ = 1/i = −i (multiply top and bottom by i).

**The sum-of-four rule:** iⁿ + iⁿ⁺¹ + iⁿ⁺² + iⁿ⁺³ = iⁿ(1 + i − 1 − i) = **0**. Any sum of consecutive powers of i collapses to at most 3 leftover terms.

**Worked example:** i¹ + i² + … + i¹⁰⁰: 100 terms = 25 complete blocks of 4 → **0**. For i¹ + … + i¹⁰¹, the leftover term is i¹⁰¹ = i → sum = i.

> **Trick:** To evaluate ANY long i-sum, divide the number of terms by 4 and keep only the remainder terms (from either end — both work since every block of 4 vanishes).

```mermaid
flowchart TD
  A["Compute iⁿ"] --> B["Divide n by 4, take remainder r"]
  B --> C{"r = ?"}
  C -->|0| D["iⁿ = 1"]
  C -->|1| E["iⁿ = i"]
  C -->|2| F["iⁿ = −1"]
  C -->|3| G["iⁿ = −i"]
  H["Sum of consecutive powers"] --> I["Drop every block of 4 (sum 0)"]
  I --> J["Add the ≤ 3 leftover terms"]
```

**Arithmetic:** add component-wise; multiply like binomials with i² = −1; divide by multiplying numerator and denominator by the **conjugate** of the denominator: (2 + 3i)/(1 − i) = (2 + 3i)(1 + i)/((1)² + (1)²) = (−1 + 5i)/2.

> **Trap:** √a·√b = √(ab) FAILS when both a, b are negative: √(−4)·√(−9) = (2i)(3i) = −6, not +6. Convert to i-form FIRST.

## 2. Conjugate, Modulus & Their Identities

For z = x + iy: **conjugate** z̄ = x − iy (reflect across the real axis); **modulus** |z| = √(x² + y²) (distance from origin).

Master identities (each is a one-line proof from z = x + iy):
- **z·z̄ = |z|²** — the single most used identity.
- z + z̄ = 2Re z; z − z̄ = 2i·Im z.
- |z̄| = |z|; |z₁z₂| = |z₁||z₂|; |z₁/z₂| = |z₁|/|z₂|.
- conjugate of a sum/product = sum/product of conjugates.
- z is real ⟺ z = z̄; z is purely imaginary ⟺ z = −z̄.

**Argument:** arg z = θ, the angle from the positive real axis, taken in (−π, π]. Compute via tan θ = y/x with quadrant care: for z = −1 + i, the reference angle is π/4 but z lies in quadrant II → arg = 3π/4.

**Worked example (JMI 2022 Q45):** arg z + arg z̄ for z ≠ 0. Reflection across the real axis negates the angle: arg z̄ = −arg z, so the sum is **0**. (Edge case: for negative real z both arguments are π by convention — the exam intends the generic case; answer 0.)

**Argument rules (with ±2π adjustments to stay in range):**
arg(z₁z₂) = arg z₁ + arg z₂; arg(z₁/z₂) = arg z₁ − arg z₂; arg(zⁿ) = n·arg z; arg(z̄) = −arg z.

> **Remember:** Modulus multiplies, argument adds. That single sentence converts every product/power problem into arithmetic on real numbers.

## 3. Triangle Inequality — Bounds, Max & Min

**|z₁ + z₂| ≤ |z₁| + |z₂|**, and ||z₁| − |z₂|| ≤ |z₁ − z₂|. Equality when the vectors point the same way (for the sum) — geometrically, one side of a triangle never exceeds the sum of the other two.

**Worked example (JMI 2024 Q24):** |z₁| = 4, |z₂| = 3; bound |z₁ + z₂ + 3 + 4i|.
|z₁ + z₂ + 3 + 4i| ≤ |z₁| + |z₂| + |3 + 4i| = 4 + 3 + 5 = 12 → the value is **less than 12** (options "less than 2/5/7" are all false since the sum could reach near 12). Note |3 + 4i| = 5 — the 3-4-5 triangle is exam currency.

**Distance problems — the min/max machine.** |z − a| is the distance between points z and a. If z roams a circle/disk with centre c, radius r, then for a fixed point p:
- min |z − p| = |c − p| − r (if p is outside; 0 if p is inside the disk),
- max |z − p| = |c − p| + r.

**Worked example (JMI 2022 Q44):** |z − 3 − 2i| ≤ 2; minimise |2z − 6 + 5i|.
- Factor the 2 out: |2z − 6 + 5i| = 2|z − (3 − 2.5i)|. Now it's a pure distance from p = (3, −2.5).
- z lies in the disk centred c = (3, 2), radius 2. Distance |c − p| = |2 − (−2.5)| = 4.5 (same x-coordinate — vertical gap).
- min |z − p| = 4.5 − 2 = 2.5 → minimum of the original = 2 × 2.5 = **5**.

> **Trick:** Always normalise the coefficient of z to 1 first: |kz + w| = |k|·|z + w/k|. Then read off centre, radius, target point, and use centre-distance ± radius. Sketch it — the answer is always along the line joining centre to target.

```mermaid
flowchart TD
  A["Min/max of |expression in z|"] --> B["Factor: |k|·|z − p|"]
  B --> C["Identify region of z:<br/>centre c, radius r"]
  C --> D["Compute d = |c − p|"]
  D --> E{"p inside disk?"}
  E -->|yes| F["min = 0, max = abs(k)·(d + r)"]
  E -->|no| G["min = abs(k)·(d − r)<br/>max = abs(k)·(d + r)"]
```

## 4. Polar Form & De Moivre's Theorem

Write z = r(cos θ + i sin θ) = r·e^(iθ), with r = |z|, θ = arg z. Multiplication becomes "multiply lengths, add angles".

**De Moivre:** (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ for any integer n. Use it for powers and roots.

**Worked example:** (1 + i)¹⁰. Polar: r = √2, θ = π/4. (1 + i)¹⁰ = (√2)¹⁰(cos(10π/4) + i sin(10π/4)) = 32(cos(5π/2) + i sin(5π/2)) = 32(0 + i) = **32i**.
Shortcut worth knowing: (1 + i)² = 2i, so (1 + i)¹⁰ = (2i)⁵ = 32i⁵ = 32i. Similarly (1 − i)² = −2i.

**Worked example — a De Moivre root:** cube roots of 8: write 8 = 8(cos 0 + i sin 0); roots are 2(cos(2kπ/3) + i sin(2kπ/3)), k = 0, 1, 2 → 2, 2ω, 2ω² where ω = cos(2π/3) + i sin(2π/3).

> **Trick:** For (1 ± i)ⁿ, square first — (1+i)² = 2i and (1−i)² = −2i turn the problem into a power of i. For (√3 + i)ⁿ use r = 2, θ = π/6; for (−1 + i√3) recognise 2ω immediately.

## 5. Roots of Unity & the ω Toolkit

**Cube roots of unity:** 1, ω, ω² with ω = (−1 + i√3)/2 = e^(2πi/3).

| Fact | Value |
|---|---|
| ω³ | 1 |
| 1 + ω + ω² | 0 |
| ω² = conjugate of ω | ω̄ = ω², ω̄² = ω |
| ω⁴ | ω (reduce exponents mod 3) |
| 1 + ω | −ω² |
| (1 − ω)(1 − ω²) | 3 |
| x² + x + 1 | (x − ω)(x − ω²) |

**Worked example:** (1 + ω − ω²)³. Since 1 + ω = −ω²: 1 + ω − ω² = −2ω² → (−2ω²)³ = −8ω⁶ = **−8**.

**Worked example:** ω¹⁰⁰ + ω²⁰⁰ + ω³⁰⁰: exponents mod 3 are 1, 2, 0 → ω + ω² + 1 = **0**.

**n-th roots of unity:** the solutions of zⁿ = 1 are xₖ = cos(2πk/n) + i sin(2πk/n), k = 0, 1, …, n−1 — n equally spaced points on the unit circle. Their **sum is 0** (for n ≥ 2): they are the roots of zⁿ − 1 = 0, and the sum of roots = −(coefficient of zⁿ⁻¹)/1 = 0. Geometrically, n equal vectors at equal angles cancel.

**Worked example (NIMCET 2023 Q34):** xₖ = cos(2πk/n) + i sin(2πk/n); Σₖ₌₁ⁿ xₖ = ? These are all n n-th roots of unity (k = n gives xₙ = 1 = x₀), so the sum is **0**. One line via Vieta on zⁿ − 1.

> **Remember:** Sum of ALL n-th roots of unity = 0; product = (−1)ⁿ⁺¹. The same "regular polygon cancels" idea answers many trig sums: Σcos(2πk/n) = 0 and Σsin(2πk/n) = 0 are just the real and imaginary parts.

Also useful for factorisation: x² + x + 1 = 0 has roots ω, ω²; x² − x + 1 = 0 has roots −ω², −ω (the primitive 6th roots). If a question says "α, β are roots of x² + x + 1", instantly replace with ω, ω².

## 6. Loci in the Complex Plane

Translate the condition into geometry — never grind algebra first:

| Condition | Locus |
|---|---|
| \|z − a\| = r | circle, centre a, radius r |
| \|z − a\| ≤ r | closed disk |
| \|z − a\| = \|z − b\| | perpendicular bisector of segment ab |
| \|z − a\| + \|z − b\| = k (> \|a − b\|) | ellipse, foci a, b |
| \|\|z − a\| − \|z − b\|\| = k (< \|a − b\|) | hyperbola |
| arg(z − a) = θ | ray from a at angle θ |
| arg((z − a)/(z − b)) = π/2 | arc of circle with diameter ab (endpoints excluded) |
| Re z > 0 / Im z = 2 | half-plane / horizontal line |

The arg-quotient rule deserves attention: arg((z − a)/(z − b)) is the **angle subtended** by segment ab at z. Angle π/2 ⇒ z sees ab at a right angle ⇒ z lies on the circle with diameter ab (Thales), minus the endpoints a, b where the expression is undefined. For general constant angle α ≠ π/2 you get an arc of a circle through a and b.

**Worked example (JMI 2023 Q14):** how many unimodular z (|z| = 1) satisfy arg((z − 1)/(z + i)) = π/2?
- Here a = 1, b = −i. The locus is an arc of the circle through 1 and −i (diameter from (1,0) to (0,−1); centre (½, −½), radius √2/2).
- Intersect with the unit circle |z| = 1: two circles meet in at most 2 points, and both 1 and −i lie on BOTH circles — so the only intersection points are z = 1 and z = −i.
- But at z = 1 the numerator is 0 and at z = −i the denominator is 0 — the argument is undefined at both. Every candidate is excluded → **0** solutions.

> **Trap:** Locus questions with arg conditions almost always EXCLUDE the endpoints (argument of 0 undefined). JMI's answer hinges entirely on this — the circles do meet, but only at forbidden points.

**Worked example — perpendicular bisector:** |z − 1| = |z + i| → points equidistant from (1, 0) and (0, −1) → the line y = −x. Verify algebraically: (x−1)² + y² = x² + (y+1)² → −2x = 2y → y = −x ✓.

```mermaid
flowchart TD
  A["Locus condition on z"] --> B{"Form of condition?"}
  B -->|"one distance = r"| C["Circle centre a radius r"]
  B -->|"two equal distances"| D["Perpendicular bisector of ab"]
  B -->|"sum of distances = k"| E["Ellipse (k > distance ab)"]
  B -->|"arg of quotient = α"| F["Arc through a, b<br/>α = π/2: circle on diameter ab"]
  F --> G["EXCLUDE endpoints a and b"]
```

## Shortcut Tricks & Exam Hacks

1. **iⁿ: exponent mod 4.** Sum of any 4 consecutive powers = 0; long sums reduce to ≤ 3 terms.
2. **√(−a) = i√a** (principal). Never multiply two negative radicands under one root.
3. **z·z̄ = |z|²** — the universal rationaliser. Division = multiply by conjugate.
4. **Modulus multiplies, argument adds:** |z₁z₂| = |z₁||z₂|, arg(z₁z₂) = arg z₁ + arg z₂, arg z̄ = −arg z ⇒ arg z + arg z̄ = 0.
5. **Triangle inequality for bounds:** |Σzᵢ| ≤ Σ|zᵢ|. Memorise |3 + 4i| = 5, |1 + i| = √2.
6. **Min/max distance:** normalise |kz + w| = |k||z − p|; answer = |k|(centre-distance ± radius); min is 0 if p inside the disk.
7. **(1 + i)² = 2i, (1 − i)² = −2i** — square first for high powers; De Moivre for everything else.
8. **ω facts:** ω³ = 1, 1 + ω + ω² = 0, 1 + ω = −ω², ω̄ = ω². Reduce exponents mod 3.
9. **Sum of all n-th roots of unity = 0** (Vieta on zⁿ − 1). Same for Σcos and Σsin over full cycles.
10. **Locus dictionary:** one distance = circle; two equal distances = bisector; distance sum = ellipse; arg quotient = arc (π/2 → Thales circle), endpoints excluded.
11. **Unimodular means |z| = 1** — intersect the locus with the unit circle and check exclusions.
12. **Scope strategy:** high priority for JMI; light revision for NIMCET (historically asked, unlisted in 2026); CUET — skip, out of syllabus.

## FAQ — PYQ Patterns

### Q: What is the square root of a negative number like −9?
√(−9) = 3i (principal value): √9 × √(−1). JMI 2025 Q34. Convert to i-form before any further arithmetic.

### Q: What is arg z + arg z̄?
0, because conjugation reflects across the real axis: arg z̄ = −arg z. JMI 2022 Q45.

### Q: How do I bound |z₁ + z₂ + 3 + 4i| given the moduli?
Triangle inequality: ≤ |z₁| + |z₂| + |3 + 4i| = 4 + 3 + 5 = 12, so "less than 12". JMI 2024 Q24.

### Q: How do I minimise |2z − 6 + 5i| when |z − 3 − 2i| ≤ 2?
Factor 2: 2|z − (3 − 2.5i)|. Disk centre (3,2), radius 2; target (3,−2.5) is 4.5 away → min distance 4.5 − 2 = 2.5 → answer 5. JMI 2022 Q44.

### Q: What is the sum of all n-th roots of unity?
0 — they are the roots of zⁿ − 1, whose zⁿ⁻¹ coefficient is 0 (Vieta), or geometrically n symmetric unit vectors cancel. NIMCET 2023 Q34.

### Q: How many unit-modulus z satisfy arg((z−1)/(z+i)) = π/2?
The locus is the circle on diameter joining 1 and −i (minus endpoints); it meets |z| = 1 only at 1 and −i, both excluded → 0. JMI 2023 Q14.

### Q: How do I evaluate high powers like (1 + i)¹⁰ or ω-polynomials?
(1 + i)² = 2i → (2i)⁵ = 32i; or De Moivre with r = √2, θ = π/4. For ω: reduce exponents mod 3 and use 1 + ω + ω² = 0. Standard patterns for JMI/NIMCET; the roots-of-unity sum above is the recorded NIMCET instance.

### Q: How do I identify a locus from a modulus equation?
Use the dictionary: |z − a| = r circle; |z − a| = |z − b| perpendicular bisector; distance-sum ellipse; arg-quotient arc. JMI 2022 Q44 (disk) and JMI 2023 Q14 (arg arc) are the recorded instances; bisector/ellipse forms are standard follow-ups.

## Quick Revision Sheet

- i² = −1; iⁿ cycles 1, i, −1, −i (n mod 4); 4 consecutive powers sum to 0; 1/i = −i.
- z̄ = x − iy; |z| = √(x²+y²); z·z̄ = |z|²; z + z̄ = 2Re z.
- |z₁z₂| = |z₁||z₂|; arg(z₁z₂) = arg z₁ + arg z₂; arg z̄ = −arg z; |z̄| = |z|.
- Triangle: |z₁ + z₂| ≤ |z₁| + |z₂|; ||z₁| − |z₂|| ≤ |z₁ − z₂|.
- Min/max |z − p| on circle(c, r): |c − p| ∓ r; factor |k| out first; min 0 if p inside.
- Polar z = r(cosθ + i sinθ); De Moivre (cosθ + i sinθ)ⁿ = cos nθ + i sin nθ.
- (1+i)² = 2i; (1−i)² = −2i; |3+4i| = 5.
- ω = e^(2πi/3): ω³ = 1; 1 + ω + ω² = 0; ω̄ = ω²; 1 + ω = −ω²; (1−ω)(1−ω²) = 3.
- n-th roots of unity: e^(2πik/n); sum 0; equally spaced on unit circle.
- x² + x + 1 roots ω, ω²; x² − x + 1 roots −ω, −ω².
- Loci: |z−a| = r circle; |z−a| = |z−b| bisector; sum-of-distances ellipse; arg((z−a)/(z−b)) = π/2 → circle on diameter ab, endpoints excluded.
- Unimodular: |z| = 1. Scope: JMI yes; NIMCET historic (unlisted 2026); CUET excluded.