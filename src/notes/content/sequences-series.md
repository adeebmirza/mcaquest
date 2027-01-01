Sequences & series is one of the most dependable scoring areas in MCA entrances: the PYQ digest holds **26 questions (NIMCET 14, CUET PG 3, JMI 9)**, and progressions contributed 39 questions to NIMCET's 50-question math paper across 2017–2025. The revised NIMCET 2026 syllabus explicitly adds **finite power sums Σn, Σn², Σn³** to its Algebra unit — and 2026 immediately asked three of them. Almost every question reduces to two equations in a and d (or a and r), a telescoping cancellation, or a mean-to-quadratic conversion. This note covers every pattern that has actually appeared: AP/GP/HP mechanics, infinite GPs, AM–GM–HM, inserting means, power sums, alternating sums, hybrid AP+calculus questions, and the telescoping tricks NIMCET loves.

## 1. Arithmetic Progressions (AP)

An **AP** adds a fixed **common difference d** each step: a, a+d, a+2d, …

- **nᵗʰ term:** aₙ = a + (n−1)d
- **Sum of n terms:** Sₙ = n/2 · [2a + (n−1)d] = n/2 · (first + last)
- If aₙ is a linear expression in n, the sequence is an AP with d = coefficient of n.

**Example 1 (JMI 2024 Q34):** aₙ = 4n + 6. Then a₁₅ = 4(15) + 6 = **66**. No need to find a or d — just substitute.

**Example 2 (JMI 2025 Q40):** 5th term is 20, d = 3. Then a + 4d = 20 ⇒ a = 20 − 12 = **8**.

**Example 3 (JMI 2022 Q18):** Three numbers in AP have sum −3 and product 8; find the sum of their squares.
- Take the numbers symmetrically as **a−d, a, a+d** (this is the standard selection trick — the sum kills d).
- Sum = 3a = −3 ⇒ a = −1.
- Product = a(a² − d²) = −1(1 − d²) = 8 ⇒ d² = 9 ⇒ d = ±3.
- Numbers: −4, −1, 2. Sum of squares = 16 + 1 + 4 = **21**.

> **Trick:** For 3 terms in AP take a−d, a, a+d; for 4 terms take a−3d, a−d, a+d, a+3d (common difference 2d). For GP take a/r, a, ar (3 terms) or a/r³, a/r, ar, ar³ (4 terms). Symmetric selection makes products and sums collapse.

**Key structural facts:**
- Three numbers x, y, z are in AP ⇔ **2y = x + z**.
- The middle term of an odd-length AP equals its average: sum = (number of terms) × (middle term). This one fact solves several PYQs below.
- Terms equally spaced from the ends have equal sums: a₁ + aₙ = a₂ + aₙ₋₁ = …

```mermaid
flowchart TD
  A["Given sequence"] --> B{"Constant difference?"}
  B -->|yes| C["AP: aₙ = a+(n−1)d"]
  B -->|no| D{"Constant ratio?"}
  D -->|yes| E["GP: aₙ = arⁿ⁻¹"]
  D -->|no| F{"Reciprocals in AP?"}
  F -->|yes| G["HP: work with 1/aₙ"]
  F -->|no| H["Check power sums or telescoping"]
```

## 2. Geometric Progressions (GP)

A **GP** multiplies by a fixed **common ratio r**: a, ar, ar², …

- **nᵗʰ term:** aₙ = arⁿ⁻¹
- **Sum:** Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1; equivalently a(1 − rⁿ)/(1 − r).
- **Infinite sum (|r| < 1 only):** S∞ = a/(1 − r).
- Three numbers x, y, z in GP ⇔ **y² = xz**.

**Example 4 (JMI 2022 Q19):** x, 2x+2, 3x+3 are in GP; find the 4th term.
- GP condition: (2x+2)² = x(3x+3) ⇒ 4x² + 8x + 4 = 3x² + 3x ⇒ x² + 5x + 4 = 0 ⇒ x = −1 or −4.
- x = −1 gives terms −1, 0, 0 — a GP cannot contain 0, so **reject x = −1**.
- x = −4: terms −4, −6, −9 with r = 3/2. Fourth term = −9 × 3/2 = **−13.5**.

