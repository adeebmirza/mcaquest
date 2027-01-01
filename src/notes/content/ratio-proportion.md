Ratio, proportion and averages form the arithmetic backbone of NIMCET reasoning — **11 PYQs from 2022 to 2026**, more than any other arithmetic family except percentages. They show up everywhere: splitting money, combining ratios, mixture replacement, alligation, restaurant-bill averages, even geometry volume ratios and variance scaling. The unifying idea is the **"part" unit**: write quantities as k × (ratio numbers), let one equation fix k, and read off everything else. This note covers ratios and the proportion identities, distribution and partnership, the full averages toolkit, mixture/alligation methods, and every disguised ratio question NIMCET has actually asked.

## 1. Ratio Basics and Combining Ratios

A ratio a : b compares quantities of the same kind; it is unchanged when both terms are multiplied by the same number. Write actual quantities as **ak and bk** — the single unknown k absorbs the scale.

**Combining two ratios that share a term.** Given A : B = 2 : 3 and B : C = 5 : 8, make B's value agree by scaling to the LCM of 3 and 5 (= 15):

- A : B = 2 : 3 = **10 : 15**
- B : C = 5 : 8 = **15 : 24**
- So A : B : C = **10 : 15 : 24**.

**Example 1 (NIMCET 2026 Q54) — three numbers sum to 98; first : second = 2 : 3, second : third = 5 : 8. Find the second.** Combined ratio 10 : 15 : 24 → numbers 10k, 15k, 24k; 49k = 98 → k = 2. Second = 15 × 2 = **30**.

```mermaid
flowchart LR
  A["A : B = 2 : 3"] --> C["Scale to B = LCM(3,5) = 15"]
  B["B : C = 5 : 8"] --> C
  C --> D["A : B = 10 : 15"]
  C --> E["B : C = 15 : 24"]
  D --> F["A : B : C = 10 : 15 : 24"]
  E --> F
```

> **Trick:** Shortcut for A : B = a : b and B : C = c : d → **A : B : C = ac : bc : bd**. Here 2×5 : 3×5 : 3×8 = 10 : 15 : 24 directly. Memorize the pattern "first×first, second×first, second×second".

## 2. Proportion and the Identity Family

Four numbers are in **proportion** when a : b = c : d, i.e. **ad = bc** (cross-multiplication). Vocabulary: d is the *fourth proportional* (d = bc/a); in a : b = b : c, b is the *mean proportional* (**b = √(ac)**) and c the *third proportional* (c = b²/a).

The classical identities — all provable in one line by cross-multiplication, all occasionally useful for simplifying ratio equations:

| Name | Statement (from a/b = c/d) |
|---|---|
| Invertendo | b/a = d/c |
| Alternendo | a/c = b/d |
| Componendo | (a+b)/b = (c+d)/d |
| Dividendo | (a−b)/b = (c−d)/d |
| Componendo–dividendo | **(a+b)/(a−b) = (c+d)/(c−d)** |

**Example 2 — if (a+b)/(a−b) = 5/1, find a : b.** Apply componendo–dividendo in reverse: (a+b)+(a−b) over (a+b)−(a−b) = (5+1)/(5−1) → 2a/2b = 6/4 → **a : b = 3 : 2**.

**Example 3 — mean proportional of 4 and 25:** √100 = **10**. Third proportional to 4, 6: 6²/4 = **9**.

**Partnership — the highest-value application.** Profits split in the ratio of **capital × time** (money-months):

**Example 4 — A invests ₹5000 for 12 months, B ₹8000 for 9 months; profit ₹22,000.** Money-months: 60,000 : 72,000 = 5 : 6 → A gets 5/11 × 22000 = **₹10,000**, B **₹12,000**. If partners join/leave mid-year, sum each capital × its own duration before forming the ratio.

> **Remember:** Profit ∝ capital × time, NOT capital alone. A smaller investment held longer can out-earn a bigger one held briefly — exam options always include the capital-only split as a trap.

## 3. Distribution: Difference or Share Fixes the Unit

Money split in ratio a : b : c : d → shares ak, bk, ck, dk. ONE extra fact fixes k:

- a difference ("Q gets ₹2000 more than S") → (b − d)k = difference;
- a share ("Q gets ₹5000") → bk = 5000;
- the total → (a+b+c+d)k = total.

**Example 5 (NIMCET 2023 Q54) — P : Q : R : S = 2 : 5 : 4 : 3; Q gets ₹2000 more than S. Total?** (5 − 3)k = 2000 → k = 1000. Total = (2+5+4+3) × 1000 = **₹14,000**.

