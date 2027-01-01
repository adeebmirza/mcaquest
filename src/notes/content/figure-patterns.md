Figure-based reasoning — series, matrices, pattern completion, mirrors and cube folding — is CUET PG's signature visual family (6 PYQs in 2024–2026) and a steady JMI scorer (4 PYQs in 2023–2025): 10 questions in the digest, the largest non-verbal block in this note set. Unlike arithmetic, there are no formulas to plug in; the skill is **tracking elements systematically** and knowing a small library of rules (rotation vs reflection, mirror symmetry, cube-net opposites). This note teaches each family's method, works every digest question, and gives you the elimination habits that turn 2-minute figure puzzles into 40-second ones.

## 1. The Five Families of Figure Questions

Every figure question in the digest belongs to one of these families, and each has its own attack method:

| Family | What you see | Core method |
|---|---|---|
| Figure series | 4–5 frames, pick the next | Track each element's motion separately |
| Figure matrix | 3×3 grid, one cell missing | Infer the row rule, verify, apply |
| Pattern completion | Big design with a blank tile | Match line ends across the boundary |
| Mirror / water images | Reflect a letter, word, clock | Lateral inversion + symmetry axes |
| Cube folding / dice | A net, four candidate cubes | Opposite-face pairs from the net |

```mermaid
flowchart TD
  A[Figure question] --> B{What is asked?}
  B -->|Next frame| C["Series: track elements"]
  B -->|Missing grid cell| D["Matrix: find row rule"]
  B -->|Blank tile in design| E["Completion: match line ends"]
  B -->|Reflection| F["Mirror: lateral inversion"]
  B -->|Net to cube| G["Folding: opposite pairs"]
```

A sixth pattern sneaks into these sets: a **direction-sense word problem** (CUET 2024 Q11) — solved in Section 8.

## 2. Rotation vs Reflection: The Orientation Test

A **rotation** turns a figure about a point by 45°, 90°, 135°, 180°… clockwise (CW) or anticlockwise (ACW). A **reflection** flips it across an axis. Both preserve size and shape — the difference is **handedness**:

- Rotation preserves the cyclic order of features (what was clockwise around the figure stays clockwise).
- Reflection reverses it (a left hand becomes a right hand).

**Practical test:** pick one asymmetric element (an arrow, a flag, a dot off-centre). If it moves around the figure by equal angular steps, it's rotation. If the figure looks like its own "flip" — features swapped left↔right but not turned — it's reflection.

**Example 1 — rotation series:** An arrow points N, then E, then S, then W. Each step is 90° CW; the next frame points **N** again (the cycle has period 4). A 45°-step series has period 8; a 135° step has period 8 as well (135 × 8 = 1080 = 3 full turns).

