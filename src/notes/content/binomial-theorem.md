The binomial theorem is a compact, high-return topic: the digest holds **9 PYQs (NIMCET 3, JMI 6)**, and JMI asks it almost every year — often as a one-line general-term question. CUET PG keeps it at "expansions" level. Every past question falls into six templates: general term, coefficient of a given power (including the zero-coefficient trap), middle terms, coefficient sums, divisibility by expansion, and binomial-series summation. Master the single formula Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ and five of the six templates collapse into it. This note covers all of them with the exact past-year working, plus the greatest-coefficient and approximation tools the syllabus expects.

## 1. The Theorem and the General Term

For any positive integer n:

**(a + b)ⁿ = ⁿC₀ aⁿ + ⁿC₁ aⁿ⁻¹b + ⁿC₂ aⁿ⁻²b² + … + ⁿCₙ bⁿ**

- There are **n + 1 terms**; the powers of a descend, powers of b ascend, and the exponents always sum to n.
- **General term:** **Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ** — the (r+1)ᵗʰ term uses ⁿCᵣ, not ⁿCᵣ₊₁. This exact statement was JMI 2025 Q36 (answer: ⁿCᵣ xⁿ⁻ʳ yʳ for (x+y)ⁿ).
- Coefficients ⁿCᵣ are symmetric (ⁿCᵣ = ⁿCₙ₋ᵣ) and follow **Pascal's triangle**: each entry is the sum of the two above.

Rows worth memorizing: (a+b)²: 1,2,1; ³: 1,3,3,1; ⁴: 1,4,6,4,1; ⁵: 1,5,10,10,5,1.

**Example 1:** Expand (2 + 3x)⁴ using the row 1,4,6,4,1:
- T₁ = 2⁴ = 16; T₂ = 4·2³·3x = 96x; T₃ = 6·2²·9x² = 216x²; T₄ = 4·2·27x³ = 216x³; T₅ = 81x⁴.

> **Trap:** For (a − b)ⁿ, signs alternate: Tᵣ₊₁ = (−1)ʳ ⁿCᵣ aⁿ⁻ʳ bʳ. Odd-r terms are negative. Forgetting the (−1)ʳ is the most common binomial error.

```mermaid
flowchart TD
  A["Expansion (a + b)ⁿ"] --> B["Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ"]
  B --> C["Collect the power of x in Tᵣ₊₁"]
  C --> D{"Exponent equals target k?"}
  D -->|"integer r, 0 ≤ r ≤ n"| E["Coefficient = ⁿCᵣ × constants"]
  D -->|"no integer r"| F["Coefficient = 0"]
```

## 2. Coefficient of a Given Power of x

**Method:** write Tᵣ₊₁, gather all x-powers into a single exponent expression in r, set it equal to the target, solve for r. If r is a valid integer in [0, n], compute ⁿCᵣ times the constant part; otherwise the coefficient is **0**.

**Example 2 (JMI 2022 Q47):** Coefficient of y in (y + c/y)⁵.
- Tᵣ₊₁ = ⁵Cᵣ y⁵⁻ʳ (c/y)ʳ = ⁵Cᵣ cʳ y⁵⁻²ʳ.
- Need 5 − 2r = 1 ⇒ r = 2. Coefficient = ⁵C₂ c² = **10c²**.

**Example 3 (NIMCET 2026 Q18):** Coefficient of x¹⁰ in (x² + 1/x)¹² + (x + 1/x²)¹².
- First expansion: Tᵣ₊₁ = ¹²Cᵣ x²⁽¹²⁻ʳ⁾ x⁻ʳ = ¹²Cᵣ x²⁴⁻³ʳ. Set 24 − 3r = 10 ⇒ r = 14/3 — not an integer.
- Second: exponent 12 − 3r = 10 ⇒ r = 2/3 — not an integer.
- Neither expansion contains x¹⁰ ⇒ coefficient = **0**.

