Permutations & combinations is NIMCET's biggest pure-counting topic — 44 questions across 2017–2025, including **four in 2025 alone** — and the digest for this note holds **20 PYQs (NIMCET 6, CUET PG 3, JMI 11)**. The good news: the same ten templates repeat — word arrangements, dictionary rank, number formation with divisibility, circular selection, derangements, and "at least one" complements. This note teaches every template with the exact past-year working, plus the gaps method, distribution formulas, and the elimination habits that save minutes in a 70-minute math section.

## 1. The Two Counting Principles

Everything rests on two rules:
- **Multiplication (AND):** independent successive choices multiply. Choose route leg 1 AND leg 2 ⇒ multiply.
- **Addition (OR):** mutually exclusive cases add. Travel via city A OR city B ⇒ add.

**Example 1 (JMI 2023 Q6):** Trichy → Delhi: 1 direct flight + 2 direct trains; or via Chennai (6 trains × 4 trains); or via Mumbai (2 trains × 8 flights).
- Direct: 1 + 2 = 3. Via Chennai: 6 × 4 = 24. Via Mumbai: 2 × 8 = 16.
- Total = 3 + 24 + 16 = **43**.

> **Trap:** Mixing AND/OR is the #1 error. Say the sentence out loud: "leg 1 AND leg 2" (×), "route A OR route B" (+).

## 2. Factorials, ⁿPᵣ and ⁿCᵣ

**n!** = n(n−1)…1, with 0! = 1. Memorize: 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5040, 8! = 40320, 9! = 362880, 10! = 3628800.

- **Permutations (order matters):** ⁿPᵣ = n!/(n−r)! — arrange r of n distinct items.
- **Combinations (order irrelevant):** ⁿCᵣ = n!/[r!(n−r)!] — select r of n.
- **Bridge:** ⁿPᵣ = ⁿCᵣ × r! — every selection can be ordered r! ways (JMI 2024 Q38 asked exactly this: the blank is **r!**).
- Symmetry: ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿC₀ = ⁿCₙ = 1.

**Example 2 (JMI 2025 Q37):** Arrange 4 books on a shelf: 4! = **24**.

**Example 3 (JMI 2024 Q37):** ⁿP₃ = 4·ⁿP₂. Expand: n(n−1)(n−2) = 4n(n−1). Cancel n(n−1) (n ≥ 3): n − 2 = 4 ⇒ n = **6**.

**Example 4 (CUET 2025 Q16):** 1/9! + 1/10! = x/11!. Convert to a common factorial: 1/9! = 10/10!, so LHS = 11/10! = 11×11/11! = 121/11! ⇒ x = **121**.

> **Trick:** For factorial equations, always rewrite everything over the **largest** factorial present, using (n+1)! = (n+1)·n!. For ⁿPᵣ equations, expand only as far as needed and cancel the common product.

```mermaid
flowchart TD
  A["Counting problem"] --> B{"Does order matter?"}
  B -->|"arrange, rank, form words"| C["Permutations ⁿPᵣ"]
  B -->|"select, choose, committee"| D["Combinations ⁿCᵣ"]
  C --> E{"Special constraints?"}
  D --> E
  E -->|"must be together"| F["Block method"]
  E -->|"never adjacent"| G["Gaps method"]
  E -->|"at least one"| H["Total minus complement"]
```

## 3. Selections, Subsets and "At Least One"

A set of n distinct items has **2ⁿ subsets** (each item in/out). "At least one from a group" = 2ⁿ − 1 (drop the empty choice).

**Example 5 (JMI 2022 Q11):** Groups from 5 different green, 4 different blue, 3 different red balls with at least 1 green and 1 blue.
- Green: 2⁵ − 1 = 31 choices. Blue: 2⁴ − 1 = 15. Red: any subset, 2³ = 8.
- Total = 31 × 15 × 8 = **3720**.