**Example 6 — A : B = 3 : 4, B : C = 2 : 3, total ₹6500.** A : B : C = 3×2 : 4×2 : 4×3 = 6 : 8 : 12 = 3 : 4 : 6 → 13k = 6500, k = 500 → shares 1500, 2000, 3000.

> **Trick:** Don't compute every share when only the total is asked: total = (sum of ratio terms) × (difference ÷ difference of terms). Here 14 × (2000/2) = 14,000 in one line.

## 4. Averages: The Balance-Point Toolkit

**Average = sum/count**, and the average is the balance point: total excess above it equals total shortfall below it. Four patterns cover everything NIMCET asks:

**(a) Mean of an AP = (first + last)/2.**

**Example 7 (NIMCET 2024 Q54) — mean of consecutive integers from 2 to n.** They form an AP → mean = (2 + n)/2 = **(n + 2)/2**. No summation needed. (Trap option (n+1)/2 is the mean of 1…n.)

**(b) Remove-one problems.** Each "average of the others" gives a triple sum; subtract from the grand total.

**Example 8 (NIMCET 2026 Q57) — A+B+C+D = 10600; without A the average is 1000, without B it's 3220, without C it's 3180. Find D.**

- B+C+D = 3000 → A = 10600 − 3000 = 7600.
- A+C+D = 9660 → B = 940.
- A+B+D = 9540 → C = 1060.
- D = 10600 − 7600 − 940 − 1060 = **1000**.

One-line shortcut: the three triple-sums are (T−A), (T−B), (T−C); adding gives 3T − (A+B+C) = 3T − (T−D) = **2T + D**. So **D = (3000 + 9660 + 9540) − 2 × 10600 = 22200 − 21200 = 1000**.

**(c) The restaurant pattern — one member pays "₹x more than the average".**

**Example 9 (NIMCET 2026 Q89) — 9 people pay ₹400 each; the 10th pays ₹900 more than the group average. What does he pay?** Algebra: x = (3600 + x)/10 + 900 → 10x = 3600 + x + 9000 → 9x = 12600 → **x = ₹1400**.

Balance-point shortcut (no algebra): his ₹900 excess over the average must cover the other nine members' equal shortfalls → each of the 9 is 900/9 = ₹100 BELOW the average → average = 400 + 100 = 500 → he pays 500 + 900 = **1400**. Ten seconds.

```mermaid
flowchart TD
  A["10th pays average + 900"] --> B["His excess 900 covers<br/>9 equal shortfalls"]
  B --> C["Each shortfall = 900/9 = 100"]
  C --> D["Average = 400 + 100 = 500"]
  D --> E["10th pays 500 + 900 = 1400"]
```

**(d) Join/leave/replace:** new sum = old sum ± change; divide by the new count. If the average of 10 numbers is 45 and one number 30 is replaced by 60, the average rises by 30/10 = 3 → 48.

> **Trick:** Track SUMS, not averages, when group sizes change — sums add and subtract, averages don't. And for "more than the average" payments, the balance shortcut (excess ÷ others) beats equation-solving every time.

## 5. Ratios in Disguise: Geometry, Probability, DI

NIMCET files ratio questions under other costumes; recognize the skeleton.

**Geometry (NIMCET 2026 Q72) — cylinder, cone, hemisphere with equal base radius and equal height; ratio of volumes?** Equal height forces h = r for the hemisphere. Volumes: cylinder πr²h = πr³; cone (1/3)πr²h = πr³/3; hemisphere (2/3)πr³. Ratio 1 : 1/3 : 2/3 = **3 : 1 : 2** (cylinder : cone : hemisphere). The displaced-water framing is decoration — it's a pure volume-formula ratio.

**Probability (NIMCET 2025 Q74) — 8 red, 7 blue, 6 green balls; P(neither red nor green)?** "Neither red nor green" = blue. P = 7/21 = **1/3**. A probability of one draw is just part : whole.

**Pie-chart DI (NIMCET 2022 Q78) — Arts : Commerce students in institute E, Arts total 3800 (E = 14%), Commerce total 4200 (E = 18%)?** Ratio = 14% × 3800 : 18% × 4200 = 532 : 756. Simplify by 28 → **19 : 27**. Faster: cancel before multiplying — 14 × 38 : 18 × 42 = 7 × 38 : 9 × 42 = 266 : 378 = 19 : 27 (÷14). Never form ratios of raw percents when the totals differ.

