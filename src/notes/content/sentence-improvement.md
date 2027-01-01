Sentence improvement gives you a sentence with an underlined/bold portion and asks which replacement makes it grammatical — or, in NIMCET's twist, which replacement is **NOT** acceptable. Our digest has **6 NIMCET PYQs (2022, 2023, 2024, 2026)** covering five distinct skills: connector/run-on fixes, gerund after preposition, direct→indirect speech, active→passive voice (including questions), and phrase-type identification. English is 10 questions in NIMCET and ~10% of JMI J-CAT; CUET PG has none. Unlike error spotting (find the flaw), improvement is **multiple-choice surgery**: the correct option must be grammatical, preserve the meaning, and change only the marked portion. This note works every PYQ end-to-end and gives you the full narration and voice conversion tables so any variant is solvable.

## 1. The Replacement Strategy

Three filters, applied in order, kill wrong options fast:

1. **Grammaticality:** plug each option into the sentence and check the local grammar (connector present? verb form right? clause complete?).
2. **Meaning preservation:** a replacement that reverses cause/effect, changes who did what, or shifts time reference is wrong even if grammatical.
3. **Scope:** only the underlined portion may change. An option that silently "fixes" other words or drops information is out.

And read the question stem twice: **"would NOT be acceptable"** flips the task — you hunt the one *broken* option and the other three must all work.

```mermaid
flowchart TD
  A[Read stem: best replacement<br/>or NOT acceptable?] --> B[Plug option into sentence]
  B --> C{Grammatical locally?}
  C -->|No| D[Eliminate]
  C -->|Yes| E{Meaning unchanged?}
  E -->|No| D
  E -->|Yes| F{Only underlined part changed?}
  F -->|No| D
  F -->|Yes| G[Acceptable option]
  G --> H{Stem asks NOT acceptable?}
  H -->|Yes| I[Pick the eliminated one]
  H -->|No| J[Pick the survivor]
```

> **Trap:** In "NOT acceptable" items, three options are correct English. If you find one good option and mark it, you lose the mark. NIMCET 2022 Q104 is exactly this trap.

## 2. Connectors, Run-ons and Gerund Fixes

**Pattern A — the run-on test (NIMCET 2022 Q104).** Sentence: "The county cleared this **path and paved** it with packed gravel, so they have a peaceful place to hike and bike." Which replacement of "path and paved" is NOT acceptable?

Audit all four by plugging in:
- "path, paving" → "cleared this path, paving it with packed gravel" — participial phrase modifying the clearing. ✓ Grammatical.
- "path and then paved" → "cleared this path and then paved it" — two finite verbs joined by *and then*. ✓
- "path before paving" → "cleared this path before paving it" — *before* + gerund. ✓
- "path paved" → "cleared this path paved it with packed gravel" — two finite verbs (*cleared*, *paved*) with **no connector**: a run-on. ✗ **Answer.**

> **Remember:** Two finite verbs in one clause need a joiner — *and, but, before, after, then* (with and), or one verb must become a participle/gerund. "Cleared… paved…" naked together is always broken.

**Pattern B — preposition + gerund (NIMCET 2022 Q116).** "He is addicted to **smoke**." In *addicted to*, the **to is a preposition**, not an infinitive marker — and prepositions take nouns or **gerunds** → "addicted to **smoking**". Check the distractors: "addicted with" (wrong preposition), "addict of smoke" (wrong structure), "used to smoke" (means a past habit he quit — changes the meaning).

**The "to + -ing" family (high-yield list):** addicted to, accustomed to, used to (= accustomed), look forward to, object to, committed to, devoted to, prone to, averse to, with a view to, in addition to. All take **-ing**, never the bare verb.

**Contrast the look-alikes:**

| Structure | Meaning | Form after |
|---|---|---|
| used to + V1 | past habit, now stopped | used to smoke |
| be used to + -ing | accustomed to | is used to smoking |
| be addicted to + -ing | dependent on | is addicted to smoking |
| to + V1 (infinitive) | purpose/verb complement | wants to smoke |

> **Trick:** Test whether *to* is a preposition by slotting a noun after it: "addicted to **coffee**" works → *to* is a preposition → a verb there must be a gerund. "Wants to coffee" fails → that *to* is an infinitive marker.

