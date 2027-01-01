Trigonometric ratios and identities are the engine room of NIMCET mathematics — the digest carries **10 NIMCET PYQs (2022–2026) and 2 JMI PYQs**, and the wider 2017–2025 trend puts trigonometry at ~61 questions, with 8 in 2025 alone. The revised NIMCET 2026 syllabus keeps trigonometry as a full unit; **CUET PG SCQP09 excludes trigonometry entirely**, so this note is a NIMCET + JMI J-CAT weapon. Almost every question is one of five machines: conjugate pairs, compound angles, multiple angles, the √(a²+b²) max–min bound, or product-chain evaluation. This note teaches each machine with fully worked PYQs so you can recognise and fire it in under a minute.

## 1. Ratios, the Unit Circle, and Signs

For an angle θ in standard position, take the point (x, y) where the terminal ray meets the unit circle (radius 1). Then **cos θ = x, sin θ = y**, and the other four ratios follow:

- tan θ = sin θ / cos θ, cot θ = cos θ / sin θ
- sec θ = 1 / cos θ, cosec θ = 1 / sin θ

**Radians:** π rad = 180°, so 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2. NIMCET mixes degrees and radians freely (2025 Q10 uses degrees, 2026 Q43 uses radians) — convert instantly.

**Standard-angle table (memorize cold):**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin θ | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos θ | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan θ | 0 | 1/√3 | 1 | √3 | ∞ |

cot, sec, cosec are the reciprocals of tan, cos, sin. Recall trick for sine row: √0/2, √1/2, √2/2, √3/2, √4/2 — cosine is the same row reversed.

**Sign rule (ASTC):** quadrant I **A**ll positive; II only **S**in (and cosec); III only **T**an (and cot); IV only **C**os (and sec). "After School To College" or "Add Sugar To Coffee".

```mermaid
flowchart TD
  A["Angle θ given"] --> B{"Which quadrant?"}
  B -->|"I: 0 to π/2"| C["All six ratios positive"]
  B -->|"II: π/2 to π"| D["sin, cosec positive<br/>others negative"]
  B -->|"III: π to 3π/2"| E["tan, cot positive<br/>others negative"]
  B -->|"IV: 3π/2 to 2π"| F["cos, sec positive<br/>others negative"]
```

**Allied angles:** sin(π − θ) = sin θ, cos(π − θ) = −cos θ, tan(π + θ) = tan θ, sin(π/2 − θ) = cos θ (co-function switch). The rule: an odd multiple of π/2 switches the ratio to its co-function; the sign comes from the quadrant of the original angle.

**Example 1:** Simplify tan(3π/4 + θ). Write 3π/4 + θ = π + (θ − π/4). Since tan has period π, this equals tan(θ − π/4) = −tan(π/4 − θ) = −cot(π/4 + θ). This exact rewrite cracks NIMCET 2024 Q22 (Section 3).

> **Remember:** sin and cos live in [−1, 1]; tan and cot cover all of ℝ; |sec θ| ≥ 1 and |cosec θ| ≥ 1. Any option claiming sin θ = 3/2 is instantly dead.

## 2. Fundamental Identities & the Conjugate-Pair Trick

The three Pythagorean identities do 80% of the work:

- **sin²θ + cos²θ = 1**
- **sec²θ − tan²θ = 1** → (sec θ − tan θ)(sec θ + tan θ) = 1
- **cosec²θ − cot²θ = 1** → (cosec θ − cot θ)(cosec θ + cot θ) = 1

The factored forms mean the two members of each pair are **reciprocals**. If you know one, you know the other — then add/subtract to isolate the ratio asked.

**Example 2 (NIMCET 2022 Q12):** cosec θ − cot θ = 2. Find cosec θ.
- Product of the pair is 1, so cosec θ + cot θ = 1/2.
- Add the two equations: 2 cosec θ = 2 + 1/2 = 5/2.
- **cosec θ = 5/4.** (Subtracting would give cot θ = −3/4.)

**Example 3 — same machine, sec/tan version:** if sec θ + tan θ = 3, then sec θ − tan θ = 1/3, so 2 sec θ = 3 + 1/3 = 10/3, sec θ = 5/3, hence **cos θ = 3/5**. This is the classic 3-4-5 triangle in disguise.

> **Trick:** Whenever a question hands you a *difference* like cosec θ − cot θ = k, immediately write the *sum* = 1/k. Two linear equations in two unknowns — no squaring, no quadrant worries.

> **Trap:** Squaring both sides instead introduces extraneous sign cases and wastes a minute. The conjugate shortcut is exact and sign-safe.

## 3. Compound Angles: Sum & Difference Formulas

