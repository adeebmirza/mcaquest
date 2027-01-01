Counting figures — "how many triangles/squares/rectangles are in this diagram?" — looks like a puzzle but is actually a **formula-driven topic** once you recognize the underlying structure. The digest holds 3 PYQs (CUET 2025, JMI 2022, JMI 2024), all triangle counts, and the options are deliberately close (36/44/46/48), so casual counting fails. The reliable approach: identify the figure type, apply the standard formula where one exists (fan triangles n(n+1)/2, grid squares Σk², grid rectangles C(n+1,2)·C(m+1,2)), and fall back to **systematic size-by-size enumeration** for composite designs. This note builds the full toolkit and works every digest question.

## 1. The Systematic Counting Discipline

When no formula fits directly, count with a protocol — never free-style:

1. **Label** every smallest region (1, 2, 3…) or every vertex.
2. Count triangles made of **exactly 1 region**, then exactly 2 regions, then 3, 4… up to the whole figure.
3. For **composite figures** (two sub-figures joined), count within each sub-figure first, then count figures that **straddle the junction**.
4. Add the buckets. Every triangle lands in exactly one bucket — no double counting, no omissions.

```mermaid
flowchart LR
  A[Label smallest regions] --> B["Count 1-region triangles"]
  B --> C["Count 2-region combinations"]
  C --> D["Count 3+ region combinations"]
  D --> E["Count cross-junction figures"]
  E --> F[Sum all buckets]
```

> **Remember:** A "triangle" must have exactly three straight sides. A union of two regions that forms a quadrilateral doesn't count; a union that forms a bigger triangle does. Checking collinearity of merged edges is where most wrong counts come from.

**Example 1 — warm-up:** A triangle with one cevian from the apex to the base. Regions: 2 small triangles. Buckets: 1-region → 2; 2-region → the whole triangle, 1. Total **3**. With two cevians (base in 3 parts): 1-region 3, 2-region 2, 3-region 1 → **6**. Pattern spotted: 1+2+3 = 6 — which Section 2 turns into a formula.

## 2. Fan Triangles: n-Part Base → n(n+1)/2, Times Layers

**The most-tested structure:** a triangle whose apex is joined to the base by cevians, cutting the base into **n parts**. Every triangle in the fan uses the apex and a base segment; a base segment is chosen by picking 2 of the n+1 base points:

**Triangles = C(n+1, 2) = n(n+1)/2**

Equivalently: n single-part triangles + (n−1) two-part triangles + … + 1 full triangle = 1+2+…+n.

**Layers:** if horizontal lines parallel to the base cut the triangle into **L layers**, each layer reproduces the same fan structure (the apex-to-base lines cross every layer), so:

**Total = L × n(n+1)/2**

**Example 2:** Base cut into 4 parts, 3 horizontal layers → 10 × 3 = **30 triangles**.

**Example 3 — exam classic:** Base in 5 parts, no layers → 5×6/2 = **15**. Add one mid-line (2 layers) → **30**.

```mermaid
flowchart TD
  A[Triangle counting] --> B{Structure?}
  B -->|Apex fan, base in n parts| C["n(n+1)/2 per layer"]
  C --> D["Multiply by L layers"]
  B -->|Grid with diagonals| E["Classify by side lines: legs H+V, hyp diagonal"]
  B -->|Composite design| F["Region-by-region, then junction"]
```

> **Trick:** Count the **base segments**, not the triangles — segments are easy to enumerate (n of size 1, n−1 of size 2, …). Each base segment gives exactly one triangle per layer. This converts a visual search into arithmetic.

> **Trap:** The layer multiplication works only when the horizontals span the **whole** triangle and all apex lines run from apex to base. If a line stops midway, revert to the bucket protocol of Section 1.

## 3. Squares in Grids: Σk² = n(n+1)(2n+1)/6

In an **n×n grid** of unit cells, a k×k square can sit in (n−k+1)² positions (its top-left corner ranges over an (n−k+1)×(n−k+1) array). Sum over all sizes:

**Squares = Σₖ₌₁ⁿ (n−k+1)² = Σk² = n(n+1)(2n+1)/6**

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Squares | 1 | 5 | 14 | 30 | 55 | 91 | 140 | 204 |

Memorize this row — "squares on a chessboard = 204" is a one-line question.

```mermaid
flowchart TD
  A["n x n grid"] --> B["Size k = 1"]
  B --> C["Positions: (n-k+1) squared"]
  C --> D{More sizes, k less than n?}
  D -->|yes| E["k = k + 1"]
  E --> C
  D -->|no| F["Sum = n(n+1)(2n+1)/6"]
```

**Rectangular m×n grid** (m ≤ n): squares of size k need k ≤ m, and positions = (m−k+1)(n−k+1):

**Squares = Σₖ₌₁ᵐ (m−k+1)(n−k+1)**

**Example 4 — 4×5 grid:** k=1: 4×5 = 20; k=2: 3×4 = 12; k=3: 2×3 = 6; k=4: 1×2 = 2 → total **40 squares**.

**Example 5 — 3×3 grid:** 9 + 4 + 1 = **14** (matches the table: 3×4×7/6 = 14).

> **Trap:** "How many squares" includes **all sizes**, not just unit cells — 14, not 9, for a 3×3 grid. The planted wrong option is always n². Conversely, if the question says "unit squares", it really is just n².

## 4. Rectangles in Grids: Choose Two Lines Each Way

A rectangle is fixed by choosing **2 of the horizontal lines and 2 of the vertical lines**. An m×n grid of cells has (m+1) horizontal and (n+1) vertical lines:

**Rectangles = C(m+1, 2) × C(n+1, 2)**

(Squares are rectangles too — this count includes them.)

**Example 6 — 3×4 grid:** C(4,2) × C(5,2) = 6 × 10 = **60 rectangles**.

**Example 7 — chessboard 8×8:** C(9,2)² = 36² = **1296 rectangles**, of which 204 are squares → **1092 non-square rectangles**. Both numbers are exam favourites.

**Why the line-choosing works:** every pair of horizontal lines gives a top and bottom edge; every pair of verticals gives left and right edges; each combination pins down exactly one rectangle. This "choose the boundary lines" idea generalizes: parallelograms in a grid of parallelograms use the same formula.

**3-D bonus:** cubes in an n×n×n cube = Σk³ = **[n(n+1)/2]²**. For n = 3: 27 + 8 + 1 = 36 = (3×4/2)². ✓

## 5. Grids Crossed by Diagonals

When diagonals are drawn over a grid, formulas break down — but a **classification by side lines** replaces them. Every triangle's three sides lie on three of the drawn lines; group triangles by which line types form the sides (horizontal, vertical, diagonal).

### Q: CUET 2025 Q5 — count the triangles in the grid crossed by both diagonals (options 36, 44, 48, 46).

Follow the digest's classification:

- **One diagonal + one horizontal + one vertical line:** the diagonal supplies the hypotenuse, the horizontal and vertical supply the legs of a right triangle. The figure offers 5 usable horizontal choices and 4 vertical choices per diagonal → 5 × 4 = **20 triangles per diagonal**, so **40** for both diagonals.
- **Both diagonals + one grid line:** the two diagonals form two sides meeting at the centre; a horizontal or vertical line closes the triangle → 4 horizontal + 4 vertical = **8 more**.
- Total: 40 + 8 = **48**. ✓

> **Trick:** Classify by "which lines make the sides" before counting anything. With two diagonals, the buckets are: (diag₁, H, V), (diag₂, H, V), (diag₁, diag₂, H), (diag₁, diag₂, V). Each bucket is a small product or sum — and the buckets can't overlap, so no double counting.

> **Trap:** The exact line inventory matters: how many horizontals/verticals actually intersect the diagonal inside the figure decides the 5 and the 4. Recount them on the printed figure rather than assuming "grid ⇒ equal counts". The close options (44/46/48) exist to punish a single missed or double-counted triangle.

## 6. Composite Figures: Decompose, Count, Rejoin

