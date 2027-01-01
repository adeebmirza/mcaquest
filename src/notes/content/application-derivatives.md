Applications of derivatives — tangents and normals, monotonicity, maxima–minima, rates, and the mean value theorems — form NIMCET's favourite calculus playground: the digest holds 10 NIMCET, 3 CUET and 3 JMI questions, and NIMCET asked 19 maxima/minima questions across 2017–2025. The revised NIMCET 2026 syllabus explicitly adds **Rolle's theorem and the Mean Value Theorem**, and NIMCET has already tested Rolle-style root separation (2023). Questions here reward structure recognition: factor f′ cleverly, read what the curve equation forces, and compare endpoint values. This note covers every appeared pattern with full working, plus the new theorem toolkit.

## 1. Tangents and Normals: Slopes Are Everything

At a point on y = f(x): **tangent slope m = f′(x₀)**; **normal slope = −1/m** (the normal is perpendicular to the tangent). Tangent line: y − y₀ = m(x − x₀); normal: y − y₀ = −(1/m)(x − x₀). If m = 0 the tangent is horizontal and the normal vertical; if the tangent is vertical (dy/dx → ∞), the normal is horizontal.

```mermaid
flowchart LR
  A["Curve point (x₀, y₀)"] --> B["m = dy/dx at the point"]
  B --> C["Tangent: slope m"]
  B --> D["Normal: slope −1/m"]
  C --> E{"m = 0?"}
  E -->|yes| F["Horizontal tangent,<br/>vertical normal"]
  D --> G{"m infinite?"}
  G -->|yes| H["Vertical tangent,<br/>horizontal normal"]
```

**Example 1 (NIMCET 2025 Q37):** Normal slope to x = t² + 3t − 8, y = 2t² − 2t − 5 at the point (2, −1).
- **Find t:** x = 2 ⇒ t² + 3t − 10 = 0 ⇒ t = 2 or −5. y = −1 ⇒ 2t² − 2t − 4 = 0 ⇒ t = 2 or −1. Common root: **t = 2**.
- dy/dx = (dy/dt)/(dx/dt) = (4t − 2)/(2t + 3) = 6/7 at t = 2.
- Normal slope = −1/(6/7) = **−7/6**.

> **Trap:** In parametric point questions, the given point must satisfy BOTH equations — take the common t. Using a t that fits only one coordinate is the planted error (t = −5 fits x but not y).

**Example 2 (NIMCET 2024 Q27):** The line a²x + ay + 1 = 0 is normal to xy = 1 for some real a. What must a satisfy?
On xy = 1, y = 1/x ⇒ tangent slope = −1/x² < 0 always ⇒ **normal slope = x² > 0 always**. The given line has slope −a²/a = −a. So −a > 0 ⇒ **a < 0**. No point-solving needed — just sign matching.

**Example 3 (CUET 2024 Q35):** x = eᵗ cos t, y = eᵗ sin t; angle of the tangent at t = π/4 with the x-axis.
dy/dx = [eᵗ(sin t + cos t)]/[eᵗ(cos t − sin t)]. At t = π/4, cos t − sin t = 0 ⇒ slope infinite ⇒ **vertical tangent**, angle **π/2**.

> **Trick:** "Angle with the x-axis" options like 0, π/4, π/2 are slope questions: 0 ⇒ slope 0, π/4 ⇒ slope 1, π/2 ⇒ slope undefined (denominator of dy/dx vanishes). Check the denominator first.

## 2. Angle Between Two Curves and Orthogonal Intersection

The angle between curves at an intersection point is the angle between their tangents there:

**tan θ = |(m₁ − m₂)/(1 + m₁m₂)|** — take the acute value. **Perpendicular (orthogonal) intersection ⇔ m₁m₂ = −1.**

