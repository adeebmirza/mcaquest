Spotting errors is NIMCET's grammar quality-control question: you are shown a sentence (often split into parts) and must find the one grammatically broken piece — or confidently declare "No error". Our digest holds **7 NIMCET PYQs (2022, 2024, 2025, 2026)**, and the same grammar is recycled in NIMCET's fill-in-blanks and JMI's 10% English section; CUET PG has no English. The tested errors cluster tightly: **subject–verb agreement, verb form (stative verbs, lay/lie), tense sequence, and prepositions**. This note teaches the scan order that finds errors fast, dissects every PYQ, and covers the standard pronoun/modifier traps so nothing in the exam hall surprises you.

## 1. The Scan Order: Verb → Pronoun → Modifier

Reading a sentence "to see if it sounds wrong" is slow and unreliable — exam sentences are engineered to *sound* fine. Instead, run a fixed checklist in order of error frequency:

1. **Verb first.** Find the main verb. Does it agree with the true subject? Is the tense consistent with the time signals? Is a stative verb wrongly in -ing form?
2. **Pronoun next.** Does every pronoun have a clear antecedent of matching number/gender? Is the case right (I vs me, who vs whom)?
3. **Modifier and preposition last.** Is each modifier next to what it modifies? Is every preposition the fixed collocation? Articles by sound?

Most NIMCET errors die at step 1 — five of the seven PYQs are verb or preposition errors.

```mermaid
flowchart TD
  A[Read sentence once] --> B[Locate main verb]
  B --> C{Agrees with true subject?<br/>Tense fits signals?}
  C -->|No| D[Error found: verb part]
  C -->|Yes| E{Pronouns: antecedent,<br/>number, case OK?}
  E -->|No| F[Error found: pronoun part]
  E -->|Yes| G{Modifiers placed right?<br/>Preposition collocation?}
  G -->|No| H[Error found: that part]
  G -->|Yes| I[Check articles, parallelism]
  I --> J{Still nothing broken?}
  J -->|Yes| K[Choose No Error]
```

> **Trick:** When the sentence is split into parts (A/B/C/D), the error is inside exactly one part. Test each part against its rule in isolation — you never need to "feel" the whole sentence.

> **Trap:** "No error" is a real option, not a fallback. NIMCET 2022 Q111 keyed **No error** — students who assume every question must contain a mistake lose the mark. Only pick an error you can *name the rule for*.

## 2. Subject–Verb Agreement Errors

This is the richest error family. The full four-sentence question **NIMCET 2026 Q111** is a complete syllabus in itself — let's audit all four sentences.

**Sentence I:** "Neither the principal investigator nor the associates **was** available for comment."
Rule: with *neither…nor*, the verb agrees with the **nearer** subject. Nearer = *associates* (plural) → needs **were**. ✗ Error.

**Sentence II:** "A series of workshops on research ethics **are** scheduled for next month."
Rule: the head noun is *series* (singular here — "a series"), not *workshops*. Cross out the of-phrase → "A series … **is** scheduled." ✗ Error.

**Sentence III:** "The majority of the manuscript **has** been revised."
Rule: *majority of* + a **singular/uncountable** thing (one manuscript) → singular verb. **Has** is correct. ✓

**Sentence IV:** "Each of the participants **were** given an informed consent form."
Rule: *each of* + plural noun → **singular** verb. Needs **was**. ✗ Error.

Answer: **III only**. Three rules, one question.

**The agreement rulebook (memorize as a table):**

| Subject pattern | Verb | Example |
|---|---|---|
| each / every / one of + plural noun | singular | Each of the boys **was** present |
| a series / a kind / a type of + plural | singular | A series of lectures **is** planned |
| majority of + singular mass | singular | The majority of the work **is** done |
| majority of + plural count | plural | The majority of students **are** here |
| neither A nor B / either A or B | matches B (nearer) | Neither he nor they **were** told |
| X along with / as well as Y | matches X | The CEO, as well as the clerks, **is** liable |
| X and Y (two things) | plural | The man and the dog **were** fleeing |
| X and Y (one idea: bread and butter) | singular | Slow and steady **wins** the race |

```mermaid
flowchart TD
  A[Underline the subject] --> B{Each, Every, One of?}
  B -->|Yes| C[Singular verb]
  B -->|No| D{Neither-nor / Either-or?}
  D -->|Yes| E[Match nearer subject]
  D -->|No| F{Series, kind, majority<br/>as head noun?}
  F -->|Yes| G[Match the head noun,<br/>not the of-phrase]
  F -->|No| H{Comma phrase: along with,<br/>as well as?}
  H -->|Yes| I[Delete it, match main subject]
  H -->|No| J{And joins two things?}
  J -->|Yes| K[Plural verb]
  J -->|No| L[Match subject number]
```