> **Trick:** Exponents move in fixed steps (here steps of 3: 24, 21, 18, … and 12, 9, 6, …). Check the target against the step pattern mod 3 before doing any algebra: 10 ≢ 24 (mod 3) and 10 ≢ 12 (mod 3), so the answer is 0 in seconds. NIMCET plants "coefficient = 0" options deliberately.

**Term independent of x:** same method with target exponent 0. Example: in (x + 1/x²)¹², 12 − 3r = 0 ⇒ r = 4, constant term = ¹²C₄ = 495.

## 3. Middle Term(s) and Greatest Coefficient

n + 1 terms means:
- **n even** ⇒ odd count ⇒ one middle term: **T(n/2 + 1)**.
- **n odd** ⇒ even count ⇒ two middle terms: **T((n+1)/2)** and **T((n+3)/2)**.

```mermaid
flowchart TD
  A["(a+b)ⁿ has n+1 terms"] --> B{"n even?"}
  B -->|yes| C["One middle term: T(n/2 + 1)"]
  B -->|no| D["Two middle terms: T((n+1)/2) and T((n+3)/2)"]
```

**Example 4 (JMI 2024 Q9):** Middle-term coefficient of (2 + 3x)⁴. n = 4 even ⇒ middle is T₃ = ⁴C₂·2²·(3x)² = 6·4·9x² = 216x² ⇒ coefficient **216**.

**Example 5 (JMI 2023 Q20):** Middle term of ((1 + 1/x²)(1 + x²))ⁿ — simplify **before** expanding.
- (1 + 1/x²)(1 + x²) = (1+x²)²/x². So the expression = (1+x²)²ⁿ/x²ⁿ.
- (1+x²)²ⁿ has middle term ²ⁿCₙ (x²)ⁿ = ²ⁿCₙ x²ⁿ; dividing by x²ⁿ leaves **²ⁿCₙ**.

> **Trick:** Always simplify products inside the bracket first — (1+1/x²)(1+x²) type products collapse to a single binomial power over a monomial.

**Greatest coefficient** (syllabus tool): in (1+x)ⁿ the binomial coefficients peak at the middle — ⁿC(n/2) for even n. For (a+bx)ⁿ, compare consecutive terms: Tᵣ₊₁/Tᵣ = [(n−r+1)/r]·(b/a); the terms grow while this ratio > 1. The greatest coefficient sits near r ≈ (n+1)b/(a+b). For (1+x)ⁿ this reduces to the middle term.

**Example 5b — greatest coefficient in (1+2x)¹⁰:** the coefficient of xʳ is ¹⁰Cᵣ·2ʳ. Ratio of consecutive coefficients: [(11−r)/r]·2 > 1 ⇔ 22 − 2r > r ⇔ r < 22/3 ≈ 7.33. Coefficients increase up to r = 7 and fall after, so the greatest is ¹⁰C₇·2⁷ = 120 × 128 = **15360** (the 8th term). Note it is *not* the middle coefficient ¹⁰C₅ = 252 — the factor 2ʳ pushes the peak right. The related pure-binomial ratio ⁿCᵣ/ⁿCᵣ₋₁ = (n−r+1)/r is worth memorizing on its own; "coefficients of three consecutive terms in AP/GP" questions are built from it.

## 4. Sums of Coefficients

The coefficient-sum toolkit is pure substitution into (1+x)ⁿ = Σ ⁿCᵣ xʳ:

| Substitution | Result | Meaning |
|---|---|---|
| x = 1 | Σ ⁿCᵣ = 2ⁿ | sum of all coefficients |
| x = −1 | Σ (−1)ʳ ⁿCᵣ = 0 | even-index sum = odd-index sum |
| both | C₀+C₂+C₄+… = C₁+C₃+… = 2ⁿ⁻¹ | each half is 2ⁿ⁻¹ |