## 3. Direct → Indirect Speech

**Worked example (NIMCET 2022 Q114):** He said, "I am glad to be here this evening."

Convert with the four-shift checklist:
1. **Reporting verb:** said → said that (statement; *that* introduces the report).
2. **Tense backshift** (because *said* is past): am → **was**.
3. **Pronouns:** I → **he** (the speaker).
4. **Near-words → far-words:** here → **there**, this evening → **that evening**.

Result: **He said that he was glad to be there that evening.** The keyed option applies all four shifts; the distractor "He said he was glad to be here this evening" shifts the tense but forgets here/this — half-done conversions are the standard trap.

**The complete backshift table:**

| Direct | Indirect |
|---|---|
| simple present (V1) | simple past (V2) |
| present continuous | past continuous |
| present perfect | past perfect |
| simple past | past perfect |
| past continuous | past perfect continuous |
| will / shall | would / should |
| can / may | could / might |
| must | had to (or must) |
| past perfect | past perfect (no change) |

**The near→far word table:**

| Direct | Indirect | Direct | Indirect |
|---|---|---|---|
| this | that | here | there |
| these | those | now | then |
| today | that day | tomorrow | the next day |
| yesterday | the previous day | ago | before |
| tonight | that night | thus | so |

**Reporting verb by sentence type:** statement → said that / told (someone) that; question → **asked** (if/whether for yes-no; wh-word kept for wh-questions, and word order becomes statement order: "He asked where I lived", not "where did I live"); command/request → ordered/requested/advised + **to + V1**; exclamation → exclaimed that.

**Two exceptions:** universal truths and habitual facts **don't backshift** ("The teacher said that the earth **revolves** around the sun"); if the reporting verb is present/future (says/will say), no backshift either.

```mermaid
flowchart TD
  A[Direct speech] --> B{Sentence type?}
  B -->|Statement| C[said that / told X that]
  B -->|Yes-No question| D[asked if / whether]
  B -->|Wh- question| E["asked + wh-word<br/>(statement word order)"]
  B -->|Command| F["ordered / requested + to + V1"]
  C --> G{Reporting verb past?}
  D --> G
  E --> G
  G -->|Yes| H[Backshift tense one step]
  G -->|No| I[Keep tense]
  H --> J[Shift pronouns + near words]
  I --> J
  F --> J
  J --> K[Indirect speech]
```

> **Trap:** Options that shift tense but keep *here/this/now* are the most attractive wrong answers. Run all four shifts — verb, pronoun, place, time — every single time.

## 4. Active ↔ Passive Voice

The passive recipe: **object becomes subject + be (in the original tense) + V3 + by + agent**. The tense of *be* carries the original tense; the main verb is always V3.

| Active tense | Passive form |
|---|---|
| paints | is/are painted |
| painted | was/were painted |
| is painting | is/are being painted |
| has painted | has/have been painted |
| had painted | had been painted |
| will paint | will be painted |
| will have painted | will have been painted |
| can paint | can be painted |

