Differentiation is the mechanical heart of calculus: NIMCET asked 24 differentiation questions across 2017–2025, and the digest here holds 3 NIMCET, 1 CUET and a striking 17 JMI questions — JMI's paper mixes one-line formula recall with genuinely clever implicit-differentiation problems, while NIMCET goes deep (inverse-function derivatives, logarithmic tricks). Master the four rules plus logarithmic differentiation and every question in this digest becomes routine. This note covers all of them, including the officially dropped NIMCET 2025 Leibniz-rule item (worth learning anyway — the concept is examinable).

## 1. The Derivative: Definition and the Standard Table

f′(x) = lim(h→0) [f(x+h) − f(x)]/h — the instantaneous rate of change, geometrically the **slope of the tangent**. Differentiability at a point requires the left and right difference-quotient limits to agree; differentiable ⇒ continuous (never the reverse).

Memorize cold:

| f(x) | f′(x) | f(x) | f′(x) |
|---|---|---|---|
| xⁿ | n·xⁿ⁻¹ | eˣ | eˣ |
| √x | 1/(2√x) | aˣ | aˣ ln a |
| 1/x | −1/x² | ln x | 1/x |
| sin x | cos x | cos x | −sin x |
| tan x | sec²x | cot x | −cosec²x |
| sec x | sec x tan x | cosec x | −cosec x cot x |
| constant | 0 | logₐx | 1/(x ln a) |

**Example 1 (JMI 2025 Q54):** d/dx(eˣ) = **eˣ** — the function that is its own derivative. The distractor x·eˣ⁻¹ is the power rule misapplied: eˣ is an exponential (variable in the exponent), not a power.

**Example 2 (JMI 2025 Q55):** second derivative of x³: first 3x², then **6x**. The n-th derivative pattern: dⁿ/dxⁿ(xⁿ) = n!, and one more derivative gives 0.

> **Trap:** Power rule (xⁿ)′ = nxⁿ⁻¹ needs a constant exponent; exponential rule (aˣ)′ = aˣ ln a needs a constant base. When BOTH vary (xˣ), neither applies — use logarithmic differentiation (Section 3).

## 2. The Four Rules: Sum, Product, Quotient, Chain

- **Sum:** (u ± v)′ = u′ ± v′.
- **Product:** (uv)′ = u′v + uv′. Three factors: (uvw)′ = u′vw + uv′w + uvw′.
- **Quotient:** (u/v)′ = (u′v − uv′)/v². ("Low d-high minus high d-low, over low squared.")
- **Chain:** d/dx f(g(x)) = f′(g(x))·g′(x) — differentiate the outer layer, keep the inner, multiply by the inner's derivative.

**Worked example (chain, twice nested):** y = sin³(2x) = [sin(2x)]³.
y′ = 3[sin 2x]²·cos 2x·2 = 6 sin²2x cos 2x. Three layers: cube → sine → 2x; peel each and multiply.

**Worked example (quotient):** y = (x² + 1)/(x² − 1).
y′ = [2x(x²−1) − (x²+1)2x]/(x²−1)² = −4x/(x²−1)².

```mermaid
flowchart LR
  A["y = sin³(2x)"] --> B["Outer: cube<br/>3·sin²(2x)"]
  B --> C["Middle: sine<br/>cos(2x)"]
  C --> D["Inner: 2x<br/>2"]
  D --> E["Multiply all:<br/>6 sin²2x cos 2x"]
```

**Choosing the technique — the decision that saves time:**

```mermaid
flowchart TD
  A["Look at the function"] --> B{How is y given?}
  B -->|"y = explicit formula"| C{Products, quotients,<br/>or compositions?}
  C -->|"nested functions"| D["Chain rule, peel layers"]
  C -->|"u·v or u/v"| E["Product / quotient rule"]
  B -->|"F(x, y) = 0 mixed together"| F["Implicit: differentiate both<br/>sides, collect dy/dx"]
  B -->|"x = x(t), y = y(t)"| G["Parametric:<br/>dy/dx = (dy/dt)/(dx/dt)"]
  B -->|"variable^variable or<br/>huge product of powers"| H["Take ln first, then<br/>differentiate"]
```

