The hyperbola closes the conic family and, while lighter in volume (**4 NIMCET questions 2022–2026 and 1 CUET PG question** in the digest, ~13 across 2017–2025), it produces the *hardest* coordinate-geometry items on the paper — NIMCET 2025 Q20's focal-geometry question is a genuine rank-decider. It's in all three exams, and NIMCET 2026's "tangents and normals to conics" makes the tangent/asymptote toolkit compulsory. The whole topic runs on the sign-flipped ellipse formulas: e = √(1 + b²/a²), c² = a² + b², plus one new object — the **asymptotes** y = ±(b/a)x. This note covers standard and shifted forms, conjugate and rectangular hyperbolas, confocal matching, tangents/normals, the constant-area asymptote triangle, and full solutions of every digest pattern including the advanced one.

## 1. Standard Form and the Sign-Flipped Ellipse Rules

For **x²/a² − y²/b² = 1**: centre origin, transverse axis along x, vertices (±a, 0), **no real points for |x| < a** (the curve has two separate branches).

- **Eccentricity e = √(1 + b²/a²) > 1**; b² = a²(e² − 1).
- **c² = a² + b²**, foci (±ae, 0) = (±c, 0); directrices x = ±a/e.
- **Latus rectum = 2b²/a**, endpoints (±ae, ±b²/a) — same expression as the ellipse.
- **Focal difference:** |SP − S′P| = **2a** (ellipse *adds*, hyperbola *subtracts*).
- **Asymptotes: y = ±(b/a)x**, i.e. bx − ay = 0 and bx + ay = 0. The hyperbola approaches them but **never meets them** — that's why statement (D) of CUET 2024 Q28 ("bx − ay = 0 meets x²/a² − y²/b² = 1") is false.

If the equation is **y²/b² − x²/a² = 1** (positive y² term), the transverse axis is vertical: foci (0, ±be), vertices (0, ±b), and |y| ≥ b. **The positive term tells you the axis** — unlike the ellipse, it's not about which denominator is bigger.

```mermaid
flowchart TD
  A["Conic by eccentricity"] --> B{"e value"}
  B -->|"e = 0"| C["Circle"]
  B -->|"0 < e < 1"| D["Ellipse: c² = a² - b²"]
  B -->|"e = 1"| E["Parabola"]
  B -->|"e > 1"| F["Hyperbola: c² = a² + b²"]
  F --> G{"a = b?"}
  G -->|yes| H["Rectangular: e = √2, asymptotes ⊥"]
  G -->|no| I["General hyperbola"]
```

> **Remember:** three sign flips from the ellipse: e = √(1 **+** b²/a²), c² = a² **+** b², focal **difference** 2a. LR = 2b²/a and the T = 0 rule stay identical.

## 2. Conjugate and Rectangular Hyperbolas

The **conjugate hyperbola** of x²/a² − y²/b² = 1 is x²/a² − y²/b² = **−1** (i.e. y²/b² − x²/a² = 1): same asymptotes, branches in the other pair of regions, transverse/conjugate axes swapped. If their eccentricities are e₁, e₂:

**1/e₁² + 1/e₂² = 1.** (Proof: e₁² = (a²+b²)/a², e₂² = (a²+b²)/b²; the reciprocals add to (a²+b²)/(a²+b²) = 1.)

A **rectangular (equilateral) hyperbola** has a = b: x² − y² = a², **e = √2**, asymptotes y = ±x (perpendicular). The rotated form **xy = c²** is the same curve turned 45°, with parametric point (ct, c/t) — asymptotes are the coordinate axes.

| Quantity | x²/a² − y²/b² = 1 | Conjugate | Rectangular x²−y²=a² |
|---|---|---|---|
| e | √(1+b²/a²) | √(1+a²/b²) | √2 |
| Foci | (±ae, 0) | (0, ±be₂) | (±a√2, 0) |
| LR | 2b²/a | 2a²/b | 2a |
| Asymptotes | y = ±(b/a)x | same | y = ±x |

