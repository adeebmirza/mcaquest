Statement-and-assumption is the "thinking and decision making" core of the reasoning section: the digest carries **7 NIMCET questions and 3 CUET PG questions**, and the family is broader than its name. In these papers it appears as courses of action (NIMCET 2022, 2026), cause-and-effect classification (NIMCET 2025), assertion–reason items (CUET 2026), data sufficiency (NIMCET 2024), definition matching (NIMCET 2025) and passage-conclusion deduction (NIMCET 2026). What unites them is one discipline: **accept only what the statement forces — nothing you merely believe, and nothing the statement already says**. This note teaches the assumption test itself, then every examined variant with its full past-year working.

## 1. What Counts as an Assumption — Necessary and Unstated

An assumption is an **unstated premise** the speaker must be taking for granted. Two tests decide validity:

- **Necessity (the negation test):** negate the candidate assumption. If the statement collapses or becomes pointless, the assumption is necessary ⇒ valid. If the statement survives the negation comfortably, it was never assumed ⇒ invalid.
- **Unstated-ness:** an assumption cannot be a restatement of the sentence itself, and it cannot be a far-fetched consequence. It sits *behind* the statement, not *in* it or *beyond* it.

**Practice example (constructed, not a PYQ):** Statement: "Buy our coaching package — it will help you crack NIMCET." Candidate assumptions: (I) Coaching can improve one's chances of cracking NIMCET. (II) Every student who buys the package will get a rank under 100.

- Negate I: "coaching cannot help at all" — the advertisement becomes pointless ⇒ I is necessary ⇒ **valid**.
- II contains the extreme word *every* plus a specific guarantee the ad never implies; negating it doesn't hurt the statement ⇒ **invalid**.

> **Trap:** Extreme words — **all, every, only, never, always, must, best** — usually mark an invalid assumption. Statements are modest; assumptions that over-promise are traps. Prefer candidates with soft quantifiers (some, can, may, generally).

Three more filters examiners rely on:

1. **Relevance:** the assumption must connect to the statement's actual subject, not an adjacent topic.
2. **No personal opinion:** what *you* think should happen is never an assumption of what the speaker said.
3. **Advertisements/appeals assume response:** a notice assumes people will read it; an appeal assumes some will respond; a warning assumes the danger is real. These are the standard "valid" patterns.

```mermaid
flowchart TD
  A["Candidate assumption"] --> B{"Already stated in the sentence?"}
  B -->|yes| X["Invalid: restatement"]
  B -->|no| C{"Negate it: does the statement collapse?"}
  C -->|no| X2["Invalid: not necessary"]
  C -->|yes| D{"Extreme words or off-topic?"}
  D -->|yes| X3["Invalid: overreach"]
  D -->|no| E["Valid assumption"]
```

## 2. Courses of Action — Does the Step Solve the Problem?

A course of action is a **practical, relevant step** that addresses the problem in the statement. Judge each proposed action on three questions: Does it target the stated problem? Is it administratively/practically feasible? Is it proportionate (not extreme)? Multiple actions can follow simultaneously — clearing, punishing and preventing are complementary, not competing.

**Worked example (NIMCET 2022 Q79):** Shops have extended onto the footpath. Actions: I. Task force to clear encroachments. II. Hefty penalty on the shop owners. III. Monitoring system so encroachments don't recur.

- I removes the present problem ✓. II deters the offenders ✓. III prevents recurrence ✓. All three are practical municipal steps aimed at the same problem. Answer: **All I, II and III follow**.

**Worked example (NIMCET 2022 Q80):** Sharp rise in disease patients in a city. Actions: I. Municipal corporation takes immediate action. II. Raise the problem in UNESCO. III. Equip hospitals properly for treatment.

- I: immediate civic response to a civic health surge ✓. III: treatment capacity directly addresses the patients ✓. II: UNESCO is an education/science/culture body — wrong forum, no direct effect on the city's outbreak ✗. Answer: **I and III follow**.

