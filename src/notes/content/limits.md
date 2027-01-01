Limits are the entry gate to all of calculus, and NIMCET treats them as a guaranteed scorer: the digest holds 11 NIMCET, 5 CUET and 2 JMI past-year questions, and NIMCET asked 22 limit questions across 2017–2025. Almost every one of them falls into a small set of templates — a standard limit in disguise, a 1^∞ form, a Taylor-expansion cancellation, or a limit at infinity. Learn the templates below and most questions finish in under a minute, which matters enormously in NIMCET's 70-minute math section. This note covers every pattern that has actually appeared, including the sum-asymptotics and nested-radical questions that separate toppers from the rest.

## 1. What a Limit Is — and the First Move Always

**lim(x→a) f(x)** asks: what value does f(x) approach as x gets arbitrarily close to a (from both sides)? The value f(a) itself is irrelevant — the limit can exist even when f(a) is undefined. The limit exists only when the **left-hand limit (LHL)** and **right-hand limit (RHL)** both exist and are equal.

**First move: substitute x = a.** If you get a finite number and the function is built from continuous pieces, that IS the limit. A shocking number of exam options are eliminated this way.

**Example 1 (JMI 2024 Q18):** lim(x→0) x·tan x / cot x. Rewrite: x·tan x·tan x = x·tan²x. As x → 0 this is 0·0 = **0**. No indeterminate form at all — the cot x in the denominator fooled students into expecting trouble.

**Example 2 (NIMCET 2022 Q29):** Which statement is NOT true? Check each by substitution or growth:
- lim(x→∞) x/eˣ = 0 — true, exponentials beat polynomials.
- lim(x→0⁺) 1/(x·e^(1/x)) = 0 — true: e^(1/x) explodes far faster than x shrinks (substitute u = 1/x → ∞: the expression is u/eᵘ → 0).
- lim(x→0⁺) sin x/(1 + 2x) = 0/1 = 0 — true.
- lim(x→0⁺) cos x/(1 + 2x) = 1/1 = **1 ≠ 0** — this is the false statement, hence the answer.

> **Trick:** In "which is NOT true" limit questions, substitute directly into every option first. Three options usually evaluate instantly; only the genuinely indeterminate ones need work.

## 2. Algebraic 0/0 Forms: Factor, Cancel, or Use the Power Rule

When substitution gives **0/0**, the factor (x − a) is hiding in both numerator and denominator. Cancel it.

**The power rule (memorize):** lim(x→a) (xⁿ − aⁿ)/(x − a) = **n·aⁿ⁻¹**. This is just the derivative of xⁿ at a, and it works for fractional and negative n too.

**Example 3 (NIMCET 2023 Q23):** lim(x→1) (x⁴ − 1)/(x − 1) = lim(x→k) (x³ − k³)/(x² − k²); find k.
- LHS by the power rule: 4·1³ = 4.
- RHS: divide top and bottom by (x − k): (x³ − k³)/(x − k) → 3k² and (x² − k²)/(x − k) → 2k, so the ratio is 3k²/2k = 3k/2.
- 3k/2 = 4 ⇒ **k = 8/3**.

> **Trap:** The printed paper shows the RHS numerator as (x³ − k²); the official solution uses (x³ − k³), which is the only version giving a 0/0 form and the keyed answer 8/3. Treat it as a transcription error and solve with k³ — the method (power rule on top and bottom) is what's being tested.

**Absolute values: split by sign.** Near the point, replace |expression| by +expression or −expression depending on the side.

**Example 4 (NIMCET 2023 Q50):** lim(x→−1) (x² − 1)/(|x| − 1). Near x = −1, x is negative so |x| = −x:
f(x) = (x − 1)(x + 1)/(−x − 1) = (x − 1)(x + 1)/(−(x + 1)) = −(x − 1) = 1 − x → **2**.

**Rationalize when roots appear:** multiply by the conjugate. For [√(1 + t) − 1]/t, multiplying by √(1+t) + 1 gives t/(t(√(1+t)+1)) → 1/2.

