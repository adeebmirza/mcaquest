Circles are the most formula-friendly conic: one general equation x² + y² + 2gx + 2fy + c = 0, one distance test, and almost every question collapses into "find the centre, find the radius". The digest carries **3 NIMCET and 3 CUET PG questions (2022–2026)**, and circle *images/reflections* were a repeated theme in NIMCET 2025 — the research notes record four circle-image questions that year, so the reflection shortcut below is high-value. NIMCET's 2026 syllabus explicitly adds tangents and normals to conics, which makes the tangent-condition toolkit (r = distance, T = 0) compulsory reading. This note covers the general equation, building circles from conditions, tangency, two-circle positions, reflections, and the director-circle/radical-axis extras — with every PYQ pattern fully worked.

## 1. The Equation of a Circle: Standard and General Forms

**Standard form:** (x − h)² + (y − k)² = r² — centre (h, k), radius r.

**General form:** x² + y² + 2gx + 2fy + c = 0 with
- **Centre (−g, −f)** — flip the signs of half the x and y coefficients;
- **Radius r = √(g² + f² − c)**.

If g² + f² − c > 0 the circle is real; = 0 gives a **point circle**; < 0 gives an imaginary circle (no real points). Completing the square converts general → standard and shows *why* the formulas work: x² + 2gx = (x+g)² − g².

**Diameter form:** if (x₁, y₁) and (x₂, y₂) are ends of a diameter, the circle is (x − x₁)(x − x₂) + (y − y₁)(y − y₂) = 0 (angle in a semicircle is 90°, so the two chords to any point are perpendicular).

### Q: Centre and radius of x² + y² + 6x − 4y + 4 = 0 (CUET 2025 Q27)

Read off 2g = 6, 2f = −4, c = 4 → g = 3, f = −2. Centre (−3, 2). Radius √(9 + 4 − 4) = √9 = **3**. Or complete squares: (x+3)² + (y−2)² = 9 + 4 − 4 = 9. Answer: **(−3, 2) and 3**.

> **Trap:** The centre is (−g, −f), *not* (g, f), and you must halve the coefficients first. Options like (3, −2) exist precisely to catch sign-flip errors.

**Recognition test inside a general conic:** ax² + 2hxy + by² + 2gx + 2fy + c = 0 is a circle iff **a = b ≠ 0 and h = 0** (equal x², y² coefficients, no xy term) — the statement keyed true in CUET 2024 Q29 (straight-lines note). Also, an equation like 10x² + 10y² − 6x − 16y − 72 = 0 is a circle: divide by 10 first, then apply the formulas.

## 2. Building a Circle from Three Conditions

A circle has three unknowns (g, f, c), so you need **three independent conditions**. Each of these gives one equation:

| Condition | Equation it gives |
|---|---|
| Passes through (x₁, y₁) | x₁² + y₁² + 2gx₁ + 2fy₁ + c = 0 |
| Centre on line ax + by + c₀ = 0 | −ag − bf + c₀ = 0 |
| Touches line L | distance from (−g, −f) to L = r |
| Touches x-axis | r = ∣f∣ ; touches y-axis: r = ∣g∣ |
| Given radius/area | g² + f² − c = r² |
| Two diameters given | centre = intersection of the diameter lines |

```mermaid
flowchart TD
  A["Need circle: unknowns g, f, c"] --> B["List the 3 conditions"]
  B --> C["Passes through point: substitute"]
  B --> D["Centre on line: plug (-g,-f)"]
  B --> E["Touches line: distance = radius"]
  C --> F["Solve 3 linear/quadratic equations"]
  D --> F
  E --> F
  F --> G["Write x²+y²+2gx+2fy+c = 0"]
```

### Q: Circle through (3,0) and (0,−2) with centre on 2x + 3y = 3 (CUET 2024 Q33)

