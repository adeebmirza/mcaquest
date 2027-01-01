The ellipse is NIMCET's favourite conic after the parabola: **6 NIMCET questions (2022–2026) and 2 CUET PG questions** in the digest, with the research logging ~17 ellipse questions across 2017–2025 — historically one of the top coordinate-geometry scorers. It is in all three exams (JMI Class XII conics included). Nearly every question is one of five templates: read the standard form, build the equation from eccentricity/directrix data, use the focal-sum definition SP + S′P = 2a, match foci with a hyperbola, or write a tangent/normal — the last now explicitly in NIMCET's 2026 syllabus. This note teaches each template with the full working, including the orthogonal-intersection and general-conic-identification questions that look hard but reduce to two lines of algebra.

## 1. Standard Form, Orientation, and the a–b–e Triangle

For **x²/a² + y²/b² = 1 with a > b**: centre origin, **major axis along x**, vertices (±a, 0), minor endpoints (0, ±b), foci (±ae, 0), directrices x = ±a/e.

- **Eccentricity: e = √(1 − b²/a²)**, always 0 < e < 1.
- **b² = a²(1 − e²)** — the workhorse identity.
- Focal distance c = ae with **c² = a² − b²** (note the *minus* — hyperbola uses plus).
- **Latus rectum = 2b²/a**, endpoints (±ae, ±b²/a).
- **Focal sum:** for any point P on the ellipse, SP + S′P = **2a**; focal distances are a ± ex₁.

**If the bigger denominator sits under y², everything rotates 90°:** major axis vertical, foci (0, ±be) with e = √(1 − a²/b²), directrices y = ±b/e, LR = 2a²/b.

```mermaid
flowchart TD
  A["x²/p + y²/q = 1"] --> B{"Which denominator is larger?"}
  B -->|"p > q"| C["Major axis horizontal<br/>a²=p, b²=q"]
  B -->|"q > p"| D["Major axis vertical<br/>a²=q, b²=p (swap roles)"]
  C --> E["e = √(1 - b²/a²), foci (±ae, 0)"]
  D --> F["e = √(1 - minor/major), foci on y-axis"]
  E --> G["LR = 2b²/a, directrix x = ±a/e"]
  F --> G2["LR = 2(minor)²/major, directrix y = ±a/e"]
```

### Q: Major axis length and vertices of 3x² + 2y² = 6 (CUET 2025 Q26)

Divide by 6: x²/2 + y²/3 = 1. The **larger denominator 3 is under y²** → major axis vertical, semi-major √3. Major axis = **2√3**, vertices **(0, ±√3)**.

> **Trap:** Don't assume a² is under x². "a" always means the **semi-major** axis — find the bigger denominator first, then name it a². Half of all ellipse orientation mistakes die here.

> **Remember:** e = √(1 − b²/a²) regardless of orientation (b = semi-minor, a = semi-major). Circle is the e → 0 limit (a = b).

## 2. Building the Ellipse from e + Directrix (or Foci)

The directrix is at distance **a/e** from the centre; the focus at **ae**. Given e and one directrix, you get a immediately, then b² = a²(1 − e²).

### Q: e = 1/3, directrix x = 9, centre origin. Equation? (NIMCET 2022 Q48)

a/e = 9 → a = 9 × (1/3) = 3. b² = 9(1 − 1/9) = 8. Ellipse x²/9 + y²/8 = 1 → **8x² + 9y² = 72**.

### Q: e = 1/2, directrix x = −4 — then find the normal at (1, 3/2) (NIMCET 2026 Q31)

a/e = 4 → a = 2, b² = 4(1 − 1/4) = 3. Ellipse **x²/4 + y²/3 = 1**; check (1, 3/2): 1/4 + (9/4)/3 = 1/4 + 3/4 = 1 ✓ on the curve.
Normal formula (§5): a²x/x₁ − b²y/y₁ = a² − b² → 4x/1 − 3y/(3/2) = 4 − 3 → **4x − 2y = 1**.

> **Trick:** Directrix x = ±a/e and focus x = ±ae are a *pair*: multiplying gives a², dividing gives e². From "focus 2, directrix 8": a² = 16, e² = 1/4 in one step.

**Shifted ellipse:** complete both squares. CUET 2024 Q31 part A: x² − 4x + 4y² + 4y = 12 → (x−2)² + 4(y + ½)² = 12 + 4 + 1 = 17 → denominators 17 and 17/4 → e = √(1 − ¼) = **√3/2**. The shift moves the centre but never changes e, axes lengths, or LR.

## 3. The Focal-Sum Definition: SP + S′P = 2a