**Example 6 (CUET 2025 Q18):** From 5 consonants and 4 vowels, choose 3 consonants and 3 vowels: ⁵C₃ × ⁴C₃ = 10 × 4 = **40** (keyed answer).
> **Trap:** The question says "words", but the keyed answer 40 counts **selections only**. If arrangements of the 6 chosen letters were required, the count would be 40 × 6! = 28800. Read the options: when they're small (40, 80, 20, 240), the examiner wants selection; multiply by r! only when options are large. This discrepancy is worth flagging — the method to master is select-then-arrange, and you decide the last step from the options.

**Example 7 (NIMCET 2023 Q5):** Nine papers; a candidate succeeds only if he passes **more** papers than he fails. In how many ways can he be unsuccessful?
- Unsuccessful ⇔ fails ≥ 5 of 9. Count = Σₖ₌₅⁹ ⁹Cₖ.
- By symmetry ⁿCᵣ = ⁿCₙ₋ᵣ, the 10 subsets-of-failures split into two equal halves (9 is odd, no middle term): Σₖ₌₅⁹ ⁹Cₖ = 2⁹/2 = **256**.

> **Remember:** Σᵣ₌₀ⁿ ⁿCᵣ = 2ⁿ. For odd n, the top half sums to 2ⁿ⁻¹ — no addition needed. This "pass/fail majority" template recurs.

## 4. Arrangements with Constraints

**Linear arrangements of n distinct items: n!.** With **identical items** (p alike, q alike): n!/(p!·q!…).

**Block method — "always together":** glue the required string into one unit.

