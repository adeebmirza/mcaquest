Time & work is a guaranteed scorer in NIMCET's reasoning section — it has appeared every year from 2022 to 2025 (4 PYQs in the digest), and the same toolkit answers CUET PG and JMI J-CAT quantitative questions. Every question is built on one idea: **work done = rate × time**. Once you convert "days" into a concrete number of work-units using the LCM method, most problems become single-line arithmetic. This note covers the unitary and LCM methods, efficiency ratios, workers joining and leaving mid-job, the chain rule M₁D₁H₁/W₁ = M₂D₂H₂/W₂, men–women equivalence, pipes & cisterns, and the climb-and-slip trap that NIMCET loves.

## 1. The One Idea: Work = Rate × Time

If A finishes a job in n days, A's **rate** (one day's work) is **1/n of the job per day**. Rates of people working together **add** — this is the entire subject.

**Example 1 — basics:** A does a job in 10 days, B in 15 days. Together?
- A's rate = 1/10 per day, B's rate = 1/15 per day.
- Combined rate = 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 per day.
- Time = 1 ÷ (1/6) = **6 days**.

Why do rates add? In one day A completes 1/10 of the job and B completes 1/15 of the job; since they work on the same job simultaneously, the fractions completed simply sum. Time is then the reciprocal of the combined fraction.

> **Remember:** Time and rate are reciprocals. "A takes 10 days" and "A does 1/10 per day" are the same sentence. Always translate days → rate before combining anything. Never average the days: (10 + 15)/2 = 12.5 is meaningless here.

**Two useful standard results** (derive them once, then reuse):
- A in a days, B in b days → together **ab/(a+b)** days. Check: 10×15/25 = 6. ✓
- Together in t days, A alone in a days → B alone **at/(a−t)** days.

```mermaid
flowchart TD
  A[Read the problem] --> B{What varies?}
  B -->|Individual times given| C["LCM total-work method"]
  B -->|Men, days, hours, work| D["Chain rule M1D1H1/W1"]
  B -->|Pipes filling or leaking| E["Signed rates: fill +, leak -"]
  B -->|Climbs then slips| F["Final-burst check, not total/net"]
  B -->|Men equivalent to women| G["Convert all to one worker type"]
```

## 2. The LCM Total-Work Method

Fractions are slow and error-prone under exam pressure. Instead, **assume the total work equals the LCM of all the given times**. Then every rate becomes a whole number of units per day.

**The recipe:**
1. Total work W = LCM of the given completion times.
2. Each worker's efficiency = W ÷ (their time) units/day.
3. Add or subtract efficiencies as the story demands.
4. Time = (work remaining) ÷ (combined efficiency).

**Example 2 — Example 1 redone:** Times 10 and 15 → W = LCM(10, 15) = 30 units. A does 3 units/day, B does 2 units/day → together 5 units/day → 30/5 = **6 days**. No fractions anywhere.

**Example 3 — exam-level pair sums:** A+B finish in 12 days, B+C in 15 days, A+C in 20 days. Find the time for all three together, and for A alone.
- W = LCM(12, 15, 20) = 60 units.
- A+B = 5 units/day, B+C = 4 units/day, A+C = 3 units/day.
- Adding all three: 2(A+B+C) = 12 → A+B+C = 6 units/day → together **60/6 = 10 days**.
- A alone = (A+B+C) − (B+C) = 6 − 4 = 2 units/day → **30 days**. Similarly B = 6 − 3 = 3 → 20 days, C = 6 − 5 = 1 → 60 days.

> **Trick:** In "pair-sum" problems, add all pair rates and halve — you get the all-together rate instantly. Individual rates then come from subtracting the pair that excludes that person.

```mermaid
flowchart LR
  A["Times: 12, 15, 20 days"] --> B["W = LCM = 60 units"]
  B --> C["Rates: 5, 4, 3 units/day"]
  C --> D["2(A+B+C) = 12, so all = 6"]
  D --> E["Together: 60/6 = 10 days"]
  D --> F["A = 6 - 4 = 2, so 30 days"]
```

## 3. Efficiency: The Inverse of Time

**Efficiency ∝ 1/time.** If A is twice as efficient as B, A takes half as long. If efficiencies are in ratio a : b, times are in ratio b : a. This also governs **wages**: money for a joint job is split in the ratio of work done, i.e., in the efficiency ratio (when everyone works the full duration).

