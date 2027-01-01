Clock questions are a small but guaranteed scorer in NIMCET reasoning — 3 PYQs across 2022–2026, each solvable in under a minute once you see the clock as a **race between two hands**. Every clock problem ever asked reduces to three ideas: the two hands move at fixed speeds, the minute hand gains on the hour hand at a constant rate, and all "when will the hands…" questions are just catch-up problems. This note builds the speed model from scratch, derives every formula you need (angles, coincidences, opposite directions, right angles), and covers mirror clocks, faulty clocks, and the time-interval puzzles NIMCET loves.

## 1. The Clock Face Is a Race Track

Think of the dial as a circular track of **360°**, also marked as **60 minute-spaces** (1 space = 6°). Two runners start together at 12:00:

- **Minute hand:** completes 360° in 60 minutes → speed = **6° per minute** (1 minute-space per minute).
- **Hour hand:** completes 360° in 12 hours = 720 minutes → speed = **0.5° per minute**.

So the minute hand gains on the hour hand at **6 − 0.5 = 5.5° per minute** (= 11/2 degrees per minute). In minute-space language: in 60 minutes the minute hand covers 60 spaces while the hour hand covers 5, so it **gains 55 spaces in 60 minutes**.

That single fact — *55 spaces gained per 60 minutes*, or *5.5° gained per minute* — solves every coincidence, opposition, and right-angle question. You never memorize separate formulas; you just ask "how far behind is the minute hand, and how long to close the gap?"

**Positions at time H:M** (H on the 12-hour dial, M minutes past):

- Minute hand angle from 12 = **6M** degrees.
- Hour hand angle from 12 = **30H + 0.5M** degrees (each hour mark is 30° apart, and the hour hand keeps creeping as minutes pass).

**Example 1 — positions at 3:25.** Minute hand: 6 × 25 = 150°. Hour hand: 30 × 3 + 0.5 × 25 = 90 + 12.5 = 102.5°. Gap = 150 − 102.5 = **47.5°**.

> **Trap:** The hour hand is NOT parked at the hour mark. At 3:30 it sits halfway between 3 and 4 (105°, not 90°). Forgetting the 0.5M creep is the single most common clock mistake.

## 2. Angle Between the Hands: One Formula

Subtract the two positions:

**Angle x = |30H − 5.5M|**, and if x > 180°, the (smaller) angle between the hands is **360 − x**.

Why: hour position − minute position = (30H + 0.5M) − 6M = 30H − 5.5M. Take the absolute value, then take the reflex complement if needed, because "the angle between the hands" conventionally means the smaller one (≤ 180°).

**Example 2 — angle at 3:30.** x = |30×3 − 5.5×30| = |90 − 165| = **75°**. (Many students guess 90° — wrong, because the hour hand has moved to 105°.)

**Example 3 — angle at 8:20.** x = |240 − 110| = **130°**. Under 180°, so the answer is 130°.

**Example 4 — angle at 10:10.** x = |300 − 55| = 245°. That exceeds 180°, so the answer is 360 − 245 = **115°**.

**Example 5 — angle at 4:40.** x = |120 − 220| = **100°**.

```mermaid
flowchart TD
  A["Time H:M"] --> B["Hour hand at 30H + 0.5M"]
  A --> C["Minute hand at 6M"]
  B --> D["x = abs(30H − 5.5M)"]
  C --> D
  D --> E{"x > 180?"}
  E -->|yes| F["Answer = 360 − x"]
  E -->|no| G["Answer = x"]
```

> **Trick:** For speed, compute 5.5M as **11M/2**: halve M, multiply by 11. At 8:20 → 10 × 11 = 110. Much faster than decimal multiplication under exam pressure.

## 3. Coincidence (Hands Overlapping): The Catch-Up Formula

The hands coincide when the gap is 0°. At H o'clock sharp, the hour hand leads by 30H degrees = **5H minute-spaces**. The minute hand gains 55 spaces per 60 minutes, so the catch-up time is:

**m = (5H × 60)/55 = 60H/11 minutes past H.**

Equivalently, from the angle formula: 30H − 5.5m = 0 → m = 60H/11.

**Example 6 (NIMCET 2022 Q88) — when do the hands coincide between 3 and 4 o'clock?** At 3:00 the minute hand is 15 minute-spaces behind. Time to catch up = 15 × 60/55 = 180/11 = **16 4/11 minutes past 3**.

