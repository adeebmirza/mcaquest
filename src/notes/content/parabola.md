The parabola is the first "real" conic in the syllabus and a steady scorer: **8 NIMCET questions (2022–2026) and 3 CUET PG questions (2024–2026)** in the digest, plus JMI J-CAT Class XII conics. NIMCET 2026 explicitly lists **tangents and normals to conics**, and the digest already shows why that matters — common-tangent and common-normal questions (NIMCET 2024 Q43, NIMCET 2026 Q30) are the hardest parabola items ever asked. The good news: everything runs on four standard forms, the focal distance x + a, the tangent y = mx + a/m, and the normal y = mx − 2am − am³. This note builds all of it from the focus–directrix definition, then works every PYQ pattern: shifted parabolas, locus questions, inscribed triangles, and the common tangent/normal machinery.

## 1. Definition and the Four Standard Forms

A parabola is the locus of points **equidistant from a fixed point (focus) and a fixed line (directrix)** — eccentricity e = 1. With vertex at the origin and a > 0:

| Equation | Opens | Focus | Directrix | Axis | Latus rectum |
|---|---|---|---|---|---|
| y² = 4ax | right | (a, 0) | x = −a | y = 0 | 4a |
| y² = −4ax | left | (−a, 0) | x = a | y = 0 | 4a |
| x² = 4ay | up | (0, a) | y = −a | x = 0 | 4a |
| x² = −4ay | down | (0, −a) | y = a | x = 0 | 4a |

**Latus rectum** = the focal chord perpendicular to the axis, length **4a**; its endpoints for y² = 4ax are (a, ±2a). **Focal distance** of any point (x, y) on y² = 4ax is **x + a** (distance to focus = distance to directrix x = −a).

```mermaid
flowchart TD
  A["Given parabola equation"] --> B{"Which variable is squared?"}
  B -->|"y squared"| C{"Sign of x term"}
  B -->|"x squared"| D{"Sign of y term"}
  C -->|positive| E["Opens right: focus (a,0)"]
  C -->|negative| F["Opens left: focus (-a,0)"]
  D -->|positive| G["Opens up: focus (0,a)"]
  D -->|negative| H["Opens down: focus (0,-a)"]
```

### Q: For x² = −16y, which statements hold? (CUET 2025 Q30)

Match to x² = −4ay: 4a = 16 → a = 4, opens **down**. Focus **(0, −4)**, directrix **y = 4**, latus rectum **16**. So (A) directrix y = 4, (C) focus (0,−4), (E) LR = 16 are true → **"(A), (C) and (E) only"**.

> **Trap:** The squared variable tells you the *axis*, the *other* variable's sign tells you the *direction*. x² = −16y opens down, not left. And the directrix sits on the **opposite** side of the vertex from the focus.

> **Trick:** Read 4a directly off the equation — for y² = 8x the latus rectum is just 8, no need to find a first. LR length = |coefficient of the linear term| (after making the squared coefficient 1).

## 2. Shifted Parabolas: Complete the Square

If the equation has linear terms in both variables, e.g. 4y² + 12x − 20y + 67 = 0, complete the square in the squared variable:

4(y² − 5y) = −12x − 67 → 4(y − 5/2)² − 25 = −12x − 67 → 4(y − 5/2)² = −12x − 42 → **(y − 5/2)² = −3(x + 7/2)**.

Now set X = x + 7/2, Y = y − 5/2: Y² = −3X, i.e. Y² = −4aX with **a = 3/4**, opening left. Vertex (−7/2, 5/2); focus is a units left of the vertex: (−7/2 − 3/4, 5/2) = **(−17/4, 5/2)** (NIMCET 2022 Q38).

### Q: Order these by latus-rectum length: y²=8x; 4x²+y=0; y²−4y−3x+1=0; y²−4y+4x=0 (CUET 2026 Q32)

Convert each to standard form and read |4a|:
- A: y² = 8x → LR **8**
- B: x² = −y/4 → LR **1/4**
- C: (y−2)² = 3x + 3 = 3(x+1) → LR **3**
- D: (y−2)² = −4x + 4 = −4(x−1) → LR **4**

Increasing: **B (¼) < C (3) < D (4) < A (8)** → option "B, C, D, A".

> **Remember:** shifting the vertex never changes the latus rectum — only the coefficient matters. For (y−k)² = ±4a(x−h): vertex (h,k), focus (h±a, k), directrix x = h∓a, LR = 4a. Same template rotated for (x−h)².

## 3. Focal Distance and Focal Chords

For y² = 4ax, focal distance of (x₁, y₁) = **x₁ + a**. This converts focus-distance conditions into instant x-coordinates.