**Example 4:** A is thrice as efficient as B and finishes the job 60 days earlier. How long do they take together?
- Efficiency A : B = 3 : 1 → time A : B = 1 : 3. Let A take x days, B take 3x days.
- 3x − x = 60 → x = 30. So A = 30 days, B = 90 days.
- W = LCM(30, 90) = 90 units; rates 3 + 1 = 4 units/day → 90/4 = **22.5 days**.

**Example 5 — wages:** With the same A and B working together for the whole job, wages split 3 : 1. If the total payment is ₹1000, A gets ₹750, B gets ₹250 — regardless of the 22.5 days, because both worked every day.

> **Trap:** "A is 50% more efficient than B" means efficiency ratio 1.5 : 1 = 3 : 2, so time ratio 2 : 3 — not "A takes 50% less time" (that would be time ratio 1 : 2). Translate the sentence into an efficiency ratio first, then invert.

## 4. Workers Joining and Leaving Mid-Job

Split the job into **phases**. In each phase, compute (combined rate of whoever is present) × (days of that phase). The phase-works must sum to the whole job.

### Q: NIMCET 2023 Q60 — A works 10 days, B 20 days; after 4 days B leaves and C joins; A and C finish the rest in 2 days. How long would C alone take?

- W = LCM(10, 20) = 20 units → A = 2 units/day, B = 1 unit/day.
- **Phase 1 (A+B, 4 days):** (2+1) × 4 = 12 units done. Remaining = 20 − 12 = 8 units.
- **Phase 2 (A+C, 2 days):** they finish 8 units → combined rate = 4 units/day → C = 4 − 2 = 2 units/day.
- C alone: 20/2 = **10 days**. ✓ (matches the answer key)

```mermaid
sequenceDiagram
  participant A as Worker A (2/day)
  participant B as Worker B (1/day)
  participant C as Worker C (2/day)
  Note over A,B: Days 1-4: 3/day x 4 = 12 units
  B-->>C: B leaves, C joins
  Note over A,C: Days 5-6: 4/day x 2 = 8 units
  Note over A,C: Total 20 units, job done
```

**Example 6 — leaving before the end:** A (20 days) and B (30 days) start together, but A leaves 5 days before completion. Total duration?
- W = 60 units; A = 3/day, B = 2/day. Let total time be T days. A works (T − 5) days, B works T days.
- 3(T − 5) + 2T = 60 → 5T = 75 → T = **15 days**.

> **Trick:** For "leaves k days before completion," let the total time be T and write one equation: each worker's rate × days actually worked, summed = W. One variable, one equation, done.

## 5. The Chain Rule: M₁D₁H₁/W₁ = M₂D₂H₂/W₂

When a problem changes **Men, Days, Hours, or the amount of Work**, use the master proportion:

**M₁ × D₁ × H₁ / W₁ = M₂ × D₂ × H₂ / W₂**

Why it works: total man-hours per unit of work is constant for identical workers. Men, days and hours are each **directly proportional to work**; more work needs proportionally more of them. If wages or efficiency enter, extend to M₁D₁H₁E₁/W₁ = M₂D₂H₂E₂/W₂.

### Q: NIMCET 2022 Q87 — 6 identical machines produce 270 bottles per minute. How many bottles do 10 machines produce in 4 minutes?

**Unitary route:** one machine = 270/6 = 45 bottles/min → 10 machines × 4 min × 45 = **1800 bottles**. ✓

**Chain-rule route:** M₁ = 6, T₁ = 1 min, W₁ = 270; M₂ = 10, T₂ = 4 min, W₂ = ?
6 × 1/270 = 10 × 4/W₂ → W₂ = 270 × 40/6 = **1800**.

**Example 7 — men and hours:** 24 men working 10 h/day build a wall in 15 days. How many men working 9 h/day finish it in 20 days?
- M₂ = M₁D₁H₁/(D₂H₂) = 24 × 15 × 10/(20 × 9) = 3600/180 = **20 men**.

**Example 8 — work changes too:** 12 men build 1 wall in 8 days. In how many days do 16 men build 3 such walls?
- 12 × 8/1 = 16 × D₂/3 → D₂ = 96 × 3/16 = **18 days**.