```mermaid
flowchart TD
  A["Substitute x = a"] --> B{What do you get?}
  B -->|"finite value"| C["That is the limit — done"]
  B -->|"0/0 or ∞/∞"| D{Which family?}
  B -->|"1^∞ form"| E["Answer = e^lim g·(f−1)"]
  D -->|"polynomials / roots"| F["Factor, cancel, rationalise,<br/>or power rule naⁿ⁻¹"]
  D -->|"sin, cos, tan, eˣ, log"| G["Standard limits or<br/>series expansions"]
  F --> H{Still 0/0?}
  G --> H
  H -->|yes| I["L'Hôpital: differentiate<br/>numerator and denominator"]
  H -->|no| C
```

## 3. Trigonometric Limits and the Sandwich Theorem

The core standard limits (x in **radians**, always):

| Limit | Value | Small-x approximation |
|---|---|---|
| sin x / x | 1 | sin x ≈ x − x³/6 |
| tan x / x | 1 | tan x ≈ x + x³/3 |
| (1 − cos x)/x² | 1/2 | 1 − cos x ≈ x²/2 |
| sin⁻¹x / x | 1 | sin⁻¹x ≈ x |
| tan⁻¹x / x | 1 | tan⁻¹x ≈ x |

**Example 5 (CUET 2024 Q39):** lim(x→0) √(1 − cos 2x)/x. Use 1 − cos 2x = 2sin²x:
√(2sin²x)/x = √2·(sin x/x) → **√2**.

> **Trap:** Strictly, √(sin²x) = |sin x|, so the two-sided limit is +√2 from the right and −√2 from the left. The exam intends the right-hand value √2 (the keyed answer). If a future question offers "does not exist" alongside √2 for this exact form, check whether x→0⁺ is specified.

**Example 6 (NIMCET 2026 Q39):** lim(x→0) |x|·ln(1 + |sin 2x|)/(x²(|x| + 3)).
As x → 0: ln(1 + |sin 2x|) ≈ |sin 2x| ≈ 2|x|. So the expression ≈ |x|·2|x|/(x²·3) = 2|x|²/(3x²) = **2/3**, identical from both sides — the limit exists and equals 2/3. The absolute values are harmless because |x|² = x².

**Sandwich (squeeze) theorem:** if g(x) ≤ f(x) ≤ h(x) near a and g, h both → L, then f → L. Classic use: x·sin(1/x) is squeezed between −|x| and |x|, so it → 0 even though sin(1/x) has no limit. This is the engine behind every "x^α sin(1/x^β)" continuity question.

## 4. Exponential and Logarithmic Limits

Memorize these three (they generate most exp/log PYQs):

- lim(x→0) (aˣ − 1)/x = **ln a** (so (eˣ − 1)/x → 1)
- lim(x→0) ln(1 + x)/x = **1**
- lim(x→0) ((1 + x)^(1/x)) = **e**

**Example 7 (NIMCET 2025 Q21):** lim(x→∞) −(x + 1)(e^(1/(x+1)) − 1). Substitute u = 1/(x + 1) → 0: the expression is −(eᵘ − 1)/u → **−1**. Whenever you see e^(small) − 1, replace it by (small).

**Example 8 (NIMCET 2023 Q8):** lim(x→0) (6ˣ − 3ˣ − 2ˣ + 1)/(ln 9·(1 − cos x)).
- Factor the numerator: 6ˣ − 3ˣ − 2ˣ + 1 = (3ˣ − 1)(2ˣ − 1) ≈ (x ln 3)(x ln 2) = x² ln 3 ln 2.
- Denominator: ln 9·(1 − cos x) = 2 ln 3·(x²/2) = x² ln 3.
- Ratio → **ln 2**. Spotting the factorization (aˣ − 1)(bˣ − 1) pattern saves a full L'Hôpital cycle.

