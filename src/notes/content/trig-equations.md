Trigonometric equations ask for *all* angles satisfying an equation — and NIMCET tests exactly two skills: writing the **general solution** correctly, and **counting solutions inside an interval**. The digest has **5 NIMCET PYQs (2022–2026)**, one per year pattern, and the topic feeds directly into inverse trig and heights & distances. **CUET PG SCQP09 excludes trigonometry**; this note targets NIMCET and JMI J-CAT. The good news: three formulas — sinθ = sinα ⇒ θ = nπ + (−1)ⁿα, cosθ = cosα ⇒ θ = 2nπ ± α, tanθ = tanα ⇒ θ = nπ + α — plus a period-counting habit solve every question ever asked here.

## 1. Principal vs General Solutions

A trig equation like sin x = 1/2 has infinitely many solutions because sine repeats every 2π. Two conventions:

- **Principal solutions:** the solutions in [0, 2π). For sin x = 1/2 these are x = π/6 and 5π/6.
- **General solution:** the formula capturing *every* solution using an integer n ∈ ℤ.

**Periods to remember:** sin, cos, sec, cosec repeat every **2π**; tan and cot repeat every **π**. But sin kx has period 2π/k — so sin 4x repeats every π/2, and cos(x/2) repeats every 4π. Getting the period right is half the battle in counting questions.

**Example 1:** sin x = 1/2. Principal solutions π/6, 5π/6. On the unit circle, sine is the y-coordinate; the horizontal line y = 1/2 cuts the circle twice per revolution — once going up (π/6) and once coming down (5π/6 = π − π/6). The general solution must encode both families.

> **Remember:** sin is positive in quadrants I and II, cos in I and IV, tan in I and III. The second principal solution always comes from this symmetry: sine pairs α with π − α, cosine pairs α with −α, tangent pairs α with π + α.

## 2. The Three General-Solution Formulas

| Equation | General solution | Why |
|---|---|---|
| sin θ = sin α | θ = nπ + (−1)ⁿ α | even n: 2kπ + α; odd n: (2k+1)π − α |
| cos θ = cos α | θ = 2nπ ± α | cosine symmetric about 0, period 2π |
| tan θ = tan α | θ = nπ + α | tangent period π, one hit per period |

**Decoding (−1)ⁿ:** plug n = 0 → α; n = 1 → π − α; n = 2 → 2π + α; n = 3 → 3π − α. It interleaves the two families {2kπ + α} and {(2k+1)π − α} into one line. You never need to memorize it beyond "even n keeps α, odd n flips to π − α".

**Special cases (faster than the general formula):**

| Equation | Solution |
|---|---|
| sin θ = 0 | θ = nπ |
| sin θ = 1 | θ = 2nπ + π/2 |
| sin θ = −1 | θ = 2nπ − π/2 |
| cos θ = 0 | θ = (2n+1)π/2 |
| cos θ = 1 | θ = 2nπ |
| cos θ = −1 | θ = (2n+1)π |
| tan θ = 0 | θ = nπ |
| sin²θ = sin²α (or cos²θ = cos²α, tan²θ = tan²α) | θ = nπ ± α |

The squared form is the most-used shortcut in NIMCET: whenever you land on sin²x = 1/2, write sin²x = sin²(π/4) and read off **x = nπ ± π/4** in one step.

```mermaid
flowchart TD
  A["Equation reduced to<br/>one trig ratio = value"] --> B{"Which ratio?"}
  B -->|"sin θ = sin α"| C["θ = nπ + (−1)ⁿ α"]
  B -->|"cos θ = cos α"| D["θ = 2nπ ± α"]
  B -->|"tan θ = tan α"| E["θ = nπ + α"]
  B -->|"sin²θ = sin²α"| F["θ = nπ ± α"]
  B -->|"value is 0, 1 or −1"| G["Use special-case table<br/>(single family)"]
```

**Example 2 (NIMCET 2022 Q44):** Solve 4cos²x + 6sin²x = 5.
- Replace cos²x = 1 − sin²x: 4 − 4sin²x + 6sin²x = 5 → 4 + 2sin²x = 5.
- sin²x = 1/2 = (1/√2)² = sin²(π/4).
- Squared form ⇒ **x = nπ ± π/4**.

> **Trap:** Don't take sin x = 1/√2 only — that misses sin x = −1/√2 and loses half the solutions (the option nπ + π/4 alone would be wrong). The square on both sides is what licenses the compact ± form.

**Example 3:** Solve tan²x = 3. tan x = ±√3 = tan(±π/3) ⇒ x = nπ ± π/3. Two families, one line.