**Example 2 — telling them apart:** The letter "b" rotated 180° becomes "q"; reflected in a vertical mirror it becomes "d". Same-looking options, different operations — check a second feature (like a dot's position) to break the tie.

```mermaid
flowchart TD
  A[Compare two frames] --> B{Same handedness?}
  B -->|yes| C["Rotation by fixed angle"]
  B -->|no| D["Reflection across an axis"]
  C --> E{Which direction?}
  E -->|Clockwise| F["Track CW steps: 45, 90, 135"]
  E -->|Anticlockwise| G["Track ACW steps"]
  D --> H["Vertical axis: left-right swap"]
  D --> I["Horizontal axis: top-bottom swap"]
```

> **Trick:** For rotation questions, don't rotate the whole figure in your head — rotate **one pointer element** and count steps. 90° CW four times returns to start; if the series has period 4, frame 5 = frame 1.

## 3. Mirror Images, Water Images & Symmetric Letters

A **mirror** placed to the right (or left) of a figure swaps **left and right** — this is **lateral inversion**. Top and bottom stay put. A **water image** (reflection in a horizontal surface below) swaps **top and bottom**; left and right stay put.

**Letters that survive a vertical mirror unchanged** (symmetric about a vertical axis): **A, H, I, M, O, T, U, V, W, X, Y**.
**Letters that survive a water image unchanged** (symmetric about a horizontal axis): **B, C, D, E, H, I, K, O, X**.
**Both:** H, I, O, X.

### Q: CUET 2026 Q16 — which letters have mirror images identical to themselves: J, K, A, H?

- A: vertical axis of symmetry → unchanged. ✓
- H: vertical (and horizontal) symmetry → unchanged. ✓
- J: flips to a backwards J. ✗ K: flips to a backwards K. ✗
- Answer: **C and D only** (A and H). ✓

> **Remember:** Memorize the mirror-safe list as "**A HIM OT UVWXY**" and the water-safe list as "**BCDE HIK OX**". CUET asks this directly; it also powers fast elimination in mirror-image word questions — any option where an asymmetric letter is *not* flipped dies immediately.

**Clock mirrors:** the mirror image of a clock showing time t (read in a vertical mirror) shows **11:60 − t** (i.e., subtract from 12:00, borrowing 60 minutes). Example: 8:20 → 11:60 − 8:20 = **3:40**. At 3:00 the mirror shows 9:00; times on the 12–6 axis (6:00, 12:00) are self-mirrored.

**Example 3 — word mirror:** The mirror image of "CAT" reverses the letter order **and** flips each letter: T-A-C with each glyph laterally inverted. Since A and T are mirror-safe, only C's flip is visible — but the order reversal is what most options get wrong.

## 4. Figure Series: Track Every Element Separately

A series frame usually contains 2–4 independent elements. **Never look at the whole frame** — decompose it, find each element's rule (position steps, rotation, count change, alternation), then predict the next frame element-by-element and match options.

### Q: CUET 2025 Q15 — squares with a 0 and a 1 at corners; which comes next?

Tabulate the corners (TL = top-left, TR = top-right, BL = bottom-left, BR = bottom-right):

| Frame | 0 at | 1 at |
|---|---|---|
| A | TR | BL |
| B | TL | BL |
| C | TL | BR |
| D | BL | BR |

- The 0 moves on steps A→B and C→D: TR → TL → BL, one corner **anticlockwise** each time it moves.
- The 1 moves on steps B→C: BL → BR, also anticlockwise, on the alternate steps.
- The elements move on **alternating steps** (0, then 1, then 0, then 1…). Step D→E is the 1's turn: BR → TR. The 0 stays at BL.
- Next frame: **1 at top-right, 0 at bottom-left** — the first option. ✓

```mermaid
stateDiagram-v2
  [*] --> TR
  TR --> TL: anticlockwise step
  TL --> BL: anticlockwise step
  BL --> BR: anticlockwise step
  BR --> TR: anticlockwise step
```

(The corner cycle for any element moving anticlockwise: TR → TL → BL → BR → TR. Clockwise is the reverse.)

### Q: JMI 2025 Q15 — symbols +, −, ○, △, □, ● in three rows drift upward; which answer figure continues?

The top row accumulates symbols one per step (+; +; − +; △ − +; …) while □ and ● wait below. Continue the drift: the next frame must show **□ △ − + on top, ○ in the middle, ● at the bottom** — answer figure **(c)**. ✓ Method: count how many symbols enter the top row per step and which symbol is next in the queue.

### Q: JMI 2025 Q16 — closed shapes with growing side counts and denser internal lines; which continues?

Two rules run in parallel: sides increase (triangle → square → pentagon → hexagon → …) and the internal line pattern gets denser. The next frame must satisfy **both** — the many-sided figure with the densest interior, answer figure **(e)**. ✓

> **Trick:** When two rules coexist, use the easier one to eliminate first (side count is faster to check than line density), then verify the survivor against the second rule. Never confirm an option against only one rule — the paper plants options that satisfy exactly one.

## 5. Figure Matrices: Infer the Rule from a Complete Row

In a 3×3 matrix, each **row** (sometimes each column) obeys the same transformation. Read row 1 to hypothesize the rule, **verify on row 2**, then apply to row 3. Common rules: fixed rotation, element addition (union), element deletion, and **intersection** (keep only common elements).

### Q: CUET 2024 Q7 — complete the figure matrix of line-and-arrow elements.

In each row the elements follow a fixed orientation/rotation sequence. Determine the rotation from the two complete cells of the row containing the blank, apply it to the middle cell: the bottom-right figure must continue the orientation pattern — option **(C)**. ✓ Method: measure the rotation between two known cells of the same row (e.g., 90° CW), then rotate the last known cell by the same amount.

### Q: JMI 2023 Q97 — in each row, the third figure keeps only elements common to the first two.

This is the **intersection rule**: third = first ∩ second. Row 3's first two figures share only the small hook curve, so the answer is the bare curve — answer figure **(1)**. ✓

> **Trap:** Don't confuse intersection with **XOR** (keep elements in exactly one figure) or union (keep everything). Test your hypothesis on a *complete* row before touching the incomplete one: if row 1's third figure equals the shared elements, it's intersection; if it equals the non-shared ones, it's XOR.

**Example 4 — union rule practice:** Row 1 shows {circle}, {triangle}, {circle, triangle} → union. Row 2 confirms: {square, dot}, {dot, line}, {square, dot, line} → union. So a third row {star}, {star, arc}, {?} must end with {star, arc}. Had the rule been intersection, the answer would instead be {star} — which is why verifying on a complete row is non-negotiable.

## 6. Pattern Completion: Line Ends Must Meet

A large design has a blank tile; the surrounding tiles' lines run **unbroken** through the missing one. The winning option is the tile whose line ends match every boundary crossing — and whose internal lines respect the design's symmetry.

### Q: CUET 2026 Q6 — square design with a blank top-right tile.

The diagonals of the neighbouring tiles must continue into the missing tile. Only option **B** keeps the horizontal line near the top and the vertical line near the right, with its diagonal joining the **left end of the horizontal line to the foot of the vertical line** — so every line end meets the neighbouring tiles. ✓ Option A's diagonal runs to the wrong corner (ends don't meet); C and D break the horizontal/vertical layout entirely.