**Worked example (NIMCET 2023 Q119):** "They sent for a doctor because Pamela had fainted."
- Main clause: *They sent for a doctor* → object *a doctor* becomes subject; simple past → **was**; V3 of *send* → *sent*; **keep the phrasal particle *for*** → "A doctor was sent for (by them)".
- Subordinate clause: "because Pamela had fainted" — **unchanged**. *Faint* is intransitive (no object → can't be passive), and the reason clause is outside the conversion.
- Answer: **A doctor was sent for because Pamela had fainted.** Distractors change *had* to *has*, swap who fainted, or drop *for* — each breaks meaning or grammar.

**Worked example — interrogative passive (NIMCET 2024 Q115):** "Did Alice invite you?"
- Active past-simple question: Did + subject + V1. Passive question: **Was/Were + new subject + V3 + by + agent?**
- Object *you* becomes subject → **Were you invited by Alice?**
- Distractors: "Was Alice invited you?" (Alice can't stay subject and keep *you*); "Had you invited Alice?" (active, tense changed); "Did you invited by Alice?" (Did + V3 is impossible).

```mermaid
flowchart TD
  A[Active sentence] --> B[Object becomes subject]
  B --> C{Original tense?}
  C -->|Simple past| D[was/were + V3]
  C -->|Simple present| E[is/are + V3]
  C -->|Perfect| F[has/had been + V3]
  C -->|Continuous| G[is/was being + V3]
  D --> H{Was it a question?}
  E --> H
  F --> H
  G --> H
  H -->|Yes| I["Be-verb before subject:<br/>Were you invited by Alice?"]
  H -->|No| J["Subject first:<br/>A doctor was sent for"]
  I --> K[Keep particles, keep<br/>subordinate clauses unchanged]
  J --> K
```

> **Trick:** Phrasal verbs keep their particle in the passive: send **for** → was sent **for**; look **after** → is looked **after**; laugh **at** → was laughed **at**. Dropping the particle is a classic wrong option.

> **Remember:** Intransitive verbs (faint, arrive, sleep, die, happen) have **no passive**. If an option passivizes one — "Pamela was fainted" — eliminate it instantly.

## 5. Phrase Identification and Matching

**NIMCET 2026 Q117** asks you to label underlined phrases. The method: find the phrase's **head word** and ask what job the whole phrase does.

| Phrase type | Head / marker | Job | Example from Q117 |
|---|---|---|---|
| Noun phrase | noun | names a thing (subject/object) | *heavy grocery bag* |
| Adjectival phrase | adjective | describes a noun/pronoun | *a bit nervous* (describes *she*) |
| Adverbial phrase | adverb | modifies verb (how/when/where) | *quite quickly* (how he finished) |
| Prepositional phrase | preposition + noun | locates/relates | *under the doormat* |

**Worked audit of all four:**
- A. "*heavy grocery bag*" — head *bag*, a noun; the phrase is the sentence's subject → **Noun phrase (i)**.
- B. "*quite quickly*" — head *quickly*, an adverb telling *how* he finished breakfast → **Adverbial phrase (iii)**.
- C. "*under the doormat*" — opens with preposition *under* + noun → **Prepositional phrase (iv)**.
- D. "*a bit nervous*" — head *nervous*, an adjective describing *she* after *felt* → **Adjectival phrase (ii)**.

Answer: **a–(i), b–(iii), c–(iv), d–(ii)**.

> **Trick:** A prepositional phrase can *act* as an adjective ("keys **under the doormat**" describes keys), but when "Prepositional Phrase" is an option and the phrase starts with a preposition, that structural label wins. Classify by structure first, function second.

> **Trap:** "A bit nervous" looks like a noun phrase because of "a bit" — but *a bit* is just a degree modifier of the adjective *nervous*. Find the head, not the first word.

## 6. Other Replacement Patterns Worth Preparing

Beyond the digest, sentence-improvement items in this exam class recycle a few standard fixes. No PYQ claims here — these are the usual suspects:

- **Parallelism:** items joined by and/or must share form. "She likes hiking, swimming and **to bike**" → *biking*. Check the list's rhythm.
- **Comparison:** "more better", "most tallest" → *better*, *tallest* (one marker only); "superior **than**" → *superior **to***; "as tall **than**" → *as tall **as***.
- **Conditional fixes:** "If I **was** a bird, I would fly" → exam-preferred *were*; "If I will go" → *If I go*.
- **Since/for + tense:** "I am living here **since** 2020" → *I **have been living** here since 2020*.
- **Double negatives and redundancy:** "prevent him **from not** going" → *from going*; "discuss **about** the plan" → *discuss the plan*.
- **Fewer/less, amount/number:** fewer + countable (fewer errors), less + uncountable (less noise); "the **number** of students **is**" vs "a **number** of students **are**".

**Worked micro-example:** "He is senior **than** me by two years." Filters: *senior* takes **to** (collocation), and after the preposition *to* the pronoun is objective — *me* is fine. Best replacement: "senior **to** me". A distractor "senior than I" fixes nothing; "senior to I" breaks case.

> **Remember:** When two options are both grammatical, pick the **shorter, more direct** one — exam keys reward concision, never wordiness.

## Shortcut Tricks & Exam Hacks

1. **Read the stem twice.** "NOT acceptable" flips the hunt: find the one broken option among three good ones (NIMCET 2022 Q104).
2. **Plug in, don't admire.** Read the full sentence with each option inserted; run-ons and half-fixes surface instantly.
3. **Two finite verbs need a joiner.** No and/but/before/after → run-on. A bare second past tense ("cleared… paved…") is the giveaway.
4. **"To" test:** can a noun follow it? Yes → preposition → gerund (addicted to smok**ing**, look forward to meet**ing**). No → infinitive.
5. **Narration = four shifts:** tense one step back, pronouns to the speaker's view, here→there, this→that (+ now→then, today→that day). Half-shifted options are decoys.
6. **Questions in narration:** asked if/whether (yes-no) or asked + wh-word with statement order; commands → to + V1.
7. **Passive = be in the old tense + V3.** Question passives put the be-verb first: "Were you invited by Alice?"
8. **Keep the particle, keep the reason clause.** Sent for → was sent for; "because Pamela had fainted" is untouched by the conversion.
9. **Intransitive verbs have no passive** — faint, arrive, happen. Any option passivizing them dies.
10. **Phrase labels by head word:** noun head → noun phrase; adjective head → adjectival; adverb head → adverbial; preposition opening → prepositional. Ten seconds per label.

## FAQ — PYQ Patterns

### Q: "Which alternative would NOT be acceptable?" — how do I handle the flipped stem?
Test all four options for grammaticality; three pass, one fails. Here "path paved" creates a run-on ("cleared this path paved it…") with two finite verbs and no connector; *path, paving* / *path and then paved* / *path before paving* are all grammatical. Answer: path paved. NIMCET 2022 Q104.

### Q: "He is addicted to smoke" — what's the correct replacement?
*Addicted to* ends in a preposition → gerund: **addicted to smoking**. "Used to smoke" changes the meaning to a quit habit. NIMCET 2022 Q116.

### Q: Convert 'He said, "I am glad to be here this evening."' to indirect speech.
Four shifts: said that + am→was + I→he + here→there + this evening→that evening → **He said that he was glad to be there that evening.** Options keeping *here/this* are half-done traps. NIMCET 2022 Q114.

### Q: Passivize "They sent for a doctor because Pamela had fainted."
Only the main clause converts: **A doctor was sent for** — keep the particle *for*; the reason clause stays exactly as it is (*had fainted*, not *has fainted*; faint is intransitive). NIMCET 2023 Q119.

### Q: Passivize a past-simple question like "Did Alice invite you?"
Was/Were + object-as-subject + V3 + by + agent → **Were you invited by Alice?** "Did you invited…" is structurally impossible. NIMCET 2024 Q115.

### Q: How do I match phrases to types (noun / adjectival / adverbial / prepositional)?
Find the head: *heavy grocery bag* → noun phrase; *quite quickly* → adverbial (how); *under the doormat* → prepositional (structure); *a bit nervous* → adjectival (describes the subject). Answer a-i, b-iii, c-iv, d-ii. NIMCET 2026 Q117.

### Q: What other replacement patterns should I expect beyond these?
Parallelism (hiking, swimming and biking), comparison (superior to, as tall as, no double comparatives), since + perfect continuous, redundancy (discuss about → discuss), fewer/less. Standard patterns for this exam class — not yet in our digest, but they use the same three filters.

## Quick Revision Sheet

- Three filters: grammatical → meaning preserved → only underlined part changed. "NOT acceptable" = hunt the broken one.
- Two finite verbs need a connector; otherwise make one a participle/gerund.
- Preposition + gerund: addicted to, accustomed to, look forward to, object to, averse to, with a view to + -ing. Test: can a noun follow *to*?
- used to + V1 = quit habit; be used to + -ing = accustomed.
- Narration: past reporting verb → backshift one tense; I→he/she; here→there, this→that, now→then, today→that day, tomorrow→the next day, yesterday→the previous day.
- Questions → asked if/whether or asked + wh (statement order); commands → ordered/requested + to + V1; universal truths don't backshift.
- Passive: object→subject, be in original tense + V3, by + agent; questions put be first (Were you invited…?).
- Phrasal particles survive passivization (was sent **for**); intransitives (faint, arrive) have no passive; subordinate clauses unchanged.
- Phrase types by head: noun → NP; adjective → adjectival; adverb → adverbial; preposition + noun → prepositional.
- Standard fixes: parallel lists, superior/senior **to**, as…**as**, since + perfect continuous, no double negatives/comparatives, fewer + countable / less + uncountable.
- Tie-break: shorter and more direct wins.