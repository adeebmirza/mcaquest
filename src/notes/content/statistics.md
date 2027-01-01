Statistics turns raw data into a few numbers that describe its centre (mean, median, mode) and spread (variance, standard deviation, mean deviation). It is tested in **all three exams** — the digest holds 15 NIMCET, 4 CUET and 8 JMI PYQs — and the revised NIMCET 2026 syllabus explicitly includes statistics with moments (and it delivered four statistics questions in 2026 alone). The recurring templates are: correcting misread observations, reconstructing data from mean/variance, grouped-data median and mode, combined datasets, and property-based "which statement is false" items. This note covers every one of those patterns with full working, flags two questions with inconsistent printed data, and gives you the Σx / Σx² bookkeeping method that solves half the paper's statistics questions mechanically.

## 1. Mean — Simple, Weighted, Combined, Frequency

**Arithmetic mean** x̄ = Σx/n. For frequencies: x̄ = Σfᵢxᵢ/Σfᵢ. For groups combined: **combined mean = (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂)** — a weighted average, never the plain average of the two means unless n₁ = n₂.

**Example 1 — combined mean (NIMCET 2025 Q5):** 40 females averaging 5.15 ft, 20 males averaging 5.66 ft. Combined = (40×5.15 + 20×5.66)/60 = (206 + 113.2)/60 = 319.2/60 = **5.320 ft**. Notice it sits closer to 5.15 — the bigger group pulls the mean toward itself.

**Example 2 — frequency mean, solve for x (JMI 2022 Q28):** values 3, 5, 7, 4 with frequencies x, x+4, x−3, x+8; mean 4.

Σfx = 3x + 5(x+4) + 7(x−3) + 4(x+8) = 19x + 31; Σf = 4x + 9.
(19x + 31)/(4x + 9) = 4 → 19x + 31 = 16x + 36 → **x = 5/3**.

> **Trick:** Weighted mean = total of all values ÷ total count. Rebuild Σfx and Σf symbolically; the equation is always linear in the unknown frequency.

> **Remember:** Mean uses EVERY observation, so it changes when any value changes — unlike the median (Section 2). This contrast is itself a PYQ.

## 2. Median and Percentiles — Position, Not Value

The **median** is the middle value of sorted data: the ((n+1)/2)-th for odd n, the average of the two middle values for even n. Percentile Pₖ (nearest-rank convention used by NIMCET): compute position k·n/100 and **round up** to the next integer index.

**Example 3 — median is position-proof (JMI 2022 Q24):** 9 distinct observations, median 20.5 (the 5th value). Increase each of the largest 4 by 2 — they stay the largest 4, the 5th value is untouched → median **remains the same**.

**Example 4 — percentiles (NIMCET 2022 Q46):** data 32, 49, 23, 29, 118 → sorted 23, 29, 32, 49, 118. P₁₀: position 10×5/100 = 0.5 → round up to 1st → **23**. P₅₀: 50×5/100 = 2.5 → round up to 3rd → **32**.

**Example 5 — combined median bounds (NIMCET 2024 Q41):** set A has median 2, set B median 4. The combined median must lie between the two individual medians (2 and 4), so it is **at least 2**. (Exam-level fact: merging cannot push the middle below both middles.)

### Grouped data median

Median = **l + ((N/2 − cf)/f)·h**, where l = lower boundary of the median class (the class where cumulative frequency first reaches N/2), cf = cumulative frequency BEFORE that class, f = its frequency, h = class width.

**Example 6 — missing frequencies (NIMCET 2023 Q7):** classes 10–20 … 70–80 with frequencies 180, f₁, 34, 180, 136, f₂, 50; total 685, median 42.6.

- Known frequencies sum to 580 → f₁ + f₂ = 105.
- Median 42.6 lies in 40–50: l = 40, f = 180, h = 10, cf = 180 + f₁ + 34 = 214 + f₁, N/2 = 342.5.
- 42.6 = 40 + (342.5 − 214 − f₁)·10/180 → 2.6×18 = 128.5 − f₁ → f₁ = 81.7 ≈ **82**, so f₂ = **23**.