> **Trap:** Always reject roots that make a term zero (or make r undefined). Examiners plant x = −1 style decoys deliberately.

**Example 5 (NIMCET 2023 Q9):** The infinite sum of a decreasing GP equals the maximum of f(x) = x³ + 3x − 9 on [−2, 3], and the difference of the first two terms equals f′(0). Find r.
- f′(x) = 3x² + 3 > 0, so f is increasing: max = f(3) = 27 + 9 − 9 = 27. Hence a/(1−r) = 27.
- a − ar = a(1−r) = f′(0) = 3.
- Divide the second by the first: (1−r)² = 3/27 = 1/9 ⇒ 1−r = ±1/3.
- Decreasing GP with positive sum needs 0 < r < 1 ⇒ r = **2/3**.

This is the classic NIMCET "cross-topic" style: a calculus wrapper around two GP equations. Don't panic at f(x) — extract the two numbers and move on.

## 3. Infinite GP Variants & Mixed Series

CUET 2026 turned infinite GPs into a matching question with four disguises (CUET 2026 Q38). Each is a standard pattern:

**Pattern A — irrational ratio:** (√2+1) + 1 + (√2−1) + … Here r = 1/(√2+1) = √2−1 (rationalize!). S = (√2+1)/(1−(√2−1)) = (√2+1)/(2−√2). Multiply top and bottom by (2+√2): S = (4+3√2)/2.

**Pattern B — interleaved GPs:** 1/2 + 1/3² + 1/2³ + 1/3⁴ + … Split into two independent GPs: odd positions (1/2, 1/8, …) sum to (1/2)/(1−1/4) = 2/3; even positions (1/9, 1/81, …) sum to (1/9)/(1−1/9) = 1/8. Total = 2/3 + 1/8 = **19/24**.

**Pattern C — product with GP exponents:** 6^(1/2) × 6^(1/4) × 6^(1/8) × … = 6^(1/2+1/4+1/8+…) = 6¹ = **6**. Products add exponents; the exponent is itself an infinite GP.

**Pattern D:** 8 + 4√2 + 4 + … has r = 1/√2, so S = 8/(1 − 1/√2) = (8√2)/(√2−1) = **8(2+√2)**.

**Finite GP in disguise (NIMCET 2024 Q11):** x = 1 + ⁶√2 + ⁶√4 + ⁶√8 + ⁶√16 + ⁶√32. Put t = 2^(1/6); then x = 1 + t + t² + t³ + t⁴ + t⁵ = (t⁶−1)/(t−1) = (2−1)/(t−1) = 1/(t−1). So 1 + 1/x = 1 + (t−1) = t, and (1 + 1/x)²⁴ = t²⁴ = 2⁴ = **16**.

> **Trick:** Whenever you see repeated radicals like ⁶√2, ⁶√4, ⁶√8…, substitute t = the smallest radical. The expression becomes a polynomial or GP in t.

**Logs ↔ progressions (CUET 2025 Q22):** If a, b, c are in GP and a^(1/x) = b^(1/y) = c^(1/z) = k, then a = kˣ, b = kʸ, c = kᶻ. The GP condition b² = ac becomes k²ʸ = k^(x+z) ⇒ 2y = x + z, so **x, y, z are in AP**. General principle: taking logs turns a GP into an AP of logarithms.

**Assertion–Reason (CUET 2026 Q31):** Is 1/3, −1/2, 3/4, −9/8, … an AP? Check ratios: each is −3/2 times the previous — it's a **GP, not an AP**, so the assertion is false. The reason "a constant sequence is the only sequence that is both AP and GP" is true (d = 0 and r = 1 simultaneously force all terms equal, and non-zero for GP). Answer: **A false, R true**.

## 4. Harmonic Progressions (HP)