**Example 4:** Solve 2cos²x − 3cos x + 1 = 0. Factor as (2cos x − 1)(cos x − 1) = 0. cos x = 1/2 ⇒ x = 2nπ ± π/3; cos x = 1 ⇒ x = 2nπ. Union of both families is the answer — quadratic-in-a-ratio equations split into independent cases.

> **Trap:** After factoring, reject impossible values: sin x = 2 or cos x = −3 have **no** solutions. Also reject values that break the original equation's domain (a step multiplying by cos x can smuggle in points where cos x = 0 and tan x is undefined).

## 3. Reduce First: Identities Before Formulas

Most exam equations are not handed to you as "one ratio = value". You must **compress** them first. The standard compressions:

- Convert everything to sin and cos, or to a single ratio using sin² + cos² = 1.
- **tan θ + cot θ = (sin²θ + cos²θ)/(sin θ cos θ) = 1/(sin θ cos θ) = 2/sin 2θ.**
- a sin θ + b cos θ = √(a²+b²) sin(θ + φ) when both appear linearly.
- Double-angle: sin 2θ = 2 sin θ cos θ, cos 2θ = 2cos²θ − 1.

**Example 5 (NIMCET 2025 Q35):** General solution of cot θ + tan θ = 2.
- cot θ + tan θ = 2/sin 2θ (compression above). So 2/sin 2θ = 2 ⇒ **sin 2θ = 1**.
- Special case: 2θ = 2nπ + π/2.
- Divide by 2: **θ = nπ + π/4**.

> **Trap:** A tempting wrong move is applying sin θ = sin α with α = π/2 to get 2θ = nπ + (−1)ⁿπ/2 — that generates spurious values like 2θ = π − π/2 = π/2 (fine) but also 2θ = 3π − π/2 (sin = −1 region handled wrongly if you mis-track signs). For sin = ±1 or 0, the special-case single-family formula is safer and faster. Also note tan θ + cot θ ≥ 2 or ≤ −2 always (AM–GM on |tan|, |cot|), so "cot θ + tan θ = 1" would have *no* solution — a classic option-elimination fact.

**Example 6:** Solve sin x + cos x = 1. Write √2 sin(x + π/4) = 1 ⇒ sin(x + π/4) = 1/√2 = sin(π/4) ⇒ x + π/4 = nπ + (−1)ⁿπ/4 ⇒ x = nπ + (−1)ⁿπ/4 − π/4. Even n gives x = 2kπ; odd n gives x = (2k+1)π − π/2 = 2kπ + π/2. So x = 2kπ or 2kπ + π/2 — check: sin 0 + cos 0 = 1 ✓, sin(π/2) + cos(π/2) = 1 ✓.

```mermaid
flowchart TD
  A["Trig equation arrives"] --> B{"One ratio already?"}
  B -->|yes| G["Apply general-solution formula"]
  B -->|no| C{"What mix?"}
  C -->|"Squares of sin and cos"| D["Use sin² + cos² = 1<br/>to keep one ratio"]
  C -->|"tan + cot"| E["Compress to 2/sin 2θ"]
  C -->|"a sin + b cos linear"| F["Amplitude form<br/>√(a²+b²) sin(θ+φ)"]
  C -->|"Polynomial in one ratio"| H["Factor, solve each branch,<br/>reject values outside −1..1"]
  D --> G
  E --> G
  F --> G
  H --> G
```

## 4. Counting Solutions in an Interval

NIMCET's favourite twist: not "solve" but "**how many** solutions in (a, b)". Two reliable methods:

**Method A — period counting.** For sin kx = c (with −1 < c < 1, c ≠ 0), each full period of length 2π/k contains exactly **2** solutions. Count periods in the interval, multiply by 2, then check the endpoints/leftover partial period manually.

**Method B — substitution window.** Set u = kx. Map x ∈ (a, b) to u ∈ (ka, kb). Count solutions of sin u = c in the u-window using the unit circle (2 per 2π), then each u-solution gives exactly one x = u/k. This method never miscounts partial periods.

**Example 7 (NIMCET 2024 Q34):** Cardinality of C = {x : sin 4x = 1/2, x ∈ (−9π, 3π)}.
- Method A: sin 4x has period 2π/4 = π/2, with 2 solutions per period. Interval length = 3π − (−9π) = 12π = 24 periods. So 24 × 2 = 48 — provided no solution sits exactly on a boundary.
- Boundary check: at x = −9π and x = 3π, sin 4x = sin(−36π) = 0 ≠ 1/2, so nothing is clipped.
- **|C| = 48.**
- Method B cross-check: u = 4x ∈ (−36π, 12π), length 48π = 24 full turns of the circle, 2 hits each → 48. ✓

