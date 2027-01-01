Simultaneous linear equations are a guaranteed-scoring topic: JMI's J-CAT lists them explicitly in its Class X mathematics syllabus, CUET tests both two-variable consistency and full three-variable systems (2 direct PYQs in our record, including a determinant-based parameter question), and NIMCET folds the same machinery into its matrices/determinants unit. The questions are never conceptually deep — they punish sloppy case analysis. The three machines you need: the **ratio test** for two-variable consistency, the **determinant + case check** for three-variable systems, and the **interval method** for modulus equations and inequalities. This note works every recorded pattern completely and adds the standard word-problem and reducible-equation forms the Class X syllabus can throw at you.

## 1. Linear Equations — Basics and One Variable

A linear equation has every variable to the first power: ax + b = 0 (one variable), ax + by = c (two variables), ax + by + cz = d (three). The graph of a two-variable linear equation is a straight line; solving a system means finding where the lines meet.

**One variable:** isolate x — move terms, combine, divide. Example: 3(x − 2) + 2x = 14 → 5x − 6 = 14 → x = 4. If fractions appear, multiply through by the LCM of denominators first: x/2 + x/3 = 5 → 3x + 2x = 30 → x = 6.

**Golden rules:** whatever you do to one side, do to the other; multiplying/dividing an INEQUALITY by a negative number flips its sign (equations don't care).

## 2. Two Variables — Solving Methods

For a₁x + b₁y = c₁ and a₂x + b₂y = c₂, three standard methods:

- **Substitution:** solve one equation for one variable, plug into the other. Best when a coefficient is 1.
- **Elimination:** scale equations so one variable cancels on adding/subtracting. Best for symmetric coefficients.
- **Cross-multiplication (Cramer in disguise):** x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁).

**Worked example:** 2x + 3y = 12 and x − y = 1.
- Substitution: x = y + 1 → 2(y+1) + 3y = 12 → 5y = 10 → y = 2, x = 3.
- Elimination check: double the second (2x − 2y = 2), subtract from the first: 5y = 10 ✓.

**Symmetric-coefficient shortcut:** for equations like 47x + 31y = 109 and 31x + 47y = 125, ADD them: 78(x + y) = 234 → x + y = 3; SUBTRACT: 16(x − y) = −16 → x − y = −1 → x = 1, y = 2. Adding and subtracting beats elimination whenever the coefficients are swapped.

> **Trick:** Swapped coefficients (ax + by = p, bx + ay = q) → add and subtract to get x + y and x − y in one line each. This pattern appears across all three exams' arithmetic sections.

## 3. Consistency of Two-Variable Systems — the Ratio Test

Compare the three ratios **a₁/a₂, b₁/b₂, c₁/c₂**:

| Ratios | Lines | Solutions | Name |
|---|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | intersecting | exactly one | consistent, independent |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | parallel | none | inconsistent |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | coincident | infinitely many | consistent, dependent |

**Worked example:** for what k does kx + 2y = 5 and 3x + y = 4 have a unique solution? Need k/3 ≠ 2/1 → **k ≠ 6**. At k = 6: ratios 2 = 2 ≠ 5/4 → parallel, NO solution (so this pair can never have infinitely many).

**Worked example:** for what k do 2x + 3y = 7 and (k−1)x + (k+2)y = 3k have infinitely many solutions? Need 2/(k−1) = 3/(k+2) = 7/(3k). First equality: 2(k+2) = 3(k−1) → k = 7. Check third: 2/6 = 3/9 = 7/21 = 1/3 ✓ → **k = 7**.

> **Trap:** "No solution" and "infinitely many" BOTH start from a₁/a₂ = b₁/b₂. The c-ratio decides which. Always verify the third ratio — exam options include the k that gives parallel lines when you wanted coincident ones.

```mermaid
flowchart TD
  A["a₁x + b₁y = c₁<br/>a₂x + b₂y = c₂"] --> B{"a₁/a₂ vs b₁/b₂?"}
  B -->|"different"| C["Unique solution — consistent"]
  B -->|"equal"| D{"c₁/c₂ same too?"}
  D -->|yes| E["Coincident lines:<br/>infinitely many solutions"]
  D -->|no| F["Parallel lines:<br/>no solution — inconsistent"]
```

