Heights & distances is trigonometry's word-problem face and an explicitly listed unit in the **revised NIMCET 2026 syllabus**. The digest holds **8 NIMCET PYQs (2022–2026)** — including three in 2025 alone — and every one of them reduces to right triangles with 30°, 45°, 60° angles. **CUET PG excludes trigonometry**; JMI's Class-X syllabus includes basic trig applications, so this note serves NIMCET + JMI. The entire topic runs on two equations, **h = d tan θ** and **d = h cot θ**, plus one killer formula for two-angle problems: **h = d/(cot α − cot β)**. Learn to draw the picture, label the shared side, and eliminate the horizontal distance — that's the whole game.

## 1. Setup: Elevation, Depression, and the Standard Triangles

**Angle of elevation:** observer looks *up* at an object — angle between the horizontal and the line of sight. **Angle of depression:** observer looks *down* from a height. Crucially, the depression from the top equals the elevation from the bottom (alternate angles between parallel horizontals) — so you can always convert a depression into an elevation at ground level.

In a right triangle with vertical height h, horizontal distance d, and elevation θ at the observer:

- **tan θ = h/d** ⇒ h = d tan θ and d = h cot θ.

**The three exam triangles (memorize the side ratios):**

| Triangle | Sides (opp : adj : hyp) | tan | cot |
|---|---|---|---|
| 30° | 1 : √3 : 2 | 1/√3 | √3 |
| 45° | 1 : 1 : √2 | 1 | 1 |
| 60° | √3 : 1 : 2 | √3 | 1/√3 |

```mermaid
flowchart LR
  O["Observer at ground"] -->|"horizontal distance d"| F["Foot of tower"]
  F -->|"vertical height h"| T["Top of tower"]
  O -->|"line of sight,<br/>elevation θ"| T
```

The 45° triangle is your best friend: **height = distance**, no radicals. Whenever a problem gives 45°, immediately set d = h and reduce the unknown count by one.

**Drawing discipline (do this every time):**
1. Vertical segment for the tower/building; horizontal ground line.
2. Mark the foot F, top T, observer position(s).
3. Write each angle at the observer, and convert depressions to elevations.
4. Label the *shared* side (usually d or h) once — it is the elimination target.

> **Trap:** Depression is measured from the **horizontal at the observer's eye**, not from the vertical. A depression of 60° means a steep look-down; students who mark 60° against the tower get cot and tan swapped.

## 2. Single-Triangle Questions

One observer, one right triangle, one equation.

**Example 1 (NIMCET 2025 Q8):** A tower subtends 30° at a ground point. From a second point h metres *above* the first, the depression of the tower's **foot** is 60°. Find the horizontal distance d of the tower from the point.
- The second observation involves the vertical drop h and the horizontal gap d: tan 60° = h/d.
- So d = h/tan 60° = **h cot 60°**.
- (The 30° datum is context for other parts of the setup — the asked quantity needs only the depression triangle. Read *what is asked* before computing everything.)

**Example 2:** A 30 m tower casts an elevation of 30° at a point. Distance = 30 cot 30° = 30√3 m. If the observer walks to where the elevation is 60°, the new distance is 30 cot 60° = 30/√3 = 10√3 m — he walked 30√3 − 10√3 = 20√3 m. This "walk toward the tower" skeleton is the next section's engine.

> **Trick:** cot 30° = √3 ≈ 1.732, cot 45° = 1, cot 60° = 1/√3 ≈ 0.577. Distances from the foot at these three angles are h√3, h, h/√3 — i.e. in ratio **3 : √3 : 1** (multiply through by √3). Ratios like this answer MCQs without algebra.

## 3. Two Angles, Same Side: h = d/(cot α − cot β)

Observer sees the top at angle α from far point A and β from near point B (β > α), with AB = d known. Both triangles share the height h:

- FA = h cot α, FB = h cot β ⇒ d = FA − FB = h(cot α − cot β).
- **h = d/(cot α − cot β)**, and symmetrically d = h(cot α − cot β).

For the standard pair (30°, 60°): cot 30° − cot 60° = √3 − 1/√3 = 2/√3, so **h = (√3/2)d**. For (30°, 45°): h = d/(√3 − 1) = d(√3+1)/2. For (45°, 60°): h = d/(1 − 1/√3) = (d√3)/(√3−1) = d(3+√3)/2.

