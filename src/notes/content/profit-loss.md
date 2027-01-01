Profit–loss questions reward one habit above all: **knowing which base each percent sits on**. Profit and loss are always percents of COST price; discount is always a percent of MARKED price. NIMCET has asked this topic four times (2023–2025) — unit-rate normalization, brokerage on both sides of a trade, the markup–discount–profit chain, and even an economics-flavoured "dumping" reasoning question. Every one of them collapses into the single chain MP → SP → CP. This note builds that chain, then covers false weights, successive discounts, and the special-case formulas that turn 3-minute questions into 20-second ones.

## 1. The Vocabulary and the One Golden Rule

- **CP (cost price):** what the seller paid.
- **SP (selling price):** what the buyer paid.
- **MP (marked/list price):** the sticker price before discount.
- **Profit = SP − CP** (when SP > CP); **Loss = CP − SP**.
- **Profit% = (SP − CP)/CP × 100** — ALWAYS on CP.
- **Discount = MP − SP; Discount% = (MP − SP)/MP × 100** — ALWAYS on MP.

**Golden rule:** profit/loss percent uses CP as the base; discount percent uses MP. Mixing the bases is the #1 error in this topic.

**Example 1 (NIMCET 2023 Q66) — Ritu buys 20 dozen bananas at ₹375 per dozen and sells each banana at ₹33. Profit %?** The quantities are deliberately mismatched (dozens vs pieces) — **normalize to one unit first**:

- CP per banana = 375/12 = ₹31.25.
- SP per banana = ₹33.
- Profit% = (33 − 31.25)/31.25 × 100 = 1.75/31.25 × 100 = **5.6%**.

The "20 dozen" is irrelevant — profit percent is scale-free. Faster with fractions: 1.75/31.25 = 175/3125 = 7/125 → 7/125 × 100 = 5.6.

> **Trap:** Don't compute total CP (₹7500) and total SP (240 × 33 = ₹7920) unless you enjoy arithmetic — the ratio is identical per unit. Normalize to per-item and the numbers stay small.

**Example 1b — "profit is 25% of the selling price"; express it on CP.** SP = 100 → profit 25 → CP 75. Profit% on CP = 25/75 × 100 = **33.33%**. Whenever a question states profit "on sales" or "on SP", convert to the CP base before comparing with standard options: x% of SP = x/(100 − x) of CP.

## 2. The Master Chain: MP → Discount → SP → Profit → CP

Everything connects through SP:

**SP = MP × (1 − d/100) = CP × (1 + p/100)**

where d = discount%, p = profit% (use −p for loss). Rearranged, the markup over cost is:

**MP/CP = (100 + p)/(100 − d)**, so **markup% = [(100 + p)/(100 − d) − 1] × 100**.

```mermaid
flowchart LR
  A["MP (marked price)"] -->|"× (1 − d/100) discount"| B["SP (selling price)"]
  C["CP (cost price)"] -->|"× (1 + p/100) profit"| B
  A -.->|"markup % on CP"| C
```

**Example 2 (NIMCET 2024 Q61) — after a 20% cash discount a trader still profits 11.11%. How far above CP does he mark his goods?** Recognize 11.11% = **1/9** (fraction table!). So SP = (10/9)CP, and SP = 0.8 MP:

- MP = SP/0.8 = (10/9)CP ÷ (4/5) = (10/9)(5/4) CP = **25/18 CP**.
- Markup = 25/18 − 1 = 7/18 = **38.88%** above cost.

Formula check: (100 + 11.11)/(100 − 20) = 111.11/80 = 1.3888 ✓. The decimal 38.88% in the options is 7/18 — a ninths fingerprint, exactly why the fraction table matters.

**Example 3 — MP is 50% above CP, discount 20%. Profit %?** SP = 1.5 CP × 0.8 = 1.2 CP → **20% profit**.

**Example 4 — a shopkeeper gives 25% discount and still gains 25%. Markup?** MP/CP = 125/75 = 5/3 → markup = 2/3 = **66.67%**.

