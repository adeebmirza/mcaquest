Calendar questions test one idea dressed in many costumes: **weekdays repeat every 7 days, so only the remainder matters**. NIMCET has asked calendars in 2022, 2024 and 2025, and JMI in 2023 — four PYQs covering "day after N days", "day on another date", "same date next year", and "when does the same weekday return". All four are solved by counting **odd days** (the remainder when total days are divided by 7). This note builds the odd-day machinery, the leap-year rules, month lengths, century shortcuts, and the same-calendar repetition patterns, with every PYQ worked step by step.

## 1. Odd Days — The Only Concept You Need

**Odd days = remainder when the number of days is divided by 7.** If today is Wednesday, then 100 days later is Wednesday + (100 mod 7) = Wednesday + 2 = Friday. Nothing else about the 100 days matters.

Basic facts to memorize:

- **Ordinary year:** 365 days = 52 weeks + **1 odd day**.
- **Leap year:** 366 days = 52 weeks + **2 odd days**.
- Ordinary month of 31 days = 4 weeks + 3 odd days; 30 days → 2 odd days; February 28 → 0, February 29 → 1.

**Example 1 (NIMCET 2022 Q57) — today is Wednesday; what day is it after 61 days?** 61 = 7 × 8 + **5**, so shift 5 days: Wed → Thu → Fri → Sat → Sun → **Monday**. Answer: Monday.

> **Trick:** Counting forward 5 weekdays is the same as counting **backward 2** (5 ≡ −2 mod 7). Wednesday − 2 = Monday. Use whichever direction needs fewer steps — shifting by 6 means "one day earlier", shifting by 5 means "two days earlier".

## 2. Leap Years — Get This Wrong and Everything Breaks

A year is a **leap year** if:

1. It is divisible by 4, **and**
2. If it is a century year (ends in 00), it must be divisible by **400**.

So 1992, 2024, 2000 are leap years; 1900, 2100, 1991, 2023 are not. The century rule exists because the solar year is slightly shorter than 365.25 days.

```mermaid
flowchart TD
  A[Year Y] --> B{"Divisible by 4?"}
  B -->|no| C["Ordinary: 1 odd day"]
  B -->|yes| D{"Century year?"}
  D -->|no| E["Leap: 2 odd days"]
  D -->|yes| F{"Divisible by 400?"}
  F -->|yes| E
  F -->|no| C
```

**The leap day is 29 February.** This matters when shifting between dates: a span from June 2023 to June 2024 crosses Feb 2024 (leap) and gains 2 odd days, but a span from June 2024 to June 2025 crosses Feb 2025 (ordinary) and gains only 1 — even though 2024 itself is a leap year.

> **Trap:** "Does the span cross a 29 February?" is the question, not "is the starting year a leap year?". Jan-to-Jan from a leap year gains 2; March-to-March from the same leap year gains only 1.

## 3. Same Date, Next Year: The +1 / +2 Shift

Because an ordinary year has 1 odd day and a leap year 2:

**Same date advances by 1 weekday per ordinary year, and by 2 when the span includes a 29 February.**

**Example 2 (NIMCET 2025 Q82) — 1 January 2022 was Saturday; what day is 1 January 2023?** The span is all of 2022, an ordinary year (2022 not divisible by 4): 365 days = 52 weeks + 1 day. Saturday + 1 = **Sunday**.

**Example 3 — 1 January 2024 (Monday) → 1 January 2025?** The span covers Feb 2024, which has 29 days → shift 2: Monday + 2 = **Wednesday**.

**Example 4 — 1 March 2024 (Friday) → 1 March 2025?** The span Mar 2024–Mar 2025 crosses Feb 2025 (28 days) → shift 1: **Saturday**. Same leap year 2024, different answer from Example 3 — the position of February inside the span decides.

## 4. When Does the Same Weekday Return? (Year-by-Year Accumulation)

To find the next year when a date falls on the same weekday, keep adding the yearly shifts (+1 or +2) until the running total is a multiple of 7.

**Example 5 (JMI 2023 Q94) — John's victory day was Tuesday, 5 January 1965. When is the next 5 January that is again a Tuesday?**

| 5 January | Shift added | Weekday |
|---|---|---|
| 1965 | — | Tuesday |
| 1966 | +1 | Wednesday |
| 1967 | +1 | Thursday |
| 1968 | +1 | Friday |
| 1969 | +2 (Feb 1968 leap) | Sunday |
| 1970 | +1 | Monday |
| 1971 | +1 | **Tuesday** ✓ |

Total shift 1965→1971 = 7 ≡ 0. Answer: **5 January 1971**. Notice the +2 lands on the year *after* the leap year, because 29 Feb 1968 sits between Jan 1968 and Jan 1969.

```mermaid
flowchart LR
  A["1965 Tue"] -->|+1| B["1966 Wed"]
  B -->|+1| C["1967 Thu"]
  C -->|+1| D["1968 Fri"]
  D -->|"+2 leap Feb 1968"| E["1969 Sun"]
  E -->|+1| F["1970 Mon"]
  F -->|+1| G["1971 Tue — same day"]
```