```mermaid
flowchart TD
  A["Two observations of same top"] --> B{"Observers on same<br/>side of the foot?"}
  B -->|yes| C["d = h(cot α − cot β)<br/>→ h = d/(cot α − cot β)"]
  B -->|"no (foot between them)"| D["d = h(cot α + cot β)<br/>→ h = d/(cot α + cot β)"]
  C --> E["Rationalize with √3 ± 1<br/>conjugates"]
  D --> E
```

**Depression pairs (two buildings):** from the top of a tall building (height H), the depressions of the *bottom* and *top* of a shorter building (height h) across a gap d give:

- Bottom: tan β = H/d (β the larger depression).
- Top: tan α = (H − h)/d (α the smaller depression).
- Subtract: h = d(tan β − tan α), with d = H cot β.

**Example 3 (NIMCET 2025 Q4):** Depressions of the top and bottom of an 8 m building from the top of a multistoried building are 30° and 45°. Find the tall height H and gap d.
- Bottom at 45°: tan 45° = H/d ⇒ **d = H**.
- Top at 30°: tan 30° = (H − 8)/d ⇒ H − 8 = H/√3.
- H(1 − 1/√3) = 8 ⇒ H = (8√3)/(√3 − 1); rationalize: ×(√3+1)/(√3+1) ⇒ H = (8√3(√3+1))/2 = **4(3 + √3) m**, and d = H = **4(3 + √3) m**.

**Example 4 (NIMCET 2026 Q48):** From an 80 m viewpoint, depressions of a flag's top and bottom are 30° and 45°. Find the flag's height.
- Bottom at 45° ⇒ d = 80/tan 45° = 80 m.
- Top at 30°: the flag top sits d tan 30° = 80/√3 *below eye level*, i.e. at height 80 − 80/√3 above ground.
- Flag height = **80(1 − 1/√3) m** ≈ 33.8 m.

> **Trap:** In depression-pair problems the two sight-lines drop by *different* amounts: H to the bottom, H − h to the top. Writing tan 30° = h/d instead of (H − h)/d is the classic error. Always mark the vertical drop each angle actually spans.

> **Trick:** Rationalize once, memorize forever: 1/(√3−1) = (√3+1)/2 and √3/(√3−1) = (3+√3)/2. NIMCET options are always in these rationalized forms — matching the form is half the elimination.

## 4. Opposite Sides and Stacked Objects

**Foot between the observers:** the distances *add*: AB = h cot α + h cot β ⇒ **h = AB/(cot α + cot β)**.

**Example 5 (NIMCET 2023 Q47):** Segment AB = 10 m passes through the foot F of a pillar; the tip subtends tan⁻¹3 at A and tan⁻¹2 at B. Find the height.
- tan at A is 3 ⇒ AF = h/3; tan at B is 2 ⇒ BF = h/2.
- F is *between* A and B (the segment passes through the foot), so AF + BF = 10.
- h/3 + h/2 = 5h/6 = 10 ⇒ **h = 12 m**.

**Stacked objects (one above another):** two aeroplanes on the same vertical line, elevations β (upper) and α (lower) from one ground point. The shared side is the horizontal distance d:

- d = H_upper cot β; H_lower = d tan α = H_upper (tan α/tan β).
- Gap = H_upper − H_lower = H_upper(1 − tan α/tan β).

**Example 6 (NIMCET 2025 Q25):** Upper plane at 4000 m, elevations 60° (upper) and 30° (lower) from one point. Vertical gap?
- d = 4000/tan 60° = 4000/√3.
- Lower height = d tan 30° = (4000/√3)(1/√3) = 4000/3.
- Gap = 4000 − 4000/3 = **8000/3 m**.

> **Remember:** For stacked objects with elevations 60°/30°, the lower object sits at exactly **one-third** the upper height (tan 30°/tan 60° = 1/3), so the gap is 2/3 of the upper height. 4000 × 2/3 = 8000/3 — a one-line MCQ kill.

