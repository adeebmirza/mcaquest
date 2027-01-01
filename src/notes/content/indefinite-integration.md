Indefinite integration is pattern-matching under time pressure: the digest holds 3 NIMCET, 2 CUET and 8 JMI questions, and NIMCET asked 18 indefinite-integration questions across 2017–2025. The appeared questions cluster into five templates — substitution, the "divide by the highest power" trick, f′/f → log, integration by parts (ILATE), and symmetry-based definite integrals that JMI files under this heading. Every template is mechanical once recognized. This note teaches each with full working, plus the standard-form table and the eˣ(f + f′) pattern that NIMCET loves to disguise.

## 1. Antiderivatives and the Standard Table

∫f(x)dx = F(x) + C means F′(x) = f(x). The **+C matters** — JMI distractors routinely omit it. Integration is differentiation run backwards, so drill the derivative table in reverse:

| Integrand | Antiderivative | Integrand | Antiderivative |
|---|---|---|---|
| xⁿ (n ≠ −1) | xⁿ⁺¹/(n+1) + C | 1/x | ln\|x\| + C |
| eˣ | eˣ + C | aˣ | aˣ/ln a + C |
| sin x | −cos x + C | cos x | sin x + C |
| sec²x | tan x + C | cosec²x | −cot x + C |
| sec x tan x | sec x + C | tan x | ln\|sec x\| + C |
| 1/(x²+a²) | (1/a)tan⁻¹(x/a) + C | 1/√(a²−x²) | sin⁻¹(x/a) + C |
| 1/(x√(x²−a²)) | (1/a)sec⁻¹(x/a) + C | 1/√(x²±a²) | ln\|x+√(x²±a²)\| + C |

**Verification habit:** differentiate your answer mentally — it should return the integrand. This catches sign errors (sin ↔ cos) in two seconds.

## 2. Substitution: Spot the Inner Function and Its Derivative

If the integrand contains g(x) and (a multiple of) g′(x), substitute u = g(x). The signal: **one part of the product is the derivative of another part's inside**.

**Example 1 (JMI 2024 Q22):** ∫x² sin x³ dx. The inside x³ has derivative 3x² — and x² is sitting right there. u = x³, du = 3x²dx:
∫x² sin x³ dx = (1/3)∫sin u du = **−(1/3)cos x³ + C**.

**Example 2 (JMI 2023 Q38):** A curve through (0, 1) satisfies y = ∫x²e^(x³)dx; write x as f(y).
- Substitute u = x³: y = (1/3)∫eᵘdu = e^(x³)/3 + C.
- Through (0, 1): 1 = 1/3 + C ⇒ C = 2/3. So 3y − 2 = e^(x³).
- Take ln: x³ = ln(3y − 2) ⇒ **x = ∛(ln(3y − 2))**.

> **Remember:** "Curve passes through (a, b)" is the instruction to pin down C. Integrate → substitute the point → solve for C → then rearrange as asked.

**Substitution checklist:** choose u = the inner/awkward part; compute du; rewrite EVERY x (including dx) in terms of u — a leftover x means the substitution was wrong; integrate; back-substitute.

```mermaid
flowchart TD
  A["Integrand with a composite part"] --> B["Pick u = inner function"]
  B --> C["Compute du = u'(x) dx"]
  C --> D{"All x replaced by u?"}
  D -->|yes| E["Integrate in u, add C"]
  D -->|no| F["Wrong u — try the other factor,<br/>or a different technique"]
  E --> G["Back-substitute u = g(x)"]
  G --> H["Check: differentiate the answer"]
```

## 3. The Highest-Power Trick: NIMCET's Favourite Disguise

When a root or fractional power contains a polynomial in x, **factor the highest power of x out of the bracket** — the integrand collapses into uⁿ form with u containing 1/x terms. This single trick solves both hard NIMCET/CUET questions in the digest.

