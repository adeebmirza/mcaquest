Vectors are quantities with both magnitude and direction, and vector algebra is historically **NIMCET's single biggest math topic** — 99 questions across 2017–2025, with 23 in the 2022–2025 digest alone. One crucial update: **vectors are absent from the revised NIMCET 2026 units**, so current NIMCET aspirants should learn the basics but prioritize the new units; **JMI J-CAT keeps vectors** (Class XII), and CUET PG SCQP09 excludes them entirely. This note covers every pattern in the digest: dot product and work, projections, cross product, scalar triple product (volume and coplanarity), vector triple product identities, the parallelogram law, direction cosines, and the divergence one-off — including two questions where the official key is inconsistent with the arithmetic, flagged honestly.

## 1. Vectors, Components, and Magnitude

A vector in space is written **a = a₁î + a₂ĵ + a₃k̂**, where î, ĵ, k̂ are unit vectors along the x, y, z axes. Its **magnitude** is |a| = √(a₁² + a₂² + a₃²), and the **unit vector** along a is â = a/|a|.

**Example 1 — vector of required magnitude (NIMCET 2025 Q31):** a = î + ĵ + k̂, b = 2î − ĵ + 3k̂, c = î − 2ĵ + k̂. Find the vector of magnitude √22 parallel to 2a − b + 3c.

- 2a − b + 3c = (2−2+3, 2+1−6, 2−3+3) = (3, −3, 2).
- |2a − b + 3c| = √(9+9+4) = √22 — already the required magnitude!
- Answer: **3î − 3ĵ + 2k̂** itself.

General recipe: required vector = (desired magnitude) × (combination)/|combination|. Always compute |combination| first — sometimes it already matches, as here.

**Example 2 — displacement walk (NIMCET 2024 Q47):** walk 3 units north-east, then 4 units north-west from the origin O. North-east unit vector = (î + ĵ)/√2 (î east, ĵ north); north-west = (−î + ĵ)/√2.

OP = 3(î + ĵ)/√2 + 4(−î + ĵ)/√2 = **(−î + 7ĵ)/√2**.

> **Trick:** Compass directions become vectors instantly: NE = (î+ĵ)/√2, NW = (−î+ĵ)/√2, SE = (î−ĵ)/√2, SW = (−î−ĵ)/√2. Displacement questions are then pure addition.

## 2. Dot Product — Angles, Projections, Work

The **dot (scalar) product**: a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b|cos θ. It outputs a number.

Core consequences:

- **Perpendicular** ⇔ a·b = 0. **Angle**: cos θ = (a·b)/(|a||b|).
- **Projection of a on b** = (a·b)/|b| (a signed length).
- **Work** done by force F over displacement d: W = F·d = |F||d|cos θ.
- a·a = |a|².

**Example 3 (JMI 2024 Q33):** (5î + ĵ − 3k̂)·(3î − 4ĵ + 7k̂) = 15 − 4 − 21 = **−10**. Pure component multiplication.

**Example 4 — projection (NIMCET 2025 Q3):** a = 2î + 3ĵ + k̂ on b = −2î + ĵ + 2k̂. a·b = −4 + 3 + 2 = 1; |b| = √(4+1+4) = 3. Projection = **1/3**. (Length of projection is the absolute value; here it is already positive.)

**Example 5 — work at 45° (NIMCET 2024 Q1):** F = 180 N, d = 25 m, angle 45°: W = 180 × 25 × cos 45° = 4500/√2 ≈ **3181.98 J = 3.18198 × 10³ J**.

**Example 6 — work at 60° (NIMCET 2024 Q46):** W = 40 × 3 × cos 60° = 120 × ½ = **60 J**.

**Example 7 — angle with parameters (NIMCET 2023 Q41):** a = î − 2xĵ + 2yk̂, b = xî + ĵ + yk̂ with angle cos⁻¹(3/√20); which option point lies on the locus? Method: compute cos θ = (a·b)/(|a||b|) = (2y² − x)/√((1+4x²+4y²)(1+x²+y²)) at each option. **Discrepancy flag:** the official key selects (0, 1), where a = (1,0,2), b = (0,1,1) give cos θ = 2/√10 ≈ 0.632, while 3/√20 ≈ 0.671 — no option matches the stated angle exactly, so the printed angle or key appears mistyped. Learn the method (test each option in the cos θ formula); in the exam, pick the option closest to the target cosine when the key data is inconsistent.

> **Trap:** Projection of a on b divides by |b| — the vector you project ONTO. Dividing by |a| is the most common error; the options always include both values (1/3 vs 1/√14-style distractors).