## 3. Shifted Hyperbola: Complete Both Squares

### Q: Foci of x² + 2x − 4y² + 8y − 7 = 0 (NIMCET 2023 Q18)

Group and complete: (x² + 2x) − 4(y² − 2y) = 7 → (x+1)² − 1 − 4[(y−1)² − 1] = 7 → (x+1)² − 4(y−1)² = 4. Divide by 4:

**(x+1)²/4 − (y−1)²/1 = 1.** Centre (−1, 1), a² = 4, b² = 1, c = √(4+1) = √5. Transverse axis horizontal → foci **(−1 ± √5, 1)**.

> **Trap:** Watch the factored −4: completing the square inside the bracket adds −4·(−1) = +4 to the left side, not −1. Sign bookkeeping inside a negative factor is where marks die. Always re-expand mentally to check.

> **Trick:** For any shifted conic, find the **centre first** (complete squares), then compute shape parameters (a, b, c, e) exactly as if the centre were the origin, then translate the foci/vertices/directrices by the centre. Shape parameters never change under shifts.

## 4. Confocal Ellipse–Hyperbola Problems

Same foci ⇒ same c. Ellipse: c² = a² − b². Hyperbola: c² = A² + B², with c = Ae.

### Q: Hyperbola confocal with x²/25 + y²/9 = 1, eccentricity 2. Equation? (CUET 2026 Q24)

Ellipse: c = √(25 − 9) = 4 → foci (±4, 0). Hyperbola: ae = 4 with e = 2 → **a = 2**; b² = a²(e² − 1) = 4·3 = **12**. Equation: **x²/4 − y²/12 = 1**.

The reverse direction (NIMCET 2022 Q49, worked in the ellipse note): normalize the hyperbola's RHS to 1 first, then set a² − b² = A² + B².

**Bonus fact:** a confocal ellipse and hyperbola always **cut orthogonally** — their tangent slopes at any common point multiply to −1. If a question says "confocal conics intersect at angle…", the answer is 90° without computation.

## 5. Tangents, Normals, Director Circle

For x²/a² − y²/b² = 1:

| Form | Tangent |
|---|---|
| Point (x₁,y₁) on curve | **xx₁/a² − yy₁/b² = 1** (T = 0) |
| Parametric (a sec θ, b tan θ) | **(x/a)sec θ − (y/b)tan θ = 1** |
| Slope m | **y = mx ± √(a²m² − b²)** |

- Touch condition for y = mx + c: **c² = a²m² − b²** (ellipse: +b²; note the minus, and real tangents of slope m exist only if |m| > b/a). Lines shallower than the asymptotes (|m| < b/a) always cut both branches; steeper lines miss the curve entirely when c² < a²m² − b².
- **Normal at (x₁,y₁): a²x/x₁ + b²y/y₁ = a² + b²** (ellipse had minus and a²−b²; both signs flip).
- **Director circle: x² + y² = a² − b²** — exists only when a > b; if a = b it shrinks to a point (no perpendicular tangent pairs except degenerate), if a < b it's imaginary.
- **Chord of contact** T = 0; pair of tangents SS₁ = T²; midpoint chord T = S₁ — same machinery as the ellipse.
- Parametric point **(a sec θ, b tan θ)**; also (a cosh u, b sinh u) rarely needed. For xy = c²: point (ct, c/t), tangent x/t + ty = 2c.

```mermaid
flowchart TD
  A["Line y = mx + c vs hyperbola"] --> B{"c² vs a²m² - b²"}
  B -->|"c² = a²m² - b²"| C["Tangent"]
  B -->|"c² > a²m² - b²"| D["Secant: two intersection points"]
  B -->|"c² < a²m² - b²"| E["No real intersection"]
  C --> F["Contact via T = 0 comparison"]
```

## 6. Asymptotes: the Constant-Area Triangle