> **Trap:** The digest's answer key for this question prints "13 4/11", but its own solution computes 15 × 60/55 = 180/11 = 16 4/11 — and 16 4/11 is one of the options. The correct value is **16 4/11 min past 3** (verify: minute hand at 6 × 180/11 = 98.18°, hour hand at 90 + 0.5 × 180/11 = 98.18° — equal). Treat the key's "13 4/11" as a transcription error and trust the method.

**The 11-coincidence cycle.** Coincidences occur at m = 60H/11 past H for H = 0, 1, …, 10, then the next one is at 12:00 again. So in 12 hours the hands coincide **11 times**, once every **720/11 = 65 5/11 minutes** — NOT every 65 minutes, and NOT 12 times. Between 11 and 1 o'clock there is only one coincidence (at 12:00), which is why the count is 11, not 12.

| Between | Coincidence at | Between | Coincidence at |
|---|---|---|---|
| 12–1 | 12:00 | 6–7 | 6:32 8/11 |
| 1–2 | 1:05 5/11 | 7–8 | 7:38 2/11 |
| 2–3 | 2:10 10/11 | 8–9 | 8:43 7/11 |
| 3–4 | 3:16 4/11 | 9–10 | 9:49 1/11 |
| 4–5 | 4:21 9/11 | 10–11 | 10:54 6/11 |
| 5–6 | 5:27 3/11 | 11–12 | (none — next is 12:00) |

In 24 hours: **22 coincidences**.

> **Remember:** Coincide every 65 5/11 min → 11 per 12 h → **22 per day**. The fractions in the options (x/11) are a fingerprint: any "when do hands meet" answer must have denominator 11.

## 4. Opposite Directions and Right Angles

Same catch-up logic, different target gap.

**Opposite (180° apart):** the minute hand must be 30 minute-spaces (180°) away from the hour hand. Solve |30H − 5.5m| = 180, i.e.

**m = (60H ± 360)/11**, keeping the value that lies in 0 ≤ m < 60.

**Example 7 (NIMCET 2024 Q65) — hands diametrically opposite between 2 and 3 pm.** At 2:m, hour hand at 60 + m/2 degrees, minute hand at 6m. Opposite means 6m − (60 + m/2) = 180 → 11m/2 = 240 → m = 480/11 = **43 7/11**. Answer: **2:43 7/11 pm**. (The option 2:43 9/11 is a deliberate near-miss distractor — always keep the exact fraction, never round.)

**Right angles (90° apart):** solve |30H − 5.5m| = 90:

**m = (60H ± 180)/11**, again keeping values in [0, 60). Usually BOTH signs give valid times in the same hour — that is why right angles happen twice per hour most hours.

**Example 8 — right angles between 4 and 5 o'clock.** m = (240 − 180)/11 = 60/11 = 5 5/11, and m = (240 + 180)/11 = 420/11 = 38 2/11. So at **4:05 5/11** and **4:38 2/11**.

**Example 9 — right angles between 3 and 4.** m = (180 − 180)/11 = 0 (exactly 3:00!) and m = 360/11 = 32 8/11. Boundary hours like 3 and 9 give one right angle at the hour mark itself.

**Daily counts (memorize):**

| Configuration | Per 12 hours | Per 24 hours |
|---|---|---|
| Coincide (0°) | 11 | 22 |
| Opposite (180°) | 11 | 22 |
| Straight line (0° or 180°) | 22 | 44 |
| Right angle (90°) | 22 | 44 |
| Any fixed angle θ (0 < θ < 180) | 22 | 44 |

Why 22 right angles and not 24? In the 2–4 window and the 8–10 window, one right angle per boundary hour is shared (e.g. 3:00 counts for both 2–3 and 3–4), removing 2 from the naive 24.

```mermaid
flowchart TD
  A["Hands event between H and H+1"] --> B{Target gap?}
  B -->|coincide 0 deg| C["m = 60H/11"]
  B -->|opposite 180 deg| D["m = (60H ± 360)/11"]
  B -->|right angle 90 deg| E["m = (60H ± 180)/11"]
  C --> F["Keep m in 0 to 60 minutes"]
  D --> F
  E --> F
```