> **Remember:** The noun closest to the verb is usually the *bait*. Strip the sentence to its skeleton — subject head + verb — before judging. "A series ~~of workshops on research ethics~~ **is** scheduled."

## 3. Verb-Form Errors: Stative Verbs and lay/lie

**Stative verbs** describe states, not actions: *understand, know, believe, own, belong, seem, love, hate, remember, contain, cost*. They are **not used in progressive (-ing) forms** in standard exam grammar.

**Worked example (NIMCET 2025 Q112):** find the incorrect sentence.
- "Their understanding of the problem was incorrect." — *understanding* here is a noun (gerund). Fine.
- "They **are understanding** the problem." — *understand* is stative; progressive is ungrammatical. ✗ **This is the answer.** Correct form: "They understand the problem."
- "It's been raining since morning." — *rain* is dynamic; perfect continuous with *since* is fine.
- "It has clear ideas." — odd meaning, but grammatically formed. Not the keyed error.

> **Trap:** Some verbs are stative in one sense and dynamic in another: "I **think** it's right" (opinion, stative) vs "I **am thinking** about it" (mental activity, dynamic). Exam sentences use the stative sense — *understand, know, believe* never take -ing there.

**The lay/lie minefield (NIMCET 2025 Q113):** two verbs whose forms overlap.

| Verb | Meaning | Present | Past | Past participle | Takes an object? |
|---|---|---|---|---|---|
| lay | to put/place something | lay(s) | laid | laid | YES (transitive) |
| lie | to recline | lie(s) | lay | lain | NO (intransitive) |

Audit the four options of NIMCET 2025 Q113:
- "She is **laying** down for a nap." — reclining needs *lie* → should be "lying down". ✗
- "She **lays** on the bed every night." — again reclining → "lies on the bed". ✗
- "She has **lain** the keys on the counter." — placing keys needs *lay*'s participle → "has **laid** the keys". ✗
- "She **laid** the book on the table." — transitive *lay*, past tense, object *the book*. ✓ **Answer.**

> **Trick:** Ask "is there an object being placed?" Book/keys/bricks → lay-laid-laid. A person resting → lie-lay-lain. The confusion exists because *lie*'s past tense is spelled *lay* — memorize the two rows as songs: "lay-laid-laid (things)", "lie-lay-lain (people)".

Same-family pairs worth knowing: **rise–rose–risen** (no object) vs **raise–raised–raised** (object); **sit–sat–sat** vs **set–set–set**.

## 4. Tense-Sequence Errors

When a sentence contains two events, their tenses must place them correctly on the timeline. The exam's favourite structure: **two past events → earlier one gets past perfect (had + V3), later one gets simple past.**

**Worked example (NIMCET 2026 Q116):** choose the sentence that correctly sequences past events.
- "The curator **replaces** the exhibit after it **deteriorated**." — present + past: incoherent. ✗
- "The curator **replaced** the exhibit after it **has deteriorated**." — past + present perfect: the present perfect cannot sit inside a finished past story. ✗
- "The curator **replaced** the exhibit after it **had deteriorated**." — deterioration (earlier) = had + V3; replacement (later) = simple past. ✓ **Answer.**
- "The curator **replaces** … after it **had deteriorated**." — present main verb with past perfect: mismatch. ✗

```mermaid
flowchart LR
  A["Event 1: deteriorated<br/>(earlier) → had + V3"] --> B["Event 2: replaced<br/>(later) → simple past"]
  B --> C["Narrator's now<br/>(present tense forbidden<br/>inside this past story)"]
```

**Companion rules the same pattern tests:**
- *Since* + point in time forces a perfect tense in the main clause: "It **has been raining** since morning" — never "it is raining since morning".
- *Before/after* clauses: "The train **had left** before I **reached**." Don't put both verbs in past perfect.
- Reported speech after a past reporting verb backshifts: "He said he **was** glad" (see the Sentence Improvement note for the full table).
- Conditional consistency: if + past perfect → would have + V3; if + simple past → would + V1.

> **Remember:** Present perfect (*has deteriorated*) connects past to **now**. The moment the sentence's frame is finished past (*replaced*), any linked earlier event must be **had + V3**, not *has + V3*.

## 5. Preposition Errors

Preposition errors are collocation violations — the verb/adjective demands a fixed partner. Two PYQs, two styles.

**Style 1 — pick the correct sentence (NIMCET 2024 Q118):**
- "I prefer coffee **over** tea." — *prefer…over* is an accepted construction (classic form is *prefer…to*). ✓ **Answer.**
- "He is interested **on** learning…" → interested **in**. ✗
- "They were surprised **of** the announcement…" → surprised **at** (or by). ✗
- "She arrived **to** the party…" → arrived **at** (a venue) / **in** (a city). Never *arrive to*. ✗

