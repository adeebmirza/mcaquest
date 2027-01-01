Definite integration is where properties beat computation: the digest holds 8 NIMCET and 5 CUET past-year questions, and both syllabi explicitly include **area under and between curves**. The recurring champions are the King property ∫₀ᵃf(x)dx = ∫₀ᵃf(a−x)dx, odd/even symmetry, and recognizing an integrand as an exact derivative — several "impossible" integrals collapse to one line with them. This note covers every appeared pattern with full working, the standard definite values worth memorizing, and the complete area-between-curves method.

## 1. The Fundamental Theorem and the Property List

∫ₐᵇ f(x)dx = F(b) − F(a), where F′ = f. The value is a **number** — no +C, and the integration variable is a dummy (∫ₐᵇf(x)dx = ∫ₐᵇf(t)dt).

Core properties (each one has been tested):

| Property | Statement |
|---|---|
| Reversal | ∫ₐᵇ f = −∫ᵇₐ f |
| Additivity | ∫ₐᵇ f = ∫ₐᶜ f + ∫ᶜᵇ f (any c, even outside [a,b]) |
| King | ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx |
| Odd symmetry | f odd ⇒ ∫₋ₐᵃ f = 0 |
| Even symmetry | f even ⇒ ∫₋ₐᵃ f = 2∫₀ᵃ f |
| Periodic | f period T ⇒ ∫₀^(nT) f = n∫₀ᵀ f |
| Doubling | ∫₀^(2a) f = 2∫₀ᵃ f if f(2a−x) = f(x); 0 if f(2a−x) = −f(x) |

**Example 1 (NIMCET 2024 Q39):** Which statement is TRUE?
- "∫ₐᵇ x f(x)dx = x∫ₐᵇ f(x)dx" — false: x is the dummy integration variable, not a constant; it cannot be pulled out.
- "∫₀³ e^(x²)dx = ∫₀⁵ e^(x²)dx + ∫₅³ e^(x²)dx" — **true** by additivity with c = 5 (c outside [0,3] is allowed; ∫₅³ = −∫₃⁵ cancels the excess). This is the answer.
- "d/dx(∫ₐᵇ f(x)dx) = f(x)" — false: a definite integral with constant limits is a constant, so its derivative is **0**. (The FTC statement d/dx∫ₐˣ f(t)dt = f(x) needs a variable upper limit.)

> **Trap:** The three classic property traps are exactly these: pulling out the dummy variable, confusing constant-limit integrals with variable-limit ones, and forgetting additivity works for ANY intermediate c.

```mermaid
flowchart TD
  A["Definite integral to evaluate"] --> B{"Limits symmetric, −a to a?"}
  B -->|yes| C{"f(−x) = −f(x)?"}
  C -->|yes| D["Answer 0 — done"]
  C -->|"f(−x) = f(x)"| E["2∫₀ᵃ f"]
  B -->|no| F{"Limits sum to a special value<br/>(0 to a, or a+b structure)?"}
  F -->|yes| G["King: replace x by a+b−x,<br/>add the two forms"]
  F -->|no| H{"Integrand is an exact<br/>derivative or periodic?"}
  H -->|"exact derivative"| I["I = F(b) − F(a) directly"]
  H -->|periodic| J["n × integral over one period"]
  H -->|neither| K["Substitute / parts / half-angle,<br/>change limits with the variable"]
```

## 2. The King Property — the Highest-Yield Trick

**∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx.** Reflecting the interval doesn't change the area. Power moves: replace x by a+b−x, then **add the two forms** — if f(x) + f(a+b−x) simplifies (often to 1 or a constant), the integral falls out.

**Example 2 (CUET 2024 Q38):** If f(a+b−x) = f(x), then ∫ₐᵇ x f(x)dx = ?
I = ∫ₐᵇ (a+b−x)f(a+b−x)dx = ∫ₐᵇ (a+b−x)f(x)dx. Add to the original:
2I = (a+b)∫ₐᵇ f(x)dx ⇒ **I = ((a+b)/2)∫ₐᵇ f(x)dx**. The x-weight is replaced by the interval's midpoint — memorize this exact result.

