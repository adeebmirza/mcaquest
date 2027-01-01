Logarithms & indices is a small but reliably rewarding topic: the digest holds **8 PYQs (NIMCET 6, JMI 2)**, and logs contributed 11 questions to NIMCET's math paper across 2017–2025. It also quietly powers other topics — digit counts in number systems, GP-to-AP conversions, and the ln(1+x) series. NIMCET's style is distinctive: exponential equations solved by substitution, chained logarithms that collapse via change of base, and prime-base matching. JMI asks the basic rules. This note covers every digest pattern with full working, plus the two syllabus tools the research flags — log inequalities (the base < 1 sign flip) and characteristic/mantissa digit counts — and honestly flags one digest question that is actually a number-theory pattern filed under this topic.

## 1. Definition: Logs Are Exponents

**logₐx = y means aʸ = x** (a > 0, a ≠ 1, x > 0). Read it as "the power you raise a to, to get x".

Immediate consequences:
- logₐ1 = 0, logₐa = 1.
- **a^(logₐx) = x** — exponentiation undoes the log. This identity is the single most tested fact.
- logₐ(aᵏ) = k.
- **Domain rule:** the argument must be positive and the base positive and ≠ 1. Every log equation ends with a domain check.

**Example 1 (NIMCET 2022 Q6):** 3^(3 − log₃5) = 3³ ÷ 3^(log₃5) = 27 ÷ 5 = **27/5**. Split the exponent, then cancel with a^(logₐx) = x.

> **Trick:** Any expression a^(p ± logₐq) splits into aᵖ ÷ q or aᵖ × q. No log tables, no computation.

## 2. The Rules and Change of Base

| Rule | Statement |
|---|---|
| Product | logₐ(xy) = logₐx + logₐy |
| Quotient | logₐ(x/y) = logₐx − logₐy |
| Power | logₐ(xᵏ) = k·logₐx |
| Change of base | logₐx = log_b x / log_b a |
| Reciprocal | logₐb · log_b a = 1 |
| Base power | log_(aⁿ)(xᵐ) = (m/n)·logₐx |
| Chain | logₐb · log_b c · log_c d = logₐd |

**Example 2 (JMI 2025 Q64):** log a = 2, log b = 3 ⇒ log(ab) = 2 + 3 = **5**. The product rule verbatim.

**Why the chain rule works:** write every factor as ln/ln: (ln b/ln a)(ln c/ln b)(ln d/ln c) — everything cancels except ln d/ln a. Chained products telescope exactly like fractions.

**Example 3:** log₂3 · log₃4 · log₄5 · log₅8 = log₂8 = **3**. And log₉27 = log_(3²)(3³) = (3/2)·log₃3 = **3/2** via the base-power rule — or note 9^(3/2) = 27 directly.

> **Remember:** 1/logₐb = log_b a. A reciprocal of a log is a **base swap** — this is the key move in NIMCET's chained-log question (Section 4).

## 3. Exponential Equations — Three Strategies

```mermaid
flowchart TD
  A["Equation with powers or logs"] --> B{"Common base possible?"}
  B -->|yes| C["Equate exponents"]
  B -->|no| D{"Repeated aˣ or logₐx block?"}
  D -->|yes| E["Substitute t, solve quadratic"]
  D -->|no| F["Take log of both sides"]
  C --> G["Back-substitute, check domain"]
  E --> G
  F --> G
```

**Strategy 1 — common base (NIMCET 2025 Q48, first half):** 8^(x−1) = (1/4)ˣ. Write both as powers of 2: 2^(3x−3) = 2^(−2x) ⇒ 3x − 3 = −2x ⇒ 5x = 3 ⇒ x = **3/5**.

**Strategy 2 — prime-base matching (NIMCET 2026 Q23):** 2^(x+1/2) × 4^(y−5/6) = 3^(x−1/2) × 9^(y−1/3).
- Left in base 2: exponent x + 1/2 + 2(y − 5/6) = x + 2y − 7/6.
- Right in base 3: exponent x − 1/2 + 2(y − 1/3) = x + 2y − 7/6.
- Same exponent E on both sides: 2^E = 3^E ⇒ (2/3)^E = 1 ⇒ **E = 0** (different primes can only agree at exponent 0).
- x + 2y = 7/6 ⇒ **6x + 12y − 7 = 0**.

> **Trick:** When an equation equates powers of *different primes*, reduce each side to a single prime power; if the exponents match, both must be 0. This "2^E = 3^E ⇒ E = 0" move is a NIMCET signature.