> **Trick:** One master formula covers everything: **m = (2/11)(30H ± θ)** where θ is the desired gap (0, 90, or 180). Plug θ = 0 for coincidence, 90 for right angle, 180 for opposite. Denominator 11 always.

## 5. Mirror Images and Water Images of Clocks

A mirror placed to the side of a clock swaps left and right: a hand at angle θ from 12 appears at angle −θ (i.e. 360 − θ). The reflected picture is itself a valid clock face, and the two times always **sum to 12:00**.

**Mirror rule: mirror time = 11:60 − given time.** (Write 12:00 as 11 hours 60 minutes so the subtraction never needs borrowing. If the hour is 12, treat it as 0.)

**Example 10 — mirror image of 3:40.** 11:60 − 3:40 = **8:20**. Check: at 3:40 the minute hand is at 240°; reflected it is at 120° = 20 minutes ✓, and the hour hand at 110° reflects to 250° = 8:20's hour position ✓.

**Example 11 — a clock seen in a mirror shows 8:20; actual time?** 11:60 − 8:20 = **3:40**. The rule works in both directions.

**Example 12 — mirror of 12:15.** Treat 12 as 0: 11:60 − 0:15 = **11:45**.

**Water image** (reflection below the clock, top–bottom flip): hands reflect about the 3–9 axis, and the rule becomes **water time = 18:30 − given time** (borrow as 17:90 when minutes exceed 30). Example: water image of 3:40 = 17:90 − 3:40 = 14:50 → **2:50** on the dial.

> **Remember:** Mirror ↔ subtract from **11:60**; water ↔ subtract from **18:30**. If minutes are exactly 00, mirror of H:00 is simply (12 − H):00.

## 6. Faulty Clocks: Gaining and Losing Time

A faulty clock runs at a slightly wrong but **uniform** speed. Two standard patterns:

**Pattern A — "when does it show the correct time again?"** A clock that gains (or loses) time shows the correct time again when it has gained/lost a full **12 hours = 720 minutes** (the dial repeats every 12 h).

**Example 13 — a clock gains 2 minutes per hour; set right at noon Monday, when is it next correct?** Needs 720 minutes of gain → 720/2 = 360 hours = **15 days** later, noon Tuesday fortnight.

**Pattern B — "the hands coincide every M minutes; find the daily gain/loss."** A correct clock's hands coincide every 720/11 = 65 5/11 min. If the faulty clock's hands coincide every **M** minutes of *true* time:

**Gain per day = (720/11 − M) × (1440/M) minutes** (negative result = loss).

Why: in each true M-minute interval the faulty dial advances 720/11 dial-minutes, so it runs fast by (720/11 − M) per interval, and there are 1440/M intervals per day.

**Example 14 — hands coincide every 64 minutes.** Gain = (720/11 − 64) × 1440/64 = (16/11) × 22.5 = 360/11 = **32 8/11 minutes per day (fast)**.

**Example 15 — hands coincide every 66 minutes.** (720/11 − 66) = −6/11, times 1440/66 = 240/11 → −1440/121 ≈ **−11.9 min/day, i.e. it loses about 11 109/121 minutes daily**.

> **Trick:** M < 65 5/11 → clock is FAST (hands meet too often). M > 65 5/11 → SLOW. This instantly kills half the options in gain/loss questions.

## 7. Time-Interval Puzzles (Trains, Buses, Bells)

NIMCET also asks "clock-adjacent" scheduling logic that needs no hand formulas — just a timeline.

**Example 16 (NIMCET 2026 Q88) — a train crosses Park Street every 45 minutes. One crossed 15 minutes ago; the next crosses at 9:45. What time is it now?** Work backwards: previous crossing = 9:45 − 45 min = **9:00**. That was 15 minutes ago, so now = 9:00 + 15 = **9:15 am**.

```mermaid
flowchart LR
  A["Next train 9:45"] --> B["Subtract 45 min gap"]
  B --> C["Previous train 9:00"]
  C --> D["That was 15 min ago"]
  D --> E["Now = 9:15 am"]
```

The general method: anchor the one **absolute time** given, step backwards/forwards by the fixed interval to find the neighbouring event, then apply the "x minutes ago / x minutes from now" offset. Draw the three-point timeline (previous — now — next) and label distances; the answer falls out by addition.

> **Trap:** Don't subtract the "15 minutes ago" from 9:45 — the 15 minutes refers to the *previous* crossing, not the next one. Identify which event each offset belongs to before computing.