**Example 4 (NIMCET 2026 Q36):** Acute angle between y = (x−2)² and y = −4 + 6x − x².
- Intersect: (x−2)² = −4 + 6x − x² ⇒ 2x² − 10x + 8 = 0 ⇒ x² − 5x + 4 = 0 ⇒ x = 1, 4.
- Slopes: m₁ = 2(x−2), m₂ = 6 − 2x. At x = 1: m₁ = −2, m₂ = 4 (they swap at x = 4 — same angle).
- tan θ = |(−2 − 4)/(1 + (−2)(4))| = |−6/−7| = 6/7 ⇒ **θ = tan⁻¹(6/7)**.

**Example 5 (CUET 2026 Q28):** x = y² and xy = k cut at right angles; find k.
- Slopes: x = y² ⇒ 1 = 2y·y′ ⇒ m₁ = 1/(2y). xy = k ⇒ y + xy′ = 0 ⇒ m₂ = −y/x.
- Orthogonal: (1/(2y))·(−y/x) = −1 ⇒ 1/(2x) = 1 ⇒ **x = 1/2**.
- On the first curve: y² = 1/2 ⇒ y = 1/√2. Then k = xy = (1/2)(1/√2) = **1/(2√2)**.

> **Remember:** Orthogonality gives an equation in x (or y) alone — the k cancels out of the slope product. Find the intersection coordinates first, then compute k from the curve equation.

## 3. Monotonicity: Sign of f′

f′ > 0 on an interval ⇒ strictly increasing there; f′ < 0 ⇒ decreasing. f′ ≥ 0 with isolated zeros still gives an increasing function.

**Example 6 (JMI 2024 Q21):** f(x) = x + cos x. f′(x) = 1 − sin x ≥ 0 for all x (zero only at isolated points x = π/2 + 2nπ). So f is **always increasing** — the isolated zeros don't create flat stretches.

**Example 7 (NIMCET 2024 Q5):** f(x) = x^(2/3)(6 − x)^(1/3). Which statement is FALSE?
Differentiate (product + chain) and combine over a common denominator:
f′(x) = (4 − x)/[x^(1/3)(6 − x)^(2/3)].
- On (0, 4): numerator > 0, denominator > 0 ⇒ increasing. ✓ true.
- On (6, ∞): 4 − x < 0, x^(1/3) > 0, (6−x)^(2/3) > 0 (even power of a real cube root) ⇒ f′ < 0, decreasing. ✓ true.
- At x = 6: concavity changes ⇒ genuine **inflection**. ✓ true.
- At x = 0: f′ blows up with opposite signs on the two sides (x^(1/3) flips sign) — a **cusp with a local minimum**, NOT an inflection. So "f has a point of inflection at x = 0" is the **false** statement.

> **Trap:** f′ undefined at a point ≠ inflection point. Check whether concavity actually changes (inflection) or the curve just turns sharply (cusp/extremum). Fractional powers like x^(1/3) create cusps at 0.

## 4. Maxima and Minima: The Two Tests

**Critical points:** f′(x) = 0 (or f′ undefined). Classify:
- **Second-derivative test:** f′(c) = 0 and f″(c) < 0 ⇒ local max; f″(c) > 0 ⇒ local min; f″(c) = 0 ⇒ inconclusive, fall back to the sign test.
- **First-derivative test:** f′ changes + → − at c ⇒ local max; − → + ⇒ local min; no change ⇒ neither (inflection/terrace).

```mermaid
flowchart TD
  A["Solve f'(x) = 0"] --> B["Critical points c"]
  B --> C{"f''(c) sign?"}
  C -->|"negative"| D["Local maximum at c"]
  C -->|"positive"| E["Local minimum at c"]
  C -->|"zero"| F["Test f' sign on both sides"]
  F -->|"+ to −"| D
  F -->|"− to +"| E
  F -->|"no change"| G["Neither: inflection/terrace"]
  D --> H["Closed interval? Also compare<br/>endpoints for absolute max/min"]
  E --> H
```

