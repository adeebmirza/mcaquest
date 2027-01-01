Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain). It is the **heaviest NIMCET math topic after calculus** — roughly 5–7 questions a year, 24 in the 2022–2026 digest — and it appears in **all three exams**: CUET PG SCQP09 (3 PYQs) and JMI J-CAT (11 PYQs) both test it, and **Bayes' theorem is explicitly listed in the NIMCET and JMI syllabi**. Almost every question is one of a handful of templates: counting outcomes, independence, complement tricks, repeated trials, or a Bayes tree. This note teaches every template with the actual PYQs, including the urn-transfer and defective-machine Bayes patterns, dice-sum counts, and one Poisson question whose printed key conflicts with its data (flagged honestly).

## 1. Sample Spaces, Events, and the Language of Sets

An **experiment** has a **sample space** Ω of equally likely outcomes; an **event** is a subset. P(E) = favourable outcomes / total outcomes, when outcomes are equally likely.

Translate English into set notation fluently — CUET tests exactly this:

| English phrase | Set notation |
|---|---|
| A and B both happen | A ∩ B |
| At least one of A, B | A ∪ B |
| Neither A nor B | Aᶜ ∩ Bᶜ = (A ∪ B)ᶜ |
| Exactly one of A, B | (A ∩ Bᶜ) ∪ (Aᶜ ∩ B) |
| At least one of A, B, C | A ∪ B ∪ C |
| All three happen | A ∩ B ∩ C |
| A but not B | A ∩ Bᶜ |

**Example 1 (CUET 2026 Q39):** match "neither A nor B" → Aᶜ∩Bᶜ, "at least one of A,B,C" → A∪B∪C, "exactly one of A and B" → (A∩Bᶜ)∪(Aᶜ∩B), "all three" → A∩B∩C. Answer: **A-II, B-III, C-I, D-IV**. The table above IS the answer.

**Example 2 — exactly one, probability form (NIMCET 2024 Q13):** P((A∩Bᶜ) ∪ (Aᶜ∩B)) = [P(A) − P(A∩B)] + [P(B) − P(A∩B)] = **P(A) + P(B) − 2P(A∩B)**. The two pieces are disjoint, so just add.

### Dice and cards — the fixed counts

Two dice: 36 outcomes. **Sum counts for 2 through 12: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1** — memorize this palindrome.

**Example 3 (JMI 2025 Q38):** P(sum 7) = 6/36 = **1/6** (the peak of the palindrome).

Cards: 52 cards, 4 suits of 13; 12 face cards; 4 aces.

**Example 4 — odds against (JMI 2023 Q26):** P(spade or ace) = (13 + 4 − 1)/52 = 16/52 = 4/13 (the ace of spades is counted once!). **Odds against** = P(fail) : P(success) = 9/13 : 4/13 = **9 : 4**. Odds in favour a : b means P = a/(a+b).

## 2. Addition Rule, Complements, and "At Least One"

**Addition rule:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B). **Complement:** P(Aᶜ) = 1 − P(A).

**Example 5 (JMI 2024 Q29):** P(A) = 0.4, P(B) = 0.7, P(B|A) = 0.6. First P(A∩B) = P(A)·P(B|A) = 0.24, then P(A∪B) = 0.4 + 0.7 − 0.24 = **0.86**.

**Example 6 — subset shortcut (CUET 2025 Q20):** three coin tosses; A = exactly two heads, B = at most two tails. Exactly two heads means exactly one tail, so **A ⊆ B** → P(A∪B) = P(B) = 1 − P(TTT) = **7/8**. Always check for containment before computing anything.

**Example 7 — at least one (JMI 2025 Q47):** two coins, P(at least one head) = 1 − P(no head) = 1 − ¼ = **¾**.

**Example 8 — neither passes (NIMCET 2026 Q8):** P(X passes) = 2/5, P(Y passes) = 3/4, independent. P(neither) = (3/5)(1/4) = **3/20**.