When foci are given (even at ugly coordinates) and a point on the ellipse is known, **don't build the equation** — use the definition.

### Q: Foci (4,3) and (12,5), ellipse passes through the origin. Find e. (NIMCET 2024 Q16)

- 2a = sum of distances from origin to the foci = √(16+9) + √(144+25) = 5 + 13 = **18** → a = 9.
- 2ae = distance between foci = √(8² + 2²) = √68 = 2√17.
- e = 2√17/18 = **√17/9**.

> **Trick:** e = (distance between foci)/(sum of focal distances of any known point). Both are pure distance-formula computations — the ellipse's tilted axis never matters. Recognize the 5–13 Pythagorean-friendly numbers NIMCET chose.

**Focal-distance formulas** (horizontal ellipse): SP = a − ex₁, S′P = a + ex₁. So the maximum focal distance is a + ae = a(1+e) (far vertex) and minimum a(1−e) (near vertex) — instant answers for "greatest/least distance from a focus" questions.

## 4. Confocal Conics: Ellipse ↔ Hyperbola Foci Matching

Ellipse x²/a² + y²/b² = 1 has c² = a² − b²; hyperbola x²/A² − y²/B² = 1 has c² = A² + B². **Same foci ⇒ a² − b² = A² + B².** One equation links the two curves.

### Q: Foci of x²/25 + y²/b² = 1 coincide with those of x²/144 − y²/81 = 1/25. Find b². (NIMCET 2022 Q49)

First **normalize the hyperbola** (RHS must be 1): multiply by 25 → x²/(144/25) − y²/(81/25) = 1. Its c² = (144 + 81)/25 = 225/25 = 9. Ellipse: 25 − b² = 9 → **b² = 16**.

> **Trap:** x²/144 − y²/81 = 1/25 is NOT in standard form. Divide through by the RHS before reading A², B². This normalization step is the entire question.

The mirror-image pattern appears from the hyperbola side: CUET 2026 Q24 asks for the hyperbola confocal with x²/25 + y²/9 = 1 with e = 2 — ellipse c = √(25−9) = 4, hyperbola ae = 4 with e = 2 → a = 2, b² = a²(e²−1) = 12 → x²/4 − y²/12 = 1 (worked fully in the hyperbola note).

**Bonus identity:** if an ellipse and hyperbola are confocal *and* intersect orthogonally, they form a classic orthogonal family; and for the hyperbola/conjugate pair, 1/e₁² + 1/e₂² = 1. Keep the c² bookkeeping straight: **ellipse subtracts, hyperbola adds**.

## 5. Tangents, Normals, Director Circle (NIMCET 2026 Additions)

For x²/a² + y²/b² = 1:

| Form | Tangent | Notes |
|---|---|---|
| Point (x₁,y₁) on curve | **xx₁/a² + yy₁/b² = 1** (T = 0) | replace x²→xx₁, y²→yy₁ |
| Parametric (a cos θ, b sin θ) | **(x/a)cos θ + (y/b)sin θ = 1** | eccentric angle θ |
| Slope m | **y = mx ± √(a²m² + b²)** | touches iff c² = a²m² + b² |

- **Normal at (x₁,y₁): a²x/x₁ − b²y/y₁ = a² − b².** (Slope of tangent is −b²x₁/(a²y₁); normal slope is its negative reciprocal.)
- **Director circle: x² + y² = a² + b²** — locus of points with perpendicular tangents.
- **Chord of contact** from outside: T = 0; **pair of tangents:** SS₁ = T²; **chord with midpoint (h,k):** T = S₁.
- Line lx + my + n = 0 touches iff **a²l² + b²m² = n²**.

```mermaid
flowchart TD
  A["Tangent or normal to ellipse?"] --> B{"Given data"}
  B -->|"Point on curve"| C["Tangent: T = 0<br/>Normal: a²x/x1 - b²y/y1 = a²-b²"]
  B -->|"Slope m"| D["y = mx ± √(a²m²+b²)"]
  B -->|"Line touches: find parameter"| E["c² = a²m² + b²"]
  B -->|"Perpendicular tangents"| F["Director circle x²+y² = a²+b²"]
```

### Q: Line x + y = a touches y = x − x². Find a. (CUET 2024 Q31, part C)

The curve here is a *parabola*, so use the universal **discriminant method**: substitute y = a − x → a − x = x − x² → x² − 2x + a = 0; tangency ⇔ D = 0 ⇔ 4 − 4a = 0 → **a = 1**. For a genuine ellipse you'd instead use c² = a²m² + b²: e.g. x + y = a touching x²/9 + y²/5 = 1 needs a² = 9·1 + 5·1 = 14.

