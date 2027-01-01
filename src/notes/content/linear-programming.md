Linear programming (LPP) is the technique of maximizing or minimizing a linear **objective function** subject to linear inequality **constraints** — the mathematics of best diets, cheapest production plans, and maximum profits. A priority note first: **LPP is not listed in any current official syllabus** — not NIMCET's revised 2026 units, not CUET PG SCQP09, and not JMI J-CAT's NCERT Class X + XII scope. It has appeared only as **4 JMI PYQs (2023–2024)**, two of which are pure definitions. Treat this as a one-sitting, low-priority topic: learn the vocabulary and the corner-point method below, and you can collect those marks if a variant resurfaces, without investing revision time. This note covers all four asked patterns plus the standard graphical method they belong to.

## 1. The Vocabulary of an LPP

Every LPP has four ingredients:

| Term | Meaning |
|---|---|
| Decision variables | the unknowns you choose (x, y — quantities of items) |
| Objective function | the linear function Z = ax + by to **maximize or minimize** |
| Constraints | linear inequalities/equations the variables must satisfy |
| Non-negativity | x ≥ 0, y ≥ 0 (quantities cannot be negative) |

The **feasible region** is the set of points satisfying ALL constraints; any point in it is a **feasible solution**; the feasible point giving the best Z is the **optimal solution**.

**Example 1 (JMI 2024 Q23):** "Objective function of an LPP is…" — the **function to be optimized**. It is not a constraint and not merely a relation; it is the quantity (cost, profit) being maximized or minimized.

**Example 2 (JMI 2024 Q25):** the region x ≥ 0, y ≥ 0 is the **first quadrant** (both coordinates non-negative — including the axes). This is why every graphical LPP lives in the first quadrant.

> **Remember:** Two free-mark definitions have already been asked. Objective = function to optimize; non-negativity = first quadrant; feasible region = common region of all constraints. Bank these without computation.

## 2. Formulating an LPP from a Word Problem

Translation recipe: name the variables, write one inequality per requirement, write the objective last.

**Example 3 — diet problem (JMI 2023 Q34):** wheat provides 0.1 g protein and 0.25 g carbohydrates per gram; rice provides 0.05 g and 0.5 g. Daily minimums: 50 g protein, 200 g carbohydrates. Find the mix meeting the requirements at minimum cost.

Let x = grams of wheat, y = grams of rice:

- Protein: 0.1x + 0.05y ≥ 50 → **2x + y ≥ 1000**
- Carbs: 0.25x + 0.5y ≥ 200 → **x + 2y ≥ 800**
- x, y ≥ 0.

The printed question gives no per-gram costs, so the intended answer is the mix that meets BOTH requirements exactly — the intersection of the two constraint lines:

2x + y = 1000 and x + 2y = 800 → multiply the first by 2: 4x + 2y = 2000; subtract the second: 3x = 1200 → **x = 400, y = 200**.

Check: protein 0.1(400) + 0.05(200) = 40 + 10 = 50 ✓; carbs 0.25(400) + 0.5(200) = 100 + 100 = 200 ✓. Answer: **wheat 400 g, rice 200 g**.

```mermaid
flowchart TD
  A["Word problem"] --> B["Name variables x, y"]
  B --> C["One inequality per requirement"]
  C --> D["Add x ≥ 0, y ≥ 0"]
  D --> E["Objective: minimize cost / maximize profit"]
  E --> F["Solve graphically at corner points"]
```

> **Trick:** In "minimum requirement" MCQs without cost data, the answer is almost always the intersection point where every requirement holds with EQUALITY — test the options against both constraints and keep the one satisfying both exactly. Options 300/400, 200/400, 400/300 all fail at least one requirement; 400/200 passes both.

> **Trap:** Minimum requirements give **≥** constraints (at least this much); resource limits ("available at most") give **≤**. Mixing these flips the feasible region to the wrong side of every line.

## 3. The Graphical and Corner-Point Method