### Q: CUET 2026 Q7 — blank bottom-right tile in a quadrant design.

Match the line ends of the three printed quadrants: the missing tile needs a bottom-left→top-right diagonal in its top-left quadrant and top-left→bottom-right diagonals in its top-right and bottom-left quadrants — exactly option **B**, which mirrors the diagonally opposite tile. ✓

> **Trick:** Check **boundary points first**: list where lines hit each edge of the blank region, then keep only options with line ends at those same points. This usually kills 2–3 options in ten seconds, before you ever analyze the interior. Symmetry (the missing tile often mirrors the diagonally opposite tile) is the tie-breaker.

## 7. Cube Folding & Dice: Opposite-Face Rules

When a net folds into a cube, certain face pairs end up **opposite** — and opposite faces can never be seen together in any view of the cube.

**Net rules:**
- In a straight strip of faces, **alternate faces are opposite** (positions 1 & 3, 2 & 4 in a 4-strip).
- The two faces attached on either side of a strip (the "flaps") are opposite each other when they attach at the same strip position from different sides.
- Any two faces sharing an edge in the net are **adjacent** on the cube — never opposite.

**View rules:** a candidate cube shows three faces meeting at a corner; they must be **pairwise adjacent** (no opposite pair), with the correct relative orientation, and the available face inventory must support the view.

```mermaid
flowchart LR
  A["Net with 6 faces"] --> B["Mark opposite pairs: alternates in strip"]
  B --> C["Each option shows 3 faces"]
  C --> D{Any opposite pair visible?}
  D -->|yes| E[Impossible cube]
  D -->|no| F{Face inventory supports view?}
  F -->|no| E
  F -->|yes| G[Check orientation, then accept]
```

### Q: JMI 2023 Q98 — a net with two white faces, one black and one grey (among its faces) folds into a cube; which of cubes (a), (b), (c), (d) can result?

Views combining white–white, white–grey and black–grey faces are all constructible from the net's adjacency. But view **(d)** would require more black faces than the net contains — there is only **one** black face, so an all-black-looking view is impossible. Answer: **a, b, c**. ✓

> **Trick:** Before any spatial visualization, do the **inventory check**: count each colour/symbol on the net. A view showing two blacks when the net has one black dies instantly — no folding required. This is exactly how the JMI question is designed to be cracked.

**Standard dice bonus:** on a *standard* dice, opposite faces sum to 7 (1–6, 2–5, 3–4). On a *general* dice, only the net/adjacency evidence decides opposites. If two views of the same dice share two faces, the remaining two faces are opposite each other — a frequently reused shortcut.

## 8. Direction-Sense Crossover

CUET files direction problems inside its figure/decision-making set. The method: sketch north-up, apply each turn (right turn = clockwise, left turn = anticlockwise, relative to the current facing), then use Pythagoras for the straight-line distance home.

### Q: CUET 2024 Q11 — Amit cycles 15 km south, right 7 km, right 10 km, left 5 km. How far is he from home?

- Facing south, a right turn → **west**: 7 km west.
- Facing west, a right turn → **north**: 10 km north.
- Facing north, a left turn → **west**: 5 km more west.
- Net displacement: south 15 − 10 = **5 km south**; west 7 + 5 = **12 km west**.
- Distance = √(5² + 12²) = √169 = **13 km**. ✓

> **Remember:** Memorize the Pythagorean triples (3,4,5), (5,12,13), (8,15,17), (7,24,25) — exam distances are almost always built from them. If your net legs are 5 and 12, the answer is 13 before you compute anything. Full turn-by-turn technique lives in the **Direction Sense** notes.

