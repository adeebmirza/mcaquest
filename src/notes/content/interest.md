Simple and compound interest is a steady NIMCET reasoning scorer — 3 PYQs in 2023, 2025 and 2026 — and its formulas double as tools for percentage and ratio questions. The exam never asks for brutal computation; it asks whether you understand that **SI pays interest on the original principal every year, while CI pays interest on interest**. That one sentence generates every shortcut here: the CI−SI difference formulas, doubling times, the rule of 72, and the equal-interest ratio splits NIMCET actually tested. This note derives each formula (so you can rebuild it under pressure), works all three PYQs, and drills the standard patterns.

## 1. Simple Interest: Flat Growth on the Principal

**SI = P × R × T / 100**, where P = principal, R = rate % per annum, T = time in years. **Amount A = P + SI = P(1 + RT/100).** Interest is the SAME every year: P·R/100.

Two immediate consequences:

- Total interest percent over T years = **R × T**. "Amount grew 60% in 8 years" → RT = 60.
- SI problems are linear: double the time → double the interest.

**Example 1 (NIMCET 2023 Q65) — an SI investment returns 60% more after 8 years. At that rate, what interest does ₹9600 earn in 4 years?**

- 60% growth in 8 years → R = 60/8 = **7.5% per annum**.
- SI = 9600 × 7.5 × 4/100 = 9600 × 0.3 = **₹2880**.

Fraction speed: 7.5 × 4 = 30% of 9600; 30% = 3/10 → 2880. The first sentence exists only to hand you the rate.

**Example 2 — ₹5000 at 6% SI for 3 years.** SI = 5000 × 18/100 = ₹900; amount ₹5900.

> **Trick:** Read "x% more amount" as TOTAL interest percent = x, so R = x/T instantly. NIMCET loves hiding the rate inside a growth statement instead of giving it directly.

## 2. SI Patterns: Multiples, Splits, and Equal Interest

**(a) Sum becomes n times in T years (SI):** interest = (n−1)P → **R = 100(n−1)/T**. Doubles in 8 years → R = 12.5%. Triples in 20 years → R = 10%. And at a given R, time to become n times = 100(n−1)/R.

**(b) Equal interest from different parts:** SI = P·R·T/100; if R and interest are equal, **P × T is equal**, so principals are in the INVERSE ratio of times.

**Example 3 (NIMCET 2026 Q83) — ₹15,860 split among three sons so each earns the same SI at 5% after 2, 3 and 4 years. Ratio of investments?** Equal interest ⇒ P₁ × 2 = P₂ × 3 = P₃ × 4 ⇒ P₁ : P₂ : P₃ = 1/2 : 1/3 : 1/4 = **6 : 4 : 3** (multiply by LCM 12). The ₹15,860 and the 5% are decoys — the ratio needs neither. (If actual shares were asked: 15860/13 = 1220 → ₹7320, ₹4880, ₹3660.)

```mermaid
flowchart LR
  A["Equal SI, equal rate"] --> B["P1 × T1 = P2 × T2 = P3 × T3"]
  B --> C["P ratio = 1/T1 : 1/T2 : 1/T3"]
  C --> D["1/2 : 1/3 : 1/4"]
  D --> E["× LCM 12 → 6 : 4 : 3"]
```

**(c) Sum divided at different rates:** total interest = Σ Pᵢ·Rᵢ·T/100 — one linear equation in the split. E.g. ₹10,000 split at 5% and 8%, total SI ₹680 in 1 year: 0.05x + 0.08(10000 − x) = 680 → x = ₹4000 at 5%. (Alligation also solves this: mean rate 6.8% → parts (8−6.8) : (6.8−5) = 1.2 : 1.8 = 2 : 3.)

> **Remember:** Inverse-ratio logic ("equal product ⇒ inverse proportion") is the same skeleton as the ratio–proportion note. Equal interest → P ∝ 1/T at fixed rate.

## 3. Compound Interest: Interest on Interest