**Example 3 (CUET 2024 Q44, items A and B):**
- A. ∫₀^(π/2) sin⁴x/(sin⁴x + cos⁴x)dx. King (x → π/2 − x) swaps sin ↔ cos: I = ∫(cos⁴x)/(sin⁴x + cos⁴x) dx. Adding: 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ **I = π/4**.
- B. ∫(π/6 to π/3) dx/(1 + √tan x). Limits sum to π/2; King gives I = ∫√tan x/(1 + √tan x)dx (since tan(π/2−x) = cot x). Adding: 2I = π/3 − π/6 = π/6 ⇒ **I = π/12**.

> **Remember:** The signature of a King question: a fraction whose denominator is symmetric (f(x) + f(a+b−x) form) — sinⁿ/(sinⁿ+cosⁿ), 1/(1+√tan x), aˣ/(aˣ+a^(a+b−x)). The answer is ALWAYS **half the interval length** when the two numerators add to the denominator. No integration whatsoever.

**Example 4 (CUET 2026 Q23):** I = ∫₀^(π/2) sin²x/(1 + sin x cos x)dx.
- King: sin² → cos², denominator unchanged (sin·cos is symmetric about π/4). Add: 2I = ∫₀^(π/2) dx/(1 + sin x cos x).
- Divide top and bottom by cos²x: 2I = ∫sec²x dx/(sec²x + tan x). Substitute u = tan x (limits 0 → ∞): 2I = ∫₀^∞ du/(u² + u + 1).
- Complete the square: (u + 1/2)² + 3/4 ⇒ 2I = (2/√3)[tan⁻¹((2u+1)/√3)]₀^∞ = (2/√3)(π/2 − π/6) = 2π/(3√3).
- **I = π/(3√3)**.

```mermaid
flowchart LR
  A["I = ∫ₐᵇ f(x)dx"] --> B["King: I = ∫ₐᵇ f(a+b−x)dx"]
  B --> C["Add: 2I = ∫ₐᵇ [f(x) + f(a+b−x)]dx"]
  C --> D{"Sum simplifies?"}
  D -->|"to a constant k"| E["I = k(b−a)/2"]
  D -->|"to 1 (fraction pair)"| F["I = (b−a)/2"]
  D -->|no| G["Try symmetry or another property"]
```

## 3. Odd/Even Symmetry and Parts on Symmetric Integrals

**Example 5 (CUET 2024 Q44, item D):** ∫₋₁¹ x¹⁰⁹cos⁸⁸x dx. x¹⁰⁹ is odd, cos⁸⁸x even ⇒ product **odd** ⇒ **0**. Odd × even = odd; check parity before anything else on symmetric limits.

**Example 6 (NIMCET 2023 Q10):** ∫(−π/3 to π/3) x sin x/cos²x dx.
- Parity: x odd, sin x odd, cos²x even ⇒ integrand **even** ⇒ I = 2∫₀^(π/3) x sin x/cos²x dx.
- Parts: u = x, dv = sin x/cos²x dx ⇒ v = sec x (d(sec x) = sec x tan x = sin x/cos²x).
- I = 2[x sec x]₀^(π/3) − 2∫₀^(π/3) sec x dx = 2(π/3)(2) − 2[ln|sec x + tan x|]₀^(π/3)
= 4π/3 − 2 ln(2 + √3).
- Since tan 75° = tan(5π/12) = 2 + √3, the answer is **4π/3 − 2 log tan(5π/12)** — matching the keyed option's disguise.

> **Trick:** Options in log-tan form hide ln(2+√3) = ln tan 75° and ln(√2+1) = ln tan 67.5°. Memorize ∫sec x dx = ln|sec x + tan x| and the values sec π/3 = 2, tan π/3 = √3.