**Worked example (NIMCET 2026 Q53):** "Indian children are very talented but are weak in Science and Mathematics." I. Teaching and textbooks are not available in mother language. II. Education based on experiments in both subjects is lacking.

Note the wording quirk: both "courses" are phrased as *diagnoses*, not actions. The keyed logic: talent coexisting with weakness points to a **teaching-method deficiency**, so the experiment-based-education gap (II) is the relevant, actionable diagnosis; the mother-tongue claim (I) is an unsupported general assertion that doesn't follow from the statement. Answer: **Only II follows**. The transferable rule: pick the option that addresses the *specific gap named* (weakness in Science/Maths despite talent), not a generic complaint.

> **Remember:** An action addressing a *different* problem (however noble), an action beyond the authority in the statement, or an action that is mere re-description of the problem does not follow. "Raise it in UNESCO" is the canonical irrelevant-forum trap.

## 3. Cause and Effect — Classify the Pair

Two statements are given; decide their causal relationship. The five standard options and their tests:

| Option | When it's right |
|---|---|
| I is cause, II is effect | I plausibly produces II, same context, correct time order |
| II is cause, I is effect | reverse of the above |
| Both independent causes | each triggers its own separate effect, no link between them |
| Both effects of independent causes | each is clearly an *outcome* of its own separate machinery |
| Both effects of a common cause | one shared event explains both |

**Worked example (NIMCET 2025 Q75):** I. The meteorological department predicts deficient rainfall this monsoon. II. The government revises GDP growth estimates downwards.

- A forecast is the **output** of meteorological data and models; a GDP revision is the **output** of economic estimates. Each statement is an effect of its own independent process.
- Could I cause II? A rainfall *prediction* isn't the stated reason for the revision, and the statements give no connecting evidence — assuming a link imports outside knowledge. Answer: **Both statements are effects of independent causes**.

Decision routine: (1) Is either statement an *action/event* (cause-like) or an *announcement/outcome* (effect-like)? (2) If both are outcomes, ask whether one shared cause is *stated or strongly implied* — if not, choose independent causes. Predictions, revisions, statistics and reports are almost always effects.

```mermaid
flowchart TD
  A["Two statements"] --> B{"Are both outcomes or reports?"}
  B -->|no| C{"Does one plausibly produce the other?"}
  C -->|yes| D["Cause-effect pair, check time order"]
  C -->|no| E["Independent causes"]
  B -->|yes| F{"One common cause stated or implied?"}
  F -->|yes| G["Effects of a common cause"]
  F -->|no| H["Effects of independent causes"]
```

## 4. Assertion–Reason (CUET's Favourite Format)

Two statements: Assertion (A) and Reason (R). The four options are fixed — memorize their meaning:

| Option | Meaning |
|---|---|
| (a) | A true, R true, R **correctly explains** A |
| (b) | A true, R true, R does **not** explain A |
| (c) | A true, R **false** |
| (d) | A false, R true |

Procedure: **fact-check A and R independently first** (general science knowledge is allowed here — unlike syllogisms), and only if both survive, test the explanation link by asking "A *because* R — does that sentence make sense?"

**Worked example (CUET 2026 Q9):** A: Leaves of plants are green. R: Plants contain chromoplast, the green pigment.

A is true. R is **false**: the green pigment is **chlorophyll**; chromoplasts carry yellow/orange/red pigments. Answer: **(A) is correct but (R) is not correct**. One vocabulary word decides the item — fact-checking R first would have saved even more time.

**Worked example (CUET 2026 Q10):** A: Copper is used to make electrical wires. R: Copper has very low electrical resistance.

Both true; "copper is used for wires *because* it has low resistance" is exactly the engineering reason. Answer: **Both correct and R is the correct explanation of A**.

**Worked example (CUET 2026 Q11):** A: Lightning's sound is heard after the flash is seen. R: The velocity of light is greater than that of sound.

Both true (light ≈ 3 × 10⁸ m/s vs sound ≈ 340 m/s), and the speed difference is precisely why the flash arrives first. Answer: **Both correct and R explains A**.