## 3. Logarithmic Differentiation: xˣ and Friends

When the variable sits in both base and exponent, or the function is a long product/quotient of powers, **take ln of both sides first**. ln turns powers into coefficients and products into sums.

**Example 3 (JMI 2025 Q65):** y = xˣ.
ln y = x ln x ⇒ y′/y = ln x + x·(1/x) = 1 + ln x ⇒ **y′ = xˣ(1 + ln x)**.

**Example 4 (JMI 2024 Q20):** xʸ·yˣ = 16; find dy/dx at (2, 2).
Take ln: y ln x + x ln y = ln 16. Differentiate:
y′ ln x + y/x + ln y + (x/y)y′ = 0.
At (2, 2): y′ ln 2 + 1 + ln 2 + y′ = 0 ⇒ y′(1 + ln 2) = −(1 + ln 2) ⇒ **dy/dx = −1**.

> **Trick:** At a symmetric point (x = y) on a symmetric curve, the answer is almost always −1 or 1 — the symmetry x ↔ y forces dy/dx = ±1 there. Compute to confirm the sign, but let symmetry pre-select your option.

Generalization worth knowing: for u(x)^v(x), y′ = u^v [v′ ln u + v·u′/u]. And for products like y = (x−1)²(x+1)³/(x+2)⁴, ln y = 2ln(x−1) + 3ln(x+1) − 4ln(x+2) differentiates in one clean line.

```mermaid
flowchart TD
  A["y = xˣ or xʸyˣ = c"] --> B["Take ln of both sides"]
  B --> C["Powers become products:<br/>ln y = x ln x"]
  C --> D["Differentiate implicitly:<br/>y'/y = 1 + ln x"]
  D --> E["Multiply back by y:<br/>y' = xˣ(1 + ln x)"]
```

## 4. Implicit Differentiation: When x and y Are Tangled

Differentiate both sides with respect to x, treating y as a function of x (every y-term picks up a y′ by the chain rule), then solve for y′.

**Example 5 (NIMCET 2022 Q3):** xᵐyⁿ = (x + y)ᵐ⁺ⁿ. Find dy/dx.
Take ln: m ln x + n ln y = (m+n) ln(x+y). Differentiate:
m/x + (n/y)y′ = (m+n)(1 + y′)/(x + y).
Collect y′ terms: y′[n/y − (m+n)/(x+y)] = (m+n)/(x+y) − m/x.
Simplify each bracket: left = (nx − my)/(y(x+y)), right = (nx − my)/(x(x+y)).
Cancel the common factor (nx − my): **dy/dx = y/x**.

> **Remember:** xᵐyⁿ = (x+y)ᵐ⁺ⁿ ⇒ dy/dx = y/x is a standing result — NIMCET recycles this family. The log-first route avoids expanding (x+y)ᵐ⁺ⁿ entirely.

**Example 6 (JMI 2024 Q19):** sec((x − y)/(x + y)) = a. Find dy/dx.
Don't differentiate blindly — **read the equation**. sec(θ) = a constant forces θ = (x−y)/(x+y) to be a constant, say k. Then x − y = k(x + y) ⇒ y = x(1−k)/(1+k) = cx, a straight line through the origin. So dy/dx = c = **y/x**.

> **Trick:** Any equation of the form F((x−y)/(x+y)) = constant, or F(y/x) = constant, describes lines through the origin ⇒ dy/dx = y/x instantly. Recognizing the structure beats a page of chain rule.

## 5. Parametric Differentiation

If x = x(t), y = y(t): **dy/dx = (dy/dt)/(dx/dt)** (dx/dt ≠ 0). For the second derivative, differentiate dy/dx with respect to t and divide by dx/dt again — never just (d²y/dt²)/(d²x/dt²).

**Worked example:** x = a cos t, y = a sin t (circle). dy/dx = (a cos t)/(−a sin t) = −cot t. At t = π/4 the slope is −1, matching the radius-slope +1 (tangent ⊥ radius).

