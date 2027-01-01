Percentages are the **highest-frequency arithmetic topic in NIMCET reasoning — 16 PYQs between 2022 and 2026**, appearing as pie-chart data interpretation, successive changes, salary splits, survey overlaps, mixture dilution, and price–consumption trade-offs. The good news: every single one is a multiplication by a fraction in disguise. Master the fraction table, the multiplier method, and the "track what stays constant" habit, and this entire family becomes free marks. This note covers every pattern that has actually appeared, with full working, plus the standard exam traps.

## 1. Percent Basics and the Fraction Table

**x% means x/100.** Three mechanical translations cover 90% of questions:

- "x% of N" → (x/100) × N.
- "A is what percent of B" → (A/B) × 100.
- "percent change from A to B" → (B − A)/A × 100 — **the denominator is always the ORIGINAL value**.

**The fraction table — memorize cold.** Converting percents to fractions turns multiplication into division:

| Fraction | Percent | Fraction | Percent |
|---|---|---|---|
| 1/2 | 50% | 1/9 | 11.11% |
| 1/3 | 33.33% | 1/10 | 10% |
| 1/4 | 25% | 1/11 | 9.09% |
| 1/5 | 20% | 1/12 | 8.33% |
| 1/6 | 16.67% | 1/15 | 6.67% |
| 1/7 | 14.28% | 1/16 | 6.25% |
| 1/8 | 12.5% | 1/20 | 5% |

Multiples follow instantly: 3/8 = 37.5%, 5/6 = 83.33%, 2/7 = 28.57%, 4/9 = 44.44%.

> **Trick:** **x% of y = y% of x** (both are xy/100). So 64% of 25 = 25% of 64 = 16. Whenever one number is a friendly percent (25, 50, 20, 10), swap. Also: 28.57% in an option is a fingerprint for 2/7 — NIMCET 2026 Q63's answer 28.57% is exactly 100/350 = 2/7.

## 2. Multipliers: Increase, Decrease, and Reverse

Convert every change into a **single multiplier**:

- Increase by x% → multiply by **(1 + x/100)**. +30% → ×1.3.
- Decrease by x% → multiply by **(1 − x/100)**. −20% → ×0.8.
- **Reverse** (find the original): divide by the multiplier.

**Example 1 (NIMCET 2025 Q88) — a number increased by 15% becomes 161; find the original.** x × 1.15 = 161 → x = 161/1.15 = **140**. Check: 140 + 21 = 161 ✓. Using fractions: 15% isn't in the table, but 1.15 = 23/20, so x = 161 × 20/23 = 7 × 20 = 140.

**Example 2 — after a 20% discount a shirt costs ₹640; marked price?** 640/0.8 = **₹800**.

> **Trap:** A 15% increase is undone by a **13.04% decrease**, not 15% — because the base changed. Reverse = divide, never "subtract the same percent". This asymmetry powers Sections 3 and 4.

```mermaid
flowchart TD
  A["Original value x"] --> B{"What happened?"}
  B -->|"increase r%"| C["New = x(1 + r/100)"]
  B -->|"decrease r%"| D["New = x(1 − r/100)"]
  C --> E{"Given new, want x?"}
  D --> E
  E -->|yes| F["Divide by the multiplier"]
  E -->|no| G["Multiply and done"]
```

## 3. Successive Changes: a + b + ab/100

Two successive percent changes a% then b% combine into ONE net change:

**Net % = a + b + (ab/100)** (use signs: increases +, decreases −).

Why: multiplier (1 + a/100)(1 + b/100) = 1 + (a + b + ab/100)/100.

**Example 3 (NIMCET 2025 Q80) — +30% then −20%.** Net = 30 − 20 + (30 × −20)/100 = 10 − 6 = **+4% increase**. Or multipliers: 1.3 × 0.8 = 1.04 ✓.

**Example 4 (NIMCET 2025 Q71) — rectangle: length −5%, breadth +5%; area change?** Area multiplies: 0.95 × 1.05 = 0.9975 → **0.25% decrease**. Formula: −5 + 5 + (−25/100) = −0.25 ✓.

**The equal-and-opposite rule:** +x% then −x% (any order) ALWAYS gives a **decrease of x²/100 %**. Here x = 5 → 25/100 = 0.25% decrease. Similarly x = 10 → 1% loss, x = 20 → 4% loss. This one-liner kills an entire question genre in five seconds.

**Example 5 — salary cut 20%, then raised 20%.** Net = −400/100 = **−4%**. The options "no change" and "+4%" are decoys; equal opposite changes never cancel.

> **Remember:** For areas/products, multiply the two dimension multipliers. For any two successive changes, a + b + ab/100. Both give the same answer — use whichever is faster.