## 4. Three Variables — Determinants & Parameter Cases

For a 3×3 system, compute the coefficient determinant Δ:
- **Δ ≠ 0:** unique solution (Cramer: x = Δₓ/Δ, y = Δ_y/Δ, z = Δ_z/Δ, where Δₓ replaces the x-column with the constants).
- **Δ = 0:** either NO solution or INFINITELY many — you must check the equations themselves (is one a multiple/combination of the others, and do the constants agree?).

**Worked example — the full CUET machine (CUET 2024 Q19):** system 2x + 2y + z = 1; 4x + ky + 2z = 2; kx + 4y + z = 1. Which statements hold?
- Δ = 2(k − 8) − 2(4 − 2k) + 1(16 − k²) = 2k − 16 − 8 + 4k + 16 − k² = −k² + 6k − 8 = **−(k − 2)(k − 4)**.
- **k ≠ 2 and k ≠ 4:** Δ ≠ 0 → unique solution. Statement (A) true; "inconsistent for every k" (B) false.
- **k = 4:** equation 2 becomes 4x + 4y + 2z = 2 — exactly twice equation 1. Only two independent equations remain (eq1 and eq3: 4x + 4y + z = 1); subtracting gives 2x + 2y = 0, then z = 1: a whole line of solutions → **infinitely many**. (C) true.
- **k = 2:** equations are 2x + 2y + z = 1; 4x + 2y + 2z = 2 (i.e. 2x + y + z = 1); 2x + 4y + z = 1. First minus second: y = 0; then 2x + z = 1, and the third equation repeats it → **infinitely many**. (D) true.
- Answer: **(A), (C) and (D) only**.

> **Remember:** Δ = 0 does NOT mean "no solution". At BOTH special values here the system is dependent (infinite solutions). The exam's decoy statement "inconsistent for every real k" dies the moment you exhibit one solution. When Δ = 0, look for one equation being a combination of the others — with matching constants → infinite; contradicting constants → none.

**Quick dependency detectors at Δ = 0:** (i) one row is a scalar multiple of another (check the constant too!); (ii) row₁ + row₂ = row₃ pattern; (iii) two rows identical on the left but different constants → instantly inconsistent.

```mermaid
flowchart TD
  A["3×3 system, parameter k"] --> B["Compute Δ (expand along row 1)"]
  B --> C{"Δ = 0?"}
  C -->|"no"| D["Unique solution for these k<br/>(Cramer if values needed)"]
  C -->|"yes: k = k₁, k₂, …"| E["Substitute each special k"]
  E --> F{"Equation a combination<br/>of others, constants agree?"}
  F -->|yes| G["Infinitely many solutions"]
  F -->|"left sides match,<br/>constants clash"| H["No solution — inconsistent"]
```

**Cramer mini-example:** x + y + z = 6; x − y + z = 2; 2x + y − z = 1. Δ = 1(1−1) − 1(−1−2) + 1(1+2) = 0 + 3 + 3 = 6 ≠ 0. Δₓ (constants in the first column) = 6(1−1) − 1(−2−1) + 1(2+1) = 6 → x = 1; similarly y = 2, z = 3. For 3×3 value-finding, plain elimination is often faster than four determinants — use Cramer when only ONE variable is asked.

## 5. Word Problems — the Class X Staples

JMI's Class X list includes linear equations, so expect standard word setups. The universal method: name the unknowns, translate each sentence into one equation, solve, sanity-check against the story.

**Ages:** "Father is 3 times as old as his son; in 12 years he'll be twice as old." f = 3s; f + 12 = 2(s + 12) → 3s + 12 = 2s + 24 → s = 12, f = 36. Key fact: age DIFFERENCES never change; ratios do.

**Digits:** a two-digit number is 10t + u. "Sum of digits 9; reversing adds 27": t + u = 9; (10u + t) − (10t + u) = 27 → 9(u − t) = 27 → u − t = 3 → t = 3, u = 6 → **36**. Reversal difference is always 9(u − t) — a one-line shortcut.

**Fractions:** "denominator exceeds numerator by 3; adding 2 to both gives 3/4": (n+2)/(n+5) = 3/4 → 4n + 8 = 3n + 15 → n = 7 → fraction **7/10**.