```mermaid
flowchart TD
  A["Read the problem"] --> B["Draw ground, verticals,<br/>mark all angles"]
  B --> C{"What is shared?"}
  C -->|"Same tower, two<br/>observer positions"| D["Eliminate h:<br/>distances = h cot θ"]
  C -->|"Two objects, one<br/>observer"| E["Eliminate d:<br/>heights = d tan θ"]
  C -->|"Two buildings,<br/>depression pair"| F["d from 45° or larger angle,<br/>then h = d(tan β − tan α)"]
  D --> G["Solve, rationalize, match option"]
  E --> G
  F --> G
```

## 5. Three Collinear Points & Ratio Problems

When three points A, B, C on a line through the foot see the top at angles α < β < γ, their distances are h cot α, h cot β, h cot γ. Segment lengths are differences of cotangents, and the identity

**cot A − cot B = sin(B − A)/(sin A sin B)**

turns those differences into clean sines.

**Example 7 (NIMCET 2022 Q22):** Elevations 30°, 45°, 60° at collinear A, B, C. Find AB : BC.
- Distances: √3h, h, h/√3.
- AB = √3h − h = h(√3 − 1); BC = h − h/√3 = h(√3 − 1)/√3.
- AB : BC = √3 : 1 → **√3 : 1**. (Ratio shortcut: distances 3 : √3 : 1 give AB : BC = (3−√3) : (√3−1) = √3(√3−1) : (√3−1) = √3 : 1.)

**Example 8 (NIMCET 2025 Q27):** Angles α, 2α, 3α at collinear A, B, C. Find AB/BC.
- AB = h(cot α − cot 2α) = h·sin(2α−α)/(sin α sin 2α) = h/sin 2α.
- BC = h(cot 2α − cot 3α) = h·sin α/(sin 2α sin 3α).
- AB/BC = sin 3α/sin α = (3sin α − 4sin³α)/sin α = 3 − 4sin²α = **1 + 2cos 2α**.
- The last step uses cos 2α = 1 − 2sin²α ⇒ 2cos 2α = 2 − 4sin²α.

> **Trick:** cot-differences *always* simplify via sin(B−A)/(sinA sinB). Combined with sin 3α/sin α = 1 + 2cos 2α (from the triple-angle formula), ratio questions collapse to a known identity. Both identities belong on your revision card.

> **Trap:** Don't assume equal spacing means equal angle steps or vice versa — 30/45/60 are equally spaced angles but the distances √3h, h, h/√3 are *not* equally spaced (AB ≠ BC; that's the whole question).

## 6. The 3D Twist: Equal Elevations from a Triangle

**Example 9 (NIMCET 2022 Q50):** The top of a hill has the same elevation α from each vertex A, B, C of a horizontal triangle. Find the hill's height.
- Equal elevation from all three vertices ⇒ the foot of the hill is **equidistant** from A, B, C ⇒ the foot is the **circumcentre**, at distance R (circumradius) from each vertex.
- h = R tan α, and by the sine rule R = a/(2 sin A).
- h = (a/(2 sin A)) tan α = **(1/2) a tan α cosec A**.

This is the one heights-&-distances PYQ that merges with properties of triangles — equal angles means equal distances means circumcentre. (Equal *angles of elevation* ≠ incentre; incentre is equidistant from the *sides*.)

> **Remember:** Equidistant from three points → circumcentre → R = a/(2 sin A) = abc/(4Δ). This bridge between topics is exactly the kind of cross-link NIMCET rewards.

## Shortcut Tricks & Exam Hacks

