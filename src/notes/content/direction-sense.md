Direction sense is the cheapest mark in the reasoning section: the digest holds **4 NIMCET questions and 3 JMI questions**, and every single one is solved by the same two-step routine — trace the walk on a North-up sketch, then either read the final facing direction or apply Pythagoras to the net displacement. No formulas to memorize beyond √(a² + b²), no case analysis. NIMCET has asked it in 2023, 2025 and 2026; JMI asked it in 2022, 2023 and 2024. This note covers facing-direction questions, distance questions, direction-from-start questions, the rectangle-perimeter algebra variant, and the shadow rules that appear in mocks — with every PYQ traced move by move.

## 1. The Compass, Turns and the Golden Rules

Fix the map convention once and never deviate: **North up, South down, East right, West left** on your rough sheet. The four intercardinal directions sit at 45° between them: NE (up-right), SE (down-right), SW (down-left), NW (up-left).

A turn is relative to the direction you are **currently facing**:

- **Right turn = clockwise** rotation (N → E → S → W → N).
- **Left turn = anticlockwise** rotation (N → W → S → E → N).
- A 90° turn moves one step around the cycle; a 45° turn lands on an intercardinal direction; a 180° turn (about-turn) reverses you.

```mermaid
stateDiagram-v2
  [*] --> North
  North --> East: right 90
  East --> South: right 90
  South --> West: right 90
  West --> North: right 90
  North --> West: left 90
  West --> South: left 90
  South --> East: left 90
  East --> North: left 90
```

Two consequences worth internalizing:

- **Left then left = 180°** (you retrace parallel to your original line, opposite direction). Left then right (or right then left) = back to the original facing.
- The facing direction after a walk depends **only on the sequence of turns**, never on the distances. If a question asks only "which direction is he facing?", you can ignore every metre figure in it.

> **Trick:** For facing-only questions, count turns: net rotation = (number of rights − number of lefts) × 90°, reduced mod 360°. Four rights, three lefts ⇒ net one right ⇒ facing 90° clockwise of start. This solves NIMCET 2026 Q75 in ten seconds without drawing anything.

**Reference table — after a turn, which way do you go?**

| Facing | Right turn → | Left turn → |
|---|---|---|
| North | East | West |
| East | South | North |
| South | West | East |
| West | North | South |

> **Trap:** A right turn while facing **South** points you **West**, not East. Students anchored to "right = east on the page" get every south-facing turn wrong. Right means *your* right, which rotates with you.

## 2. Tracing a Path — Final Facing Direction

Method: write the facing direction after each leg as a short chain, e.g. `N → W → S → SW`. Distances go on the sketch only if the question also asks for position.

**Worked example (NIMCET 2023 Q62):** Deepa walks 75 m North, turns left and walks 25 m, turns left again and walks 80 m, finally turns right at 45°. Which direction is she moving at the end?

- Start facing **N** (75 m).
- Left from N ⇒ **W** (25 m).
- Left from W ⇒ **S** (80 m).
- Right 45° from S: a full right would be W; half of that (45°) is halfway between S and W ⇒ **South-West**. Answer: **South-West**.

**Worked example (NIMCET 2026 Q75):** Vikram walks 18 m West; left 14 m; right 11 m; right 7 m; left 16 m; right 9 m. Which direction is he facing at the end?

Chain the facings only: start **W** → left ⇒ **S** → right ⇒ **W** → right ⇒ **N** → left ⇒ **W** → right ⇒ **N**. Final facing: **North**.

Turn-count check: rights = 3, lefts = 2 ⇒ net one right = 90° clockwise from West = North. ✓ Both methods agree — use the count as a verification, not a replacement, until you trust it.

> **Remember:** "In which direction is he **facing**?" (orientation of the nose) and "in which direction is he **from the starting point**?" (position relative to start) are different questions. The first needs only turns; the second needs only net displacement. Mixing them up is the classic error.

## 3. Distance from the Start — Net Displacement + Pythagoras

For "how far is he from the starting point?", cancel opposite legs:

1. Add all East metres, subtract all West metres ⇒ net **x** (east positive).
2. Add all North metres, subtract all South metres ⇒ net **y** (north positive).
3. Straight-line distance = **√(x² + y²)**. The path length is irrelevant — only the endpoint matters.

