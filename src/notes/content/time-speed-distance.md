Time, speed & distance appears every year in NIMCET (4 PYQs, 2023–2025 in the digest) and is a staple of CUET PG and JMI J-CAT quantitative reasoning. The digest shows the exact spread: a train–platform crossing, a relative-speed comparison, a climb-and-slip question dressed as a clock problem, and even a heights-and-distances crossover. The whole topic rests on **D = S × T** plus three big ideas — average speed is total distance over total time, relative speed adds or subtracts by direction, and a crossing train must cover both lengths. Master those and every variant below becomes a 30–60 second question.

## 1. D = S × T and Unit Conversion

**Distance = Speed × Time.** The only real hazard is mixed units: speeds in km/h with times in seconds and lengths in metres. Convert first, always.

- km/h → m/s: multiply by **5/18** (since 1 km = 1000 m, 1 h = 3600 s).
- m/s → km/h: multiply by **18/5**.

| km/h | 18 | 36 | 54 | 72 | 90 | 108 |
|---|---|---|---|---|---|---|
| m/s | 5 | 10 | 15 | 20 | 25 | 30 |

Memorize this row — exam speeds are almost always multiples of 18.

**Example 1:** A train at 54 km/h runs for 36 s. Distance = 15 m/s × 36 s = **540 m**. (This exact computation is the first step of NIMCET 2023 Q74.)

> **Remember:** If the answer options are in km/h but your working is in m/s, convert at the very end with 18/5 — and glance at the options first: 20 m/s = 72 km/h might already be listed, saving the multiplication.

**Proportionality facts** (constant third quantity):
- Same time: distances are proportional to speeds (used in races and the car comparison below).
- Same distance: times are inversely proportional to speeds — speed ratio a : b → time ratio b : a. If speed becomes 3/4 of usual, time becomes 4/3, so lateness = 1/3 of usual time.

## 2. Average Speed: Never Average the Speeds

**Average speed = total distance ÷ total time.** The arithmetic mean of speeds is wrong unless the *times* are equal.

- **Equal times** at u and v → average = **(u + v)/2**.
- **Equal distances** at u and v → average = **2uv/(u + v)** (the harmonic mean). Derivation: distance 2d, time d/u + d/v, so average = 2d ÷ d(u+v)/(uv) = 2uv/(u+v).
- **Three equal legs** at u, v, w → average = **3/(1/u + 1/v + 1/w)**.

**Example 2 — there and back:** A car goes at 60 km/h and returns over the same road at 40 km/h. Average = 2 × 60 × 40/(60 + 40) = 4800/100 = **48 km/h**.

> **Trap:** The bait answer is 50 (the plain average). It's wrong because the slower return leg takes *longer*, so the slow speed gets more weight. Average speed for equal distances is always **less than** the arithmetic mean — use this to eliminate options instantly.

**Example 3 — three legs:** Equal distances at 20, 30 and 60 km/h → average = 3/(1/20 + 1/30 + 1/60) = 3/(3/60 + 2/60 + 1/60) = 3/(6/60) = **30 km/h**.

**Example 4 — mixed journey:** 2 h at 40 km/h, then 3 h at 60 km/h. Times are the weights here: total distance = 80 + 180 = 260 km, total time 5 h → **52 km/h** (this *is* a weighted arithmetic mean, because times were given).

## 3. Relative Speed: Add or Subtract by Direction

When two bodies move, the rate at which the gap between them changes is the **relative speed**:

- **Same direction:** relative speed = |u − v| (the faster one chases).
- **Opposite directions:** relative speed = u + v (they close or separate faster).

### Q: NIMCET 2024 Q81 — Car A at 60 km/h and Car B at 80 km/h start from the same point X; after 1.5 h, how much farther is B?

Both travel the same direction for the same time, so the gap grows at the relative speed:
- Gap = (80 − 60) × 1.5 = 20 × 1.5 = **30 km**. ✓
- Long route check: B covers 120 km, A covers 90 km; 120 − 90 = 30. Same answer, more arithmetic — relative speed is the shortcut.

```mermaid
flowchart TD
  A[Two moving bodies] --> B{Directions?}
  B -->|Same direction| C["Relative speed = u - v"]
  B -->|Opposite directions| D["Relative speed = u + v"]
  C --> E["Catch-up time = gap / (u - v)"]
  D --> F["Meeting time = gap / (u + v)"]
  E --> G["Crossing length = sum of lengths"]
  F --> G
```

**Example 5 — chasing:** A thief is 100 m ahead; the thief runs at 8 m/s, the policeman at 10 m/s. Catch-up time = 100/(10 − 8) = **50 s**; the thief runs 8 × 50 = 400 m before being caught.

**Example 6 — crossing, opposite:** Two trains, 150 m and 100 m long, approach each other at 54 and 36 km/h. Crossing time = (150 + 100)/((54 + 36) × 5/18) = 250/25 = **10 s**.

**Example 7 — overtaking, same direction:** Trains 200 m and 300 m long run at 72 and 54 km/h in the same direction. Overtaking time = 500/((72 − 54) × 5/18) = 500/5 = **100 s**.

