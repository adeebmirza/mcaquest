Age puzzles anchor the arithmetic-reasoning block: the digest holds **16 NIMCET questions (2022–2026), 3 CUET PG and 1 JMI** — and NIMCET uses "age & arithmetic puzzles" as an umbrella that also covers exam-marks equations, row/AP counting, running-distance logic and fraction-of-class problems. Every age question reduces to one habit: **let the present ages be variables, write one equation per time statement, solve**. The master fact that shortcuts half of them: **the difference between two people's ages never changes**. This note works every digest pattern — ratios at two times, products, the "as old as you were when…" time-shift classic, birth years, marks penalties and the arithmetic-puzzle family.

## 1. The Core Setup — Present Ages as Variables

Rules that never bend:

- Let **present ages** be x, y (or R, M…). Past age = present − t; future age = present + t. Everyone shifts by the **same** t.
- "n years ago, A was k times B" ⇒ (A − n) = k(B − n). "After n years the ratio is p : q" ⇒ (A + n)/(B + n) = p/q — cross-multiply immediately.
- **Age difference is constant:** A − B today = A − B ten years ago = A − B ten years hence. Ratios change with time; differences don't.
- Ages are positive integers in these exams — a non-integer or negative solution means the case is impossible (this exact test decides NIMCET 2025 Q67).

```mermaid
flowchart LR
  P["Past: A − t, B − t"] --> N["Now: A, B"]
  N --> F["Future: A + t, B + t"]
  P --> E1["Equation from past clue"]
  F --> E2["Equation from future clue"]
  E1 --> S["Solve 2 linear equations"]
  E2 --> S
```

> **Trick:** When a ratio is given at two different times, use the constant difference: if ages are 2k and k at one time and 3m and 2m at another, the differences k and m must be equal — so k = m, and one shift equation finishes it. This converts many two-ratio problems into a single line.

## 2. Fractions and Ratios at Two Times

**Worked example (NIMCET 2022 Q86):** A person's present age is two-fifths of his mother's. After 8 years he will be one-half of her age. Find the mother's present age.

- Let mother = m ⇒ person = 2m/5.
- After 8 years: 2m/5 + 8 = (m + 8)/2. Multiply by 10: 4m + 80 = 5m + 40 ⇒ **m = 40**.
- Check: person 16, mother 40; after 8: 24 and 48 = half ✓. Answer: **40**.

**Worked example (NIMCET 2025 Q54):** Ten years ago Ram was twice Shyam's age. Ten years from now their ages will be in ratio 3 : 2. Find Ram's present age.

- Past: R − 10 = 2(S − 10) ⇒ R = 2S − 10.
- Future: (R + 10)/(S + 10) = 3/2 ⇒ 2R + 20 = 3S + 30.
- Substitute: 2(2S − 10) + 20 = 3S + 30 ⇒ 4S = 3S + 30 ⇒ S = 30, **R = 50**. Answer: **50**.

**Worked example (NIMCET 2026 Q87):** Five years ago A was three times as old as B. Now A is twice as old as B. Find A's current age.

- Now: A = 2B. Past: A − 5 = 3(B − 5) ⇒ 2B − 5 = 3B − 15 ⇒ B = 10 ⇒ **A = 20**. Answer: **20**.

Constant-difference view of the same item: now the difference is B (since A = 2B); five years ago it was 2(B − 5) (since A − 5 = 3(B − 5)). Equal differences: B = 2B − 10 ⇒ B = 10. One line, no substitution.

> **Trap:** "Twice as old" applies to the ages **at that time**, not to today's ages. Writing R = 2S for a ten-years-ago clue is the classic error — always shift both people by the same t first.

## 3. Product Conditions — the Quadratic Route

When the clue multiplies ages, expect a quadratic; factor it and reject the negative root.

**Worked example (NIMCET 2025 Q52):** Karan and Deepak: product of ages 240; twice Deepak's age is 4 years more than Karan's. How old was Deepak two years ago?

- K·D = 240 and 2D = K + 4 ⇒ K = 2D − 4.
- (2D − 4)·D = 240 ⇒ 2D² − 4D − 240 = 0 ⇒ D² − 2D − 120 = 0 ⇒ (D − 12)(D + 10) = 0 ⇒ **D = 12** (reject −10).
- Two years ago: 12 − 2 = **10 years**. Answer: **10**.