A sequence is an **HP** when its **reciprocals form an AP**. There is no direct sum formula — always convert.

- nᵗʰ term of HP = 1/[A + (n−1)D], where A, D belong to the reciprocal AP.
- Three numbers in HP ⇔ 2/b = 1/a + 1/c ⇔ b = 2ac/(a+c) (the harmonic mean).

**Example 6 (NIMCET 2022 Q18):** In an HP the pᵗʰ term is q and the qᵗʰ term is p. Find the (pq)ᵗʰ term.
- Reciprocal AP: 1/q = A + (p−1)D and 1/p = A + (q−1)D.
- Subtract: 1/q − 1/p = (p−q)D ⇒ (p−q)/(pq) = (p−q)D ⇒ D = 1/(pq). Back-substitute: A = 1/(pq).
- (pq)ᵗʰ reciprocal = A + (pq−1)D = 1/(pq) + (pq−1)/(pq) = 1. Term = **1**.

> **Remember:** The mirror AP result — pᵗʰ term q, qᵗʰ term p ⇒ (pq)ᵗʰ term **0** — is worth memorizing alongside. HP gives 1, AP gives 0. Examiners swap them.

**Example 7 (NIMCET 2022 Q39):** Which term of √5/3, √5/4, 1/√5, … is √5/13? Rewrite 1/√5 = √5/5. The terms are √5/(n+2) — an HP whose denominators 3, 4, 5, … form an AP. √5/13 needs n + 2 = 13 ⇒ n = **11**.

**Example 8 (NIMCET 2023 Q17):** a, b, c, d in HP and the AM of ab, bc, cd is 9. Find ad.
- Reciprocals: A, A+D, A+2D, A+3D. Then ab = 1/[A(A+D)], etc.
- Telescoping: 1/[A(A+D)] = (1/D)(1/A − 1/(A+D)). So ab + bc + cd = (1/D)(1/A − 1/(A+3D)) = 3/[A(A+3D)] = **3ad**.
- Given sum = 3 × 9 = 27 ⇒ 3ad = 27 ⇒ ad = **9**.

## 5. AM, GM, HM — Means and Inequalities

For two positive numbers a, b:
- **AM** = (a+b)/2, **GM** = √(ab), **HM** = 2ab/(a+b).
- **AM ≥ GM ≥ HM**, equality iff a = b. For n positive numbers: AM = (Σaᵢ)/n, GM = (∏aᵢ)^(1/n), HM = n/Σ(1/aᵢ).
- **GM² = AM × HM** — the three means are in GP.

**Recovering the numbers from two means** is the single most repeated pattern. From AM you get a+b; from GM you get ab; from HM plus AM you also get ab. Then a, b are roots of **t² − (a+b)t + ab = 0**.

**Example 9 (NIMCET 2026 Q16):** AM = 5, HM = 3.2. Then a+b = 10 and 2ab/10 = 3.2 ⇒ ab = 16. Quadratic: t² − 10t + 16 = 0 ⇒ (t−2)(t−8) = 0 ⇒ numbers **2 and 8**.

**Example 10 (JMI 2024 Q35):** AM = 15/2, GM = 6. Then a+b = 15, ab = 36 ⇒ t² − 15t + 36 = 0 ⇒ t = 12 or 3 ⇒ **12 and 3**.

```mermaid
flowchart LR
  A["AM given"] --> B["a + b = 2·AM"]
  C["GM given"] --> D["ab = GM²"]
  E["HM given"] --> F["ab = HM·(a+b)/2"]
  B --> G["t² − (a+b)t + ab = 0"]
  D --> G
  F --> G
  G --> H["Roots are the two numbers"]
```

**Inserting means.** Inserting n GMs G₁…Gₙ between b and c makes b, G₁, …, Gₙ, c a GP. Two key results, both asked:

**Example 11 (JMI 2023 Q22):** a is the AM of b and c; G₁, G₂ are two GMs between them. Then b, G₁, G₂, c in GP gives G₁² = bG₂ and G₂² = G₁c, so G₁³ = b²c and G₂³ = bc². Hence G₁³ + G₂³ = bc(b+c) = bc·2a = **2abc**.

