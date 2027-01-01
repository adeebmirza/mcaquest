Number-system quantitative aptitude is the arithmetic backbone of reasoning: divisibility, unit digits, remainders, LCM/HCF and digit algebra. The digest carries **5 NIMCET questions** (2022–2025, roughly one per year) — HCF-with-remainders, LCM meeting cycles, digit manipulation, concatenated-digit counting and two-digit algebra. Beyond these exact PYQs, the standard exam toolkit for this family (divisibility by 7/11/13 via the 1001 trick, unit-digit cyclicity, trailing zeros, remainder cycles) is fair game in all three papers and appears throughout coaching mocks, so this note covers both: every digest PYQ worked fully, plus the complete standard toolkit with practice examples (clearly not labeled as PYQs).

## 1. Divisibility Tests: The Full Table Plus the 1001 Trick

A divisibility test answers "is N divisible by d?" without dividing. Memorize the standard table:

| Divisor | Test | Example |
|---|---|---|
| 2 | last digit even | 3748 ✓ |
| 3 | digit sum divisible by 3 | 5271: 5+2+7+1 = 15 ✓ |
| 4 | last two digits divisible by 4 | 7316: 16 ✓ |
| 5 | last digit 0 or 5 | 4935 ✓ |
| 6 | passes both 2 and 3 | 5274 ✓ |
| 8 | last three digits divisible by 8 | 7120: 120 ✓ |
| 9 | digit sum divisible by 9 | 8262: 18 ✓ |
| 11 | alternating digit sum divisible by 11 | 52745: 5−2+7−4+5 = 11 ✓ |
| 25 | last two digits 00/25/50/75 | 4975 ✓ |

**The 1001 trick for 7, 11 and 13.** Since **1001 = 7 × 11 × 13**, and 1000 ≡ −1 (mod 1001), splitting a number into **3-digit groups from the right** and taking the **alternating sum** preserves divisibility by each of 7, 11 and 13.

**Worked example:** is 52745 divisible by 7? by 11? by 13?
Groups from the right: 745 | 52. Alternating sum: 745 − 52 = **693**.
- 693 = 7 × 99 → divisible by **7** ✓ (indeed 52745 = 7 × 7535)
- 693 = 11 × 63 → divisible by **11** ✓
- 693 ÷ 13 = 53.3… → **not** divisible by 13.

**Bigger example:** 123456789 → groups 789, 456, 123 → 789 − 456 + 123 = 456. Since 456 is divisible by none of 7, 11, 13, neither is 123456789.

Why it works: N = a + 1000b + 1000²c ≡ a − b + c (mod 1001), because 1000 ≡ −1. Any divisor of 1001 inherits the same rule.

```mermaid
flowchart TD
  A["Is N divisible by d?"] --> B{"d = 2, 5, 4, 8, 25?"}
  B -->|yes| C["Check last 1-3 digits"]
  B -->|no| D{"d = 3 or 9?"}
  D -->|yes| E["Digit sum test"]
  D -->|no| F{"d = 7, 11, 13?"}
  F -->|yes| G["3-digit groups from right,<br/>alternating sum, test that"]
  F -->|no| H{"composite d?"}
  H -->|yes| I["Split into coprime factors,<br/>test each (6 = 2 x 3)"]
```

> **Trick:** For 11 you can use either the alternating *digit* sum or the 1001 group method — whichever is shorter. For composite divisors, split into **coprime** factors: 6 = 2×3 ✓, but 12 = 4×3 (not 6×2, which share a factor).

## 2. Unit-Digit Cyclicity: Powers Without Computing

The unit digit of aⁿ depends only on the unit digit of a, and it **cycles**. Cycles of length 4: **2 → 2, 4, 8, 6**; **3 → 3, 9, 7, 1**; **7 → 7, 9, 3, 1**; **8 → 8, 4, 2, 6**. Length 2: **4 → 4, 6**; **9 → 9, 1**. Fixed: **0, 1, 5, 6** always end in themselves.

**Method:** divide the exponent by 4; remainder r ∈ {1, 2, 3} picks the r-th entry of the cycle; **remainder 0 picks the 4th (last) entry**, not the first.

**Worked examples (standard practice, not PYQs):**
- Unit digit of 7¹⁰⁵: 105 ÷ 4 leaves 1 → 1st entry of (7, 9, 3, 1) → **7**.
- Unit digit of 2³⁴⁵: 345 ÷ 4 leaves 1 → **2**.
- Unit digit of 3⁶⁴: 64 ÷ 4 leaves 0 → last entry → **1**.
- Unit digit of 7⁹⁵ × 2⁴³: 95 mod 4 = 3 → 3; 43 mod 4 = 3 → 8; 3 × 8 = 24 → **4**.
- Unit digit of 4⁵⁷: odd exponent → **4** (cycle 4, 6); 9⁵⁸: even exponent → **1**.