**Boats/streams:** downstream speed = b + s, upstream = b − s → b = (down + up)/2, s = (down − up)/2. "30 km downstream in 2 h, back in 3 h": down 15, up 10 → b = 12.5, s = 2.5.

**Work and mixtures:** translate rates additively (1/a + 1/b = combined rate); mixtures via total-value equations. Both reduce to the same two-variable machinery.

> **Trick:** In ratio-of-ages problems, set ages as kx and ky — the difference (k−m)x stays constant across years, which usually gives a one-variable equation.

## 6. Equations Reducible to Linear Form

Pairs like 2/x + 3/y = 13 and 5/x − 4/y = −2 are NOT linear in x, y — but they ARE linear in **u = 1/x, v = 1/y**. Substitute, solve, invert back.

**Worked example:** 2u + 3v = 13; 5u − 4v = −2. Eliminate v: ×4 and ×3 → 8u + 12v = 52; 15u − 12v = −6 → 23u = 46 → u = 2, v = 3 → **x = 1/2, y = 1/3**.

Same idea for equations in (x + y) and (x − y), or x/(x+1)-type blocks: substitute the block, solve the linear system, back-substitute. Always check the back-substitution is legal (denominators ≠ 0).

## 7. Modulus Equations & Inequalities — the Interval Method

|x − a| is the DISTANCE from x to a on the number line. Two tools:

**Tool 1 — case split at the critical points.** For |x − 1| + |x − 2| ≥ 4, the moduli switch sign at x = 1 and x = 2. Handle three intervals:

**Worked example (CUET 2024 Q24):**
- **x ≤ 1:** both expressions negative inside → (1 − x) + (2 − x) = 3 − 2x ≥ 4 → x ≤ −1/2. Intersect with x ≤ 1: **x ≤ −1/2**.
- **1 ≤ x ≤ 2:** (x − 1) + (2 − x) = 1 — constant! 1 ≥ 4 is false → no solutions here.
- **x ≥ 2:** (x − 1) + (x − 2) = 2x − 3 ≥ 4 → x ≥ 7/2. Intersect: **x ≥ 7/2**.
- Union: **x ∈ (−∞, −1/2] ∪ [7/2, ∞)** — closed brackets because ≥ includes equality (at x = −1/2 the sum is exactly 4).

**Tool 2 — the distance-sum picture.** |x − a| + |x − b| (a < b) has minimum value **b − a**, attained on the whole interval [a, b]; outside it grows with slope 2. So |x−1| + |x−2| ≥ 4: the sum equals 1 on [1,2]; to reach 4 you must go (4−1)/2 = 1.5 beyond either end → x ≤ 1 − 1.5 = −1/2 or x ≥ 2 + 1.5 = 7/2. Same answer, zero algebra.

> **Trick:** For |x − a| + |x − b| ≥ c with c > b − a, the answer is always x ≤ a − (c − (b−a))/2 or x ≥ b + (c − (b−a))/2. For ≤ c (with c ≥ b − a) it's the closed interval between those same points. If c < b − a: ≥ is all reals, ≤ is empty.

**Basic modulus equations:** |2x − 3| = 5 → 2x − 3 = ±5 → x = 4 or −1. |x − a| = |x − b| → x = (a + b)/2 (equidistant point). |A| = |B| ⟺ A = ±B. And the triangle-inequality equality |A + B| = |A| + |B| holds exactly when AB ≥ 0 — the gateway to harder modulus problems (covered in the quadratic notes).

```mermaid
flowchart TD
  A["|x−1| + |x−2| ≥ 4"] --> B["Critical points x = 1, 2"]
  B --> C["x ≤ 1: 3 − 2x ≥ 4 → x ≤ −1/2"]
  B --> D["1 ≤ x ≤ 2: sum = 1 < 4 → none"]
  B --> E["x ≥ 2: 2x − 3 ≥ 4 → x ≥ 7/2"]
  C --> F["Union: (−∞, −1/2] ∪ [7/2, ∞)"]
  E --> F
  G["Shortcut: min sum = b − a = 1<br/>go (4−1)/2 = 1.5 past each end"] --> F
```

## Shortcut Tricks & Exam Hacks