> **Trick:** Work with multipliers, never with rupees, when only percents are asked. Assume CP = 100 (or 1, or 18 — whatever clears denominators). The answer is a ratio, so the assumption is free.

## 3. Overheads: Brokerage, Repairs, Transport

Any cost the buyer/seller incurs beyond the sticker price adjusts the effective CP or SP:

- Buying charges (brokerage, commission, transport, repairs) **add to CP**.
- Selling charges **subtract from SP**.

**Example 5 (NIMCET 2024 Q51) — Aryan buys 100 shares at ₹50 with 2% brokerage, sells all at ₹55 with 2% brokerage. Net profit % on investment?**

- Effective cost = 100 × 50 × 1.02 = **₹5100** (brokerage inflates what he paid).
- Net proceeds = 100 × 55 × 0.98 = **₹5390** (brokerage eats into what he received).
- Profit = 290 → 290/5100 × 100 = **5.69%**.

> **Trap:** The naive answer (55 − 50)/50 = 10% ignores both fees; subtracting "4% total fees" from 10% to get 6% is ALSO wrong, because the buy fee applies to 5000 while the sell fee applies to 5500, and the profit base is 5100, not 5000. The option 6% exists precisely to catch this. Compute the two money totals honestly — it's only two multiplications.

**Example 6 — a man buys a scooter for ₹18,000, spends ₹2,000 on repairs, sells for ₹22,000.** Effective CP = 20,000 → profit = 2000/20000 = **10%** (not 22.2% on the bare purchase price).

## 4. Successive Discounts

Two discounts d₁% then d₂% are NOT (d₁ + d₂)%. The single equivalent discount:

**d = d₁ + d₂ − d₁d₂/100** (same algebra as successive percentage changes).

**Example 7 — successive discounts 20% and 10%.** Equivalent = 20 + 10 − 2 = **28%**, multiplier 0.8 × 0.9 = 0.72. On MP ₹500: SP = ₹360.

**Example 8 — which is better for the buyer: a single 30% discount, or 20% + 10%?** 20+10 gives 28% < 30% → the single 30% is better. Successive discounts ALWAYS total less than their sum — the second discount applies to an already-reduced base. On a ₹2000 item the difference is ₹40 (SP 1400 vs 1440), which is exactly the ab/100 term: 20 × 10/100 = 2% of 2000.

**Example 9 — 20% discount plus a further 5% cash discount on MP ₹1000.** 1000 × 0.8 × 0.95 = **₹760** (equivalent 24%).

> **Remember:** Discount chains multiply exactly like percentage-change chains: (1 − d₁/100)(1 − d₂/100). If a profit follows, extend the chain: MP × 0.8 × 0.95 = SP = CP × (1 + p/100).

## 5. False Weights: The Dishonest Shopkeeper

A shopkeeper who "sells at cost price" but uses a 900 g weight for 1 kg still profits — he collects money for 1000 g while giving 900 g.

**Gain% = (true weight − false weight)/false weight × 100 = error/(true − error) × 100.**

Why the FALSE weight in the denominator: his actual cost is for the goods he hands over (900 g); profit sits on HIS cost, per the golden rule.

**Example 10 — sells at CP using 800 g for a kg.** Gain = 200/800 × 100 = **25%** (not 20% — the trap option).

**Example 11 — combined cheating: marks up 20%, gives 10% discount, and uses 900 g per kg.** Overall multiplier on his true cost:

**(1 + markup) × (1 − discount) × (true/false) = 1.2 × 0.9 × (1000/900) = 1.08 × 10/9 = 1.2 → 20% profit.**

```mermaid
flowchart TD
  A["True cost of goods given"] --> B["× markup factor"]
  B --> C["× discount factor"]
  C --> D["× true weight / false weight"]
  D --> E["Money collected"]
  E --> F["Profit % = (factor − 1) × 100"]
```