For a general (a+bx)ⁿ, "sum of coefficients" = value at **x = 1**, i.e. (a+b)ⁿ.

**Example 6 (JMI 2022 Q48):** Sum of coefficients of **odd powers** of x in (1+x)⁵⁰.
- All coefficients sum to 2⁵⁰; x = −1 shows odd-power and even-power sums are equal.
- Each = 2⁵⁰/2 = **2⁴⁹**.

> **Remember:** "Sum of binomial coefficients" (2ⁿ) vs "sum of coefficients of the expansion" ((a+b)ⁿ at x=1) — read which one is asked. For odd/even splits use x = 1 and x = −1 together: even-sum = [f(1)+f(−1)]/2, odd-sum = [f(1)−f(−1)]/2.

**Example 6b — even/odd split of (2+3x)⁴:** f(1) = 5⁴ = 625 (all coefficients: 16+96+216+216+81 ✓); f(−1) = (2−3)⁴ = 1. Even-power sum = (625+1)/2 = **313** (16+216+81 ✓); odd-power sum = (625−1)/2 = **312** (96+216 ✓). Two substitutions replace all addition — and the check against the Section 1 expansion confirms both.

## 5. Divisibility by Binomial Expansion

**The technique:** to test divisibility of expressions like mⁿ + linear terms, rewrite the base as **(1 + multiple of the divisor)** and expand — almost every term contains the divisor, leaving a tiny remainder to analyze.

```mermaid
flowchart LR
  A["Divisibility of mⁿ + …"] --> B["Write m = 1 + multiple"]
  B --> C["Expand by binomial theorem"]
  C --> D["Drop terms divisible by modulus"]
  D --> E["Match remainder, solve for λ"]
```

**Example 7 (NIMCET 2025 Q50):** A = {5ⁿ − 4n − 1 : n ∈ ℕ}, B = {16(n−1) : n ∈ ℕ} = {0, 16, 32, …}. Relation?
- 5ⁿ = (1+4)ⁿ = 1 + 4n + ⁿC₂4² + ⁿC₃4³ + … Every term from ⁿC₂ onward carries 4² = 16.
- So 5ⁿ − 4n − 1 = 16·(integer) — every element of A is a multiple of 16, hence A ⊆ B.
- Is it proper? n = 1: 0; n = 2: 25−8−1 = 16; n = 3: 125−12−1 = 112; n = 4: 625−16−1 = 608. **32 never appears** (5ⁿ−4n−1 jumps 16 → 112), so 32 ∈ B \ A ⇒ **A ⊂ B** (proper subset).

**Example 8 (JMI 2023 Q40):** 49ⁿ + 16n + λ divisible by 64 for all n; find the (keyed) negative value of λ.
- 49ⁿ = (1+48)ⁿ = 1 + 48n + ⁿC₂48² + … Since 48² = 2304 = 36×64, all terms from the third vanish mod 64: 49ⁿ ≡ 1 + 48n (mod 64).
- Then 49ⁿ + 16n ≡ 1 + 64n ≡ **1** (mod 64). Need λ ≡ −1 (mod 64) ⇒ λ = **−1** works: check n = 1: 49 + 16 − 1 = 64 ✓.
- Note on wording: the paper says "least negative integral value", but the keyed answer is −1 (the negative value nearest zero among the options); −1 is the intended and verifiable choice.

> **Trick:** Choose the split so the squared term is already divisible by the modulus: 49 = 1 + 48 with 48² divisible by 64; 5 = 1 + 4 with 4² = 16. Then only two terms survive.

## 6. Summing Binomial Series

NIMCET's hardest binomial pattern: a weighted sum of powers that collapses via a shift-and-subtract (the same idea as summing an AGP).

**Example 9 (NIMCET 2023 Q33):** Coefficient of x⁵⁰ in S = (1+x)¹⁰⁰⁰ + 2x(1+x)⁹⁹⁹ + 3x²(1+x)⁹⁹⁸ + … + 1001x¹⁰⁰⁰.