Substitute the points into x² + y² + 2gx + 2fy + c = 0:
- (3,0): 9 + 6g + c = 0
- (0,−2): 4 − 4f + c = 0
- Centre (−g, −f) on the line: −2g − 3f = 3

Subtract the first two: 5 + 6g + 4f = 0. From the third, g = (−3 − 3f)/2; substitute: 5 + 3(−3 − 3f) + 4f = 0 → −4 − 5f = 0 → **f = −4/5**, then **g = −3/10**, and c = −9 − 6g = −9 + 9/5 = **−36/5**. The circle is x² + y² − (3/5)x − (8/5)y − 36/5 = 0; multiply by 10: **10x² + 10y² − 6x − 16y − 72 = 0**. Match the option's *scaled* form — CUET deliberately multiplies through to hide the answer.

### Q: Two lines are diameters; area 153.94. Find the circle. (NIMCET 2026 Q29)

**Every diameter passes through the centre**, so the centre is the intersection of 2x + 3y = 1 and 4x − 3y = 11. Add: 6x = 12 → x = 2, y = −1. Centre **(2, −1)**.
Area πr² = 153.94 ⇒ r² ≈ 153.94/3.1416 ≈ 49 ⇒ integer radius **r = 7**.
Circle: (x−2)² + (y+1)² = 49 → **x² + y² − 4x + 2y − 44 = 0** (constant: 4 + 1 − 49 = −44).

> **Trick:** "Segments of lines L₁, L₂ are diameters" is code for "centre = L₁ ∩ L₂". And πr² ≈ 153.94 is just r = 7 in disguise (49π ≈ 153.94); 25π ≈ 78.54, 36π ≈ 113.10, 64π ≈ 201.06 — recognize these instantly.

## 3. Tangency: the Distance Test and T = 0

A line touches a circle **iff the perpendicular distance from the centre equals the radius**. That single test answers most tangent questions.

- Line y = mx + c touches x² + y² = r² iff **c² = r²(1 + m²)**; tangent: y = mx ± r√(1+m²).
- **Tangent at a point (x₁, y₁) on the circle — the T = 0 rule:** replace x² → xx₁, y² → yy₁, x → (x+x₁)/2, y → (y+y₁)/2, xy → (xy₁ + x₁y)/2. For x² + y² + 2gx + 2fy + c = 0 the tangent is **xx₁ + yy₁ + g(x+x₁) + f(y+y₁) + c = 0**. The same replacement rule works for every conic (parabola, ellipse, hyperbola notes).
- **Length of tangent from external point (x₁,y₁):** √S₁ where S₁ = x₁² + y₁² + 2gx₁ + 2fy₁ + c. S₁ > 0 ⇔ point outside, = 0 on, < 0 inside.
- **Chord of contact** from an external point: T = 0 (same expression as the tangent — different meaning).

### Q: Circle in the first quadrant touching both axes and the line x − y − 2 = 0 (NIMCET 2025 Q24)

Touching both axes with centre in the first quadrant forces centre **(r, r)**. Distance to x − y − 2 = 0: |r − r − 2|/√2 = 2/√2 = **√2**, independent of r! So r = √2 and area = πr² = **2π**.

> **Remember:** centre (r, r) touches both axes; (r, −r), (−r, r), (−r, −r) for the other quadrants. If the touching line is parallel to y = x, the distance from (r, r) is constant — the question then hands you r directly.

### Q: When does x + y = a touch y = x − x²? (CUET 2024 Q31, part C)

For a curve given as y = f(x), substitute the line and demand **equal roots (discriminant = 0)**: x + x − x² = a → x² − 2x + a = 0 → 4 − 4a = 0 → **a = 1**. This discriminant method is the universal fallback when the curve isn't a standard circle — it reappears for common tangents to parabolas (NIMCET 2026 Q30, parabola note).

## 4. Two Circles: Positions, Touching, Common Tangents

Let d = distance between centres, radii r₁, r₂ (r₁ ≥ r₂):