### Q: P in the first quadrant on y² = 4ax is 5a from the focus. Which point lies on its locus? (NIMCET 2023 Q39)

x + a = 5a → x = 4a → y² = 16a² → y = 4a (first quadrant). So P = (4a, 4a) — as a varies, P traces the line **y = x**. Among the options, **(1, 1)** lies on it.

**Focal chord facts worth memorizing** (y² = 4ax, parameters t₁, t₂ — see §4):
- Chord through focus ⇔ **t₁t₂ = −1**.
- Focal chord length = a(t₁ − t₂)² = x₁ + x₂ + 2a.
- The **semi-latus rectum is the harmonic mean** of the two focal segments: 1/SP + 1/SQ = 1/a.
- Tangents at the ends of a focal chord meet **on the directrix, at right angles**.

That last fact links parabolas to the director circle idea: the "director circle" of a parabola degenerates into its **directrix**.

## 4. Parametric Form and Locus Problems

Every point of y² = 4ax is **(at², 2at)** for a parameter t. Parametrize, impose the condition, eliminate t — that's the whole locus game.

### Q: Locus of midpoints of chords of y² = 4x drawn through the vertex (NIMCET 2023 Q19)

Here a = 1: chord from vertex (0,0) to (t², 2t). Midpoint (h, k) = (t²/2, t). Eliminate t: t = k, h = k²/2 → **y² = 2x**. (In general the locus is y² = 2ax — half the original parabola's parameter.)

### Q: A circle touches the x-axis and touches the circle with centre (0,3), radius 2 externally. Locus of its centre? (NIMCET 2023 Q1)

Let centre (h, k), k > 0. Touching the x-axis ⇒ radius = k. External touch ⇒ distance between centres = sum of radii: √(h² + (k−3)²) = k + 2. Square: h² + k² − 6k + 9 = k² + 4k + 4 → **h² = 10k − 5**, a **parabola**.

> **Trick:** "Moving circle touches a fixed line and a fixed circle" ⇒ distance to a point = distance to a line (after adjusting by the fixed radius) ⇒ parabola by definition. Recognize the *definition*, don't grind the algebra blindly.

### Q: Tangent of slope m to x = a cos 2t, y = 2√2 a sin t (NIMCET 2023 Q11)

First **eliminate t**: sin t = y/(2√2a), and x = a(1 − 2sin²t) = a − y²/(4a) → **y² = −4a(x − a)** — a left-opening parabola with vertex (a, 0). For Y² = −4aX the slope-m tangent is Y = mX − a/m. Substitute back: y = m(x − a) − a/m = **mx − a(m + 1/m)**.

## 5. Tangents: Three Forms and the Discriminant Fallback

For y² = 4ax:

| Form | Tangent | Condition / use |
|---|---|---|
| Point (x₁, y₁) on curve | **yy₁ = 2a(x + x₁)** (T = 0) | point known |
| Parametric t | **ty = x + at²** | at (at², 2at) |
| Slope m | **y = mx + a/m** | touches iff c = a/m |

The T = 0 rule (y² → yy₁, x → (x+x₁)/2) is the same replacement rule as for circles. Point of contact of y = mx + c is **(a/m², 2a/m)**.

**Discriminant fallback:** for any curve y = f(x), substitute the line, demand equal roots. This is how you handle non-standard parabolas and common tangents.

```mermaid
flowchart TD
  A["Need tangent to parabola"] --> B{"What is given?"}
  B -->|"Point on curve"| C["T = 0: yy1 = 2a(x+x1)"]
  B -->|"Slope m"| D["y = mx + a/m"]
  B -->|"External point"| E["Substitute y=mx+a/m through point, solve m"]
  B -->|"Two curves"| F["Tangent to one, discriminant=0 on other"]
```

### Q: Common tangent to y = −x² and y = (x−2)² (NIMCET 2026 Q30)

Let the tangent be y = mx + c.
- Touch y = −x²: −x² = mx + c → x² + mx + c = 0, equal roots ⇒ m² = 4c ⇒ **c = m²/4**.
- Touch y = (x−2)²: x² − (4+m)x + (4−c) = 0, equal roots ⇒ (4+m)² = 4(4−c) ⇒ **c = −2m − m²/4**.

Equate: m²/4 = −2m − m²/4 → m²/2 + 2m = 0 → m(m + 4) = 0 → m = 0 or **m = −4**. m = 0 gives y = 0 (the x-axis, tangent to both at their vertices — but not among the options); m = −4 gives c = 4: **y = −4x + 4**.

> **Trick:** For common tangents, write the line once with unknowns (m, c), impose tangency on each curve to get two equations, solve. Two opening-opposite parabolas typically have **three** common tangents — expect a degenerate one (here y = 0) plus a symmetric pair (y = ±4x + 4 type).

**Two tangents from an external point:** their combined equation is SS₁ = T² (same structure as circles). The **chord of contact** from (x₁, y₁) is T = 0. Intersection of tangents at t₁, t₂ is **(at₁t₂, a(t₁+t₂))** — the x-coordinate is the geometric mean structure, the y the arithmetic; this single fact answers many "tangents meet at" questions.

## 6. Normals and the Common-Normal Condition

For y² = 4ax:
- Normal at (x₁, y₁): y − y₁ = −(y₁/2a)(x − x₁).
- Parametric: **y = −tx + 2at + at³**, meeting the curve again at parameter −t − 2/t.
- **Slope form: y = mx − 2am − am³** (m = −t). Foot of the normal: (am², −2am).

From a general point, up to **three normals** can be drawn (cubic in m); the sum of the slopes of the three co-normal points is 0, and their feet' y-coordinates sum to 0.

### Q: y² = 4a(x+c) and y² = 4bx (a > b > 0) have no common normal unless… (NIMCET 2024 Q43)

Normal of slope m to y² = 4ax is y = mx − 2am − am³. Shift the first parabola left by c: its normal is y = m(x+c) − 2am − am³. The second's: y = mx − 2bm − bm³. For the **same line**:

mc − 2am − am³ = −2bm − bm³ ⇒ c = 2(a−b) + (a−b)m² = **(a−b)(m² + 2)**.

Since m² > 0 for a genuine (non-axis) common normal, we need **c > 2(a−b)**. (m = 0 gives the x-axis, which is always a common normal — the question asks about the non-trivial one.)

> **Remember:** normal slope form has the cubic term −am³; tangent slope form has the reciprocal +a/m. Mix them up and every option looks plausible. Mnemonic: **T**angent divides by m, **N**ormal cubes m.

## 7. Equilateral Triangle Inscribed with One Vertex at the Vertex

By symmetry the other two vertices are (x, ±y), and the side from the origin makes **30° with the axis** (half of the 60° vertex angle). So y/x = tan 30° = 1/√3.

For y² = 4ax: x = √3y ⇒ y² = 4a√3y ⇒ y = 4a√3, x = 12a. **Vertices (12a, ±4a√3), side = 8a√3**, centroid = ((0 + 12a + 12a)/3, 0) = **(8a, 0)**.

### Q: Equilateral triangle in y² = x, one vertex at the vertex. Centroid? (NIMCET 2025 Q45)

4a = 1 → a = 1/4. Centroid (8a, 0) = **(2, 0)**. (Vertices: (3, ±√3); check tan 30° = √3/3 ✓.)

### Q: Equilateral triangle in y² = 8x — side length? (CUET 2024 Q32)

a = 2 → side = 8a√3 = **16√3**. Or directly: y/x = 1/√3 → x = √3y → y² = 8√3y → y = 8√3 → side = 2y = 16√3.

> **Trick:** Memorize the triple **vertices (12a, ±4a√3), side 8a√3, centroid (8a, 0), area 48√3a²**. Both PYQs become one-line substitutions.

## Shortcut Tricks & Exam Hacks

1. **LR = |linear coefficient|** once the squared term has coefficient 1: y²=8x → 8; x²=−y/4 → ¼.
2. **Focal distance = x + a** (right-opening). "Distance 5a from focus" ⇒ x = 4a instantly.
3. **Shifted parabola:** complete the square only in the squared variable; read vertex (h,k), then focus = vertex ± a along the axis.
4. **Squared variable = axis; sign of the other = direction.** Directrix is on the opposite side of the vertex from the focus.
5. **Parametrize (at², 2at)** for any chord/midpoint/locus problem; eliminate t at the end.
6. **Vertex chords of y²=4ax:** midpoint locus is y² = 2ax.
7. **Touches a line and a circle ⇒ parabola locus** by the focus–directrix definition (adjust radius).
8. **Tangent slope form y = mx + a/m; normal y = mx − 2am − am³.** Contact of tangent: (a/m², 2a/m).
9. **Common tangent:** one line, two discriminant-zero conditions, solve for (m, c). Check the degenerate axis tangent too.
10. **Common normal of shifted parabolas:** equate slope forms ⇒ c = (a−b)(m²+2) ⇒ need c > 2(a−b).
11. **Equilateral triangle at vertex:** side 8a√3, centroid (8a, 0), vertices (12a, ±4a√3).
12. **Focal chord:** t₁t₂ = −1; tangents at its ends meet at right angles on the directrix; 1/SP + 1/SQ = 1/a.
13. **Tangents at t₁, t₂ meet at (at₁t₂, a(t₁+t₂))** — GM in x, AM-style in y.

## FAQ — PYQ Patterns

### Q: How do I find the focus of a parabola with both linear terms, like 4y²+12x−20y+67=0?
Complete the square: (y−5/2)² = −3(x+7/2). Vertex (−7/2, 5/2), a = 3/4, opens left → focus (−17/4, 5/2). NIMCET 2022 Q38.

### Q: How do I read focus/directrix/latus rectum from x² = −16y?
x² = −4ay with a = 4, opens down: focus (0,−4), directrix y = 4, LR 16. CUET 2025 Q30.

### Q: How do I order several parabolas by latus rectum?
Standardize each (complete squares), read |4a|: ¼ < 3 < 4 < 8 → B, C, D, A. CUET 2026 Q32.

### Q: A point on y²=4ax is a given distance from the focus — how do I locate it?
Focal distance x + a = 5a → x = 4a, y = 4a (Q1) → locus y = x; option (1,1). NIMCET 2023 Q39.

### Q: Circle touching the x-axis and a fixed circle — what's the locus of its centre?
Distance to fixed centre = k + 2 (radii sum), radius = k; squaring gives h² = 10k − 5, a parabola. NIMCET 2023 Q1.

### Q: Midpoints of chords through the vertex of y²=4x?
Parametrize the far end (t², 2t); midpoint (t²/2, t) → y² = 2x. NIMCET 2023 Q19.

### Q: Tangent of slope m to a parametric curve like x = a cos 2t, y = 2√2a sin t?
Eliminate t first: y² = −4a(x−a), a left-opening parabola; tangent y = m(x−a) − a/m = mx − a(m+1/m). NIMCET 2023 Q11.

### Q: When do two shifted parabolas share a (non-axis) common normal?
Equate normal slope forms: c = (a−b)(m²+2); real m ≠ 0 needs c > 2(a−b). NIMCET 2024 Q43.

### Q: How do I find a common tangent to y = −x² and y = (x−2)²?
Line y = mx + c with discriminant zero on both: c = m²/4 and c = −2m − m²/4 → m = −4, c = 4 → y = −4x + 4 (m = 0 gives the unlisted y = 0). NIMCET 2026 Q30.

### Q: Equilateral triangle inscribed with one vertex at the parabola's vertex?
Symmetry + 30°: vertices (12a, ±4a√3), side 8a√3, centroid (8a, 0). y² = x → centroid (2,0) (NIMCET 2025 Q45); y² = 8x → side 16√3 (CUET 2024 Q32).

### Q: What are the standard tangent and normal forms I must know for NIMCET 2026?
Tangent: yy₁ = 2a(x+x₁), ty = x + at², y = mx + a/m. Normal: y = −tx + 2at + at³, y = mx − 2am − am³. Chord of contact T = 0; pair of tangents SS₁ = T².

## Quick Revision Sheet

- Parabola: e = 1; distance to focus = distance to directrix; focal distance of (x,y) on y²=4ax is x + a.
- y²=4ax: focus (a,0), directrix x=−a, LR 4a, ends (a,±2a); sign flips move focus/directrix, squared variable sets axis.
- Shifted (y−k)² = 4a(x−h): vertex (h,k), focus (h+a,k), directrix x = h−a; LR unchanged.
- Parametric point (at², 2at); chord through focus ⇔ t₁t₂ = −1; tangents meet at (at₁t₂, a(t₁+t₂)).
- Vertex-chord midpoints: y² = 2ax.
- Tangent: T = 0 (yy₁ = 2a(x+x₁)); parametric ty = x + at²; slope y = mx + a/m, contact (a/m², 2a/m).
- Normal: y = −tx + 2at + at³; slope y = mx − 2am − am³; three normals possible; slopes sum 0.
- Common normal of y²=4a(x+c), y²=4bx: c = (a−b)(m²+2) ⇒ c > 2(a−b).
- Common tangent: discriminant = 0 on both curves; opposite-opening pair has 3 common tangents.
- Focal chord: length x₁+x₂+2a; 1/SP + 1/SQ = 1/a; end-tangents perpendicular, meeting on directrix.
- Equilateral triangle at vertex: vertices (12a, ±4a√3), side 8a√3, centroid (8a,0), area 48√3a².
- Director "circle" of a parabola = its directrix.
- Touches fixed line + fixed circle ⇒ parabolic locus (definition, not algebra).