> **Remember:** Work is a dot product even when the force is at an angle — only the component along the displacement does work. Both NIMCET 2024 work questions are one multiplication.

## 3. Cross Product — Perpendicular Vectors and Areas

The **cross product** a × b is a vector perpendicular to both, with |a × b| = |a||b|sin θ. Compute by the determinant:

```text
a × b = | î   ĵ   k̂ |
        | a₁  a₂  a₃ |
        | b₁  b₂  b₃ |
```

- |a × b| = **area of the parallelogram** with sides a, b; half of it = triangle area.
- a × b = −(b × a); a × a = 0; **parallel** ⇔ a × b = 0.
- Area of parallelogram from **diagonals** d₁, d₂ = ½|d₁ × d₂|.

**Example 8 — reconstructing a vector from dot and cross (NIMCET 2022 Q15):** a = 2î + 2ĵ + k̂, a·b = 14, a × b = 3î + ĵ − 8k̂. Find b.

Fast MCQ method — test options against the dot condition first: b = 5î + ĵ + 2k̂ gives a·b = 10 + 2 + 2 = 14 ✓. Verify the cross: a × b = (2·2 − 1·1, 1·5 − 2·2, 2·1 − 2·5) = (3, 1, −8) ✓. Answer: **5î + ĵ + 2k̂**.

Full method if options are absent: write b = (x, y, z); a·b = 14 gives one linear equation, a × b gives three more (only two independent) — solve the 3×3 system. Also remember the identity a × (a × b) = (a·b)a − |a|²b, which rearranges to **b = ((a·b)a − a × (a × b))/|a|²** — a direct formula for b from the given data.

> **Trick:** a × b must be perpendicular to both a and b: check (a × b)·a = 0 instantly. Any option vector failing a·b = 14 dies in 3 seconds — dot before cross, always.

## 4. Scalar Triple Product — Volume and Coplanarity

The **scalar triple product** [a b c] = a·(b × c) equals the determinant with rows a, b, c. Its absolute value is the **volume of the parallelepiped** with edges a, b, c.

- **Coplanar** ⇔ [a b c] = 0 (zero volume).
- [a b c] is unchanged under cyclic rotation: [a b c] = [b c a] = [c a b]; swapping two vectors flips the sign.
- Tetrahedron volume = (1/6)|[a b c]|.

```mermaid
flowchart TD
  A["Three vectors a, b, c"] --> B["Compute det with rows a, b, c"]
  B --> C{"det = 0?"}
  C -->|yes| D["Coplanar (volume 0)"]
  C -->|no| E["Volume = absolute value of det"]
  E --> F["Tetrahedron: divide by 6"]
```

**Example 9 — solve for λ (NIMCET 2022 Q5):** a = (λ, 1, −2), b = (1, λ, −2), c = (1, 1, 1), [a b c] = 7.

det = λ(λ + 2) − 1(1 + 2) − 2(1 − λ) = λ² + 4λ − 5 = 7 → λ² + 4λ − 12 = 0 → (λ − 2)(λ + 6) = 0 → **λ = 2, −6**.

**Example 10 — coplanarity gives a mean (NIMCET 2022 Q23):** (a, a, c), (1, 0, 1), (c, c, b) coplanar with a, b, c distinct non-negative. det = −ac − a(b − c) + c² = c² − ab = 0 → **c = √(ab), the geometric mean** of a and b.

**Example 11 — volume 15 (NIMCET 2022 Q35):** edges (2,3,4), (1,α,2), (1,2,α). det = 2(α² − 4) − 3(α − 2) + 4(2 − α) = 2α² − 7α + 6. Setting |2α² − 7α + 6| = 15: the +15 branch gives 2α² − 7α − 9 = 0 → (2α − 9)(α + 1) = 0 → α = 9/2 or −1; the −15 branch has negative discriminant. Only **9/2** is among the options.

**Example 12 — volume 5 (NIMCET 2025 Q40):** a = (2,−3,4), b = (1,2,−1), c = (3,1,λ). b × c = (2λ+1, −λ−3, −5); a·(b × c) = 4λ + 2 + 3λ + 9 − 20 = 7λ − 9. |7λ − 9| = 5 → λ = 2 or 4/7 → option **2**.

**Example 13 — count of λ for coplanarity (NIMCET 2024 Q35):** (λ²,1,1), (1,λ²,1), (1,1,λ²) coplanar. With t = λ²: det = t³ − 3t + 2 = (t − 1)²(t + 2) = 0 → t = 1 or t = −2. Since t = λ² ≥ 0, only t = 1 → λ = ±1 → **2 distinct values**.