| Condition | Position | Common tangents |
|---|---|---|
| d > r₁ + r₂ | separate | 4 |
| d = r₁ + r₂ | touch **externally** | 3 |
| ∣r₁ − r₂∣ < d < r₁ + r₂ | intersect at 2 points | 2 |
| d = ∣r₁ − r₂∣ | touch **internally** | 1 |
| d < ∣r₁ − r₂∣ | one inside the other | 0 |

```mermaid
flowchart TD
  A["Two circles: find centres, radii"] --> B["d = distance between centres"]
  B --> C{"d vs r1 + r2 and abs(r1 - r2)"}
  C -->|"d > r1+r2"| D["Separate: 4 tangents"]
  C -->|"d = r1+r2"| E["External touch: 3 tangents"]
  C -->|"between the two"| F["2 intersections: 2 tangents"]
  C -->|"d = abs(r1-r2)"| G["Internal touch: 1 tangent"]
  C -->|"d < abs(r1-r2)"| H["Nested: 0 tangents"]
```

### Q: Which statements are FALSE for x²+y²−10x−10y+41=0 and x²+y²−22x−10y+137=0? (CUET 2026 Q36)

Circle 1: centre (5,5), r₁ = √(25+25−41) = 3. Circle 2: centre (11,5), r₂ = √(121+25−137) = 3. d = 6 = r₁ + r₂ → **external touch, exactly one meeting point**. So statement C is true; **A (same centre), B (no meeting point), D (two meeting points) are false** → keyed "A, B, D only".

> **Trick:** Never solve the two circle equations simultaneously. Subtract them to get the **radical axis** (a line), or just compare d with r₁ ± r₂ — the comparison is faster and less error-prone.

**Extras worth one line each:**
- **Radical axis:** S₁ − S₂ = 0 (subtract the equations, x² and y² cancel). For touching circles it *is* the common tangent at the contact point; for intersecting circles it's the common chord.
- **Orthogonal circles** (cut at 90°): **2g₁g₂ + 2f₁f₂ = c₁ + c₂**.
- **Family:** circle through the intersection of circle S = 0 and line L = 0 is **S + λL = 0**; through two circles' intersections, S₁ + λS₂ = 0 (λ ≠ −1).

## 5. Image of a Circle in a Line (NIMCET 2025's Favourite)

Reflecting a circle in a line: **the radius never changes; only the centre moves.** Reflect the centre with the image formula from the straight-lines note:

(x − x₁)/a = (y − y₁)/b = **−2(ax₁ + by₁ + c)/(a² + b²)**.

Special cases you should fire without the formula:
- In x-axis: (h, k) → (h, −k). In y-axis: (−h, k). In y = x: (k, h). In y = −x: (−k, −h).
- In x = a: (2a − h, k). In y = b: (h, 2b − k).

### Q: Image of x²+y²−6x−10y+30=0 across 2x + y = 2; find ⌊α+β+γ⌋ (NIMCET 2025 Q36)

Original: centre (3,5), r² = 9 + 25 − 30 = 4.
Reflect (3,5) in 2x + y − 2 = 0: ax₁+by₁+c = 6 + 5 − 2 = 9, a²+b² = 5, so factor −2·9/5 = −18/5.
Image = (3 + 2·(−18/5), 5 + 1·(−18/5)) = (3 − 36/5, 5 − 18/5) = **(−21/5, 7/5)**.
Image circle: (x + 21/5)² + (y − 7/5)² = 4, expanded:
x² + y² + (42/5)x − (14/5)y + (441 + 49)/25 − 4 = 0 → α = 42/5, β = −14/5, γ = 490/25 − 4 = 78/5.
α + β + γ = (42 − 14 + 78)/5 = 106/5 = 21.2 → floor = **21**.

> **Trap:** γ is **not** just h² + k² — it's h² + k² − r². Forgetting the −r² (here −4) shifts the sum and can cross a floor boundary. The floor wrapper is NIMCET's way of punishing exactly that slip.