(The data force a non-integer f₁; the intended answer rounds to 82, 23 — pick the option satisfying both the total and the median equation as closely as possible.)

> **Trick:** The **ogive** (cumulative frequency curve) locates the median graphically: read the x-value at height N/2 — a true statement CUET 2024 Q20 tested.

## 3. Mode and the Empirical Relation

**Mode** = most frequent value. For grouped data, the **modal class** is the class with highest frequency, and

Mode = **l + ((f₁ − f₀)/(2f₁ − f₀ − f₂))·h** (f₁ = modal frequency, f₀ = previous, f₂ = next).

**Example 7 — grouped mode (NIMCET 2026 Q12):** classes 20–25 … 45–50 with frequencies 8, 14, 20, 18, 10, 6. Modal class 30–35 (f₁ = 20, f₀ = 14, f₂ = 18, h = 5): Mode = 30 + (6/(40−14−18))×5 = 30 + (6/8)×5 = **33.75**.

**Empirical relation (moderately skewed data): Mode ≈ 3·Median − 2·Mean.**

**Example 8 — exponential twist (NIMCET 2024 Q45):** mean 1, median 3ˣ, mode 9ˣ. Then 9ˣ = 3·3ˣ − 2. Put t = 3ˣ: t² − 3t + 2 = 0 → t = 1 or 2 → mode = t² = **1 or 4**.

```mermaid
flowchart TD
  A["Find the centre of data"] --> B{"Data type?"}
  B -->|"Raw list"| C["Mean = sum/n<br/>Median = middle of sorted"]
  B -->|"Frequencies"| D["Mean = sum(fx)/sum(f)<br/>Mode = highest frequency value"]
  B -->|"Class intervals"| E["Median: l + ((N/2 − cf)/f)h"]
  E --> F["Mode: l + ((f1 − f0)/(2f1 − f0 − f2))h"]
  C --> G["Check: Mode ≈ 3 Median − 2 Mean"]
  D --> G
  F --> G
```

> **Remember:** Mean–median–mode ordering diagnoses skew: symmetric → all equal; the empirical formula Mode = 3Median − 2Mean was a TRUE statement in CUET 2024 Q20's multi-statement item (along with the ogive fact and a digits-counting fact: two-digit even numbers from 1–5 = 2×5 = 10).

## 4. Variance and Standard Deviation — the Σx² Engine

**Variance σ² = Σ(x − x̄)²/n = Σx²/n − x̄²**; **SD σ = √variance**. The second form is the exam engine: everything reduces to bookkeeping **Σx and Σx²**.

Master identity: **Σx² = n(σ² + x̄²)**.

**Example 9 (JMI 2023 Q25):** n = 100, mean 50, SD 5 → Σx² = 100(25 + 2500) = **252,500**.

**Example 10 — small data (JMI 2024 Q39):** values 4.2, 4.3, 4.0, 4.1. Mean = 4.15; deviations 0.05, 0.15, −0.15, −0.05; squared sum = 0.05; variance = 0.05/4 = **0.0125**. **Discrepancy flag:** the printed key says 0.3, which does not match the printed data under either n or n−1 division (0.0125 or ≈0.0167) — the data or key appears mistranscribed. The method is what matters: mean → deviations → square → average.

**Example 11 — sample SD uses n − 1 (NIMCET 2026 Q11):** seven throws 14.5, 15.2, 16.8, 17.1, 15.9, 16.3, 14.7. Σx = 110.5 → mean ≈ 15.79. Σ(x − x̄)² ≈ 6.209. **Sample** variance divides by n − 1 = 6: s² ≈ 1.0348 → s ≈ **1.02**. (Dividing by 7 would give ≈0.94 — the distractor 0.96 exploits this. Read "sample" carefully!)

**Definition pipeline (CUET 2026 Q33):** the correct order of steps is: compute mean (A) → take deviations xᵢ − x̄ (D) → square and sum (B) → divide by n (C). Answer **A, D, B, C**.