> **Trick:** The (b)-vs-(a) decision is the "because test": insert *because* between A and R. If the sentence is the actual causal story, choose (a); if R is merely another true fact about the same subject, choose (b). And never skip fact-checking — CUET hides a wrong pigment/term inside an innocent-looking R.

## 5. Data Sufficiency — Answerability, Not the Answer

The question asks whether the data **suffices**, using two statements. The four option meanings (wording varies; learn the logic, not the letter):

| Verdict | Meaning |
|---|---|
| One alone | exactly one statement suffices, the other doesn't |
| Both together | neither alone suffices, but jointly they do |
| Either alone | each statement independently suffices |
| Neither | even together they fail |

Routine: test statement I alone → test II alone → only if both fail, test the combination. Stop at the first success that matches an option.

**Worked example (NIMCET 2024 Q74):** What is x² + y²? Statement I: xy = 5. Statement II: x + y = 10.

- I alone: xy = 5 allows (1,5), (5,1), (√5,√5)… giving different x² + y² values ⇒ insufficient.
- II alone: x + y = 10 allows (5,5) ⇒ 50, or (1,9) ⇒ 82 ⇒ insufficient.
- Together: **x² + y² = (x + y)² − 2xy = 100 − 10 = 90** — unique ⇒ sufficient.

Answer: **both statements together are needed** (the keyed option). The identity x² + y² = (x + y)² − 2xy is the entire question — data sufficiency in this exam is often a disguised algebra-identity check.

> **Trap:** Don't solve for x and y individually — sufficiency needs a **unique value of the asked expression**, not unique variables. (x, y) = (1, 9) and (9, 1) are different pairs but give the same x² + y²; that's still sufficient.

## 6. Definition Matching and Passage Conclusions

**Definition matching (NIMCET 2025 Q78):** Definition: an informal gathering = a group getting together in a **casual, relaxed** manner. Options: coincidental restaurant run-ins; coworkers spontaneously going for a quick drink after promotion news; 25 invitations to a bridal shower; a book club meeting every first Thursday.

Extract the definition's **necessary features**: group + casual + relaxed (i.e., unplanned). The bridal shower (invitations) and book club (fixed schedule) are *organized* ✗; the restaurant encounters are *coincidental*, not a gathering ✗; the spontaneous drinks hit every feature ⇒ **Jeremy and coworkers** is the best example. Method: convert the definition into a checklist and score each option against it — answer *solely* from the definition, not from what "feels informal".

**Passage conclusion (NIMCET 2026 Q65):** the CoSS paragraph says gig workers need 90 days with one aggregator (120 across multiple) for social security; states notify their own rules "taking cue from central ones"; workdays are cumulative across platforms.

Test each option against the text:

- "All gig workers automatically eligible" ✗ — the 90/120-day threshold contradicts *automatically*.
- "120 days in each platform" ✗ — days are **cumulative**, not per-platform.
- "Blinkit/Flipkart-style aggregators not covered" ✗ — the passage excludes nobody; same-model platforms fall under the same definition.
- "The Code on Social Security is given by the central government" ✓ — states take cue from **central** rules, so the Code is central. Answer: **the central-government option**.

> **Remember:** In passage-conclusion items, three options usually contradict a specific number or word in the text (automatic vs threshold, per-platform vs cumulative). Hunt for the contradiction — elimination is faster than construction.

## Shortcut Tricks & Exam Hacks