**Example 9 (CUET 2024 Q40):** Match each f with the f(0) that makes it continuous — i.e., compute each limit at 0:
- A. ln(1 + 4x)/x → **4** (III), since ln(1+4x) ≈ 4x.
- B. (ln(4 + x) − ln 4)/x = ln(1 + x/4)/x → **1/4** (I).
- C. x/sin x → **1** (II).
- D. (1 − cos³x)/(x sin 2x): factor 1 − cos³x = (1 − cos x)(1 + cos x + cos²x) ≈ (x²/2)(3); denominator ≈ 2x²; ratio → **3/4** (IV).
Answer: A-III, B-I, C-II, D-IV.

> **Remember:** "Find f(0) for continuity" is just a limit question wearing a costume. Compute lim(x→0) f(x); that value is f(0).

## 5. The 1^∞ Form — the Single Highest-Yield Template

If f(x) → 1 and g(x) → ∞, then f(x)^g(x) is indeterminate (1^∞). The universal formula:

**lim f(x)^g(x) = e^[ lim g(x)·(f(x) − 1) ]**

Why it works: f^g = e^(g·ln f), and ln f = ln(1 + (f−1)) ≈ f − 1 when f → 1. So only the exponent g·(f−1) needs computing.

```mermaid
flowchart LR
  A["Check: base → 1,<br/>exponent → ∞"] --> B["Compute L = lim g(x)·(f(x) − 1)"]
  B --> C["Answer = e^L"]
  C --> D["Sanity: L > 0 → answer > 1,<br/>L < 0 → answer < 1"]
```

**Example 10 (CUET 2025 Q31):** lim(x→∞) (1 + 2/(3x))ˣ. Here g·(f−1) = x·2/(3x) = 2/3, so the answer is **e^(2/3)**.

**Example 11 (CUET 2025 Q35):** The matching question is four copies of one rule — (1 + kt)^(1/t) → e^k and (1 + k/x)^(mx) → e^(km):
- A. (1 + 2x)^(1/x) → e² (II)
- B. (1 + 1/x)ˣ → e (III)
- C. (1 + 5x)^(1/x) → e⁵ (IV)
- D. (1 + 3/x)^(2x) → e^(3·2) = e⁶ (I)

**Example 12 (JMI 2023 Q23):** lim(x→∞) ((x − 3)/(x + 2))ˣ. Force the base into 1 + something: (x−3)/(x+2) = 1 − 5/(x+2). Then g·(f−1) = x·(−5/(x+2)) → −5, so the answer is **e⁻⁵**.

> **Trick:** For ((x + a)/(x + b))ˣ as x → ∞, the answer is instantly **e^(a−b)**. Here a = −3, b = 2 ⇒ e⁻⁵. Ten seconds, no writing.

**Example 13 (NIMCET 2024 Q3):** lim(x→0) [(1ˣ + 2ˣ + 3ˣ + 4ˣ)/4]^(1/x).
Base → (1+1+1+1)/4 = 1, exponent → ∞: a 1^∞ form.
L = lim [(1ˣ + 2ˣ + 3ˣ + 4ˣ − 4)/4]/x = (ln 1 + ln 2 + ln 3 + ln 4)/4 = ln 24/4, using (aˣ−1)/x → ln a term by term. Answer: e^(ln 24/4) = 24^(1/4) = **4!^(1/4)**.

> **Remember:** The general fact: lim(x→0) [(a₁ˣ + a₂ˣ + … + aₙˣ)/n]^(1/x) = **(a₁a₂…aₙ)^(1/n)** — the geometric mean. NIMCET loves this; recognize it and answer without any computation.

## 6. Series Expansions — the Topper's Weapon

When standard limits need two or three L'Hôpital rounds, expansions finish in one line. Memorize:

| Function | Expansion near 0 |
|---|---|
| eˣ | 1 + x + x²/2 + x³/6 + … |
| e⁻ˣ | 1 − x + x²/2 − x³/6 + … |
| sin x | x − x³/6 + x⁵/120 − … |
| cos x | 1 − x²/2 + x⁴/24 − … |
| ln(1 + x) | x − x²/2 + x³/3 − … |
| (1 + x)ⁿ | 1 + nx + n(n−1)x²/2 + … |
| tan x | x + x³/3 + 2x⁵/15 + … |