## Shortcut Tricks & Exam Hacks

1. **One formula for angles:** |30H − 5.5M|, then min(x, 360 − x). Compute 5.5M as 11 × (M/2).
2. **One formula for events:** m = (2/11)(30H ± θ); θ = 0 coincide, 90 right angle, 180 opposite. Keep m in [0, 60).
3. **Denominator-11 fingerprint:** any exact coincidence/opposition/right-angle time carries /11 fractions. An option like 2:43 9/11 next to 2:43 7/11 is testing your exact arithmetic — never round.
4. **Counts:** coincide 22/day, opposite 22/day, right angles 44/day, straight line 44/day, coincide interval 65 5/11 min.
5. **Minute-space method** when degrees feel heavy: gap in spaces × 60/55 = catch-up minutes. 15 spaces behind → 15 × 12/11 = 180/11 min.
6. **Mirror = 11:60 − time; water = 18:30 − time.** Mirror pairs sum to 12:00 — use this to check.
7. **Faulty clock correct again** after gaining/losing 720 min. Hands-coincide-every-M questions: sign of (720/11 − M) tells fast vs slow instantly.
8. **Sanity-check any answer** by plugging back: compute both hand positions at your time; they must differ by exactly the target angle.
9. **Interval puzzles:** anchor the absolute time, walk the timeline. No formulas needed — just careful bookkeeping of which event each offset attaches to.

## FAQ — PYQ Patterns

### Q: When do the hands coincide between H and H+1 o'clock?
The minute hand is 5H spaces behind at H:00 and gains 55 spaces per hour, so they meet at 60H/11 minutes past H. Between 3 and 4: 180/11 = 16 4/11 min past 3. Asked in NIMCET 2022 Q88 (note: the printed key "13 4/11" contradicts its own solution; 16 4/11 is correct and is among the options).

### Q: When are the hands diametrically opposite between two given hours?
Set the gap to 180°: 6m − (30H + m/2) = ±180, giving m = (60H ± 360)/11 in [0, 60). Between 2 and 3: m = 480/11 = 43 7/11 → 2:43 7/11 pm. Asked in NIMCET 2024 Q65.

### Q: A train/bus crosses every T minutes; one crossed x minutes ago and the next comes at a given time — what time is it now?
Previous crossing = next crossing − T; now = previous crossing + x. With T = 45, next at 9:45, crossed 15 min ago: previous 9:00, now 9:15 am. Asked in NIMCET 2026 Q88.

### Q: What is the angle between the hands at a given time?
x = |30H − 5.5M|; if x > 180 take 360 − x. At 3:30 it is 75°, at 10:10 it is 115°. This is the standard warm-up pattern behind all clock questions; the NIMCET PYQs above use the same position formulas.

### Q: How many times a day do the hands coincide / make right angles?
Coincide 22, opposite 22, right angles 44, straight line (either) 44. The 12-hour counts are 11, 11, 22, 22 because the 11–1 and boundary hours share events. Standard reasoning facts used across NIMCET-style papers.

### Q: A mirror shows a clock time — how do I find the real time?
Subtract from 11:60. Mirror shows 8:20 → real time 3:40. Works both ways because reflection pairs sum to 12:00. For water images subtract from 18:30 instead.

## Quick Revision Sheet

- Minute hand 6°/min; hour hand 0.5°/min; relative gain **5.5°/min = 55 spaces/hour**.
- Positions at H:M — hour: 30H + 0.5M; minute: 6M.
- Angle = |30H − 5.5M|; if > 180°, answer = 360 − x.
- Event time: m = (2/11)(30H ± θ), θ = 0/90/180 for coincide/right-angle/opposite; keep 0 ≤ m < 60.
- Coincide: every 720/11 = 65 5/11 min; 11 per 12 h; **22 per day**. Opposite: 22/day. Right angles: **44/day**.
- Catch-up in spaces: minutes = gap × 60/55 = gap × 12/11.
- Mirror time = 11:60 − time (pairs sum to 12:00); water time = 18:30 − time.
- Faulty clock right again after ±720 min drift; coincides every M min → gain/day = (720/11 − M) × 1440/M.
- Interval puzzles: previous = next − interval; now = previous + "minutes ago".
- Exact answers keep /11 fractions — never round to match a decoy option.