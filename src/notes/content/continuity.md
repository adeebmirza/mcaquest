Continuity and differentiability questions are where NIMCET separates memorizers from thinkers: the digest holds 7 NIMCET, 4 CUET and 2 JMI past-year questions, and the recent NIMCET papers lean hard on oscillating functions like x² sin(1/x), expansion-based differentiability, and piecewise definitions. The revised NIMCET 2026 syllabus also adds **Intermediate Value Theorem (IVT) applications** — root-existence questions are now fair game. This note covers every appeared pattern: the three-condition continuity check, finding unknown constants, corner counting, the continuity-versus-differentiability hierarchy, and the new IVT toolkit.

## 1. The Definition — Three Conditions, Checked in Order

f is **continuous at x = a** when all three hold:

1. f(a) is defined.
2. lim(x→a) f(x) exists — i.e., **LHL = RHL** (left limit = right limit).
3. lim(x→a) f(x) = f(a).

If any one fails, f is discontinuous at a. For piecewise functions, the junction point is the only suspect: compute LHL with the left formula, RHL with the right formula, and compare with the value assigned at the junction.

**Example 1 (NIMCET 2022 Q2):** f(x) = (1 + 2x)^(1/x) for x ≠ 0, f(0) = e². Is f continuous at 0?
lim(x→0) (1 + 2x)^(1/x) = e² (standard limit (1+kx)^(1/x) → e^k). This equals f(0) = e², so f is **continuous at x = 0**. (Whether it is differentiable there needs a deeper expansion — the question only asks continuity, and the keyed answer is "Continuous at x = 0".)

**Example 2 (NIMCET 2022 Q45):** f(x) = x + |x| is continuous for which x?
Both x and |x| are continuous everywhere (|x| has a corner at 0 but no break), and sums of continuous functions are continuous. Answer: **all real x**. Continuity survives corners; only jumps, holes, and blow-ups break it.

```mermaid
flowchart TD
  A["Check f(a) defined"] -->|no| X["Discontinuous at a"]
  A -->|yes| B["Compute LHL and RHL"]
  B --> C{"LHL = RHL?"}
  C -->|no| X
  C -->|yes| D{"Common limit = f(a)?"}
  D -->|no| Y["Removable discontinuity:<br/>redefine f(a) to fix"]
  D -->|yes| E["Continuous at a"]
  E --> F{"Difference quotient<br/>has a finite limit?"}
  F -->|yes| G["Differentiable at a"]
  F -->|no| H["Continuous but not<br/>differentiable (corner/cusp)"]
```

## 2. Building Continuous Functions — and Standard Discontinuities

**Algebra of continuity:** sums, products, quotients (nonzero denominator), and compositions of continuous functions are continuous. Polynomials, eˣ, sin x, cos x, ln x (on x > 0), |x| are continuous on their domains. So most functions are continuous everywhere except where a denominator vanishes, a log argument hits 0, or a piecewise junction misbehaves.

**Greatest integer function [x]:** jumps by 1 at every integer, constant between integers.

**Example 3 (CUET 2024 Q41):** f(x) = [x]ⁿ (integer n ≥ 2) is discontinuous at…? Between consecutive integers [x] is constant, so [x]ⁿ is constant, hence continuous. At each integer [x] jumps, and so does its n-th power. Answer: **the integers** (and only the integers).

**Dirichlet-style rational/irrational definitions:**

**Example 4 (JMI 2022 Q39):** f(x) = x if x is rational, −x if x is irrational. Near any point a, rationals give values near a and irrationals give values near −a. These agree only when a = −a, i.e., a = 0. So f is **continuous only at x = 0, discontinuous everywhere else**. (At 0: |f(x)| = |x| → 0 = f(0) by squeezing.)

**Which implications are true?**

**Example 5 (JMI 2022 Q38):** The false statement is: "If |f(x)| is continuous at a, then f(x) is continuous at a." Counterexample: f = +1 at rationals, −1 at irrationals near a — then |f| ≡ 1 is continuous but f jumps everywhere. The true direction: f continuous ⇒ |f| continuous (composition with the continuous function |·|).

> **Trap:** "f continuous ⇒ 1/f continuous" holds only where f(a) ≠ 0 — the statement implicitly assumes that. The classic exam falsehood is always the |f| ⇒ f direction; keep the ±1 counterexample ready.