> **Trick:** For any "cross/pass/overtake" problem, freeze one body mentally: the other moves at the relative speed and must cover the **sum of both lengths**. One formula covers trains, cars, and even a man walking alongside.

## 4. Trains: What Distance Does "Crossing" Mean?

The distance a train covers while crossing depends on what it crosses:

| Crossing... | Distance covered |
|---|---|
| Pole / signal / standing man | L(train) |
| Platform / bridge / tunnel | L(train) + L(platform) |
| Another train (either direction) | L₁ + L₂ at relative speed |

Why? "Crossing" starts when the engine reaches the object and ends when the **last carriage** clears it — the tail must travel the object's length plus the train's own.

```mermaid
flowchart LR
  A[Train crosses...] --> B{What object?}
  B -->|Pole or man| C["Distance = L train"]
  B -->|Platform or bridge| D["Distance = L train + L platform"]
  B -->|Another train| E["Distance = L1 + L2, relative speed"]
  C --> F["Time = distance / speed"]
  D --> F
  E --> F
```

### Q: NIMCET 2023 Q74 — Rajdhani at 54 km/h crosses a platform of the same length as the train in 36 s. Duranto, 230 m long, crosses the same platform in 25 s. Find Duranto's speed.

- Rajdhani: 54 km/h = 15 m/s → distance in 36 s = 540 m = L(train) + L(platform) = 2L → **L = 270 m** each.
- Duranto covers 230 + 270 = 500 m in 25 s → speed = 20 m/s = 20 × 18/5 = **72 km/h**. ✓

**Example 8 — two-step:** A 240 m train passes a pole in 12 s. How long to cross a 360 m platform?
- Speed = 240/12 = 20 m/s. Platform crossing = (240 + 360)/20 = **30 s**.

> **Trap:** Forgetting the train's own length is the #1 error — 270/20 or 360/20-style answers are planted in the options. Whenever the object has length (platform, bridge, train), add both lengths.

## 5. Boats & Streams

Let b = boat's speed in still water, s = stream speed. Then **downstream d = b + s**, **upstream u = b − s**. Solving the pair:

- **Boat (still water) = (d + u)/2**
- **Stream = (d − u)/2**

```mermaid
flowchart TD
  A[Boats and streams data] --> B{What is given?}
  B -->|Down and up speeds| C["b = (d+u)/2, s = (d-u)/2"]
  B -->|Boat b and stream s| D["down = b+s, up = b-s"]
  C --> E["Split trip into two D = S x T legs"]
  D --> E
  E --> F["Round-trip average = 2 x down x up / (down+up)"]
```

**Example 9:** A boat rows 20 km/h downstream and 12 km/h upstream → boat = (20 + 12)/2 = **16 km/h**, stream = (20 − 12)/2 = **4 km/h**.

**Example 10 — round trip:** Boat 10 km/h in still water, stream 2 km/h. It goes 48 km downstream and returns. Total time?
- Down: 48/12 = 4 h; up: 48/8 = 6 h → **10 h**.
- Average speed for the trip = 96/10 = 9.6 km/h — note this equals 2 × 12 × 8/(12 + 8), the equal-distance harmonic mean from Section 2. The topics interlock.

> **Remember:** The stream is a "moving walkway": it adds to every downstream speed and subtracts from every upstream speed, including relative speeds between two boats — two boats on the same river have the stream cancel out of their relative speed entirely.

## 6. Climb-and-Slip with a Clock

Same trap as the cat-on-pole (Time & Work notes): the climber reaches the target **during an upward burst** and stops before slipping. With hourly cycles, the question becomes "at what clock time".

### Q: NIMCET 2025 Q76 — a monkey climbs 30 ft at the start of each hour, then slips 20 ft while resting. Starting at 08:00 am, when does it first touch a flag at 120 ft?

Track the height at the start of each hour's climb (net +10 ft per completed hour):

| Time | Height before climb | Peak during climb |
|---|---|---|
| 8 am | 0 | 30 |
| 9 am | 10 | 40 |
| 12 noon | 40 | 70 |
| 4 pm | 80 | 110 |
| 5 pm | 90 | **120 — flag touched at 6 pm** |

- Reserve the final 30 ft: (120 − 30)/10 = 9 hours of net climbing → at 5 pm the monkey is at 90 ft.
- During the next hour's climb it reaches 90 + 30 = 120 ft — first touch at **6:00 pm**. ✓