> **Trap:** 14 : 18 = 7 : 9 is the designed wrong answer for Q78 — percents can be ratioed directly ONLY on the same base. Different totals (3800 vs 4200) must be folded in first.

## 6. Linear Transforms: Mean and Variance Scaling

If every observation transforms as **Y = a + bX**:

- **Mean(Y) = a + b·Mean(X)** — shifts and scales both act.
- **Var(Y) = b²·Var(X)** — the shift a does NOTHING; scale acts squared. SD scales by |b|.

**Example 10 (NIMCET 2024 Q77) — second judge's marks Y = 10.5 + 2X; Var(Y) = 100. Find Var(X).** 100 = 2² Var(X) → Var(X) = **25**. The 10.5 is a decoy — adding a constant slides the whole distribution without changing spread.

**Example 11 — mean of X is 30, SD 4; Y = 10.5 + 2X.** Mean(Y) = 10.5 + 60 = 70.5; SD(Y) = 8; Var(Y) = 64.

> **Remember:** Variance ignores shifts, scales by b² (option 50 = 100/2 forgets the square; option 49.5 chases the 10.5). This is filed under averages in the syllabus but is really the ratio/scale idea applied to spread.

## 7. Mixtures: Removal–Replacement and Alligation

**(a) Removing mixture keeps the ratio; adding one component breaks it.** When P litres are drawn from a well-mixed vessel, BOTH components leave in the current ratio — the remaining mixture's ratio is unchanged.

**Example 12 (NIMCET 2023 Q88) — 95 L milk : water = 15 : 4; remove P litres, add 18 L water; new ratio 3 : 2. Find P.** Milk = 75, water = 20. After removing P litres, remaining (95 − P) splits 15 : 4:

- Milk = 15(95 − P)/19; water = 4(95 − P)/19 + 18.
- Ratio 3/2: 2 × 15(95 − P)/19 = 3 × [4(95 − P)/19 + 18] → 30(95 − P) = 12(95 − P) + 1026 → 18(95 − P) = 1026 → 95 − P = 57 → **P = 38**.

Check: remaining 57 L → milk 45, water 12 + 18 = 30 → 45 : 30 = 3 : 2 ✓.

**(b) Alligation — the cross rule for mixing two ingredients.** To blend sources with concentrations c₁ (dearer) and c₂ (cheaper) into a target mean m (c₂ < m < c₁):

**Quantity of dearer : quantity of cheaper = (m − c₂) : (c₁ − m).**

Each source's quantity is proportional to the OTHER source's distance from the mean — the further a source is from the target, the less of it you need.

**Example 13 (NIMCET 2026 Q90) — container A alcohol : water = 5 : 3, B = 1 : 3; draw 2.1 L total with equal alcohol and water. How much from A?** Alcohol fractions: A = 5/8, B = 1/4, target = 1/2.

- A's share ∝ (1/2 − 1/4) = 1/4; B's share ∝ (5/8 − 1/2) = 1/8.
- A : B = 1/4 : 1/8 = **2 : 1** → from A: (2/3) × 2.1 = **1.4 litres**.

```mermaid
flowchart TD
  A["A: alcohol 5/8"] --> C["Target mean 1/2"]
  B["B: alcohol 1/4"] --> C
  C --> D["A share = 1/2 − 1/4 = 1/4"]
  C --> E["B share = 5/8 − 1/2 = 1/8"]
  D --> F["A : B = 2 : 1"]
  E --> F
  F --> G["From A = 2/3 × 2.1 = 1.4 L"]
```

Verify: 1.4 L of A gives 0.875 alcohol; 0.7 L of B gives 0.175 → total alcohol 1.05 = half of 2.1 ✓.

**Alligation also works on prices and averages:** mix ₹60/kg and ₹40/kg tea to get ₹48/kg → (48−40) : (60−48) = 8 : 12 = 2 : 3. And class-average problems ("boys avg 70, girls avg 85, overall 76") → boys : girls = (85−76) : (76−70) = 9 : 6 = 3 : 2.

> **Trick:** Alligation needs the mean BETWEEN the two values; if your "target" is outside, the question is a dilution (add pure water, concentration 0) — water is just another ingredient with c = 0.

## Shortcut Tricks & Exam Hacks