> **Trick:** With sin 4x, "8 solutions per 2π of x" is the fastest mental unit: 12π of x = 6 blocks of 2π → 6 × 8 = 48.

**Example 8 (NIMCET 2026 Q45):** Intersections of f(x) = 2cos(x/2) + 3 and g(x) = 4 on [0, 4π].
- Intersection means 2cos(x/2) + 3 = 4 ⇒ cos(x/2) = 1/2.
- Window: x ∈ [0, 4π] ⇒ u = x/2 ∈ [0, 2π] — exactly one full cosine period.
- cos u = 1/2 gives u = π/3 and 5π/3 ⇒ x = 2π/3 and 10π/3.
- **2 points of intersection.**

> **Trap:** The interval [0, 4π] looks like "two periods, so 4 solutions" — but the function is cos(x/2), whose period is 4π, not 2π. Always compute the period of the *actual* function (2π divided by the coefficient of x) before counting. This single trap is the entire difficulty of the question.

**Example 9:** How many solutions of sin x = −1/2 in [0, 4π]? Two periods × 2 hits = 4: x = 7π/6, 11π/6, 19π/6, 23π/6. If the equation were sin x = −1 instead, only **2** (one hit per period at 3π/2 + 2kπ) — extreme values give one solution per period, not two.

## 5. Hybrid Equations: Series, Modulus, and Extraneous Roots

NIMCET likes wrapping a trig equation inside another topic — an infinite GP, a modulus, an exponential. Peel the wrapper first; the trig core is always easy.

**Example 10 (NIMCET 2024 Q36):** Number of solutions of 5^(1 + |sin x| + |sin x|² + ⋯) = 25 for x ∈ (−π, π).
- The exponent is an infinite GP with first term 1, ratio |sin x|; it converges only when |sin x| < 1, summing to 1/(1 − |sin x|).
- Equation: 5^(1/(1−|sin x|)) = 5² ⇒ 1/(1 − |sin x|) = 2 ⇒ 1 − |sin x| = 1/2 ⇒ **|sin x| = 1/2**.
- In (−π, π): sin x = 1/2 gives x = π/6, 5π/6; sin x = −1/2 gives x = −π/6, −5π/6.
- All four satisfy |sin x| = 1/2 < 1 (GP valid). **4 solutions.**

> **Trap:** The convergence condition |sin x| < 1 silently excludes x = ±π/2 — if the algebra had produced |sin x| = 1, those points would be *extraneous* because the series diverges there. Always state the wrapper's validity condition before solving.

**Example 11 — modulus discipline:** |sin x| = 1/2 on (−π, π) has 4 solutions, but sin x = 1/2 alone has 2. Dropping the modulus bars (or forgetting the negative branch) halves your count — option "2" exists precisely for that slip.

**Checklist for hybrid equations:**

```mermaid
flowchart TD
  A["Hybrid equation<br/>(series / modulus / exponential)"] --> B["Peel wrapper:<br/>sum GP, match bases, split modulus"]
  B --> C["Note validity conditions<br/>(|r| < 1, ratio in −1..1)"]
  C --> D["Solve core trig equation"]
  D --> E["List ALL roots in the interval<br/>(both signs if modulus)"]
  E --> F{"Each root satisfies<br/>validity conditions?"}
  F -->|yes| H["Count it"]
  F -->|no| I["Reject as extraneous"]
```

1. Sum any series and record its convergence condition.
2. Match exponential bases (25 = 5²) to equate exponents.
3. Split modulus into ± branches.
4. Solve, list every root in the interval, verify against step 1's condition.

## Shortcut Tricks & Exam Hacks

1. **Three formulas cold:** sin ⇒ nπ + (−1)ⁿα; cos ⇒ 2nπ ± α; tan ⇒ nπ + α. Write them on your rough sheet the moment the math section starts.
2. **Squared shortcut:** sin²x = sin²α ⇒ x = nπ ± α. Handles ± values in one line (2022 Q44).
3. **tan + cot = 2/sin 2θ** — memorize; it turned 2025 Q35 into a two-liner. Also tan θ − cot θ = −2cot 2θ.
4. **sin = ±1 or 0: use single-family special cases**, never the (−1)ⁿ formula under time pressure.
5. **Counting = periods × hits.** sin kx = c (0 < |c| < 1): 2 hits per 2π/k. Extreme c = ±1: 1 hit. c = 0: hits at every half-period boundary — count endpoints carefully.
6. **Substitute u = kx and map the interval** — immune to partial-period errors (2024 Q34, 2026 Q45).
7. **Period of cos(x/2) is 4π.** The coefficient of x divides 2π; a fraction *stretches* the graph.
8. **Range elimination:** tan θ + cot θ ∈ (−∞,−2] ∪ [2,∞); a sinθ + b cosθ ∈ ±√(a²+b²). An equation demanding a value outside these ranges has zero solutions — sometimes the whole question.
9. **Intersection of graphs = equation in disguise:** f(x) = g(x) is just a trig equation; don't sketch, solve.
10. **Verify one root numerically** (plug n = 0 and n = 1 into your general solution) before marking — catches sign slips in 10 seconds.