> **Trap:** The question asks the age **two years ago**, not the present age — and 12 is sitting right there in the options as bait. Underline the time frame of the final question before marking. (Factor-pair shortcut: 240 = 12 × 20, and 2×12 − 4 = 20 ✓ — scanning factor pairs of 240 near √240 ≈ 15.5 finds (12, 20) in seconds.)

## 4. The Time-Shift Classic — "I am as old as you were when…"

This sentence frightens everyone and is pure timeline bookkeeping. Parse: "I am as old as you were **when I was** [some past age]" — find how long ago that was, shift **both** people back, equate.

**Worked example (NIMCET 2023 Q64):** Rakesh says to Mahesh: "I am as old as you were when I was one-third as old as you are." Sum of ages 60. Find Mahesh's present age.

- Present: Rakesh R, Mahesh M. "When I was one-third as you are" ⇒ when Rakesh was **M/3**, i.e. **(R − M/3) years ago**.
- Mahesh's age then = M − (R − M/3) = 4M/3 − R.
- "I am as old as you were then": R = 4M/3 − R ⇒ 2R = 4M/3 ⇒ **R = 2M/3**.
- R + M = 60 ⇒ 2M/3 + M = 60 ⇒ 5M/3 = 60 ⇒ **M = 36**. Answer: **36**.

```mermaid
flowchart TD
  A["Now: Rakesh R, Mahesh M"] --> B["When Rakesh was M/3"]
  B --> C["That was R − M/3 years ago"]
  C --> D["Mahesh then: M − (R − M/3)"]
  D --> E["Set R = 4M/3 − R, so R = 2M/3"]
  E --> F["R + M = 60 gives M = 36"]
```

> **Remember:** The template for "I am as old as you were when I was half your age" style riddles: the age gap equals the smaller past age. Here R = 2M/3 means gap M/3 — exactly Rakesh's past age M/3. Sanity-check any answer against the constant difference.

## 5. Birth Years and Age Gaps

Gaps to a common reference (a parent) convert instantly into gaps between siblings — and **a smaller gap to the mother means an earlier birth**.

**Worked example (NIMCET 2024 Q66):** Arjun is 25 years younger than his mother. His brother, born in 1964, is 35 years younger than the mother. In which year was Arjun born?

- Mother − Arjun = 25; Mother − brother = 35 ⇒ Arjun − brother = 10 ⇒ **Arjun is 10 years OLDER** than his brother.
- Older = born earlier ⇒ 1964 − 10 = **1954**. Answer: **1954**.