## 4. Price, Consumption, and Fixed Expenditure

Expenditure = price × consumption. If price rises x% and expenditure must stay fixed, consumption must be multiplied by 1/(1 + x/100), i.e. cut by:

**Reduction % = x/(100 + x) × 100.** If price FALLS x%, consumption can rise by **x/(100 − x) × 100**.

**Example 6 (NIMCET 2026 Q78) — LPG price rises 16%; by what % must consumption fall to keep expenditure unchanged?** 16/116 × 100 = 400/29 ≈ **13.79%**. Note the trap option 16.66% (= 1/6) — that would be the answer only for the *reverse* setup. And "16%" itself is the classic wrong answer.

**Why it works:** new price 1.16p; to keep p·c constant, new consumption = c/1.16 = 0.8621c → a 13.79% cut. The denominator is 116 (the NEW price), not 100 — that's the whole trick.

**Example 7 — sugar price falls 20%; how much more can a family consume for the same spend?** 20/80 × 100 = **25% more**.

```mermaid
flowchart TD
  A["Expenditure = Price × Consumption"] --> B{"Price change?"}
  B -->|"rises x%"| C["Consumption cut = x/(100+x) × 100"]
  B -->|"falls x%"| D["Consumption rise = x/(100−x) × 100"]
  C --> E["Base = NEW price (100+x)"]
  D --> F["Base = NEW price (100−x)"]
```

> **Trick:** Fraction form: price up by 1/n → consumption down by 1/(n+1). Price up 16.67% (=1/6) → cut 1/7 = 14.28%. Price up 25% (=1/4) → cut 1/5 = 20%. Price up 16% ≈ slightly less than 1/6, so answer slightly less than 14.28% → 13.79% — you can often pick the option by estimation alone.

## 5. Chained Percentages: "Percent of the Remaining"

When a question says "x% of the REMAINING", track the running remainder as a multiplier chain — never add percents of different bases.

**Example 8 (NIMCET 2023 Q73) — Hemant deposits 10% of salary in PF, saves 30% of the remainder, spends the rest on medicine : groceries = 3 : 4; medicine = ₹2700. Find salary.**

- After PF: 90% remains (×0.9).
- Saves 30% of that → 70% of 90% = 63% left for expenses (×0.7).
- Medicine = 3/7 of 63% = **27% of salary**.
- 27% → 2700, so 1% → 100, salary = **₹10,000**.

**Example 9 (NIMCET 2023 Q78 and again NIMCET 2024 Q83 — the same question, asked twice!) — 60% pass the half-yearly; of those, 70% pass the annual; of the half-yearly failures, 80% pass the annual. Overall annual pass %?** Split into branches and add the leaves:

- Pass–pass: 60% × 70% = 42%.
- Fail–pass: 40% × 80% = 32%.
- Total = **74%**.

```mermaid
flowchart TD
  A["All students 100%"] --> B["Pass half-yearly 60%"]
  A --> C["Fail half-yearly 40%"]
  B --> D["70% pass annual → 42%"]
  B --> E["30% fail → 18%"]
  C --> F["80% pass annual → 32%"]
  C --> G["20% fail → 8%"]
  D --> H["Annual pass = 42 + 32 = 74%"]
  F --> H
```

> **Remember:** This is a **tree**: multiply along branches, add across leaves. Leaves must sum to 100% (42+18+32+8 = 100 ✓) — a free self-check. NIMCET repeating this exact question in 2023 and 2024 tells you the pattern is a favourite.

## 6. Percentages Meet Sets: Survey and Overlap Questions

Three NIMCET PYQs blend percents with two-set Venn logic. The rule: **"x% of A" always means x% of A's count, not of the total.** Identify each base before computing.

**Example 10 (NIMCET 2024 Q80) — 500 employees: 60% prefer coffee, 25% prefer tea, 15% no preference. 20% of coffee-preferrers also drink tea. How many prefer only tea?** Coffee = 300, tea = 125. Overlap = 20% of 300 = 60. Only-tea = 125 − 60 = **65**. (The 20% applies to the coffee group — applying it to 500 gives the trap answer.)

**Example 11 (NIMCET 2026 Q58) — 70% of cat owners also own a dog; 20% of dog owners also own a cat; 1001 dog owners. How many cat owners?** The BOTH group can be computed from either side: both = 20% of 1001 = 200.2. That equals 70% of cat owners → cat owners = 200.2/0.7 = **286**. Key idea: **the intersection is one number with two descriptions** — compute it from the known side, then reverse-percent the other.

**Example 12 (NIMCET 2026 Q63) — 70 play only hockey, 100 only football, 30 both, 150 neither. Hockey players as % of total?** Hockey total = 70 + 30 = 100. Students = 70 + 100 + 30 + 150 = 350. Percentage = 100/350 × 100 = **28.57%** (= 2/7 × 100 — the fraction table pays off). Trap: using 70 (only-hockey) instead of 100 (all hockey players), or forgetting the 150 non-players in the total.