For two variables, the feasible region is a convex polygon (possibly unbounded). The fundamental theorem: **if an optimum exists, it occurs at a corner (vertex) of the feasible region.** So you never need calculus — just evaluate Z at each corner.

Procedure:

1. Draw each constraint line (replace the inequality by =; find two intercepts).
2. Shade the correct side (test the origin: if (0,0) satisfies the inequality, shade toward the origin).
3. Intersect all shaded half-planes with the first quadrant → feasible region.
4. Find its corner points (axis intercepts and line–line intersections).
5. Evaluate Z at every corner; pick the largest (maximize) or smallest (minimize).

```mermaid
flowchart TD
  A["Draw constraint lines"] --> B["Shade correct half-planes"]
  B --> C["Feasible region = common overlap"]
  C --> D["List corner points"]
  D --> E["Evaluate Z at each corner"]
  E --> F{"Region bounded?"}
  F -->|yes| G["Best corner is the optimum"]
  F -->|no| H["Verify with open half-plane test"]
  H --> G
```

**Example 4 — the full JMI solve (JMI 2023 Q35):** minimize Z = 7x + y subject to 5x + y ≥ 5, x + y ≥ 3, x ≥ 0, y ≥ 0.

- Line 5x + y = 5: intercepts (1, 0), (0, 5). Line x + y = 3: intercepts (3, 0), (0, 3). Both are ≥ constraints → shade AWAY from the origin.
- Corner points of the feasible region: **(0, 5)** (y-intercept of the steeper line), the intersection of the two lines, and **(3, 0)** (x-intercept of the shallower line).
- Intersection: 5x + y = 5 minus x + y = 3 → 4x = 2 → x = 1/2, y = 5/2 → **(1/2, 5/2)**.
- Evaluate Z = 7x + y:

| Corner | Z = 7x + y |
|---|---|
| (0, 5) | 0 + 5 = **5** ← minimum |
| (1/2, 5/2) | 3.5 + 2.5 = 6 |
| (3, 0) | 21 + 0 = 21 |

Minimum Z = 5 at **(0, 5)**.

Note the trap options: (0, 3) is NOT a corner of the feasible region — it violates 5x + y ≥ 5 (gives 3 < 5). Always feasibility-check a point before evaluating Z.

**The unbounded-region check:** with ≥ constraints the region is unbounded, so a minimum is not automatic. Verify: does the open half-plane 7x + y < 5 intersect the feasible region? At any feasible point, 5x + y ≥ 5 and x ≥ 0 give 7x + y = (5x + y) + 2x ≥ 5 — so no feasible point has Z < 5, confirming the minimum. (In MCQs, comparing corner values suffices; this check matters only if "no minimum exists" is an option.)

> **Trick:** You can often skip the graph entirely: solve each pair of constraint equations, keep only intersection points that satisfy ALL constraints (feasible corners), add the axis corners, and evaluate Z. That is exactly the table above — pure algebra, two minutes.

> **Remember:** Bounded region → both max and min exist at corners. Unbounded region → the best corner is only a CANDIDATE; confirm with the open half-plane test if the options include "no optimum".

## 4. Extra Practice — Maximization on a Bounded Region

**Example 5 (standard practice, not a PYQ):** maximize Z = 3x + 4y subject to x + y ≤ 4, x ≥ 0, y ≥ 0.

Corners: (0, 0) → Z = 0; (4, 0) → Z = 12; (0, 4) → Z = **16** ← maximum. With ≤ constraints and non-negativity, the region is a bounded triangle and the optimum is guaranteed at a corner.

**Example 6 (standard practice):** maximize Z = 2x + 3y with x + 2y ≤ 8, 3x + 2y ≤ 12, x, y ≥ 0. Corners: (0,0) → 0; (4,0) → 8; (0,4) → 12; intersection of the lines: subtract → 2x = 4 → x = 2, y = 3 → Z = 4 + 9 = **13** ← maximum at (2, 3). The optimum frequently sits at the intersection of the two "tight" constraints — evaluate it first when guessing under time pressure.