**Example 14 (NIMCET 2024 Q18):** lim(x→0) (eˣ − e⁻ˣ − 2x)/(1 − cos x).
Numerator: (1 + x + x²/2 + x³/6) − (1 − x + x²/2 − x³/6) − 2x = x³/3 + …
Denominator: x²/2 − …
Ratio ≈ (x³/3)/(x²/2) = 2x/3 → **0**. The numerator vanishes to order 3 but the denominator only to order 2 — the higher-order zero on top wins.

**Example 15 (NIMCET 2026 Q34):** lim(x→0) (x² + 2cos x − 2)/(x sin³x).
Numerator: x² + 2(1 − x²/2 + x⁴/24 − …) − 2 = x⁴/12 + … Denominator: x·(x − …)³ ≈ x⁴. Limit = **1/12**.

**Example 16 (CUET 2026 Q35):** lim(y→0) [√(1 + √(1 + y⁴)) − √2]/y⁴.
Work outward: √(1 + y⁴) ≈ 1 + y⁴/2, so the outer root is √(2 + y⁴/2) = √2·√(1 + y⁴/4) ≈ √2(1 + y⁴/8). Numerator ≈ (√2/8)y⁴, limit = √2/8 = **1/(4√2)**. So statement A is true and B, C, D are false — the keyed answer "B, C, D only". (Double rationalization — multiply by both conjugates — also works but takes three lines more.)

> **Trick:** Expand only as far as the first non-cancelling term. Denominator of order x⁴? Expand the numerator to x⁴ and stop. Extra terms are wasted seconds.

## 7. L'Hôpital's Rule — Use It Surgically

For 0/0 or ∞/∞ forms: lim f/g = lim f′/g′, provided the new limit exists. You may repeat, but **re-check the form before each round** — applying it to a determinate form gives wrong answers.

**Worked example:** lim(x→0) (x − sin x)/x³. Round 1: (1 − cos x)/(3x²) — still 0/0. Round 2: sin x/(6x) → 1/6. (Expansion x − sin x ≈ x³/6 gives the same in one line — prefer expansions when you know them.)

Other indeterminate forms convert first: 0·∞ → write as a quotient; ∞ − ∞ → combine over a common denominator; 0⁰, ∞⁰, 1^∞ → take ln and use e^(lim …).

> **Trap:** L'Hôpital on lim(x→0) cos x/(1 + 2x) would give −sin x/2 → 0 — wrong, because the form is 1/1, not 0/0. That's exactly the false option in NIMCET 2022 Q29.

## 8. Limits at Infinity: Growth Rates, Radicals, and Sums

**Growth ladder (x → ∞):** ln x ≪ xᵖ (p > 0) ≪ aˣ (a > 1) ≪ x! ≪ xˣ. A faster-growing denominator drives the ratio to 0.

```mermaid
flowchart LR
  A["ln x"] --> B["x^p, p > 0"]
  B --> C["aˣ, a > 1"]
  C --> D["x!"]
  D --> E["xˣ"]
```

**Rational functions:** compare degrees — equal degrees → ratio of leading coefficients; top smaller → 0; top bigger → ±∞.

**Nested radicals: divide by the dominant power inside the root.**

**Example 17 (NIMCET 2026 Q35):** lim(x→∞) √x/√(x + √(x + √x)). Divide inside the big root by x: the expression = 1/√(1 + √(1/x + x^(−3/2))) → 1/√(1 + 0) = **1**. The nested tail is a lower order of x and simply dies.

**Sums: replace by their leading asymptotics.** Σk (k = 1…n) = n(n+1)/2 ≈ n²/2; and for a > −1, Σkᵃ ≈ n^(a+1)/(a + 1) (compare with ∫xᵃ dx).

**Example 18 (NIMCET 2022 Q47):** lim(n→∞) (1ᵃ + 2ᵃ + … + nᵃ)/((n + 1)ᵃ⁻¹[(na + 1) + (na + 2) + … + (na + n)]) = 1/60; find a.
- Numerator ≈ n^(a+1)/(a + 1).
- Inner sum: n·(na) + n(n+1)/2 ≈ n²(a + 1/2). Times (n+1)ᵃ⁻¹ ≈ n^(a−1): denominator ≈ n^(a+1)(a + 1/2).
- Limit = 1/[(a + 1)(a + 1/2)] = 1/60 ⇒ (a + 1)(2a + 1) = 120 ⇒ 2a² + 3a − 119 = 0 ⇒ a = 7 or **a = −17/2**.
Only −17/2 is among the options, so that is the keyed answer.