Key structural facts:
- Hyperbola and its asymptote pair differ only by a constant: x²/a² − y²/b² = 1 vs = 0. So "hyperbola whose asymptotes are …" is instantly x²/a² − y²/b² = k, one condition fixes k.
- A tangent's segment between the asymptotes is **bisected at the point of contact**.
- The triangle formed by **any tangent and the two asymptotes has constant area ab** (independent of the point!). For the rectangular hyperbola x² − y² = a², that's a·a = a².

### Q: Area of the triangle in the right half-plane formed by x−y=0, x+y=0 and a tangent to x²−y²=a² (NIMCET 2026 Q32)

The two lines are exactly the asymptotes. Tangent at (a sec θ, a tan θ): x sec θ − y tan θ = a.
- Meets y = x at P(t, t): t(sec θ − tan θ) = a → t = a/(sec θ − tan θ).
- Meets y = −x at Q(s, −s): s(sec θ + tan θ) = a → s = a/(sec θ + tan θ).
- ts = a²/(sec²θ − tan²θ) = a² (identity sec² − tan² = 1).

Area of triangle OPQ with O the origin = ½|x_P·y_Q − x_Q·y_P| = ½|t(−s) − s·t| = ts = **a²**.

> **Trick:** Memorize "**tangent + asymptotes ⇒ triangle of area ab, contact point = midpoint of the intercepted segment**". NIMCET 2026's answer is then a² by inspection — no parametrization needed in the exam. The full derivation above is there so you trust it.

## 7. Counting Intersections of Two Conics

Method: **substitute one equation into the other, solve, then range-check every root** against both curves' domains. A root can satisfy the combined equation yet lie on neither real branch.

### Q: How many intersection points do y²/9 − x²/16 = 1 and x²/4 + (y−4)²/16 = 1 have? (NIMCET 2024 Q8)

Domains first: hyperbola needs **|y| ≥ 3**; ellipse (centre (0,4), vertical semi-axis 4) needs **0 ≤ y ≤ 8**. So any intersection has **y ∈ [3, 8]**.

From the hyperbola: x² = 16(y²/9 − 1). Substitute into the ellipse:
4(y²/9 − 1) + (y−4)²/16 = 1. Multiply by 144: 64y² − 576 + 9(y−4)² = 144 → **73y² − 72y − 576 = 0**.
Roots: y = (36 ± 12√301)/73 ≈ **3.34** or **−2.36**. Only 3.34 lies in [3, 8]; the negative root is rejected (|y| < 3 — off the hyperbola). That single y gives x² = 16(y²/9 − 1) > 0, hence x = ±(something): **2 intersection points**.

*Honest flag:* the digest's solution sketch writes the intermediate equation as "9y² − 64y = 0 → y = 0 or 64/9", which doesn't match the actual substitution (the correct quadratic is 73y² − 72y − 576 = 0). The keyed answer **2** is nevertheless correct — trust the substitute-and-range-check method, not that sketch.

> **Trap:** Algebraic roots ≠ geometric intersections. Always ask: does this root give x² ≥ 0 on *both* curves, and does it respect each curve's range (|y| ≥ b for a vertical hyperbola, the ellipse's bounding box)? Count x-signs too: one valid y with x² > 0 gives **two** points.

## 8. Advanced Focal Geometry (the NIMCET 2025 Rank-Decider)

### Q: M on the hyperbola with MF₂ ⊥ F₁F₂, H on MF₁ with OH ⊥ MF₁, |OH| = λ|OF₂|, λ ∈ (2/5, 3/5). Range of e? (NIMCET 2025 Q20)

Decode each condition:
1. **MF₂ ⊥ F₁F₂** means M is directly above the focus F₂(c, 0) → M is a **latus-rectum endpoint (c, b²/a)**.
2. **OH ⊥ MF₁** means |OH| is the **distance from O to the line F₁M**.
3. Line through F₁(−c, 0) and M(c, b²/a): direction (2c, b²/a) → equation **b²x − 2acy + b²c = 0**.
4. Distance from O: b²c/√(b⁴ + 4a²c²) = λc ⇒ λ = b²/√(b⁴ + 4a²c²).