> **Trap:** Exponent divisible by 4 → use the **4th** cycle entry (2⁴ = 16 ends in 6, not 2). This single off-by-one causes most unit-digit errors.

> **Remember:** For products/sums, reduce each factor to its unit digit first, then multiply/add and take the unit digit again — unit digits are closed under × and +.

## 3. Remainders and Remainder Cyclicity

Powers modulo a small number cycle just like unit digits (unit digits are the case mod 10). Find the cycle, reduce the exponent modulo the cycle length.

**Worked example:** remainder of 7¹⁰⁰ ÷ 5.
7 ≡ 2 (mod 5). Powers of 2 mod 5: 2, 4, 3, 1, then repeat — cycle length 4. 100 ÷ 4 leaves 0 → 4th entry → remainder **1**.

**Worked example:** remainder of 2⁵¹ ÷ 7.
Powers of 2 mod 7: 2, 4, 1 — cycle length **3**. 51 ÷ 3 leaves 0 → remainder **1**.

**Useful algebra:** remainder of a product = product of remainders (reduce again if ≥ divisor). E.g. (37 × 43) mod 6: 37 ≡ 1, 43 ≡ 1 → remainder 1. Negative remainders are legal tools: 15 ≡ −1 (mod 16), so 15ⁿ mod 16 is −1 (i.e., 15) for odd n and 1 for even n — instant.

> **Trick:** Hunt for a power that gives remainder 1 or −1 ("±1 anchor"). If aᵏ ≡ −1 (mod m), then a²ᵏ ≡ 1, and any exponent reduces modulo 2k with a sign flip for odd multiples of k.

## 4. HCF and LCM: Methods, the Product Rule, and Word Problems

**HCF (gcd):** largest number dividing all given numbers — take the **lowest** power of each common prime. **LCM:** smallest common multiple — take the **highest** power of every prime present. For two numbers only:

**LCM(a, b) × HCF(a, b) = a × b.**

**Practice example:** LCM = 480, HCF = 16, one number 96 → other = 480 × 16 ÷ 96 = **80**. (Check: HCF(96, 80) = 16 ✓, LCM = 480 ✓.) This identity fails for three numbers — never extend it.

**Pattern A — meeting/cycle problems (NIMCET 2024 Q63):** Ramu visits Delhi every 15 days, Samu every 20; they met 5 days ago. When next?
They coincide every **LCM(15, 20) = 60** days. Last meeting 5 days ago → next in 60 − 5 = **55** days from today. The trap answer is 60 (forgetting the "5 days back") — read the reference day carefully.

**Pattern B — greatest divisor leaving given remainders (NIMCET 2022 Q89):** greatest number dividing 1657 and 2037 leaving remainders 6 and 5.
If d divides 1657 leaving 6, then d divides 1657 − 6 = 1651 exactly; likewise 2037 − 5 = 2032. So d = **HCF(1651, 2032)**. Factor: 1651 = 13 × 127, 2032 = 16 × 127 → HCF = **127**.

Related standard forms (practice, not PYQs):
- Greatest number dividing a, b, c leaving the **same** remainder → HCF(b − a, c − b) (differences kill the unknown remainder).
- Least number leaving remainders r₁, r₂ with divisors d₁, d₂ where d₁ − r₁ = d₂ − r₂ = k → LCM(d₁, d₂) − k.
- Bells ringing together / traffic lights syncing → LCM; largest equal tile/group size → HCF.

```mermaid
flowchart TD
  A["Word problem"] --> B{"Smallest time/number<br/>when events coincide?"}
  B -->|yes| C["LCM of the cycles"]
  B -->|no| D{"Greatest divisor /<br/>largest equal size?"}
  D -->|yes| E{"Remainders given?"}
  E -->|yes| F["Subtract remainders,<br/>then HCF"]
  E -->|"same remainder"| G["HCF of differences"]
  E -->|no| H["Plain HCF"]
  C --> I["Adjust for 'days ago'<br/>or offset in the question"]
```

> **Trap:** LCM×HCF = product holds **only for two numbers**. For three numbers use prime factorization directly. And in remainder problems, always subtract the remainder from the *corresponding* dividend before taking HCF.

## 5. Trailing Zeros in Factorials

A trailing zero needs a factor 10 = 2 × 5. In n!, twos are abundant, so **count the fives**:

**Zeros in n! = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ⌊n/625⌋ + …**

Each term counts multiples of 5, then the *extra* five inside multiples of 25, then 125, etc.