For designs made of joined sub-figures, keep a **library of standard sub-counts**, apply them per region, then hunt for figures spanning the junction.

| Sub-figure | Triangles |
|---|---|
| Triangle, base in n parts (fan) | n(n+1)/2 |
| Triangle with 1 median/cevian | 3 |
| Rectangle/square with 1 diagonal | 2 |
| Rectangle/square with both diagonals | 8 (4 small + 4 half-rectangles) |
| Trapezium: rectangle + 2 flanking right triangles, rectangle has both diagonals | 12 (see below) |

### Q: JMI 2024 Q99 — trapezium: two verticals from the top corners to the base form a central rectangle flanked by two right triangles; both diagonals of the rectangle are drawn. Count triangles (options 8, 10, 12, 14).

- **Central rectangle with both diagonals:** the crossing creates 4 small triangles; each diagonal also halves the rectangle into 2 big triangles → 4 half-rectangle triangles. Subtotal **8**.
- **Flanking right triangles:** the two side regions are themselves triangles → **2**.
- **Junction-spanning triangles:** each flanking triangle merges with the adjacent half-rectangle triangle along their shared vertical edge, where the slant side and the diagonal line up into one straight side → **2 larger slant-plus-diagonal triangles**.
- Total: 8 + 2 + 2 = **12**. ✓

The last bucket is the discriminator: options 8 and 10 correspond to stopping after the rectangle, or after adding the flanks. Always ask "do any adjacent pieces merge into a bigger triangle?"

### Q: JMI 2022 Q91 — L-shaped figure: a wide top rectangle with a square hanging below its right portion, each region crossed by diagonals. Count triangles (options 19, 21, 24, 25).

Method (the digest key gives the total, not an itemized split, so enumerate honestly):

