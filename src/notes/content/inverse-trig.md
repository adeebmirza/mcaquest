Inverse trigonometric functions (ITF) are explicitly named in the revised **NIMCET 2026 syllabus** ("ITF principal values"), and the digest carries **7 NIMCET + 3 JMI PYQs**. Exam-trend research also flags **telescoping tan⁻¹ sums as a heavy NIMCET 2025 pattern** (around 8 questions that year; those exact questions are not itemized in this digest, so the method is taught in full in Section 5 without invented citations). **CUET PG excludes trigonometry**, so this is NIMCET + JMI territory. Every ITF question is one of four moves: fold an angle into the principal range, convert with a right triangle, apply the tan⁻¹ addition formula *with its condition*, or check domains and reject extraneous roots. Master the ranges first — they are the source of every trap.

## 1. Why Principal Ranges Exist — Domain & Range Table

sin, cos, tan are many-to-one, so they have no inverse unless we restrict them to a slice where they are one-to-one. The agreed slices give the **principal value branches**:

| Function | Domain | Principal range |
|---|---|---|
| sin⁻¹x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹x | [−1, 1] | [0, π] |
| tan⁻¹x | ℝ | (−π/2, π/2) |
| cot⁻¹x | ℝ | (0, π) |
| sec⁻¹x | \|x\| ≥ 1 | [0, π] minus {π/2} |
| cosec⁻¹x | \|x\| ≥ 1 | [−π/2, π/2] minus {0} |

Read the table as: **sin⁻¹ and tan⁻¹ return angles in the right half of the circle (quadrants I/IV); cos⁻¹ and cot⁻¹ return angles in the upper half (quadrants I/II).** That single sentence resolves most sign questions.

**Example 1:** sin⁻¹(−1/2) = −π/6 (must lie in [−π/2, π/2]), but cos⁻¹(−1/2) = 2π/3 (must lie in [0, π]). Same input sign, different quadrant logic — sin⁻¹ goes negative, cos⁻¹ goes obtuse.

> **Trap:** sin⁻¹(sin θ) = θ **only if θ ∈ [−π/2, π/2]**. Outside, you must fold. Writing sin⁻¹(sin 5π/6) = 5π/6 is the single most common ITF error — the true value is π/6 (Section 2).

> **Remember:** sin⁻¹x ≠ 1/sin x. The −1 is inverse-function notation, not a power. 1/sin x is cosec x.

## 2. Folding: Evaluating f⁻¹(f(θ)) and Negative Arguments

To evaluate sin⁻¹(sin θ), find the angle **inside [−π/2, π/2]** with the same sine. The folding rules:

- sin⁻¹(sin θ): subtract multiples of 2π to land in [−π, π]; if the result is in (π/2, π], replace by π − result; if in [−π, −π/2), replace by −π − result.
- cos⁻¹(cos θ): subtract multiples of 2π to land in [0, 2π]; if the result is in (π, 2π), replace by 2π − result. Also cos⁻¹(cos(−θ)) = cos⁻¹(cos θ) since cosine is even.
- tan⁻¹(tan θ): subtract multiples of π to land in (−π/2, π/2).

```mermaid
flowchart TD
  A["Evaluate cos⁻¹(cos θ)"] --> B["Reduce θ mod 2π<br/>into 0..2π"]
  B --> C{"Result in 0..π?"}
  C -->|yes| D["Answer = result"]
  C -->|"no (π..2π)"| E["Answer = 2π − result"]
  A2["Evaluate sin⁻¹(sin θ)"] --> B2["Reduce θ mod 2π<br/>into −π..π"]
  B2 --> C2{"Result in −π/2..π/2?"}
  C2 -->|yes| D2["Answer = result"]
  C2 -->|no| E2["Fold: π − result or<br/>−π − result"]
```

**Negative-argument identities (all provable by the range table):**