## 4. Modulus Integrands: Simplify on the Interval First

Inside the integration range, resolve each |·| by sign — the integrand often becomes trivial.

**Example 7 (NIMCET 2022 Q14):** ∫ₐᵇ (|x−a| + |x−b|)dx with a < b.
On [a, b]: x − a ≥ 0 ⇒ |x−a| = x−a; x − b ≤ 0 ⇒ |x−b| = b−x. Sum = **b − a, a constant**!
∫ₐᵇ (b−a)dx = (b−a)(b−a) = **(b−a)²**.

> **Remember:** |x−a| + |x−b| is the sum of distances to a and b — constant (= b−a) between them. Geometric reading beats case-splitting. If the range extends beyond [a,b], split at a and b and integrate each linear piece.

## 5. Direct Evaluation: Substitution with Changed Limits, Parts, Half-Angles

When substituting u = g(x) in a definite integral, **change the limits to u-values** — never back-substitute.

**Example 8 (NIMCET 2026 Q37):** ∫₀^(π/4) dx/cos⁴x = ∫sec⁴x dx = ∫(1 + tan²x)sec²x dx. Let t = tan x: limits 0 → 1.
∫₀¹ (1 + t²)dt = 1 + 1/3 = **4/3**.

**Example 9 (CUET 2024 Q44, item C):** ∫₀¹ xeˣdx. Parts (u = x, dv = eˣdx): [xeˣ − eˣ]₀¹ = (e − e) − (0 − 1) = **1**.

**Standard values to memorize (they double as elimination anchors):**

| Integral | Value |
|---|---|
| ∫₀^(π/2) sinⁿx dx = ∫₀^(π/2) cosⁿx dx | Wallis: (n−1)/n · (n−3)/(n−2) · … (× π/2 if n even, × 1 if n odd) |
| ∫₀^(π/2) sin²x dx | π/4 |
| ∫₀^(π/2) sin⁴x dx | 3π/16 |
| ∫₀^(π/2) ln(sin x) dx = ∫₀^(π/2) ln(cos x) dx | −(π/2) ln 2 |
| ∫₀^(π/2) ln(tan x) dx | 0 |
| ∫₀^π sin²x dx | π/2 |
| ∫₀^(π/2) dx/(1 + tan x) | π/4 |

The ln sin value comes from King + doubling: I = ∫ln sin = ∫ln cos, so 2I = ∫ln(sin x cos x) = ∫ln(sin 2x) − (π/2)ln 2, and ∫₀^(π/2) ln sin 2x dx = I (substitute u = 2x and use symmetry) ⇒ I = −(π/2)ln 2. Know the result and the King-based derivation shape.

## 6. Functional-Equation Integrands: Solve for f First

If f satisfies an equation involving f(x) and f(1/x) (or f(a+b−x)), generate a second equation by substitution and solve the pair — then integrate the explicit f.

**Example 10 (NIMCET 2024 Q33):** c·f(x) + d·f(1/x) = |ln x| + 3 (c ≠ d); find ∫₁ᵉ f(x)dx.
- Replace x → 1/x: c·f(1/x) + d·f(x) = |ln x| + 3 (|ln(1/x)| = |ln x|).
- Eliminate f(1/x): multiply the first by c, the second by d, subtract: (c² − d²)f(x) = (c − d)(|ln x| + 3) ⇒ f(x) = (|ln x| + 3)/(c + d).
- On [1, e], ln x ≥ 0: ∫₁ᵉ (ln x + 3)dx = [x ln x − x + 3x]₁ᵉ = 3e − 2.
- Answer: (3e − 2)/(c + d) = **(c − d)(3e − 2)/(c² − d²)** (rationalized to match the options).

> **Trick:** ∫₁ᵉ ln x dx = 1 is worth memorizing ([x ln x − x]₁ᵉ = 0 − (−1)). Options here differ only in the linear combination of e — compute ∫(ln x + 3) carefully and match.