**Example 12 — claims 10% loss on cost but uses 750 g per kg.** Multiplier = 0.9 × 1000/750 = 0.9 × 4/3 = 1.2 → actually **20% PROFIT** despite the advertised loss. These "loss + false weight" questions are designed so the sign flips — always multiply the full chain.

> **Trick:** Convert every claim into a factor and multiply: profit ×(1+p), loss ×(1−l), discount ×(1−d), false weight ×(true/false). One product, one subtraction, done. The false-weight factor is the only one students forget.

## 6. Special Cases Worth Memorizing

**(a) Two items sold at the SAME SP, one at +x% profit, other at −x% loss → always a LOSS of x²/100 %.**

**Example 13 — two watches each sold at ₹990, one +10%, one −10%.** Net loss = 100/100 = **1%**. (CPs: 900 and 1100, total 2000; SP total 1980 → loss 20/2000 = 1% ✓.)

**(b) CP of x articles = SP of y articles (x > y) → profit% = (x − y)/y × 100.**

**Example 14 — CP of 20 pens equals SP of 16 pens.** Profit = 4/16 = **25%**. Logic: let CP per pen = 1; SP of 16 = 20 → SP per pen = 1.25.

**(c) Selling at a fraction of the usual SP.** "Sold at 3/4 of the usual SP, the trader loses 10% — find the usual profit." Translate the sentence directly: (3/4)SP = 0.9 CP → SP = (4/3)(0.9)CP = 1.2 CP → usual profit **20%**.

**Example 15 — selling at 2/3 of the usual SP causes a 10% loss; usual profit %?** (2/3)SP = 0.9 CP → SP = (3/2)(0.9)CP = 1.35 CP → **35% profit** at the usual price. The fraction-of-SP statement is just one linear equation linking SP and CP.

**(d) Markup m%, discount d%, profit p%** are linked by (1 + m/100)(1 − d/100) = 1 + p/100 — any two give the third. This is Section 2's chain in percent clothing.

> **Trap:** Case (a) needs EQUAL SELLING PRICES. If the two items have equal COST prices instead, +x% and −x% DO cancel exactly. Read which price is equal before applying x²/100.

## 7. Cost Curves and "Dumping" — the Economics Crossover

NIMCET 2025 Q85 mixes profit–loss with microeconomics definitions; it is pure reasoning once the definitions are lined up.

Definitions given: **AC = AFC + AVC** (average cost = average fixed + average variable cost). **Dumping** = exporting at a price **below AC but above AVC**.

**Example 16 (NIMCET 2025 Q85) — demand falls to 60% of output; the firm dumps the remaining 40% abroad at a 20% price cut, where the domestic price was set at AC + 10% margin. What is the objective?**

- Domestic price = 1.1 AC. Dump price = 0.8 × 1.1 AC = **0.88 AC**.
- 0.88 AC < AC → each exported unit loses money on full cost. But AVC < AC always (AFC > 0), and dumping requires price > AVC → each sale **covers its variable cost and leaves a surplus that chips away at fixed costs**.
- Fixed costs are sunk — they're paid whether or not the extra 40% is produced/sold. So dumping **minimizes losses (a)** and **contributes to recovery of fixed costs (c)**. It cannot "maximize profits" (price < AC) and cannot merely "recover variable costs" (price > AVC means it does MORE than that). Answer: **(a) and (c)**.

```mermaid
flowchart TD
  A["Dump price = 0.88 AC"] --> B{"Compare with cost curves"}
  B --> C["Below AC: loss on full cost"]
  B --> D["Above AVC: covers variable cost"]
  D --> E["Surplus repays fixed costs"]
  C --> F["Objective: minimize losses"]
  E --> G["Objective: recover fixed costs"]
```

> **Remember:** Any price between AVC and AC is worth accepting in the short run: it loses less than shutting down, because fixed costs exist either way. This logic recurs in decision-making questions beyond profit–loss.

## Shortcut Tricks & Exam Hacks