> **Trap:** Put the work in the **denominator**. Writing M₁D₁W₁ = M₂D₂W₂ is the classic error — more work must increase (not decrease) the required man-days. Sanity-check direction: tripling the walls must triple the days for the same crew.

## 6. Equivalence Problems: Men ≡ Women

When "x men **or** y women" finish a job in the same time, their capacities are equal: **x men ≡ y women**. Convert the whole team into a single worker type, then use man-days.

### Q: NIMCET 2025 Q55 — 1 man or 2 women finish a job in 20 days. How long do 3 men and (some) women take?

- 1 man ≡ 2 women, and total work = 1 man × 20 days = **20 man-days**.
- The printed stem in the digest reads "3 men and women" — the number of women is missing in transcription. The official answer **4 days** corresponds to a team of **3 men and 4 women**: 4 women ≡ 2 men, so the team ≡ 5 men → 20/5 = **4 days**. ✓
- Method to remember: team of m men and w women ≡ (m + w/2) men here; time = 20 ÷ (m + w/2).

> **Trap:** This PYQ's stem is garbled in circulation. Don't panic if a mock reproduces it verbatim — reconstruct from the options: with answer 4 days, the team must equal 5 men, i.e., 3 men + 4 women. The **method** (equivalence → single unit → work ÷ rate) is what the exam tests.

**Example 9:** 2 men **or** 3 women finish a job in 12 days. How long do 4 men and 3 women take?
- 2 men ≡ 3 women → 1 woman = 2/3 man. Work = 2 × 12 = 24 man-days.
- Team = 4 + 3 × (2/3) = 4 + 2 = 6 men → 24/6 = **4 days**.

## 7. Pipes & Cisterns: Work with Signs

A cistern is just a job measured in litres. **Inlet pipes have positive rates; outlets and leaks have negative rates.** The LCM method works unchanged.

**Example 10 — two inlets, one outlet:** Pipes A and B fill a tank in 12 h and 16 h; an outlet C empties the full tank in 48 h. All three open — filling time?
- W = LCM(12, 16, 48) = 48 units. Rates: A = +4, B = +3, C = −1 → net +6 units/h.
- Time = 48/6 = **8 hours**.

**Example 11 — find the leak:** A pipe fills a tank in 6 h, but with a leak at the bottom it takes 8 h. How long would the leak alone empty a full tank?
- W = LCM(6, 8) = 24 units. Pipe = 4/h; net with leak = 3/h → leak = −1/h.
- Leak empties 24 units at 1/h → **24 hours**.

**Example 12 — alternate opening:** A fills in 6 h, B in 8 h. They open alternately for one hour each, A first. When is the tank full?
- W = 24 units; A = 4/h, B = 3/h. Each 2-hour cycle adds 7 units.
- After 3 cycles (6 h): 21 units. Remaining 3 units; A's turn: 3/4 h = 45 min.
- Total = **6 h 45 min**.

> **Trick:** For alternate-pipe problems, never divide W by the average rate — the last partial cycle is done by one pipe alone. Compute full cycles first, then finish the remainder with whoever's turn it is.

## 8. Climb-and-Slip Problems: The Final-Burst Trap

A climber ascends c units in one time-step, then slips s units in the next. Net gain per 2-step cycle = c − s. The trap: dividing the height by the net rate. **Once the climber reaches the top during an upward burst, it stops — it never slips back.**

**Correct method:** reserve the final climb. Cycles needed = ⌈(H − c)/(c − s)⌉, then add the one final climbing step.

### Q: NIMCET 2024 Q69 — a cat climbs a 21 m pole: +3 m in minute 1, −1 m in minute 2, repeating. When does it reach the top?

- Net = 2 m per 2-minute cycle. Reserve the last 3 m climb: (21 − 3)/2 = 9 cycles = 18 minutes, reaching 18 m.
- Minute 19: climbs 3 m → 18 + 3 = 21 m — top reached, no slip. Answer: **19 minutes**. ✓