**Example 14 — parameter-free determinant (NIMCET 2023 Q20):** a = (1,0,−1), b = (x,1,1−x), c = (y,x,1+x−y). Expanding: [a b c] = (1 + x − y − x + x²) − (x² − y) = **1, independent of both x and y**. Row-reduce first (R₃ → R₃ − R₂ etc.) and the variables cancel — the exam wants you to notice the structure, not grind.

**Example 15 — discrepancy flag (NIMCET 2024 Q4):** edges (m,1,1), (1,−1,1), (1,2,−1), volume 4. Correct expansion: det = m(1 − 2) − 1(−1 − 1) + 1(2 + 1) = −m + 2 + 3 = **5 − m**. So |5 − m| = 4 → m = 1 or 9, and **m = 1 is an option**. The published key says −1 and the digest's own solution line contains an arithmetic slip (−m − 4); neither survives a careful expansion. Learn the correct method: expand the determinant cleanly, set |det| = volume, solve both sign branches, match the options.

> **Trap:** Volume is the ABSOLUTE value of the determinant — always solve |det| = V with both signs, then filter by the options (and by constraints like λ² ≥ 0 or "positive value").

## 5. Vector Triple Product and Magnitude Identities

The **vector triple product**: a × (b × c) = (a·c)b − (a·b)c ("BAC minus CAB"). Note (a × b) × c = (a·c)b − (b·c)a — the cross product is **not associative**.

**Example 16 (NIMCET 2022 Q21):** If (a × b) × c = a × (b × c), expand both: (a·c)b − (b·c)a = (a·c)b − (a·b)c → (b·c)a = (a·b)c → a is a scalar multiple of c → **a and c are collinear**.

**Example 17 — orthonormal evaluation (NIMCET 2023 Q14):** a = (î − 2ĵ)/√5, b = (2î + ĵ + 3k̂)/√14 are unit vectors with a·b = 0. Then (a × b) × a = (a·a)b − (b·a)a = b and (a × b) × b = (a·b)b − (b·b)a = −a. So (a × b) × (a − 2b) = b + 2a, and (2a + b)·(b + 2a) = |2a + b|² = 4 + 1 + 4(a·b) = **5**.

**Example 18 — combining cross magnitude with distance (NIMCET 2023 Q15):** A = (2,1,−2), B = (1,1,0); A × B = (2,−2,1) with |A × B| = 3. Given |(A × B) × C| = 3 and angle 30° between A × B and C: 3|C|sin 30° = 3 → |C| = 2. Then |C − A|² = 9 → |C|² + |A|² − 2A·C = 9 → 4 + 9 − 2A·C = 9 → **A·C = 2**.

### The magnitude toolkit (parallelogram law)

|a + b|² = |a|² + |b|² + 2a·b, |a − b|² = |a|² + |b|² − 2a·b, so **|a + b|² + |a − b|² = 2(|a|² + |b|²)**.

**Example 19 (NIMCET 2025 Q32):** |a| = 3, |b| = 4, |a + b| = 1 → |a − b|² = 2(9 + 16) − 1 = 49 → **|a − b| = 7**. No angle needed.

**Example 20 (NIMCET 2023 Q21):** unit vectors with |2a + b| = 3: 4 + 1 + 4a·b = 9 → a·b = 1 = |a||b| → cos θ = 1 → **a parallel to b**.

**Example 21 (NIMCET 2025 Q26):** unit a, c with a·c = 1/4; b = 2c + λa, |b| = 4, λ > 0. |b|² = 4 + λ² + 4λ(a·c) = 4 + λ² + λ = 16 → λ² + λ − 12 = 0 → **λ = 3** (reject −4).

```mermaid
flowchart TD
  A["Given magnitudes and dot info"] --> B["Square every magnitude condition"]
  B --> C["Expand using |u+v|² formula"]
  C --> D["Get a linear or quadratic in the unknown"]
  D --> E["Solve; reject by sign constraints"]
```

> **Trap (NIMCET 2025 Q42 — officially DROPPED):** the question gave a × b = c with a·c = 2. But a × b is perpendicular to a, so a·c must be 0 — the data were contradictory and full marks were awarded to all. Sanity fact worth keeping: **a × b is perpendicular to both a and b**, so (a × b)·a = (a × b)·b = 0 always.

## 6. Direction Cosines and Axis Projections