**Same-calendar years (stronger condition).** Two years share an identical calendar only if 1 January falls on the same weekday **and** both are the same type (both leap or both ordinary). The gaps follow the famous **6 / 11 / 11 pattern** for ordinary years: e.g. 2001 → 2007 (+6) → 2018 (+11) → 2029 (+11). Leap-year calendars repeat every **28 years** (as long as no non-400 century intervenes): 2004 → 2032. Over any 400-year block the whole calendar repeats exactly (next section).

> **Remember:** "Same weekday for a date" needs total shift ≡ 0 (mod 7). "Same calendar" needs that PLUS matching leap status. The options in JMI-style questions often include a year with the right weekday but wrong leap type.

## 5. Odd Days in Centuries: 100 → 5, 400 → 0

Count odd days in 100 years: 76 ordinary + 24 leap = 76 × 1 + 24 × 2 = 124 days = 17 weeks + **5 odd days**.

| Span | Odd days | Consequence |
|---|---|---|
| 100 years | 5 | — |
| 200 years | 10 mod 7 = 3 | — |
| 300 years | 15 mod 7 = 1 | — |
| 400 years | 20 + 1 (the 400th year is leap) = 21 mod 7 = **0** | calendar repeats every 400 years |

The extra +1 in 400 years comes from the century year itself being a leap year (1600, 2000, 2400…). Consequences worth memorizing:

- **1600, 2000, 2400 contribute 0 odd days** — you can ignore complete 400-year blocks when computing from year 1.
- A classic fact: the **last day of a century cannot be Tuesday, Thursday or Saturday** (century odd days are only 5, 3, 1, 0 → Friday, Wednesday, Monday, Sunday).

**Example 6 — how many odd days from 1 AD to 31 Dec 1900?** 1600 years → 0; remaining 300 years → 1. Total **1 odd day**.

## 6. Date-to-Date Across Months: Count the Actual Days

When two dates are given, count the days between them month by month, mod 7 as you go. Month lengths: **Jan 31, Feb 28/29, Mar 31, Apr 30, May 31, Jun 30, Jul 31, Aug 31, Sep 30, Oct 31, Nov 30, Dec 31.** Knuckle rule or the rhyme "30 days hath September, April, June and November" — and remember **July AND August both have 31**.

**Example 7 (NIMCET 2024 Q55) — 30 September 1991 was a Wednesday (as stated in the question); what day was 14 March 1992?**

Count forward from 30 Sep 1991:

| Stretch | Days |
|---|---|
| October | 31 |
| November | 30 |
| December | 31 |
| January | 31 |
| February 1992 (leap!) | 29 |
| 1–14 March | 14 |
| **Total** | **166** |

166 = 7 × 23 + **5** → Wednesday + 5 = **Monday**. (Backward-check: +5 ≡ −2, Wednesday − 2 = Monday ✓.)

```mermaid
flowchart TD
  A["Given: date D1 is weekday W"] --> B["Count days from D1 to D2<br/>month by month"]
  B --> C{"Span crosses Feb 29?"}
  C -->|yes| D["Use 29 for that February"]
  C -->|no| E["Use 28"]
  D --> F["r = total days mod 7"]
  E --> F
  F --> G["Answer = W shifted forward r days"]
```

> **Trap:** Two bookkeeping errors dominate this pattern: (1) forgetting 1992 is a leap year (Feb = 29, not 28 — that changes the answer by one day), and (2) off-by-one in the partial months. From 30 Sep, all of October counts (31); the target month contributes only its date number (14). Reduce mod 7 month-by-month (31→3, 30→2, 29→1, 14→0) to keep numbers tiny: 3+2+3+3+1+0 = 12 → 5. Same answer, no three-digit arithmetic.

## 7. The Month-Code Method (Any Date, No Reference Day)

When no reference weekday is given, use the standard code formula:

**Day number = (YY + ⌊YY/4⌋ + date + month code + century code) mod 7**, where YY = last two digits of the year, and 0 = Sunday, 1 = Monday, …, 6 = Saturday.

**Month codes (ordinary year):**

| Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 3 | 3 | 6 | 1 | 4 | 6 | 2 | 5 | 0 | 3 | 5 |

In a **leap year**, use Jan = 6 and Feb = 2 (others unchanged).

**Century codes:** 1600s → 6, 1700s → 4, 1800s → 2, 1900s → 0, 2000s → 6, 2100s → 4 (pattern 6, 4, 2, 0 repeating).

**Example 8 — 1 January 2022.** YY = 22, ⌊22/4⌋ = 5, date 1, Jan code 0, century 6: 22 + 5 + 1 + 0 + 6 = 34 → 34 mod 7 = 6 = **Saturday** ✓ (matches the given fact in NIMCET 2025 Q82).

**Example 9 — 15 August 1947.** 47 + ⌊47/4⌋ (= 11) + 15 + 2 + 0 = 75 → 75 mod 7 = 5 = **Friday** — the well-known Independence Day weekday ✓.

**Example 10 — 26 January 1950.** 50 + 12 + 26 + 0 + 0 = 88 → 88 mod 7 = 4 = **Thursday** (first Republic Day ✓).