> **Trap:** "Hockey players" includes the both-games group; "only hockey" excludes it. Read the word **only** like a legal contract. Similarly, "20% of dog owners also own a cat" ≠ "20% of all people".

## 7. Mixture Dilution: Track the Constant Quantity

When you add milk to a milk–water mixture, **water stays constant**. Anchor the unchanging quantity and write one equation.

**Example 13 (NIMCET 2023 Q63) — 30 L mixture is 10% water; how much milk must be added to make water 2%?** Water = 3 L (constant). After adding x litres of milk: 3/(30 + x) = 2/100 → 30 + x = 150 → x = **120 litres**.

General formula: if the constant part is C and its percent must go from p₁ to p₂, new total = C × 100/p₂, so amount added = C × 100/p₂ − old total. Here 3 × 50 = 150 → add 120.

**Example 14 — 40 L mixture, 20% water; add water to make it 25% water.** Now MILK is constant = 32 L, which must become 75% → new total = 32/0.75 = 42.67 L → add 2.67 L water. Always ask first: **which component is NOT being added?**

> **Trick:** Percent of the constant component falling from 10% to 2% means the total must grow 5× (10/2). 30 L → 150 L → add 120. Ratio of percents = inverse ratio of totals — no equation needed.

## 8. Data Interpretation: Pie Charts, Growth Rates, and Composition Tables

NIMCET wraps percents in DI sets. Three distinct skills:

**(a) Pie-chart percents of different totals (NIMCET 2022 Q76, Q77).** Arts total 3800, Commerce total 4200.
- Q76: Arts in A and G = (15% + 12%) of 3800 = 27% × 3800 = **1026**. Same base → add percents FIRST, multiply once.
- Q77: Institute B total = 8% of 3800 + 17% of 4200 = 304 + 714 = **1018**. Different bases → convert each separately; NEVER add 8% + 17% across different totals.

**(b) Growth-rate comparison (NIMCET 2026 Q69).** Profit = Revenue − Costs. Company A: profit 12 (FY21) → 26 (FY25), growth = 14/12 ≈ 117%. Company B: 25 → 70, growth = 45/25 = **180%**. B wins. Compute profit for the endpoint years only — the middle years are decoration. Growth % base = the FIRST year's profit.

**(c) Weighted composition (NIMCET 2026 Q79).** Protein/fat percents per gram: compare diets by grams, not percents. 350 g of C: protein 20% × 350 = 70 g, fat 10% × 350 = 35 g. The closest rival, 100 g A + 250 g C, ties on protein (20 + 50 = 70 g) but carries 40 + 25 = 65 g fat; 200 g B + 200 g C gives 60 g protein / 80 g fat; 150 g A + 200 g B gives 50 g / 120 g. So **350 g of C maximizes protein AND minimizes fat** — it wins both criteria outright.

**(d) Contribution equations (NIMCET 2026 Q77).** X + Y + W + Z = 84 lakhs; Y+W+Z = 3X → 84 − X = 3X → X = 21. X+W+Z = 320% of Y → 84 − Y = 3.2Y → Y = 20. W = 20% of (84 − W) → 1.2W = 16.8 → W = 14. So Z = 84 − 21 − 20 − 14 = **29 lakhs**. The pattern: "rest = k × part" converts to part = total/(k+1) instantly — X = 84/4, Y = 84/4.2, W = 84/6.

> **Trick:** "Others are k times me" → I am **total/(k+1)**. This turns three equations into three divisions: 84/4 = 21, 84/4.2 = 20, 84/6 = 14. Z by subtraction. Under 40 seconds.

## Shortcut Tricks & Exam Hacks

1. **Fraction table is the engine:** 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%, 1/12 = 8.33%. Options containing 14.28 / 28.57 / 11.11 / 8.33 scream sevenths/ninths/elevenths/twelfths.
2. **x% of y = y% of x** — swap to make one side friendly (64% of 25 = 16).
3. **Multiplier chain** for successive changes: 1.3 × 0.8 = 1.04. Or a + b + ab/100.
4. **Equal ±x% always loses x²/100 %** — 5→0.25%, 10→1%, 20→4%.
5. **Reverse percent = divide** by the multiplier: 161/1.15 = 140.
6. **Fixed expenditure:** price ↑x% → consumption ↓ x/(100+x)·100%; price ↓x% → ↑ x/(100−x)·100%. Fraction form 1/n → 1/(n+1).
7. **"Of the remaining"** → multiply remainders: 0.9 × 0.7 = 0.63, never 100 − 10 − 30.
8. **Conditional percents** → tree: multiply along branches, add leaves, check leaves sum to 100%.
9. **Overlap questions:** compute the intersection from the side you know, then reverse the other percent (both = 0.2 × 1001 = 0.7 × cats).
10. **Dilution:** anchor the constant component; totals scale inversely to its percent.
11. **DI:** same base → add percents first; different bases → compute separately. Growth % = change/first value.
12. **"Rest is k times my part"** → my part = total/(k+1).