**Example 9 — "either … or …" via the failing case (NIMCET 2026 Q9):** die twice; E = first < 4 OR second ≥ 4. The event FAILS only when first ≥ 4 AND second < 4: probability ½ × ½ = ¼. Answer: 1 − ¼ = **¾**.

> **Trick:** "At least one" = 1 − P(none). "Either/or" over independent trials = 1 − P(all fail). De Morgan turns every OR into an AND of complements — one multiplication instead of a case explosion.

**Example 10 — bounds from odds (NIMCET 2023 Q27):** odds in favour of A are 2:1 → P(A) = 2/3; odds in favour of A∪B are 3:1 → P(A∪B) = 3/4. From the addition rule, P(B) = P(A∪B) − P(A) + P(A∩B) = 1/12 + P(A∩B). Smallest when A∩B = ∅: **1/12**; largest when A ⊆ B so P(A∩B) = P(A) = 2/3: **3/4**. Range: **1/12 ≤ P(B) ≤ 3/4**.

## 3. Conditional Probability and Independence

**Conditional:** P(A|B) = P(A∩B)/P(B). **Chain (multiplication) rule:** P(A∩B) = P(B)·P(A|B), extending to three events:

P(A₁∩A₂∩A₃) = P(A₁)·P(A₂|A₁)·P(A₃|A₁∩A₂) — **always true** (NIMCET 2026 Q10; the other options condition on the wrong events).

**Independent** ⇔ P(A∩B) = P(A)P(B) ⇔ P(A|B) = P(A). Independence survives complementation: if A, B independent then so are (A, Bᶜ), (Aᶜ, B), (Aᶜ, Bᶜ).

**Example 11 (JMI 2022 Q14):** A, B independent → P(Aᶜ|Bᶜ) = P(Aᶜ) = **1 − P(A)**.

**Example 12 (JMI 2025 Q46):** independent → P(A∩B) = **P(A) × P(B)** (definition).

**Example 13 (NIMCET 2022 Q28):** independence gives P((A∪B)ᶜ) = P(Aᶜ∩Bᶜ) = **P(Aᶜ)P(Bᶜ)** — complements stay independent.

**Example 14 — equivalence spotting (NIMCET 2025 Q1):** P(E) = P(E|F) means independence. Equivalent: P(F) = P(F|E); Eᶜ and F independent. NOT equivalent: "P(Eᶜ)P(Fᶜ) ≠ P(Eᶜ∩Fᶜ)" — independence forces EQUALITY, so the ≠ statement is the odd one out.