## 3. Piecewise Functions: Finding the Unknown Constants

This is the bread-and-butter CUET/JMI pattern: continuity at the junction forces LHL = RHL = f(junction), which pins down a (and b if two junctions exist).

**Example 6 (CUET 2024 Q37):** f(x) = (1 − cos 4x)/x² for x < 0; a at x = 0; √x/(√(16 + √x) − 4) for x > 0. Find a for continuity.
- **LHL:** 1 − cos 4x = 2sin²2x, so (1−cos4x)/x² = 2(sin 2x/x)² → 2·(2)² = **8**.
- **RHL:** rationalize — multiply top and bottom by √(16+√x) + 4:
√x·(√(16+√x)+4)/((16+√x) − 16) = √(16+√x) + 4 → 4 + 4 = **8**.
- Continuity forces **a = 8**.

> **Trick:** Each side of a piecewise junction is just a limits question. Use the standard-limit toolkit: 1 − cos(kx) ≈ k²x²/2, and rationalize root differences. If both sides give the same number, that number is the required f(junction).

**Two-unknown version (standard pattern):** if f must be continuous at two junctions, you get two linear equations in a and b — solve simultaneously. Always evaluate the middle piece's value at both junctions too; students routinely forget the f(a) condition and only match LHL with RHL.

## 4. Oscillating Functions: Squeeze for Continuity, Quotient for Differentiability

sin(1/x) oscillates forever near 0 and has no limit — but it is **bounded** between −1 and 1. Multiplying by a shrinking factor tames it.

**Example 7 (CUET 2025 Q32):** f(x) = x sin(1/x) for x ≠ 0, 0 at x = 0.
|f(x)| ≤ |x| → 0 = f(0), so f is continuous at 0; elsewhere it's a product/composition of continuous functions. Answer: **continuous for all real x**. (But NOT differentiable at 0: (f(x) − 0)/x = sin(1/x) oscillates.)

**Example 8 (NIMCET 2024 Q28):** f(x) = x² sin(1/x) for x ≠ 0, 0 at 0. Which is true?
- Continuity: |f| ≤ x² → 0. ✓
- Differentiability at 0: f′(0) = lim (x² sin(1/x))/x = lim x sin(1/x) = 0. ✓ exists.
- But for x ≠ 0, f′(x) = 2x sin(1/x) − cos(1/x). As x → 0, cos(1/x) oscillates, so f′ has **no limit** at 0.
Answer: **f′(x) is not continuous at x = 0** — differentiable everywhere, yet with a discontinuous derivative. This is the single most important counterexample in the topic.

**Example 9 (NIMCET 2025 Q16):** f(x) = x^α sin(1/x^β) (x ≠ 0), 0 at 0. Which statement is true?
- For α > 0: |f(x)| ≤ |x|^α → 0 whatever β is (for β ≤ 0 the sine factor itself → 0 or is constant, which only helps). So f is **continuous at 0 for all α > 0 and all real β** — the keyed answer.
- Differentiability at 0 needs (f(x)−0)/x = x^(α−1) sin(1/x^β) → 0, which for β > 0 requires **α > 1**. So "differentiable for all α > 0, β > 0" is false (take α = 1/2).

> **Remember:** The exponent ladder for x^α sin(1/x^β) with β > 0: α > 0 ⇒ continuous; α > 1 ⇒ differentiable; α > 2 ⇒ derivative continuous at 0 (roughly — each extra power of x buys one more level of smoothness).

```mermaid
flowchart LR
  A["x^α sin(1/x^β) near 0"] --> B{"α > 0?"}
  B -->|yes| C["Continuous at 0<br/>(squeeze by |x|^α)"]
  B -->|no| D["No limit / oscillates"]
  C --> E{"α > 1?"}
  E -->|yes| F["Differentiable at 0,<br/>f'(0) = 0"]
  E -->|no| G["Quotient oscillates:<br/>not differentiable"]
```

## 5. Differentiability at a Point: Use the Definition, Not the Formula

f is differentiable at a when lim(h→0) [f(a+h) − f(a)]/h exists finitely. **Differentiable ⇒ continuous, but not conversely** (|x| at 0). At a piecewise junction or an exotic point, differentiate from the definition — plugging into derivative formulas valid elsewhere is the classic mistake.