**Example 8 (NIMCET 2023 Q32):** Maximum of f(x) = (x−1)²(x+1)³ equals 2ᵖ3ᑫ/3125; find (p, q).
- f′ = 2(x−1)(x+1)³ + 3(x−1)²(x+1)² = (x−1)(x+1)²[2(x+1) + 3(x−1)] = **(x−1)(x+1)²(5x−1)**.
- Critical points: x = −1, 1/5, 1. Sign of f′ around 1/5: positive before, negative after ⇒ local max at **x = 1/5** (x = −1 gives no sign change through the squared factor; x = 1 is a min).
- f(1/5) = (−4/5)²(6/5)³ = (16/25)(216/125) = 3456/3125 = **2⁷·3³/3125** ⇒ (p, q) = **(7, 3)**.

> **Trick:** Factor f′ by pulling out the repeated factors of f — for f = (x−a)ᵐ(x−b)ⁿ, f′ = (x−a)ᵐ⁻¹(x−b)ⁿ⁻¹[m(x−b) + n(x−a)]. The new linear factor's root x = (mb + na)/(m + n) is the interesting extremum. Here (2·(−1) + 3·1)/5 = 1/5 instantly. (Note f → ∞ as x → ∞, so this "maximum" is the local maximum — the exam means the local peak.)

**Example 9 (JMI 2024 Q27):** Absolute maximum of y = x³ − 3x + 2 on [0, 2].
y′ = 3x² − 3 = 0 ⇒ x = 1 (in range). **Compare all candidates:** y(0) = 2, y(1) = 0, y(2) = 4. Absolute max = **4** (at the endpoint x = 2 — endpoints win surprisingly often).

> **Remember:** On a closed interval, the absolute extremes live among {critical points inside} ∪ {endpoints}. Never skip the endpoints.

**Example 10 (CUET 2026 Q29 — Assertion/Reason):** f(x) = tan x/x (x ≠ 0), f(0) = 1. A: x = 0 is a point of minima. R: f′(0) = 0.
tan x/x = 1 + x²/3 + 2x⁴/15 + … > 1 for small x ≠ 0, so f(0) = 1 is a genuine minimum — A true. f is even, so f′(0) = 0 — R true. But f′(0) = 0 alone never proves a minimum (x³ has f′(0) = 0 and no extremum). Answer: **both true, but R is not the correct explanation of A**.

## 5. Harder Extrema: Quotients, Modulus, and Piecewise Functions

**Example 11 (NIMCET 2025 Q29):** y = x/(1 + x tan x) attains maxima at…?
Quotient rule: y′ = [(1 + x tan x) − x(tan x + x sec²x)]/(1 + x tan x)² = **(1 − x²sec²x)/(1 + x tan x)²**.
Numerator zero ⇒ x²sec²x = 1 ⇒ x² = cos²x ⇒ x = ±cos x. Checking signs, the maximum occurs at **x = cos x** (the keyed answer). The exam wants the condition, not a numerical root — stop at x = cos x.

**Example 12 (NIMCET 2026 Q40):** f(x) = |x + 1|e^(−x²). Which statement is true?
Split at x = −1. For x < −1: f = −(x+1)e^(−x²), f′ = e^(−x²)(2x² + 2x − 1) = 0 ⇒ x = (−1 ± √3)/2. The root **(−1 − √3)/2 ≈ −1.37 lies in (−2, −1)**. There f rises from 0 (at −∞) to a peak and falls back to f(−1) = 0 ⇒ a **point of maxima in (−2, −1)** — the true statement. (For x > −1 the mirror critical point (−1+√3)/2 ≈ 0.37 is also a local max, but the option about (0,1) claims minima — false.)

> **Trick:** For |linear|·(positive bell), the graph touches 0 at the modulus kink (a local min) and peaks once on each side. Differentiate each branch; keep only roots inside that branch's domain.

**Example 13 (NIMCET 2024 Q42):** f(x) = −x³ + 3x² + 1 (x ≤ 2); cos x (2 < x ≤ 4); e⁻ˣ (x > 4). Which statement is true?
On x ≤ 2: f′ = −3x² + 6x = 3x(2 − x), positive on (0, 2), so f climbs to f(2) = −8 + 12 + 1 = **5**, a local max at x = 2. Is 5 global? **No — as x → −∞, −x³ → +∞**, so f is unbounded above and has NO global maximum. The other pieces stay ≤ 1. Answer: **local maximum at x = 2, which is not the global maximum**.