```mermaid
flowchart LR
  A["Step A: mean x̄"] --> D["Step D: deviations xᵢ − x̄"]
  D --> B["Step B: square and sum"]
  B --> C["Step C: divide by n"]
  C --> V["Variance; sqrt gives SD"]
```

**Properties (NIMCET 2025 Q34 — find the FALSE statement):**

| Statement | True/False |
|---|---|
| Variance has the same units as the data | **FALSE — squared units** |
| SD ≥ mean deviation about the mean | True |
| SD changes under a change of scale | True |
| Σ of squared deviations is minimum about the mean | True |

> **Trap:** Variance is in SQUARED units (cm² for cm data); SD restores the original units. This single fact was the answer in NIMCET 2025 Q34.

## 5. Shift, Scale, and Special Variances

If every observation becomes y = a + bx: **mean → a + bx̄, SD → |b|σ, variance → b²σ²**. Adding a constant shifts the centre but NOT the spread; multiplying scales the spread by |b|.

**Variance of the first n natural numbers = (n² − 1)/12.** (Mean = (n+1)/2.)

**Example 12 — first 50 even numbers (JMI 2022 Q25):** evens are 2k for k = 1…50 → variance = 2²·(50² − 1)/12 = 4×2499/12 = **833**. Scale rule + the naturals formula, two lines.

**Combined variance:** with d₁ = x̄₁ − x̄c, d₂ = x̄₂ − x̄c (deviations of group means from the combined mean):

σc² = [n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)]/(n₁ + n₂).

**Example 13 (JMI 2022 Q29):** two groups of 5; variances 4 and 5, means 2 and 4. Combined mean 3; d₁ = −1, d₂ = 1. σc² = [5(4+1) + 5(5+1)]/10 = 55/10 = **11/2**. The d² terms add the between-group spread — combining always adds variability unless the means coincide.

> **Trick:** First n naturals: variance (n²−1)/12; first n odds or evens: 4×(n²−1)/12 = (n²−1)/3. For n = 50 evens: 2499/3 = 833 instantly.

## 6. Correcting Misread Observations — the Bookkeeping Pattern

The most repeated NIMCET/CUET template: values were misread; fix the mean and SD by updating Σx and Σx² — subtract the wrong values, add the right ones. Never recompute from scratch.

```mermaid
flowchart TD
  A["Old mean, SD, n given"] --> B["Recover Σx = n·mean"]
  B --> C["Recover Σx² = n(var + mean²)"]
  C --> D["Subtract wrong values,<br/>add correct values in both sums"]
  D --> E["New mean = Σx/n"]
  E --> F["New var = Σx²/n − mean²"]
  F --> G["New SD = square root"]
```

**Example 14 — mean unchanged (NIMCET 2022 Q25):** 25 observations, mean 38; 23 and 38 were misread as 25 and 36. Corrected Σx = 950 − (25+36) + (23+38) = 950 − 61 + 61 = 950 → mean stays **38**. The wrong pair and right pair have equal sums — spot this and answer in 5 seconds.

**Example 15 — mean AND SD (NIMCET 2023 Q6):** n = 100, mean 40, SD 15; scores 25, 35 misread as 52, 53.

- Σx = 4000 − 52 − 53 + 25 + 35 = 3955 → mean **39.55**.
- Σx² = 100(225 + 1600) = 182500 − (52² + 53²) + (25² + 35²) = 182500 − 5513 + 1850 = 178837.
- Variance = 1788.37 − 39.55² = 1788.37 − 1564.2025 = 224.17 → SD ≈ **14.97**.

**Example 16 — variance as a fraction (CUET 2026 Q27):** n = 12, mean 9/2, variance 4; observations 9, 10 should have been 7, 14.

- Σx = 54 − 19 + 21 = 56; Σx² = 12(4 + 81/4) = 291 − (81+100) + (49+196) = 355.
- Variance = 355/12 − (56/12)² = 355/12 − 196/9 = (1065 − 784)/36 = **281/36** → m + n = **317**.

> **Trick:** Keep the pair-sums ready: wrong pair sum vs right pair sum decides the mean shift instantly; squares decide the variance. If the sums match (Example 14), the mean cannot move — eliminate options without computing.