**Example 10 (NIMCET 2024 Q2):** f(0) = 1/π, f(x) = x/(e^(πx) − 1) for x ≠ 0.
Expand: e^(πx) − 1 = πx + π²x²/2 + …, so f(x) = 1/(π(1 + πx/2 + …)) ≈ (1/π)(1 − πx/2) = 1/π − x/2 + …
- f(x) → 1/π = f(0): continuous. ✓
- (f(x) − f(0))/x → **−1/2**, so f is differentiable with f′(0) = −1/2 — not −π/2 as one option claims.
Since every explicit option fails, the answer is **None of these**. The binomial-style expansion (1+t)⁻¹ ≈ 1 − t does all the work.

**Example 11 (NIMCET 2026 Q41):** f(x) = ((1+x)^(1/3) − (1+2x)^(1/4))/x for x ≠ 0, a at 0, on (−1, 1); f differentiable at 0. Find a + f′(0).
Expand both roots to x²:
- (1+x)^(1/3) = 1 + x/3 − x²/9 + …
- (1+2x)^(1/4) = 1 + x/2 − 3x²/8 + …
Difference: −x/6 + (−1/9 + 3/8)x² = −x/6 + (19/72)x². Divide by x: f(x) = −1/6 + (19/72)x + …
Continuity forces **a = −1/6**; the coefficient of x is **f′(0) = 19/72**. Sum: −12/72 + 19/72 = **7/72**.

> **Trick:** When f(x) = (numerator)/x and differentiability at 0 is demanded, expand the numerator to x²: constant term must vanish, the x-coefficient becomes f(0), the x²-coefficient becomes f′(0). One expansion answers everything.

**Counting corners:** |g(x)| is non-differentiable exactly where g(x) = 0 with g′ ≠ 0 there (a sharp V-corner), provided g changes sign.

**Example 12 (NIMCET 2023 Q35):** f(x) = |cos x| + 3 on [−π, π]. cos x = 0 at x = ±π/2, and cos changes sign at both — 2 corners. Adding 3 shifts nothing. Answer: **2** points of non-differentiability.

```mermaid
flowchart TD
  A["Differentiable at a"] --> B["Continuous at a"]
  B --> C["Limit exists at a"]
  C --> D["f(a) defined"]
  E["|x| at 0: continuous,<br/>not differentiable"] -.->|"converse fails"| A
  F["x² sin(1/x): differentiable,<br/>f' discontinuous"] -.->|"smoothness ladder"| A
```

## 6. Continuity as a Tool: Ranges of Continuous Functions

A continuous function on an interval takes every value between its extremes — so range questions reduce to finding max/min of the expression. CUET tests this in matching form.

**Example 13 (CUET 2024 Q36):** Match functions to ranges:
- A. y = 1/(2 − sin 3x): sin 3x ∈ [−1, 1] ⇒ 2 − sin 3x ∈ [1, 3] ⇒ y ∈ **[1/3, 1]** (III).
- B. y = (x² + x + 2)/(x² + x + 1) = 1 + 1/(x² + x + 1). Since x² + x + 1 = (x + 1/2)² + 3/4 ≥ 3/4, the fraction 1/(x²+x+1) lies in (0, 4/3], so y goes up to **7/3** (matched to I, printed as [1, 7/3]; strictly y ∈ (1, 7/3] — the value 1 is approached but never attained).
- C. y = sin x − cos x = √2 sin(x − π/4) ∈ **[−√2, √2]** (IV).
- D. y = cot⁻¹(−x) − tan⁻¹x + sec⁻¹x: cot⁻¹(−x) = π − cot⁻¹x, and cot⁻¹x + tan⁻¹x = π/2, so the first two terms give the constant π/2. sec⁻¹x ranges over [0, π] except π/2, giving **[π/2, π) ∪ (π, 3π/2]** (II).
Answer: A-III, B-I, C-IV, D-II.

> **Trick:** For y = (quadratic)/(quadratic) ranges, either complete the square after splitting off the constant (as in B), or set y = expression, cross-multiply into a quadratic in x, and demand discriminant ≥ 0 for real x. Both give the exact endpoint values.