### Q: Normal at (1, 3/2) on x²/4 + y²/3 = 1 (NIMCET 2026 Q31, again)

a²x/x₁ − b²y/y₁ = a² − b²: 4x − 3y/(3/2) = 1 → **4x − 2y = 1**. Sanity check: the point satisfies 4 − 3 = 1 ✓, and the normal's slope 2 = a²y₁/(b²x₁) = 4·(3/2)/3 ✓.

> **Remember:** tangent has **+** between terms and equals 1; normal has **−** and equals a² − b² (= a²e²). Swapping these is the classic conic-formula error.

## 6. Latus Rectum and the Matching-Question Pattern

LR = 2b²/a (horizontal). For 5x² + 9y² = 45 (CUET 2024 Q31 part B): divide by 45 → x²/9 + y²/5 = 1 → a = 3, b² = 5 → LR = 10/3. Part D of the same question is a hyperbola: 3x² − y² = 4 → x²/(4/3) − y²/4 = 1 → e = √(1 + 4/(4/3)) = √4 = **2**. The full keyed matching: A→√3/2, B→10/3, C→1, D→2.

**Matching strategy:** compute the *easiest* item first (here C: one discriminant), lock its match, and eliminate options — often you never compute all four.

## 7. Identifying a General Conic + Orthogonal Intersection

The general second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 is classified by **h² vs ab** (with Δ = abc + 2fgh − af² − bg² − ch² ≠ 0 for non-degenerate):

| h² vs ab | Conic |
|---|---|
| h² < ab | ellipse (circle if a = b, h = 0) |
| h² = ab | parabola |
| h² > ab | hyperbola |
| Δ = 0 | degenerate: pair of lines / point |

Equivalently, eccentricity classifies: e = 0 circle, 0 < e < 1 ellipse, e = 1 parabola, e > 1 hyperbola.

### Q: What does 3x² + 10xy + 11y² + 14x + 12y + 5 = 0 represent? (NIMCET 2024 Q30)