**Example 8 (NIMCET 2025 Q15):** Permutations of BANGLORE containing the string ANGLE together. Glue ANGLE → units {ANGLE, B, O, R} = 4 units ⇒ 4! = **24**. (If the block could also reverse, multiply by the block's internal arrangements — here the string is fixed, so no factor.)

**Gaps method — "no two adjacent":** first arrange the unrestricted items, then slot the restricted ones into the gaps.
- Arrange m others: m! ways; this creates m+1 gaps; choose r gaps and place: C(m+1, r) × r!.
- Example: arrange 5 boys and 3 girls so no two girls sit together: 5! × C(6,3) × 3! = 120 × 20 × 6 = 14400.

**Region coloring (JMI 2023 Q18):** A triangle split by its medial triangle into 3 corner triangles + 1 central triangle; color with red/blue/green, adjacent regions different.
- The central triangle touches all three corners: 3 choices. Each corner then has 2 choices (corners don't touch each other): 3 × 2³ = **24**.

> **Trick:** In adjacency-constraint problems, color/place the **most constrained** element first — the one adjacent to everything.

## 5. Circular Arrangements & Non-Adjacent Selection

- **Circular permutations of n distinct:** (n−1)! — rotations are identical, so fix one person.
- **Necklaces/garlands** (flipping allowed): (n−1)!/2.
- **Selecting k non-adjacent people from n seated in a circle:** count = **n/(n−k) × C(n−k, k)**. (Linear version: C(n−k+1, k).)

**Example 9 (JMI 2022 Q13):** 20 persons around a circular table; select 3, no two adjacent.
- n/(n−k)·C(n−k,k) = 20/17 × C(17,3) = 20/17 × 680 = **800**.

Why it works: cut the circle at a fixed person and split cases on whether that person is chosen; the algebra collapses to the formula above. For exam purposes, memorize both the circular and linear forms — they're one-liners.

> **Trap:** Circular **selection** (this formula) is different from circular **arrangement** ((n−1)!). Read whether you are choosing people or seating them.

## 6. Dictionary Rank of a Word

Algorithm: sort the letters; count how many words start with each earlier letter (block size = arrangements of the remaining letters, divided by factorials of repeats); locate the block containing the target rank; fix that letter and recurse.

```mermaid
flowchart TD
  A["Sort letters alphabetically"] --> B["Count words per first-letter block"]
  B --> C["Find block containing rank R"]
  C --> D["Fix that letter, reduce R"]
  D --> E{"Letters left?"}
  E -->|yes| B
  E -->|no| F["Word assembled"]
```

**Example 10 (CUET 2024 Q27):** 49th word of AGAIN in dictionary order. Letters: A, A, G, I, N.
- A-first: 4! = 24 words (ranks 1–24). G-first: 4!/2! = 12 (25–36). I-first: 12 (37–48). N-first: 12 (49–60).
- Rank 49 = **first** N-word ⇒ N followed by remaining letters in sorted order A, A, G, I ⇒ **NAAGI**.

**Example 11 (JMI 2023 Q16):** Last letter of the 86th word of MAHES. Sorted: A, E, H, M, S; blocks of 4! = 24.
- A: 1–24, E: 25–48, H: 49–72, M: 73–96. Rank 86 is the 14th M-word.
- Second letter blocks of 3! = 6: MA 73–78, ME 79–84, MH 85–90. Rank 86 = 2nd MH-word.
- Remaining A, E, S in order: AES (85), ASE (86) ⇒ word **MHASE**, last letter **E**.

> **Trick:** With all-distinct letters, block sizes are pure factorials — divide the rank by (n−1)! to jump straight to the first letter. With repeats, divide by the repeat factorials.

## 7. Number Formation & Divisibility

This is NIMCET 2025's favorite (part of its 4-question P&C burst). Rules of the game: leading digit ≠ 0; "without repetition" shrinks choices each slot; divisibility constrains the **last digit** (2, 5, even/odd) and the **digit sum** (3, 9).

**Example 12 (NIMCET 2025 Q44):** 3-digit numbers from {0,1,2,3,5}, repetition allowed. Hundreds: 4 (nonzero); tens: 5; units: 5 ⇒ 4 × 5 × 5 = **100**.

**Example 13 (NIMCET 2025 Q17):** 3-digit multiples of **6** from digits 1–6 without repetition. Multiple of 6 = even AND digit-sum divisible by 3.
- Residue classes mod 3: {3,6} ≡ 0, {1,4} ≡ 1, {2,5} ≡ 2. A 3-digit sum ≡ 0 needs one digit from each class (same-class triples impossible — only 2 digits per class): 2×2×2 = 8 digit-triples.
- For each triple count arrangements ending in an even digit: {3,1,2}: 2; {3,1,5}: 0; {3,4,2}: 4; {3,4,5}: 2; {6,1,2}: 4; {6,1,5}: 2; {6,4,2}: 6; {6,4,5}: 4.
- Total = 2+0+4+2+4+2+6+4 = **24**.

**Example 14 (JMI 2022 Q50):** 4-digit numbers from {0,…,7}, repetition allowed, containing digit 1 **exactly once**.
- Case 1 in the leading slot: other three slots take any of the 7 non-1 digits: 7³ = 343.
- Case 1 in one of the other 3 slots: leading digit from 6 nonzero non-1 digits, remaining two slots from 7 non-1 digits: 6 × 7² = 294 per position ⇒ 3 × 294 = 882.
- Total = 343 + 882 = **1225**.

> **Trick:** "Exactly once" = split cases by **where** the special digit sits, because the leading-zero ban makes the leading case different. "At least once" = total − (none).

## 8. Derangements & Matching Problems

A **derangement** puts every item in a wrong place: Dₙ = n!·Σₖ₌₀ⁿ (−1)ᵏ/k!. Memorize the table — exam values are tiny:

| n | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Dₙ | 0 | 1 | 2 | 9 | 44 | 265 |

**Exactly k correct** among n: choose the k correct ones (ⁿCₖ) and derange the rest: **ⁿCₖ × Dₙ₋ₖ**.

```mermaid
flowchart LR
  A["n items, exactly k correct"] --> B["Choose correct ones: ⁿCₖ"]
  B --> C["Derange the rest: D(n−k)"]
  C --> D["Answer = ⁿCₖ × D(n−k)"]
```

**Example 15 (NIMCET 2024 Q48):** 9 labelled bottles into 9 labelled boxes, exactly 5 correctly placed: ⁹C₅ × D₄ = **9 × ⁹C₅** (D₄ = 9).

**Example 16 (JMI 2023 Q17):** 6 letters, 6 envelopes. x = ways at least 2 letters wrong; y = ways all wrong; find x − y.
- "Exactly 1 wrong" is impossible (the last letter would have only its own envelope). So at least 2 wrong = everything except all-correct: x = 6! − 1 = 719.
- y = D₆ = 265. x − y = **454**.

> **Remember:** "Exactly one wrong" can never happen in a bijection — a frequently tested logical point.

**Series wins (JMI 2022 Q12):** India/Pakistan play until a team wins 5 (no draws). A team's 5th win must be the **last** match; before it, 4 wins and 0–4 losses in any order: Σₖ₌₄⁸ C(k,4) = C(9,5) = 126 (hockey-stick identity). Either team: 2 × 126 = **252**.

## 9. Binomial-Sum Identities & Distribution

Two identity families finish the syllabus:

**Sum identities (NIMCET 2024 Q23):** Σᵣ₌₁ⁿ (1/2ⁿ)(ⁿPᵣ/r!). Since ⁿPᵣ/r! = ⁿCᵣ, the sum = (Σᵣ₌₁ⁿ ⁿCᵣ)/2ⁿ = (2ⁿ − 1)/2ⁿ = **1 − 2⁻ⁿ**. Recognize ⁿPᵣ/r! instantly as ⁿCᵣ — that conversion is the whole question.

**Distribution formulas** (standard exam tools, no direct PYQ in this digest but part of the syllabus):
- n **identical** items into r distinct boxes, empty allowed: **C(n+r−1, r−1)** (stars and bars); no empty box: C(n−1, r−1).
- n **distinct** items into r distinct boxes: rⁿ.
- Example: 10 identical chocolates among 3 children: C(12,2) = 66; each gets ≥ 1: C(9,2) = 36.

## Shortcut Tricks & Exam Hacks

1. **AND multiplies, OR adds.** Verbalize the sentence before computing (JMI 2023 Q6 pattern).
2. **ⁿPᵣ = ⁿCᵣ·r!** — the bridge converts any permutation sum into a binomial sum (NIMCET 2024 Q23).
3. **At least one = total − none.** Group subsets: 2ⁿ − 1 per constrained group, 2ⁿ per free group, then multiply.
4. **Half-sum shortcut:** for odd n, Σ of the upper half of ⁿCᵣ = 2ⁿ⁻¹ (NIMCET 2023 Q5 in one line).
5. **Together ⇒ block; apart ⇒ gaps.** Block: glue and count units. Gaps: arrange others first, then C(gaps, k)·k!.
6. **Circular:** seating (n−1)!, necklace (n−1)!/2, non-adjacent selection n/(n−k)·C(n−k,k); linear non-adjacent C(n−k+1,k).
7. **Dictionary rank:** divide by block factorials; with repeats divide by p!q!. First word of a block = remaining letters sorted.
8. **Numbers:** leading ≠ 0 first; divisibility by 2/5 fixes the units digit; by 3/9 fixes residue classes of the digit sum; "exactly once" splits by position.
9. **Derangement table 0, 1, 2, 9, 44, 265** — never recompute in the exam. Exactly k correct = ⁿCₖ·Dₙ₋ₖ.
10. **"Exactly one wrong" is impossible**; "at least two wrong" = n! − 1.
11. **First-to-k wins series:** C(2k−1, k) per team (hockey-stick), double for either team.
12. **Options sniff-test:** small options ⇒ selection only; huge options ⇒ selection × arrangement. Let the options disambiguate "words" vs "groups".

## FAQ — PYQ Patterns

### Q: Routes with direct and via-city options — how do I count?
Multiply along each route (AND), add across routes (OR): 3 + 24 + 16 = 43. JMI 2023 Q6.

### Q: Simple ⁿPᵣ equations and factorial equations?
Expand and cancel: ⁿP₃ = 4ⁿP₂ ⇒ n = 6 (JMI 2024 Q37). The bridge ⁿPᵣ = ⁿCᵣ·r! (JMI 2024 Q38). Rewrite over the largest factorial: 1/9! + 1/10! = 121/11! (CUET 2025 Q16). Books on a shelf: 4! = 24 (JMI 2025 Q37).

### Q: "At least one from each group" selections?
(2⁵−1)(2⁴−1)(2³) = 3720 for distinct green/blue/red balls. JMI 2022 Q11.

### Q: Pass/fail majority counting over 9 papers?
Fail ≥ 5 ⇒ upper-half binomial sum = 2⁹/2 = 256 by symmetry. NIMCET 2023 Q5.

### Q: Words from chosen consonants and vowels?
Select: ⁵C₃ × ⁴C₃ = 40 — the keyed CUET 2025 Q18 answer counts selections; multiply by 6! only if arrangements are demanded (options reveal intent).

### Q: A fixed string must appear together in permutations?
Glue it into one block: ANGLE + B, O, R ⇒ 4! = 24. NIMCET 2025 Q15.

### Q: Coloring adjacent regions with limited colors?
Most-constrained region first: central triangle 3 choices, each corner 2 ⇒ 24. JMI 2023 Q18.

### Q: Selecting non-adjacent people around a circle?
n/(n−k)·C(n−k,k): 20/17 × C(17,3) = 800. JMI 2022 Q13.

### Q: Dictionary rank with and without repeated letters?
Block-count with factorials (divide by repeat factorials): AGAIN 49th = NAAGI (CUET 2024 Q27); MAHES 86th = MHASE, ends in E (JMI 2023 Q16).

### Q: Forming numbers with repetition / divisibility / exact digit counts?
4×5×5 = 100 with a zero digit available (NIMCET 2025 Q44); multiples of 6 via residue classes + even last digit = 24 (NIMCET 2025 Q17); digit 1 exactly once in 4-digit numbers = 343 + 882 = 1225 (JMI 2022 Q50).

### Q: Exactly k items in the right place?
ⁿCₖ × Dₙ₋ₖ: exactly 5 of 9 bottles correct = 9 × ⁹C₅ (NIMCET 2024 Q48). At least 2 wrong minus all wrong = 719 − 265 = 454 (JMI 2023 Q17).

### Q: Counting ways a win-5 series can play out?
Last match is the 5th win: Σ C(k,4) = C(9,5) = 126 per team, 252 total. JMI 2022 Q12.

### Q: Sums like Σ ⁿPᵣ/r! over 2ⁿ?
Convert to ⁿCᵣ, use ΣⁿCᵣ = 2ⁿ − 1 (r from 1): answer 1 − 2⁻ⁿ. NIMCET 2024 Q23.

## Quick Revision Sheet

- n! values: 4!=24, 5!=120, 6!=720, 7!=5040, 8!=40320, 9!=362880.
- ⁿPᵣ = n!/(n−r)!; ⁿCᵣ = n!/(r!(n−r)!); ⁿPᵣ = ⁿCᵣ·r!; ⁿCᵣ = ⁿCₙ₋ᵣ.
- Σᵣ₌₀ⁿ ⁿCᵣ = 2ⁿ; Σᵣ₌₁ⁿ = 2ⁿ−1; odd n upper half = 2ⁿ⁻¹.
- Subsets of n distinct: 2ⁿ; at least one: 2ⁿ−1.
- Identical items arrangement: n!/(p!q!…); together ⇒ block; apart ⇒ gaps C(m+1,k)·k!·m!.
- Circular: (n−1)!; necklace: (n−1)!/2; non-adjacent circle selection: n/(n−k)·C(n−k,k); line: C(n−k+1,k).
- Dictionary rank: block sizes = remaining factorials ÷ repeat factorials.
- Numbers: leading ≠ 0; ÷2/5 ⇒ units digit; ÷3/9 ⇒ digit sum; exactly-once ⇒ case by position.
- Dₙ: 0, 1, 2, 9, 44, 265 (n = 1…6); exactly k correct = ⁿCₖ·Dₙ₋ₖ; exactly 1 wrong impossible.
- First to 5 wins: C(9,5) = 126 per side, 252 total.
- Identical → distinct boxes: C(n+r−1, r−1) (empty ok), C(n−1, r−1) (none empty); distinct → distinct: rⁿ.