**A = P(1 + R/100)ᵀ**, CI = A − P. Each year's interest is computed on the running amount, so yearly interests form a **GP with ratio (1 + R/100)**.

**Example 4 — ₹10,000 at 10% CI for 3 years, year by year:**

| Year | Opening | Interest (10%) | Closing |
|---|---|---|---|
| 1 | 10000 | 1000 | 11000 |
| 2 | 11000 | 1100 | 12100 |
| 3 | 12100 | 1210 | 13310 |

CI = 3310 (vs SI 3000). Formula check: 10000 × 1.1³ = 10000 × 1.331 = 13310 ✓. Notice the interests 1000, 1100, 1210 grow by 10% each year — that GP structure is itself a question pattern ("CI in the 2nd year is ₹1100, find the rate/principal").

**Compounding more often than annually:** divide the rate, multiply the periods.

- Half-yearly: A = P(1 + R/200)²ᵀ.
- Quarterly: A = P(1 + R/400)⁴ᵀ.

**Example 5 — ₹8000 at 10% compounded half-yearly for 1 year.** A = 8000 × 1.05² = 8000 × 1.1025 = ₹8820 → CI ₹820 (annual compounding would give ₹800). More compounding periods = more interest, always.

**Example 6 — amounts ₹8000 after 3 years and ₹8400 after 4 years (CI); find R.** Consecutive CI amounts are a GP: R = 400/8000 × 100 = **5%**. No principal needed.

> **Trap:** For half-yearly compounding, T = 1 year means **2 periods at R/2**, not 1 period at R. The effective annual rate is (1 + R/200)² − 1 — at 10% that's 10.25%, exactly the successive-change formula a + b + ab/100 with a = b = 5.

## 4. CI − SI Difference: The Most Tested Formula Pair

For the SAME P, R, T:

- **2 years: CI − SI = P(R/100)².**
- **3 years: CI − SI = P(R/100)² × (3 + R/100).**

**Why (2 years):** SI pays p = PR/100 each year. CI pays p in year 1, and p + interest-on-p in year 2. The entire excess is the interest earned on the first year's interest: p × R/100 = P(R/100)². That's it — the difference IS "interest on interest".

**Why (3 years):** excess = interest on the accumulated interests. Year 2 adds p·r (writing r = R/100); year 3 adds interest on (2p + pr) = 2pr + pr². Total = 3pr + pr² = P r²(3 + r).

**Example 7 — P = ₹10,000, R = 10%, 2 years.** Difference = 10000 × 0.01 = **₹100** (SI 2000, CI 2100 ✓).

**Example 8 — same P, R, 3 years.** Difference = 100 × (3 + 0.1) = **₹310** (SI 3000, CI 3310 ✓).

**Example 9 (reverse pattern) — CI − SI for 2 years is ₹25 at 5%; find P.** P = 25/(0.05)² = 25/0.0025 = **₹10,000**. Reverse questions are the most common form of this pattern: difference and rate given, principal asked.

```mermaid
flowchart TD
  A["Same P, R, T — find CI − SI"] --> B{Time?}
  B -->|2 years| C["D = P(R/100)²"]
  B -->|3 years| D["D = P(R/100)²(3 + R/100)"]
  C --> E["D = interest on first year's interest"]
  D --> F["D = interest on accumulated interests"]
```

> **Trick:** Ratio of the 3-year to 2-year difference = (3 + r) : 1 ≈ 3 : 1 for small rates. If a question gives both differences, divide them: D₃/D₂ = 3 + R/100 hands you the rate immediately (e.g. D₂ = 100, D₃ = 310 → R = 10%).

## 5. Equating CI and SI Across Two Investments

The 2025 pattern: split a sum, one part on CI, the other on SI, demand equal interest. Set up both interests in terms of the ratio unit k — **k always cancels**, so the answer is determinable even though no rupee amount is given.