**Worked example 2:** x = t², y = t³ ⇒ dy/dx = 3t²/2t = 3t/2. Second derivative: d/dt(3t/2)/(dx/dt) = (3/2)/(2t) = 3/(4t).

Eliminating the parameter sometimes helps: x = t², y = t³ gives y² = x³, differentiable implicitly — use whichever route is shorter. (NIMCET's parametric tangent/normal problems are covered fully in the Application of Derivatives note.)

## 6. Derivative of an Inverse Function

If f is one-one and differentiable with f(a) = b, then **(f⁻¹)′(b) = 1/f′(a)**. You need the point a where f(a) = b — often found by inspection or by simplifying f first.

**Example 7 (NIMCET 2026 Q42):** f(x) = (3x² + 4x + 1)/(x² + 3x + 2) on [0, ∞); find (f⁻¹)′(2).
- **Factor and cancel:** f(x) = (3x+1)(x+1)/((x+1)(x+2)) = (3x+1)/(x+2).
- Solve f(x) = 2: 3x + 1 = 2x + 4 ⇒ x = 3. So b = 2 corresponds to a = 3.
- f′(x) = [3(x+2) − (3x+1)]/(x+2)² = 5/(x+2)² ⇒ f′(3) = 5/25 = 1/5.
- (f⁻¹)′(2) = 1/(1/5) = **5**.

> **Trick:** Always simplify a rational f before inverting — the cancelled form (3x+1)/(x+2) is trivially one-one on [0, ∞) and easy to solve. Factoring quadratics first is the whole game in this question.

## 7. Inverse Trigonometric Derivatives — the Sign Table

CUET tests these as direct matching. Memorize the pairing: each function and its "co-" partner have opposite signs.

| f(x) | f′(x) | f(x) | f′(x) |
|---|---|---|---|
| sin⁻¹x | 1/√(1−x²) | cos⁻¹x | −1/√(1−x²) |
| tan⁻¹x | 1/(1+x²) | cot⁻¹x | −1/(1+x²) |
| sec⁻¹x | 1/(\|x\|√(x²−1)) | cosec⁻¹x | −1/(\|x\|√(x²−1)) |

**Example 8 (CUET 2026 Q40):** Match: d/dx(cos⁻¹x) = −1/√(1−x²) (III); d/dx(cot⁻¹x) = −1/(1+x²) (I); d/dx(cosec⁻¹x) = −1/(|x|√(x²−1)) (IV); d/dx(sec⁻¹x) = 1/(|x|√(x²−1)) (II). Answer: **A-III, B-I, C-IV, D-II**.

> **Remember:** sin⁻¹, tan⁻¹, sec⁻¹ are increasing ⇒ positive derivatives; their co-partners decreasing ⇒ negative. The |x| in sec⁻¹/cosec⁻¹ is essential — don't drop it. Chain-rule versions: d/dx sin⁻¹(u) = u′/√(1−u²), etc.

## 8. Higher Derivatives, Inflection Points, and Corners

**Second derivative** f″ measures concavity: f″ > 0 concave up, f″ < 0 concave down. A **point of inflection** is where concavity actually changes — f″ = 0 is necessary-looking but you must verify a **sign change** of f″.

**Example 9 (JMI 2023 Q36):** f(x) = 3x⁴ − 4x³. f′ = 12x³ − 12x², f″ = 36x² − 24x = 12x(3x − 2). Zeros at x = 0 and x = 2/3; f″ changes sign at both (negative between them, positive outside). So inflection points at **x = 0 and x = 2/3**.

> **Trap:** f″(a) = 0 alone does not prove inflection: for f = x⁴, f″(0) = 0 but f″ = 12x² ≥ 0 on both sides — no concavity change, no inflection. Always test the sign on both sides.

**Example 10 (JMI 2025 Q42):** f(x) = |x| is **continuous everywhere but not differentiable at x = 0**: the difference quotient is +1 from the right, −1 from the left — a corner. This is the canonical counterexample to "continuous ⇒ differentiable".

## 9. Differentiating an Integral: Leibniz Rule

d/dx ∫(from u(x) to v(x)) f(t) dt = **f(v(x))·v′(x) − f(u(x))·u′(x)**. Plug the limits into the integrand, multiply by each limit's derivative, subtract.

**Example 11 (NIMCET 2025 Q13 — officially DROPPED):** the paper asked for d/dx ∫(from sin x² to 2 sin x) e^(t²) dt "at t = π". The stem is ill-posed (differentiating in x but evaluating at the integration variable t), so NIMCET dropped it and awarded full marks to everyone. The intended skill is Leibniz: the derivative would be e^(4sin²x)·2cos x − e^(sin²x²)·2x cos x. Learn the rule — a well-posed version is fair game in future papers.

**Clean worked example:** d/dx ∫(from x to x²) sin t dt = sin(x²)·2x − sin x. (Check directly: the integral is cos x − cos x², whose derivative is −sin x + 2x sin x². ✓)

## 10. JMI 2025 One-Liners: Free Marks Across Calculus

JMI's 2025 paper bundled definition-level recall from neighbouring calculus topics. Every one of these is a 10-second mark:

| Question | Fact | Answer |
|---|---|---|
| JMI 2025 Q52 | lim(x→0) sin x/x | 1 (standard limit) |
| JMI 2025 Q53 | Continuity at a needs f(a) defined, limit exists, limit = f(a) | All of the above |
| JMI 2025 Q56 | Increasing function ⇒ derivative | Positive (≥ 0 strictly) |
| JMI 2025 Q67 | f = x³ − 3x: f′ = 3x² − 3 changes sign at ±1 | Increasing on some intervals, decreasing on others |
| JMI 2025 Q43 | Area under a curve between two points | Integration (definite integral) |
| JMI 2025 Q57 | ∫eˣ dx | eˣ + C |
| JMI 2025 Q58 | ∫dx/x | ln\|x\| + C |
| JMI 2025 Q68 | ∫cos x dx | sin x + C |
| JMI 2025 Q59 | ∫₀² x² dx = [x³/3]₀² | 8/3 |
| JMI 2025 Q60 | Area under y = x² from 0 to 1 | 1/3 |

> **Trick:** JMI repeats this recall tier every year. Drill the derivative/integral tables until they're reflexes; the +C and the absolute value in ln|x| are the usual distractor hooks. Full methods live in the Limits, Continuity, and Integration notes.

## Shortcut Tricks & Exam Hacks

1. **Variable^variable ⇒ ln first.** xˣ ⇒ xˣ(1 + ln x); at symmetric points on symmetric curves expect dy/dx = −1.
2. **xᵐyⁿ = (x+y)ᵐ⁺ⁿ ⇒ dy/dx = y/x** — standing result, log-first proof in one line.
3. **F(y/x) = constant or F((x−y)/(x+y)) = constant ⇒ y = cx ⇒ dy/dx = y/x.** Read structure before differentiating.
4. **Inverse derivative: (f⁻¹)′(b) = 1/f′(a)** where f(a) = b. Simplify/factor f first; find a by solving f(x) = b.
5. **Parametric: dy/dx = ẏ/ẋ.** For d²y/dx², differentiate the slope w.r.t. t and divide by ẋ again.
6. **ITF signs:** sin⁻¹/tan⁻¹/sec⁻¹ positive, co-partners negative; sec⁻¹/cosec⁻¹ carry |x|.
7. **Chain rule: count layers first.** sin³2x has 3 layers → 3 factors. Write the skeleton, then fill.
8. **Inflection ⇒ sign change of f″**, not just f″ = 0 (x⁴ trap).
9. **Leibniz:** f(upper)·upper′ − f(lower)·lower′. Constants contribute 0.
10. **Long products of powers:** ln y turns them into sums — differentiate term by term, multiply back by y.
11. **Elimination:** at a point where the curve is symmetric in x, y, options other than ±1 are usually dead; for |x|-type functions "differentiable everywhere" is always the false claim.

## FAQ — PYQ Patterns

### Q: How do I differentiate xᵐyⁿ = (x+y)ᵐ⁺ⁿ?
Log both sides, differentiate, collect y′: the factor (nx − my) cancels and dy/dx = y/x. NIMCET 2022 Q3.

### Q: How do I find (f⁻¹)′(2) for a rational function?
Cancel common factors, solve f(x) = 2 (x = 3), compute f′(3) = 1/5, invert: 5. NIMCET 2026 Q42.

### Q: What are the derivatives of cos⁻¹x, cot⁻¹x, cosec⁻¹x, sec⁻¹x?
−1/√(1−x²), −1/(1+x²), −1/(|x|√(x²−1)), +1/(|x|√(x²−1)). CUET 2026 Q40 (matching).

### Q: How do I differentiate xˣ?
ln y = x ln x ⇒ y′ = xˣ(1 + ln x). JMI 2025 Q65.

### Q: xʸ·yˣ = 16 — dy/dx at (2,2)?
Log-differentiate: y′ ln x + y/x + ln y + (x/y)y′ = 0; at (2,2) everything collapses to y′ = −1. JMI 2024 Q20.

### Q: sec((x−y)/(x+y)) = a — do I really chain-rule through sec?
No: the equation forces (x−y)/(x+y) constant, so y = cx and dy/dx = y/x. JMI 2024 Q19.

### Q: How do I find inflection points of 3x⁴ − 4x³?
f″ = 12x(3x−2); sign changes at both zeros ⇒ inflections at x = 0 and x = 2/3. JMI 2023 Q36.

### Q: Is |x| differentiable at 0?
No — left slope −1, right slope +1 (corner) — but it is continuous everywhere. JMI 2025 Q42.

### Q: What was the dropped NIMCET 2025 differentiation question about?
Leibniz rule for d/dx of an integral with variable limits; the stem mixed up x and t, so it was dropped with full marks for all. Still learn: f(v)v′ − f(u)u′. NIMCET 2025 Q13.

### Q: What one-line calculus facts does JMI recycle?
d/dx eˣ = eˣ (Q54); d²/dx² x³ = 6x (Q55); sin x/x → 1 (Q52); continuity needs all three conditions (Q53); increasing ⇒ f′ positive (Q56); x³ − 3x changes monotonicity at ±1 (Q67); area = integration (Q43); ∫eˣ = eˣ+C, ∫dx/x = ln|x|+C, ∫cos x = sin x+C (Q57, Q58, Q68); ∫₀²x² = 8/3, area under x² on [0,1] = 1/3 (Q59, Q60). All JMI 2025.

## Quick Revision Sheet

- f′(x) = lim(h→0)[f(x+h)−f(x)]/h; differentiable ⇒ continuous, not conversely (|x| at 0).
- (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v²; chain: outer′ × inner′.
- xⁿ → nxⁿ⁻¹; eˣ → eˣ; aˣ → aˣ ln a; ln x → 1/x; sin → cos; cos → −sin; tan → sec².
- xˣ → xˣ(1 + ln x); u^v → u^v(v′ ln u + vu′/u).
- xᵐyⁿ = (x+y)ᵐ⁺ⁿ ⇒ y′ = y/x; F(y/x) = const ⇒ y′ = y/x.
- Parametric: dy/dx = (dy/dt)/(dx/dt); d²y/dx² = [d/dt(dy/dx)]/(dx/dt).
- (f⁻¹)′(b) = 1/f′(a) where f(a) = b.
- sin⁻¹: 1/√(1−x²); tan⁻¹: 1/(1+x²); sec⁻¹: 1/(|x|√(x²−1)); co-partners negative.
- Inflection: f″ changes sign (f″ = 0 alone insufficient — x⁴).
- Leibniz: d/dx ∫ᵤᵛ f(t)dt = f(v)v′ − f(u)u′.
- Second derivative of x³ is 6x; n-th derivative of xⁿ is n!.
- Increasing ⇒ f′ ≥ 0; f′ > 0 ⇒ strictly increasing.