- Start from the plain GP identity: Σₖ₌₀ⁿ xᵏ(1+x)ⁿ⁻ᵏ = (1+x)ⁿ⁺¹ − xⁿ⁺¹ (sum a GP with ratio x/(1+x)).
- For the weighted version (coefficients k+1), multiply S by x/(1+x), subtract, and use the plain identity; the algebra gives **S = (1+x)ⁿ⁺² − xⁿ⁺² − (n+2)xⁿ⁺¹** with n = 1000:
  S = (1+x)¹⁰⁰² − x¹⁰⁰² − 1002x¹⁰⁰¹.
- Sanity check the identity at n = 0: (1+x)² − x² − 2x = 1 ✓; n = 1: (1+x)³ − x³ − 3x² = 1 + 3x ✓.
- x¹⁰⁰² and x¹⁰⁰¹ don't affect x⁵⁰ ⇒ coefficient = **¹⁰⁰²C₅₀**.

> **Trick:** In "coefficient in a long series" questions, don't expand term-by-term — find the closed form first. Shift-subtract works whenever coefficients form an AP over a GP of binomial powers.

## 7. Approximations and Extensions (Syllabus Extras)

For small x, **(1+x)ⁿ ≈ 1 + nx** (drop x² and beyond) — used for quick estimates like (1.02)⁵ ≈ 1 + 5(0.02) = 1.10 (true value 1.1041). Keep two terms, 1 + nx + n(n−1)x²/2, when options are close: (1.02)⁵ ≈ 1.10 + 10(0.0004) = 1.104.

The extended expansion for negative/fractional n, (1+x)ⁿ = 1 + nx + n(n−1)x²/2! + … valid for |x| < 1, is beyond current PYQs but appears in mocks. One counting fact worth knowing: the number of distinct terms in a trinomial expansion (a+b+c)ⁿ is **C(n+2, 2)** = (n+1)(n+2)/2 (e.g. n = 4 ⇒ 15 terms), since each term corresponds to a choice of exponents summing to n. Keep this section as awareness; spend revision time on Sections 2–6, which cover every digest question.

## Shortcut Tricks & Exam Hacks

1. **One formula rules all:** Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ. Write it first for every question except coefficient-sums.
2. **Exponent-step test:** powers of x in (xᵖ + x⁻ᑫ)ⁿ move in steps of (p+q). If the target power fails the modular check, coefficient = 0 — no computation (NIMCET 2026 Q18 in 5 seconds).
3. **Term independent of x = target exponent 0.** Same pipeline, k = 0.
4. **Middle term:** n even → T(n/2 + 1) only; n odd → two middles. Count terms (n+1), not n.
5. **Simplify brackets before expanding** — products like (1+1/x²)(1+x²) collapse to (1+x²)²/x².
6. **Coefficient sums by substitution:** x=1 gives all, x=−1 splits even/odd; each half of (1+x)ⁿ is 2ⁿ⁻¹.
7. **Divisibility:** rewrite base as 1 + (multiple); check that the square of the multiple already contains the modulus; keep two terms.
8. **Proper-subset checks:** after proving divisibility, test one small value (32 ∉ A) to decide ⊂ vs =.
9. **Weighted binomial series:** shift-and-subtract to a closed form; verify the closed form at n = 0, 1 before trusting it.
10. **Pascal rows 1,4,6,4,1 and 1,5,10,10,5,1** cover most JMI expansions instantly.
11. **Sign discipline:** (a−b)ⁿ carries (−1)ʳ; "coefficient" questions want the sign included.

## FAQ — PYQ Patterns

### Q: What is the general term of (x+y)ⁿ?
Tᵣ₊₁ = ⁿCᵣ xⁿ⁻ʳ yʳ — asked verbatim in JMI 2025 Q36. The (r+1)ᵗʰ term uses ⁿCᵣ.