| Formula | Expansion |
|---|---|
| sin(A ± B) | sin A cos B ± cos A sin B |
| cos(A ± B) | cos A cos B ∓ sin A sin B |
| tan(A + B) | (tan A + tan B)/(1 − tan A tan B) |
| tan(A − B) | (tan A − tan B)/(1 + tan A tan B) |

Note the sign flip in cosine: cos(A + B) has the **minus**. Also memorize the sum-to-product forms — they convert sums into single waves:

- sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2)
- cos C + cos D = 2 cos((C+D)/2) cos((C−D)/2)

```mermaid
flowchart TD
  A["Expression to simplify"] --> B{"What shape is it?"}
  B -->|"tan A + tan B over<br/>1 − tan A tan B"| C["Collapse to tan(A + B)"]
  B -->|"sin x + sin(x + k)"| D["Sum-to-product:<br/>2 sin(x + k/2) cos(k/2)"]
  B -->|"sin & cos both equal<br/>for x and y"| E["Build cos(x − y) = 1"]
  B -->|"Product of shifted tans"| F["Use period π and<br/>co-function switch"]
```

**Example 4 (NIMCET 2024 Q22):** Find tan(π/4 + θ)·tan(3π/4 + θ).
- From Example 1, tan(3π/4 + θ) = −cot(π/4 + θ).
- Product = tan(π/4 + θ) × (−cot(π/4 + θ)) = **−1**, since tan x · cot x = 1.

**Example 5 (NIMCET 2026 Q44):** x − y tan 35° = tan 25°(y + x tan 35°). Compare x and y.
- Expand and collect: x − x tan 25° tan 35° = y tan 25° + y tan 35°.
- x(1 − tan 25° tan 35°) = y(tan 25° + tan 35°).
- x/y = (tan 25° + tan 35°)/(1 − tan 25° tan 35°) = **tan(25° + 35°) = tan 60° = √3**.
- √3 > 1, so (for positive y, as intended) **x > y**. The whole question is the tan-addition formula read backwards.

**Example 6 (NIMCET 2024 Q38):** sin x = sin y **and** cos x = cos y. Find x − y.
- cos(x − y) = cos x cos y + sin x sin y = cos²x + sin²x = 1.
- cos(x − y) = 1 ⇒ **x − y = 2nπ**.

> **Trap:** sin x = sin y *alone* gives x = nπ + (−1)ⁿy — many more possibilities. It is the *simultaneous* cosine equality that forces the full-period answer 2nπ. Options nπ and nπ/2 are bait for students who use only one equation.

> **Trick:** A fraction of the form (tan A + tan B)/(1 − tan A tan B) is *always* tan(A + B) — scan for it before doing any arithmetic (2026 Q44 took one line once spotted).

## 4. Multiple Angles: 2θ and 3θ

**Double angle:**
- sin 2θ = 2 sin θ cos θ = 2 tan θ/(1 + tan²θ)
- cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ = (1 − tan²θ)/(1 + tan²θ)
- tan 2θ = 2 tan θ/(1 − tan²θ)

**Triple angle:**
- sin 3θ = 3 sin θ − 4 sin³θ
- cos 3θ = 4 cos³θ − 3 cos θ
- tan 3θ = (3 tan θ − tan³θ)/(1 − 3 tan²θ)

Two rearrangements you will use constantly: **cos²θ = (1 + cos 2θ)/2** and **sin²θ = (1 − cos 2θ)/2** (power reduction — the key to max–min of even-power expressions), and **sin 3θ/sin θ = 3 − 4 sin²θ = 1 + 2 cos 2θ** (used in heights & distances, NIMCET 2025 Q27).

**Example 7 (NIMCET 2026 Q43):** cos 6x = a cos⁶x + b cos⁴x + c cos²x + d. Find a + b + c.
- Treat 6x as 2·(3x): cos 6x = 2cos²3x − 1.
- Substitute cos 3x = 4cos³x − 3cos x: cos 6x = 2(4cos³x − 3cos x)² − 1.
- Expand the square: (4c³ − 3c)² = 16c⁶ − 24c⁴ + 9c² (writing c = cos x).
- cos 6x = 32cos⁶x − 48cos⁴x + 18cos²x − 1.
- a + b + c = 32 − 48 + 18 = **2**.

> **Trick:** Need only a + b + c, not each coefficient? Since d is the constant term, evaluate at a convenient x. At x = 0: cos 0 = 1 = a + b + c + d. Find d by the expansion's constant (−1), so a + b + c = 1 − (−1) = 2. Substitution checks like this catch algebra slips in seconds.