1. **Ratio test:** a₁/a₂ ≠ b₁/b₂ unique; all three equal infinite; first two equal but third differs none. Check the c-ratio LAST but ALWAYS.
2. **Swapped coefficients:** add and subtract the equations → x + y and x − y instantly.
3. **Δ for 3×3 with parameter k:** factor it (here −(k−2)(k−4)); each root needs a manual substitute-and-classify step. Δ = 0 ≠ "no solution".
4. **Row-multiple detector:** if one equation is λ×another INCLUDING the constant → dependent (infinite); excluding the constant → inconsistent.
5. **Cramer for one variable only:** x = Δₓ/Δ beats full elimination when the question asks just x.
6. **Digit reversal:** difference = 9(u − t); sum-of-digits conditions pair with it linearly.
7. **Ages:** difference constant; set ratio ages as kx, ky.
8. **Boats:** b = (down+up)/2, s = (down−up)/2.
9. **1/x, 1/y systems:** substitute u, v — linear again; invert at the end.
10. **|x−a| + |x−b|:** min = b−a on [a,b]; for ≥ c, go (c−(b−a))/2 beyond each endpoint. Closed brackets for ≥/≤, open for strict.
11. **|A| = |B| ⟺ A = ±B;** |x−a| = |x−b| ⟺ x = (a+b)/2.
12. **Inequality sign flips** when multiplying by a negative — the only rule equations don't share.

## FAQ — PYQ Patterns

### Q: How do I classify a 3-variable system with a parameter k?
Compute Δ = −(k−2)(k−4): unique for k ≠ 2, 4; at k = 4 equation 2 is twice equation 1, and at k = 2 the system collapses to y = 0, 2x + z = 1 — both give infinitely many solutions, so (A), (C), (D) are true and "inconsistent for every k" is false. CUET 2024 Q19. The lesson: Δ = 0 demands a case-by-case dependency check, not an automatic "no solution".

### Q: How do I solve |x − 1| + |x − 2| ≥ 4?
Split at 1 and 2: left branch 3 − 2x ≥ 4 → x ≤ −1/2; middle is the constant 1 (fails); right branch 2x − 3 ≥ 4 → x ≥ 7/2. Answer (−∞, −1/2] ∪ [7/2, ∞), closed because of ≥. CUET 2024 Q24. Faster: the sum's minimum is 1 on [1,2]; climb (4−1)/2 = 1.5 past each endpoint.

### Q: How do I decide unique / no / infinite solutions for two linear equations (standard Class X pattern)?
Compare a₁/a₂, b₁/b₂, c₁/c₂. Unique if the first two differ; infinite if all three match; none if only the first two match. This is the JMI Class X and CUET consistency staple — the same logic scales to the 3×3 determinant test above.

### Q: How do I handle word problems and reducible systems (standard Class X pattern)?
Translate sentences to equations: ages (difference constant), digits (number = 10t + u, reversal difference = 9(u−t)), boats (b = (down+up)/2). For 1/x-type systems substitute u = 1/x, v = 1/y and solve the linear pair. These are the standard JMI Class X forms; no specific PYQ citation exists in our record for them.

## Quick Revision Sheet

- Two-variable consistency: a₁/a₂ ≠ b₁/b₂ unique; = b₁/b₂ ≠ c₁/c₂ none; all equal infinite.
- Cross-multiplication: x/(b₁c₂−b₂c₁) = y/(c₁a₂−c₂a₁) = 1/(a₁b₂−a₂b₁).
- Swapped coefficients: add → x+y; subtract → x−y.
- 3×3: Δ ≠ 0 unique (Cramer x = Δₓ/Δ); Δ = 0 → substitute each special k and check dependency vs contradiction.
- Row multiple with constant → infinite; without → inconsistent.
- Two-digit number 10t + u; reversal difference 9(u − t).
- Ages: difference constant; ratio ages kx, ky. Boats: b = (down+up)/2, s = (down−up)/2.
- Reducible: u = 1/x, v = 1/y → linear → invert back.
- |x − a| = distance; |A| = c → A = ±c; |A| = |B| → A = ±B; |x−a| = |x−b| → x = (a+b)/2.
- |x−a| + |x−b| min = b−a on [a,b]; ≥ c: outside a − (c−(b−a))/2 and b + (c−(b−a))/2.
- Interval method: split at every modulus zero, solve per interval, intersect, union.
- ≥/≤ give closed brackets; multiplying inequalities by negatives flips the sign.