> **Trap:** Honest caveat: the approximation Σkᵃ ≈ n^(a+1)/(a+1) is valid for a > −1, so a = 7 is the mathematically clean root; a = −17/2 comes from formal algebra with the same formula (for a < −1 the sum actually converges). The exam keys −17/2 because 7 isn't offered. Learn the method — leading-order comparison of sums — and in the exam pick the root that appears in the options.

## Shortcut Tricks & Exam Hacks

1. **Substitute first.** If it's not indeterminate, you're already done (JMI 2024 Q18, NIMCET 2022 Q29).
2. **1^∞ ⇒ e^(lim g·(f−1)).** For ((x+a)/(x+b))ˣ at ∞, answer e^(a−b) instantly.
3. **(1 + kx)^(m/x) → e^(km)** — covers all CUET matching items in one rule.
4. **Mean-of-powers limit → geometric mean:** [(a₁ˣ+…+aₙˣ)/n]^(1/x) → (a₁…aₙ)^(1/n).
5. **Small-x replacements:** sin x ~ x, tan x ~ x, 1 − cos x ~ x²/2, eˣ − 1 ~ x, aˣ − 1 ~ x ln a, ln(1+x) ~ x, (1+x)ⁿ − 1 ~ nx. Chain them freely inside products/quotients (not across + or −).
6. **Cancellation-heavy numerators (x² + 2cos x − 2 type): expand, don't L'Hôpital three times.**
7. **aˣbˣ combos factor:** 6ˣ − 3ˣ − 2ˣ + 1 = (3ˣ − 1)(2ˣ − 1).
8. **|x| near a negative point ⇒ |x| = −x.** Simplify before limiting.
9. **Nested radicals at ∞:** divide inside by the highest power; the answer is usually 1 or a ratio of leading coefficients.
10. **Σkᵃ ≈ n^(a+1)/(a+1), Σk ≈ n²/2** for limit-of-sum questions; keep only leading powers.
11. **Option elimination:** for 1^∞ questions, decide the sign of L = lim g(f−1). L < 0 kills every option ≥ 1 (JMI 2023 Q23: answer must be e⁻⁵, the only option below 1).

## FAQ — PYQ Patterns

### Q: A limit question asks which statement is NOT true — where do I start?
Substitute into each option. cos x/(1+2x) → 1, not 0, so that statement fails; the others are genuine 0-limits (growth rates or direct substitution). NIMCET 2022 Q29.

### Q: How do I handle (xⁿ − aⁿ)/(x − a) style limits and equations between two limits?
Use lim(x→a) (xⁿ − aⁿ)/(x − a) = naⁿ⁻¹ on both sides and solve the resulting equation: 4 = 3k/2 ⇒ k = 8/3. NIMCET 2023 Q23 (numerator printed as x³ − k²; the intended form is x³ − k³).

### Q: What do I do with |x| inside a limit at a negative point?
Near x = −1, |x| = −x, so (x²−1)/(|x|−1) = 1 − x → 2. NIMCET 2023 Q50.

### Q: How do I evaluate limits like (6ˣ − 3ˣ − 2ˣ + 1)/(ln 9 (1 − cos x))?
Factor into (3ˣ−1)(2ˣ−1) ≈ x² ln3 ln2; denominator ≈ x² ln3; answer ln 2. NIMCET 2023 Q8.

### Q: How do I solve 1^∞ limits — (1 + 2/(3x))ˣ, ((x−3)/(x+2))ˣ, means of powers?
All use e^(lim g·(f−1)): e^(2/3) (CUET 2025 Q31), e⁻⁵ (JMI 2023 Q23), and the mean-of-powers gives the geometric mean 24^(1/4) (NIMCET 2024 Q3). CUET 2025 Q35 matches four variants of (1+kx)^(m/x) → e^(km).