1. **Base check first:** profit/loss on CP, discount on MP. Half the wrong options die here.
2. **Assume CP = 100** (or a denominator-clearing number like 18 or 9) whenever only percents are asked.
3. **One chain:** MP(1 − d/100) = CP(1 + p/100). Markup% = [(100+p)/(100−d) − 1] × 100.
4. **Fraction fingerprints:** 11.11% = 1/9, 16.67% = 1/6, 12.5% = 1/8, 38.88% = 7/18, 66.67% = 2/3. Recognizing them replaces long division.
5. **Normalize units** (per dozen → per piece) before comparing CP and SP; totals are unnecessary for percent answers.
6. **Fees:** buying fees multiply CP up, selling fees multiply SP down; then profit% = net gain/effective cost.
7. **Successive discounts:** d₁ + d₂ − d₁d₂/100; always less than the sum.
8. **False weight:** gain = error/(true − error) × 100; combined chain ×(true/false).
9. **Equal SP, ±x%:** net loss x²/100%. Equal CP, ±x%: net zero.
10. **CP of x = SP of y:** profit = (x − y)/y × 100.
11. **Dumping/short-run logic:** AVC < price < AC → produce/sell anyway; surplus over AVC attacks fixed costs.

## FAQ — PYQ Patterns

### Q: Bought per dozen, sold per piece — find profit percent?
Normalize: CP per piece = 375/12 = 31.25, SP = 33 → 1.75/31.25 × 100 = 5.6%. The batch size is a decoy. Asked in NIMCET 2023 Q66.

### Q: Brokerage paid on both buying and selling shares — net profit % on investment?
Effective cost = 5000 × 1.02 = 5100; net proceeds = 5500 × 0.98 = 5390; 290/5100 = 5.69%. Never shortcut by subtracting fee percents. Asked in NIMCET 2024 Q51.

### Q: A discount of d% still leaves p% profit — how much above CP is the markup?
MP/CP = (100+p)/(100−d). With d = 20, p = 11.11% = 1/9: MP = (10/9)/(0.8) = 25/18 CP → 38.88% markup. Asked in NIMCET 2024 Q61.

### Q: Why does a firm "dump" output abroad below average cost?
Dump price 0.88 AC lies between AVC and AC: every unit covers its variable cost and contributes the excess toward sunk fixed costs, minimizing losses. Objectives (a) and (c). Asked in NIMCET 2025 Q85.

### Q: A shopkeeper sells at cost price but uses a false weight — what's his gain?
error/(true − error) × 100. 800 g for 1 kg → 200/800 = 25%. Standard NIMCET-style pattern built on the same CP-base rule as the PYQs above.

### Q: Two successive discounts — what single discount is equivalent?
d₁ + d₂ − d₁d₂/100 (20% and 10% → 28%). Same successive-change algebra as the percentages note; the discount base shrinks after the first cut.

## Quick Revision Sheet

- Profit% = (SP − CP)/CP × 100 (base CP); Discount% = (MP − SP)/MP × 100 (base MP).
- Chain: SP = MP(1 − d/100) = CP(1 + p/100); markup% = [(100+p)/(100−d) − 1] × 100.
- Buying overheads add to CP; selling overheads subtract from SP.
- Successive discounts: equivalent d = d₁ + d₂ − d₁d₂/100.
- False weight gain = (true − false)/false × 100; combine as ×(true/false) in the multiplier chain.
- Combined result = (1 ± p/100)(1 − d/100)(true/false) − 1.
- Equal SP with ±x% → loss x²/100%; equal CP with ±x% → no net change.
- CP of x articles = SP of y → profit (x − y)/y × 100.
- Fractions: 11.11% = 1/9, 12.5% = 1/8, 16.67% = 1/6, 38.88% = 7/18.
- AC = AFC + AVC; dumping price in (AVC, AC) minimizes loss and recovers fixed costs.
- Only percents asked? Set CP = 100 and multiply factors — no rupee arithmetic needed.