> **Trick:** If the question gives a reference weekday (as all four PYQs do), prefer the odd-day count — it's less error-prone than codes. Keep the code method as your weapon for "what day was 15 August 1947?"-style standalone questions with no anchor.

## Shortcut Tricks & Exam Hacks

1. **Everything is mod 7.** Reduce every month/year to its odd days immediately: 31→3, 30→2, 28→0, 29→1, ordinary year→1, leap year→2.
2. **Shift backward when it's shorter:** +6 ≡ −1, +5 ≡ −2, +4 ≡ −3. Wednesday + 5 = Wednesday − 2 = Monday in one step.
3. **Leap check in 2 seconds:** divisible by 4? century → divisible by 400? 1900 is NOT leap; 2000 IS.
4. **The +2 lands after the leap February:** Jan 5 of year Y to Jan 5 of Y+1 gains 2 only if Y is leap. March-to-March gains 2 only if Y+1 is leap.
5. **Same weekday again:** accumulate +1/+2 per year until the sum hits 7 (or 14). Typical answers: 6 years (one leap inside), 11 years (two/three leaps), 5 or 7 occasionally — check, don't guess.
6. **Same calendar:** ordinary years follow gaps 6, 11, 11; leap years repeat after 28. Both leap status and 1 Jan weekday must match.
7. **Century odd days: 100→5, 200→3, 300→1, 400→0.** A century can only end on Fri/Wed/Mon/Sun.
8. **Month codes 033614625035** (Jan→Dec), leap Jan/Feb = 6/2; century code for 1900s = 0, 2000s = 6. Day = (YY + YY/4 + date + MC + CC) mod 7, 0 = Sunday.
9. **July and August are BOTH 31** — the classic double-length trap in long spans.
10. **Verify with a known anchor:** 1 Jan 2022 = Saturday, 15 Aug 1947 = Friday, 26 Jan 1950 = Thursday. If your method reproduces these, trust it.

## FAQ — PYQ Patterns

### Q: Today is a given weekday — what day is it after N days?
Compute N mod 7 and shift forward (or backward by 7 − r). 61 days → 5 odd days → Wednesday + 5 = Monday. Asked in NIMCET 2022 Q57.

### Q: A date in one year has a known weekday — what weekday is a date in the next year?
Count actual days month by month, watching for a leap February inside the span. 30 Sep 1991 → 14 Mar 1992 = 31+30+31+31+29+14 = 166 days = 5 odd days → Wednesday + 5 = Monday. Asked in NIMCET 2024 Q55 (1992 is leap — that 29 is the crux).

### Q: Same date, next year — how does the weekday move?
+1 for an ordinary year (365 = 52×7 + 1), +2 if the span includes 29 February. 1 Jan 2022 Saturday → 1 Jan 2023 Sunday. Asked in NIMCET 2025 Q82.

### Q: A date fell on a given weekday — when does it next fall on that same weekday?
Accumulate yearly shifts (+1, or +2 after a leap February) until the total is a multiple of 7. 5 Jan 1965 Tuesday: shifts 1,1,1,2,1,1 sum to 7 by 1971 → 5 January 1971. Asked in JMI 2023 Q94.

### Q: Which future year has the identical calendar?
Need total odd days ≡ 0 AND the same leap/ordinary type. Ordinary years: gaps of 6, 11, 11 (2001→2007→2018→2029). Leap years: +28 (2004→2032). Standard extension of the JMI 2023 pattern — check both conditions before choosing an option.

### Q: What day was a historical date with no reference given?
Month-code formula: (YY + ⌊YY/4⌋ + date + month code + century code) mod 7 with 0 = Sunday. 15 Aug 1947 → 75 mod 7 = 5 = Friday. Useful for standalone JMI/NIMCET-style date questions.

## Quick Revision Sheet

- Odd days = days mod 7. Ordinary year 1, leap year 2; 31-day month 3, 30-day 2, Feb 0 or 1.
- Leap: divisible by 4; centuries must be divisible by 400 (1900 no, 2000 yes).
- Same date next year: +1 weekday, +2 if the span crosses a 29 February.
- Same weekday returns when cumulative shift ≡ 0 mod 7 (JMI 1965 → 1971 in 6 steps).
- Same calendar: ordinary years 6/11/11 gaps; leap years +28; full cycle 400 years.
- Centuries: 100 yr = 5 odd days, 200 = 3, 300 = 1, **400 = 0**; century ends only Fri/Wed/Mon/Sun.
- Month lengths: 31 for Jan Mar May Jul **Aug** Oct Dec; 30 for Apr Jun Sep Nov.
- Month codes (ordinary): 0 3 3 6 1 4 6 2 5 0 3 5; leap Jan = 6, Feb = 2.
- Century codes: 1600s 6, 1700s 4, 1800s 2, 1900s 0, 2000s 6.
- Day = (YY + ⌊YY/4⌋ + date + MC + CC) mod 7; 0 = Sunday.
- Shift shortcut: +5 ≡ −2, +6 ≡ −1 — count the shorter way.
- Anchors: 1 Jan 2022 Sat, 15 Aug 1947 Fri, 26 Jan 1950 Thu.