> **Trap:** "Local max = global max" fails whenever any branch escapes to +∞. Check end behaviour of polynomial branches (odd degree with negative leading coefficient → +∞ at −∞) before crowning a global champion.

## 6. Optimization Without Calculus: Structure Shortcuts

**Example 14 (NIMCET 2022 Q19):** T(x, y) = 4x² − 4xy + y² on the circle x² + y² = 25; highest temperature?
Recognize the perfect square: T = **(2x − y)²**. By Cauchy–Schwarz, (2x − y)² ≤ (2² + 1²)(x² + y²) = 5·25 = **125**, with equality attainable on the circle (when (x, y) ∝ (2, −1)). Max = **125**.

> **Trick:** a²x² ± 2abxy + b²y² = (ax ± by)², and max of (ax + by)² on x² + y² = r² is (a² + b²)r². Also memorize: max of a sin θ + b cos θ = √(a² + b²). These turn "Lagrange-multiplier-looking" problems into one line.

**Rate problems (related rates):** differentiate the geometric formula with respect to t.

**Example 15 (JMI 2024 Q32):** Equilateral triangle side grows at 2 cm/s; rate of area growth when s = 10.
A = (√3/4)s² ⇒ dA/dt = (√3/2)·s·(ds/dt) = (√3/2)(10)(2) = **10√3 cm²/s**.