## 7. Mean Deviation and Reconstructing Missing Data

**Mean deviation about the mean** = Σ|x − x̄|/n (absolute values, no squares). SD ≥ MD always.

**Example 17 (JMI 2022 Q27):** marks 25, 35, 45, 55: mean 40; |deviations| 15, 5, 5, 15 → MD = 40/4 = **10**.

**Reconstruction pattern:** given n, mean, variance and some observations, recover the rest via sum and sum-of-squares equations: a + b = Σx − known, a² + b² = Σx² − known squares; then ab = ((a+b)² − (a²+b²))/2 and solve the quadratic t² − (a+b)t + ab = 0.

**Example 18 (NIMCET 2023 Q3):** 5 observations, mean 5, three of them 1, 2, 6; find MD. **Discrepancy flag:** the printed variance "124" is inconsistent — the solution and answer require variance **12.4** (with 124 the unknowns are irrational). Working with 12.4:

- Σx = 25 → a + b = 25 − 9 = 16. Σx² = 5(12.4 + 25) = 187 → a² + b² = 187 − 41 = 146.
- ab = (256 − 146)/2 = 55 → t² − 16t + 55 = 0 → t = 5, 11.
- Data: 1, 2, 5, 6, 11. Deviations from 5: 4, 3, 0, 1, 6 → MD = 14/5 = **2.8**.

The same pattern appeared as **CUET 2024 Q17, officially DROPPED** (full marks to all): printed mean 5.2 and variance 27.296 force a + b = 16 but a² + b² = 225.68, impossible for the integer options — a genuinely inconsistent question. Learn the method, don't memorize the broken numbers.

**Example 19 — missing value for mean = median = mode (NIMCET 2026 Q13):** data 10, 4, 11, 6, 17, 15, 9, 8, x. Known sum = 80. Try x = 10: sum 90 → mean 10; sorted 4, 6, 8, 9, 10, 10, 11, 15, 17 → median (5th) = 10; mode = 10 (only repeat). All three equal → **x = 10**. Strategy: the mode must be a repeated value, so x should equal an existing observation; test the options as repeats and check the mean.

## 8. Moments, Kurtosis, CV, and the Normal Curve

**Moments about a point a:** μᵣ′ = Σ(x − a)ʳ/n. Then **mean = a + μ₁′** and **variance = μ₂′ − (μ₁′)²**.

**Example 20 (NIMCET 2022 Q36):** first three moments about 2 are 1, 16, 40 → mean = 2 + 1 = **3**; variance = 16 − 1² = **15**. (The third moment is a decoy here — it feeds skewness, not mean/variance.)

**Kurtosis:** β₂ = μ₄/μ₂² (fourth central moment over variance squared). β₂ = 3 → normal (**mesokurtic**); β₂ > 3 → **leptokurtic** (peaked); β₂ < 3 → **platykurtic** (flat).

**Example 21 (NIMCET 2026 Q15):** variance 3, μ₄ = 63 → β₂ = 63/9 = 7 > 3 → **leptokurtic**.

**Coefficient of variation CV = (σ/x̄)×100** — a unit-free spread measure; lower CV = more consistent.

**Example 22 (JMI 2024 Q40):** CV = 100, mean 25 → σ = mean = **25**.

**Normal distribution:** convert to z = (x − μ)/σ and use the standard normal CDF Φ; Φ(0) = 0.5, Φ(−z) = 1 − Φ(z).

**Example 23 (NIMCET 2025 Q46):** scores ~ N(500, 100²); Φ(0.5) = 0.691. P(450 < X < 500) = Φ(0) − Φ(−0.5) = 0.5 − (1 − 0.691) = **0.191**.

> **Remember:** CV compares consistency across different units/scales; the smaller CV wins. Moments about ANY point a convert via mean = a + μ₁′, var = μ₂′ − μ₁′² — memorize this pair; NIMCET's new "moments" syllabus word made these live again.

## Shortcut Tricks & Exam Hacks