**Example 15 — verify independence by counting (NIMCET 2025 Q7):** Ω = {1,2,3,4}², 16 outcomes; A = {x ≥ 2}, B = {y > x}. P(A) = 12/16 = 3/4; P(B) = 6/16 = 3/8; A∩B = {(2,3),(2,4),(3,4)} → P = 3/16. The claim "P(A∩B) = 1/4" is false (that's the NOT-true option). Also 3/16 ≠ (3/4)(3/8) = 9/32, so they are NOT independent.

**Example 16 — pairwise vs mutual independence (JMI 2022 Q17):** two dice; E₁ = die A shows 4, E₂ = die B shows 2, E₃ = sum odd. Each pair is independent (check: P(E₁∩E₃) = 3/36 = (1/6)(1/2) ✓). But E₁∩E₂ forces sum 6 (even), so P(E₁∩E₂∩E₃) = 0 ≠ (1/6)(1/6)(1/2). **Pairwise independence does NOT imply mutual independence** — the triple claim is false.

**Example 17 — truth-tellers contradicting (NIMCET 2023 Q13, NIMCET 2024 Q14):** A truthful with prob a, B with prob b, independent. Contradiction = exactly one tells the truth: **a(1−b) + (1−a)b**. For 0.6, 0.5: 0.3 + 0.2 = 1/2; for 0.4, 0.5: 0.2 + 0.3 = 1/2. Both years the answer is **1/2** — when b = ½, the answer is ½ regardless of a!

```mermaid
flowchart TD
  A["Probability question"] --> B{"Words: at least one / either-or?"}
  B -->|yes| C["1 − P(none), multiply failures"]
  B -->|no| D{"Independent repeated trials?"}
  D -->|yes| E["Binomial: nCr p^r q^(n−r)"]
  D -->|no| F{"Given-then-asked reverse?"}
  F -->|yes| G["Bayes: branch weight / total"]
  F -->|no| H["Count favourable / total,<br/>or addition rule"]
```

## 4. Counting-Based Probability (P&C Meets Probability)

Many NIMCET questions are really combinations questions with a probability wrapper: P = favourable selections / total selections.

**Example 18 — divisibility of formed numbers (NIMCET 2022 Q30):** 4-digit numbers from 1,2,3,4,5 without repetition; P(divisible by 3)? Total = 5·4·3·2 = 120. Digit sum of all five digits is 15; omitting digit d leaves sum 15 − d, divisible by 3 only for **d = 3**. Favourable = 4! = 24 → P = 24/120 = **1/5**.

**Example 19 — divisible by both 2 and 3 (NIMCET 2024 Q26):** "both 2 and 3" means divisible by **6**: 16 multiples of 6 in 1…100. P(all three chosen divisible by 6) = ¹⁶C₃/¹⁰⁰C₃ = 560/161700 = **4/1155**.

**Example 20 — no black ball (NIMCET 2023 Q29):** 5 yellow + 4 black + 3 green = 12 balls, draw 3. P(no black) = C(8,3)/C(12,3) = 56/220 = **14/55**. "No black" = choose all 3 from the 8 non-black.

**Example 21 — couple on a committee (NIMCET 2024 Q10):** committee of 5 from 9; married couple serves together or not at all. Both in: choose 3 more from 7 → ⁷C₃ = 35. Neither in: ⁷C₅ = 21. Total ⁹C₅ = 126. P = 56/126 = **4/9**.

**Example 22 — adjacency block (NIMCET 2025 Q28):** 5 captains in a row; India and Australia adjacent? Glue them into one block: 4! arrangements × 2 internal orders = 48; total 5! = 120 → P = **2/5**. (General: 2 specific people adjacent among n in a row → 2/n.)

**Example 23 — without replacement (JMI 2024 Q26):** 10 black + 5 white; two draws, both black: (10/15)(9/14) = **3/7**. Without replacement = shrink both counts; equivalently C(10,2)/C(15,2).

> **Trick:** For "together" problems use the block method (2/n in a row); for "couple together or absent" split into the two disjoint cases and add. For divisibility, translate to the LCM (both 2 and 3 → 6) and use the digit-sum rule for 3.

## 5. Total Probability and Bayes' Theorem — the Tree Method

If causes B₁, B₂, … partition the sample space, then **P(A) = Σ P(Bᵢ)·P(A|Bᵢ)** (total probability), and the reverse question "given the effect, which cause?" is **Bayes**:

P(Bₖ|A) = P(Bₖ)·P(A|Bₖ) / Σ P(Bᵢ)·P(A|Bᵢ) = (that branch's weight) / (total weight).

Draw a two-level tree: first level = cause with its probability; second level = effect given cause. Multiply along branches, add across branches, divide for reversal.

**Example 24 — random coin choice (NIMCET 2025 Q6):** blue coin P(H) = 0.99, red P(H) = 0.01, each chosen with prob ½. P(H) = ½(0.99) + ½(0.01) = **0.5**. Total probability in one line.

```mermaid
flowchart TD
  S["Pick a coin at random"] --> BL["Blue 1/2"]
  S --> RD["Red 1/2"]
  BL --> BH["Head 0.99<br/>weight 0.495"]
  RD --> RH["Head 0.01<br/>weight 0.005"]
  BH --> T["P(Head) = 0.495 + 0.005 = 0.5"]
  RH --> T
```

**Example 25 — two bags, reverse question (CUET 2025 Q34):** Bag A: 3R 4B; Bag B: 5R 6B; a bag is chosen at random and a red ball drawn. P(Bag B | red) = (½ · 5/11)/(½ · 3/7 + ½ · 5/11) = (5/11)/(68/77) = **35/68**. The ½'s cancel — with equal bag probabilities, Bayes is just (B's red fraction)/(sum of red fractions).

**Example 26 — defective machines (NIMCET 2023 Q2):** plants T₁ (20%) and T₂ (80%); overall defective 7%; P(D|T₁) = 10·P(D|T₂). Let P(D|T₂) = p: 0.2(10p) + 0.8p = 0.07 → 2.8p = 0.07 → p = 0.025, so P(D|T₁) = 0.25. A computer is NOT defective; P(T₂ | not D) = 0.8 × 0.975 / 0.93 = 0.78/0.93 = **78/93**. Note P(not D) = 1 − 0.07 = 0.93 directly.

**Example 27 — urn transfer (NIMCET 2023 Q49):** Bag I: 3R 4B 3W; Bag II: 2R 5B 2W. Transfer one ball I → II, then draw from II; it is black. P(transferred was red)?

```mermaid
flowchart TD
  S["Transfer from Bag I"] --> R["Red 3/10"]
  S --> B["Black 4/10"]
  S --> W["White 3/10"]
  R --> RB["Bag II black 5/10<br/>weight 15/100"]
  B --> BB["Bag II black 6/10<br/>weight 24/100"]
  W --> WB["Bag II black 5/10<br/>weight 15/100"]
  RB --> T["Total black 54/100"]
  BB --> T
  WB --> T
  T --> ANS["P(red given black) = 15/54 = 5/18"]
```

After the transfer Bag II has 10 balls: if red arrived, 5 of 10 are black; if black arrived, 6 of 10; if white, 5 of 10. Total P(black) = 15/100 + 24/100 + 15/100 = 54/100. Bayes: P(red | black) = 15/54 = **5/18**.

> **Remember:** Bayes = branch ÷ total. You never need to memorize the formula if you can draw the tree: multiply along, add across, divide the wanted branch by the sum. Urn transfers just change the second-level counts by +1 ball.

## 6. Repeated Trials — Binomial and Coin Patterns

n independent trials, success probability p, q = 1 − p: **P(exactly r successes) = ⁿCᵣ pʳ q^(n−r)**. Mean = np, variance = npq.

**Example 28 (NIMCET 2024 Q49):** 3 surgeries, recovery p = 0.6; exactly two recover: ³C₂(0.6)²(0.4) = 3 × 0.36 × 0.4 = **0.432**.

**Example 29 (JMI 2023 Q33):** pair of dice thrown 3 times; P(sum 9) = 4/36 = 1/9 (palindrome!). Exactly two nines: ³C₂(1/9)²(8/9) = **8/243**.

**Example 30 (JMI 2025 Q48):** binomial n = 5, p = 0.3 → E[X] = np = **1.5**. One multiplication.

**Example 31 — odd number of heads (NIMCET 2024 Q21):** 8 fair tosses; P(odd # heads) = (⁸C₁ + ⁸C₃ + ⁸C₅ + ⁸C₇)/2⁸ = 2⁷/2⁸ = **½**. For a FAIR coin, odd-count and even-count sums of binomial coefficients are equal (both 2ⁿ⁻¹) — the answer is ½ for any n, no computation needed.

**Example 32 — equal binomial probabilities (JMI 2022 Q15):** 100 coins with P(head) = p; P(50 heads) = P(51 heads). Setting C(100,50)p⁵⁰q⁵⁰ = C(100,51)p⁵¹q⁴⁹ gives p/q = C(100,50)/C(100,51) = 51/50 → **p = 51/101**. Ratio of consecutive binomial terms: P(r+1)/P(r) = ((n−r)/(r+1))·(p/q).

**Example 33 — product of Bernoullis (NIMCET 2026 Q14):** X, Y independent Bernoulli(½); Z = XY. Z = 1 only if X = Y = 1: P = ¼. So Z is **Bernoulli with P(Z=1) = 1/4, P(Z=0) = 3/4**. A product of indicators is the indicator of the AND.

> **Trick:** Fair coin + "odd number of heads" → ½ instantly. "Exactly r" → binomial term; "at least one" → 1 − qⁿ. Consecutive-term ratio (n−r)/(r+1) · p/q cracks equality-of-probabilities questions.

## 7. Geometric Probability — Areas as Probabilities

When a point is chosen uniformly from a region, P(sub-region) = area ratio.

**Example 34 (NIMCET 2022 Q26):** circles x² + y² − 2y = 0 and x² + y² − 2y − 3 = 0 complete to x² + (y−1)² = 1 and = 4: concentric, radii 1 and 2. P(point of big circle lies in small) = π·1²/(π·2²) = **¼**. Radius ratio squared!

**Example 35 — symmetry (NIMCET 2024 Q50):** quarter disk x² + y² < 4 in the first quadrant; P(r > s) for a random point? The line r = s bisects the quarter disk into congruent halves → **½**. No integration — spot the symmetry.

> **Trick:** Geometric probability = (favourable area)/(total area). Concentric circles → (r₁/r₂)². Symmetric region cut by its symmetry line → ½. Complete the square first to find radii.

## 8. Poisson Distribution (One NIMCET Appearance)

Poisson with mean λ: **P(X = k) = e^(−λ)·λᵏ/k!**. Over t independent time units the mean scales: λ → λt.

**Example 36 (NIMCET 2025 Q22):** accidents per week ~ Poisson(2); P(3 accidents in two weeks) = e⁻⁴·4³/3! = (64/6)e⁻⁴ = **(32/3)e⁻⁴**. **Discrepancy flag:** the published key takes k = 36, which corresponds to λ = 6 (i.e., a weekly mean of 3, since 6³/3! = 36). With the printed mean 2, the mathematically correct k is 32/3 — the question's data and key are inconsistent. Learn the method: scale the mean by the time window, then apply e^(−λ)λᵏ/k!; if a variant asks for k with mean 3/week over 2 weeks, k = 36.

> **Remember:** Poisson mean scales linearly with time: 2 per week → 4 per two weeks. The e^(−λ) factor in the options tells you the intended λ immediately — read the exponent first.

## Shortcut Tricks & Exam Hacks

1. **At least one = 1 − P(none)**; "either/or" on independent trials = 1 − product of failure probabilities (NIMCET 2026 Q9).
2. **Dice sum counts 2–12: 1,2,3,4,5,6,5,4,3,2,1.** Sum 7 → 1/6, sum 9 → 1/9. Never enumerate in the exam.
3. **Bayes = branch/total.** Draw the tree; equal priors cancel (CUET 2025 Q34 becomes 5/11 ÷ (3/7 + 5/11)).
4. **Independence is preserved under complements** — P(Aᶜ|Bᶜ) = P(Aᶜ) (JMI 2022 Q14).
5. **Pairwise ≠ mutual independence:** check the triple product separately (JMI 2022 Q17).
6. **Truth-tellers:** contradiction = a(1−b) + (1−a)b; if one is 50%, answer is ½ regardless.
7. **Fair coin, odd # of heads = ½** for any number of tosses.
8. **Exactly r successes:** ⁿCᵣ pʳq^(n−r); mean np. Consecutive-term ratio ((n−r)/(r+1))(p/q).
9. **Divisibility:** by 3 → digit sum; by both 2 and 3 → by 6. Count multiples with ⌊N/6⌋.
10. **Together-in-a-row:** block method, P = 2/n for two specified people among n.
11. **Couple together-or-absent:** ⁷C₃ + ⁷C₅ over ⁹C₅ — split into disjoint cases.
12. **Geometric probability:** area ratios; concentric circles (r₁/r₂)²; symmetry line → ½.
13. **Odds a:b in favour → P = a/(a+b);** odds against = q:p. Bounds on P(B): use P(B) = P(A∪B) − P(A) + P(A∩B) with 0 ≤ P(A∩B) ≤ P(A).
14. **Poisson:** scale λ by the time window; read e^(−λ) in options to infer intended λ.
15. **Check subset relations first** (A ⊆ B → union is B) — CUET 2025 Q20 is free if you notice.

## FAQ — PYQ Patterns

### Q: How do I translate "neither", "exactly one", "at least one" into set notation?
Neither = Aᶜ∩Bᶜ; exactly one = (A∩Bᶜ)∪(Aᶜ∩B); at least one = A∪B; all three = A∩B∩C. CUET 2026 Q39 matched these directly; NIMCET 2024 Q13 turned "exactly one" into P(A)+P(B)−2P(A∩B).

### Q: How do I find P(A∪B) when a conditional probability is given?
First P(A∩B) = P(A)·P(B|A), then add and subtract: 0.4 + 0.7 − 0.24 = 0.86. JMI 2024 Q29.

### Q: What is the probability of at least one head in two tosses / neither student passing?
1 − P(none): 1 − ¼ = ¾ (JMI 2025 Q47); (3/5)(1/4) = 3/20 for independent failures (NIMCET 2026 Q8). For "first < 4 or second ≥ 4", subtract the single failing case: 1 − ¼ = ¾ (NIMCET 2026 Q9).

### Q: What does independence imply about complements and conditionals?
P(Aᶜ|Bᶜ) = 1 − P(A) (JMI 2022 Q14); P(A∩B) = P(A)P(B) (JMI 2025 Q46); P((A∪B)ᶜ) = P(Aᶜ)P(Bᶜ) (NIMCET 2022 Q28); and P(E)=P(E|F) is equivalent to all complement-independence statements EXCEPT one claiming inequality (NIMCET 2025 Q1).

### Q: How do I check whether events are independent in a finite sample space?
Count P(A), P(B), P(A∩B) and compare the product: 3/16 ≠ (3/4)(3/8) → not independent (NIMCET 2025 Q7). Pairwise independence does not give mutual independence — the dice-sum-odd triple fails (JMI 2022 Q17).

### Q: What is the multiplication rule for three events?
P(A₁∩A₂∩A₃) = P(A₁)P(A₂|A₁)P(A₃|A₁∩A₂) — each factor conditions on everything before it. NIMCET 2026 Q10.

### Q: How do I solve urn/bag Bayes questions?
Tree: prior × likelihood per branch, then branch/total. Two bags red draw → 35/68 (CUET 2025 Q34); transfer-then-draw black → 15/54 = 5/18 (NIMCET 2023 Q49); defective plants with P(D|T₁) = 10P(D|T₂) → solve p from total probability, then 78/93 (NIMCET 2023 Q2). Random coin choice is plain total probability: 0.5 (NIMCET 2025 Q6).

### Q: How do I handle "exactly two of three" repeated-trial questions?
Binomial term ³C₂p²q: surgeries 0.432 (NIMCET 2024 Q49); dice sum 9 twice in 3 throws 8/243 (JMI 2023 Q33). Mean of binomial = np = 1.5 (JMI 2025 Q48).

### Q: Probability of an odd number of heads in 8 tosses?
½ — odd and even binomial coefficient sums are equal for a fair coin. NIMCET 2024 Q21. And P(50 heads) = P(51 heads) for 100 biased coins gives p/q = 51/50 → p = 51/101 (JMI 2022 Q15).

### Q: What is the distribution of a product of two independent Bernoulli(½) variables?
Bernoulli(¼): the product is 1 only when both are 1. NIMCET 2026 Q14.

### Q: How do I count favourable numbers for divisibility probability?
4-digit numbers from 1–5: divisible by 3 forces omitted digit 3 → 24/120 = 1/5 (NIMCET 2022 Q30). Three of 1…100 all divisible by 2 and 3 → ¹⁶C₃/¹⁰⁰C₃ = 4/1155 (NIMCET 2024 Q26).

### Q: How do I do selection problems — no black ball, couple committee, adjacency?
C(8,3)/C(12,3) = 14/55 (NIMCET 2023 Q29); (⁷C₃+⁷C₅)/⁹C₅ = 4/9 (NIMCET 2024 Q10); block method 2·4!/5! = 2/5 (NIMCET 2025 Q28); without replacement (10/15)(9/14) = 3/7 (JMI 2024 Q26).

### Q: Dice sum 7, and odds against spade-or-ace?
6/36 = 1/6 (JMI 2025 Q38); P(spade or ace) = 16/52 = 4/13 → odds against 9:4 (JMI 2023 Q26).

### Q: How do truth-teller contradiction questions work?
Exactly one truthful: a(1−b)+(1−a)b = ½ for (0.6, 0.5) and (0.4, 0.5). NIMCET 2023 Q13 and 2024 Q14.

### Q: How do I bound P(B) from odds on A and A∪B?
Convert odds to probabilities (2/3, 3/4), then P(B) = 1/12 + P(A∩B) with 0 ≤ P(A∩B) ≤ 2/3 → [1/12, 3/4]. NIMCET 2023 Q27.

### Q: Geometric probability with circles or a quarter disk?
Area ratio: concentric radii 1, 2 → ¼ (NIMCET 2022 Q26); symmetry about r = s → ½ (NIMCET 2024 Q50).

### Q: Poisson accidents — how do I find k in ke⁻⁴?
Scale the mean to the window (2/week → 4), then λ³/3! = 64/6 = 32/3. The published key 36 matches a mean of 3/week instead — data/key inconsistency, flagged in Section 8 (NIMCET 2025 Q22).

### Q: What if A ⊆ B in a union question?
P(A∪B) = P(B): exactly two heads implies at most two tails, so the answer is 7/8. CUET 2025 Q20.

## Quick Revision Sheet

- P(E) = favourable/total; P(Aᶜ) = 1 − P(A); odds a:b → P = a/(a+b).
- P(A∪B) = P(A) + P(B) − P(A∩B); exactly one = P(A) + P(B) − 2P(A∩B).
- Neither = (A∪B)ᶜ; at least one = 1 − P(none).
- P(A|B) = P(A∩B)/P(B); chain: P(A∩B∩C) = P(A)P(B|A)P(C|A∩B).
- Independent ⇔ P(A∩B) = P(A)P(B); complements stay independent; pairwise ≠ mutual.
- Total probability P(A) = ΣP(Bᵢ)P(A|Bᵢ); Bayes = branch/total.
- Binomial: P(r) = ⁿCᵣpʳq^(n−r); mean np, variance npq; term ratio ((n−r)/(r+1))(p/q).
- Fair coin: P(odd # heads) = ½; P(at least one head in n) = 1 − 2⁻ⁿ.
- Poisson: P(k) = e^(−λ)λᵏ/k!; mean scales with time window.
- Dice sums 2–12 counts: 1,2,3,4,5,6,5,4,3,2,1; sum 7 → 1/6, sum 9 → 1/9.
- Cards: 52 = 4×13; spade-or-ace = 16/52; watch the double-counted ace of spades.
- Divisible by 3 ⇔ digit sum; by 2 and 3 ⇔ by 6; multiples of 6 in 1…100: 16.
- Adjacent pair in a row of n: P = 2/n (block method).
- Geometric probability = area ratio; concentric circles (r₁/r₂)²; symmetry → ½.
- Truth-tellers contradict: a(1−b) + (1−a)b.
- Bernoulli product = AND indicator: P(Z=1) = p₁p₂.