## FAQ — PYQ Patterns

### Q: How do I solve a sin²/cos² mix like 4cos²x + 6sin²x = 5?
Use sin² + cos² = 1 to keep one ratio: 4 + 2sin²x = 5 ⇒ sin²x = sin²(π/4) ⇒ x = nπ ± π/4. NIMCET 2022 Q44.

### Q: How do I count solutions of sin 4x = 1/2 over a huge interval like (−9π, 3π)?
Length 12π contains 24 periods of sin 4x (period π/2), each with 2 solutions; boundaries give sin 4x = 0, so nothing is lost: 48. NIMCET 2024 Q34.

### Q: An infinite GP sits in an exponent: 5^(1+|sin x|+|sin x|²+⋯) = 25 — where do I start?
Sum the GP to 1/(1−|sin x|) (valid since |sin x| < 1), equate exponents: |sin x| = 1/2, giving ±π/6, ±5π/6 in (−π, π): 4 solutions. NIMCET 2024 Q36.

### Q: What is the general solution of cot θ + tan θ = 2?
Compress to 2/sin 2θ = 2 ⇒ sin 2θ = 1 ⇒ 2θ = 2nπ + π/2 ⇒ θ = nπ + π/4. NIMCET 2025 Q35.

### Q: How many times do 2cos(x/2) + 3 and 4 intersect on [0, 4π]?
cos(x/2) = 1/2; x/2 ranges over one full period [0, 2π], giving x = 2π/3, 10π/3 — exactly 2 points. The trap is assuming period 2π for cos(x/2). NIMCET 2026 Q45.

### Q: When does the (−1)ⁿ formula trip people up?
When the value is 0 or ±1: the two families merge into one, and the interleaved formula can tempt you into double-counting. Use θ = nπ (sin = 0), θ = 2nπ + π/2 (sin = 1), θ = (2n+1)π/2 (cos = 0) directly.

### Q: How do I handle equations that factor, like a quadratic in cos x?
Factor, solve each branch with its own general-solution formula, take the union, and reject branches demanding |ratio| > 1 or violating the original domain.

## Quick Revision Sheet

- sin θ = sin α ⇒ θ = nπ + (−1)ⁿα; cos θ = cos α ⇒ θ = 2nπ ± α; tan θ = tan α ⇒ θ = nπ + α (n ∈ ℤ).
- sin²θ = sin²α ⇒ θ = nπ ± α (same for cos², tan²).
- sin θ = 0 ⇒ nπ; sin θ = 1 ⇒ 2nπ + π/2; sin θ = −1 ⇒ 2nπ − π/2.
- cos θ = 0 ⇒ (2n+1)π/2; cos θ = 1 ⇒ 2nπ; cos θ = −1 ⇒ (2n+1)π.
- Periods: sin/cos 2π, tan/cot π; sin kx has period 2π/k; cos(x/2) has period 4π.
- Counting: 2 solutions per period for 0 < |c| < 1; 1 per period for c = ±1; check interval endpoints.
- Substitution u = kx maps x ∈ (a,b) to u ∈ (ka,kb) — count on the u-window.
- tan θ + cot θ = 2/sin 2θ; its values lie in (−∞,−2] ∪ [2,∞).
- a sin θ + b cos θ = √(a²+b²) sin(θ+φ); equation solvable only if |c| ≤ √(a²+b²).
- Infinite GP 1 + r + r² + ⋯ = 1/(1−r) needs |r| < 1 — excludes |sin x| = 1.
- |sin x| = c splits into sin x = ±c: double the count.
- Reject extraneous roots: |sin|, |cos| ≤ 1; domain of tan excludes odd multiples of π/2.
- Graph intersections f(x) = g(x) are equations — solve algebraically, don't sketch.
- Scope: NIMCET + JMI only; CUET PG excludes trigonometry.