```mermaid
flowchart LR
  A["Circle S = 0"] --> B["Extract centre (h,k), radius r"]
  B --> C["Reflect centre in mirror line"]
  C --> D["Keep the same radius r"]
  D --> E["Write (x-h')² + (y-k')² = r²"]
  E --> F["Expand to read α, β, γ"]
```

**Why it works:** reflection is an isometry — it preserves all distances, so the set of points at distance r from the centre maps to the set at distance r from the image centre. That's also why the image of *any* conic in a line is a congruent conic: reflect the centre/vertex/focus, keep the shape parameters.

## 6. Director Circle and Tangent-Pair Extras (NIMCET 2026 Scope)

The **director circle** is the locus of points from which two **perpendicular tangents** can be drawn. For x² + y² = r² it is **x² + y² = 2r²** (radius √2·r). Reason: the two tangents plus the two radii form a square of side r, so the corner point sits at distance r√2 from the centre.

For a general circle (x−h)² + (y−k)² = r², director circle: (x−h)² + (y−k)² = 2r².

**Pair of tangents from an external point:** SS₁ = T², where S is the circle expression, S₁ its value at the external point, T the tangent/chord-of-contact expression. You rarely expand it in MCQs, but recognizing the form saves you from re-deriving.

**Angle between tangents from (x₁,y₁):** if θ is the angle, sin(θ/2) = r/d where d = distance from the point to the centre — handy for "tangents inclined at 60°" conditions (d = 2r for 60°, since sin 30° = ½).

### Q: From which points do perpendicular tangents touch x² + y² = 9?

Director circle x² + y² = 18. Any option point with x² + y² = 18 (like (3,3)) is the answer — pure substitution, no tangent equations needed.

> **Remember:** director-circle radii across conics: circle √2·r; ellipse √(a²+b²); parabola — the **directrix** itself; hyperbola √(a²−b²) (exists only if a > b). One table, four exams' worth of one-liners.

## Shortcut Tricks & Exam Hacks

1. **Centre = (−g, −f), r = √(g²+f²−c).** Halve, flip signs. Check r² > 0 for a real circle.
2. **Diameters given ⇒ centre = intersection of the diameter lines.** Two diameters = free centre.
3. **Touches both axes, first quadrant ⇒ centre (r, r).** Touches x-axis ⇒ r = |f|; y-axis ⇒ r = |g|.
4. **Tangent test = distance from centre equals r.** For y = mx + c on x²+y²=r²: c² = r²(1+m²).
5. **T = 0 replacement rule:** x²→xx₁, y²→yy₁, x→(x+x₁)/2, y→(y+y₁)/2 — works for tangent at a point on ANY conic, and chord of contact from outside.
6. **Tangent length from (x₁,y₁) = √S₁.** Sign of S₁ tells inside/on/outside instantly.
7. **Two circles: compare d with r₁+r₂ and |r₁−r₂|.** Tangent counts 4/3/2/1/0 in decreasing d order.
8. **Reflection of a circle: move the centre, keep r.** Use factor −2(ax₁+by₁+c)/(a²+b²); mirror y=x swaps coordinates.
9. **γ after expansion = h² + k² − r²** — don't drop the −r² when a floor/ceiling wraps the answer.
10. **Recognize π-multiples:** 49π ≈ 153.94, 25π ≈ 78.54, 16π ≈ 50.27, 4π ≈ 12.57. Area-to-radius becomes mental math.
11. **Scaled options:** 10x² + 10y² … is still a circle — divide by the leading coefficient before comparing.
12. **Director circle x²+y² = 2r²**; orthogonal circles 2g₁g₂+2f₁f₂ = c₁+c₂; radical axis S₁−S₂ = 0.

## FAQ — PYQ Patterns

### Q: How do I read the centre and radius from the general equation?
Halve the x, y coefficients and flip signs: centre (−g, −f); radius √(g²+f²−c). For x²+y²+6x−4y+4=0: centre (−3,2), r = 3. CUET 2025 Q27.