**Strategy 3 — substitution + Vieta (NIMCET 2025 Q19):** x > 0 with x^(8log₅x − 24) = 5⁻⁴; find the **product of all possible x**.
- Take log₅ of both sides: (8log₅x − 24)·log₅x = −4. Put u = log₅x: 8u² − 24u + 4 = 0 ⇒ 2u² − 6u + 1 = 0.
- You don't need the roots! **u₁ + u₂ = 6/2 = 3** (Vieta).
- Product of x-values = 5^(u₁) · 5^(u₂) = 5^(u₁+u₂) = 5³ = **125**.

> **Remember:** "Product of all solutions" in log-exponential equations = base^(sum of u-roots); "sum of solutions" would need the actual roots. Vieta on the substituted quadratic is the intended shortcut.

## 4. Chained-Log Expressions

**Example 4 (NIMCET 2025 Q48, full):** with x = 3/5 from Strategy 1, evaluate
1/(log_(x+1)4 − log_(x+1)5) + 1/(log_(1−x)4 − log_(1−x)5).

- Combine each denominator with the quotient rule: log_(x+1)(4/5) and log_(1−x)(4/5).
- **Reciprocal = base swap:** 1/log_b(4/5) = log_(4/5)b. The expression becomes log_(4/5)(x+1) + log_(4/5)(1−x).
- Product rule: = log_(4/5)[(x+1)(1−x)] = log_(4/5)(1 − x²).
- x = 3/5 ⇒ 1 − x² = 1 − 9/25 = 16/25 = (4/5)². Answer: **2**.

The whole question is three rules in sequence: quotient → reciprocal-swap → product. Notice the design: (x+1)(1−x) = 1−x² is *made* to be a power of the base.

> **Trick:** Whenever you see 1/(log_b p − log_b q), immediately rewrite as log_(p/q)b. Differences in denominators are base-swaps in disguise.

## 5. Logs in Progressions & Substitution Quadratics

**Example 5 (JMI 2022 Q21):** 1, log₉(3^(1−x) + 2), log₃(4·3ˣ − 1) are in AP; find x.
- Unify bases: log₉A = ½log₃A (base-power rule, 9 = 3²).
- AP condition 2·middle = first + last: log₃(3^(1−x) + 2) = 1 + log₃(4·3ˣ − 1) = log₃[3(4·3ˣ − 1)].
- Drop logs: 3^(1−x) + 2 = 12·3ˣ − 3. Put t = 3ˣ: 3/t + 2 = 12t − 3 ⇒ 12t² − 5t − 3 = 0.
- t = (5 ± √(25 + 144))/24 = (5 ± 13)/24 ⇒ t = 3/4 or t = −1/3. Reject negative t (t = 3ˣ > 0).
- 3ˣ = 3/4 ⇒ x = log₃3 − log₃4 = **1 − log₃4**.

Two syllabus themes fuse here: logs convert GP structure to AP (taking logs of a GP gives an AP), and the substitution t = aˣ turns exponential equations into quadratics with a positivity filter.

> **Trap:** Always reject t ≤ 0 after substituting t = aˣ, and verify the original log arguments are positive for the surviving root: 3^(1−x)+2 = 4+2 = 6 > 0 ✓ and 4·(3/4)−1 = 2 > 0 ✓.

## 6. Log Inequalities — the Base < 1 Flip

logₐx is **increasing when a > 1** and **decreasing when 0 < a < 1**. Therefore:

- If a > 1: logₐf(x) < logₐg(x) ⇔ f(x) < g(x) (direction kept).
- If 0 < a < 1: logₐf(x) < logₐg(x) ⇔ **f(x) > g(x)** (direction **flips**).
- Always intersect with the domain f(x) > 0, g(x) > 0.

```mermaid
flowchart TD
  A["Compare logₐ f(x) and logₐ g(x)"] --> B["Domain: f > 0 and g > 0"]
  B --> C{"Base a > 1?"}
  C -->|yes| D["Keep inequality direction"]
  C -->|"0 < a < 1"| E["Flip inequality direction"]
  D --> F["Solve, intersect with domain"]
  E --> F
```

**Example 6:** Solve log_(1/2)(x − 1) > log_(1/2)(3 − x).
- Domain: x − 1 > 0 and 3 − x > 0 ⇒ 1 < x < 3.
- Base 1/2 < 1 ⇒ flip: x − 1 < 3 − x ⇒ x < 2.
- Intersect: **1 < x < 2**.

**Example 7:** log₂(x² − 3x) ≥ 2 ⇒ x² − 3x ≥ 4 (base 2 > 1, keep) ⇒ x² − 3x − 4 ≥ 0 ⇒ (x−4)(x+1) ≥ 0 ⇒ x ≤ −1 or x ≥ 4. (The domain x² − 3x > 0 is automatically implied by ≥ 4.)

No inequality PYQ appears in this digest yet, but the research flags it as a standard pattern for all three exams — the flip is exactly the kind of one-step trap these papers use.