## 7. Recognize the Exact Derivative — Skip the Integration

If the integrand is literally d/dx of a recognizable quotient/product, the integral is just the boundary difference.

**Example 11 (NIMCET 2025 Q47):** ∫₀^(π/2) (1 + 2cos x)/(2 + cos x)² dx lies in which interval?
Notice d/dx[sin x/(2 + cos x)] = [cos x(2 + cos x) + sin²x]/(2 + cos x)² = **(2cos x + 1)/(2 + cos x)²** — exactly the integrand.
I = [sin x/(2 + cos x)]₀^(π/2) = 1/2 − 0 = 1/2 ∈ **(0, 1)**.

> **Trick:** A squared denominator (2 + cos x)² screams quotient rule. Guess F = (numerator-ish)/(2 + cos x) — usually sin x/(2 + cos x) — differentiate mentally, and if it matches, evaluate at the limits. "Lies in the interval" questions only need a rough value, so even bounding the integrand can eliminate options.

## 8. Inverse-Function Integrals

To integrate f⁻¹, either invert explicitly or use the area identity ∫ₐᵇ f(x)dx + ∫_{f(a)}^{f(b)} f⁻¹(y)dy = b·f(b) − a·f(a) (rectangle minus the area under f).

**Example 12 (NIMCET 2026 Q38):** f(x) = (x²−1)/(x²+1) on [0, ∞); find ∫₋₁¹ f⁻¹(y)dy.
- Invert: y(x²+1) = x²−1 ⇒ x² = (1+y)/(1−y) ⇒ f⁻¹(y) = √((1+y)/(1−y)).
- **Rationalize the numerator:** √((1+y)/(1−y)) = (1+y)/√(1−y²).
- Split: ∫₋₁¹ dy/√(1−y²) + ∫₋₁¹ y/√(1−y²)dy = [sin⁻¹y]₋₁¹ + 0 (second integrand odd) = π/2 − (−π/2) = **π**.

> **Trick:** The move √((1+y)/(1−y)) → (1+y)/√(1−y²) converts a scary root into sin⁻¹ plus an odd function. Whenever you see √((a+y)/(a−y)), multiply inside by (a+y)/(a+y).

## 9. Area Under and Between Curves — Explicit in N and C

**Method:** sketch → find intersections (set curves equal) → on each strip determine upper minus lower → integrate ∫(y_upper − y_lower)dx between consecutive intersection x-values. If curves cross inside the range, split there (or use symmetry).

```mermaid
flowchart TD
  A["Region between curves"] --> B["Solve f(x) = g(x) for intersections"]
  B --> C["Sketch: which curve is on top<br/>in each strip?"]
  C --> D{"Curves cross inside the range?"}
  D -->|yes| E["Split the integral at crossings,<br/>or use symmetry ×2"]
  D -->|no| F["Area = ∫(upper − lower)dx"]
  E --> F
  F --> G["Area is positive — take modulus<br/>of any negative piece"]
```

**Example 13 (CUET 2026 Q26):** Region {(x, y): x² ≤ y ≤ x}. Need x² ≤ x ⇒ x ∈ [0, 1]; upper y = x, lower y = x².
Area = ∫₀¹ (x − x²)dx = 1/2 − 1/3 = **1/6 sq. units**.

**Example 14 (CUET 2024 Q45):** Between y² = 4x and x² = 4y. Intersections: x⁴/16 = 4x ⇒ x = 0, 4 (points (0,0), (4,4)). Upper y = 2√x, lower y = x²/4:
Area = ∫₀⁴ (2√x − x²/4)dx = [4x^(3/2)/3 − x³/12]₀⁴ = 32/3 − 16/3 = **16/3 sq. units**.

> **Remember:** The two-parabola region y² = 4ax, x² = 4ay has area **16a²/3** — here a = 1 gives 16/3 directly. Similarly y² = 4ax vs line y = x encloses 8a²/3. These standing values turn area MCQs into identification.