### Q: Circle through two points with centre on a given line — how do I set it up?
Three equations: substitute each point into x²+y²+2gx+2fy+c=0, and plug (−g,−f) into the line. Solve linearly; scale to match options. Through (3,0), (0,−2), centre on 2x+3y=3 → 10x²+10y²−6x−16y−72=0. CUET 2024 Q33.

### Q: What if two lines are given as diameters and an area is given?
Centre = intersection of the diameters; radius from πr² = area. 2x+3y=1 ∩ 4x−3y=11 = (2,−1); 153.94 ≈ 49π → r=7 → x²+y²−4x+2y−44=0. NIMCET 2026 Q29.

### Q: Circle touching both axes and another line — where do I start?
First-quadrant centre (r,r); impose distance-to-line = r. For x−y−2=0 the distance is √2 regardless of r, so r=√2, area 2π. NIMCET 2025 Q24.

### Q: How do I find the image of a circle in a line?
Reflect only the centre using (x−x₁)/a = (y−y₁)/b = −2(ax₁+by₁+c)/(a²+b²); keep r. Centre (3,5) in 2x+y=2 → (−21/5, 7/5); expanding gives α+β+γ = 106/5, floor 21. NIMCET 2025 Q36 — and circle images recurred across NIMCET 2025.

### Q: How do I decide how two circles meet without solving them?
Compare centre-distance d with r₁+r₂ and |r₁−r₂|. d = 6 = 3+3 → external touch, one meeting point; "same centre", "no meeting", "two meetings" are all false. CUET 2026 Q36.

### Q: Line touching a non-circle curve like y = x − x²?
Substitute the line into the curve and set the quadratic's discriminant to zero: x²−2x+a=0 → a=1. CUET 2024 Q31 (part C). Same discriminant trick handles common tangents to parabolas.

### Q: What is the tangent at a point on the circle, and the tangent length from outside?
Tangent: T = 0 (xx₁ + yy₁ + g(x+x₁) + f(y+y₁) + c = 0). Tangent length: √S₁. Perpendicular tangents come from the director circle x²+y²=2r² — part of NIMCET 2026's tangents/normals addition.

## Quick Revision Sheet

- Circle: (x−h)²+(y−k)² = r²; general x²+y²+2gx+2fy+c = 0, centre (−g,−f), r = √(g²+f²−c).
- Real circle ⇔ g²+f²−c > 0; point circle = 0; imaginary < 0.
- Diameter form: (x−x₁)(x−x₂) + (y−y₁)(y−y₂) = 0.
- Circle inside general conic: a = b ≠ 0, h = 0.
- Three conditions determine a circle; centre on line ⇒ plug (−g,−f); diameters ⇒ centre = intersection.
- Touches x-axis ⇔ r = |f|; y-axis ⇔ r = |g|; both axes (Q1) ⇔ centre (r,r).
- Tangent ⇔ distance from centre = r; y = mx+c touches x²+y²=r² ⇔ c² = r²(1+m²).
- Tangent at point / chord of contact: T = 0; tangent length √S₁; S₁ sign = outside/on/inside.
- Two circles: d > r₁+r₂ (4 tangents), = (3), between |r₁−r₂| and r₁+r₂ (2), = |r₁−r₂| (1), < (0).
- Radical axis S₁−S₂ = 0; orthogonal ⇔ 2g₁g₂+2f₁f₂ = c₁+c₂; family S+λL = 0.
- Reflection: reflect centre, keep r; factor −2(ax₁+by₁+c)/(a²+b²); in y=x swap (h,k)→(k,h).
- Expanded constant γ = h²+k²−r²; watch floor/ceiling wrappers.
- Director circle: x²+y² = 2r² (perpendicular tangents); tangents at 60° ⇔ d = 2r.
- πr² values: r=2→12.57, r=4→50.27, r=5→78.54, r=7→153.94.