1. **Negation test for assumptions:** negate the candidate; if the statement still stands, the assumption was never needed.
2. **Extreme-word filter:** all/every/only/never/always in a candidate ⇒ almost always invalid. Soft words (some, can, may) survive.
3. **Restatements are not assumptions;** far-fetched consequences are not assumptions. The valid one sits quietly behind the statement.
4. **Appeals/notices assume response and readership** — the standard valid pattern for advertisement statements.
5. **Courses of action:** relevant + practical + proportionate. Clearing, penalizing and preventing can all follow together; wrong-forum actions (UNESCO for a city outbreak) never do.
6. **Cause-effect:** reports, forecasts, revisions and statistics are effects. No stated link ⇒ independent causes, not a speculative chain.
7. **Assertion–reason:** fact-check both statements first (chromoplast ≠ chlorophyll!), then the "A because R" test separates option (a) from (b).
8. **Data sufficiency:** test I alone, II alone, then jointly — in that order; a unique value of the *expression* suffices, not unique variables. Memorize x² + y² = (x + y)² − 2xy.
9. **Definition matching:** checklist the definition's features; score options; ignore real-world vibes.
10. **Passage conclusions:** eliminate options contradicting a number or qualifier in the text; the survivor quotes the passage's own logic.
11. **Never import outside knowledge** except in assertion–reason fact-checks; everywhere else the statement is the whole universe.
12. **Time allocation:** these are 30–45 second questions once the format is recognized. Identify the format first — the option wording tells you which machine to run.

## FAQ — PYQ Patterns

### Q: Footpath encroachment — can clearing, penalty and monitoring all follow?
Yes: each is practical, relevant and proportionate, and they target removal, deterrence and prevention respectively ⇒ All I, II and III follow. NIMCET 2022.

### Q: Disease surge — which civic actions follow?
Immediate municipal action and equipping hospitals address the problem; raising it in UNESCO is the wrong forum ⇒ I and III only. NIMCET 2022.

### Q: Talented children weak in Science/Maths — which diagnosis follows?
The experiment-based-teaching gap addresses the specific weakness; the mother-tongue claim is an unsupported assertion ⇒ Only II. (Options are phrased as causes — a wording quirk of the 2026 paper.) NIMCET 2026.

### Q: Rainfall forecast and GDP revision — what causal relation?
Both are outputs of separate processes (weather models, economic estimates) with no stated link ⇒ effects of independent causes. NIMCET 2025.

### Q: Leaves green because of chromoplast — assertion–reason verdict?
A true, R false: chlorophyll is the green pigment; chromoplasts carry yellow/orange/red ⇒ option (c). CUET 2026.

### Q: Copper wires and low resistance — verdict?
Both true and R is the actual reason ⇒ option (a). Same verdict for lightning flash-before-thunder via light's greater speed. CUET 2026.

### Q: Find x² + y² given xy = 5 and x + y = 10 — sufficiency?
Neither alone fixes the value; together (x + y)² − 2xy = 90 ⇒ both statements together needed. NIMCET 2024.

### Q: Which situation best fits "informal gathering"?
Checklist casual + relaxed + group: the spontaneous post-promotion drinks qualify; invitations, fixed schedules and coincidences don't. NIMCET 2025.

### Q: Gig-worker passage — which conclusion is deducible?
Eliminate: eligibility isn't automatic (90/120 days), days are cumulative (not per-platform), similar aggregators aren't excluded; states copying central rules ⇒ the Code is central. NIMCET 2026.

### Q: How do I test a classic statement–assumption item quickly?
Negate the candidate: if the statement collapses, it's necessary; check it isn't a restatement and contains no extreme words. (Core method; the digest's papers test it through the variant formats above.)

## Quick Revision Sheet

- Assumption = unstated + necessary; negation test decides necessity.
- Extreme words (all, only, every, never) ⇒ usually invalid; restatements ⇒ invalid.
- Appeals assume readership and response.
- Course of action: relevant, practical, proportionate; several complementary actions can all follow; wrong forum ⇒ never.
- Forecasts/reports/revisions are effects; no stated link ⇒ independent causes.
- Assertion–reason: truth-check A and R first; then "A because R" separates (a) from (b). Chlorophyll green, chromoplast yellow/orange/red; light 3 × 10⁸ m/s ≫ sound 340 m/s.
- Data sufficiency order: I alone → II alone → together; unique expression value suffices.
- x² + y² = (x + y)² − 2xy; (x − y)² = (x + y)² − 4xy.
- Definition matching: feature checklist, score every option, definition only.
- Passage conclusions: kill options contradicting numbers/qualifiers; survivor must be text-supported.
- Recognize the format from the options, run its machine, move on in under a minute.