**Example 3 (NIMCET 2022 Q27):** ∫(x² − 1)dx/(x³√(2x⁴ − 2x² + 1)).
- Pull x⁴ out of the root: √(2x⁴ − 2x² + 1) = x²√(2 − 2/x² + 1/x⁴).
- Integrand becomes (x² − 1)/(x⁵√(2 − 2/x² + 1/x⁴)).
- Let u = 2 − 2/x² + 1/x⁴. Then du = (4/x³ − 4/x⁵)dx = **4(x² − 1)/x⁵ dx** — exactly the numerator package.
- I = (1/4)∫u^(−1/2)du = (1/2)√u + C = **(1/2)√(2 − 2/x² + 1/x⁴) + C**.

**Example 4 (CUET 2024 Q43):** ∫(x⁵ − x)^(1/5)/x⁶ dx.
- (x⁵ − x)^(1/5) = x(1 − 1/x⁴)^(1/5), so the integrand is (1 − x⁻⁴)^(1/5)/x⁵.
- u = 1 − x⁻⁴ ⇒ du = 4x⁻⁵dx.
- I = (1/4)∫u^(1/5)du = (1/4)(5/6)u^(6/5) + C = **(5/24)(1 − 1/x⁴)^(6/5) + C**.

> **Trick:** The options themselves leak the substitution: if choices contain (1 − 1/x⁴) or (2 − 2/x² + 1/x⁴), that bracket IS your u. Differentiate one option mentally instead of integrating — matching du to the integrand confirms the answer in under a minute.

## 4. f′/f → log: the Free-Mark Pattern

∫f′(x)/f(x) dx = **ln|f(x)| + C**. Whenever the numerator is (a constant multiple of) the denominator's derivative, you're done.

**Example 5 (CUET 2025 Q33):** ∫(2x + 1)/(x² + x + 2) dx. d/dx(x² + x + 2) = 2x + 1 — exact match ⇒ **ln(x² + x + 2) + C**. (No absolute value needed: x² + x + 2 = (x+1/2)² + 7/4 > 0 always.)

If the numerator is only proportional, adjust the constant: ∫(4x+2)/(x²+x+2)dx = 2ln(x²+x+2) + C. If it's linear but NOT proportional, split into (proportional part) + (constant) and finish the constant part with tan⁻¹ after completing the square.

## 5. Integration by Parts and ILATE