Standard rates to know: circle dA/dt = 2πr·dr/dt; sphere dV/dt = 4πr²·dr/dt; square dA/dt = 2s·ds/dt. Chain rule with time is the whole method: (quantity rate) = (derivative w.r.t. the variable) × (variable's rate).

## 7. Rolle's Theorem and MVT — New in NIMCET 2026

**Rolle's theorem:** f continuous on [a, b], differentiable on (a, b), and **f(a) = f(b)** ⇒ there exists c ∈ (a, b) with **f′(c) = 0**.

**Mean Value Theorem (MVT):** f continuous on [a, b], differentiable on (a, b) ⇒ some c ∈ (a, b) with **f′(c) = (f(b) − f(a))/(b − a)** — the tangent parallel to the chord. Rolle is MVT with a horizontal chord.

```mermaid
flowchart TD
  A["f on [a, b]"] --> B{"Continuous on [a, b] and<br/>differentiable on (a, b)?"}
  B -->|no| C["Theorems not applicable<br/>(e.g. |x| on [−1, 1])"]
  B -->|yes| D{"f(a) = f(b)?"}
  D -->|yes| E["Rolle: solve f'(c) = 0,<br/>keep c inside (a, b)"]
  D -->|no| F["MVT: solve f'(c) =<br/>(f(b) − f(a))/(b − a)"]
  E --> G["Verify c lies in (a, b)"]
  F --> G
```

**Worked example (find c, Rolle):** f(x) = x² − 4x + 3 on [1, 3]. f(1) = f(3) = 0, polynomial ⇒ hypotheses hold. f′(c) = 2c − 4 = 0 ⇒ **c = 2 ∈ (1, 3)**. ✓

**Worked example (find c, MVT):** f(x) = x² on [1, 3]. Chord slope = (9 − 1)/(3 − 1) = 4. f′(c) = 2c = 4 ⇒ **c = 2**. For any quadratic, the MVT point is the **midpoint** of the interval — a free shortcut.

**Hypothesis traps:** f(x) = |x| on [−1, 1] has f(−1) = f(1) but no c with f′(c) = 0 — differentiability fails at 0, so Rolle doesn't apply. Questions like "Rolle's theorem is not applicable because…" test exactly this.

**Example 16 (NIMCET 2023 Q30 — Rolle in disguise):** Between any two real roots of eˣ sin x = 1, the equation eˣ cos x = −1 has how many roots?
Rewrite eˣ sin x = 1 as **g(x) = e⁻ˣ − sin x = 0**. Between two roots of g, Rolle gives g′(c) = 0: g′(x) = −e⁻ˣ − cos x = 0 ⇔ e⁻ˣ = −cos x ⇔ **eˣ cos x = −1**. So **at least one root** lies between every pair.

> **Trick:** "Between two roots of equation A, equation B has a root" is ALWAYS Rolle: massage A into g(x) = 0, differentiate, and check that g′ = 0 is equation B. The auxiliary function g is the entire trick.

## Shortcut Tricks & Exam Hacks

1. **Normal slope = −1/(dy/dx).** Parametric point ⇒ solve for t in BOTH coordinates, take the common root.
2. **Sign-only questions need no solving:** normals to xy = 1 have slope x² > 0 ⇒ line slope −a > 0 ⇒ a < 0.
3. **Angle between curves:** intersect → two slopes → tan θ = |(m₁−m₂)/(1+m₁m₂)|. Orthogonal ⇔ m₁m₂ = −1.
4. **Vertical tangent ⇔ denominator of dy/dx = 0** (angle π/2 with x-axis).
5. **f = (x−a)ᵐ(x−b)ⁿ ⇒ f′ = (x−a)ᵐ⁻¹(x−b)ⁿ⁻¹[m(x−b)+n(x−a)];** the interior extremum is x = (mb+na)/(m+n).
6. **Closed interval absolute max/min: compare critical values AND endpoints.** Endpoints frequently win.
7. **f′ ≥ 0 with isolated zeros ⇒ still increasing** (x + cos x). Don't call it "increasing only on intervals".
8. **f″ = 0 is not enough for inflection;** and f′ undefined can be a cusp, not an inflection (x^(2/3)(6−x)^(1/3) at 0).
9. **|linear|·bell-shape:** kink = local min at zero; one max per side; solve branch-wise and keep in-domain roots.
10. **Global max check: inspect ±∞ behaviour of every branch** — a −x³ branch kills all global-max claims.
11. **(ax+by)² max on x²+y²=r² is (a²+b²)r²;** a sinθ + b cosθ max is √(a²+b²). Perfect-square recognition beats calculus.
12. **Rolle/MVT find-c: quadratic ⇒ c = midpoint.** "Between roots of A lies a root of B" ⇒ build g with g′ = B.
13. **Assertion–Reason:** f′(c) = 0 never BY ITSELF explains a max/min — you need a sign change or f″ sign.

## FAQ — PYQ Patterns

### Q: How do I find the normal slope to a parametric curve at a given point?
Get t from both coordinates (common root t = 2), dy/dx = (4t−2)/(2t+3) = 6/7, normal = −7/6. NIMCET 2025 Q37.

### Q: A line is normal to xy = 1 — what does that force about the parameter?
Normal slopes on xy = 1 are x² > 0; line slope −a must be positive ⇒ a < 0. NIMCET 2024 Q27.

### Q: Tangent angle for x = eᵗcos t, y = eᵗsin t at t = π/4?
Denominator cos t − sin t = 0 ⇒ vertical tangent ⇒ angle π/2. CUET 2024 Q35.

### Q: How do I find the angle of intersection of two parabolas?
Solve for intersections (x = 1, 4), slopes −2 and 4, tan θ = 6/7 ⇒ tan⁻¹(6/7). NIMCET 2026 Q36.

### Q: Two curves cut at right angles — how do I find k?
Set m₁m₂ = −1: (1/(2y))(−y/x) = −1 ⇒ x = 1/2 ⇒ y = 1/√2 ⇒ k = xy = 1/(2√2). CUET 2026 Q28.

### Q: Is x + cos x always increasing?
Yes: f′ = 1 − sin x ≥ 0 with only isolated zeros. JMI 2024 Q21.

### Q: How do I analyze f = x^(2/3)(6−x)^(1/3) — increase, decrease, inflection?
f′ = (4−x)/(x^(1/3)(6−x)^(2/3)): increasing (0,4), decreasing (6,∞), inflection at 6, cusp-minimum (not inflection) at 0. NIMCET 2024 Q5.

### Q: Maximum of (x−1)²(x+1)³ in the form 2ᵖ3ᑫ/3125?
f′ = (x−1)(x+1)²(5x−1); max at x = 1/5; value 3456/3125 = 2⁷3³/3125 ⇒ (7, 3). NIMCET 2023 Q32.

### Q: Absolute maximum of x³ − 3x + 2 on [0, 2]?
Compare y(0) = 2, y(1) = 0, y(2) = 4 ⇒ 4 at the endpoint. JMI 2024 Q27.

### Q: Where does x/(1 + x tan x) attain its maximum?
y′ numerator 1 − x²sec²x = 0 ⇒ x = ±cos x; the maximum is at x = cos x. NIMCET 2025 Q29.

### Q: How do I locate extrema of |x+1|e^(−x²)?
Branch x < −1: f′ = e^(−x²)(2x²+2x−1) = 0 at (−1−√3)/2 ≈ −1.37 — a maxima in (−2, −1). NIMCET 2026 Q40.

### Q: Piecewise function — is the local max at the junction also global?
f(2) = 5 is a local max, but the −x³ branch → +∞ as x → −∞, so no global max exists. NIMCET 2024 Q42.

### Q: Highest value of 4x² − 4xy + y² on x² + y² = 25?
T = (2x−y)² ≤ 5·25 = 125 by Cauchy–Schwarz, attained on the circle. NIMCET 2022 Q19.

### Q: Rate of area growth of an equilateral triangle with side growing 2 cm/s at s = 10?
dA/dt = (√3/2)s·ds/dt = 10√3 cm²/s. JMI 2024 Q32.

### Q: Between two roots of eˣ sin x = 1, what about eˣ cos x = −1?
Rolle on g = e⁻ˣ − sin x: g′ = 0 is exactly eˣcos x = −1 ⇒ at least one root between. NIMCET 2023 Q30.

### Q: Assertion says minimum at 0 for tan x/x, Reason says f′(0) = 0 — correct explanation?
Both true (tan x/x > 1 near 0; even function ⇒ f′(0) = 0) but f′ = 0 alone doesn't prove a minimum, so R doesn't explain A. CUET 2026 Q29.

### Q: How will Rolle/MVT appear under the new NIMCET 2026 syllabus?
Verify hypotheses (continuity, differentiability, equal endpoint values for Rolle), then find c from f′(c) = 0 or the chord slope; quadratics give c = midpoint. Explicitly added for 2026 — Rolle-style root separation already appeared in 2023.

## Quick Revision Sheet

- Tangent slope f′(x₀); normal slope −1/f′(x₀); vertical tangent ⇔ dy/dx denominator 0.
- Parametric dy/dx = ẏ/ẋ; given point ⇒ common t from both coordinates.
- Angle: tan θ = |(m₁−m₂)/(1+m₁m₂)|; orthogonal ⇔ m₁m₂ = −1.
- f′ > 0 increasing, f′ < 0 decreasing; isolated zeros of f′ don't break monotonicity.
- Local max: f′ = 0, f″ < 0 (or + → − sign change); local min: f″ > 0 (or − → +).
- (x−a)ᵐ(x−b)ⁿ: interior critical point x = (mb+na)/(m+n).
- Absolute extrema on [a,b]: compare critical values + endpoint values.
- Inflection: concavity changes; f″ = 0 insufficient; cusp ≠ inflection.
- Global claims: check branch behaviour at ±∞; odd-degree polynomials are unbounded.
- max (ax+by)² on circle r² = (a²+b²)r²; max a sinθ+b cosθ = √(a²+b²).
- Rates: dA/dt = (dA/ds)(ds/dt); triangle (√3/2)s ṡ; circle 2πr ṙ; sphere 4πr² ṙ.
- Rolle: continuous [a,b], differentiable (a,b), f(a)=f(b) ⇒ f′(c)=0. MVT: f′(c) = chord slope. Quadratic ⇒ c = midpoint.
- Root separation: build g with g = 0 ⇔ equation A; then g′ = 0 ⇔ equation B (Rolle).