**Style 2 — locate the broken part (NIMCET 2025 Q114):** "The statue of Christ the Redeemer is located **on Rio de Janeiro**, the largest city of Brazil." Cities take **in** → the error is the part "on Rio de Janeiro". The other three parts are clean.

**The must-know collocation table:**

| Word | Correct preposition | Wrong forms exams offer |
|---|---|---|
| interested | in | on, for |
| surprised | at / by | of, on |
| arrive | at (place) / in (city) | to |
| prefer | to / over | than, over-when-compared-with |
| located | in (city/country) | on, at-for-cities |
| conform | to | with-as-first-choice |
| afraid | of | from, with |
| married | to | with |
| senior / junior / superior | to | than |
| good | at | in |
| prevent / abstain / refrain | from | to |
| insist / depend / rely | on | of, upon-misplaced |
| angry | with (person) / at (thing) | on |

> **Trick:** *On* is for surfaces and campuses/streets ("on the campus", "on MG Road"); *in* is for enclosed areas — cities, countries, rooms. A statue stands **in** a city, **on** a hill.

> **Trap:** "Prefer coffee **than** tea" is always wrong; the examinable pair is *prefer to* (traditional) and *prefer over* (accepted, keyed correct in NIMCET 2024). Do not "correct" a valid option just because you learned a different valid form.

## 6. Subjunctive Mood and the "No Error" Decision

**Worked example (NIMCET 2022 Q111):** "If I were him / I would teach / him a lesson / No error."
- "If I **were** him" — hypothetical *if*-clauses take the subjunctive **were** for all persons (If I were, if he were). Traditional grammars prefer "If I were **he**" (predicate nominative), but **were him** is accepted in modern usage — and the exam keyed it so.
- "I would teach him a lesson" — correct second-conditional main clause: would + V1.
- Answer: **No error.**

**The conditional ladder (know all three rungs):**

| Type | If-clause | Main clause | Meaning |
|---|---|---|---|
| First (real future) | if + simple present | will + V1 | If it rains, I will stay |
| Second (unreal present) | if + simple past / were | would + V1 | If I were rich, I would travel |
| Third (unreal past) | if + had + V3 | would have + V3 | If I had known, I would have come |

**When to choose "No error":** you have run the full scan (verb → pronoun → modifier → preposition → article) and can name **no** broken rule. A sentence sounding formal or old-fashioned is not an error. Subjunctive *were*, "It is I", and "between you and me" are all *correct* — exams bait you into "fixing" them.

> **Trap:** Mixed conditionals ("If I were him, I would have taught…") are sometimes valid in real English but exam items keep the ladder pure. Match the rung: *were* pairs with *would + V1*; *had + V3* pairs with *would have + V3*.

## 7. Pronoun, Modifier and Article Errors (Standard Patterns)

These families haven't appeared in our NIMCET digest yet, but they are the standard next tier of error-spotting items in this exam class — worth 10 minutes of prep. No PYQ claims here; these are practice patterns.

**Pronoun errors:**
- **Case:** "Between you and **I**" ✗ → *between you and **me*** (object of preposition). "Him and me went" ✗ → *He and I went*.
- **Antecedent number:** "Every student must bring **their** own pen" — exams traditionally key *his or her*; "Each of the girls submitted **their** form" ✗ → *her* form.
- **Who vs whom:** who = subject ("the man **who** called"), whom = object ("the man **whom** I called"). Test: replace with he/him — *him* → whom.
- **Reflexives:** "Myself Adeeb" ✗ — a reflexive cannot be a subject; "I am Adeeb" ✓.

**Modifier errors:**
- **Misplaced:** "She served sandwiches to the children **on paper plates**" — reads as if children sit on plates → "She served the children sandwiches on paper plates."
- **Dangling:** "**Walking down the road**, the temple came into view" — the temple wasn't walking → "Walking down the road, **we** saw the temple." Rule: an opening -ing phrase must modify the sentence's subject.
- **Double comparison / double negative:** "more better", "most fastest", "can't hardly" — all ✗. One comparative marker only.

**Article and redundancy errors:**
- "He is **an** university student" ✗ → *a* (sound rule). "She is **the** M.A." when non-specific ✗ → *an M.A.*
- Redundancy: "return **back**", "repeat **again**", "discuss **about**", "enter **into** (a room)", "cope **up with**" — the extra word is the error. *Discuss* and *enter* are transitive; *cope with* needs no *up*.

> **Remember:** For dangling modifiers, read only the opening phrase + the first noun after the comma. If that noun can't perform the phrase's action, the sentence is broken — a five-second test.

## Shortcut Tricks & Exam Hacks