1. **Everything is Σx and Σx²:** Σx = n·mean, Σx² = n(variance + mean²). Corrections, reconstruction, combined variance — all bookkeeping on these two sums.
2. **Misread pairs with equal sums leave the mean unchanged** (NIMCET 2022 Q25) — check sums before computing.
3. **Shift/scale:** add a → mean shifts, SD unchanged; multiply by b → SD × |b|, variance × b².
4. **First n naturals variance (n²−1)/12;** evens/odds ×4 → (n²−1)/3. First 50 evens: 833.
5. **Combined mean = weighted average;** combined variance adds dᵢ² (group-mean deviations) inside each group's variance.
6. **Median resists changes to extreme values** — top-4 increases leave the 5th of 9 untouched.
7. **Percentiles: position kn/100, round UP** (NIMCET convention): P₁₀ of 5 values → 1st, P₅₀ → 3rd.
8. **Mode ≈ 3Median − 2Mean** — turn it into a quadratic when values are exponential (t = 3ˣ).
9. **Grouped formulas:** median l + ((N/2 − cf)/f)h; mode l + ((f₁−f₀)/(2f₁−f₀−f₂))h. Identify the class FIRST.
10. **"Sample" SD divides by n − 1;** population by n. The distractors always include the wrong divisor's value.
11. **Variance has squared units** — the classic false statement; SD ≥ MD; squared deviations minimal about the mean.
12. **Reconstruct two unknowns:** sum + sum of squares → product → quadratic.
13. **mean = median = mode:** make x repeat an existing value, then verify the mean.
14. **β₂ = μ₄/σ⁴:** > 3 lepto, = 3 meso/normal, < 3 platy. CV = 100σ/x̄; CV = 100 ⇒ σ = mean.
15. **Normal questions:** z-score, then Φ(0) = 0.5 and Φ(−z) = 1 − Φ(z).

## FAQ — PYQ Patterns

### Q: How do I correct a mean (and SD) when observations were misread?
Update Σx and Σx² by removing wrong values and adding right ones. Mean only: 950 − 61 + 61 → 38 unchanged (NIMCET 2022 Q25). Mean + SD: 39.55 and ≈14.97 (NIMCET 2023 Q6). Variance as fraction: 281/36 → m+n = 317 (CUET 2026 Q27).

### Q: How do I get Σx² from mean and SD?
Σx² = n(σ² + x̄²): 100(25 + 2500) = 252,500. JMI 2023 Q25 — and the same identity powers every correction question.

### Q: How do I combine two groups' means and variances?
Mean: weighted average — 5.320 ft for 40 + 20 students (NIMCET 2025 Q5). Variance: [n₁(σ₁²+d₁²) + n₂(σ₂²+d₂²)]/(n₁+n₂) = 11/2 (JMI 2022 Q29). Combined median lies between the individual medians (NIMCET 2024 Q41).

### Q: What happens to the median when the largest values change?
Nothing, if their order is preserved — the middle position is unchanged (JMI 2022 Q24).

### Q: How do I compute percentiles of a small raw list?
Sort; position = kn/100 rounded up: P₁₀ → 1st value 23, P₅₀ → 3rd value 32 (NIMCET 2022 Q46).

### Q: How do I find missing frequencies from total and median?
Two equations: frequencies sum to N; plug the median class into l + ((N/2 − cf)/f)h. f₁ ≈ 82, f₂ = 23 (NIMCET 2023 Q7).

### Q: How do I find the mode of grouped data?
Modal class = highest frequency; Mode = l + ((f₁−f₀)/(2f₁−f₀−f₂))h = 33.75 (NIMCET 2026 Q12).

### Q: How do I use Mode = 3Median − 2Mean?
Substitute and solve: 9ˣ = 3·3ˣ − 2 → 3ˣ ∈ {1,2} → mode ∈ {1,4} (NIMCET 2024 Q45). It was also a true statement in CUET 2024 Q20 (with the ogive-median fact).

### Q: How do I find the variance of the first 50 even natural numbers?
Scale rule: 4 × Var(1…50) = 4 × (50²−1)/12 = 833 (JMI 2022 Q25).