Now convert to e: b² = a²(e²−1), c = ae, so b⁴ + 4a²c² = a⁴[(e²−1)² + 4e²] = a⁴(e²+1)². Hence

**λ = (e² − 1)/(e² + 1)** ⇒ e² = (1 + λ)/(1 − λ).

λ = 2/5 → e² = 7/3; λ = 3/5 → e² = 4. So **e ∈ (√(7/3), 2)**.

> **Trick:** Three translations solve every focal-geometry monster: "perpendicular to the focal axis at a focus" ⇒ latus-rectum endpoint; "perpendicular from O to a line" ⇒ point-to-line distance; everything in a, b, c ⇒ divide by a² to get pure e. The identity (e²−1)² + 4e² = (e²+1)² is worth memorizing — it's why the answer is so clean.

```mermaid
flowchart TD
  A["Focal geometry question"] --> B["MF2 ⊥ axis: M = (c, b²/a)"]
  B --> C["OH ⊥ F1M: distance from O to line F1M"]
  C --> D["λ = b²/√(b⁴+4a²c²)"]
  D --> E["Substitute b² = a²(e²-1), c = ae"]
  E --> F["λ = (e²-1)/(e²+1)"]
  F --> G["Invert: e² = (1+λ)/(1-λ), map the interval"]
```

## Shortcut Tricks & Exam Hacks

1. **Three sign flips from the ellipse:** e = √(1+b²/a²), c² = a²+b², focal difference 2a. LR = 2b²/a unchanged.
2. **Positive term = transverse axis.** y² first ⇒ vertical branches, |y| ≥ b.
3. **Asymptotes y = ±(b/a)x never meet the curve** — free true/false marks (CUET 2024 Q28 D).
4. **Conjugate pair:** 1/e₁² + 1/e₂² = 1; same asymptotes. Rectangular: a = b, e = √2, asymptotes ⊥; xy = c² is the 45° rotation.
5. **Confocal with ellipse:** c = √(a²−b²) of ellipse = Ae of hyperbola; with e given, a and b² fall out (CUET 2026 Q24).
6. **Confocal ellipse + hyperbola cut at 90°** — no computation needed.
7. **Tangent slope condition c² = a²m² − b²**; normal a²x/x₁ + b²y/y₁ = a² + b²; director circle x² + y² = a² − b² (only if a > b).
8. **Tangent + asymptotes triangle: area ab, constant; contact bisects the segment.** x² − y² = a² → area a² instantly.
9. **"Asymptotes given" ⇒ curve is (bx−ay)(bx+ay) = k**; one point fixes k.
10. **Intersection counting:** substitute, solve, then range-check (hyperbola |y| ≥ b, ellipse box); each surviving y with x² > 0 counts twice.
11. **Latus-rectum endpoint (c, b²/a)** is the answer to "point above the focus"; distance-from-O questions become |c-term|/√(...).
12. **λ = (e²−1)/(e²+1) ⇔ e² = (1+λ)/(1−λ)** — the NIMCET 2025 conversion; monotonic in λ, so endpoints map to endpoints.
13. **Complete squares with negative factors carefully:** −4(y²−2y) contributes +4 after completing, not −4.

## FAQ — PYQ Patterns

### Q: How do I find the foci of a shifted hyperbola like x²+2x−4y²+8y−7=0?
Complete both squares: (x+1)²/4 − (y−1)²/1 = 1. Centre (−1,1), c = √5, horizontal axis → foci (−1±√5, 1). NIMCET 2023 Q18.

### Q: Hyperbola sharing foci with a given ellipse, with e specified?
Ellipse c = √(25−9) = 4; hyperbola ae = 4, e = 2 → a = 2, b² = a²(e²−1) = 12 → x²/4 − y²/12 = 1. CUET 2026 Q24 (mirror of NIMCET 2022 Q49).