## 7. Intermediate Value Theorem — New in NIMCET 2026

**IVT:** if f is continuous on [a, b] and k lies between f(a) and f(b), then f(c) = k for some c in (a, b). The exam-ready special case: **f(a)·f(b) < 0 ⇒ at least one root in (a, b)**.

**Worked example (exam-style, per the new syllabus):** show x³ − 4x + 1 = 0 has a root in (0, 1).
f(0) = 1 > 0, f(1) = 1 − 4 + 1 = −2 < 0. f is a polynomial, hence continuous, so IVT guarantees a root in (0, 1). Similarly f(1) < 0 and f(2) = 8 − 8 + 1 = 1 > 0 give a second root in (1, 2).

**Worked example 2:** does x = cos x have a solution in (0, π/2)? Let g(x) = x − cos x: g(0) = −1 < 0, g(π/2) = π/2 > 0, g continuous ⇒ a root exists. (This "move everything to one side, test endpoints" move is the entire technique.)

**What IVT does NOT say:** it gives existence, not uniqueness or the root's value; and sign agreement at the endpoints does not prove absence of roots (even numbers of roots can hide inside).

```mermaid
flowchart TD
  A["Want a root of f(x) = 0 in (a, b)"] --> B{"f continuous on [a, b]?"}
  B -->|no| C["IVT not applicable —<br/>check for jumps"]
  B -->|yes| D{"f(a)·f(b) < 0?"}
  D -->|yes| E["At least one root in (a, b)"]
  D -->|no| F["No conclusion —<br/>roots may still exist in pairs"]
  E --> G{"f strictly monotonic?<br/>(f' one sign)"}
  G -->|yes| H["Exactly one root"]
  G -->|no| I["One or more roots"]
```

> **Remember:** Pair IVT with monotonicity for "exactly one root" claims: IVT gives ≥ 1, a one-signed derivative gives ≤ 1. NIMCET's new calculus unit explicitly lists IVT applications, so expect sign-check questions on polynomials and x − cos x type equations.

## Shortcut Tricks & Exam Hacks

1. **Continuity checklist in 10 seconds:** f(a) defined? LHL = RHL? Equal to f(a)? Most options die at step 1 or 2.
2. **Piecewise + unknown constant:** compute both one-sided limits with standard-limit approximations; set them equal to the junction value.
3. **1 − cos(kx) ≈ k²x²/2** — the workhorse for trig piecewise limits (gives LHL = 8 instantly in CUET 2024 Q37).
4. **Root differences in a denominator: rationalize** — √x/(√(16+√x) − 4) collapses to √(16+√x) + 4.
5. **Bounded × shrinking → 0:** anything of the form (x^positive)·sin(1/x^anything) is continuous at 0.
6. **Exponent ladder:** x^α sin(1/x^β): continuous if α > 0, differentiable if α > 1 (β > 0). x sin(1/x): continuous only. x² sin(1/x): differentiable but f′ discontinuous.
7. **Corner count for |g(x)|:** count sign-changing zeros of g inside the interval (|cos x| + 3 on [−π, π] → 2).
8. **Differentiability at an exotic point ⇒ expand, don't differentiate.** Binomial/Taylor to order x² gives f(0) and f′(0) simultaneously (NIMCET 2026 Q41).
9. **[x] and [x]ⁿ break exactly at integers;** fractional-part {x} too. Sums like x + |x| never break.
10. **|f| continuous does NOT give f continuous** — counterexample ±1 on rationals/irrationals. The rational/irrational function x/−x is continuous only at 0.
11. **IVT questions:** move everything to one side, evaluate at the two endpoints, multiply the signs. Negative product ⇒ root exists. Add f′ sign analysis for uniqueness.

## FAQ — PYQ Patterns

### Q: How do I check continuity of a piecewise function whose nonzero branch is a 1^∞ limit?
Compute lim(x→0)(1+2x)^(1/x) = e² and compare with f(0) = e² — equal, so continuous. NIMCET 2022 Q2.

### Q: Where is x + |x| continuous?
Everywhere — sums of continuous functions are continuous; a corner is not a break. NIMCET 2022 Q45.