## FAQ — PYQ Patterns

### Q: Pie-chart question — students in two institutes, or one institute across two streams?
Same total → add the percents, then multiply once: (15+12)% of 3800 = 1026. Different totals → compute each: 8% of 3800 + 17% of 4200 = 304 + 714 = 1018. Asked in NIMCET 2022 Q76 and Q77.

### Q: How much milk do I add to dilute water from 10% to 2%?
Water is constant at 3 L; it must become 2% → total 150 L → add 120 L to the 30 L. Asked in NIMCET 2023 Q63.

### Q: Salary with PF, then savings on the remainder, then a ratio split — find the salary?
Chain the remainders: 0.9 × 0.7 = 63%; medicine = 3/7 × 63% = 27% = ₹2700 → salary ₹10,000. Asked in NIMCET 2023 Q73.

### Q: Pass percent through two stages with different rates for pass/fail groups?
Tree: 60%×70% + 40%×80% = 42 + 32 = 74%. Asked TWICE — NIMCET 2023 Q78 and NIMCET 2024 Q83.

### Q: Survey with overlapping preferences — how many prefer ONLY tea?
Only-tea = tea total − intersection = 125 − (20% of 300) = 125 − 60 = 65. The percent applies to the coffee group, not the whole survey. Asked in NIMCET 2024 Q80.

### Q: 70% of cat owners own dogs, 20% of dog owners own cats — given dog owners, find cat owners?
Intersection both ways: 0.2 × 1001 = 200.2 = 0.7 × cats → cats = 286. Asked in NIMCET 2026 Q58.

### Q: Only-hockey / only-football / both / neither — percent of hockey players?
Hockey = only + both = 100; total = 350; 100/350 = 28.57%. Asked in NIMCET 2026 Q63.

### Q: Length −5%, breadth +5% — what happens to area? (And +30% then −20%?)
Multiply multipliers: 0.95 × 1.05 = 0.9975 → 0.25% decrease (NIMCET 2025 Q71). 1.3 × 0.8 = 1.04 → 4% increase (NIMCET 2025 Q80). Equal opposite changes always lose x²/100%.

### Q: A number increased by 15% is 161 — find the original?
Divide: 161/1.15 = 140. Asked in NIMCET 2025 Q88.

### Q: Price rises 16% — what consumption cut keeps expenditure fixed?
16/116 × 100 ≈ 13.79%. Denominator is 100 + rise. Asked in NIMCET 2026 Q78.

### Q: Which company has the higher profit growth rate from a bar chart?
Profit = revenue − cost at the endpoints; growth = change/initial. A: 12→26 ≈ 117%; B: 25→70 = 180% → Company B. Asked in NIMCET 2026 Q69.

### Q: Four contributors with "rest is k times" conditions — find one share?
Part = total/(k+1): X = 84/4 = 21, Y = 84/4.2 = 20, W = 84/6 = 14 → Z = 29 lakhs. Asked in NIMCET 2026 Q77.

### Q: Which diet is highest in protein and lowest in fat from a composition table?
Convert percents to grams per option: 350 g of C = 70 g protein, 35 g fat — wins both criteria. Asked in NIMCET 2026 Q79.

## Quick Revision Sheet

- x% of N = xN/100; % change = (new − old)/old × 100 — base is ALWAYS the original.
- Fractions: 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%, 1/12 = 8.33%; 2/7 = 28.57%, 3/8 = 37.5%.
- x% of y = y% of x.
- Increase ×(1 + x/100); decrease ×(1 − x/100); reverse = divide.
- Successive: net = a + b + ab/100; equal ±x → −x²/100 %.
- Price ↑x%, fixed spend → cut x/(100+x)·100%; price ↓x% → raise x/(100−x)·100%.
- "Of remaining" → multiply remaining fractions (0.9 × 0.7 = 0.63).
- Conditional % → branch tree; multiply along, add leaves; leaves sum to 100%.
- Overlap: intersection = p₁% of group 1 = p₂% of group 2; compute from the known side.
- Only-A = A − both; total = only-A + only-B + both + neither.
- Dilution: constant component C; new total = C × 100/new%.
- DI: add percents only on the SAME base; growth % = change/initial × 100.
- "Rest = k × part" → part = total/(k+1).