1. **Scan in fixed order: verb → pronoun → modifier/preposition.** Five of seven digest PYQs were verb or preposition errors — check those first.
2. **Skeleton test for agreement:** delete of-phrases and comma-phrases; what remains must agree. "A series ~~of workshops~~ **is**…"
3. **Each/every/one of = singular, always.** The plural noun after *of* is bait (NIMCET 2026 Q111-IV).
4. **Neither-nor: cover everything before "nor"** and agree with what's left.
5. **-ing on a stative verb = instant error.** Understand/know/believe/own/seem never take progressive in exam grammar (NIMCET 2025 Q112).
6. **lay/lie in one breath:** lay-laid-laid takes an object; lie-lay-lain never does. If you can point at the thing being placed, use lay's forms.
7. **Two past events: older = had + V3, newer = V2.** *Has + V3* inside a finished past narrative is always the error (NIMCET 2026 Q116).
8. **Preposition audit is pure memory:** interested-in, surprised-at, arrive-at/in, in-a-city, prefer-to/over. If the collocation table says it, mark it — don't debate.
9. **"No error" needs courage, not luck.** Pick it only after the full scan finds no nameable rule violation; subjunctive *were* and formal pronoun cases are not errors (NIMCET 2022 Q111).
10. **Multi-sentence items (I–IV):** audit each sentence independently and write ✓/✗ next to it before looking at options — the options then just confirm your tally.

## FAQ — PYQ Patterns

### Q: Four sentences, "which demonstrate correct subject–verb agreement?" — how do I audit them fast?
Apply one rule per sentence: neither-nor → nearer subject (I needs *were*); a series of → singular (II needs *is*); majority of a single mass → singular (III's *has* is correct); each of → singular (IV needs *was*). Answer: III only. NIMCET 2026 Q111.

### Q: "They are understanding the problem" — why is this the incorrect sentence?
*Understand* is a stative verb; stative verbs aren't used in progressive forms. Correct: "They understand the problem." NIMCET 2025 Q112.

### Q: Which sentence uses "to lay" correctly?
The transitive one with an object: "She **laid** the book on the table." Reclining uses lie-lay-lain ("lying down", "lies on the bed"), and placing uses laid ("has laid the keys"). NIMCET 2025 Q113.

### Q: How do I sequence two past events in one sentence?
Earlier event → past perfect, later → simple past: "The curator **replaced** the exhibit after it **had deteriorated**." Present or present-perfect verbs inside the past story are the errors. NIMCET 2026 Q116.

### Q: Which sentence has correct preposition usage among prefer/interested/surprised/arrive?
"I prefer coffee **over** tea" — accepted construction. The others must be interested **in**, surprised **at**, arrived **at**. NIMCET 2024 Q118.

### Q: A sentence says a statue is located "on Rio de Janeiro" — which part is wrong?
The preposition part: cities take **in** → "in Rio de Janeiro". NIMCET 2025 Q114.

### Q: "If I were him / I would teach him a lesson" — where's the error?
Nowhere. Subjunctive *were* + would + V1 is the correct second conditional, and *were him* is accepted modern usage. Answer: **No error** — don't invent an error to feel safe. NIMCET 2022 Q111.

### Q: What if the error is a pronoun or a dangling modifier instead?
Run the same scan: pronoun case (between you and **me**), antecedent number (each… **his/her**), who/whom by he/him substitution; an opening -ing phrase must modify the subject ("Walking down the road, **we** saw…"). Standard patterns in this exam class — not yet in our NIMCET digest, but cheap insurance.

## Quick Revision Sheet

- Scan order: **verb → pronoun → modifier → preposition → article**; most errors die at the verb.
- Agreement: each/every/one of + plural noun → singular; a series of → singular; majority of one mass → singular; neither-nor → nearer subject; along-with phrases ignored; X and Y → plural.
- Stative verbs (understand, know, believe, own, seem, love) → never progressive.
- lay-laid-laid = place something (transitive); lie-lay-lain = recline (intransitive); rise/raise, sit/set follow the same object test.
- Two past events: earlier had + V3, later V2; since + point → perfect tense; no present perfect inside finished past.
- Conditionals: if + present → will; if + past/were → would + V1; if + had + V3 → would have + V3.
- Prepositions: interested in, surprised at, arrive at/in (never to), in a city, on a surface/campus, prefer to/over, conform to, afraid of, married to, senior to, good at, prevent from, insist on.
- Pronouns: object case after prepositions; who = he, whom = him; reflexives never subjects.
- Dangling modifier test: opening -ing phrase + first noun — can the noun do the action?
- Redundancies to flag: return back, repeat again, discuss about, enter into, cope up with, more better, can't hardly.
- "No error" is correct when no rule is nameable — subjunctive were and formal cases are NOT errors.