### Q: When should I use series expansions instead of L'Hôpital?
When terms cancel to a high order: (eˣ − e⁻ˣ − 2x)/(1 − cos x) → 0 because the numerator is x³/3 vs denominator x²/2 (NIMCET 2024 Q18); (x² + 2cos x − 2)/(x sin³x) → 1/12 (NIMCET 2026 Q34); nested-root forms like [√(1+√(1+y⁴)) − √2]/y⁴ → 1/(4√2) (CUET 2026 Q35).

### Q: How do I find f(0) that makes a quotient function continuous at 0?
Compute the limit: ln(1+4x)/x → 4, (ln(4+x) − ln4)/x → 1/4, x/sin x → 1, (1−cos³x)/(x sin2x) → 3/4. CUET 2024 Q40.

### Q: What about limits with absolute values and logs mixed, like |x| ln(1+|sin 2x|)/(x²(|x|+3))?
Replace ln(1+t) by t and |sin 2x| by 2|x|: the expression → 2|x|²/(3x²) = 2/3 from both sides, so the limit exists. NIMCET 2026 Q39.

### Q: How do I do √(1 − cos 2x)/x?
1 − cos 2x = 2sin²x ⇒ √2·sin x/x → √2 (right-hand value; the exam keys √2). CUET 2024 Q39.

### Q: How do limits at infinity with nested radicals or e^(1/x) behave?
Divide by the dominant power: √x/√(x+√(x+√x)) → 1 (NIMCET 2026 Q35). For −(x+1)(e^(1/(x+1)) − 1), substitute u = 1/(x+1): −(eᵘ−1)/u → −1 (NIMCET 2025 Q21).

### Q: How do I tackle limits of sums like (1ᵃ + … + nᵃ)/((n+1)ᵃ⁻¹ Σ(na+k))?
Replace sums by leading asymptotics: n^(a+1)/(a+1) over n^(a+1)(a+1/2), giving 1/[(a+1)(a+1/2)] = 1/60 ⇒ 2a² + 3a − 119 = 0 ⇒ a = 7 or −17/2; the keyed option is −17/2. NIMCET 2022 Q47.

### Q: Is lim x·tan x/cot x really just 0?
Yes — it equals x·tan²x, a product of things going to 0. Don't manufacture an indeterminate form. JMI 2024 Q18.

## Quick Revision Sheet

- Limit exists ⇔ LHL = RHL; f(a) irrelevant. Substitute first; act only on 0/0, ∞/∞, 1^∞, 0·∞, ∞−∞.
- (xⁿ − aⁿ)/(x − a) → naⁿ⁻¹; sin x/x → 1; tan x/x → 1; (1 − cos x)/x² → 1/2.
- (eˣ − 1)/x → 1; (aˣ − 1)/x → ln a; ln(1 + x)/x → 1; (1 + x)^(1/x) → e.
- 1^∞: answer = e^(lim g·(f−1)); ((x+a)/(x+b))ˣ → e^(a−b); (1+kx)^(m/x) → e^(km).
- [(a₁ˣ+…+aₙˣ)/n]^(1/x) → geometric mean (a₁…aₙ)^(1/n).
- Expansions: eˣ = 1+x+x²/2+x³/6…; sin x = x−x³/6…; cos x = 1−x²/2+x⁴/24…; ln(1+x) = x−x²/2…; (1+x)ⁿ = 1+nx+n(n−1)x²/2…
- Growth: ln x ≪ xᵖ ≪ aˣ ≪ x! ≪ xˣ; x/eˣ → 0.
- Σkᵃ ≈ n^(a+1)/(a+1) (a > −1); Σk ≈ n²/2; Σk² ≈ n³/3.
- |x| = −x near negative points; √(sin²x) = |sin x| — watch sides.
- Sandwich: −|x| ≤ x sin(1/x) ≤ |x| ⇒ limit 0.
- L'Hôpital only on 0/0 or ∞/∞; re-check the form every round.