If a makes angles α, β, γ with the axes, its **direction cosines** l = cos α, m = cos β, n = cos γ satisfy **l² + m² + n² = 1**, and the projections on the axes are |a|l, |a|m, |a|n.

**Example 22 (NIMCET 2023 Q48):** |a| = 5, equal angles with all three axes → l = m = n and 3l² = 1 → l = 1/√3. Each projection = 5/√3; sum = 15/√3 = **5√3 units**.

> **Remember:** Equal angles with the axes ⇒ each direction cosine is 1/√3 (angle ≈ 54.7°). The vector (1,1,1)/√3 is the standard "diagonal" unit vector — it appears constantly.

## 7. Bonus Pattern — Divergence and Sink/Source Fields

One NIMCET 2024 question stepped into vector calculus: for a field A = (A₁, A₂, A₃), **div A = ∂A₁/∂x + ∂A₂/∂y + ∂A₃/∂z**.

**Example 23 (NIMCET 2024 Q40):** A = (2x+1)î + (x²−6y)ĵ + (xy²+3z)k̂. div A = 2 − 6 + 3 = **−1 < 0** everywhere → net inflow → **sink field**. (div > 0 = source; div = 0 = solenoidal.)

> **Trick:** Divergence of a polynomial field: differentiate each component with respect to its OWN variable only, then add. Cross terms like xy² in the k̂ component contribute nothing to div.

## Shortcut Tricks & Exam Hacks