## 7. Characteristic, Mantissa & Digit Counts

For common logs, log₁₀N = **characteristic** (integer part) + **mantissa** (fractional part, always in [0,1)).

- **Number of digits of a positive integer N = ⌊log₁₀N⌋ + 1.**
- Memorize: log₁₀2 ≈ 0.3010, log₁₀3 ≈ 0.4771, log₁₀7 ≈ 0.8451. Then log₁₀4 = 0.6020, log₁₀5 = 1 − 0.3010 = 0.6990, log₁₀6 = 0.7781, log₁₀8 = 0.9030, log₁₀9 = 0.9542.

```mermaid
flowchart LR
  A["Number N"] --> B["Compute log₁₀N"]
  B --> C["Characteristic = floor of log₁₀N"]
  C --> D["Digits = characteristic + 1"]
```

**Example 8:** Digits of 2¹⁰⁰: log₁₀(2¹⁰⁰) = 100 × 0.3010 = 30.10 ⇒ ⌊30.10⌋ + 1 = **31**.

**Example 9:** Digits of 3⁵⁰: 50 × 0.4771 = 23.855 ⇒ **24** digits. Digits of 6²⁰: 20 × 0.7781 = 15.562 ⇒ **16**.

> **Remember:** For a number less than 1, e.g. 0.00…x, the characteristic is negative and counts the zeros after the decimal point before the first significant digit (log₁₀0.003 ≈ −2.52 ⇒ characteristic −3 ⇒ two leading zeros). The digit formula ⌊log⌋+1 applies to integers ≥ 1.

## 8. The ln(1+x) Series Connection

NIMCET once merged logs with series expansions (NIMCET 2023 Q45): coefficient of x¹⁰⁰ in ln((1+x)/(1+x²)), |x| < 1.

- Standard expansion: **ln(1+x) = x − x²/2 + x³/3 − x⁴/4 + …** (coefficient of xᵏ is (−1)ᵏ⁻¹/k).
- Split: ln((1+x)/(1+x²)) = ln(1+x) − ln(1+x²).
- From ln(1+x): x¹⁰⁰ coefficient = −1/100 (even power ⇒ negative).
- From ln(1+x²): substitute x² into the series ⇒ term x¹⁰⁰ comes from k = 50: (−1)⁴⁹x¹⁰⁰/50 = −x¹⁰⁰/50; with the minus sign in front it contributes **+1/50**.
- Total: −1/100 + 1/50 = **1/100 = 0.01**.

> **Trick:** For ln(1+xᵐ), only powers that are multiples of m survive; the coefficient of x^(mk) is (−1)ᵏ⁻¹/k. Watch the double sign: the series' own alternation AND any minus in front of the log.

## 9. Odd One Out — a Number-Theory Question Filed Here

The digest includes **NIMCET 2024 Q12** under logarithms, but it is honestly a **remainders/LCM pattern** (number systems territory): "the smallest number which when divided by 9, 10, 15, 20 leaves remainders 4, 5, 10, 15".

- Each divisor − remainder = **5** (9−4, 10−5, 15−10, 20−15). Constant shortfall ⇒ the number is **LCM·k − 5**.
- LCM(9,10,15,20) = 180 ⇒ candidates 175, 355, 535, …
- **Discrepancy flag:** the true smallest positive value is 175 (= 180 − 5), which is not among the options; of the given options (85, 265, 535, 355), only **355** satisfies all four remainders — the keyed answer. Check: 355 = 9×39+4 = 10×35+5 = 15×23+10 = 20×17+15 ✓. (265 fails mod 20: remainder 5, not 15.)

Method to keep: constant difference (divisor − remainder) ⇒ answer = LCM·k − difference; constant *same* remainder r ⇒ answer = LCM·k + r. Pick k to fit the options or the stated range.

## Shortcut Tricks & Exam Hacks

1. **a^(logₐx) = x** — split compound exponents first: 3^(3−log₃5) = 27/5 instantly.
2. **1/log_b c = log_c b** — reciprocal means base swap; the master key for chained expressions.
3. **Chained logs telescope:** logₐb·log_b c·…·log_y z = logₐz. Convert everything to ln/ln to see why.
4. **Base powers pull out as fractions:** log_(aⁿ)xᵐ = (m/n)logₐx; log₉A = ½log₃A.
5. **Exponential equations:** try common base first; different primes with equal exponents ⇒ exponent = 0; repeated blocks ⇒ substitute t and use Vieta.
6. **Product of solutions = base^(Σu)** — you rarely need individual roots (NIMCET 2025 Q19).
7. **Reject t ≤ 0** for t = aˣ; always re-check log-argument positivity at the end.
8. **Inequalities:** base > 1 keeps direction, base < 1 flips; intersect with domain LAST but never skip it.
9. **Digits = ⌊log₁₀N⌋ + 1**; log 2 = 0.3010, log 3 = 0.4771, log 7 = 0.8451 — derive 4,5,6,8,9 from these.
10. **ln(1+x) coefficients (−1)ᵏ⁻¹/k**; for ln(1+xᵐ) only multiples of m survive.
11. **Constant divisor−remainder shortfall ⇒ LCM·k − shortfall** (the misfiled NIMCET 2024 Q12 pattern); verify against options.
12. **AP of logs ⇒ GP of arguments** and vice versa — the bridge behind JMI 2022 Q21 and CUET's progression questions.