> **Trick:** The optimal corner usually lies where the objective's slope lies BETWEEN the slopes of the two binding constraints. If Z = ax + by, its level lines have slope −a/b; the winning vertex is where this slope "fits between" the constraint slopes — a 10-second sanity check on your table.

## Shortcut Tricks & Exam Hacks

1. **Priority: LOW.** Not in any current official syllabus; only 4 JMI PYQs (2023–24). One sitting is enough — spend saved time on probability/calculus.
2. **Definition marks:** objective function = function to be optimized (JMI 2024 Q23); x, y ≥ 0 = first quadrant (JMI 2024 Q25).
3. **Corner-point theorem:** optimum of a linear Z over a polygon is at a vertex — evaluate, don't differentiate.
4. **Skip the graph:** pairwise-solve constraint equations, discard infeasible intersections, add axis corners, tabulate Z.
5. **Feasibility first:** an option point violating any constraint (like (0,3) violating 5x + y ≥ 5) is dead, whatever its Z.
6. **≥ minimum-requirement problems:** answer is typically the all-equalities intersection; test options in both constraints (JMI 2023 Q34: 400, 200).
7. **Origin test for shading:** plug (0,0) into the inequality; true → shade toward origin, false → away.
8. **Bounded ⇒ optimum exists; unbounded ⇒ verify** with the open half-plane Z < Z(best corner) when "no optimum" is an option.
9. **Clear decimals early:** 0.1x + 0.05y ≥ 50 → 2x + y ≥ 1000. Integer coefficients prevent arithmetic slips.
10. **Slope check:** the optimal vertex is where the objective slope −a/b fits between the binding constraint slopes.

## FAQ — PYQ Patterns

### Q: What is the objective function of an LPP?
The linear function to be optimized (maximized or minimized) — not a constraint or a mere relation. JMI 2024 Q23.

### Q: Which region does x ≥ 0, y ≥ 0 represent?
The first quadrant, including the axes. JMI 2024 Q25.

### Q: How do I solve a diet/mixture formulation MCQ?
Write one ≥ inequality per minimum requirement, clear decimals, and find the mix meeting both with equality: 2x + y = 1000, x + 2y = 800 → wheat 400 g, rice 200 g. Or just test each option in both constraints. JMI 2023 Q34.

### Q: How do I find the corner minimizing Z = 7x + y with 5x + y ≥ 5, x + y ≥ 3?
Corners: (0,5), (1/2, 5/2), (3,0) → Z = 5, 6, 21. Minimum at (0, 5); (0,3) is infeasible. Since the region is unbounded, note 7x + y = (5x + y) + 2x ≥ 5 confirms no smaller value exists. JMI 2023 Q35.

### Q: When does an LPP have no optimal solution?
On an unbounded feasible region, if the objective can improve forever (the open half-plane beyond the best corner still meets the region). Not asked verbatim in the digest, but it is the standard caveat behind the corner-point method.

## Quick Revision Sheet

- LPP parts: decision variables, objective Z = ax + by, constraints, non-negativity x, y ≥ 0 (first quadrant).
- Feasible region = intersection of all constraint half-planes; convex polygon.
- Optimum (if it exists) is at a CORNER — evaluate Z at every vertex.
- Shade by origin test; ≥ requirements shade away from origin, ≤ resources toward it.
- Corners = axis intercepts + feasible pairwise line intersections; discard infeasible points.
- Bounded region: max and min both exist. Unbounded: verify best corner with open half-plane test.
- Diet-type MCQ: answer usually satisfies all requirements with equality — solve the two lines.
- Objective slope −a/b between binding constraint slopes ⇒ that vertex wins.
- Priority: not in NIMCET 2026 / CUET SCQP09 / J-CAT official scope; only 4 JMI PYQs — learn definitions + corner method, move on.