### Q: How do I find a so a three-piece function is continuous at 0?
LHL: (1−cos4x)/x² → 8. RHL: rationalize √x/(√(16+√x)−4) → 8. So a = 8. CUET 2024 Q37.

### Q: Is x sin(1/x) (with f(0)=0) continuous? Where?
Everywhere: squeeze |x sin(1/x)| ≤ |x| → 0 at the origin; elsewhere it's a product of continuous functions. CUET 2025 Q32.

### Q: What is special about x² sin(1/x)?
Differentiable at 0 with f′(0) = 0, but f′(x) = 2x sin(1/x) − cos(1/x) has no limit at 0 — the derivative exists everywhere yet is discontinuous at 0. NIMCET 2024 Q28.

### Q: For x^α sin(1/x^β), which α, β give continuity/differentiability at 0?
Continuous for all α > 0 and any real β (squeeze); differentiable needs α > 1 when β > 0. NIMCET 2025 Q16.

### Q: How do I test differentiability of x/(e^(πx) − 1) at 0 where f(0) = 1/π?
Expand: f(x) ≈ 1/π − x/2, so f is continuous AND differentiable with f′(0) = −1/2 (not −π/2) — answer "None of these". NIMCET 2024 Q2.

### Q: A differentiability question asks for a + f′(0) for a quotient of two roots — how?
Expand (1+x)^(1/3) − (1+2x)^(1/4) = −x/6 + (19/72)x²; divide by x: a = −1/6, f′(0) = 19/72, sum = 7/72. NIMCET 2026 Q41.

### Q: How many points make |cos x| + 3 non-differentiable on [−π, π]?
Where cos x = 0 and changes sign: x = ±π/2 — exactly 2 corners. NIMCET 2023 Q35.

### Q: Where is [x]ⁿ discontinuous?
At every integer (jump of the floor function); constant, hence continuous, between integers. CUET 2024 Q41.

### Q: Which continuity implication is false — f ⇒ |f|, or |f| ⇒ f?
|f| ⇒ f is false: f = ±1 on rationals/irrationals has |f| ≡ 1 continuous while f is nowhere continuous. JMI 2022 Q38.

### Q: f(x) = x on rationals, −x on irrationals — where is it continuous?
Only at x = 0, where the two rules agree; everywhere else the rational and irrational limits differ (a vs −a). JMI 2022 Q39.

### Q: How do I find the range of functions like 1/(2 − sin 3x) or (x²+x+2)/(x²+x+1)?
Bound the inner piece: 2 − sin3x ∈ [1,3] ⇒ range [1/3, 1]; split B as 1 + 1/(x²+x+1) with x²+x+1 ≥ 3/4 ⇒ top value 7/3. CUET 2024 Q36 (matching also uses √2 sin(x−π/4) and ITF identities).

### Q: How will the new IVT syllabus item be tested?
Sign checks: f continuous with f(a)f(b) < 0 ⇒ a root in (a,b); combine with monotonicity for "exactly one root". New in NIMCET 2026 — no PYQ yet, but explicitly listed.

## Quick Revision Sheet

- Continuous at a ⇔ f(a) defined, LHL = RHL, and both = f(a).
- Differentiable ⇒ continuous; converse false (|x| at 0). Differentiable ⇏ f′ continuous (x² sin(1/x)).
- Sums/products/compositions of continuous functions are continuous; quotient needs nonzero denominator.
- [x], {x} discontinuous at integers; |g(x)| has corners at sign-changing zeros of g.
- x sin(1/x): continuous, not differentiable at 0. x² sin(1/x): differentiable, f′ discontinuous at 0.
- x^α sin(1/x^β): continuous at 0 for α > 0 (any β); differentiable for α > 1 (β > 0).
- Piecewise constants: LHL = RHL = f(junction); use 1 − cos kx ≈ k²x²/2 and rationalization.
- Differentiability at exotic points: expand numerator to x²; f(0) = x-coefficient, f′(0) = x²-coefficient (after dividing by x).
- |f| continuous ⇏ f continuous; rational/irrational x/−x continuous only at 0.
- IVT: continuous + f(a)f(b) < 0 ⇒ root in (a, b); monotonic ⇒ exactly one. (New NIMCET 2026.)
- Range of continuous f: find extremes by bounding inner expressions or discriminant ≥ 0.