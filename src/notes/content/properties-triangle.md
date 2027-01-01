Properties of triangles — the "solution of triangles" unit — is **explicitly listed in the revised NIMCET 2026 syllabus**, and the 2017–2025 trend counts ~21 questions. The digest carries **4 NIMCET PYQs (2022–2026)**, two of them from 2026 itself, signalling rising weight. JMI's Class-X syllabus also includes triangle basics. **CUET PG excludes trigonometry**, so the sine/cosine-rule machinery here is NIMCET + JMI scope. The topic is a compact formula system: the **sine rule a/sin A = 2R**, the **cosine rule**, **Napier's analogy**, four area formulas, and the radius relations **r = Δ/s, R = abc/4Δ**. This note derives each, works every PYQ pattern, and ends with the equilateral-triangle facts (r : R = 1 : 2) that make free-mark questions.

## 1. Notation and the Sine Rule

Standard notation for triangle ABC: sides **a = BC, b = CA, c = AB** (each side named by the opposite angle's lowercase), angles A + B + C = π, semi-perimeter **s = (a+b+c)/2**, area **Δ**, circumradius **R**, inradius **r**.

**Sine rule:** a/sin A = b/sin B = c/sin C = **2R**.

Why 2R: draw the circumcircle; the chord BC = a subtends angle A at the circumference, and a chord subtending an inscribed angle A has length 2R sin A (extend to the diameter and use the right angle in a semicircle). Three consequences you will use constantly:

- **a = 2R sin A** (side ↔ sine conversion),
- sides are proportional to sines: **a : b : c = sin A : sin B : sin C**,
- **(a − b)/(a + b) = (sin A − sin B)/(sin A + sin B)** — ratios survive the conversion.

**Example 1 (NIMCET 2023 Q4):** The perimeter of △ABC is 6 times the arithmetic mean of the sines of its angles; a = 1. Find A.
- AM of sines = (sin A + sin B + sin C)/3, so the condition is a + b + c = 6 × (Σ sin)/3 = 2(sin A + sin B + sin C).
- Substitute a = 2R sin A etc.: 2R(sin A + sin B + sin C) = 2(sin A + sin B + sin C).
- The sine sum is positive, so **2R = 2 ⇒ R = 1**.
- sin A = a/(2R) = 1/2 ⇒ **A = π/6** (the option-consistent acute value).

> **Trick:** Any condition mixing *sides* with *sines of angles* is a sine-rule substitution in disguise. Replace every side by 2R sin(angle); the common factor Σ sin usually cancels, leaving R directly.

**Example 2:** If sin²A + sin²B = sin²C, then a² + b² = c² (multiply by 4R²) — the triangle is right-angled at C. Sine-rule conversion turns trig conditions into side conditions instantly.

## 2. Cosine Rule and Projection Formula

**Cosine rule:** a² = b² + c² − 2bc cos A, and cyclic versions. Rearranged: **cos A = (b² + c² − a²)/(2bc)**. It is Pythagoras plus a correction term — at A = 90° the correction vanishes.

Use it when you know **SAS** (two sides + included angle → third side) or **SSS** (three sides → any angle). The sine rule handles **ASA/AAS** and the ambiguous **SSA** case.

```mermaid
flowchart TD
  A["Solve a triangle"] --> B{"What is given?"}
  B -->|"SAS: two sides +<br/>included angle"| C["Cosine rule → third side,<br/>then sine rule for angles"]
  B -->|"SSS: three sides"| D["Cosine rule → largest angle<br/>(opposite longest side)"]
  B -->|"ASA / AAS"| E["Third angle = π − sum,<br/>sine rule for sides"]
  B -->|"SSA: two sides +<br/>non-included angle"| F["Sine rule; check the<br/>ambiguous case (0, 1, 2 triangles)"]
```

**Example 3 (NIMCET 2026 Q47):** From point P, the western-most pond point A is 60 m away, the northern-most point B is 80 m away, and the angle APB = 60°. Find AB.
- SAS ⇒ cosine rule: AB² = 60² + 80² − 2·60·80·cos 60°.
- = 3600 + 6400 − 9600 × (1/2) = 10000 − 4800 = 5200.
- AB = √5200 = √(400 × 13) = **20√13 m**.

> **Trap:** cos 60° = 1/2, not √3/2. The 60°-vs-30° cosine swap changes 5200 into 10000 − 4800√3 and lands you on a decoy option. Also simplify surds fully: √5200 = 20√13, and options like 10√13 or 13√20 differ by exact factors — factor out the largest perfect square.

**Projection formula:** **a = b cos C + c cos B** (and cyclic). Geometrically, side a is the sum of the projections of the other two sides onto it. It is the standard tool for simplifying expressions like b cos C + c cos B in identity-verification questions.

**Example 4:** Simplify (b cos C + c cos B)/a. By projection the numerator is a, so the value is 1. Questions of the form "which identity is NOT correct" (2026 Q46, next section) often hide a projection or sine-rule rewrite.

## 3. Napier's Analogy (Law of Tangents)

**tan((A − B)/2) = ((a − b)/(a + b)) · cot(C/2).**

Since (A+B)/2 = π/2 − C/2, we have cot(C/2) = tan((A+B)/2), so the analogy also reads **(a − b)/(a + b) = tan((A−B)/2)/tan((A+B)/2)** — the *law of tangents*. Derivation sketch: (a−b)/(a+b) = (sin A − sin B)/(sin A + sin B) by the sine rule; sum-to-product gives 2cos((A+B)/2)sin((A−B)/2) over 2sin((A+B)/2)cos((A−B)/2) = tan((A−B)/2)·cot((A+B)/2).

Three equivalent correct forms — memorize all, because the exam tests exactly which one is *wrong*:

| Correct form | Uses |
|---|---|
| (a−b)/(a+b) = tan((A−B)/2) · cot((A+B)/2) | half-sum |
| (a−b)/(a+b) = tan((A−B)/2) · tan(C/2) | cot((A+B)/2) = tan(C/2) |
| (a−b)/(a+b) = (sin A − sin B)/(sin A + sin B) | sine rule |

**Example 5 (NIMCET 2022 Q34):** tan((A−B)/2) = (1/3)·tan((A+B)/2). Find the ratio of the opposite sides.
- Napier: tan((A−B)/2) = ((a−b)/(a+b))·cot(C/2), and tan((A+B)/2) = cot(C/2).
- The given condition becomes ((a−b)/(a+b))·cot(C/2) = (1/3)·cot(C/2).
- Cancel cot(C/2): (a−b)/(a+b) = 1/3 ⇒ 3a − 3b = a + b ⇒ 2a = 4b ⇒ **a : b = 2 : 1**.

**Example 6 (NIMCET 2026 Q46):** With ∠C ≠ π/2, which statement is NOT correct? The options include the sine rule, the sine-ratio form, the cot((A+B)/2) form — all valid — and **(a−b)/(a+b) = tan((A−B)/2)/tan(C/2)**, which is the false one: the correct version *multiplies* by tan(C/2), it does not divide. (Dividing by tan(C/2) = multiplying by cot(C/2) = tan((A+B)/2), which would make the right side tan((A−B)/2)·tan((A+B)/2) — a different quantity.)

> **Trap:** The exam's favourite switch is **× tan(C/2) vs ÷ tan(C/2)**. Anchor one correct form — (a−b)/(a+b) = tan((A−B)/2)·tan(C/2) — and test options against it. Sanity check with an equilateral perturbation: if a = b then A = B and both sides must be 0; the divide-version also gives 0, so use a second check like A − B small with C fixed to see the scale mismatch.

> **Remember:** cot(C/2) = tan((A+B)/2) and tan(C/2) = cot((A+B)/2) — half-angle complements. Every Napier form is one of these substitutions away from another.

## 4. Area: Four Formulas for Four Situations

| Given | Formula |
|---|---|
| Two sides + included angle (SAS) | Δ = ½ ab sin C = ½ bc sin A = ½ ca sin B |
| Three sides (SSS) | Heron: Δ = √(s(s−a)(s−b)(s−c)) |
| Sides + circumradius | Δ = abc/(4R) |
| Sides + inradius | Δ = rs |

**Example 7:** Sides 13, 14, 15. s = 21; Δ = √(21·8·7·6) = √7056 = 84. Then R = abc/4Δ = 13·14·15/336 = 2730/336 = 65/8, and r = Δ/s = 84/21 = 4. One triangle, every radius — this 13-14-15 triangle is a coaching favourite; know Δ = 84, r = 4, R = 65/8 on sight.

**Example 8:** Two sides 5 and 8 with included angle 30°: Δ = ½·5·8·½ = 10. If instead the *area* is 10 with sides 5, 8, then sin C = 1/2 gives C = 30° **or 150°** — the sine ambiguity strikes area questions too; both are valid unless the problem restricts the angle.

**Half-angle formulas (from Heron):**

- sin(A/2) = √((s−b)(s−c)/(bc)), cos(A/2) = √(s(s−a)/(bc))
- **tan(A/2) = √((s−b)(s−c)/(s(s−a)))** = r/(s−a)
- sin A = 2Δ/(bc) (double of the area formula)

The form **tan(A/2) = r/(s−a)** links the incircle to the half-angles and proves r = (s−a)tan(A/2) — handy in radius questions.

```mermaid
flowchart TD
  A["Area / radius question"] --> B{"What data?"}
  B -->|"SAS"| C["Δ = ½ ab sin C"]
  B -->|"SSS"| D["Heron with s = (a+b+c)/2"]
  B -->|"R involved"| E["Δ = abc/4R,<br/>a = 2R sin A"]
  B -->|"r involved"| F["Δ = rs,<br/>tan(A/2) = r/(s−a)"]
  C --> G["Bridge: r = Δ/s,<br/>R = abc/4Δ"]
  D --> G
  E --> G
  F --> G
```

## 5. Inradius, Circumradius, and the Equilateral Facts

**Core relations:**

- **r = Δ/s** (area split into three triangles of height r).
- **R = abc/(4Δ)** (from Δ = ½ab sin C and sin C = c/2R).
- r = 4R sin(A/2) sin(B/2) sin(C/2); R ≥ 2r always (Euler), equality iff equilateral.
- Right triangle with legs p, q and hypotenuse h: **r = (p + q − h)/2**, R = h/2. (3-4-5: r = 1, R = 2.5.)

**Equilateral triangle of side a — memorize the whole block:**

| Quantity | Value |
|---|---|
| Area Δ | (√3/4)a² |
| Height | (√3/2)a |
| Circumradius R | a/√3 |
| Inradius r | a/(2√3) |
| **r : R** | **1 : 2** |
| r : R : height | 1 : 2 : 3 |

The centroid, incentre, circumcentre, and orthocentre all coincide; the common centre splits each median in ratio 2 : 1, which is *why* R = 2r: the centre-to-vertex distance (R) is twice the centre-to-side distance (r) along the same median.

**Example 9:** An equilateral triangle has incircle area π. Then r = 1, R = 2, side a = 2√3, Δ = (√3/4)(12) = 3√3, and Δ = rs = 1 × (3·2√3)/2 = 3√3 ✓. Cross-checking two area formulas takes five seconds and catches slips.

**Example 10:** In a right triangle with legs 6, 8: hypotenuse 10, r = (6+8−10)/2 = 2, R = 5, Δ = 24, s = 12; verify r = Δ/s = 2 ✓. Ratio r : R = 2 : 5 — *not* 1 : 2; the 1 : 2 ratio is exclusive to equilateral triangles (Euler's R ≥ 2r with equality only there).

> **Trap:** "r : R = 1 : 2" characterizes the equilateral triangle. If a question gives r : R = 1 : 2, you may *conclude* equilateral and use every fact in the block — angles 60°, all centres coincident, etc.

## 6. Medians, Centroid, and Centre Facts

**Median length (Apollonius' theorem):** the median from A to the midpoint of a has length

**mₐ = ½√(2b² + 2c² − a²).**

Derivation: apply the cosine rule in the two half-triangles and add — the cos terms cancel. Check on an equilateral side a: mₐ = ½√(2a²+2a²−a²) = (√3/2)a ✓ (median = height there).

**Centroid G:** intersection of medians; divides each median **2 : 1** from the vertex; coordinates ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3). The three medians cut the triangle into **6 equal-area** small triangles; a single median halves the area.

**Centre quick facts:**

| Centre | Intersection of | Key fact |
|---|---|---|
| Centroid G | medians | 2:1 split; area halved by each median |
| Incentre I | angle bisectors | equidistant from sides; distance r |
| Circumcentre O | perpendicular bisectors | equidistant from vertices; distance R |
| Orthocentre H | altitudes | right triangle: H at the right-angle vertex |

Euler line: O, G, H are collinear with OG : GH = 1 : 2. In a right triangle O is the hypotenuse midpoint (R = hyp/2). Angle bisector from A divides BC in ratio **AB : AC = c : b** — the bisector theorem, occasionally the fastest route in ratio problems.

**Example 11:** Sides 5, 6, 7: median to side 7 is ½√(2·25 + 2·36 − 49) = ½√73. Sum of squares of medians = ¾(a²+b²+c²) — a standard identity worth memorizing: here ¾(25+36+49) = 82.5.

> **Remember:** Heights & distances crossover — equal elevations from all three vertices put the tower's foot at the **circumcentre** (NIMCET 2022 Q50 in the heights & distances note), with h = R tan α. Triangle centres are not decoration; NIMCET builds questions on them.

## Shortcut Tricks & Exam Hacks

1. **Sides ↔ sines:** replace a by 2R sin A whenever sides and sines mix; Σ sin cancels and R pops out (2023 Q4).
2. **SAS or SSS ⇒ cosine rule; ASA/AAS ⇒ sine rule.** Decide before computing.
3. **cos A = (b²+c²−a²)/2bc** — sign of the numerator tells acute/right/obtuse instantly (a² vs b²+c²).
4. **Napier anchor:** (a−b)/(a+b) = tan((A−B)/2)·tan(C/2). The wrong option divides instead of multiplies (2026 Q46).
5. **Given tan((A−B)/2) = k·tan((A+B)/2):** immediately (a−b)/(a+b) = k, so a : b = (1+k) : (1−k). For k = 1/3 → 2 : 1 without writing cot anything.
6. **13-14-15 triangle:** Δ = 84, s = 21, r = 4, R = 65/8. **3-4-5:** r = 1, R = 2.5. Recognize and skip Heron.
7. **Equilateral block:** Δ = (√3/4)a², R = a/√3, r = a/(2√3), r : R = 1 : 2, r : R : h = 1 : 2 : 3.
8. **Right triangle:** r = (legs sum − hyp)/2, R = hyp/2.
9. **Surd hygiene:** √5200 = 20√13. Factor out the largest square before matching options.
10. **Projection formula a = b cos C + c cos B** collapses mixed side-cosine expressions to a single side.
11. **R ≥ 2r** (equality iff equilateral) — eliminates impossible radius options.
12. **Median formula ½√(2b²+2c²−a²)** and Σm² = ¾Σa² for median questions; centroid splits 2 : 1.

## FAQ — PYQ Patterns

### Q: tan((A−B)/2) equals one-third of tan((A+B)/2) — what is a : b?
Napier's analogy cancels cot(C/2), leaving (a−b)/(a+b) = 1/3 ⇒ a : b = 2 : 1. NIMCET 2022 Q34.

### Q: Perimeter is 6 times the AM of the sines and a = 1 — find A.
a+b+c = 2Σsin with a = 2R sin A forces R = 1; sin A = 1/2 ⇒ A = π/6. NIMCET 2023 Q4.

### Q: Which triangle identity is NOT correct among sine-rule and Napier forms?
(a−b)/(a+b) = tan((A−B)/2)/tan(C/2) is false — the correct form multiplies by tan(C/2) (equivalently by cot((A+B)/2)). The sine rule, sine-ratio form, and cot form are all valid. NIMCET 2026 Q46.

### Q: Distances 60 m and 80 m with a 60° angle between the sight-lines — find the third side.
Cosine rule: AB² = 3600 + 6400 − 2·60·80·(1/2) = 5200 ⇒ AB = 20√13 m. NIMCET 2026 Q47.

### Q: How do I find r and R from the three sides?
Heron for Δ, then r = Δ/s and R = abc/(4Δ). For 13-14-15: Δ = 84, r = 4, R = 65/8. Standard NIMCET/JMI computation pattern.

### Q: What does r : R = 1 : 2 tell me?
The triangle is equilateral (Euler's R ≥ 2r with equality only there) — unlock 60° angles, coincident centres, R = a/√3, r = a/(2√3).

### Q: How long is a median, and how does the centroid split it?
mₐ = ½√(2b² + 2c² − a²); the centroid divides each median 2 : 1 from the vertex, and each median halves the area.

## Quick Revision Sheet

- a/sin A = b/sin B = c/sin C = 2R; a = 2R sin A; a : b : c = sin A : sin B : sin C.
- Cosine rule: a² = b² + c² − 2bc cos A; cos A = (b²+c²−a²)/(2bc).
- Projection: a = b cos C + c cos B.
- Napier: (a−b)/(a+b) = tan((A−B)/2)·cot((A+B)/2) = tan((A−B)/2)·tan(C/2).
- (a−b)/(a+b) = (sin A − sin B)/(sin A + sin B).
- cot(C/2) = tan((A+B)/2); tan(C/2) = cot((A+B)/2).
- Area: Δ = ½ab sin C = √(s(s−a)(s−b)(s−c)) = abc/(4R) = rs.
- r = Δ/s; R = abc/(4Δ); r = (s−a)tan(A/2) = 4R sin(A/2)sin(B/2)sin(C/2).
- tan(A/2) = √((s−b)(s−c)/(s(s−a))); sin(A/2) = √((s−b)(s−c)/bc).
- Euler: R ≥ 2r, equality iff equilateral ⇒ r : R = 1 : 2 characterizes equilateral.
- Equilateral: Δ = (√3/4)a², height (√3/2)a, R = a/√3, r = a/(2√3); r : R : h = 1 : 2 : 3.
- Right triangle: r = (p+q−h)/2, R = h/2; 3-4-5 gives r = 1, R = 2.5.
- Median mₐ = ½√(2b²+2c²−a²); Σm² = ¾(a²+b²+c²); centroid 2 : 1; 6 equal areas.
- Bisector theorem: bisector from A cuts BC in ratio c : b.
- Equal elevations from vertices ⇒ foot at circumcentre, h = R tan α.
- Scope: NIMCET 2026 "solution of triangles" + JMI; CUET PG excludes trigonometry.