1. **Dot before cross:** when matching an option vector against given a·b and a × b, test the dot condition first — it is one line of arithmetic.
2. **Projection = a·b/|b|** — divide by the magnitude of the vector projected ONTO.
3. **Work = |F||d|cos θ:** memorize cos 45° = 1/√2 ≈ 0.707, cos 60° = ½. Both NIMCET 2024 work questions are single multiplications.
4. **Volume/coplanarity = one determinant.** Coplanar ⇔ det = 0; volume = |det|; solve both sign branches, then filter by options.
5. **Symmetric determinant** with t on the diagonal and 1 elsewhere: det = (t − 1)²(t + 2). Instantly gives the λ²-coplanarity answer (NIMCET 2024 Q35).
6. **Parallelogram law** |a+b|² + |a−b|² = 2(|a|²+|b|²) skips the angle entirely (NIMCET 2025 Q32).
7. **Square every magnitude condition** — |b| = 4, |C − A| = 3, |2a + b| = 3 all become dot-product equations.
8. **a·b = |a||b| ⇒ parallel; a·b = 0 ⇒ perpendicular; a × b = 0 ⇒ parallel.** For unit vectors, a·b = 1 means identical direction.
9. **BAC − CAB:** a × (b × c) = (a·c)b − (a·b)c. Equality of the two association orders forces outer vectors collinear.
10. **a × b ⊥ a and ⊥ b** — kills contradictory-data questions instantly (the dropped NIMCET 2025 Q42).
11. **Equal angles with axes ⇒ direction cosines 1/√3 each;** sum of projections = √3 × magnitude.
12. **Scope:** JMI keeps vectors; NIMCET 2026 dropped the unit (learn basics, don't over-invest); CUET excludes it.

## FAQ — PYQ Patterns

### Q: How do I compute a dot product like (5î + ĵ − 3k̂)·(3î − 4ĵ + 7k̂)?
Multiply matching components and add: 15 − 4 − 21 = −10. JMI 2024 Q33.

### Q: How do I find the projection of one vector on another?
Projection of a on b = (a·b)/|b|. For a = (2,3,1), b = (−2,1,2): 1/3. NIMCET 2025 Q3.

### Q: How do I compute work when force and displacement are at an angle?
W = |F||d|cos θ. 180 N, 25 m, 45° → 4500/√2 ≈ 3.18 × 10³ J (NIMCET 2024 Q1); 40 N, 3 m, 60° → 60 J (NIMCET 2024 Q46).

### Q: How do I find λ from a scalar triple product value or a parallelepiped volume?
Write the determinant with the three vectors as rows, expand, set |det| = given volume, solve both sign branches, keep option-compatible roots. NIMCET 2022 Q5 (λ = 2, −6), 2022 Q35 (α = 9/2), 2025 Q40 (λ = 2), 2024 Q4 (correct expansion gives m = 1 or 9 — the printed key −1 conflicts with the arithmetic; flagged in Section 4).

### Q: How do I test coplanarity, and what does it give for special vectors?
Coplanar ⇔ [a b c] = 0. For (a,a,c), (1,0,1), (c,c,b) this gives c² = ab, the geometric mean (NIMCET 2022 Q23). For the λ²-diagonal family, (t−1)²(t+2) = 0 with t = λ² ≥ 0 gives exactly 2 values λ = ±1 (NIMCET 2024 Q35).

### Q: Can a scalar triple product be independent of its variables?
Yes — expand and watch cancellation: [a b c] for (1,0,−1), (x,1,1−x), (y,x,1+x−y) equals 1 for all x, y (NIMCET 2023 Q20). Row operations expose the structure fastest.

### Q: How do I recover b when a·b and a × b are both given?
Screen options with the dot condition, confirm with the cross (NIMCET 2022 Q15: b = 5î + ĵ + 2k̂). Without options, solve the linear system or use b = ((a·b)a − a × (a × b))/|a|².

### Q: When does (a × b) × c = a × (b × c) hold?
Expand both by BAC − CAB: equality forces (b·c)a = (a·b)c, i.e. a and c collinear. NIMCET 2022 Q21.

### Q: How do I evaluate expressions like (2a + b)·[(a × b) × (a − 2b)] for orthonormal a, b?
Use (a×b)×a = b and (a×b)×b = −a when a, b are perpendicular unit vectors; the expression becomes |2a + b|² = 5. NIMCET 2023 Q14. A similar cross-magnitude + distance setup gives A·C = 2 in NIMCET 2023 Q15.

### Q: Given |a|, |b|, |a + b|, how do I get |a − b| without the angle?
Parallelogram law: |a−b|² = 2(|a|²+|b|²) − |a+b|². 3, 4, 1 → 7. NIMCET 2025 Q32. Squaring magnitude conditions also solves NIMCET 2023 Q21 (parallel) and 2025 Q26 (λ = 3).

### Q: A vector of magnitude 5 makes equal angles with the axes — sum of axis projections?
Each direction cosine = 1/√3, each projection 5/√3, total 15/√3 = 5√3. NIMCET 2023 Q48.

### Q: How do I find the vector of given magnitude parallel to a combination like 2a − b + 3c?
Compute the combination, take its magnitude, scale: required = √22 × (3,−3,2)/√22 = (3,−3,2). NIMCET 2025 Q31.

### Q: How do I handle direction-based walks (north-east then north-west)?
Convert each leg to components with (±î ± ĵ)/√2 and add: 3 NE + 4 NW = (−î + 7ĵ)/√2. NIMCET 2024 Q47.

### Q: What is a sink field?
A vector field with negative divergence everywhere: div A = 2 − 6 + 3 = −1 for the given field, so it is a sink (NIMCET 2024 Q40). Positive divergence = source, zero = solenoidal.

### Q: What about the angle-locus question with cos⁻¹(3/√20)?
Method: plug each option (x,y) into cos θ = (a·b)/(|a||b|). The key selects (0,1) (NIMCET 2023 Q41), but its cosine 2/√10 does not equal 3/√20 exactly — the printed data appear inconsistent; trust the method over the memorized key.

## Quick Revision Sheet

- |a| = √(a₁²+a₂²+a₃²); unit vector â = a/|a|; required-magnitude vector = M·a/|a|.
- a·b = Σaᵢbᵢ = |a||b|cos θ; ⊥ ⇔ dot 0; parallel ⇔ cross 0 (or dot = ±|a||b|).
- Projection of a on b = (a·b)/|b|; work W = |F||d|cos θ.
- |a × b| = |a||b|sin θ = parallelogram area; triangle = ½; from diagonals ½|d₁ × d₂|.
- [a b c] = det(rows a,b,c); volume = |det|; coplanar ⇔ det = 0; tetrahedron = |det|/6.
- det with t diagonal, 1 off-diagonal (3×3) = (t−1)²(t+2).
- BAC − CAB: a × (b × c) = (a·c)b − (a·b)c; cross product not associative.
- (a × b) ⊥ a, b always; a·b = |a||b| ⇒ angle 0.
- |a±b|² = |a|² + |b|² ± 2a·b; |a+b|² + |a−b|² = 2(|a|²+|b|²).
- Direction cosines: l²+m²+n² = 1; equal angles ⇒ 1/√3 each; axis projections |a|l, |a|m, |a|n.
- Compass units: NE (î+ĵ)/√2, NW (−î+ĵ)/√2.
- div A = ∂A₁/∂x + ∂A₂/∂y + ∂A₃/∂z; negative → sink, positive → source, zero → solenoidal.
- Scope: JMI yes; NIMCET historical #1 but dropped from 2026 units; CUET no.