(The digest's solution text says "younger" but its own arithmetic 1964 − 10 = 1954 is the *older* reading — the keyed year is right; the word is a slip. Anchor on the math: being only 25 below the mother while your brother is 35 below makes you the elder.)

> **Trick:** Draw the birth timeline, not the age numbers: mother at year Y − 35 has the brother… simpler: bigger age-gap to a parent ⇒ born later. Convert every "younger to" into a position on the birth line and the direction error disappears.

## 6. Exam-Marks Puzzles — Attempts, Penalties, Two Schemes

Setup: correct c, wrong w, unattempted u with c + w + u = total; each scoring scheme is one linear equation.

**Worked example (CUET 2025 Q11):** +4 per correct, −1 per wrong, all 60 attempted, score 130. How many wrong?

- w wrong ⇒ 60 − w correct: 4(60 − w) − w = 130 ⇒ 240 − 5w = 130 ⇒ **w = 22**. Answer: **22**.
- One-line shortcut: perfect score 240; each wrong answer costs 4 + 1 = 5 (lost gain + penalty); shortfall 110 ⇒ 110/5 = 22.

**Worked example (NIMCET 2026 Q56):** 160 questions; +1 correct. Scheme 1: −¼ wrong, −½ unattempted, score 79. Scheme 2: −½ wrong, −¼ unattempted, score 76. Find the number correct.

- c + w + u = 160; c − w/4 − u/2 = 79; c − w/2 − u/4 = 76.
- **Add the two score equations:** 2c − (3/4)(w + u) = 155. The symmetric penalties make w + u appear as a block.
- w + u = 160 − c ⇒ 2c − (3/4)(160 − c) = 155 ⇒ 2c − 120 + 0.75c = 155 ⇒ 2.75c = 275 ⇒ **c = 100**.
- (Back-substitution gives w = 36, u = 24, reproducing both scores — a 10-second verification.) Answer: **100**.

> **Trick:** Two schemes with swapped penalties? **Add the equations** — the swap makes the wrong+unattempted block symmetric, and the total constraint eliminates it in one step. Solving for w and u individually is wasted work when only c is asked.

## 7. Rows, APs and Counting Puzzles

NIMCET's "arithmetic puzzles" are often disguised progressions. Recognize the structure, write the sum formula, and use the **integer test**.

**Worked example (NIMCET 2023 Q61):** 36 vehicles in a row: after car 1 comes 1 scooter, after car 2 come 2 scooters, etc. How many scooters in the second half?

- Car k sits at position k + (1 + 2 + … + (k−1)) = **k(k+1)/2** ⇒ cars at 1, 3, 6, 10, 15, 21, 28, 36 (triangular numbers; 8 cars, 28 scooters).
- Second half = positions 19–36. Scooter runs there: 19–20 (2), 22–27 (6), 29–35 (7) ⇒ 2 + 6 + 7 = **15**. Answer: **15**.

**Worked example (NIMCET 2025 Q67):** 630 children in rows, each row 3 fewer than the row in front. Which number of rows is impossible: 6, 3, 4, 5?

- n rows starting at a: sum = n(2a − 3(n−1))/2 = 630 ⇒ **n(2a − 3(n−1)) = 1260**.
- n = 3: 2a = 426 ⇒ a = 213 ✓. n = 4: 2a = 324 ⇒ a = 162 ✓. n = 5: 2a = 264 ⇒ a = 132 ✓.
- n = 6: 2a − 15 = 210 ⇒ 2a = 225 ⇒ a = 112.5 — **not an integer** ⇒ 6 rows impossible. Answer: **6**.

**Worked example (NIMCET 2024 Q87–Q90) — the five-integer set:** A–E in ascending order with common difference 8; D greatest, A least; B > E but B < C; sum of all five equals E.

- Order: **A < E < B < C < D** ⇒ values a, a+8, a+16, a+24, a+32 with E = a + 8.
- Sum = 5a + 80 = a + 8 ⇒ 4a = −72 ⇒ **a = −18**. Values: A = −18, E = −10, B = −2, C = 6, D = 14.
- NIMCET 2024 Q87: A = **−18**. NIMCET 2024 Q88: A + B = −18 + (−2) = **−20**. NIMCET 2024 Q89: greatest D = **14**. NIMCET 2024 Q90: sum = **−10** (= E ✓). Four questions, one AP.

**Worked example (NIMCET 2023 Q81):** Akash ran 4 km less on Monday than Tuesday. Sanjay ran equal distances both days, and 5 km more on Tuesday than Akash's Monday. Difference in their two-day totals?

- Akash: a and a + 4 ⇒ total 2a + 4. Sanjay: a + 5 each day ⇒ total 2a + 10. Difference = **6 km** — the unknown a cancels; never solve for it. Answer: **6 km**.

**Worked example (NIMCET 2026 Q55):** Sachin's runs = Lara's balls + 10; Sachin's balls = Lara's runs − 5; total runs 105; Sachin faced 10 fewer balls than Lara. Sachin's runs?

- Let Lara face b balls ⇒ Sachin's runs = b + 10, Sachin's balls = b − 10, Lara's runs = (b − 10) + 5 = b − 5.
- Total: (b + 10) + (b − 5) = 105 ⇒ 2b = 100 ⇒ b = 50 ⇒ Sachin scored **60**. Answer: **60**.

> **Trick:** In "difference of totals" problems, keep the unknown symbolic — if the question asks for a difference, the variable almost always cancels. Choosing one anchor variable (Lara's balls, Akash's Monday) and expressing everything through it beats naming four variables.

## 8. Sets, Fractions and Number-Grid Odds and Ends

**Exactly-one enrollment (NIMCET 2023 Q67):** 100 students, each ≥1 of Maths/Economics/Sociology; counts 47, 47, 57; all three = 7. Exactly one?

- Sum of counts 151 = 100 + (exactly two) + 2×(all three) ⇒ exactly two = 151 − 100 − 14 = 37.
- Exactly one = 100 − 37 − 7 = **56**. Answer: **56**. (Formula: Σcounts = exactly-one + 2·exactly-two + 3·all-three, and total = one + two + three.)

**Absent fractions (CUET 2024 Q4):** 4/5 boys, 1/5 girls; 2/5 of boys and 1/4 of girls absent. Fraction present?

- Absent = (2/5)(4/5) + (1/4)(1/5) = 8/25 + 1/20 = 32/100 + 5/100 = 37/100 ⇒ present = **63/100**. Take the class as 100 students and everything is integer arithmetic.

**Counting towards each other (CUET 2024 Q3):** Amit counts down from 34 (34, 33, …); Punit counts up calling only evens from 2 (2, 4, …); same speed. Common number called simultaneously?

- k-th call: Amit says 35 − k, Punit says 2k. Equal ⇒ 35 − k = 2k ⇒ k = 35/3 — **not an integer** ⇒ they **never call the same number**. (They do *cross* between calls 11 and 12, but crossing isn't calling together.)

**Number grid (JMI 2023 Q92):** rows (72, 24, 6), (96, 16, 12), (108, ?, 18). Pattern: col2 × col3 = 2 × col1 (24×6 = 144 = 2×72 ✓; 16×12 = 192 = 2×96 ✓) ⇒ ? × 18 = 216 ⇒ **12**. Test the rule on **both** complete rows before trusting it.

```mermaid
flowchart TD
  A["Read puzzle"] --> B{"Clue type?"}
  B -->|"ratio at times"| C["Shift both ages, cross-multiply"]
  B -->|"product of ages"| D["Quadratic, reject negative root"]
  B -->|"marks and penalties"| E["c + w + u = total, add symmetric schemes"]
  B -->|"rows with fixed step"| F["AP sum, integer test on a"]
  B -->|"fractions of a class"| G["Assume 100 total"]
```

## Shortcut Tricks & Exam Hacks

1. **Present ages as variables; shift everyone by the same t.** One equation per time statement.
2. **Age difference is constant** — equate differences across times to skip substitution (NIMCET 2026 Q87 in one line).
3. **Ratio p : q ⇒ ages pk, qk**; difference (p − q)k is your bridge between two time points.
4. **Product clue ⇒ quadratic**; scan factor pairs near √product before expanding (240 → 12 × 20).
5. **"As old as you were when…"**: compute years-ago = R − (past age), shift both, equate. Gap = the smaller past age.
6. **Smaller gap to a parent = older sibling = earlier birth year.** Convert to a birth timeline.
7. **Marks puzzles:** shortfall method — (max score − actual)/(gain + penalty per wrong) = wrong count, when all attempted.
8. **Swapped penalty schemes: add the equations**; the w + u block plus the total constraint isolates c.
9. **Rows/APs:** sum = n(2a + (n−1)d)/2; "which n is impossible" ⇒ solve for a and demand a positive integer.
10. **Differences of totals:** keep the anchor variable symbolic — it cancels; don't solve for it.
11. **Fractions of a class:** assume 100 (or the LCM of denominators) and count people, not fractions.
12. **Simultaneous counting:** write the k-th call formula for each person; equality needs an **integer k**.
13. **Read the asked time frame twice:** "two years ago", "present", "ten years hence" — the options always include the present-age bait.
14. **Verify by back-substitution** into the original sentences — 10 seconds that catches every sign slip.

## FAQ — PYQ Patterns

### Q: Present age a fraction of mother's, half after 8 years — method?
Person 2m/5; 2m/5 + 8 = (m + 8)/2 ⇒ m = 40. NIMCET 2022.

### Q: Multiple of another's age in the past, ratio in the future?
R − 10 = 2(S − 10) and (R + 10)/(S + 10) = 3/2 ⇒ S = 30, R = 50. NIMCET 2025.

### Q: Three times five years ago, twice now?
A = 2B and A − 5 = 3(B − 5) ⇒ B = 10, A = 20; or equate constant differences B = 2(B − 5). NIMCET 2026.

### Q: Product of ages plus a linear relation?
K·D = 240, K = 2D − 4 ⇒ D² − 2D − 120 = 0 ⇒ D = 12; asked two years ago ⇒ 10. NIMCET 2025.

### Q: "I am as old as you were when I was one-third as you are"?
When Rakesh was M/3 (R − M/3 years ago), Mahesh was 4M/3 − R; equate to R ⇒ R = 2M/3; sum 60 ⇒ M = 36. NIMCET 2023.

### Q: Birth year from two gaps to the mother?
Arjun 25 below mother, brother 35 below ⇒ Arjun 10 years older than the brother born 1964 ⇒ 1954. NIMCET 2024.

### Q: +4/−1 marks, all attempted — wrong count?
Shortfall 240 − 130 = 110; each wrong costs 5 ⇒ 22 wrong. CUET 2025.

### Q: Two penalty schemes over 160 questions — find correct count?
Add the equations: 2c − ¾(w + u) = 155 with w + u = 160 − c ⇒ c = 100. NIMCET 2026.

### Q: Cars followed by growing scooter runs — count in the second half?
Cars at triangular positions 1, 3, 6, 10, 15, 21, 28, 36; scooters at 19–20, 22–27, 29–35 ⇒ 15. NIMCET 2023.

### Q: 630 children, rows shrinking by 3 — which row count is impossible?
n(2a − 3(n−1)) = 1260; n = 6 forces a = 112.5, non-integer ⇒ 6 impossible; 3, 4, 5 give 213, 162, 132. NIMCET 2025.

### Q: Five integers in AP with sum equal to one of them?
Order A E B C D, step 8: 5a + 80 = a + 8 ⇒ a = −18; answers −18, −20, 14, −10 across the four sub-questions. NIMCET 2024.

### Q: Two runners with relative distances — difference of totals?
Akash 2a + 4, Sanjay 2a + 10 ⇒ 6 km; the anchor cancels. NIMCET 2023.

### Q: Runs and balls cross-linked between two players?
One anchor (Lara's balls b): runs b + 10 and b − 5 sum to 105 ⇒ b = 50 ⇒ Sachin 60. NIMCET 2026.

### Q: Exactly-one from three-set enrollment counts?
Σcounts = one + 2·two + 3·three ⇒ two = 37, one = 100 − 37 − 7 = 56. NIMCET 2023.

### Q: Fraction of class present given group-wise absence?
Assume 100: absent 32 boys + 5 girls = 37 ⇒ present 63/100. CUET 2024.

### Q: Counting down vs counting up evens — do they ever coincide?
35 − k = 2k ⇒ k = 35/3, non-integer ⇒ never. CUET 2024.

### Q: Missing number in a three-column grid?
Find the row rule on both complete rows: col2 × col3 = 2 × col1 ⇒ ? = 216/18 = 12. JMI 2023.

## Quick Revision Sheet

- Present ages = variables; past − t, future + t for everyone equally.
- Age difference constant; ratios change, differences don't.
- Ratio p : q ⇒ pk, qk; cross-multiply time-shifted ratios.
- Product of ages ⇒ quadratic; reject negative roots; factor pairs near √product.
- "As old as you were when I was X": years-ago = R − X; shift both; equate.
- Smaller gap to parent ⇒ older ⇒ earlier birth year.
- All attempted: wrong = (max − score)/(gain + penalty).
- Swapped penalty schemes: add equations, use c + w + u = total.
- AP rows: S = n(2a + (n−1)d)/2; impossible n ⇔ non-integer or negative a.
- Triangular numbers 1, 3, 6, 10, 15, 21, 28, 36 locate the k-th car.
- Σ set-counts = exactly-one + 2·exactly-two + 3·all-three.
- Fractions of a class: assume 100 people.
- Simultaneous calls coincide only at integer k.
- Difference questions: the anchor variable cancels — don't solve for it.
- Always re-read the asked time frame; back-substitute to verify.