1. **k-unit method:** quantities = ratio × k; one fact (difference/share/total) fixes k. Never simulate actual amounts.
2. **Combine ratios:** A:B = a:b, B:C = c:d → A:B:C = ac : bc : bd. Or scale the shared term to the LCM.
3. **Componendo–dividendo:** (a+b)/(a−b) = (c+d)/(c−d) — run it backwards to recover a : b from sum/difference data.
4. **Partnership:** profit ∝ capital × time; compute money-months first.
5. **AP mean = (first + last)/2** — consecutive-integer averages are instant.
6. **Remove-one averages:** excluded item = total − (count−1) × (average of rest). For several removals, sum of triple-sums = 2T + (never-removed item).
7. **"₹x more than average" payer:** others each sit x/(n−1) below the average → average = their payment + x/(n−1).
8. **Track sums, not averages**, when membership changes.
9. **Var(a + bX) = b²Var(X)** — shifts invisible, scale squared; SD scales by |b|.
10. **Removal keeps mixture ratio:** remaining total splits in the old ratio; only the added component changes it.
11. **Alligation cross:** dearer : cheaper = (m − c₂) : (c₁ − m). Works for concentrations, prices, and group averages.
12. **Different pie totals:** fold totals in BEFORE ratioing; raw percent ratios are a trap.

## FAQ — PYQ Patterns

### Q: Two chained ratios and a total — find one number?
Combine to a single ratio (2:3 and 5:8 → 10:15:24), set sum × k = 98, k = 2, second = 30. Asked in NIMCET 2026 Q54.

### Q: Money split in a ratio, one difference given — find the total?
Difference of terms × k = given difference → k; total = sum of terms × k. (5−3)k = 2000, total 14k = ₹14,000. Asked in NIMCET 2023 Q54.

### Q: Remove P litres of mixture, add water, new ratio given — find P?
Remaining (95 − P) keeps the 15 : 4 split; add 18 to water; equate to 3 : 2 → P = 38. Asked in NIMCET 2023 Q88.

### Q: Mean of consecutive integers from 2 to n?
AP mean = (first + last)/2 = (n + 2)/2. Asked in NIMCET 2024 Q54.

### Q: Averages after removing each of several members — find the remaining one?
Each removal gives a triple sum; subtract from the total for each member, or use sum-of-triples − 2T = D → 1000. Asked in NIMCET 2026 Q57.

### Q: One person pays ₹900 more than the group average — what did he pay?
Balance method: 9 others each 900/9 = 100 below average → average 500 → he pays 1400. Asked in NIMCET 2026 Q89.

### Q: Judge's marks are Y = 10.5 + 2X with Var(Y) = 100 — find Var(X)?
Var scales by 2² and ignores the shift: Var(X) = 25. Asked in NIMCET 2024 Q77.

### Q: Ratio of volumes of cylinder, cone, hemisphere with equal radius and height?
πr³ : πr³/3 : 2πr³/3 = 3 : 1 : 2. Asked in NIMCET 2026 Q72.

### Q: Probability of "neither red nor green" from a ball count?
It's the blue share: 7/21 = 1/3 — a part-to-whole ratio. Asked in NIMCET 2025 Q74.

### Q: Ratio of Arts to Commerce students in one institute from two pie charts?
14% × 3800 : 18% × 4200 = 532 : 756 = 19 : 27. Never ratio the bare percents. Asked in NIMCET 2022 Q78.

### Q: Two containers with different alcohol ratios — how much from each for a target blend?
Alligation on alcohol fractions 5/8 and 1/4 around 1/2 → 2 : 1 → 1.4 L from A of the 2.1 L. Asked in NIMCET 2026 Q90.

## Quick Revision Sheet

- Quantities = ratio terms × k; one equation (total/share/difference) fixes k.
- A:B = a:b, B:C = c:d → A:B:C = ac : bc : bd.
- Proportion: ad = bc; mean proportional √(ac); third proportional b²/a; fourth bc/a.
- Componendo–dividendo: (a+b)/(a−b) = (c+d)/(c−d).
- Partnership profit ∝ capital × time.
- Average = sum/count; AP mean = (first+last)/2; track sums when membership changes.
- Removed member = total − (n−1) × average-of-rest.
- "x more than average": others each x/(n−1) below average.
- Y = a + bX: mean shifts and scales; Var(Y) = b²Var(X); SD by |b|.
- Removing mixture preserves its ratio; only additions change it.
- Alligation: dearer : cheaper = (mean − cheaper) : (dearer − mean).
- Probability of one draw = favourable/total — a ratio in disguise.
- Percent-based ratios need their totals folded in first.