**Example 12 (NIMCET 2024 Q20):** One AM 'a' and two GMs p, q inserted between x, y: 2a = x+y, p² = xq, q² = py ⇒ p³ + q³ = p·xq + q·py = pq(x+y) = **2apq**. Same identity, different letters — NIMCET and JMI asked the identical fact in different years.

> **Remember:** Sum of n GMs inserted between a and b = a·r(1−rⁿ)/(1−r) where r = (b/a)^(1/(n+1)); product of n GMs = (√ab)ⁿ = GMⁿ. The cube identity G₁³ + G₂³ = 2·AM·G₁G₂ is the tested favorite.

## 6. Power Sums Σn, Σn², Σn³ (Explicit in NIMCET 2026)

Memorize cold:
- **Σk = n(n+1)/2** (JMI 2025 Q39 asked this verbatim)
- **Σk² = n(n+1)(2n+1)/6**
- **Σk³ = [n(n+1)/2]² = (Σk)²**

**Example 13 (NIMCET 2026 Q21):** Aₖ = AM of squares of first k naturals = (k+1)(2k+1)/6. Then 6Aₖ − 3k = (k+1)(2k+1) − 3k = 2k² + 1. So Σₖ₌₁ⁿ(2k² + 1) = 2·n(n+1)(2n+1)/6 + n. Test small n (options are 1–4): at n = 3, Σk² = 14, giving 2(14) + 3 = **31** ✓ ⇒ n = **3**.

> **Trick:** When options are tiny integers, plug them in instead of solving the cubic. n = 3 takes ten seconds.

**Alternating sums (NIMCET 2026 Q25):** Solve (Σₖ₌₁ⁿ(−1)ᵏ⁻¹k)² − Σₖ₌₁ⁿ(−1)ᵏ⁻¹k² + 2450 = 0.
- For **odd n**: 1 − 2 + 3 − … + n = (n+1)/2, and 1² − 2² + 3² − … + n² = n(n+1)/2 (pair terms: (2j−1)² − (2j)² = −(4j−1), then add the last n²; the closed form is n(n+1)/2).
- Equation: (n+1)²/4 − n(n+1)/2 + 2450 = 0 ⇒ (n+1)(1−n)/4 = −2450 ⇒ n² − 1 = 9800 ⇒ n² = 9801 ⇒ n = **99** (odd ✓, consistent with the case assumption).

**The full-length AP workout (NIMCET 2025 Q12):** t₁…t₅₅ in AP, Σᵢ₌₀¹⁸ t₃ᵢ₊₁ = 1197, t₇ + 3t₂₂ = 174; find b if Σᵢ₌₁⁹ tᵢ² = 947b.
- t₁, t₄, …, t₅₅ is itself an AP of 19 terms (common difference 3d) with middle term t₂₈. Sum = 19·t₂₈ = 1197 ⇒ t₂₈ = 63 ⇒ a + 27d = 63.
- t₇ + 3t₂₂ = (a+6d) + 3(a+21d) = 4a + 69d = 174. Substitute a = 63 − 27d: 252 − 108d + 69d = 174 ⇒ d = 2, a = 9. So tᵢ = 2i + 7.
- Σᵢ₌₁⁹(2i+7)² = 4Σi² + 28Σi + 49·9 = 4(285) + 28(45) + 441 = 2841 = 947 × **3** ⇒ b = 3.

This one question uses: sub-sampled AP, middle-term sum, two-equation solve, and all three power sums. If you can do it, the whole section is exam-proof.

## 7. AP Meets Quadratics & Hybrid Sequences