**Example 8:** Express cos²θ + 3sin²θ in double-angle form: = 1 + 2sin²θ = 1 + (1 − cos 2θ) = 2 − cos 2θ. This is the first step of the next section's flagship problem.

## 5. Maximum & Minimum: the √(a²+b²) Bound

The single most tested identity in NIMCET trigonometry:

**a sin θ + b cos θ = √(a² + b²) · sin(θ + φ)**, where tan φ = b/a.

Why it works: divide by √(a²+b²); the coefficients a/√(a²+b²) and b/√(a²+b²) are the cosine and sine of some angle φ (their squares sum to 1), so the expression collapses to one sine wave. Hence

**−√(a² + b²) ≤ a sin θ + b cos θ ≤ √(a² + b²)**, and adding a constant k shifts the range to [k − √(a²+b²), k + √(a²+b²)].

```mermaid
flowchart TD
  A["Max/min of trig expression"] --> B{"Shape?"}
  B -->|"a sin θ + b cos θ + k"| C["Range: k ± √(a² + b²)"]
  B -->|"Even powers / sin θ cos θ"| D["Power-reduce to 2θ,<br/>then apply the bound"]
  B -->|"sin x + sin(x + c)"| E["Sum-to-product, amplitude<br/>2 cos(c/2)"]
  B -->|"Polynomial in sin²y"| F["Set s = sin²y in 0 to 1,<br/>optimize quadratic on 0..1"]
```

**Example 9 (NIMCET 2023 Q26):** Largest value of cos²θ − 6 sin θ cos θ + 3 sin²θ + 2.
- cos²θ + 3sin²θ = 2 − cos 2θ (Example 8); −6 sin θ cos θ = −3 sin 2θ.
- Expression = 4 − (cos 2θ + 3 sin 2θ).
- cos 2θ + 3 sin 2θ ranges over [−√10, √10] since √(1² + 3²) = √10.
- Largest value = 4 − (−√10) = **4 + √10**.

> **Trap:** The maximum of 4 − (wave) uses the wave's **minimum**. Students who pick 4 + √10 by "max = constant + amplitude" get lucky here, but on 4 + (wave) questions the sign discipline is what saves you. Always write the range, then read off both ends.

**Example 10 (NIMCET 2025 Q2):** Maximum of sin x + sin(x + 1) is k cos(1/2). Find k.
- Sum-to-product: sin x + sin(x+1) = 2 sin(x + 1/2) cos(1/2).
- The sine factor peaks at 1, so the max is 2 cos(1/2) ⇒ **k = 2**.
- Alternative: expand sin(x+1) = sin x cos 1 + cos x sin 1, giving (1 + cos 1) sin x + sin 1 cos x with amplitude √((1+cos 1)² + sin²1) = √(2 + 2cos 1) = 2cos(1/2). Same answer, slower — prefer sum-to-product.

**Example 11 (NIMCET 2025 Q11):** Range of B = sin²y + cos⁴y.
- Let s = sin²y ∈ [0, 1]; then cos⁴y = (1 − s)².
- B = s + (1 − s)² = s² − s + 1 = (s − 1/2)² + 3/4.
- Vertex at s = 1/2 (inside [0,1]) gives minimum 3/4; endpoints s = 0 or 1 give B = 1.
- **3/4 ≤ B ≤ 1.**

> **Trap:** The vertex of the quadratic must lie inside the allowed interval of s. If the vertex were at s = 2, the minimum would sit at the endpoint s = 1 instead. Always check the domain of your substitution.

**Example 12 (NIMCET 2023 Q12):** tan α₁ · tan α₂ ⋯ tan αₙ = 1 with every αᵢ ∈ [0, π/2]. Maximize sin α₁ ⋯ sin αₙ.
- Π tan αᵢ = 1 means Π sin αᵢ = Π cos αᵢ. Call the common value P.
- P² = Π(sin αᵢ cos αᵢ) = Π(sin 2αᵢ)/2ⁿ ≤ 1/2ⁿ, since each sin 2αᵢ ≤ 1.
- So P ≤ 1/2^(n/2), with equality when every 2αᵢ = π/2, i.e. all αᵢ = π/4 (which indeed satisfies Π tan = 1).
- Maximum = **1/2^(n/2)**.

> **Remember:** The bound sin 2α ≤ 1 plus an achievability check (all angles π/4) is the complete argument. An upper bound alone is not a maximum until you exhibit the equality case.

## 6. Product Chains & Special-Angle Evaluations

Two tools evaluate long trig products:

1. **Double-angle collapse:** sin θ cos θ = ½ sin 2θ. Chain it: cos θ cos 2θ cos 4θ ⋯ cos 2ⁿ⁻¹θ = sin(2ⁿθ)/(2ⁿ sin θ).
2. **Complement pairing:** cos(90° − θ) = sin θ turns a cosine into the sine you need for tool 1.

**Example 13 (JMI 2023 Q13):** sin(π/16) sin(3π/16) sin(5π/16) sin(7π/16).
- Complements: sin(5π/16) = cos(3π/16) and sin(7π/16) = cos(π/16).
- Product = [sin(π/16)cos(π/16)]·[sin(3π/16)cos(3π/16)] = ½ sin(π/8) · ½ sin(3π/8).
- sin(3π/8) = cos(π/8), so this is ¼ sin(π/8)cos(π/8) = ⅛ sin(π/4) = **√2/16**.

**Example 14 (JMI 2023 Q12):** 1/sin 10° − √3/cos 10°.
- Combine: (cos 10° − √3 sin 10°)/(sin 10° cos 10°).
- Numerator = 2(½ cos 10° − (√3/2) sin 10°) = 2 cos(60° + 10°) = 2 cos 70° = 2 sin 20°.
- Denominator = ½ sin 20°.
- Value = 2 sin 20°/(½ sin 20°) = **4**.

> **Trick:** Coefficients (1, √3) scream "divide by 2 and recognize cos 60°, sin 60°". Coefficients (1, 1) mean 45°; (√3, 1) mean 30°. This a cos θ ± b sin θ → single-cosine move is the mirror image of Section 5.

**Example 15 (NIMCET 2025 Q10):** cos²10° cos 20° cos 40° cos 50° cos 70° = α + (√3/16)cos 10°. Find 3α⁻¹.
- Pair complements: cos 50° = sin 40°, cos 70° = sin 20°.
- cos 20° sin 20° = ½ sin 40°; cos 40° sin 40° = ½ sin 80° = ½ cos 10°.
- Product = cos²10° · ½ sin 40° · ½ cos 10° = ¼ cos³10° sin 40°.
- Expand sin 40° = sin(30° + 10°) = ½ cos 10° + (√3/2) sin 10°:
  product = ⅛ cos⁴10° + (√3/8) sin 10° cos³10°.
- Power-reduce: cos⁴10° = (3 + 4cos 20° + cos 40°)/8, and sin 10°cos³10° = (sin 20° + ½ sin 40°)/4.
- Collect over 64: [3 + 4cos 20° + cos 40° + 2√3 sin 20° + √3 sin 40°]/64. Now cos 40° + √3 sin 40° = 2cos 20°, and 6cos 20° + 2√3 sin 20° = 4√3 cos 10°.
- Product = 3/64 + (√3/16)cos 10°, so α = 3/64 and 3α⁻¹ = 3 × 64/3 = **64**.

That is the longest computation in the topic — but notice every step was one of the standard machines. In the exam, if the pairing doesn't collapse in two moves, check the options: α must be the rational part, and the answer 3α⁻¹ = 64 is the only option consistent with a denominator of 64.

## Shortcut Tricks & Exam Hacks

1. **Conjugate pairs:** cosec θ − cot θ = k ⇒ cosec θ + cot θ = 1/k ⇒ cosec θ = (k + 1/k)/2. Same for sec/tan. Ten-second answers.
2. **√(a²+b²) bound:** max of a sin θ + b cos θ + k is k + √(a²+b²); min is k − √(a²+b²). Memorize √(1+9) = √10, √(9+16) = 5, √(1+1) = √2.
3. **Even powers → double angle** before optimizing: sin² = (1−cos 2θ)/2, sin θ cos θ = ½ sin 2θ.
4. **sin x + sin(x+c) = 2 sin(x + c/2) cos(c/2)** — amplitude 2cos(c/2) instantly.
5. **tan-sum pattern:** (tan A + tan B)/(1 − tan A tan B) = tan(A+B); if A + B = 45° then (1+tan A)(1+tan B) = 2.
6. **Both sin and cos equal ⇒ difference is 2nπ**, not nπ.
7. **Product of cosines at doubling angles:** multiply and divide by 2 sin(smallest angle) and collapse.
8. **Coefficient recognition:** (1, √3) → 60°, (√3, 1) → 30°, (1, 1) → 45° when merging a sin + b cos.
9. **Substitution sanity check:** for coefficient-sum questions (cos 6x expansion), plug x = 0 to verify a+b+c+d = 1.
10. **Range elimination:** any max/min option outside [k − amplitude, k + amplitude] dies immediately; sin²/cos⁴ combos live in [0, 2] at most.

## FAQ — PYQ Patterns