| Identity | Note |
|---|---|
| sin⁻¹(−x) = −sin⁻¹x | odd |
| tan⁻¹(−x) = −tan⁻¹x | odd |
| cosec⁻¹(−x) = −cosec⁻¹x | odd |
| **cos⁻¹(−x) = π − cos⁻¹x** | NOT odd |
| cot⁻¹(−x) = π − cot⁻¹x | NOT odd |
| sec⁻¹(−x) = π − sec⁻¹x | NOT odd |

**Example 2 (NIMCET 2022 Q31):** cos⁻¹(−x) = **π − cos⁻¹x**. Why: if θ = cos⁻¹x ∈ [0, π], then cos(π − θ) = −cos θ = −x and π − θ is also in [0, π], so it is *the* principal value. The option π/2 − cos⁻¹x is bait from the complementary-pair identity (Section 3).

**Example 3 (NIMCET 2026 Q49):** cos⁻¹(cos(−π/6)) + sin⁻¹(sin(5π/6)).
- Cosine is even: cos(−π/6) = cos(π/6), and π/6 ∈ [0, π] ⇒ first term = π/6.
- 5π/6 ∉ [−π/2, π/2]; fold: sin(5π/6) = sin(π − 5π/6) = sin(π/6), and π/6 is in range ⇒ second term = π/6.
- Sum = **π/3**.

> **Trick:** For sin⁻¹(sin θ) with θ in the second quadrant, the answer is just π − θ. For cos⁻¹(cos θ) with θ negative, drop the sign first. Two reflexes cover most PYQs.

## 3. Triangle Conversion & Complementary Pairs

**Complementary pairs (from sin θ = cos(π/2 − θ)):**

- **sin⁻¹x + cos⁻¹x = π/2** for x ∈ [−1, 1]
- **tan⁻¹x + cot⁻¹x = π/2** for all real x
- sec⁻¹x + cosec⁻¹x = π/2 for |x| ≥ 1

**Triangle conversion:** to simplify sin(tan⁻¹x), name θ = tan⁻¹x, so tan θ = x = x/1. Draw a right triangle: opposite x, adjacent 1, hypotenuse √(1+x²). Read off any ratio.

**Example 4 (JMI 2024 Q12):** sin(tan⁻¹x) for |x| < 1. Triangle gives sin θ = opposite/hypotenuse = **x/√(1 + x²)**. (The sign works for negative x too, since tan⁻¹ is odd and sin is odd.)

Standard conversions worth memorizing:

| Expression | Value |
|---|---|
| sin(tan⁻¹x) | x/√(1+x²) |
| cos(tan⁻¹x) | 1/√(1+x²) |
| tan(sin⁻¹x) | x/√(1−x²) |
| sin(cos⁻¹x) | √(1−x²) |
| tan(cos⁻¹x) | √(1−x²)/x |

**Example 5 (NIMCET 2022 Q8, first step):** cosec⁻¹(5/3) means cosec θ = 5/3 ⇒ sin θ = 3/5 ⇒ triangle 3-4-5 ⇒ tan θ = 3/4 ⇒ **cosec⁻¹(5/3) = tan⁻¹(3/4)**. Converting *everything to tan⁻¹* is the master strategy, because tan⁻¹ has the friendliest addition formula. Similarly sin⁻¹(3/5) = tan⁻¹(3/4), cos⁻¹(4/5) = tan⁻¹(3/4).

```mermaid
flowchart LR
  A["cosec⁻¹(5/3)"] --> B["sin θ = 3/5"]
  B --> C["Triangle 3-4-5"]
  C --> D["tan θ = 3/4"]
  D --> E["tan⁻¹(3/4)"]
  E --> F["Now use tan⁻¹<br/>addition formula"]
```

> **Trick:** Convert every inverse function in the question to tan⁻¹ before combining. One formula (next section) then handles all sums. Pythagorean triples 3-4-5, 5-12-13, 8-15-17 appear constantly — recognize them on sight.

## 4. The tan⁻¹ Addition Formula — and Its Condition