> **Trap:** 120/10 = 12 hours → "8:00 pm" is the planted bait (it's an actual option). The last slip never happens. Note the key treats the 30 ft climb as taking the full hour: the climb that starts at 5 pm reaches 120 ft at its end, 6 pm. If a variant says the climb happens instantly "at the beginning" of the hour, the touch would be at 5 pm instead — read the wording.

## 7. Heights & Distances Crossover

NIMCET files some trigonometry-flavoured distance questions inside this set. The tool is **tan θ = height/distance**, i.e., distance from the foot = h·cot θ.

### Q: NIMCET 2025 Q66 — two ships on opposite sides of a 100 m lighthouse see its top at 30° and 45°. Distance between the ships?

- Ship 1: distance = 100·cot 30° = 100√3 ≈ 173.2 m.
- Ship 2: distance = 100·cot 45° = 100 m.
- Opposite sides → **add**: 100√3 + 100 ≈ **273 m**. ✓

| θ | 30° | 45° | 60° |
|---|---|---|---|
| tan θ | 1/√3 | 1 | √3 |
| cot θ | √3 | 1 | 1/√3 |

> **Trap:** "Two sides" means opposite sides — add the distances. If both ships were on the **same** side, you'd subtract: 100√3 − 100 ≈ 73 m. Sketch the figure before computing; √3 ≈ 1.732 is worth memorizing (the options 173 vs 273 differ by exactly the second ship's 100 m).

## Shortcut Tricks & Exam Hacks

1. **5/18 and 18/5** are the only conversion constants. Memorize the ladder 18↔5, 36↔10, 54↔15, 72↔20, 90↔25, 108↔30.
2. **Equal distances → 2uv/(u+v)**; the answer is always below the plain average. Equal times → plain average. Three equal legs → 3/(1/u + 1/v + 1/w).
3. **Relative speed:** same direction subtract, opposite add. Meeting/catch-up time = initial gap ÷ relative speed.
4. **Crossing distance:** pole → L; platform → L + P; train → L₁ + L₂. Time = that distance ÷ (relative) speed.
5. **Boats:** still = (down + up)/2, stream = (down − up)/2. Round-trip average = harmonic mean of down and up speeds.
6. **Climb-slip:** reserve the final burst — cycles = ⌈(H − c)/(c − s)⌉, then one more climb. Convert cycles to clock time only at the end.
7. **Speed–time inversion:** speed × 3/4 → time × 4/3; "late by 10 min" → usual time 30 min. Race problems: same time ⇒ distance ratio = speed ratio.
8. **Heights crossover:** distance = h·cot θ; opposite sides add, same side subtract; memorize √3 ≈ 1.732.
9. **Option elimination:** an average-speed answer above the arithmetic mean, or a crossing time computed without the train's length, is almost always the trap option — kill it on sight.

## FAQ — PYQ Patterns

### Q: A train crosses a platform equal to its own length; a second train of known length crosses the same platform — find its speed.
First crossing gives 2L = speed × time, so L is known. Second train covers (its length + L) in its time; convert m/s → km/h with 18/5. Rajdhani 54 km/h, 36 s → L = 270 m; Duranto 500 m in 25 s → 72 km/h. Asked in NIMCET 2023 Q74.

### Q: Two cars leave the same point at different speeds — what's the distance gap after a given time?
Gap = relative speed × time = (80 − 60) × 1.5 = 30 km. No need to compute each distance separately. Asked in NIMCET 2024 Q81.

### Q: A monkey climbs and slips each hour starting at a given clock time — when does it first reach the flag?
Net gain per hour × hours, but reserve the final climb: (120 − 30)/10 = 9 h → 90 ft at 5 pm; the next climb touches 120 ft at 6 pm. The naive 120/10 = 12 h (8 pm) is the trap. Asked in NIMCET 2025 Q76; the per-minute version is NIMCET 2024 Q69 (Time & Work notes).

### Q: Ships on two sides of a lighthouse see elevation angles — find the distance between them.
Distance from foot = h·cot θ for each ship; opposite sides add. 100√3 + 100 ≈ 273 m. This is heights-and-distances machinery inside the TSD set. Asked in NIMCET 2025 Q66.

### Q: A car goes at u and returns at v — what's the average speed?
Equal distances → harmonic mean 2uv/(u+v), never (u+v)/2. E.g., 60 out, 40 back → 48 km/h. This is the standard average-speed pattern across NIMCET, CUET PG and JMI quantitative sections (no separate PYQ in this digest yet).

### Q: Downstream and upstream speeds are given — find the boat and stream speeds.
Boat = (down + up)/2, stream = (down − up)/2; round trips then split into two D = S × T legs. Standard boats-and-streams pattern for all three exams (no separate PYQ in this digest yet).

## Quick Revision Sheet

- D = S × T; km/h × 5/18 = m/s; m/s × 18/5 = km/h.
- Average speed = total D / total T; equal distances → 2uv/(u+v); equal times → (u+v)/2.
- Relative speed: same direction |u − v|; opposite u + v; meet/catch time = gap ÷ relative speed.
- Train crossing: pole → L; platform → L + P; another train → L₁ + L₂ (relative speed).
- Boats: down = b + s, up = b − s; b = (d+u)/2, s = (d−u)/2.
- Climb-slip: cycles = ⌈(H − c)/(c − s)⌉ then one final burst; monkey 30/20 ft, 120 ft flag, 8 am start → 6 pm.
- Same distance ⇒ time ratio = inverse speed ratio; speed 3/4 → time 4/3.
- Heights crossover: distance = h·cot θ; opposite sides add (100√3 + 100 ≈ 273 m); √3 ≈ 1.732.
- Sanity: harmonic mean < arithmetic mean; crossing must include the train's own length.