## FAQ — PYQ Patterns

### Q: How do I evaluate a^(p − logₐq)?
Split the exponent: aᵖ ÷ a^(logₐq) = aᵖ/q. 3^(3−log₃5) = 27/5. NIMCET 2022 Q6.

### Q: log a and log b given — find log(ab)?
Add: 2 + 3 = 5. JMI 2025 Q64. The product/quotient/power rules are asked verbatim at JMI level.

### Q: Exponential equation with different bases like 8^(x−1) = (1/4)ˣ?
Common prime base: 2^(3x−3) = 2^(−2x) ⇒ x = 3/5. First half of NIMCET 2025 Q48.

### Q: Powers of 2 and 3 equated with linear exponents?
Reduce each side to one prime power; equal exponents E force (2/3)^E = 1 ⇒ E = 0. x + 2y = 7/6 ⇒ 6x + 12y − 7 = 0. NIMCET 2026 Q23.

### Q: x^(a·log_b x + c) = constant — product of all solutions?
Take log_b, substitute u = log_b x, get a quadratic; product of x-values = b^(sum of u-roots) by Vieta. 2u²−6u+1 = 0 ⇒ Σu = 3 ⇒ 5³ = 125. NIMCET 2025 Q19.

### Q: Sum of reciprocals of log differences, 1/(log_b 4 − log_b 5) style?
Quotient rule then base swap: each term becomes log_(4/5)(base); product rule merges to log_(4/5)(1−x²) = log_(4/5)(16/25) = 2. NIMCET 2025 Q48.

### Q: Logs in AP with exponential arguments?
Unify bases (log₉ = ½log₃), apply 2·middle = sum of ends, drop logs, substitute t = 3ˣ, solve the quadratic keeping t > 0: x = 1 − log₃4. JMI 2022 Q21.

### Q: Coefficient of x¹⁰⁰ in a log expansion?
ln(1+x) − ln(1+x²): −1/100 + 1/50 = 0.01. NIMCET 2023 Q45.

### Q: Log inequalities — what's the trap?
Base between 0 and 1 reverses the inequality when you drop logs; always intersect with the argument-positivity domain. Syllabus pattern flagged in research for all three exams; no direct PYQ in this digest.

### Q: How many digits does a large power have?
⌊n·log₁₀a⌋ + 1: 2¹⁰⁰ has ⌊30.10⌋+1 = 31 digits. Standard tool linked to number-systems digit questions.

### Q: The "smallest number leaving remainders 4,5,10,15" question?
It's an LCM-remainder pattern misfiled under logs: divisor−remainder = 5 constant ⇒ 180k − 5; keyed option 355 (true minimum 175 isn't offered). NIMCET 2024 Q12 — discrepancy flagged in Section 9.

## Quick Revision Sheet

- logₐx = y ⇔ aʸ = x; a > 0, a ≠ 1, x > 0; logₐ1 = 0, logₐa = 1.
- a^(logₐx) = x; logₐaᵏ = k.
- log(xy) = log x + log y; log(x/y) = log x − log y; log xᵏ = k log x.
- Change of base: logₐx = log_b x/log_b a; logₐb·log_b a = 1; chains telescope.
- log_(aⁿ)xᵐ = (m/n)logₐx; 1/log_b c = log_c b.
- Exponential equations: common base ⇒ equate exponents; different primes, equal exponents ⇒ exponent 0; repeated block ⇒ substitute, Vieta.
- Product of solutions = base^(Σ of substituted roots); reject t = aˣ ≤ 0.
- Inequalities: a > 1 keeps direction; 0 < a < 1 flips; intersect with domain.
- Digits of N = ⌊log₁₀N⌋ + 1; log 2 ≈ 0.3010, log 3 ≈ 0.4771, log 7 ≈ 0.8451; log 5 = 1 − log 2.
- ln(1+x) = x − x²/2 + x³/3 − …; coefficient of xᵏ = (−1)ᵏ⁻¹/k; ln(1+xᵐ) keeps only multiples of m.
- Logs of a GP form an AP; constant divisor−remainder ⇒ LCM·k − shortfall.