**Example 15 (NIMCET 2025 Q49):** Area enclosed between y = sin x and y = cos x on [0, π/2].
They cross at π/4; cos > sin before, sin > cos after — mirror images. By symmetry:
Area = 2∫₀^(π/4)(cos x − sin x)dx = 2[sin x + cos x]₀^(π/4) = 2(√2 − 1) ⇒ **2(√2 − 1)**.

## Shortcut Tricks & Exam Hacks

1. **Symmetric limits ⇒ parity check first.** Odd ⇒ 0 (x¹⁰⁹cos⁸⁸x); even ⇒ 2∫₀ᵃ. Saves entire computations.
2. **King signature: symmetric-denominator fractions** (sinⁿ+cosⁿ, 1+√tan). Answer = half the interval length: π/4, π/12 without integrating.
3. **f(a+b−x) = f(x) ⇒ ∫ₐᵇ x f(x)dx = ((a+b)/2)∫ₐᵇ f(x)dx** — memorized result, one-line King proof.
4. **2I trick:** write I twice (original + King), add, integrate the constant.
5. **Modulus on [a,b]: |x−a|+|x−b| = b−a** (sum of distances) ⇒ integral (b−a)².
6. **Squared denominator ⇒ quotient-rule recognition:** (1+2cos x)/(2+cos x)² is d/dx[sin x/(2+cos x)] ⇒ 1/2.
7. **√((1+y)/(1−y)) = (1+y)/√(1−y²)** ⇒ sin⁻¹ + odd part ⇒ π over [−1,1].
8. **f(x), f(1/x) equation ⇒ substitute x → 1/x, solve the 2×2 system** for f, then integrate.
9. **Substitution in definite integrals: change limits**, never back-substitute (t = tan x: 0 → 1 for sec⁴ on [0, π/4]).
10. **Memorize:** ∫₀^(π/2) ln sin = −(π/2)ln 2; ∫₀^(π/2) ln tan = 0; ∫₁ᵉ ln x = 1; Wallis values 3π/16 (sin⁴), π/4 (sin²).
11. **Standing areas:** two parabolas 16a²/3; parabola-line y²=4ax vs y=x: 8a²/3; sin-cos on [0, π/2]: 2(√2−1); x vs x²: 1/6.
12. **ln(2+√3) = ln tan 75°** — options in log-tan form are disguise, not difficulty.
13. **Additivity holds for any c** — even outside [a,b]; and d/dx of a constant-limit integral is 0.

## FAQ — PYQ Patterns

### Q: Which definite-integral property statements are true in "which is TRUE" questions?
Additivity ∫₀³ = ∫₀⁵ + ∫₅³ is true for any split point; you cannot pull the dummy x out of ∫x f(x)dx; and a constant-limit integral differentiates to 0, not f(x). NIMCET 2024 Q39.

### Q: If f(a+b−x) = f(x), what is ∫ₐᵇ x f(x)dx?
((a+b)/2)∫ₐᵇ f(x)dx — King + add the two forms. CUET 2024 Q38.

### Q: How do I do sin⁴/(sin⁴+cos⁴) on [0, π/2] and 1/(1+√tan x) on [π/6, π/3]?
King pairs each with its complement; numerators add to the denominator ⇒ 2I = interval length ⇒ π/4 and π/12. CUET 2024 Q44 (A, B).

### Q: ∫₀^(π/2) sin²x/(1 + sin x cos x)dx?
King ⇒ 2I = ∫dx/(1+sin x cos x); u = tan x ⇒ ∫₀^∞ du/(u²+u+1) = 2π/(3√3) ⇒ I = π/(3√3). CUET 2026 Q23.

### Q: Odd functions on symmetric limits — like x¹⁰⁹cos⁸⁸x on [−1,1]?
Zero, immediately. CUET 2024 Q44 (D). Item C of the same question: ∫₀¹xeˣ = [xeˣ−eˣ]₀¹ = 1.