a = 3, h = 5, b = 11: h² − ab = 25 − 33 = **−8 < 0** → ellipse family. Non-degeneracy: Δ = 3·11·5 + 2·6·7·5 − 3·36 − 11·49 − 5·25 = 165 + 420 − 108 − 539 − 125 = −187 ≠ 0. So it is a real **ellipse**. *(The digest's solution quotes "Δ = 4"; the correctly computed Δ is −187 — either way Δ ≠ 0 and the keyed conclusion "ellipse" stands. The h² < ab test is what you should rely on.)*

### Q: x²/a² + y²/b² = 1 (a > b) and x² − y² = c² cut orthogonally. Condition? (NIMCET 2022 Q20)

At an intersection point (x, y): ellipse tangent slope = −b²x/(a²y); hyperbola tangent slope = x/y (differentiate both implicitly). Perpendicular ⇒ (−b²x/(a²y))·(x/y) = −1 ⇒ **b²x² = a²y²**.
Combine with x² − y² = c²: x² = a²c²/(a² − b²), y² = b²c²/(a² − b²). Substitute into the ellipse:
x²/a² + y²/b² = c²/(a²−b²) + c²/(a²−b²) = 2c²/(a²−b²) = 1 ⇒ **a² − b² = 2c²**.

> **Trick:** Orthogonal cutting = product of implicit-derivative slopes = −1. You never need the intersection points explicitly — just the relation b²x² = a²y² and one clean substitution.

## Shortcut Tricks & Exam Hacks

1. **Bigger denominator = major axis.** Read orientation before anything else; e = √(1 − b²/a²).
2. **b² = a²(1 − e²)** for ellipse; c² = a² − b². Hyperbola flips both signs — keep them separate.
3. **Directrix a/e, focus ae:** product = a², ratio = e². Two data points → ellipse in one line.
4. **Foci + one point given ⇒ e = (foci distance)/(sum of distances from the point).** No equation-building (NIMCET 2024 Q16: 2√17/18).
5. **Confocal with a hyperbola:** normalize RHS to 1, then a² − b² = A² + B².
6. **LR = 2b²/a** = 2(major denominator difference ratio): for x²/9 + y²/5, LR = 10/3 instantly.
7. **Tangent slope condition c² = a²m² + b²**; general line: a²l² + b²m² = n².
8. **Normal: a²x/x₁ − b²y/y₁ = a² − b².** Verify the given point satisfies both curve and answer.
9. **Director circle x² + y² = a² + b²** — perpendicular tangents questions become substitution.
10. **Conic ID:** h² < ab ellipse, = ab parabola, > ab hyperbola; Δ = 0 degenerate. Check a = b, h = 0 for circle.
11. **Orthogonal intersection:** multiply implicit slopes, set = −1, substitute — don't solve for points.
12. **Focal distances a ± ex₁:** max a(1+e), min a(1−e). Eccentric angle θ gives point (a cos θ, b sin θ).
13. **Matching questions:** compute the cheapest item first and eliminate options.

## FAQ — PYQ Patterns

### Q: How do I find major axis and vertices when the y²-denominator is bigger?
3x² + 2y² = 6 → x²/2 + y²/3 = 1: major axis vertical, length 2√3, vertices (0, ±√3). CUET 2025 Q26.

### Q: Eccentricity and one directrix given — how do I get the equation?
a/e = directrix distance → a; then b² = a²(1−e²). e = 1/3, x = 9 → 8x² + 9y² = 72 (NIMCET 2022 Q48); e = 1/2, x = −4 → x²/4 + y²/3 = 1 (NIMCET 2026 Q31).

### Q: Foci at odd coordinates and a point on the ellipse — find e without the equation?
2a = sum of the point's distances to the foci; 2ae = distance between foci. Origin, foci (4,3),(12,5): 2a = 18, 2ae = 2√17 → e = √17/9. NIMCET 2024 Q16.

### Q: Ellipse and hyperbola with the same foci — how do I link them?
Normalize both to RHS 1, then a² − b² = A² + B². x²/25 + y²/b² vs x²/144 − y²/81 = 1/25 → b² = 16. NIMCET 2022 Q49; reverse direction in CUET 2026 Q24.

### Q: How do I write the normal at a point on the ellipse?
a²x/x₁ − b²y/y₁ = a² − b². At (1, 3/2) on x²/4 + y²/3 = 1: 4x − 2y = 1. NIMCET 2026 Q31 (new tangents/normals syllabus).

### Q: How do I identify the conic 3x² + 10xy + 11y² + 14x + 12y + 5 = 0?
h² − ab = 25 − 33 = −8 < 0 with Δ ≠ 0 → ellipse. NIMCET 2024 Q30.

### Q: Ellipse cutting x² − y² = c² at right angles — what's the condition?
Slope product −1 gives b²x² = a²y²; substituting through x²−y²=c² yields a² − b² = 2c². NIMCET 2022 Q20.

### Q: Match-the-list with eccentricities, latus rectum, tangency?
Shift-complete for e (√3/2), LR = 2b²/a (10/3), discriminant for tangency (a=1), hyperbola e = √(1+B²/A²) (2). CUET 2024 Q31.

### Q: When does a line touch an ellipse, and where do perpendicular tangents live?
y = mx + c touches iff c² = a²m² + b²; perpendicular tangents meet on the director circle x² + y² = a² + b². Core NIMCET 2026 tangent toolkit.

## Quick Revision Sheet

- Ellipse x²/a² + y²/b² = 1 (a > b): e = √(1−b²/a²) ∈ (0,1); b² = a²(1−e²); c² = a²−b², c = ae.
- Bigger denominator under y² ⇒ vertical major axis; swap all roles.
- Foci (±ae, 0); directrices x = ±a/e; vertices (±a, 0); LR = 2b²/a, ends (±ae, ±b²/a).
- SP + S′P = 2a; SP = a − ex₁, S′P = a + ex₁; max/min focal distance a(1±e).
- e = (distance between foci)/(sum of focal distances of a known point).
- Directrix × focus distance = a²; focus/directrix = e².
- Confocal ellipse/hyperbola: a² − b² = A² + B² (normalize RHS to 1 first!).
- Tangent: xx₁/a² + yy₁/b² = 1; parametric (x/a)cosθ + (y/b)sinθ = 1; slope y = mx ± √(a²m²+b²).
- Touch condition: c² = a²m² + b²; line lx+my+n=0: a²l² + b²m² = n².
- Normal: a²x/x₁ − b²y/y₁ = a² − b²; slope a²y₁/(b²x₁).
- Director circle x² + y² = a² + b²; chord of contact T = 0; midpoint chord T = S₁; pair SS₁ = T².
- Parametric point (a cos θ, b sin θ), eccentric angle θ; auxiliary circle x² + y² = a².
- Conic ID: h² < ab ellipse, h² = ab parabola, h² > ab hyperbola; Δ ≠ 0 non-degenerate; a=b, h=0 circle.
- Orthogonal cutting: product of implicit slopes = −1.
- Area of ellipse πab; shifting centre changes no shape parameter.