**tan⁻¹x + tan⁻¹y = tan⁻¹((x + y)/(1 − xy))**, valid when **xy < 1**.

If xy > 1 (and x, y > 0), the true sum exceeds π/2, outside tan⁻¹'s range, so you must add π: sum = π + tan⁻¹((x+y)/(1−xy)). If x, y < 0 and xy > 1, subtract π. If xy = 1 (x, y > 0), the sum is exactly π/2.

Why: tan(A + B) = (x+y)/(1−xy) always, but A + B need not lie in (−π/2, π/2); the correction restores the right branch.

**Example 6 (JMI 2024 Q11):** tan⁻¹(1/2) + tan⁻¹(1/3).
- xy = 1/6 < 1 ✓ so the plain formula applies.
- (1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1 ⇒ tan⁻¹1 = **π/4**.

**Example 7 (NIMCET 2022 Q8, full):** cot(cosec⁻¹(5/3) + tan⁻¹(2/3)).
- Convert: cosec⁻¹(5/3) = tan⁻¹(3/4) (Example 5).
- xy = (3/4)(2/3) = 1/2 < 1 ✓.
- tan(sum) = (3/4 + 2/3)/(1 − 1/2) = (17/12)/(1/2) = 17/6.
- cot(sum) = **6/17**.

**Example 8 (NIMCET 2022 Q10):** cos⁻¹(x/2) + cos⁻¹(y/3) = ϕ. Find 9x² − 12xy cos ϕ + 4y².
- Let α = cos⁻¹(x/2), β = cos⁻¹(y/3): cos α = x/2, sin α = √(4−x²)/2; cos β = y/3, sin β = √(9−y²)/3.
- cos ϕ = cos(α+β) = xy/6 − √(4−x²)√(9−y²)/6.
- Isolate and square: (xy − 6cos ϕ)² = (4−x²)(9−y²).
- Expand: x²y² − 12xy cos ϕ + 36cos²ϕ = 36 − 9x² − 4y² + x²y².
- Cancel x²y², rearrange: 9x² − 12xy cos ϕ + 4y² = 36 − 36cos²ϕ = **36 sin²ϕ**.

> **Trap:** Squaring can introduce sign ambiguity — here it is safe because the target expression is exactly what squaring produces, but in *equation-solving* (Section 6) squaring demands a root check.

> **Remember:** Before using the addition formula in an equation, note the condition xy < 1; roots violating it must be tested against the original equation, not the formula (NIMCET 2026 Q50 lives on this).

## 5. Substitutions, Triple Angles, and Telescoping Sums

**Triple-angle substitution:** for expressions matching 3x − 4x³ or 4x³ − 3x, substitute x = sin θ or x = cos θ.

**Example 9 (JMI 2024 Q10):** Simplify cos⁻¹(4x³ − 3x).
- Put x = cos θ, θ = cos⁻¹x. Then 4x³ − 3x = cos 3θ.
- cos⁻¹(cos 3θ) = 3θ = **3cos⁻¹x**, valid when 3θ ∈ [0, π], i.e. **x ∈ [1/2, 1]**. Outside that window the value folds: for x ∈ [−1/2, 1/2] it equals 2π − 3cos⁻¹x, and for x ∈ [−1, −1/2] it equals 3cos⁻¹x − 2π. The exam's intended option here is 3cos⁻¹x.

Analogues: sin⁻¹(3x − 4x³) = 3sin⁻¹x for |x| ≤ 1/2; tan⁻¹(3x − x³)/(1 − 3x²) = 3tan⁻¹x for |x| < 1/√3.

**Telescoping tan⁻¹ sums** — the heavy NIMCET 2025 pattern per trend research. The engine is the *subtraction* formula:

**tan⁻¹a − tan⁻¹b = tan⁻¹((a − b)/(1 + ab))** (for ab > −1).

So any fraction of the form (a − b)/(1 + ab) splits into a difference of two arctangents, and consecutive terms cancel.

**Example 10:** Sₙ = tan⁻¹(1/3) + tan⁻¹(1/7) + tan⁻¹(1/13) + ⋯ + tan⁻¹(1/(n² + n + 1)).
- Key observation: 1/(k² + k + 1) = ((k+1) − k)/(1 + k(k+1)).
- So the k-th term = tan⁻¹(k+1) − tan⁻¹k.
- Sum telescopes: Sₙ = tan⁻¹(n+1) − tan⁻¹1 = **tan⁻¹(n+1) − π/4**.
- Check n = 1: tan⁻¹2 − tan⁻¹1 = tan⁻¹((2−1)/(1+2)) = tan⁻¹(1/3) ✓.
- As n → ∞: S∞ = π/2 − π/4 = **π/4**.

**Example 11:** tan⁻¹(1/(1+1·2)) + tan⁻¹(1/(1+2·3)) + ⋯ is the same series (1 + k(k+1) = k²+k+1). Variant with squares: 2/(k²) type terms use tan⁻¹((2)/(1 + (k−1)(k+1))) = tan⁻¹(k+1) − tan⁻¹(k−1), telescoping with a gap of 2 — two survivors at each end instead of one.

> **Trick:** Given a tan⁻¹ sum, factor the denominator as 1 + (product of two consecutive-ish terms) and write the numerator as their difference. If the denominator is n²+n+1, think k and k+1; if n²+1 with numerator 2, think n−1 and n+1.

```mermaid
flowchart TD
  A["tan⁻¹ series to sum"] --> B["Write term as<br/>(a − b)/(1 + ab)"]
  B --> C["Split: tan⁻¹a − tan⁻¹b"]
  C --> D["Consecutive terms cancel"]
  D --> E["Sum = tan⁻¹(last a) − tan⁻¹(first b)"]
  E --> F{"n → ∞ asked?"}
  F -->|yes| G["tan⁻¹∞ = π/2,<br/>combine with tan⁻¹ formula"]
  F -->|no| H["Combine two survivors<br/>via addition formula"]
```

## 6. ITF Equations: Domains and Extraneous Roots

Equations containing inverse functions carry **hidden domain constraints** — and NIMCET builds entire questions on them.

**Example 12 (NIMCET 2022 Q13):** Solve tan⁻¹√(x²+x) + sin⁻¹√(x²+x+1) = π/2.
- sin⁻¹ needs its argument ≤ 1: √(x²+x+1) ≤ 1 ⇒ x² + x ≤ 0.
- tan⁻¹'s square root needs x² + x ≥ 0.
- Both together force **x² + x = 0** ⇒ x = 0 or x = −1.
- Verify: both give tan⁻¹0 + sin⁻¹1 = 0 + π/2 = π/2 ✓. Solutions: **0, −1**. No formula manipulation needed — the domain *is* the solution.

**Example 13 (NIMCET 2026 Q50):** Number of solutions of tan⁻¹(3x) + tan⁻¹(2x) = π/4.
- Take tan of both sides via the addition formula: 5x/(1 − 6x²) = 1.
- 6x² + 5x − 1 = 0 ⇒ (6x − 1)(x + 1) = 0 ⇒ x = 1/6 or x = −1.
- Check x = −1: tan⁻¹(−3) + tan⁻¹(−2) is a sum of two negative angles ≈ −2.356 = −3π/4, **not** π/4. (Here xy = 6 > 1, so the plain formula was invalid — the π-correction branch applies.) Reject.
- Check x = 1/6: xy = 6·(1/36) = 1/6 < 1 ✓, sum = tan⁻¹1 = π/4 ✓.
- **Exactly 1 solution.**

**Example 14 (NIMCET 2023 Q36) — flagged key discrepancy:** n₁ = number of real solutions of x = |sin⁻¹x|, n₂ = number of real solutions of x = sin x; find n₂ − n₁.
- x = sin x: since sin x < x for all x > 0 and sin x > x for x < 0, the only crossing is x = 0 ⇒ n₂ = 1.
- x = |sin⁻¹x|: needs x ≥ 0; on (0, 1], sin⁻¹x > x strictly, so again only x = 0 ⇒ n₁ = 1.
- Correct value: n₂ − n₁ = **0**. The digest's worked solution agrees (0), but the answer key marks **1** — an apparent key/transcription error. Learn the method (compare graphs y = x vs y = sin x and y = |sin⁻¹x|; both touch y = x only at the origin); if this exact question reappears with the same options, 0 is the mathematically defensible choice.

> **Trap:** Taking tan/sin/cos of both sides of an ITF equation is *not* reversible — it can create roots on the wrong branch. Every candidate root must go back into the **original** equation (2026 Q50 kills x = −1 exactly this way).

> **Trick:** When sin⁻¹ and tan⁻¹ of related radicals sum to π/2, suspect the domain-squeeze: one function demands expr ≤ 0, the other expr ≥ 0, so expr = 0. Options become a 5-second check.

## Shortcut Tricks & Exam Hacks

1. **Ranges first:** sin⁻¹, tan⁻¹, cosec⁻¹ → right half (−π/2..π/2 style); cos⁻¹, cot⁻¹, sec⁻¹ → upper half (0..π style).
2. **cos⁻¹(−x) = π − cos⁻¹x** (not −cos⁻¹x). The "π −" family: cos⁻¹, cot⁻¹, sec⁻¹.
3. **Fold reflexes:** sin⁻¹(sin θ) = π − θ for θ in QII; cos⁻¹(cos(−θ)) = cos⁻¹(cos θ).
4. **Convert all to tan⁻¹** via right triangles; triples 3-4-5, 5-12-13, 8-15-17.
5. **Addition condition xy < 1**; if xy > 1 with x,y > 0 add π; xy = 1 gives π/2.
6. **tan⁻¹(1/2) + tan⁻¹(1/3) = π/4** — memorize this celebrity sum and its cousin tan⁻¹(1/3) + tan⁻¹(1/7) + ⋯ → π/4.
7. **Telescoping template:** 1/(k²+k+1) = ((k+1)−k)/(1+k(k+1)) ⇒ tan⁻¹(k+1) − tan⁻¹k.
8. **Domain squeeze:** sin⁻¹√(A+1) + tan⁻¹√A = π/2 forces A = 0.
9. **sin⁻¹x + cos⁻¹x = π/2** converts equations to a single function instantly.
10. **x = sin x and x = tan⁻¹-type comparisons:** only x = 0 (for sin) — know the graph tangency at the origin.
11. **Always re-substitute roots** into the original ITF equation; branch errors are the exam's favourite trap.
12. **Triple-angle recognition:** 4x³−3x → cos 3θ; 3x−4x³ → sin 3θ; validity windows |x| ≤ 1/2 (sin version), x ∈ [1/2, 1] (cos version).

## FAQ — PYQ Patterns

### Q: How do I evaluate cot(cosec⁻¹(5/3) + tan⁻¹(2/3))?
Convert cosec⁻¹(5/3) = tan⁻¹(3/4) via the 3-4-5 triangle; xy = 1/2 < 1; tan(sum) = 17/6, so cot = 6/17. NIMCET 2022 Q8.

### Q: cos⁻¹(x/2) + cos⁻¹(y/3) = ϕ — how do I get an algebraic relation?
Expand cos(α+β), isolate the radical, square: 9x² − 12xy cos ϕ + 4y² = 36 sin²ϕ. NIMCET 2022 Q10.

### Q: tan⁻¹√(x²+x) + sin⁻¹√(x²+x+1) = π/2 — where are the solutions?
Domains force x²+x ≤ 0 and ≥ 0 simultaneously ⇒ x² + x = 0 ⇒ x = 0, −1. NIMCET 2022 Q13.

### Q: What is cos⁻¹(−x)?
π − cos⁻¹x, because π − θ stays in [0, π] and flips the cosine's sign. NIMCET 2022 Q31.

### Q: How many solutions do x = |sin⁻¹x| and x = sin x have?
Each has exactly one (x = 0), so n₂ − n₁ = 0. The NIMCET 2023 Q36 key marks 1 — a flagged discrepancy; the graphs touch y = x only at the origin.

### Q: How do I compute cos⁻¹(cos(−π/6)) + sin⁻¹(sin 5π/6)?
Even cosine drops the sign: π/6. Fold 5π/6 → π − 5π/6 = π/6. Sum π/3. NIMCET 2026 Q49.

### Q: tan⁻¹(3x) + tan⁻¹(2x) = π/4 — why isn't the answer 2 solutions?
The quadratic gives x = 1/6 and x = −1, but x = −1 makes both arctangents negative (sum −3π/4): extraneous. Only 1 solution. NIMCET 2026 Q50.

### Q: How do I simplify cos⁻¹(4x³ − 3x)?
Substitute x = cos θ: it becomes cos⁻¹(cos 3θ) = 3θ = 3cos⁻¹x (valid for x ∈ [1/2, 1]). JMI 2024 Q10.

### Q: What is tan⁻¹(1/2) + tan⁻¹(1/3)?
xy = 1/6 < 1, formula gives tan⁻¹1 = π/4. JMI 2024 Q11.

### Q: How do I simplify sin(tan⁻¹x)?
Right triangle opposite x, adjacent 1, hypotenuse √(1+x²): answer x/√(1+x²). JMI 2024 Q12.

### Q: How do I sum a long tan⁻¹ series like tan⁻¹(1/3) + tan⁻¹(1/7) + ⋯?
Split each term as tan⁻¹(k+1) − tan⁻¹k using (a−b)/(1+ab); everything cancels except the ends: tan⁻¹(n+1) − π/4, tending to π/4. This telescoping family was NIMCET 2025's dominant ITF pattern per trend analysis.

## Quick Revision Sheet

- Principal ranges: sin⁻¹ [−π/2, π/2]; cos⁻¹ [0, π]; tan⁻¹ (−π/2, π/2); cot⁻¹ (0, π); sec⁻¹ [0,π]∖{π/2}; cosec⁻¹ [−π/2,π/2]∖{0}.
- Domains: sin⁻¹, cos⁻¹ on [−1,1]; tan⁻¹, cot⁻¹ on ℝ; sec⁻¹, cosec⁻¹ on |x| ≥ 1.
- sin⁻¹(−x) = −sin⁻¹x; cos⁻¹(−x) = π − cos⁻¹x; tan⁻¹(−x) = −tan⁻¹x; cot⁻¹(−x) = π − cot⁻¹x.
- sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2; sec⁻¹x + cosec⁻¹x = π/2.
- sin⁻¹(sin θ) = θ only in [−π/2, π/2]; fold QII via π − θ. cos⁻¹(cos θ) = θ only in [0, π].
- tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1−xy)) if xy < 1; add π if x,y > 0, xy > 1; = π/2 if xy = 1.
- tan⁻¹x − tan⁻¹y = tan⁻¹((x−y)/(1+xy)).
- Telescoping: 1/(k²+k+1) ⇒ tan⁻¹(k+1) − tan⁻¹k; Σ to n = tan⁻¹(n+1) − π/4 → π/4.
- sin(tan⁻¹x) = x/√(1+x²); cos(tan⁻¹x) = 1/√(1+x²); tan(sin⁻¹x) = x/√(1−x²).
- cosec⁻¹(5/3) = sin⁻¹(3/5) = tan⁻¹(3/4).
- cos⁻¹(4x³−3x) = 3cos⁻¹x for x ∈ [1/2, 1]; sin⁻¹(3x−4x³) = 3sin⁻¹x for |x| ≤ 1/2.
- ITF equations: enforce domains first; re-check every root in the original equation.
- x = sin x only at x = 0; x = |sin⁻¹x| only at x = 0.
- Scope: NIMCET (explicit 2026 unit) + JMI; CUET PG excludes it.