**Worked example (JMI 2023 Q95):** A child goes 90 m East, turns right and goes 20 m, turns right and goes 30 m (uncle's house), then goes 100 m North and meets his father. How far from the start?

- East 90, right from E ⇒ South 20, right from S ⇒ West 30, then North 100.
- Net east: 90 − 30 = **60 m**. Net north: 100 − 20 = **80 m**.
- Distance = √(60² + 80²) = √(3600 + 6400) = √10000 = **100 m**. Answer: **100 m**.

```mermaid
flowchart LR
  S["Start (0, 0)"] -->|"East 90"| A["(90, 0)"]
  A -->|"right: South 20"| B["(90, −20)"]
  B -->|"right: West 30"| C["(60, −20) uncle"]
  C -->|"North 100"| D["(60, 80) father"]
  D -->|"√(60² + 80²) = 100"| S
```

> **Trick:** Memorize the Pythagorean triples the exams love: (3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (7, 24, 25), (9, 40, 41) and scaled versions like (60, 80, 100). If your net legs match a triple, skip the square-root arithmetic entirely.

**Worked example (NIMCET 2025 Q89) — and an honest key discrepancy:** A person walks 8 km North, turns right and walks 4 km, turns right again and walks 6 km, finally turns left and walks 3 km. How far is he from the start?

- N 8; right from N ⇒ E 4; right from E ⇒ S 6; left from S ⇒ E 3.
- Net east: 4 + 3 = **7 km**. Net north: 8 − 6 = **2 km**.
- Correct distance = √(7² + 2²) = **√53 ≈ 7.28 km**.

The keyed answer is **7.62 km**, which equals √58 = √(7² + 3²) — i.e. the key used a north offset of 3 instead of 2. As printed, the question's own numbers give √53, which is not among the options; the keyed 7.62 fits a slightly different path (a transcription slip in the paper or the key). **The method is what you must own:** net the legs, apply Pythagoras. In the exam, if your computed value is missing, pick the option closest to your value (7.62 is nearest to 7.28 here) and move on — do not burn three minutes doubting a correct trace.

> **Trap:** Never add path lengths for "how far from start". 8 + 4 + 6 + 3 = 21 km is the distance *walked*, not the displacement. Displacement questions always want the straight line.

## 4. Direction from the Starting Point — Read the Signs

Same netting procedure, but instead of Pythagoras you read the **signs of (x, y)**:

| Net x (east) | Net y (north) | Direction from start |
|---|---|---|
| + | + | North-East |
| − | + | North-West |
| − | − | South-West |
| + | − | South-East |
| + | 0 | East |
| 0 | + | North |
| − | 0 | West |
| 0 | − | South |

**Worked example (JMI 2022 Q92):** I face South; turn right and walk 20 m; right again, 10 m; left, 10 m; right, 20 m; right again, 60 m. In which direction am I from the start?

- Facing S, right ⇒ **W 20**; right ⇒ **N 10**; left ⇒ **W 10**; right ⇒ **N 20**; right ⇒ **E 60**.
- Net east: −20 − 10 + 60 = **+30**. Net north: 10 + 20 = **+30**.
- (+, +) ⇒ **North-East**. Answer: **North-east**. (Bonus: equal legs mean exactly 45°, and the distance would be 30√2 if asked.)

**Worked example (JMI 2024 Q98):** A man walks 5 km South, turns right and walks 3 km, turns left and walks 5 km. In which direction is he from the start?

- S 5; right from S ⇒ **W 3**; left from W ⇒ **S 5**.
- Net: 3 km west, 10 km south ⇒ (−, −) ⇒ **South-West**. Answer: **South-West**.

Notice you never needed √(3² + 10²): the question asked direction, not distance. Match the final step to the question type.

```mermaid
flowchart TD
  A["Trace path, net the legs"] --> B{"What is asked?"}
  B -->|"final facing"| C["Use turn chain only"]
  B -->|"distance from start"| D["√(x² + y²)"]
  B -->|"direction from start"| E["Read signs of (x, y)"]
```

## 5. The Geometry-Algebra Variant — Rectangle Perimeters

NIMCET occasionally dresses direction sense as coordinate algebra. The tool is still the sketch — plus one equation.

**Worked example (NIMCET 2023 Q80):** A and B stand at diagonally opposite corners of a rectangular plot of perimeter 100 m. A walks x m East along the length, then y m South. B walks x m North along the breadth, then y m West. They end at diagonally opposite corners of a smaller rectangle of perimeter 40 m. How much distance did A walk?

- Perimeter 100 ⇒ L + B = 50.
- Each walker moves x + y in total, shrinking **both** sides of the inner rectangle by (x + y): inner sides are L − (x + y) and B − (x + y).
- Inner perimeter 40 ⇒ inner sides sum to 20 ⇒ 50 − 2(x + y) = 20 ⇒ **x + y = 15**.
- A walked x + y = **15 m**. Answer: **15**.

The elegance: you never find x and y separately — the question asks for exactly the combination the equation delivers. Whenever a question asks "how much did A walk?" and A's legs are x then y, suspect that x + y is directly obtainable.

> **Trick:** For any rectangle, perimeter = 2(L + B). Halve the perimeter immediately and work with the **sum of sides**; it converts two-variable geometry into one-line arithmetic.

## 6. Shadows and Angles — the Standard Extra Rules

No shadow question appears in this digest, but mocks and some papers include them, and the rules take one minute to learn. The sun rises in the **East** and sets in the **West**, so shadows point opposite the sun:

- **Morning (sunrise):** sun in East ⇒ shadow falls towards **West**. If a person's shadow falls to their **right**, they face **North**; to their **left**, they face **South**.
- **Evening (sunset):** sun in West ⇒ shadow towards **East**. Shadow to the right ⇒ facing **South**; to the left ⇒ facing **North**.
- **At noon** the sun is overhead and shadows are shortest/negligible — a favourite trick option.
- Two people facing each other in the morning: one's shadow-side is the other's opposite side, since their left/right are mirrored.

For angle-based turns, remember the compass is a 360° clock: N = 0°, E = 90°, S = 180°, W = 270°; clockwise adds, anticlockwise subtracts. A "135° clockwise turn from North" lands at 135° = South-East. This numeric view makes odd angles (45°, 135°, 225°) as mechanical as right-angle turns — it is exactly how NIMCET 2023 Q62's 45° right from South gives 180° + 45° = 225° = SW.

## Shortcut Tricks & Exam Hacks

1. **Facing-only question? Ignore all distances.** Net turn = (rights − lefts) × 90° clockwise, mod 360°.
2. **Right = clockwise, left = anticlockwise** — tattoo this. Facing South, right is West.
3. **Net the legs, don't trace length:** east minus west, north minus south; then Pythagoras or sign-reading.
4. **Pythagorean triples to memorize:** (3,4,5), (5,12,13), (8,15,17), (7,24,25), (60,80,100). Most PYQ distances are a triple in disguise.
5. **Sign table for direction-from-start:** (+,+) NE, (−,+) NW, (−,−) SW, (+,−) SE. Equal magnitudes ⇒ exact 45° intercardinal.
6. **45° turn = intercardinal; 135° = three intercardinal steps.** Convert facings to degrees (N 0, E 90, S 180, W 270) when angles are unusual.
7. **Morning shadow West, evening shadow East.** Shadow on right in the morning ⇒ facing North.
8. **Rectangle perimeter ⇒ halve it first** and work with L + B; walker questions usually ask for x + y, which the perimeter equation gives directly.
9. **Key mismatch protocol:** if your correctly computed distance isn't in the options (NIMCET 2025 Q89), choose the nearest value and move on — the method marks are in your head, not in the key.
10. **Draw big, label every leg** with distance and direction. A cramped sketch causes sign errors; a clean one makes the answer visible without computation.

## FAQ — PYQ Patterns

### Q: A chain of left/right walks ending with a 45° turn — how do I get the final direction?
Chain the facings: N → left W → left S, then 45° right from S sits between S and W ⇒ South-West. Asked in NIMCET 2023.

### Q: Six legs with mixed turns, asking only the final facing — do I need the distances?
No. Count turns: 3 rights, 2 lefts ⇒ net 90° clockwise from West ⇒ North. Or chain W → S → W → N → W → N. Asked in NIMCET 2026.

### Q: How do I compute the straight-line distance from the start after several legs?
Net east–west and north–south separately, then √(x² + y²). East 90 − 30 = 60, North 100 − 20 = 80 ⇒ 100 m via the (60, 80, 100) triple. JMI 2023. NIMCET 2025 used the same method, but its keyed 7.62 (= √58) doesn't match the printed path's √53 ≈ 7.28 — trust your trace and pick the nearest option.

### Q: "In which direction am I from the starting point?" — what's the fast route?
Net the legs and read signs: (+30 east, +30 north) ⇒ North-East (JMI 2022); (3 west, 10 south) ⇒ South-West (JMI 2024). No square roots needed.

### Q: Two walkers on a rectangle's corners with two perimeters given — how do I find the distance walked?
Halve perimeters to side-sums: 50 and 20. Both sides shrink by (x + y), so 50 − 2(x + y) = 20 ⇒ x + y = 15 m, which is exactly what A walked. NIMCET 2023.

### Q: Morning shadow falls to a person's right — which way do they face?
Morning shadows point West; West on your right means you face North. (Evening flips it: shadow East on the right ⇒ facing South.) Standard mock pattern; no digest PYQ yet.

## Quick Revision Sheet

- Map: N up, S down, E right, W left; NE/SE/SW/NW at 45° between.
- Right turn = clockwise (N→E→S→W); left turn = anticlockwise (N→W→S→E).
- Facing questions depend only on turns: net (rights − lefts) × 90° clockwise.
- Position questions depend only on net displacement: x = E − W, y = N − S.
- Distance from start = √(x² + y²); direction from start = sign table of (x, y).
- Triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (60,80,100).
- Degrees: N 0°, E 90°, S 180°, W 270°; clockwise adds angles.
- Morning shadow → West; evening shadow → East; noon ≈ no shadow.
- Shadow on right in morning ⇒ facing North; on left ⇒ South.
- Rectangle: perimeter = 2(L + B); inner rectangle after both walkers shrinks each side by x + y.
- Distance walked ≠ displacement; never sum the legs for "how far from start".