**Example 14 (NIMCET 2026 Q17):** Roots of 3x² − px + q = 0 are the 10ᵗʰ and 11ᵗʰ terms of an AP with d = 3/2, and S₁₁ = 88. Find q − 2p.
- S₁₁ = (11/2)(2a + 10·(3/2)) = 88 ⇒ 2a + 15 = 16 ⇒ a = 1/2.
- t₁₀ = 0.5 + 9(1.5) = 14; t₁₁ = 15.5.
- Vieta on 3x² − px + q: sum = p/3 = 29.5 ⇒ p = 88.5; product = q/3 = 14 × 15.5 = 217 ⇒ q = 651.
- q − 2p = 651 − 177 = **474**.

**Example 15 (JMI 2022 Q20):** 21 terms; first 11 in AP (d = 2), last 11 in GP (r = 2) — they share term 11. Middle term of AP = middle term of GP; find the middle term of the whole sequence (term 11).
- AP middle = t₆ = a + 10. GP starts at t₁₁ = a + 20; its middle is its 6th term = (a+20)·2⁵ = 32(a+20).
- a + 10 = 32(a+20) ⇒ −31a = 630 ⇒ a = −630/31.
- t₁₁ = a + 20 = (−630 + 620)/31 = **−10/31**.

> **Trick:** In hybrid-sequence questions, name the shared term first — it is the bridge between the two formulas.

## 8. Telescoping & Special Series

**Telescoping** means writing each term as a difference f(k) − f(k+1) so the sum collapses to f(first) − f(last). Standard splits: 1/[n(n+1)] = 1/n − 1/(n+1); 1/[n(n+2)] = ½(1/n − 1/(n+2)).

```mermaid
flowchart LR
  A["Term = f(k) − f(k+1)"] --> B["Write terms k = 1 to n−1"]
  B --> C["Interior terms cancel in pairs"]
  C --> D["Sum = f(1) − f(n)"]
```

**Example 16 (NIMCET 2022 Q7):** a₁…aₙ in AP with difference d; evaluate sin d·(cosec a₁ cosec a₂ + … + cosec aₙ₋₁ cosec aₙ).
- sin d·cosec aₖ cosec aₖ₊₁ = sin(aₖ₊₁ − aₖ)/(sin aₖ sin aₖ₊₁) = **cot aₖ − cot aₖ₊₁** (expand sin(A−B)).
- Sum telescopes to **cot a₁ − cot aₙ**.

**Factorial telescoping (NIMCET 2024 Q25):** 2/3! + 4/5! + 6/7! + … Write 2r/(2r+1)! = [(2r+1) − 1]/(2r+1)! = 1/(2r)! − 1/(2r+1)!. The series becomes (1/2! − 1/3!) + (1/4! − 1/5!) + … = e⁻¹ − 1 + 1 = **e⁻¹**, using e⁻¹ = 1 − 1 + 1/2! − 1/3! + …

**Exponential series (JMI 2023 Q21):** 2²/2! + 2⁴/4! + 2⁶/6! + … = (e² + e⁻²)/2 − 1 (add the two exponential series, halve, remove the constant 1) = (e² − 1)²/(2e²), since (e²+e⁻²−2)/2 = (e − e⁻¹)²/2.

> **Remember:** eˣ = Σxⁿ/n!, e⁻ˣ = Σ(−x)ⁿ/n!. Even-power part = (eˣ+e⁻ˣ)/2, odd-power part = (eˣ−e⁻ˣ)/2. Both factorial-series PYQs are one line with these.

**Inequality pattern (NIMCET 2022 Q9):** For any reals a₁…aₙ, which holds? By **Cauchy–Schwarz**, (Σaᵢ)² = (Σ1·aᵢ)² ≤ (Σ1²)(Σaᵢ²) = n·Σaᵢ². So **n·Σaᵢ² ≥ (Σaᵢ)²** — equivalently, mean of squares ≥ square of mean (a direct AM–QM style consequence). Equality iff all aᵢ equal.

## Shortcut Tricks & Exam Hacks