**Worked examples (standard practice):**
- 100!: ⌊100/5⌋ + ⌊100/25⌋ = 20 + 4 = **24** zeros.
- 1000!: 200 + 40 + 8 + 1 = **249** zeros.
- 25!: 5 + 1 = **6** (the 25 contributes two fives — that's why the second term exists).

> **Remember:** Keep dividing by 5 and summing the quotients until the quotient is 0: 1000 → 200 → 40 → 8 → 1 → 0; sum 249. For products like 1×2×…×n this is the whole method; for other products, count 2s and 5s and take the minimum.

## 6. Digit Algebra: Two-Digit Numbers and Digit Operations

**Two-digit template:** number = 10a + b (a = tens, b = units). Reversal = 10b + a. Two facts worth memorizing: **sum with reversal = 11(a + b)**; **difference with reversal = 9(a − b)**. So adding a reversal always gives a multiple of 11, and the gap between a number and its reversal is always a multiple of 9.

**Example (NIMCET 2025 Q68):** two-digit number, digit product 12; adding 36 interchanges the digits.
10a + b + 36 = 10b + a → 9(b − a) = 36 → b − a = 4. Factor pairs of 12: (2, 6) gap 4 ✓, (3, 4) gap 1 ✗. So a = 2, b = 6 → **26**. Check: 2 × 6 = 12 ✓, 26 + 36 = 62 ✓. (Options shortcut: only 26 has digit product 12 among 26, 38, 25, 24 — one check settles it.)

**Digit-operation chains (NIMCET 2023 Q90):** subtract 3 from the middle digit, then reverse each number; arrange descending; find the last digit of the middle number.

| Original | Middle − 3 | Reversed |
|---|---|---|
| 589 | 559 | 955 |
| 362 | 332 | 233 |
| 554 | 524 | 425 |
| 371 | 341 | 143 |
| 442 | 412 | 214 |

Descending: 955, 425, **233**, 214, 143 → middle number 233 → last digit **3**. These are pure bookkeeping questions — tabulate every step; never do two operations in your head at once.

> **Trick:** In digit-algebra MCQs, test the options first: "product of digits = 12" eliminates 38 (24), 25 (10), 24 (8) immediately, leaving 26. Algebra is the backup, not the opener.

## 7. Digit Counting in Concatenated Sequences

The sequence 12345678910111213… concatenates all positive integers. To find the digit at position P, peel off blocks:

- 1–9: 9 numbers × 1 digit = **9 digits** (positions 1–9)
- 10–99: 90 × 2 = **180 digits** (positions 10–189)
- 100–999: 900 × 3 = **2700 digits** (positions 190–2889)
- 1000–9999: 9000 × 4 = 36000 digits.

**Example (NIMCET 2025 Q63):** which option is closest to the 2028th digit?
2028 − 189 = 1839 digits into the 3-digit block. 1839 = 3 × 613 exactly → the digit is the **last digit of the 613th three-digit number** = 100 + 612 = **712** → digit **2**. Options are 4, 1, 7, 9; closest to 2 is **1**.

> **Trap:** When the remainder is 0, you land on the **last digit of that number** (here 712's "2"), not the first digit of the next. When remainder is 1 or 2, you're on the 1st/2nd digit of the *next* number. Also read the question stem — it asked "closest among options", not the digit itself.

**General recipe:** position P → subtract 9, then 180, then 2700… until P falls inside a block; divide by the block's digit-length; quotient q and remainder r → the digit sits in number (block start + q), at digit r (r = 0 → last digit of the previous number).

## Shortcut Tricks & Exam Hacks

1. **1001 = 7 × 11 × 13** — 3-digit groups from the right, alternating sum, then test 7/11/13 on the small result.
2. **11 quick test:** alternating digit sum (± from the right); 3/9: digit sums; 4/8/25: last 2/3/2 digits.
3. **Composite divisibility: coprime factors only** (12 → 4 and 3, never 6 and 2).
4. **Unit-digit cycles:** 2/3/7/8 length 4; 4/9 length 2; 0/1/5/6 fixed. Exponent mod 4 = 0 → 4th entry.
5. **Unit digit of a product:** reduce factors to unit digits, multiply, reduce again.
6. **Remainder cycles:** compute a, a², a³… mod m until 1 or −1 appears; reduce the exponent mod cycle length. Use negative remainders (15 ≡ −1 mod 16).
7. **LCM × HCF = product — two numbers only.** Other number = LCM×HCF ÷ known number.
8. **Coinciding events → LCM; greatest common divisor/size → HCF;** remainders given → subtract them first; same remainder → HCF of differences.
9. **"Met k days ago" → next meeting = LCM − k.** Read the reference day twice.
10. **Trailing zeros: divide by 5 repeatedly, sum quotients** (100! → 24, 1000! → 249).
11. **Two-digit numbers: 10a + b;** number + reversal = 11(a+b); number − reversal = 9(a−b). Adding 36 to swap digits → digit gap 4.
12. **Digit-position blocks: 9 / 180 / 2700 / 36000.** Remainder 0 → last digit of that number.
13. **Options-first for digit constraints:** digit-product/sum conditions usually kill 3 options instantly.

## FAQ — PYQ Patterns

### Q: Greatest number dividing two numbers leaving different remainders?
Subtract each remainder from its dividend, then HCF: HCF(1657−6, 2037−5) = HCF(1651, 2032) = HCF(13×127, 16×127) = 127 (NIMCET 2022 Q89). For the same-remainder variant, take HCF of the differences instead.

### Q: Two people visit every 15 and 20 days and met 5 days ago — next meeting?
LCM(15, 20) = 60 days is the meeting cycle; 60 − 5 = 55 days from today (NIMCET 2024 Q63). The trap is answering 60 by ignoring "5 days back".

### Q: Subtract 3 from the middle digit, reverse, sort — find a digit of the middle number?
Tabulate: 589→955, 362→233, 554→425, 371→143, 442→214; descending 955, 425, 233, 214, 143; middle 233 ends in 3 (NIMCET 2023 Q90). One operation per column, no mental shortcuts.

### Q: Two-digit number whose digit product is 12 and adding 36 swaps the digits?
9(b−a) = 36 → digit gap 4; product 12 → digits 2, 6 → 26 (NIMCET 2025 Q68). Faster: only option 26 has digit product 12.

### Q: What is the 2028th digit of 123456789101112…?
Blocks: 9 + 180 = 189 digits through 99; 2028 − 189 = 1839 = 3×613 → last digit of the 613th 3-digit number 712 → 2; the closest option is 1 (NIMCET 2025 Q63). Remainder 0 means last digit of that number.

### Q: How do I test divisibility by 7 or 13 without dividing? (standard toolkit)
1001 trick: 3-digit groups from the right, alternating sum; 52745 → 745 − 52 = 693 = 7×99 = 11×63, so divisible by 7 and 11 but not 13.

### Q: Unit digit of a huge power like 7¹⁰⁵? (standard toolkit)
Cycle (7, 9, 3, 1), length 4; 105 mod 4 = 1 → 7. Exponent divisible by 4 → 4th entry (3⁶⁴ ends in 1).

### Q: Remainder of 7¹⁰⁰ ÷ 5 or 2⁵¹ ÷ 7? (standard toolkit)
Reduce the base, find the power cycle: 2ⁿ mod 5 cycles 2, 4, 3, 1 (length 4) → 7¹⁰⁰ ≡ 1; 2ⁿ mod 7 cycles 2, 4, 1 (length 3) → 2⁵¹ ≡ 1.

### Q: How many trailing zeros in 100! or 1000!? (standard toolkit)
⌊n/5⌋ + ⌊n/25⌋ + …: 100! → 20 + 4 = 24; 1000! → 200 + 40 + 8 + 1 = 249.

### Q: LCM and HCF of two numbers are 480 and 16; one number is 96 — the other? (standard toolkit)
LCM×HCF = product → 480×16/96 = 80. Identity valid for exactly two numbers.

## Quick Revision Sheet

- 1001 = 7×11×13 → 3-digit alternating groups test all three.
- 3/9: digit sum; 11: alternating digit sum; 4/8: last 2/3 digits; composite → coprime factors.
- Unit cycles: 2:(2,4,8,6) 3:(3,9,7,1) 7:(7,9,3,1) 8:(8,4,2,6); 4:(4,6) 9:(9,1); 0,1,5,6 fixed.
- Exponent mod 4 = 0 → last cycle entry; products: reduce unit digits first.
- Remainders cycle too; hunt for ≡ 1 or ≡ −1 anchors; negative remainders allowed.
- LCM×HCF = a×b (two numbers only); HCF = lowest prime powers, LCM = highest.
- Meetings/bells → LCM (adjust for "k days ago": LCM − k); greatest divisor → HCF; subtract given remainders first; same remainder → HCF of differences.
- Trailing zeros of n! = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + … (100! → 24, 1000! → 249).
- Two-digit: 10a+b; +reversal = 11(a+b); −reversal = 9(a−b); +36 swap → gap 4.
- Concatenated digits: blocks 9, 180, 2700, 36000; remainder 0 → last digit of that number.
- Digit-operation questions: one table, one operation per column.