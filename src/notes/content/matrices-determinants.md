Matrices & determinants is the most heavily examined algebra topic in this note set: the digest holds **38 PYQs (NIMCET 10, CUET PG 8, JMI 20)**, and it is one of the few topics explicitly inside **all three** syllabi (NIMCET Algebra, CUET's "algebra through matrices/determinants", JMI Class XII). JMI asks definition-level one-liners every year; CUET loves property-based true/false and matching sets; NIMCET asks row-operation determinants, matrix equations, and consistency of systems. This note covers every pattern in the digest: matrix types, transpose algebra, determinant properties and the zero-detectors, adjoint/inverse identities, Cayley–Hamilton shortcuts, matrix powers, and linear systems.

## 1. Matrix Types — the Definition One-Liners

A matrix is **m×n** (rows × columns). Key square-matrix types:

| Type | Condition | Example fact |
|---|---|---|
| Symmetric | Aᵀ = A, i.e. aᵢⱼ = aⱼᵢ | asked verbatim (JMI 2024 Q15) |
| Skew-symmetric | Aᵀ = −A, aᵢⱼ = −aⱼᵢ; diagonal all 0 | odd-order det = 0 |
| Diagonal | off-diagonal entries 0 | det = product of diagonal |
| Scalar | diagonal, all diagonal entries equal | kI |
| Identity I | diagonal entries 1 | det(I) = 1 any order (JMI 2025 Q41) |
| Upper triangular | aᵢⱼ = 0 for i > j | det = diagonal product |
| Lower triangular | **aᵢⱼ = 0 for i < j** | asked verbatim (JMI 2024 Q14) |
| Idempotent | A² = A | powers stabilize |
| Nilpotent | Aᵏ = 0 for some k | powers terminate |
| Singular | det = 0 | no inverse (JMI 2025 Q69) |

**Both symmetric and skew-symmetric?** Aᵀ = A and Aᵀ = −A force A = −A ⇒ 2A = 0 ⇒ **A is the zero matrix** (CUET 2026 Q22).

**Determinant of diagonal/triangular matrices** = product of diagonal entries (JMI 2025 Q51; CUET 2024 Q16 statement B). The **rank of a diagonal matrix** = number of nonzero diagonal entries — rank 2 for diag(a,b,c) needs exactly two nonzero, e.g. **ab ≠ 0 and c = 0** (JMI 2023 Q30).

> **Trap:** Lower triangular means zeros **above** the diagonal (i < j). Students flip this under pressure — picture the nonzero triangle sitting low-left.

## 2. Matrix Algebra & Transpose Rules

Multiplication is **not commutative**: AB ≠ BA in general. Consequences the exams hammer:

- **(A+B)² = A² + AB + BA + B²** — *not* A² + 2AB + B² unless AB = BA (JMI 2025 Q49: "None of these").
- **AB = 0 does not force A = 0 or B = 0** (JMI 2022 Q37). Example: A = [1 0; 0 0], B = [0 0; 0 1] gives AB = 0 with both nonzero.
- **(AB)ᵀ = BᵀAᵀ** — order reverses. This single rule generates a whole family of PYQs:

**Symmetric A, B ⇒ AB − BA is skew-symmetric** (JMI 2024 Q17, CUET 2024 Q22-A): (AB−BA)ᵀ = BᵀAᵀ − AᵀBᵀ = BA − AB = −(AB−BA).
Similarly **ST + TS is symmetric**, **S + T is symmetric**, and ST − TS is *not* symmetric (CUET 2026 Q37: statements A, B, C true, D false).

**ABA is always symmetric** for symmetric A, B: (ABA)ᵀ = AᵀBᵀAᵀ = ABA. So A(BA) = (AB)A = ABA is symmetric **without** needing AB = BA. CUET 2026 Q30's assertion is true; the reason ("AB symmetric iff AB = BA") is also true but doesn't explain the assertion — answer: **both true, R not the explanation**.

**Anti-commuting matrices (NIMCET 2023 Q28):** B = −A⁻¹BA ⇒ multiply left by A: AB = −BA ⇒ AB + BA = 0. Then (A+B)² = A² + AB + BA + B² = **A² + B²**.

> **Remember:** AB is symmetric ⇔ AB = BA (for symmetric A, B). But sandwiches ABA, AᵀA, AAᵀ are symmetric unconditionally.

## 3. Evaluating Determinants & Row Operations

**2×2:** |a b; c d| = ad − bc. **3×3:** expand along any row/column with cofactors (sign checkerboard + − + / − + − / + − +); pick the row with the most zeros.

**Row-operation rules (the examiner's toolkit):**
1. Swapping two rows flips the sign.
2. Multiplying **one row** by k multiplies the det by k (CUET 2024 Q22-B: "multiplying a determinant by k" scales one row/column only — contrast with matrices below).
3. **Rᵢ → Rᵢ + kRⱼ leaves the det unchanged** — use it to manufacture zeros.
4. Identical or proportional rows ⇒ det = 0.
5. det(Aᵀ) = det(A).

**Example 1 (NIMCET 2022 Q33):** D = |1 1 1; 1 2+x 1; 1 1 2+y|, x,y ≠ 0.
- R₂ → R₂ − R₁ and R₃ → R₃ − R₁: rows (1,1,1), (0,1+x,0), (0,0,1+y).
- Triangular ⇒ D = (1+x)(1+y): **divisible by (x+1) and (y+1)** — not by x or y. The options bait you with "divisible by x and y".

**Example 2 (NIMCET 2026 Q19):** |x x+1 x+3; x+1 x+3 x+6; x+3 x+6 x+10| at x = 2026.
- R₂ → R₂ − R₁ gives (1,2,3); R₃ → R₃ − R₂ gives (2,3,4); then R₃ → R₃ − R₂ gives (1,1,1).
- Expand det of rows (x, x+1, x+3), (1,2,3), (1,1,1) along the first row: x(2−3) − (x+1)(1−3) + (x+3)(1−2) = −x + 2x + 2 − x − 3 = **−1**, independent of x. At x = 2026: **−1**.

> **Trick:** Consecutive-row entries in AP-like patterns ⇒ subtract adjacent rows immediately; big numbers (2026!) collapse to constants. If the answer is independent of x, the options usually include the variable as a decoy.

**Comparison question (CUET 2026 Q34):** order four 3×3 determinants. A has R₂ = 2R₁ ⇒ 0. C = |1 −3 2; 4 −1 2; 3 5 2|: factor 2 from column 3, expand ⇒ 2(23 − 14 + 11) = 40. D = |1 4 9; 4 9 16; 9 16 25| = −8 (row-subtract twice). B = |67 19 21; 39 13 14; 81 24 26| = −43 by direct expansion. Decreasing: **C(40) > A(0) > D(−8) > B(−43)**. Strategy: find the zero by inspection first, then only compute what the options force.

**2×2 matching basics (CUET 2025 Q21):** (λ−1)² = 0 ⇒ λ = 1; |1 2; 2 4| = 0 (proportional rows); |A⁻¹| = 1/|A| = 2 for A = diag(1, ½); matrix equality entry-wise: a+1 = −1 ⇒ a = −2.

## 4. The Zero-Determinant Detectors

Half of all determinant PYQs have answer 0. Check these **before** expanding:

```mermaid
flowchart TD
  A["Suspect det = 0"] --> B{"Rows equal or proportional?"}
  B -->|yes| Z["det = 0"]
  B -->|no| C{"Constant row sums?"}
  C -->|yes| D["C1 → C1+C2+C3, factor out sum"]
  C -->|no| E{"Row = combination of others?"}
  E -->|yes| Z
  E -->|no| F{"Skew-symmetric of odd order?"}
  F -->|yes| Z
  F -->|no| G["Evaluate with row ops"]
```

**Detector 1 — constant row sums (JMI 2022 Q30, repeated as Q33):** |x 3 6; 3 6 x; 6 x 3| = |2 x 7; x 7 2; 7 2 x| = |4 5 x; 5 x 4; x 4 5| = 0 simultaneously. Every row of every matrix sums to x + 9. Apply C₁ → C₁+C₂+C₃: column 1 becomes (x+9)·(1,1,1)ᵀ, so **(x+9) is a factor of each determinant**. All three vanish at x = **−9**. (Circulant determinants also factor as −(x³+y³+z³−3xyz); the row-sum factor is the exam shortcut.)

**Detector 2 — hidden row dependence (CUET 2025 Q25):** |1 1 1; bc ca ab; a(b+c) b(c+a) c(a+b)|. Note a(b+c) = (ab+bc+ca) − bc, so **R₃ = (ab+bc+ca)·R₁ − R₂** ⇒ rows dependent ⇒ k = **0**.

**Detector 3 — cube roots of unity (NIMCET 2025 Q9):** x, y, z are cube roots of 27: 3, 3ω, 3ω² with 1+ω+ω² = 0 ⇒ x+y+z = 0. The circulant |x y z; y z x; z x y| = −(x+y+z)(x²+y²+z²−xy−yz−zx) = **0**.

**Detector 4 — triangle angles (JMI 2022 Q31):** |sin2A sinC sinB; sinC sin2B sinA; sinB sinA sin2C| with A+B+C = π. The angle constraint makes the rows linearly dependent (sin2A = 2sinA cosA and cosA = −cos(B+C) tie the rows together); the determinant is **0**. Exam takeaway: symmetric trig determinants under A+B+C = π are almost always 0 — verify with the equilateral case A=B=C=π/3 if short on time (rows become proportional).

**Detector 5 — skew-symmetric of odd order:** det(A) = det(Aᵀ) = det(−A) = (−1)ⁿ det(A); odd n forces det = −det ⇒ **0**. So CUET 2024 Q16 statement C ("always non-zero") is false; the true statements there are B (triangular det = diagonal product) and D (|adj A| = |A|² for order 3) ⇒ **(B) and (D) only**.

**Column-sum doubling (JMI 2022 Q32):** if |a p x; b q y; c r z| = 16, then the determinant with columns (p+x, a+x, a+p) pattern equals **2 × 16 = 32**: each new column is a sum of two old ones, and expanding by multilinearity leaves exactly two surviving copies of the original (the others have repeated columns).

## 5. Determinant Algebra — |AB|, |kA|, |adj A|, |A⁻¹|

For n×n matrices, memorize this table cold:

| Quantity | Formula | Note |
|---|---|---|
| \|AB\| | \|A\|·\|B\| | even though AB ≠ BA |
| \|kA\| | **kⁿ·\|A\|** | k scales every one of n rows |
| \|Aᵀ\| | \|A\| | |
| \|A⁻¹\| | 1/\|A\| | JMI 2024 Q16 |
| \|adj A\| | **\|A\|ⁿ⁻¹** | order matters! |
| \|A·adj A\| | \|A\|ⁿ | since A·adj A = \|A\|I |

**Why |kA| = kⁿ|A|:** scalar multiplication scales all n rows, and each row scaling pulls out one k. Contrast: multiplying a *determinant* by k scales just one row (CUET 2024 Q22-B).

**Example 3 (NIMCET 2024 Q7):** For invertible A, which is **not always true**? |adj A| ≠ 0 ✓ (|A|ⁿ⁻¹ ≠ 0); |A| ≠ 0 ✓; |AA⁻¹| = |I| = 1 ✓. But |A·adj A| = |A|ⁿ equals 1 whenever |A| = 1 — so "|A(adj A)| ≠ 1" is **not always true**. That's the answer.

> **Trap:** |adj A| = |A|ⁿ⁻¹, not |A|ⁿ. For order 3, |adj A| = |A|² (CUET 2024 Q16-D). And A·adj A = adj A·A = |A|·I is worth memorizing as a matrix identity, not just a determinant one.

## 6. Inverse, Cayley–Hamilton & Matrix Equations

**Inverse exists ⇔ det ≠ 0** (JMI 2025 Q50); then A⁻¹A = AA⁻¹ = I (JMI 2025 Q66) and **A⁻¹ = adj A/|A|**. For 2×2: A⁻¹ = (1/det)·[d −b; −c a] — swap the diagonal, negate the off-diagonal.

**Cayley–Hamilton (2×2):** every matrix satisfies its characteristic equation:
**A² − (tr A)·A + (det A)·I = 0**, where tr A = a + d.

```mermaid
flowchart LR
  A["2×2 matrix A"] --> B["A² − (tr A)A + (det A)I = 0"]
  B --> C["Multiply by A⁻¹"]
  C --> D["A⁻¹ = ((tr A)I − A)/det A"]
```

This converts any polynomial relation into an inverse instantly:

**Example 4 (JMI 2023 Q28):** A² − A = 3I ⇒ A(A − I) = 3I ⇒ **A⁻¹ = (A − I)/3**.

**Example 5 (CUET 2024 Q22-C):** claim "A² − A + I = 0 ⇒ A⁻¹ = A + I" is false: A² − A = −I ⇒ A(A − I) = −I ⇒ A⁻¹ = **I − A**. (Also (A+B)⁻¹ ≠ A⁻¹ + B⁻¹ in general — statement D false; the keyed answer is **(C) and (D) only**.)

> **Trick:** Given any relation A² + pA + qI = 0 with q ≠ 0, divide by A: A⁻¹ = −(A + pI)/q. One line, no adjoint computation.

**Idempotent powers (JMI 2023 Q27):** Z² = Z ⇒ Zᵏ = Z for all k ≥ 1. Binomially, (I+Z)ⁿ = I + (ⁿC₁ + … + ⁿCₙ)Z = **I + (2ⁿ − 1)Z**.

**Example 6 (JMI 2024 Q13):** A² = A ⇒ (I−A)³ + A = I − 3A + 3A² − A³ + A = I − 3A + 3A − A + A = **I**.

**High powers via nilpotents (NIMCET 2025 Q43):** B = [−1 −1 2; 0 −1 −1; 0 0 −1]; sum of entries of B¹⁹.
- Write B = −(I − N) with N = [0 −1 2; 0 0 −1; 0 0 0]; check **N³ = 0**, N² = [0 0 1; 0 0 0; 0 0 0].
- B¹⁹ = −(I−N)¹⁹ = −(I − 19N + ¹⁹C₂N²) (higher terms die) = −(I − 19N + 171N²).
- Entries: [−1 −19 −133; 0 −1 −19; 0 0 −1]. Sum = −3 − 38 − 133 = **−174**.

> **Remember:** For triangular matrices with constant diagonal, split as (diag + nilpotent) and binomial-expand — the nilpotent kills all but 2–3 terms. (NIMCET 2025 Q33, a similar matrix-equation item, was officially **dropped** — full marks to all — because "inverse of the inverse" was ambiguous; don't chase it.)

## 7. Systems of Linear Equations

For AX = B with square A, D = |A|:
- **D ≠ 0:** unique solution — Cramer's rule x = Dₓ/D, y = D_y/D, z = D_z/D (replace the corresponding column by B), or X = A⁻¹B.
- **D = 0:** consistent (infinitely many) or inconsistent (none) — eliminate to check.
- **Homogeneous AX = 0:** always has the trivial solution; **non-trivial solutions ⇔ D = 0**.

```mermaid
flowchart TD
  A["System AX = B"] --> B{"D = |A| ≠ 0?"}
  B -->|yes| C["Unique: X = A⁻¹B or Cramer"]
  B -->|no| D["Eliminate variables"]
  D --> E{"Contradiction like 0 = 5?"}
  E -->|yes| F["No solution"]
  E -->|no| G["Infinitely many solutions"]
```

**Example 7 (NIMCET 2024 Q44):** x+2y+2z = 5; x+2y+3z = 6; x+2y+λz = μ has infinitely many solutions when?
- Subtract eq1 from eq2: z = 1, so x + 2y = 3 (a whole line of solutions).
- Eq3 becomes 3 + λ = μ on that line; it must hold identically with z = 1: 3 + λ·1 = μ along the line only if **λ = 2, μ = 5** (then eq3 = eq1).

**Example 8 (JMI 2023 Q29):** a+2b+3c = 7; 2a+4b+c = 12; 3a+6b+4c = 20. Adding the first two gives 3a+6b+4c = **19**, contradicting the third (= 20) ⇒ **no solution**. Always try adding/subtracting equations before computing determinants — planted contradictions are common.

**Example 9 (NIMCET 2026 Q26):** x+y+z = 1; 4x+9y+16z = 25; 16x+81y+256z = 625. Substitute z = 1−x−y: −12x−7y = 9 and −240x−175y = 369. From the first, y = (−9−12x)/7; substituting: −240x + 225 + 300x = 369 ⇒ 60x = 144 ⇒ x = 12/5 = **36/15** (match the option's form!).

**Example 10 (NIMCET 2026 Q20):** Homogeneous system x + (sinθ)y + (cosθ)z = 0; x + (cosθ)y + (sinθ)z = 0; x − (sinθ)y − (cosθ)z = 0. Adding eq1 and eq3: 2x = 0 ⇒ x = 0. The remaining 2×2 in y, z has non-trivial solutions iff sin²θ − cos²θ = 0 ⇒ cos2θ = 0 ⇒ θ = π/4, 3π/4, 5π/4, 7π/4 — **4 values** in [0, 2π].

> **Trick:** Options like 36/15 vs 15/36 are unsimplified fractions — reduce yours (12/5) and scale to match. For homogeneous systems, first add/subtract equations to kill variables, then set the reduced determinant to 0.

## Shortcut Tricks & Exam Hacks

1. **Zero-detector sweep first:** proportional rows, constant row sums, dependent rows, odd skew-symmetric — half the digest answers are 0.
2. **C₁ → C₁+C₂+C₃** whenever every row sums to the same expression; the sum factors out (JMI's x = −9 triple).
3. **Adjacent-row subtraction** for AP-patterned entries; huge-x determinants become constants (NIMCET 2026 Q19 = −1).
4. **|kA| = kⁿ|A|** vs "multiply a determinant by k" = one row only. Order n appears in |adj A| = |A|ⁿ⁻¹ too.
5. **Inverse from any polynomial relation:** A² + pA + qI = 0 ⇒ A⁻¹ = −(A+pI)/q. Cayley–Hamilton for 2×2: A² − (tr A)A + (det A)I = 0.
6. **(AB)ᵀ = BᵀAᵀ** generates all symmetric/skew results: AB−BA skew, AB+BA symmetric, ABA symmetric for symmetric A, B.
7. **Never assume commutativity:** (A+B)² keeps AB+BA; AB = 0 ⇏ A = 0 or B = 0; (A+B)⁻¹ ≠ A⁻¹+B⁻¹.
8. **Idempotent/nilpotent powers:** Z²=Z ⇒ (I+Z)ⁿ = I+(2ⁿ−1)Z; N³=0 ⇒ binomial truncates after N².
9. **Consistency by elimination** beats determinants for 3-variable systems: look for planted contradictions (eq1+eq2 vs eq3).
10. **Homogeneous non-trivial ⇔ det = 0**; reduce with equation addition first, then solve the trig/parameter condition and count solutions in the given interval.
11. **Match option forms:** 12/5 = 36/15; don't reject your correct answer because it's unsimplified in the options.
12. **Definition one-liners are free marks** (JMI): symmetric aᵢⱼ=aⱼᵢ, lower-triangular zeros at i<j, det(I)=1, singular ⇔ det=0, inverse ⇔ det≠0.

## FAQ — PYQ Patterns

### Q: Definition-level questions on matrix types?
Symmetric: aᵢⱼ = aⱼᵢ (JMI 2024 Q15); lower triangular: zeros for i < j (JMI 2024 Q14); det(I₃) = 1 (JMI 2025 Q41); diagonal det = product (JMI 2025 Q51); singular det = 0 (JMI 2025 Q69); inverse exists ⇔ det ≠ 0 (JMI 2025 Q50); A⁻¹A = I (JMI 2025 Q66); both symmetric & skew ⇒ zero matrix (CUET 2026 Q22).

### Q: Is (A+B)² = A² + 2AB + B²? Does AB = 0 force a zero factor?
No and no — AB ≠ BA in general (JMI 2025 Q49: none of the listed forms; JMI 2022 Q37: not necessary). If B = −A⁻¹BA then AB+BA = 0 and (A+B)² = A²+B² (NIMCET 2023 Q28).

### Q: Symmetric/skew combinations of symmetric matrices?
AB−BA skew (JMI 2024 Q17; CUET 2024 Q22-A); S+T and ST+TS symmetric, ST−TS skew (CUET 2026 Q37); ABA symmetric without commutativity (CUET 2026 Q30: both true, R not the explanation).

### Q: Determinants with variables — divisibility or value at huge x?
Row-subtract to triangular: D = (1+x)(1+y) (NIMCET 2022 Q33); repeated row differences give −1 independent of x (NIMCET 2026 Q19).

### Q: When is a determinant zero without expanding?
Constant row sums ⇒ factor (x+9) ⇒ x = −9 (JMI 2022 Q30/Q33); R₃ = sR₁ − R₂ (CUET 2025 Q25); cube roots of 27 sum to 0 (NIMCET 2025 Q9); triangle-angle sine determinant (JMI 2022 Q31); odd-order skew-symmetric (CUET 2024 Q16-C false).

### Q: Column-sum determinants from a known value?
Pairwise column sums double the determinant: 2 × 16 = 32 (JMI 2022 Q32).

### Q: Which determinant identities are always true?
|adj A| ≠ 0, |A| ≠ 0, |AA⁻¹| = 1 for invertible A; but |A·adj A| = |A|ⁿ can equal 1 (NIMCET 2024 Q7). |A⁻¹| = 1/|A| (JMI 2024 Q16); |adj A| = |A|² for order 3, triangular = diagonal product, proportional rows ⇒ 0, odd skew ⇒ 0 (CUET 2024 Q16); scaling one row vs kⁿ for kA (CUET 2024 Q22-B).

### Q: Inverse from a matrix polynomial?
A²−A = 3I ⇒ A⁻¹ = (A−I)/3 (JMI 2023 Q28); A²−A+I = 0 ⇒ A⁻¹ = I−A, not A+I (CUET 2024 Q22-C).

### Q: Powers like (I+Z)ⁿ, (I−A)³+A, or B¹⁹?
Idempotent: I+(2ⁿ−1)Z (JMI 2023 Q27); (I−A)³+A = I (JMI 2024 Q13); triangular B = −(I−N), N³=0 ⇒ B¹⁹ entries sum −174 (NIMCET 2025 Q43). The ambiguous "inverse of inverse" item NIMCET 2025 Q33 was dropped.

### Q: Consistency / infinitely many / no solution?
Match the third equation to the solution line: λ=2, μ=5 (NIMCET 2024 Q44); eq1+eq2 contradicts eq3 ⇒ no solution (JMI 2023 Q29); eliminate z and solve: x = 36/15 (NIMCET 2026 Q26); rank of diag = count of nonzero entries (JMI 2023 Q30).

### Q: Homogeneous system with a parameter — count θ values?
Non-trivial ⇔ reduced det = 0: cos2θ = 0 gives 4 values in [0,2π] (NIMCET 2026 Q20).

### Q: 2×2 matching computations?
(λ−1)² = 0 ⇒ λ=1; proportional rows ⇒ 0; |A⁻¹| = 2 for diag(1,½); entry equality ⇒ a = −2 (CUET 2025 Q21). Ordering several determinants: spot the 0, compute the rest (CUET 2026 Q34: C > A > D > B).

## Quick Revision Sheet

- Symmetric Aᵀ=A; skew Aᵀ=−A (diag 0, odd-order det 0); both ⇒ zero matrix.
- Lower triangular: aᵢⱼ = 0 for i<j; det(triangular/diagonal) = diagonal product; det I = 1.
- (AB)ᵀ = BᵀAᵀ; AB ≠ BA; (A+B)² = A²+AB+BA+B²; AB=0 ⇏ zero factor.
- Symmetric A,B: AB−BA skew, AB+BA and ABA symmetric; AB symmetric ⇔ AB=BA.
- Row ops: swap flips sign; Rᵢ+kRⱼ unchanged; one row ×k ⇒ det ×k; equal/proportional rows ⇒ 0.
- Constant row sums: C₁→C₁+C₂+C₃ factors the sum; circulant = −(x+y+z)(x²+y²+z²−xy−yz−zx).
- |AB| = |A||B|; |kA| = kⁿ|A|; |Aᵀ| = |A|; |A⁻¹| = 1/|A|; |adj A| = |A|ⁿ⁻¹; A·adj A = |A|I.
- A⁻¹ = adj A/|A|; 2×2: swap diagonal, negate off-diagonal, ÷det; inverse ⇔ det ≠ 0.
- Cayley–Hamilton 2×2: A² − (tr A)A + (det A)I = 0; A²+pA+qI=0 ⇒ A⁻¹ = −(A+pI)/q.
- Idempotent Z²=Z: (I+Z)ⁿ = I+(2ⁿ−1)Z; nilpotent N³=0 truncates binomial powers.
- Cramer x = Dₓ/D; D=0 ⇒ eliminate to decide none vs infinitely many; homogeneous non-trivial ⇔ D=0.
- Rank of diagonal = number of nonzero entries; 1+ω+ω² = 0 kills circulant dets of cube roots.