### Q: How do I compute mean deviation?
Average of ABSOLUTE deviations: marks 25,35,45,55 → MD 10 (JMI 2022 Q27). For reconstructed data 1,2,5,6,11 → MD 2.8 (NIMCET 2023 Q3 — printed variance 124 is a typo for 12.4, flagged in Section 7).

### Q: How do I recover two unknown observations from mean and variance?
Sum and sum-of-squares equations → product → quadratic (Section 7). The CUET 2024 Q17 version was officially dropped because its printed data were inconsistent.

### Q: How do I find x so that mean = median = mode?
x must repeat a value (for a mode); x = 10 gives mean 10, median 10, mode 10 (NIMCET 2026 Q13).

### Q: Sample vs population standard deviation?
Sample divides Σ(x−x̄)² by n−1: seven throws → mean 15.79, s ≈ 1.02 (NIMCET 2026 Q11). The variance step order is mean → deviations → squares → divide (CUET 2026 Q33).

### Q: Which variance/SD statements are false?
"Variance has the same units as the data" is FALSE — squared units (NIMCET 2025 Q34). SD ≥ MD, scale changes SD, and squared deviations are minimal about the mean are all true.

### Q: How do I get mean and variance from moments about a point?
Mean = a + μ₁′, variance = μ₂′ − μ₁′²: about 2 with moments 1, 16 → (3, 15) (NIMCET 2022 Q36).

### Q: How do I classify kurtosis from μ₄ and variance?
β₂ = μ₄/μ₂² = 63/9 = 7 > 3 → leptokurtic (NIMCET 2026 Q15).

### Q: CV given, find SD?
σ = CV·mean/100 = 25 (JMI 2024 Q40). For the lab values 4.2, 4.3, 4.0, 4.1 the correct variance is 0.0125; the printed key 0.3 conflicts with the data (JMI 2024 Q39, flagged in Section 4).

### Q: Normal distribution probability between two scores?
z-convert and use Φ: P(450<X<500) = 0.5 − (1−0.691) = 0.191 (NIMCET 2025 Q46).

### Q: Frequency-table mean with unknown x?
Σfx/Σf = mean → linear equation: (19x+31)/(4x+9) = 4 → x = 5/3 (JMI 2022 Q28).

## Quick Revision Sheet

- Mean = Σx/n; frequency mean = Σfx/Σf; combined mean = (n₁x̄₁+n₂x̄₂)/(n₁+n₂).
- Median = middle of sorted data; ignores extreme-value changes; ogive reads it at N/2.
- Percentile Pₖ: position kn/100, round up.
- Grouped median = l + ((N/2 − cf)/f)h; grouped mode = l + ((f₁−f₀)/(2f₁−f₀−f₂))h.
- Mode ≈ 3Median − 2Mean; symmetric data: mean = median = mode.
- Variance = Σx²/n − x̄²; SD = √var; Σx² = n(σ² + x̄²); Σx = n·x̄.
- Sample variance: divide by n − 1. Variance units = squared data units.
- Shift a: mean + a, SD same. Scale b: mean × b, SD × |b|, var × b².
- Var(first n naturals) = (n²−1)/12; evens/odds = (n²−1)/3.
- Combined variance = [n₁(σ₁²+d₁²) + n₂(σ₂²+d₂²)]/(n₁+n₂), dᵢ = x̄ᵢ − x̄c.
- MD = Σ|x−x̄|/n; SD ≥ MD; squared deviations minimal about mean.
- Corrections: fix Σx and Σx² (subtract wrong, add right), recompute.
- Two unknowns: sum + sum of squares → ab → quadratic.
- Moments about a: mean = a + μ₁′; var = μ₂′ − μ₁′².
- Kurtosis β₂ = μ₄/μ₂²: >3 lepto, =3 meso (normal), <3 platy.
- CV = 100σ/x̄; lower CV = more consistent; CV = 100 ⇒ σ = x̄.
- Normal: z = (x−μ)/σ; Φ(0) = 0.5; Φ(−z) = 1 − Φ(z).