**Example 10 (NIMCET 2025 Q57) — a sum is split 2 : 5; the first part earns 20% CI (annual) for 2 years; at what SI rate must the second part be invested for 2 years to earn equal interest?**

- Parts: 2k and 5k.
- CI on 2k: 2k(1.2² − 1) = 2k × 0.44 = **0.88k**.
- SI on 5k for 2 years at r%: 5k × 2r/100 = **0.1kr**.
- Equate: 0.1kr = 0.88k → r = **8.8% per annum**.

> **Trap:** The option "Cannot be determined" baits students who think the missing total blocks the answer. In ANY equal-interest / equal-amount ratio question the scale cancels — if the ratio and rates are given, the unknown rate is always findable. Also compute 1.2² = 1.44 carefully; using 44% of the WHOLE sum instead of the 2-part gives the decoy answers.

**Same machinery, other variants:** "equal AMOUNTS after different times" (equate P(1+r)ᵗ expressions), or "CI for 2 years equals SI for 3 years at the same rate" → (1+r)² − 1 = 3r → r² = r → r = 100% (a cute one-liner: r² + 2r = 3r ⇒ r = 1 in fraction form).

## 6. Doubling Time and the Rule of 72

**SI doubling:** interest must equal P → RT = 100 → **T = 100/R** exactly. At 8%: 12.5 years. And a sum that doubles in T years (SI) becomes n times in (n−1)T years — linear growth, no compounding magic.

**CI doubling:** (1 + R/100)ᵀ = 2. Exact answers need logs, so exams use the approximation:

**Rule of 72: doubling time ≈ 72/R years.** At 8% → 9 years (exact: 1.08⁹ = 1.999 ✓ — remarkably tight). At 12% → 6 years (exact 6.12). At 6% → 12 years. The rule works best for R between 6% and 12%; some texts use 70 or 69 for continuous compounding — for exam MCQs, 72 is the standard.

**CI powers pattern (exact, no approximation):** if a sum doubles in t years under CI, it becomes **2ᵏ times in kt years** — 4× in 2t, 8× in 3t, 16× in 4t. This is exact because amounts form a GP.

**Example 11 — a CI sum doubles in 5 years; when is it 8 times?** 8 = 2³ → 3 × 5 = **15 years**. (Under SI the same question would need interest 7P → 7 × 5 = 35 years — read SI vs CI carefully!)

```mermaid
flowchart LR
  A["P at year 0"] -->|5 yr| B["2P"]
  B -->|5 yr| C["4P"]
  C -->|5 yr| D["8P at year 15"]
```

**Example 12 — money doubles in 10 years under SI; time to triple?** Interest 2P needed → 2 × 10 = **20 years**. Under CI, tripling needs 10 × (log 3)/(log 1.5) ≈ 17.1 years — never asked numerically; CI multiple questions instead stick to powers of 2.

> **Remember:** SI multiples are LINEAR (n times needs (n−1) × doubling time); CI multiples are EXPONENTIAL (2ᵏ times needs k × doubling time). Mixing these up is the classic trap — the words "simple" or "compound" change the answer completely.

## 7. Depreciation and Growth: CI in Disguise

The compound formula covers any constant-percent-per-year process:

- **Population/appreciation:** P(1 + R/100)ᵀ.
- **Depreciation:** P(1 − R/100)ᵀ.

**Example 13 — a machine worth ₹1,00,000 depreciates 10% yearly; value after 3 years?** 100000 × 0.9³ = 100000 × 0.729 = **₹72,900**.

**Example 14 — a town's population grows 10% then falls 10% over two years; net change?** 1.1 × 0.9 = 0.99 → **1% decrease** — the successive-change x²/100 rule from the percentages note applies verbatim.

## Shortcut Tricks & Exam Hacks