### Q: Even integrand x sin x/cos²x on [−π/3, π/3]?
Double the half-range, parts with v = sec x: 4π/3 − 2ln(2+√3) = 4π/3 − 2 log tan(5π/12). NIMCET 2023 Q10.

### Q: ∫ₐᵇ(|x−a| + |x−b|)dx?
On [a,b] the sum is the constant b−a ⇒ (b−a)². NIMCET 2022 Q14.

### Q: ∫₀^(π/4) sec⁴x dx?
(1+tan²x)sec²x with t = tan x, limits 0→1: ∫₀¹(1+t²)dt = 4/3. NIMCET 2026 Q37.

### Q: cf(x) + df(1/x) = |ln x| + 3 — how do I integrate f from 1 to e?
Substitute x → 1/x, solve the pair: f = (|ln x|+3)/(c+d); ∫₁ᵉ(ln x+3) = 3e−2 ⇒ (c−d)(3e−2)/(c²−d²). NIMCET 2024 Q33.

### Q: (1+2cos x)/(2+cos x)² on [0, π/2] — which interval contains the value?
It's the exact derivative of sin x/(2+cos x) ⇒ value 1/2 ∈ (0,1). NIMCET 2025 Q47.

### Q: How do I integrate an inverse function like f⁻¹ for f = (x²−1)/(x²+1)?
f⁻¹(y) = √((1+y)/(1−y)) = (1+y)/√(1−y²); over [−1,1] the odd part dies and sin⁻¹ gives π. NIMCET 2026 Q38.

### Q: Area between y = sin x and y = cos x on [0, π/2]?
Cross at π/4; symmetry ⇒ 2∫₀^(π/4)(cos−sin) = 2(√2−1). NIMCET 2025 Q49.

### Q: Area between y² = 4x and x² = 4y?
Intersections (0,0), (4,4); ∫₀⁴(2√x − x²/4)dx = 16/3 (standing value 16a²/3). CUET 2024 Q45.

### Q: Area of {(x,y): x² ≤ y ≤ x}?
Strip between x² and x on [0,1]: ∫₀¹(x−x²)dx = 1/6. CUET 2026 Q26.

## Quick Revision Sheet

- ∫ₐᵇ f = F(b) − F(a); dummy variable; no +C; ∫ₐᵇ = −∫ᵇₐ; additivity for any c.
- King: ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx; add the two forms; symmetric fractions ⇒ (b−a)/2.
- f(a+b−x)=f(x) ⇒ ∫x f = ((a+b)/2)∫f.
- Odd on [−a,a] ⇒ 0; even ⇒ 2∫₀ᵃ; odd×even = odd.
- Periodic T: ∫₀^(nT) = n∫₀ᵀ; ∫₀^(2a) f = 2∫₀ᵃ f if f(2a−x)=f(x).
- |x−a|+|x−b| = b−a on [a,b] ⇒ integral (b−a)².
- Substitution: change limits with the variable; sec⁴ ⇒ t = tan x.
- ∫sec x dx = ln|sec x + tan x|; ln(2+√3) = ln tan 75°.
- ∫₀^(π/2) sinⁿ = Wallis; sin²: π/4; sin⁴: 3π/16; ∫₀^π sin² = π/2.
- ∫₀^(π/2) ln sin = ∫₀^(π/2) ln cos = −(π/2)ln 2; ln tan ⇒ 0; ∫₁ᵉ ln x = 1.
- f(x), f(1/x) functional equation ⇒ substitute and solve for f.
- Squared denominator ⇒ check quotient-rule exact derivative.
- √((1+y)/(1−y)) = (1+y)/√(1−y²); ∫₋₁¹ dy/√(1−y²) = π.
- Area = ∫(upper − lower)dx between intersections; split at crossings.
- Standing areas: parabolas 16a²/3; y²=4ax vs y=x: 8a²/3; sin-cos [0,π/2]: 2(√2−1); x vs x²: 1/6.