1. **Two unknowns, two equations.** Nearly every AP/GP question is just a and d (or a and r) from two given facts. Write both equations before computing anything.
2. **Middle-term sum:** odd count ⇒ S = count × middle term. Kills NIMCET 2025 Q12's 19-term sum instantly.
3. **Means → quadratic:** a+b from AM, ab from GM² or from HM·AM. Roots of t² − (sum)t + product = 0 are the numbers. Check options first — often only one pair has the right sum.
4. **GM² = AM·HM** — if two means are given, the third is free. Also AM ≥ GM ≥ HM eliminates impossible option values.
5. **Symmetric selection:** a−d, a, a+d (AP) and a/r, a, ar (GP) for sum/product conditions.
6. **HP: flip immediately.** Every HP question becomes an AP question in one step; never look for an HP sum formula.
7. **pᵗʰ = q, qᵗʰ = p:** AP ⇒ (pq)ᵗʰ term 0; HP ⇒ (pq)ᵗʰ term 1. Memorize the pair.
8. **Power sums:** Σn = n(n+1)/2, Σn² = n(n+1)(2n+1)/6, Σn³ = (Σn)². For Σ(aᵢ+b)² expand into all three.
9. **Alternating sums for odd n:** Σ(−1)ᵏ⁻¹k = (n+1)/2; Σ(−1)ᵏ⁻¹k² = n(n+1)/2. Verify parity of the answer against the case you assumed.
10. **Small options ⇒ substitute.** NIMCET 2026 Q21 offers n ∈ {1,2,3,4}; plugging beats algebra.
11. **Infinite GP sanity:** |r| < 1 required; rationalize irrational r before using a/(1−r); split interleaved series into separate GPs.
12. **Telescoping radar:** products of consecutive terms in denominators, cosec·cosec with an AP, or r/(r+1)! patterns all scream f(k) − f(k+1).

## FAQ — PYQ Patterns

### Q: How do I find a term or first term from a linear formula or one term plus d?
Substitute directly: aₙ = 4n+6 gives a₁₅ = 66; a + 4d = 20 with d = 3 gives a = 8. Asked in JMI 2024 (Q34) and JMI 2025 (Q40); the Σn formula itself was JMI 2025 Q39.

### Q: Three numbers in AP with given sum and product — how do I start?
Take a−d, a, a+d. Sum fixes a, product fixes d². JMI 2022 Q18: sum −3, product 8 ⇒ −4, −1, 2, sum of squares 21.

### Q: Terms given as expressions in x are in GP — find a later term?
Apply (middle)² = product of neighbors, solve the quadratic, reject roots creating zero terms, then extend by r. JMI 2022 Q19 gave 4th term −13.5.

### Q: An infinite GP question wrapped in a calculus maximum?
Extract the two numbers (max value = S∞, derivative value = a(1−r)), divide the equations to get (1−r)², choose the root with 0 < r < 1. NIMCET 2023 Q9 ⇒ r = 2/3.

### Q: How do I handle interleaved or irrational-ratio infinite series?
Split alternating-position terms into two GPs; rationalize r = √2−1 type ratios; products of powers add exponents (a GP in the exponent). All four variants in CUET 2026 Q38; radical finite GP in NIMCET 2024 Q11.

### Q: If a, b, c in GP and a^(1/x) = b^(1/y) = c^(1/z), what progression do x, y, z form?
Set the common value k, write a = kˣ etc.; b² = ac forces 2y = x+z — an AP. CUET 2025 Q22. The AP/GP-duality assertion (constant sequence is both) was CUET 2026 Q31.

### Q: HP questions where pᵗʰ term is q and qᵗʰ term is p?
Reciprocals form an AP; solve for A = D = 1/(pq); the (pq)ᵗʰ term is 1. NIMCET 2022 Q18. Locating a term like √5/13 in √5/3, √5/4, … is denominator matching: n = 11 (NIMCET 2022 Q39).

### Q: HP with a condition on ab + bc + cd?
Telescope in the reciprocal AP: ab+bc+cd = 3ad. AM 9 ⇒ sum 27 ⇒ ad = 9. NIMCET 2023 Q17.