### Q: Given cosec θ − cot θ = 2, how do I find cosec θ fast?
Use the reciprocal pair: cosec θ + cot θ = 1/2. Add: 2cosec θ = 5/2, so cosec θ = 5/4. NIMCET 2022 Q12.

### Q: How do I maximize a mixed expression like cos²θ − 6 sin θ cos θ + 3 sin²θ + 2?
Power-reduce everything to 2θ: it becomes 4 − (cos 2θ + 3 sin 2θ). The wave ranges over ±√10, so the max is 4 + √10. NIMCET 2023 Q26.

### Q: What is tan(π/4 + θ)·tan(3π/4 + θ)?
tan(3π/4 + θ) = −cot(π/4 + θ) via period π and the co-function switch, so the product is −1. NIMCET 2024 Q22.

### Q: If sin x = sin y and cos x = cos y, what is x − y?
Build cos(x − y) = cos x cos y + sin x sin y = 1, forcing x − y = 2nπ. Using only one equation gives the wrong option nπ. NIMCET 2024 Q38.

### Q: The max of sin x + sin(x+1) is k cos(1/2) — find k.
Sum-to-product gives amplitude 2cos(1/2), so k = 2. NIMCET 2025 Q2.

### Q: How do I handle a five-factor degree product like cos²10° cos20° cos40° cos50° cos70°?
Complement-pair into sin θ cos θ doubles, collapse to ¼cos³10° sin40°, expand sin(30°+10°), power-reduce; α = 3/64 and 3α⁻¹ = 64. NIMCET 2025 Q10.

### Q: What is the range of sin²y + cos⁴y?
Substitute s = sin²y ∈ [0,1]: B = (s − ½)² + ¾, giving 3/4 ≤ B ≤ 1. NIMCET 2025 Q11.

### Q: How do I find a + b + c when cos 6x is expanded in powers of cos x?
cos 6x = 2(4cos³x − 3cos x)² − 1 = 32cos⁶x − 48cos⁴x + 18cos²x − 1, so a+b+c = 2 (or plug x = 0 and subtract d = −1). NIMCET 2026 Q43.

### Q: x − y tan35° = tan25°(y + x tan35°) — how do I compare x and y?
Rearrange to x/y = (tan25° + tan35°)/(1 − tan25°tan35°) = tan60° = √3 > 1, so x > y. NIMCET 2026 Q44.

### Q: With Π tan αᵢ = 1, what is the maximum of Π sin αᵢ?
Π sin = Π cos = P, so P² = Π sin 2αᵢ/2ⁿ ≤ 1/2ⁿ; max P = 1/2^(n/2) at all αᵢ = π/4. NIMCET 2023 Q12.

### Q: How do I evaluate 1/(sin 10°) − √3/(cos 10°)?
Combine over sin10°cos10°, recognize numerator 2cos70° = 2sin20°, denominator ½sin20°: answer 4. JMI 2023 Q12.

### Q: How do I evaluate sin(π/16)sin(3π/16)sin(5π/16)sin(7π/16)?
Complement-pair the last two factors into cosines, apply sin θ cos θ = ½ sin 2θ twice: √2/16. JMI 2023 Q13.

## Quick Revision Sheet

- sin²θ + cos²θ = 1; sec²θ − tan²θ = 1; cosec²θ − cot²θ = 1.
- Conjugate pairs multiply to 1: (cosec−cot)(cosec+cot) = 1; (sec−tan)(sec+tan) = 1.
- ASTC signs: I all, II sin, III tan, IV cos.
- sin(A±B) = sinA cosB ± cosA sinB; cos(A±B) = cosA cosB ∓ sinA sinB.
- tan(A+B) = (tanA + tanB)/(1 − tanA tanB).
- sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2).
- sin 2θ = 2 sinθ cosθ; cos 2θ = 2cos²θ − 1 = 1 − 2sin²θ.
- sin 3θ = 3sinθ − 4sin³θ; cos 3θ = 4cos³θ − 3cosθ.
- sin 3θ/sinθ = 3 − 4sin²θ = 1 + 2cos 2θ.
- Range of a sinθ + b cosθ: [−√(a²+b²), √(a²+b²)]; add k to shift.
- sin x + sin(x+c) has amplitude 2cos(c/2).
- sinθ cosθ = ½ sin 2θ; cosθ cos2θ cos4θ⋯ = sin(2ⁿθ)/(2ⁿ sinθ).
- sin x = sin y AND cos x = cos y ⇒ x − y = 2nπ.
- Standard values: sin30° = 1/2, sin45° = 1/√2, sin60° = √3/2; tan45° = 1, tan60° = √3.
- CUET PG does not ask trigonometry — this is NIMCET/JMI territory.