Straight lines is the backbone of coordinate geometry and the single biggest line-geometry topic in the digest: **14 NIMCET questions (2022–2026) and 9 CUET PG questions (2024–2026)**, and it appears in JMI J-CAT through both Class X (lines and angles) and Class XII coordinate geometry. NIMCET's revised 2026 syllabus explicitly adds **pair of straight lines** and **tangents/normals to conics**, so this note now carries extra weight. Every question here reduces to a small toolkit: section formula, slope, the distance formula |ax₁ + by₁ + c|/√(a² + b²), the sign test for sides of a line, and the h² vs ab test for a pair of lines. This note teaches each tool from scratch, works every PYQ pattern end-to-end, and gives you the reflection shortcut that solves "image of a point" questions in one line.

## 1. Points: Distance, Section Formula, Centroid, Area

**Distance** between (x₁, y₁) and (x₂, y₂) is √((x₂−x₁)² + (y₂−y₁)²).

**Section formula:** the point dividing the join of A(x₁, y₁) and B(x₂, y₂) internally in ratio m:n is ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n)). Midpoint is the m:n = 1:1 case: ((x₁+x₂)/2, (y₁+y₂)/2).

**Centroid** of a triangle = average of vertices: ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3). **Incentre** = (ax₁ + bx₂ + cx₃)/(a+b+c), similarly for y, where a, b, c are the side lengths *opposite* to vertices A, B, C.

**Area of a triangle** = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|. Area = 0 means the three points are **collinear** — that single fact powers a whole family of PYQs.

### Q: Area of the triangle with vertices (1,2), (2,5), (4,3)? (CUET 2024 Q34)

Area = ½|1(5−3) + 2(3−2) + 4(2−5)| = ½|2 + 2 − 12| = ½ × 8 = **4 sq. units**. Plug into the formula in the cyclic order shown; the absolute value kills any sign mistakes from ordering.

### Q: A triangle has vertex (1,2); midpoints of the two sides through it are (−1,1) and (2,3). Find its area. (NIMCET 2026 Q28)

Recover the other vertices first. If M is the midpoint of AB, then **B = 2M − A**:
- B = 2(−1,1) − (1,2) = (−3, 0)
- C = 2(2,3) − (1,2) = (3, 4)

Area = ½|1(0−4) + (−3)(4−2) + 3(2−0)| = ½|−4 − 6 + 6| = **2**.

> **Trick:** "Vertex from midpoint" is always B = 2M − A. Also remember: the medial triangle (joining midpoints) has exactly ¼ the area of the original — sometimes the options are built around that ratio.

### Q: For which K are (K, 2−2K), (1−K, 2K), (−4−K, 6−2K) collinear? (CUET 2025 Q29)

Set the area determinant to zero. Using vectors from the first point: B−A = (1−2K, 4K−2), C−A = (−4−2K, 4). Collinear ⇔ (1−2K)·4 − (4K−2)(−4−2K) = 0 → 8K² + 4K − 4 = 0 → (2K−1)(K+1) = 0 → **K = 1/2 or K = −1**, i.e. statements (A) and (D) only. Multi-value answers are common in CUET's statement format — solve the quadratic fully, don't stop at the first root.

### Q: x₁, x₂, x₃ and y₁, y₂, y₃ are in G.P. with the same common ratio. What do the points (xᵢ, yᵢ) do? (CUET 2024 Q25)

The points are (x₁, y₁), (rx₁, ry₁), (r²x₁, r²y₁) — each is a scalar multiple of the first, so all satisfy y = (y₁/x₁)x. They **lie on a straight line through the origin**. Whenever coordinates scale together, think "line through origin", not triangle.

```mermaid
flowchart TD
  A["Three points given"] --> B["Compute area determinant"]
  B --> C{"Determinant = 0?"}
  C -->|yes| D["Collinear - one line"]
  C -->|no| E["Triangle - area = half of abs(det)"]
  E --> F["Centroid = average of vertices"]
```

## 2. Slope and the Angle Between Two Lines

Slope through two points: m = (y₂−y₁)/(x₂−x₁). **Parallel** lines have equal slopes; **perpendicular** lines have m₁m₂ = −1.

Angle between lines with slopes m₁, m₂: **tan θ = |(m₂−m₁)/(1 + m₁m₂)|**. This always returns the **acute** angle; the obtuse angle is π − θ. If 1 + m₁m₂ = 0 the lines are perpendicular (θ = π/2).