### Q: Two means given — recover the numbers?
AM & HM (NIMCET 2026 Q16: 5 and 3.2 ⇒ 2, 8) or AM & GM (JMI 2024 Q35: 15/2 and 6 ⇒ 12, 3): build t² − (sum)t + product = 0.

### Q: One AM and two GMs inserted between two numbers — what is p³ + q³?
p³ + q³ = pq(x+y) = 2·AM·pq. NIMCET 2024 Q20 and JMI 2023 Q22 (answer 2abc) are the same identity.

### Q: Power-sum equations like Σ(6Aₖ − 3k) = 31 or alternating-sum quadratics?
Reduce to Σk² and Σk using the standard formulas, then test the small options (n = 3), or use odd-n alternating formulas and solve n² = 9801 ⇒ 99. NIMCET 2026 Q21, Q25.

### Q: A long AP with a sub-sampled sum and a squares-sum?
19 evenly spaced terms sum to 19 × middle; two equations give a, d; expand Σ(2i+7)² via all three power sums. NIMCET 2025 Q12 ⇒ b = 3.

### Q: AP terms as roots of a quadratic?
Find the terms from Sₙ and d, then Vieta with the leading coefficient: for 3x² − px + q, sum = p/3, product = q/3. NIMCET 2026 Q17 ⇒ q − 2p = 474. Hybrid AP+GP 21-term sequence: JMI 2022 Q20 ⇒ −10/31.

### Q: Trigonometric or factorial telescoping series?
Convert each term to a difference: sin d·cosec aₖ cosec aₖ₊₁ = cot aₖ − cot aₖ₊₁ (NIMCET 2022 Q7); 2r/(2r+1)! = 1/(2r)! − 1/(2r+1)! giving e⁻¹ (NIMCET 2024 Q25); even-power exponential series = (e²−1)²/2e² (JMI 2023 Q21).

### Q: Which inequality relates n·Σaᵢ² and (Σaᵢ)²?
n·Σaᵢ² ≥ (Σaᵢ)² by Cauchy–Schwarz (or mean-of-squares ≥ square-of-mean). NIMCET 2022 Q9.

## Quick Revision Sheet

- AP: aₙ = a+(n−1)d; Sₙ = n/2(2a+(n−1)d) = n/2(first+last); 2b = a+c for AP.
- GP: aₙ = arⁿ⁻¹; Sₙ = a(rⁿ−1)/(r−1); S∞ = a/(1−r), |r|<1; b² = ac for GP.
- HP ⇔ reciprocals in AP; nᵗʰ term = 1/(A+(n−1)D); no sum formula.
- pᵗʰ=q, qᵗʰ=p ⇒ (pq)ᵗʰ term: AP → 0, HP → 1.
- AM=(a+b)/2, GM=√ab, HM=2ab/(a+b); AM ≥ GM ≥ HM; GM² = AM·HM.
- Numbers from means: roots of t² − 2AM·t + GM² = 0 (or ab = AM·HM).
- Two GMs between b, c: G₁³+G₂³ = bc(b+c) = 2·AM·bc; product of n GMs = GMⁿ.
- Σk = n(n+1)/2; Σk² = n(n+1)(2n+1)/6; Σk³ = [n(n+1)/2]².
- Odd n: Σ(−1)ᵏ⁻¹k = (n+1)/2; Σ(−1)ᵏ⁻¹k² = n(n+1)/2.
- Odd-count AP: S = count × middle term; equally spaced sub-terms form an AP.
- Telescoping: 1/n(n+1) = 1/n − 1/(n+1); sin d/(sin aₖ sin aₖ₊₁) = cot aₖ − cot aₖ₊₁.
- eˣ ± e⁻ˣ halved give even/odd power series; 2r/(2r+1)! = 1/(2r)! − 1/(2r+1)!.
- Cauchy–Schwarz: (Σaᵢ)² ≤ n·Σaᵢ².
- GP → AP under logs; a^(1/x)=b^(1/y)=c^(1/z) with a,b,c in GP ⇒ x,y,z in AP.