1. **"x% more in T years" (SI) → R = x/T.** Then SI on any principal is one multiplication.
2. **SI:** n times in T years → R = 100(n−1)/T; doubling time = 100/R exactly.
3. **Equal SI at equal rate → P ∝ 1/T.** Inverse ratio of times, cleared by LCM (2,3,4 → 6:4:3).
4. **CI yearly interests form a GP** with ratio (1 + R/100); consecutive amounts too — rate = (later − earlier)/earlier.
5. **CI − SI:** 2 yr = P(R/100)²; 3 yr = P(R/100)²(3 + R/100). Reverse-solve for P when the difference is given.
6. **D₃/D₂ = 3 + R/100** — two differences hand you the rate.
7. **Half-yearly:** rate/2, periods ×2; effective annual = a + b + ab/100 with a = b = R/2.
8. **Equal-interest split questions:** the total cancels — "cannot be determined" is a decoy whenever ratios and rates are given.
9. **Rule of 72:** CI doubling ≈ 72/R years (best for 6–12%).
10. **CI: doubles in t → 2ᵏ× in kt (exact). SI: doubles in t → n× in (n−1)t.**
11. **Depreciation = CI with negative rate:** P(1 − R/100)ᵀ.
12. **Fraction table helps:** 7.5% = 3/40, 12.5% = 1/8, 20% = 1/5 — SI = P × R × T/100 becomes pure fraction arithmetic.

## FAQ — PYQ Patterns

### Q: An SI investment grows 60% in 8 years — find interest on another principal for another time?
R = 60/8 = 7.5%; SI = 9600 × 7.5 × 4/100 = ₹2880. Growth percent ÷ years gives the rate. Asked in NIMCET 2023 Q65.

### Q: A sum split 2 : 5 — first part on CI, second on SI, equal interest; find the SI rate?
CI on 2k at 20% for 2 yr = 0.88k; SI on 5k = 0.1kr; equate → r = 8.8%. The unknown total cancels — it IS determinable. Asked in NIMCET 2025 Q57.

### Q: A sum split among three people at one SI rate so each earns equal interest after 2, 3, 4 years — ratio of shares?
Equal P×T → P ∝ 1/T → 1/2 : 1/3 : 1/4 = 6 : 4 : 3. The total amount and rate are decoys. Asked in NIMCET 2026 Q83.

### Q: Difference between CI and SI for 2 (or 3) years — formula and reverse use?
2 yr: P(R/100)²; 3 yr: P(R/100)²(3 + R/100). Given difference 25 at 5% for 2 yr → P = 25/0.0025 = ₹10,000. Standard NIMCET-style pattern built on the same interest-on-interest idea as the 2025 PYQ.

### Q: A sum doubles under CI in t years — when does it become 8 times?
Powers of 2: 8 = 2³ → 3t years (exact, GP structure). Under SI it would be 7t. Distinguish the two regimes before answering.

### Q: How fast does money double at R% compound interest?
Rule of 72: ≈ 72/R years (8% → 9 years). SI doubling is exactly 100/R. Use the rule to eliminate options instantly.

## Quick Revision Sheet

- SI = PRT/100; A = P(1 + RT/100); interest constant each year; total interest % = RT.
- "Grows x% in T years" (SI) → R = x/T.
- SI: n times in T → R = 100(n−1)/T; doubles in 100/R years; n× in (n−1) × doubling time.
- Equal SI, equal rate → principals inversely as times (LCM clears fractions).
- CI: A = P(1 + R/100)ᵀ; yearly interests and amounts form a GP of ratio (1 + R/100).
- Half-yearly: (1 + R/200)²ᵀ; quarterly: (1 + R/400)⁴ᵀ; more periods → more interest.
- CI − SI: 2 yr = P(R/100)²; 3 yr = P(R/100)²(3 + R/100); D₃/D₂ = 3 + R/100.
- Equal-interest ratio questions: scale cancels — always determinable.
- CI doubling ≈ 72/R (rule of 72); doubles in t → 2ᵏ times in kt (exact).
- Consecutive CI amounts: R = (A₂ − A₁)/A₁ × 100.
- Depreciation: P(1 − R/100)ᵀ; +x% then −x% → net −x²/100 %.