**∫u dv = uv − ∫v du.** Choose u by **ILATE** priority: **I**nverse trig, **L**ogarithm, **A**lgebraic, **T**rig, **E**xponential — the earlier type is u (because it simplifies when differentiated), the later type is dv (because it's easy to integrate).

```mermaid
flowchart LR
  A["I: sin⁻¹x, tan⁻¹x"] --> B["L: ln x"]
  B --> C["A: x, x², polynomials"]
  C --> D["T: sin x, cos x"]
  D --> E["E: eˣ"]
```

**Example 6 (NIMCET 2023 Q22):** ∫f(x)dx = g(x); find ∫x⁵f(x³)dx.
- Substitute t = x³ (dt = 3x²dx): x⁵f(x³)dx = x³·f(x³)·x²dx = (1/3)t f(t)dt.
- By parts (u = t algebraic, dv = f(t)dt so v = g(t)): (1/3)[t·g(t) − ∫g(t)dt].
- Back to x: t·g(t) = x³g(x³), and (1/3)∫g(t)dt = (1/3)∫g(x³)·3x²dx = ∫x²g(x³)dx.
- Answer: **(1/3)x³g(x³) − ∫x²g(x³)dx + C**.

**Example 7 (NIMCET 2023 Q40):** ∫x sin x sec³x dx = (1/2)[f(x)sec²x + g(x)(tan x/x)] + C; find the relation between f and g.
- Rewrite: sin x sec³x = tan x sec²x, so I = ∫x·(tan x sec²x)dx.
- Parts: u = x, dv = tan x sec²x dx ⇒ v = tan²x/2 (since d(tan²x)/dx = 2 tan x sec²x).
- I = x tan²x/2 − (1/2)∫tan²x dx = x tan²x/2 − (1/2)(tan x − x).
- Use tan²x + 1 = sec²x: I = (1/2)[x sec²x − tan x] = (1/2)[x·sec²x + (−x)(tan x/x)].
- So f(x) = x, g(x) = −x ⇒ **f(x) + g(x) = 0**.

> **Trick:** dv doesn't have to be a basic form — any package you can integrate works. tan x sec²x integrates to tan²x/2 because it's h′·h with h = tan x. Spotting "function × its own derivative" inside dv is the advanced parts move.

**Worked example (ILATE in action):** ∫tan⁻¹x dx. Inverse trig beats the hidden algebraic 1, so u = tan⁻¹x, dv = dx ⇒ v = x:
∫tan⁻¹x dx = x tan⁻¹x − ∫x/(1+x²)dx = **x tan⁻¹x − (1/2)ln(1+x²) + C** (the leftover integral is f′/f with f = 1+x²). The same recipe with u = ln x gives ∫ln x dx = x ln x − x + C.

**Standard results worth memorizing:** ∫ln x dx = x ln x − x + C; ∫xeˣdx = (x−1)eˣ + C; ∫x sin x dx = sin x − x cos x + C.

## 6. The eˣ(f + f′) Pattern

**∫eˣ[f(x) + f′(x)]dx = eˣf(x) + C** — because (eˣf)′ = eˣ(f + f′). NIMCET disguises this by splitting f and f′ across terms.

**Worked example:** ∫eˣ(1/x − 1/x²)dx. Take f = 1/x ⇒ f′ = −1/x². The bracket is exactly f + f′ ⇒ answer **eˣ/x + C**.

**Worked example 2:** ∫eˣ(x + 1)/(x + 2)² dx. Write (x+1)/(x+2)² = 1/(x+2) − 1/(x+2)². With f = 1/(x+2), f′ = −1/(x+2)²: bracket = f + f′ ⇒ **eˣ/(x+2) + C**.

> **Trick:** See eˣ times a rational/trig bracket? Try to read the bracket as f + f′: pick f from the "simpler" term and check its derivative supplies the rest. Related: ∫e^(ax)[a f(x) + f′(x)]dx = e^(ax)f(x) + C.

## 7. Partial Fractions and Quadratic Denominators

For a proper rational function with a factorable denominator, split into simple pieces: 1/((x−a)(x−b)) = [1/(a−b)]·[1/(x−a) − 1/(x−b)] (a ≠ b), then integrate each to a log.

**Worked example:** ∫dx/(x² − 5x + 6) = ∫[1/(x−3) − 1/(x−2)]dx = ln|(x−3)/(x−2)| + C.

**Irreducible quadratic:** complete the square and use the standard forms.

**Worked example:** ∫dx/(x² + 2x + 5) = ∫dx/((x+1)² + 4) = **(1/2)tan⁻¹((x+1)/2) + C**.

**Linear-over-quadratic:** split numerator into (multiple of denominator's derivative) + constant — the first part gives log, the second gives tan⁻¹. This decomposition handles every ∫(px+q)/(ax²+bx+c)dx question.

```mermaid
flowchart TD
  A["Rational integrand"] --> B{"Top degree ≥ bottom degree?"}
  B -->|yes| C["Polynomial division first"]
  B -->|no| D{"Numerator = k·(denominator)'?"}
  D -->|yes| E["k·ln|denominator| + C"]
  D -->|no| F{"Denominator factors?"}
  F -->|yes| G["Partial fractions → logs"]
  F -->|no| H["Complete the square →<br/>tan⁻¹ / sin⁻¹ form"]
  C --> D
```

## 8. Definite-Integral PYQs Filed Under This Topic

JMI classifies several symmetry/definite questions here — know these moves too (full treatment in the Definite Integration note).

**Odd/even symmetry:** ∫₋ₐᵃ (odd) dx = 0; ∫₋ₐᵃ (even) dx = 2∫₀ᵃ.

**Example 8 (JMI 2022 Q34):** ∫₋₂² (2x³ + 2|x| + 1)/(x² + |x| + 1) dx. The 2x³-term is odd (denominator even) ⇒ contributes 0. The rest is even:
2∫₀² (2x + 1)/(x² + x + 1)dx = 2[ln(x² + x + 1)]₀² = 2 ln 7 ⇒ **2 logₑ7**. (Numerator = denominator's derivative — Section 4 again.)

**Example 9 (JMI 2022 Q35):** ∫₋π/2^π/2 ln((2 − sin x)/(2 + sin x))dx. Replace x → −x: the fraction inverts, so f(−x) = −f(x) — **odd** ⇒ integral **0**. No antiderivative exists in elementary form; symmetry is the ONLY route.

**Periodic functions:** ∫₀^(nT) f = n∫₀ᵀ f when f has period T.

**Example 10 (JMI 2023 Q37):** ∫₀^1000 e^(x−[x])dx. x − [x] = {x} has period 1 ⇒ 1000·∫₀¹eˣdx = **1000(e − 1)**.

**King property** ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx:

**Example 11 (JMI 2023 Q39):** ∫₀^π x sin⁴x cos⁴x dx. King (x → π − x leaves sin⁴cos⁴ unchanged): I = (π/2)∫₀^π sin⁴x cos⁴x dx. Now sin⁴x cos⁴x = sin⁴2x/16, and ∫₀^π sin⁴2x dx = 3π/8 (four quarter-waves of sin⁴, each 3π/16 over a π/2 stretch in u = 2x). So I = (π/2)(1/16)(3π/8) = **3π²/256**.

**Half-angle:** **Example 12 (JMI 2024 Q28):** ∫₀^π sin²x dx = ∫₀^π (1 − cos 2x)/2 dx = **π/2**. (Shortcut: average of sin² over full half-periods is 1/2, so the integral is (1/2)·length.)

**Area between curves:** **Example 13 (JMI 2024 Q30):** region between y² = 4x and y = x. Intersections: x² = 4x ⇒ x = 0, 4. Upper curve y = 2√x:
Area = ∫₀⁴(2√x − x)dx = (4/3)x^(3/2) − x²/2 evaluated = 32/3 − 8 = **8/3**.

## Shortcut Tricks & Exam Hacks

1. **Differentiate the options** when the integrand looks nasty — matching derivatives beats integrating (NIMCET 2022 Q27, CUET 2024 Q43).
2. **Root of a polynomial in x ⇒ pull out the highest power** so u contains 1/x terms; the leftover numerator always assembles into du.
3. **Numerator = denominator's derivative ⇒ ln|denominator|**, adjust constants if proportional.
4. **ILATE picks u in parts;** but any integrable package can be dv (tan x sec²x → tan²x/2).
5. **eˣ bracket ⇒ hunt for f + f′** ⇒ answer eˣf. Same with e^(ax): a·f + f′.
6. **Substitute t = x³ (or x²) when f(x³) appears** — convert x⁵ dx to (1/3)t·dt packages before parts.
7. **Symmetric limits: check odd FIRST.** Odd ⇒ 0 without any integration (log-ratio and x³ types). Even ⇒ 2∫₀ᵃ.
8. **Periodic integrand over many periods ⇒ n × one-period integral.** {x} has period 1.
9. **x·(symmetric trig) over [0, π] ⇒ King** replaces x by π/2.
10. **sin²/cos² over half-periods ⇒ half the interval length.** ∫₀^π sin² = π/2 instantly.
11. **Memorize:** ∫ln x = x ln x − x; ∫xeˣ = (x−1)eˣ; ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a); ∫dx/√(a²−x²) = sin⁻¹(x/a).
12. **Never forget +C** in indefinite answers and the absolute value in ln|x| — JMI's standard distractors.

## FAQ — PYQ Patterns

### Q: How do I integrate (x²−1)/(x³√(2x⁴−2x²+1))?
Factor x⁴ out of the root: integrand = (x²−1)/(x⁵√(2−2/x²+1/x⁴)); u = 2−2/x²+1/x⁴ gives du = 4(x²−1)/x⁵ dx ⇒ (1/2)√u + C. NIMCET 2022 Q27.

### Q: What about (x⁵−x)^(1/5)/x⁶?
Same trick: = (1−x⁻⁴)^(1/5)/x⁵; u = 1−x⁻⁴, du = 4x⁻⁵dx ⇒ (5/24)(1−1/x⁴)^(6/5) + C. CUET 2024 Q43.

### Q: Given ∫f = g, how do I express ∫x⁵f(x³)dx?
t = x³ ⇒ (1/3)∫t f(t)dt; parts ⇒ (1/3)x³g(x³) − ∫x²g(x³)dx + C. NIMCET 2023 Q22.

### Q: ∫x sin x sec³x dx in the form (1/2)[f sec²x + g(tan x/x)]?
Parts with dv = tan x sec²x dx (v = tan²x/2) gives (1/2)(x sec²x − tan x): f = x, g = −x ⇒ f + g = 0. NIMCET 2023 Q40.

### Q: How do I recognize the log pattern?
(2x+1)/(x²+x+2): numerator is exactly the denominator's derivative ⇒ ln(x²+x+2) + C. CUET 2025 Q33.

### Q: Simple substitution like ∫x² sin x³?
u = x³ ⇒ (1/3)∫sin u du = −(1/3)cos x³ + C. JMI 2024 Q22.

### Q: A curve defined by an integral passes through a point — how do I invert it?
Integrate (e^(x³)/3 + C), use (0,1) ⇒ C = 2/3, then x = ∛(ln(3y−2)). JMI 2023 Q38.

### Q: Symmetric-limit integrals with odd parts, like (2x³+2|x|+1)/(x²+|x|+1) on [−2,2]?
Odd part dies; even part doubles: 2∫₀²(2x+1)/(x²+x+1)dx = 2 ln 7. JMI 2022 Q34. And ln((2−sin x)/(2+sin x)) is odd ⇒ 0 (JMI 2022 Q35).

### Q: ∫₀^1000 e^(x−[x])dx with the floor function?
{x} is periodic with period 1 ⇒ 1000(e−1). JMI 2023 Q37.

### Q: ∫₀^π x sin⁴x cos⁴x dx?
King ⇒ (π/2)∫sin⁴cos⁴ = (π/2)(1/16)(3π/8) = 3π²/256. JMI 2023 Q39.

### Q: ∫₀^π sin²x dx quickly?
Half-angle, or "average 1/2 × length π" ⇒ π/2. JMI 2024 Q28.

### Q: Area between y² = 4x and y = x?
Intersect at 0 and 4; ∫₀⁴(2√x − x)dx = 32/3 − 8 = 8/3. JMI 2024 Q30.

## Quick Revision Sheet

- ∫xⁿ = xⁿ⁺¹/(n+1); ∫dx/x = ln|x|; ∫eˣ = eˣ; ∫sin = −cos; ∫cos = sin; ∫sec² = tan. Always +C.
- ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a); ∫dx/√(a²−x²) = sin⁻¹(x/a); ∫dx/√(x²±a²) = ln|x+√(x²±a²)|.
- Substitution: u = inner function, du must absorb every remaining x.
- Highest-power trick: √(polynomial) ⇒ factor x^(top power); u ends up in 1/x terms.
- f′/f ⇒ ln|f|; linear/quadratic ⇒ split into derivative-part + constant-part.
- Parts: ∫u dv = uv − ∫v du; ILATE order I-L-A-T-E for choosing u.
- ∫eˣ(f+f′) = eˣf; ∫e^(ax)(af+f′) = e^(ax)f.
- ∫ln x = x ln x − x; ∫xeˣ = (x−1)eˣ; ∫tan x = ln|sec x|.
- Partial fractions for factorable denominators; complete the square for irreducible ones.
- Odd over [−a,a] ⇒ 0; even ⇒ 2∫₀ᵃ; periodic over nT ⇒ n∫₀ᵀ.
- King: ∫₀ᵃ f(x) = ∫₀ᵃ f(a−x); kills x·(symmetric factor) on [0, π].
- ∫₀^π sin²x = π/2; sin² average = 1/2 over half-periods.
- Area between curves = ∫(upper − lower)dx between intersection points.