### Q: How do I find the coefficient of a specific power like y or x¹⁰?
Collect the exponent in Tᵣ₊₁, set equal to the target, solve for r. (y + c/y)⁵: 5−2r = 1 ⇒ r = 2 ⇒ 10c² (JMI 2022 Q47). If no integer r exists, the coefficient is 0 — NIMCET 2026 Q18's x¹⁰ in two twelfth-power expansions.

### Q: Middle term of an expansion?
n even ⇒ single middle T(n/2 + 1): (2+3x)⁴ gives ⁴C₂·4·9x² = 216x² (JMI 2024 Q9). Simplify products first: ((1+1/x²)(1+x²))ⁿ = (1+x²)²ⁿ/x²ⁿ, middle term ²ⁿCₙ (JMI 2023 Q20).

### Q: Sum of coefficients of odd powers of x in (1+x)⁵⁰?
x = 1 and x = −1 show odd and even halves are equal: 2⁵⁰/2 = 2⁴⁹. JMI 2022 Q48.

### Q: Divisibility questions like 5ⁿ − 4n − 1 or 49ⁿ + 16n + λ?
Expand (1+4)ⁿ or (1+48)ⁿ; higher terms carry the modulus (16 or 64). 5ⁿ−4n−1 is always a multiple of 16, and 32 is skipped ⇒ A ⊂ B (NIMCET 2025 Q50). 49ⁿ+16n ≡ 1 mod 64 ⇒ λ = −1 (JMI 2023 Q40).

### Q: Coefficient of xᵏ in a long weighted series of binomial powers?
Collapse the series by shift-subtract: Σ(k+1)xᵏ(1+x)ⁿ⁻ᵏ = (1+x)ⁿ⁺² − xⁿ⁺² − (n+2)xⁿ⁺¹. For n = 1000, coefficient of x⁵⁰ = ¹⁰⁰²C₅₀. NIMCET 2023 Q33.

### Q: Term independent of x?
Set the collected exponent to 0 and solve for r; e.g. (x + 1/x²)¹² ⇒ r = 4 ⇒ ¹²C₄ = 495. Same method as every coefficient question — no PYQ in this digest yet, but it is the standard sibling of the JMI 2022 Q47 pattern.

## Quick Revision Sheet

- (a+b)ⁿ = Σᵣ₌₀ⁿ ⁿCᵣ aⁿ⁻ʳ bʳ; n+1 terms; Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ; (a−b)ⁿ adds (−1)ʳ.
- Coefficient of xᵏ: exponent equation in r; no integer r ⇒ 0; independent term ⇒ k = 0.
- Middle: n even → T(n/2 + 1); n odd → T((n+1)/2) and T((n+3)/2).
- Greatest binomial coefficient = middle ⁿC(n/2); general (a+bx)ⁿ: ratio test Tᵣ₊₁/Tᵣ > 1.
- ΣⁿCᵣ = 2ⁿ; alternating sum 0; even half = odd half = 2ⁿ⁻¹; coefficient sum of (a+bx)ⁿ = (a+b)ⁿ.
- Divisibility: base = 1 + multiple with square divisible by modulus; 5ⁿ−4n−1 ≡ 0 (mod 16); 49ⁿ+16n ≡ 1 (mod 64).
- Σₖ₌₀ⁿ xᵏ(1+x)ⁿ⁻ᵏ = (1+x)ⁿ⁺¹ − xⁿ⁺¹; weighted (k+1) version = (1+x)ⁿ⁺² − xⁿ⁺² − (n+2)xⁿ⁺¹.
- Pascal rows: 1,2,1 / 1,3,3,1 / 1,4,6,4,1 / 1,5,10,10,5,1.
- (1+x)ⁿ ≈ 1 + nx for small x.
- Simplify bracket products before expanding; verify closed forms at n = 0, 1.