### Q: Slope condition for parallel lines (CUET 2025 Q28)

Line through (−1,4) and (0,6) has slope (6−4)/(0+1) = 2. The line through (3,y) and (2,7) must match: (7−y)/(2−3) = 2 ⇒ 7−y = −2 ⇒ **y = 9**. One equation, ten seconds.

### Q: Obtuse angle between 2y = x + 1 and y = 3x + 2 (NIMCET 2025 Q38)

Slopes are 1/2 and 3. tan θ = |(3 − 1/2)/(1 + 3·(1/2))| = (5/2)/(5/2) = 1 → acute angle π/4. The question asks for the **obtuse** angle: π − π/4 = **3π/4**.

> **Trap:** The formula gives the acute angle by default. Read whether the paper wants acute or obtuse — NIMCET 2025 deliberately put both π/4-style and 3π/4-style values in play.

**Complementary-angle fact (CUET 2024 Q28, statement C):** if two lines make complementary angles θ and 90°−θ with the x-axis, the product of slopes is tan θ · tan(90°−θ) = tan θ · cot θ = **1** (not −1; that's for perpendicular lines). The same question's statement (A) is false because *distinct* real roots need b²−4ac > 0, not ≥ 0, and statement (B) is true since 9^even ends in 1 (49¹⁸ → unit digit 1). Statement (D) is false because bx − ay = 0 is an **asymptote** of x²/a² − y²/b² = 1 and never meets it — see the hyperbola note.

## 3. Forms of a Line: Intercept Form Is the Exam Favourite

- Slope-intercept: y = mx + c.
- Point-slope: y − y₁ = m(x − x₁).
- **Intercept form: x/a + y/b = 1**, cutting the axes at (a, 0) and (0, b).
- Normal form: x cos α + y sin α = p, where p is the perpendicular distance from the origin.

### Q: A line through (4,5) has its intercept between the axes bisected at that point. (NIMCET 2022 Q4)

If A(4,5) is the **midpoint** of the intercept segment, the endpoints are (2·4, 0) = (8,0) and (0, 2·5) = (0,10). Intercept form: x/8 + y/10 = 1 → multiply by 40: **5x + 4y = 40**.

> **Trick:** "Intercept bisected at (h,k)" ⇒ intercepts are simply (2h, 0) and (0, 2k) ⇒ equation x/(2h) + y/(2k) = 1, i.e. **x/h + y/k = 2**. Memorize that final form.

### Q: Line through (2,3) with sum of intercepts 12. (CUET 2024 Q30)

Let intercepts be a and 12−a. Passing through (2,3): 2/a + 3/(12−a) = 1. Clear denominators: 2(12−a) + 3a = a(12−a) → 24 + a = 12a − a² → a² − 11a + 24 = 0 → a = 3 or 8.
- a = 3, b = 9: x/3 + y/9 = 1 → **3x + y = 9**
- a = 8, b = 4: x/8 + y/4 = 1 → **x + 2y = 8**

Both are valid — the keyed answer is "(A) and (C) only". Expect **two** lines whenever the constraint is a sum/product of intercepts; it produces a quadratic.

## 4. Distances and the Sign Test: Which Side of a Line?

**Point-to-line distance:** d = |ax₁ + by₁ + c|/√(a² + b²).

**Distance between parallel lines** ax + by + c₁ = 0 and ax + by + c₂ = 0: d = |c₁ − c₂|/√(a² + b²). You **must first normalize** both equations to identical x, y coefficients.

**Sign test:** plug a point into f(x,y) = ax + by + c. Two points are on the **same side** if f-values have the same sign, on **opposite sides** if signs differ. A point lies **between** two parallel lines if its f-value lies between their constants.

```mermaid
flowchart TD
  A["Point P and line ax+by+c=0"] --> B["Compute f(P) = ax1+by1+c"]
  B --> C{"Compare with f(Q)"}
  C -->|"same sign"| D["P, Q on same side"]
  C -->|"opposite sign"| E["P, Q on opposite sides"]
  B --> F{"f(P) = 0?"}
  F -->|yes| G["P lies on the line"]
```

### Q: Distances between two pairs of parallel lines (NIMCET 2022 Q16)

Pair 1: −2x + y = 2 and 2x − y = 2. Rewrite the second as −2x + y = −2. So a = |2 − (−2)|/√(4+1) = **4/√5**.
Pair 2: 4x − 3y = 5 and 6y − 8x = 1. Divide the second by −2: 4x − 3y = −1/2. So b = |5 − (−1/2)|/√(16+9) = (11/2)/5 = **11/10**.
Check the options: 40b = 44 and 11√5·a = 11√5·(4/√5) = 44, so **40b = 11√5 a**.

> **Trap:** If you forget to make the coefficients identical, |c₁ − c₂| is meaningless. Always scale one equation first — that is the entire difficulty of this question.

### Q: Are (1, 1/2) and (3, −1/2) on the same side of 2x + 3y = ±6? (NIMCET 2024 Q15)

Evaluate 2x + 3y: for the first point 3.5, for the second 4.5. Both values lie strictly between −6 and 6, so both points lie **in between the lines** 2x + 3y = 6 and 2x + 3y = −6. (They are also on the same side of each individual line — read the options carefully; the "in between" option is the most precise true statement keyed.)

### Q: Range of θ so that (3,2) and (cos θ, sin θ) are on the same side of x + y − 1 = 0 (NIMCET 2023 Q44)

f(3,2) = 4 > 0, so we need cos θ + sin θ − 1 > 0. Use the amplitude trick: cos θ + sin θ = √2 sin(θ + π/4) > 1 ⇒ sin(θ + π/4) > 1/√2 ⇒ θ + π/4 ∈ (π/4, 3π/4) ⇒ **θ ∈ (0, π/2)**.

> **Remember:** a sin θ + b cos θ = √(a²+b²) sin(θ + φ). This converts every "same side with trig point" question into a basic sine inequality.

### Q: Equidistant from the coordinate axes (NIMCET 2023 Q37, NIMCET 2026 Q27)

Distance from axes: |y| from the x-axis, |x| from the y-axis. Equidistant ⇒ **y = x or y = −x**.
- NIMCET 2026 Q27: on 8x − 3y = 11 with integer coordinates. y = x gives 5x = 11 (not an integer); y = −x gives 11x = 11 → (1, −1), which lies in the **IV quadrant**.
- NIMCET 2023 Q37: intersection of 4ax + 2ay + c = 0 and 5bx + 2by + d = 0 in the fourth quadrant, equidistant from axes ⇒ the point is (h, −h) with h > 0. Substituting: 2ah + c = 0 and 3bh + d = 0 ⇒ h = −c/(2a) = −d/(3b) ⇒ **3bc − 2ad = 0**.

## 5. Perpendicular Bisector, Foot, Image, and Family of Lines

**Perpendicular bisector** of PQ: passes through the midpoint of PQ with slope = negative reciprocal of PQ's slope.

**Foot of perpendicular / image of (x₁,y₁) in ax + by + c = 0** — one formula, two uses:

(x − x₁)/a = (y − y₁)/b = **−(ax₁ + by₁ + c)/(a² + b²)** gives the **foot**;
(x − x₁)/a = (y − y₁)/b = **−2(ax₁ + by₁ + c)/(a² + b²)** gives the **image (reflection)**.

The image formula works because you walk from the point along the normal direction (a, b) exactly twice the signed distance. The reflection of a point *on* the line is itself — use that to sanity-check.

```mermaid
flowchart TD
  A["Reflect point P in line L"] --> B["t = -2(ax1+by1+c)/(a²+b²)"]
  B --> C["Image = (x1 + a·t, y1 + b·t)"]
  C --> D["Check: midpoint of P and image lies on L"]
  D --> E["For foot of perpendicular use t/2"]
```

### Q: Perpendicular bisector of P(1,4), Q(k,3) has y-intercept −4. Find k. (NIMCET 2024 Q29)

Midpoint ((1+k)/2, 7/2). Slope of PQ = (3−4)/(k−1) = −1/(k−1), so bisector slope = k−1. Its y-intercept: 7/2 − (k−1)·(1+k)/2 = −4 ⇒ 7 − (k²−1) = −8 ⇒ k² = 16 ⇒ **k = ±4**. Again a quadratic — keep both roots.

### Q: Reflection + isosceles triangle combo (NIMCET 2025 Q30)

Line x/4 + y/2 = 1 gives A(4,0), B(0,2), midpoint M(2,1).
1. **Image of M in x + y = 1:** t = −2(2+1−1)/(1+1) = −2, so M′ = (2−2, 1−2) = **(0,−1)**.
2. **P on x+y=1 with AP = BP:** P lies on the perpendicular bisector of AB — slope of AB is −1/2, so bisector through M(2,1) has slope 2: y = 2x − 3. Intersect with x + y = 1: 3x = 4 → P = **(4/3, −1/3)**.
3. M′P = √((4/3)² + (2/3)²) = √(20/9) = **2√5/3**.

> **Trick:** "PA = PB" always means "P is on the perpendicular bisector of AB". Translate the geometry word into that line immediately, then intersect with whatever line P must lie on.

**Family of lines:** every line through the intersection of L₁ = 0 and L₂ = 0 is **L₁ + λL₂ = 0** (except L₂ itself). Use it when a question says "line through the intersection of … satisfying one more condition" — one unknown λ, one condition, done. This is also how the circle family S + λL = 0 works (see the circles note).

## 6. Pair of Straight Lines: the h² vs ab Test (New in NIMCET 2026)

The homogeneous equation **ax² + 2hxy + by² = 0** always represents two lines through the origin (real or imaginary). Compare h² with ab:

| Condition | Lines are |
|---|---|
| h² > ab | real and distinct |
| h² = ab | real and coincident (parallel through origin = same line) |
| h² < ab | imaginary (only the origin is real) |

**Angle between them:** tan θ = 2√(h² − ab)/|a + b|. **Perpendicular ⇔ a + b = 0** (coefficient of x² + coefficient of y² = 0). **Angle bisectors:** (x² − y²)/(a − b) = xy/h.

For the general second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 to represent a pair of lines, the determinant Δ = abc + 2fgh − af² − bg² − ch² must be 0; with f = g = c = 0 it reduces to the homogeneous case above. The same equation is a **circle when a = b ≠ 0 and h = 0** — exactly the pair of statements keyed true in CUET 2024 Q29: (B) circle needs a = b ≠ 0, h = 0, and (D) with f = g = c = 0, real distinct lines need h² − ab > 0.

```mermaid
flowchart TD
  A["ax² + 2hxy + by² = 0"] --> B{"h² vs ab"}
  B -->|"h² > ab"| C["Real distinct lines"]
  B -->|"h² = ab"| D["Coincident lines"]
  B -->|"h² < ab"| E["Imaginary lines"]
  C --> F{"a + b = 0?"}
  F -->|yes| G["Perpendicular pair"]
  F -->|no| H["tan θ = 2√(h²-ab) / abs(a+b)"]
```

### Q: Values of λ so 6x² − xy + λy² = 0 gives perpendicular lines, and lines at π/4 (NIMCET 2024 Q17)

Here a = 6, h = −1/2, b = λ.
- **Perpendicular:** a + b = 0 ⇒ 6 + λ = 0 ⇒ **λ = −6**.
- **Angle π/4:** tan 45° = 1 = 2√(1/4 − 6λ)/|6 + λ| = √(1 − 24λ)/|6 + λ|. Square: 1 − 24λ = (6+λ)² ⇒ λ² + 36λ + 35 = 0 ⇒ (λ+1)(λ+35) = 0 ⇒ λ = −1 or −35. Among the given options only **−35** appears, so the keyed pair is **−6 and −35**.

*Honest flag:* the digest's solution text mentions "λ = −5" as the rejected root; the correct quadratic is λ² + 36λ + 35 = 0 with roots −1 and −35 (both give h² − ab > 0). The keyed option −35 is right; treat the intermediate "−5" as a transcription slip and trust the method.

### Q: Bisectors of the pair x² − 4xy − 5y² = 0 (CUET 2026 Q25)

a = 1, h = −2, b = −5. Bisectors: (x² − y²)/(1 − (−5)) = xy/(−2) ⇒ (x² − y²)/6 = −xy/2 ⇒ x² − y² = −3xy ⇒ **x² + 3xy − y² = 0**.

> **Remember:** the bisector pair is always perpendicular (its x² and y² coefficients sum to zero: 1 + (−1) = 0 here) — a free sanity check on any bisector answer.

## 7. Counting Lines, Counting Intersections, and Enclosed Areas

**Lines from n points, k collinear:** C(n,2) − C(k,2) + 1. With 15 points and 5 collinear (CUET 2024 Q21): 105 − 10 + 1 = **96**. The collinear five contribute one line instead of ten.

**Intersections of 10 lines: 5 parallel, 5 concurrent (NIMCET 2024 Q6):** parallel lines never meet each other (0 points); the 5 concurrent lines meet only at the common point C (1 point); each parallel line cuts each concurrent line once (5 × 5 = 25 points). Total = 25 + 1 = **26**. *(The digest's solution sentence says "the keyed count is 25", contradicting its own answer key of 26 — the correct count is 26: don't forget the concurrency point C itself.)*

**Area of the parallelogram between two pairs of parallel lines** a₁x + b₁y + c₁ = 0, a₁x + b₁y + c₂ = 0 and a₂x + b₂y + d₁ = 0, a₂x + b₂y + d₂ = 0:

Area = |c₁ − c₂|·|d₁ − d₂| / |a₁b₂ − a₂b₁|.

NIMCET 2022 Q1: pairs y = 4x, y = 4x + 1 (i.e. 4x − y = 0 and 4x − y = −1) and x + y = 0, x + y = 1: Area = (1 × 1)/|4·1 − (−1)·1| = **1/5**.

**The modulus square |x| + |y| = a** is a square with vertices (±a, 0), (0, ±a), diagonals 2a, area = (2a)²/2 = **2a²**. For a = 2: area **8** (NIMCET 2022 Q17). Similarly |x| + |y| ≤ a is the filled square, and max(|x|,|y|) = a is the axis-aligned square of side 2a (area 4a²) — don't confuse the two.

## Shortcut Tricks & Exam Hacks

1. **Intercept bisected at (h,k)** ⇒ line is x/h + y/k = 2. Instant answer.
2. **Sum/product of intercepts given** ⇒ substitute b = s − a into x₁/a + y₁/b = 1; expect a quadratic and **two** lines.
3. **Equidistant from axes** ⇒ y = ±x. Fourth quadrant ⇒ (h, −h); second ⇒ (−h, h).
4. **Same side / opposite side:** just multiply the two f-values; positive product = same side, negative = opposite.
5. **Parallel-line distance:** normalize coefficients first, then |c₁ − c₂|/√(a²+b²).
6. **Image of a point:** (x−x₁)/a = (y−y₁)/b = −2(ax₁+by₁+c)/(a²+b²). Foot uses −1 instead of −2. Verify: midpoint must satisfy the line.
7. **PA = PB ⇒ perpendicular bisector of AB.** "P equidistant from two lines ⇒ angle bisector."
8. **Obtuse angle asked?** Compute acute θ from tan θ = |(m₂−m₁)/(1+m₁m₂)|, answer π − θ.
9. **Pair of lines:** perpendicular ⇔ a + b = 0; real ⇔ h² ≥ ab; bisectors (x²−y²)/(a−b) = xy/h.
10. **Counting:** lines from n points with k collinear = C(n,2) − C(k,2) + 1; intersections of p parallel + q concurrent lines = pq + 1.
11. **Parallelogram area** = |Δc|·|Δd|/|a₁b₂ − a₂b₁|; **|x|+|y| = a encloses 2a²**.
12. **Collinearity with a parameter:** set the area determinant to zero and solve the full quadratic — CUET loves two-value answers.

## FAQ — PYQ Patterns

### Q: How do I find a line whose axis-intercept is bisected at a given point?
Double the point to get the intercepts: (2h, 0), (0, 2k), then x/(2h) + y/(2k) = 1. For (4,5): 5x + 4y = 40. NIMCET 2022 Q4.

### Q: Line through a point with a given sum of intercepts — why two answers?
Substituting b = 12 − a into the intercept form gives a quadratic in a; both roots give valid lines. Through (2,3) with sum 12: 3x + y = 9 and x + 2y = 8. CUET 2024 Q30.

### Q: How do I compare distances between two pairs of parallel lines?
Normalize each pair to identical (a, b), use |c₁−c₂|/√(a²+b²), then test the option equations numerically. a = 4/√5, b = 11/10 gives 40b = 11√5 a. NIMCET 2022 Q16.

### Q: How do I test which side of a line a point (or a trig point) lies on?
Plug into ax+by+c and compare signs. For (cos θ, sin θ) vs x+y−1 = 0, convert to √2 sin(θ+π/4) > 1 → θ ∈ (0, π/2). NIMCET 2023 Q44; plain-number version in NIMCET 2024 Q15.

### Q: What does "equidistant from the coordinate axes" give me?
y = x or y = −x. On 8x − 3y = 11 with integer coordinates only (1,−1) survives → IV quadrant (NIMCET 2026 Q27); with two parametric lines it gives 3bc − 2ad = 0 (NIMCET 2023 Q37).

### Q: How do I handle perpendicular-bisector questions with an unknown coordinate?
Midpoint + negative-reciprocal slope, then impose the extra condition (like y-intercept −4). You get k² = 16 → k = ±4. NIMCET 2024 Q29.

### Q: How do I reflect a point in a line quickly?
Use (x−x₁)/a = (y−y₁)/b = −2(ax₁+by₁+c)/(a²+b²). M(2,1) in x+y=1 → (0,−1); combine with "AP = BP ⇒ perpendicular bisector" to finish NIMCET 2025 Q30 (answer 2√5/3).

### Q: How do I find the obtuse angle between two lines?
tan θ = |(m₂−m₁)/(1+m₁m₂)| gives the acute angle; subtract from π. Slopes 1/2 and 3 → acute π/4, obtuse 3π/4. NIMCET 2025 Q38.

### Q: When does ax² + 2hxy + by² = 0 give perpendicular lines / a given angle?
Perpendicular ⇔ a + b = 0. Angle: tan θ = 2√(h²−ab)/|a+b|. For 6x² − xy + λy²: λ = −6 (perpendicular) and λ = −35 (π/4, keyed option). NIMCET 2024 Q17.

### Q: How do I write the angle bisectors of a pair of lines?
(x² − y²)/(a − b) = xy/h. For x² − 4xy − 5y² = 0 → x² + 3xy − y² = 0. CUET 2026 Q25.

### Q: Which conditions make the general conic a circle or a real line pair?
Circle: a = b ≠ 0 and h = 0. With f = g = c = 0: real distinct lines ⇔ h² − ab > 0. CUET 2024 Q29 (statements B and D).

### Q: How many lines do n points determine if k are collinear?
C(n,2) − C(k,2) + 1 = 105 − 10 + 1 = 96 for 15 points, 5 collinear. CUET 2024 Q21. Intersection counting with parallel/concurrent families: pq + 1 = 26. NIMCET 2024 Q6.

### Q: How do I get the area of a triangle or parallelogram from coordinates/lines?
Triangle: ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)| (CUET 2024 Q34 → 4; NIMCET 2026 Q28 → 2 after B = 2M−A). Parallelogram between parallel pairs: |Δc||Δd|/|a₁b₂−a₂b₁| (NIMCET 2022 Q1 → 1/5). |x|+|y|=2 encloses 8 (NIMCET 2022 Q17).