> **Trap:** 21/2 = 10.5 cycles → "21 minutes" is the bait option (it's option A in the PYQ). The climber touches the top mid-burst, before the slip. Always subtract one full climb from the height first.

The same logic with hours and a clock appears as the monkey-and-flag problem (NIMCET 2025 Q76) — worked fully in the **Time, Speed & Distance** notes.

## Shortcut Tricks & Exam Hacks

1. **LCM everything.** Total work = LCM of times turns every rate into an integer. Pick the LCM, not the product, to keep numbers small.
2. **Pair-sum halving:** (A+B) + (B+C) + (C+A) rates = 2 × (all together). Individual = total − excluding pair.
3. **Together-time formula:** ab/(a+b) for two workers; abc/(ab+bc+ca) for three.
4. **Efficiency ratio = inverse time ratio.** "k times as efficient" → time divided by k. Wages split by efficiency, not by days present (unless durations differ — then by work done).
5. **Chain rule:** M₁D₁H₁/W₁ = M₂D₂H₂/W₂ — work always in the denominator. Cancel before multiplying.
6. **Equivalence:** "x men or y women in same time" → 1 man = y/x women. Convert the mixed team to one type, then time = total man-days ÷ equivalent men.
7. **Pipes:** fill +, leak −. A leak that turns a 6 h fill into an 8 h fill drains at (1/6 − 1/8) = 1/24 per hour.
8. **Climb-slip:** time = 2⌈(H − c)/(c − s)⌉ + 1 steps — full cycles, then one final climb (the last slip never happens). For the cat: 2 × 9 + 1 = 19.
9. **Elimination sanity check:** together-time must be **less than the fastest worker's time**; with a leak, filling time must exceed the leak-free time. Options violating these die instantly.

## FAQ — PYQ Patterns

### Q: Identical machines produce a fixed output per minute — how do I scale to more machines and more minutes?
Output scales linearly with both machines and time: per-machine rate × machines × minutes. 6 machines → 270/min means 45 per machine; 10 machines × 4 min × 45 = 1800. Equivalently use the chain rule. Asked in NIMCET 2022 Q87.

### Q: A and B start together, B leaves after a few days, C joins, and the rest finishes in a known time — how do I find C's solo time?
Phase-wise accounting with LCM units: work done in phase 1 + phase 2 = total. The unknown rate falls out of phase 2's equation. NIMCET 2023 Q60 (answer: C alone = 10 days).

### Q: A cat/monkey climbs then slips each cycle — when does it reach the top?
Reserve the final climb: cycles = ⌈(H − c)/(c − s)⌉, then one last climbing step with no slip. Cat on a 21 m pole (+3, −1): 9 cycles + 1 minute = 19 minutes. Asked in NIMCET 2024 Q69; the hourly clock version is NIMCET 2025 Q76 (see TSD notes).

### Q: "1 man or 2 women finish in 20 days" — how do I handle a mixed team?
Use the equivalence 1 man ≡ 2 women, compute total work in man-days (20), convert the team to equivalent men, divide. The NIMCET 2025 Q55 stem is transcribed incompletely ("3 men and women"); the key's 4 days matches 3 men + 4 women ≡ 5 men. Flagged honestly — trust the method, not the garbled count.

### Q: Pipes fill and a leak empties — how do I combine them?
Signed rates on an LCM tank: inlets positive, outlets negative; time = capacity ÷ net rate. This is the standard pipes-and-cisterns pattern in all three exams' quantitative sections; it shares machinery with the work questions above (no separate PYQ in this digest yet).

## Quick Revision Sheet

- Work = rate × time; n days → rate 1/n per day; rates add.
- LCM method: W = LCM(times); efficiency = W/time; time = work ÷ combined efficiency.
- Two workers together: ab/(a+b); B alone from pair: at/(a−t).
- Efficiency ∝ 1/time; wages ∝ work done; pair rates sum = 2 × all-together rate.
- Chain rule: M₁D₁H₁/W₁ = M₂D₂H₂/W₂ (add E for efficiency); work in the denominator.
- x men ≡ y women (same time) → convert team to one type; time = man-days ÷ equivalent men.
- Pipes: fill +, leak −; alternate pipes → full cycles first, then the remainder solo.
- Climb-slip: cycles = ⌈(H − c)/(c − s)⌉, then +1 climb step; total steps = 2 × cycles + 1; cat 21 m, +3/−1 → 19 minutes.
- Sanity: together < fastest solo; leak slows filling; more work needs more man-hours.