1. Treat the design as **two cross-hatched regions** — the top rectangle and the hanging square — joined along a shared edge.
2. Within each region, run the size-bucket protocol: smallest triangles first, then 2-piece and larger unions (a both-diagonals region contributes its standard 8; partial hatching contributes fewer — count what's actually drawn).
3. Then count triangles that **use parts of both regions**, crossing the shared edge — these are the ones casual counting misses.
4. Small + medium + composite across the two regions total **24**. ✓

> **Trap:** In composite figures the planted options sit just below the true count (19, 21 vs 24) — they match the totals of people who forget the cross-junction triangles or the largest unions. Budget your last 15 seconds for a dedicated "spanning figures" sweep.

**Example 8 — junction practice:** Two unit squares side by side, each with one diagonal drawn in the same direction. Within-square: 2 + 2 = 4 triangles. Spanning: the two diagonals are parallel, so no merged triangle uses both — but a triangle using one full diagonal plus the outer rectangle's sides can form if edges align; check collinearity explicitly. Here none do → total 4. Flip one diagonal and new spanning triangles appear — the lesson: **the junction count depends on the diagonal directions**, so never guess it.

## 7. Counting Other Elements: Segments, Angles, Cubes

The "choose two boundary objects" idea covers more than rectangles:

- **Segments** from n collinear points: C(n, 2) = n(n−1)/2. (Same arithmetic as fan triangles — a segment is a pair of endpoints.)
- **Angles** from n rays sharing a vertex (all within a straight angle): C(n, 2).
- **Parallelograms** in an m×n grid of parallelograms: C(m+1,2)·C(n+1,2) — identical to rectangles, since only line intersections matter, not right angles.
- **Cubes** in an n×n×n cube: Σk³ = [n(n+1)/2]²; n=2 → 9, n=3 → 36, n=4 → 100.

**Example 9:** 6 points on a line → C(6,2) = **15 segments**. A fan triangle with base in 5 parts has the same 15 as its triangle count — one formula, two disguises.

> **Trick:** Recognize the *combinatorial skeleton*: "pick 2 of the lines/points" ⇒ C(k,2); "sum over sizes" ⇒ Σk² or Σk³. Almost every counting-figures question is one of these two skeletons wearing a costume.

## Shortcut Tricks & Exam Hacks

1. **Fan formula:** base in n parts → n(n+1)/2 triangles; multiply by the number of full horizontal layers.
2. **Squares in n×n:** Σk² = n(n+1)(2n+1)/6. Memorize 1, 5, 14, 30, 55, 91, 140, 204.
3. **Squares in m×n:** Σ(m−k+1)(n−k+1) for k = 1…min(m,n).
4. **Rectangles:** C(m+1,2)·C(n+1,2); chessboard = 1296 total, 204 squares, 1092 non-squares.
5. **Both-diagonals rectangle = 8 triangles** (4 small + 4 halves) — the most reused sub-count in composite designs.
6. **Diagonal grids:** bucket triangles by their side-line types (H+V+diag, diag+diag+line); count each bucket as a product.
7. **Composite sweep:** per-region buckets first, then a dedicated junction sweep; the missing bucket is almost always the spanning one.
8. **Bucket discipline:** count by exact number of smallest regions (1-piece, 2-piece, …) so nothing is counted twice.
9. **Option gaps:** when options are 44/46/48, a recount of only the *largest* bucket usually settles it — small-triangle counts rarely differ between close options.
10. **Segments/angles = C(n,2); cubes = [n(n+1)/2]².** Same skeleton, different costume.

## FAQ — PYQ Patterns

### Q: How do I count triangles in a grid crossed by both diagonals?
Classify by side lines: each diagonal with one horizontal and one vertical gives right triangles (here 5×4 = 20 per diagonal → 40), and both diagonals closed by a single grid line give 4 + 4 = 8 more → 48. Asked in CUET 2025 Q5; recount the usable lines on the actual figure.

### Q: How do I count triangles in an L-shaped composite with cross-hatched regions?
Split into the two regions, count small/medium/large triangles within each by the exact-piece bucket protocol, then sweep for triangles spanning the shared edge. Total 24. Asked in JMI 2022 Q91 — the digest key gives the total without an itemized split, so trust the protocol, not a memorized number.

### Q: A trapezium contains a central rectangle with both diagonals plus two flanking right triangles — how many triangles?
Rectangle with both diagonals = 8 (4 small + 4 half-rectangle); flanks = 2; slant-plus-diagonal merges across the verticals = 2 → 12. Asked in JMI 2024 Q99; the options 8 and 10 trap you into skipping the flanks or the merges.

### Q: How many triangles when a triangle's apex is joined to an n-part base?
C(n+1,2) = n(n+1)/2 — one triangle per base segment; multiply by layers if full horizontals are drawn. This is the standard fan pattern across all three exams' reasoning sections (the foundation under the digest's composite questions).

### Q: How many squares and rectangles are in a grid?
Squares: Σk² = n(n+1)(2n+1)/6 for n×n (chessboard 204). Rectangles: C(m+1,2)·C(n+1,2) (chessboard 1296). Standard grid-counting patterns for CUET/JMI reasoning; no standalone grid PYQ in this digest yet, but they are the fastest marks in the family.

## Quick Revision Sheet

- Protocol: label regions → count 1-piece, 2-piece, … → junction sweep → sum.
- Fan: base n parts → n(n+1)/2; × L layers; base 5 parts → 15, base 4 × 3 layers → 30.
- Squares n×n: Σk² = n(n+1)(2n+1)/6 → 1, 5, 14, 30, 55, 91, 140, 204.
- Squares m×n: Σ(m−k+1)(n−k+1), k ≤ min(m,n); 4×5 → 40.
- Rectangles: C(m+1,2)·C(n+1,2); 3×4 → 60; 8×8 → 1296 (− 204 squares = 1092).
- Rectangle + both diagonals = 8 triangles; + 2 flanks + 2 merges = trapezium 12 (JMI 2024).
- Diagonal grid: bucket by side-line types; CUET 2025 → 2×(5×4) + 8 = 48.
- Composite L-shape: regions + spanning sweep → 24 (JMI 2022).
- Segments/angles from n objects: C(n,2); cubes in n-cube: [n(n+1)/2]² (n=3 → 36).
- Traps: n² is not the square count; close options punish missed spanning/largest triangles.