### Q: Points in G.P. with the same ratio — collinear or a triangle?
Collinear on a line through the origin, since each point is r times the previous. CUET 2024 Q25.

## Quick Revision Sheet

- Distance √(Δx² + Δy²); section (mx₂+nx₁)/(m+n); centroid = average; incentre weights = opposite sides.
- Triangle area ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|; zero ⇔ collinear.
- Slope m = Δy/Δx; parallel m₁ = m₂; perpendicular m₁m₂ = −1; complementary angles ⇒ product = +1.
- tan θ = |(m₂−m₁)/(1+m₁m₂)| (acute); obtuse = π − θ.
- Intercept form x/a + y/b = 1; intercept bisected at (h,k) ⇒ x/h + y/k = 2.
- Point-line distance |ax₁+by₁+c|/√(a²+b²); parallel distance |c₁−c₂|/√(a²+b²) after normalizing.
- Same side ⇔ f(P)·f(Q) > 0; between parallel lines ⇔ value between the constants.
- Equidistant from axes ⇔ y = ±x; PA = PB ⇔ perpendicular bisector.
- Image: (x−x₁)/a = (y−y₁)/b = −2(ax₁+by₁+c)/(a²+b²); foot: factor −1.
- Family through L₁∩L₂: L₁ + λL₂ = 0.
- Pair ax²+2hxy+by² = 0: h²>ab distinct, =ab coincident, <ab imaginary; ⊥ ⇔ a+b = 0; tan θ = 2√(h²−ab)/|a+b|; bisectors (x²−y²)/(a−b) = xy/h.
- Circle from general conic: a = b ≠ 0, h = 0; line pair needs Δ = abc+2fgh−af²−bg²−ch² = 0.
- Lines from n points (k collinear): C(n,2)−C(k,2)+1; p parallel + q concurrent lines: pq+1 intersections.
- Parallelogram area |Δc||Δd|/|a₁b₂−a₂b₁|; |x|+|y| = a ⇒ square of area 2a².