1. **45° ⇒ height = distance.** Substitute d = h immediately; one variable gone (2025 Q4, 2026 Q48 both start here).
2. **Distances at 30/45/60 are h√3, h, h/√3 — ratio 3 : √3 : 1.** Ratio MCQs need no algebra.
3. **Two-angle formula:** same side h = d/(cot α − cot β); opposite sides h = d/(cot α + cot β). For 30°/60° same-side, h = (√3/2)d.
4. **Depression pair:** d from the larger depression (usually 45°), then object height = d(tan β − tan α) or H − d tan α.
5. **Stacked 60°/30°:** lower height = upper/3, gap = 2·upper/3. Instant answer for aeroplane problems.
6. **cot A − cot B = sin(B−A)/(sinA sinB)** — the ratio-problem workhorse.
7. **sin 3α/sin α = 3 − 4sin²α = 1 + 2cos 2α** — recognize the option form.
8. **Rationalized forms to know:** 1/(√3−1) = (√3+1)/2; (8√3)/(√3−1) = 4(3+√3); 80(1−1/√3) ≈ 33.8.
9. **Equal elevations from polygon vertices ⇒ foot at circumcentre**, h = R tan α.
10. **Sanity-check magnitudes:** bigger elevation ⇒ closer observer; the object between two sight-lines must be shorter than the viewpoint. An option taller than the observer's building is dead on arrival.
11. **Answer-form scanning:** options like "h cot 60°" vs "h tan 60°" differ by a factor of 3 — decide tan vs cot by asking "is the answer bigger or smaller than h?" (60° depression ⇒ d < h ⇒ cot).

## FAQ — PYQ Patterns

### Q: Three collinear points see a tower at 30°, 45°, 60° — what is AB : BC?
Distances h√3, h, h/√3 give AB = h(√3−1), BC = h(√3−1)/√3, ratio √3 : 1. NIMCET 2022 Q22.

### Q: Equal elevation α from all vertices of a triangle — how do I find the hill's height?
Foot is the circumcentre: h = R tan α = (1/2)a tan α cosec A. NIMCET 2022 Q50.

### Q: A 10 m segment passes through a pillar's foot; tip elevations are tan⁻¹3 and tan⁻¹2 at its ends. Height?
Opposite sides: h/3 + h/2 = 10 ⇒ h = 12 m. NIMCET 2023 Q47.

### Q: Depressions of an 8 m building's top and bottom are 30° and 45° from a taller building. Find its height and the gap.
45° gives d = H; 30° gives H − 8 = H/√3 ⇒ H = d = 4(3+√3) m. NIMCET 2025 Q4.

### Q: From h metres above a point, the depression of a tower's foot is 60° — horizontal distance?
tan 60° = h/d ⇒ d = h cot 60°. Read what's asked; the 30° elevation is extra information. NIMCET 2025 Q8.

### Q: Two aeroplanes vertically aligned at 60° and 30° elevations, upper at 4000 m — the gap?
d = 4000/√3, lower = 4000/3, gap = 8000/3 m. Remember the 1/3 rule for 60°/30° stacks. NIMCET 2025 Q25.

### Q: Collinear points see angles α, 2α, 3α — what is AB/BC?
cot-difference identity gives AB = h/sin 2α, BC = h sin α/(sin 2α sin 3α); ratio sin 3α/sin α = 1 + 2cos 2α. NIMCET 2025 Q27.

### Q: From 80 m up, a flag's top and bottom have depressions 30° and 45° — flag height?
d = 80; flag top at 80 − 80 tan 30° ⇒ height 80(1 − 1/√3) m. NIMCET 2026 Q48.

## Quick Revision Sheet

- tan θ = h/d; h = d tan θ; d = h cot θ. Depression from top = elevation from bottom.
- 30°: opp:adj:hyp = 1:√3:2; 45°: 1:1:√2; 60°: √3:1:2.
- tan 30° = 1/√3, tan 45° = 1, tan 60° = √3; cot values reversed.
- Distances from foot at 30/45/60: √3h, h, h/√3 (ratio 3 : √3 : 1).
- Same-side two angles: h = d/(cot α − cot β); opposite sides: h = d/(cot α + cot β).
- 30°/60° same side: h = (√3/2)d; 30°/45°: h = d(√3+1)/2.
- Depression pair from height H: d = H cot β (larger angle), object h = H − d tan α.
- Stacked objects, elevations 60°/30°: lower = upper/3, gap = 2·upper/3.
- cot A − cot B = sin(B−A)/(sin A sin B).
- sin 3α/sin α = 3 − 4sin²α = 1 + 2cos 2α.
- Equal elevations from triangle vertices ⇒ circumcentre foot; h = R tan α, R = a/(2 sin A).
- 1/(√3−1) = (√3+1)/2; √3/(√3−1) = (3+√3)/2.
- Bigger elevation ⇒ nearer foot; check option magnitudes before computing.
- Scope: NIMCET 2026 explicit unit + JMI Class-X applications; CUET PG excludes it.