### Q: How many points do a hyperbola and an ellipse share?
Substitute x² from one into the other, solve the quadratic in y, keep only roots respecting both domains (|y| ≥ 3 and 0 ≤ y ≤ 8 here); one valid y → x = ±… → 2 points. NIMCET 2024 Q8. (Digest's intermediate equation is mis-transcribed; keyed answer 2 is right.)

### Q: Area of the triangle formed by a tangent to x²−y²=a² and the lines y=±x?
Those lines are the asymptotes; the tangent–asymptote triangle has constant area ab = a². Full parametric proof: ts = a² via sec²−tan² = 1. NIMCET 2026 Q32.

### Q: The λ–eccentricity focal question — how do I even start?
MF₂ ⊥ F₁F₂ ⇒ M = (c, b²/a); |OH| = distance from O to line F₁M = b²c/√(b⁴+4a²c²); setting = λc gives λ = (e²−1)/(e²+1), so λ ∈ (2/5, 3/5) ⇒ e ∈ (√(7/3), 2). NIMCET 2025 Q20.

### Q: Does an asymptote ever meet the hyperbola?
Never — bx − ay = 0 is an asymptote of x²/a² − y²/b² = 1; the statement "they meet" is false. CUET 2024 Q28 (statement D).

### Q: What are the hyperbola's tangent/normal forms for NIMCET 2026?
Tangent: xx₁/a² − yy₁/b² = 1, (x/a)secθ − (y/b)tanθ = 1, y = mx ± √(a²m²−b²). Normal: a²x/x₁ + b²y/y₁ = a² + b². Director circle x² + y² = a² − b² (a > b only).

### Q: What's special about the conjugate and rectangular hyperbolas?
Conjugate: same asymptotes, axes swapped, 1/e₁² + 1/e₂² = 1. Rectangular: a = b, e = √2, perpendicular asymptotes; xy = c² form has point (ct, c/t) and tangent x/t + ty = 2c.

## Quick Revision Sheet

- x²/a² − y²/b² = 1: e = √(1+b²/a²) > 1; b² = a²(e²−1); c² = a²+b²; foci (±ae,0); directrices x = ±a/e.
- Vertices (±a,0); |x| ≥ a; LR = 2b²/a; |SP − S′P| = 2a; focal distances |ex₁ ± a|.
- Positive term sets the axis: y²/b² − x²/a² = 1 ⇒ vertical, foci (0,±be), |y| ≥ b.
- Asymptotes y = ±(b/a)x; never meet the curve; hyperbola = asymptote pair + constant.
- Conjugate: RHS −1, same asymptotes, 1/e₁² + 1/e₂² = 1. Rectangular: e = √2; xy = c² rotated form.
- Confocal with ellipse: a²−b² (ellipse) = A²+B² (hyperbola); confocal pair cuts orthogonally.
- Tangent: T = 0 (xx₁/a² − yy₁/b² = 1); parametric (x/a)secθ − (y/b)tanθ = 1; slope y = mx ± √(a²m²−b²).
- Touch condition c² = a²m² − b²; real slope tangents need |m| > b/a.
- Normal: a²x/x₁ + b²y/y₁ = a² + b². Director circle x² + y² = a² − b² (exists iff a > b).
- Tangent–asymptote triangle: constant area ab; contact point bisects the intercepted segment.
- Parametric (a secθ, b tanθ); LR endpoint (c, b²/a); sec²θ − tan²θ = 1.
- λ = distance-from-O ratio = (e²−1)/(e²+1); invert e² = (1+λ)/(1−λ); (e²−1)²+4e² = (e²+1)².
- Intersections: substitute → quadratic → range-check both curves → count ±x.
- Shifted conic: centre from completing squares; shape params unchanged; translate foci by centre.