## Shortcut Tricks & Exam Hacks

1. **Decompose, never stare.** In series/matrix questions, list each element's state per frame in a mini table; the rule pops out row by row.
2. **Corner cycle:** clockwise TL→TR→BR→BL; anticlockwise TL→BL→BR→TR. Elements often move on alternate steps — check *when* each element moves, not just where.
3. **Mirror-safe letters:** A H I M O T U V W X Y. **Water-safe:** B C D E H I K O X. Both: H I O X.
4. **Clock mirror = 11:60 − time.** 8:20 → 3:40. Self-mirrored times lie on the 12–6 line.
5. **Rotation preserves handedness; reflection flips it.** Test one asymmetric element instead of rotating the whole figure.
6. **Matrix discipline:** hypothesize on row 1, verify on row 2, apply on row 3. Distinguish union / intersection / XOR by testing a complete row.
7. **Completion = boundary matching.** Line ends at the blank's edges must pair up with the neighbours; interior symmetry breaks ties.
8. **Cube nets:** alternate faces in a strip are opposite; opposite faces never appear together; run the colour-inventory check before visualizing.
9. **Two-rule series:** eliminate with the cheap rule (count/sides), confirm with the expensive one (density/orientation). Options satisfying only one rule are plants.
10. **Direction problems:** north-up sketch, right = CW, left = ACW; finish with a Pythagorean triple.

## FAQ — PYQ Patterns

### Q: How do I complete a 3×3 figure matrix where elements rotate row-wise?
Measure the rotation between two complete cells of a row, verify the same rotation in another complete row, then rotate the last known cell of the incomplete row. CUET 2024 Q7 (answer C).

### Q: A matrix's third figure keeps only the common elements of the first two — what rule is this?
Intersection. Verify on a complete row (third = shared elements only), then keep just what row 3's first two figures share — here the lone hook curve. JMI 2023 Q97 (answer figure 1).

### Q: Digits at square corners move between frames — how do I predict the next square?
Tabulate each digit's corner per frame; here each digit steps one corner anticlockwise on alternating turns, so next is 1 at top-right, 0 at bottom-left. CUET 2025 Q15.

### Q: Symbols drift upward row by row — how do I continue the series?
Count the per-step drift and the queue order; the next frame puts □ △ − + on top, ○ middle, ● bottom. JMI 2025 Q15 (answer c).

### Q: Shapes gain sides while interiors get denser — which option continues?
Both rules must hold: most sides AND densest interior. Eliminate by side count first. JMI 2025 Q16 (answer e).

### Q: Which tile completes a design with a missing corner region?
Match line ends across the blank's boundary; the diagonal must join the left end of the horizontal line to the foot of the vertical line (CUET 2026 Q6, option B), or mirror the diagonally opposite quadrant tile (CUET 2026 Q7, option B).

### Q: Which letters look identical in a mirror?
Vertically symmetric letters: A H I M O T U V W X Y. Among J, K, A, H only A and H qualify — "C and D only". CUET 2026 Q16.

### Q: A net folds into a cube — how do I reject impossible cubes fast?
Mark opposite pairs (alternate faces in a strip), reject any view showing an opposite pair, then run the colour inventory: one black face cannot produce an all-black view. JMI 2023 Q98 (a, b, c possible; d impossible).

### Q: A cycling/direction problem appears in the figure set — how do I solve it?
North-up sketch; right turn = clockwise, left = anticlockwise; net legs 5 and 12 → 13 km via the (5,12,13) triple. CUET 2024 Q11.

## Quick Revision Sheet

- Families: series, matrix, completion, mirror/water, cube folding (+ direction crossover).
- Rotation keeps handedness; reflection flips it. Track one asymmetric element.
- Corner cycle ACW: TR→TL→BL→BR; CW is the reverse; elements may move on alternate steps.
- Mirror-safe letters: A H I M O T U V W X Y; water-safe: B C D E H I K O X; both: H I O X.
- Mirror swaps left–right (lateral inversion); water swaps top–bottom; clock mirror = 11:60 − t.
- Matrix: hypothesize row 1 → verify row 2 → apply row 3; rules = rotation, union, intersection, XOR.
- Completion: line ends must meet across the boundary; missing tile often mirrors the opposite tile.
- Cube nets: strip alternates are opposite; opposites never co-visible; inventory-check colours first; standard dice opposites sum to 7.
- Directions: right = CW, left = ACW; triples (3,4,5), (5,12,13), (8,15,17), (7,24,25).