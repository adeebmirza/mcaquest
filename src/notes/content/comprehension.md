Reading comprehension in these exams is not about reading speed — it is about **evidence discipline**: every keyed answer is supported by an exact line of the passage, and every wrong option twists, reverses, or overclaims something the passage said. Our digest holds **7 NIMCET PYQs (2022, 2023, 2024, 2026)** spanning five formats: EXCEPT-detail, correct-statement detail, best-summary/main idea, vocabulary-in-context, and passage completion — plus a technical-writing item. JMI J-CAT's English (10%) also features RC passages; CUET PG has no English. Passages are short (100–350 words), often science-and-society topics. This note works every PYQ option-by-option, teaches the questions-first workflow, and gives you elimination rules for each question type.

## 1. The Questions-First Workflow

With 10 English questions sharing NIMCET's clock, you cannot afford two leisurely readings. The efficient loop:

1. **Read the questions first** (not the options). You now know what to hunt: a detail, the main idea, a word's meaning.
2. **Read the passage once, actively.** Underline mentally: the topic sentence, contrast markers (*however, unlike, whereas*), and any sentence a question points at.
3. **Answer detail questions by locating the line.** Re-read that sentence and its neighbour — never answer from memory of the gist.
4. **Answer main-idea/tone questions last**, after the details have forced you through the passage.
5. **Every answer must point at text.** If you can't put a finger on the supporting line (or a valid inference from it), the option is wrong.

```mermaid
flowchart TD
  A[Read questions first] --> B[Read passage once, actively]
  B --> C{Question type?}
  C -->|Detail / EXCEPT| D[Locate the exact line]
  C -->|Vocab in context| E[Read the sentence around the word]
  C -->|Main idea / summary| F[Build your own one-line gist]
  C -->|Completion| G[Track the logic connector]
  D --> H[Match option to text, kill twists]
  E --> H
  F --> H
  G --> H
  H --> I[Answer only with passage support]
```

> **Trick:** For EXCEPT questions ("all of the following EXCEPT"), tick each option against the passage as you find it. The one you can never tick is the answer — you're hunting the *unsupported* option, which flips the usual search.

> **Trap:** Options that are **true in the real world but absent from the passage** are wrong. RC tests what *this author* said, not what you know.

## 2. The Question-Type Map

Each type has its own correct-answer signature and its own trap factory:

| Type | Stem looks like | Correct answer is… | Classic trap |
|---|---|---|---|
| Detail | "according to the passage…" | a paraphrase of one line | reversed subject/object |
| EXCEPT | "states all EXCEPT" | the one unsupported claim | swaps a keyword (VR→AI) |
| Main idea / summary | "BEST summarises" | central claim + how, no distortion | too narrow, or overclaims |
| Vocab-in-context | "closest in meaning to…" | the contextual synonym | dictionary sense that ignores context |
| Completion | "logically completes" | consistent with the logic connector | contradicts the premise |
| Inference | "can be inferred" | one small step beyond the text | extreme words (all, never, only) |
| Tone | "the author's tone is" | matches adjective choice | too strong (outraged vs critical) |

```mermaid
flowchart TD
  A[RC question] --> B{Asks about one line?}
  B -->|Yes| C{Contains EXCEPT / NOT?}
  C -->|Yes| D[Find the unsupported option]
  C -->|No| E[Paraphrase-match the line]
  B -->|No| F{Asks about whole passage?}
  F -->|Yes| G[Main idea: claim + support,<br/>no new claims]
  F -->|No| H{Asks about a word?}
  H -->|Yes| I[Use context clues, not memory]
  H -->|No| J{Asks to complete a blank line?}
  J -->|Yes| K[Follow the connector's logic]
  J -->|No| L[Inference: one step, no extremes]
```

## 3. Detail and EXCEPT Questions

**Worked example (NIMCET 2022 Q108)** — a VR/XR passage. Question: "The passage states all the following about VR applications **except**." Audit each option against the text:

- "Future AI will allow us to share our experiences with realistic virtual characters" — the passage ends: AI "giving us realistic virtual characters to share our experiences with." ✓ Stated.
- "Vertigo is a major feature of all **AI** applications" — the passage says climbing something high *in VR* gives "a sense of vertigo". Two twists: vertigo belongs to **VR**, not AI, and it's an example of immersion, not "a major feature of all applications". ✗ **Answer.**
- "VR applications create a virtual environment that feels pretty realistic" — stated almost word-for-word. ✓
- "VR applications take control of the user's senses" — "taking total control of user's sense (sight and hearing…)". ✓

The trap was a **one-word swap** (VR→AI) plus an inflated claim. This is the single most common EXCEPT trap: recycle the passage's vocabulary around a swapped subject.

> **Trick:** In long passages, options follow passage order surprisingly often. Scan from the top for option A's keywords, continue downward for B, C, D — one pass, no re-hunting.

> **Remember:** Extreme quantifiers added to a stated fact — *all, major, only, always* — usually manufacture the wrong option. The passage said "a sense of vertigo"; the option said "a major feature of all AI applications."

## 4. "Which Statement Is Correct" — the Reversal Trap

A denser variant gives four statements that shuffle the passage's claims between two subjects. **NIMCET 2023 Q111** (science-and-religion passage) is the model:

- "The religious spirit assumes that the human mind can penetrate the mysteries of the universe." — **Reversed.** The passage says the religious spirit *cavils at* (objects to) that presumption; it's *science* whose progress rests on penetrating mysteries. ✗
- "Science follows the metaphysical path." — **Reversed.** "*Religion* follows the metaphysical path." ✗
- "Science believes in the humility born of fear of God." — **Reversed.** That humility is "an essential ingredient of *religion*"; science promotes fearless inquiry. ✗
- "Religion believes in ultimate reality." — the passage: "religion takes the ultimate reality for granted." ✓ **Answer.**

**Method:** build a two-column ledger while reading — Science: how, analysis, experiment, objectivity, tangible proof, fearless inquiry; Religion: why, faith, experience, subjectivity, metaphysics, humility. Then each option is a 3-second lookup, not a re-read.

**NIMCET 2023 Q112** (same passage) asks which reason provides material comforts in the case of science. The passage chain: "Theory has to be corroborated by **tangible proof**… frontiers… extended to the formation of **appliances for actual use**." The keyed answer is "**Tangible proofs of the theories of science**" — proof-backed theories become usable appliances. "Materialistic thinking" is mentioned as an *unfair charge*, not the cause of comforts; "subjectivity of science" reverses the passage (science is objective).

> **Trap (transcription note):** the option is printed as "**Trangible** proofs" in the paper — an obvious typo for *Tangible*. Don't let a misspelling make you reject the keyed option; match meaning, and flag such discrepancies rather than inventing a different answer.

> **Trick:** For two-subject comparison passages (science vs religion, VR vs AR, qualitative vs quantitative), the ledger table is worth 30 seconds — it answers every reversal-trap option instantly.

## 5. Main-Idea and Best-Summary Questions

A correct summary contains the **central claim** plus its essential support — and adds **nothing new**. Wrong summaries fail in three predictable ways: too narrow (a detail posing as the point), distorted (a claim the passage didn't make), or overclaimed (best/first/only where the passage was humbler).

**Worked example (NIMCET 2026 Q119)** — the dark-energy passage. First, build your own gist: *astronomers used weak gravitational lensing (Hubble, 446,000 galaxies) to confirm dark energy has been accelerating the universe's expansion.* Now audit:

- Option A: studies 446,000 galaxies, 1,000 hours, 600 orbits… and never mentions acceleration or dark energy. **Too narrow — method without the finding.** ✗
- Option B: "noticed the presence of dark matter **for the first time**." The passage says the study *reinforces* dark matter's existence and was the first to measure expansion **using lensing alone** — not the first detection of dark matter. **Distortion.** ✗
- Option C: "weak gravitational lensing is **the best technique** to study dark matter." The passage never ranks techniques. **Overclaim.** ✗
- Option D: "astronomers has affirmed that 'dark energy' has been accelerating the expansion of the universe… used 'weak gravitational lensing'… 1000 hours… 600 Earth orbits." Central claim + method + scale, no new claims. ✓ **Answer.**

```mermaid
flowchart TD
  A[Write your own one-line gist] --> B[Check each option]
  B --> C{Has the central claim?}
  C -->|No| D[Too narrow: eliminate]
  C -->|Yes| E{Adds a claim the text<br/>never made?}
  E -->|Yes| F[Distortion: eliminate]
  E -->|No| G{Inflates first / best / only?}
  G -->|Yes| H[Overclaim: eliminate]
  G -->|No| I[Correct summary]
```

> **Trick:** Write your gist **before** reading the options. Summary options are persuasive; anchoring on your own sentence immunizes you against "first time" and "best technique" insertions.

> **Remember:** The main idea usually lives in the first or last sentence of the passage — here, "has confirmed that the expansion of the universe is accelerating." Details (hours, orbits, galaxy counts) are supporting cast, never the headline.

## 6. Vocabulary-in-Context Questions

The tested word's meaning is **defined by its sentence**, not by your dictionary memory. Hunt three clue types: **contrast** (however, unlike — the word means the opposite of the contrasted term), **example** (such as — the examples define the category), and **restatement** (that is, dashes, appositives).

**Worked example (NIMCET 2026 Q118):** "…changes can occur due to **natural factors** such as… volcanic eruptions. **However**, since the Industrial Revolution, **anthropogenic** activities — specifically the combustion of fossil fuels such as coal, oil and gas — have been the prime causes…"
- Clue 1 (contrast): *However* opposes anthropogenic to **natural** → anthropogenic = not natural.
- Clue 2 (example): burning coal, oil, gas = things **humans** do.
- Prediction: *human-caused* → option **human-induced**. "Natural" is the exact opposite (the trap for students who skip the However); "synthetic" is close-ish but describes materials, not causation of climate shifts; "superinduced" is a decoy rare word.
- Bonus root: **anthropo-** = human (anthropology, misanthrope), **-genic** = produced by (carcinogenic, photogenic). Roots confirm the context clue.

| Root | Meaning | Words |
|---|---|---|
| anthropo- | human | anthropogenic, anthropology |
| chron- | time | chronological, anachronism |
| bene- / mal- | good / bad | benevolent, malicious |
| loqu- | speak | loquacious, eloquent |
| cred- | believe | credible, incredulous |
| -genic | produced by | carcinogenic, pathogenic |

> **Trick:** Substitute your predicted meaning into the sentence and re-read. If "human-induced activities — specifically the combustion of fossil fuels" flows perfectly, you're done. The dictionary meaning of a distractor is irrelevant if it doesn't survive substitution.

## 7. Passage Completion and Technical Writing

**Completion (NIMCET 2026 Q114):** "Qualitative research often prioritises **depth over breadth**. Unlike large-scale surveys… ethnographic studies typically focus on a **small number of cases**. _______"

The blank must *continue* the established logic: small-N, depth-first studies → their strength is depth. Audit:
- "Therefore… **larger sample sizes**" — contradicts "small number of cases". ✗
- "Consequently… **rarely influenced by researcher's bias**" — new claim, and small-N studies are if anything *more* researcher-dependent. ✗
- "Hence, they can provide **rich, contextualised insights that surveys may miss**" — depth-over-breadth restated as a payoff. ✓ **Answer.**
- "Nevertheless… **less time-consuming**" — unsupported comparison; *nevertheless* also demands a contrast the sentence doesn't make. ✗

**Method:** identify the connector each option carries (therefore/consequently/hence = result; nevertheless = contrast) and test whether the claimed result/contrast follows from the premise. Three options contradicted the premise; only one extended it.

**Technical writing (NIMCET 2024 Q116):** "Which is an essential element of a technical report?" → **Statistical data and analysis**. Technical writing is objective and evidence-based; anecdotes/personal opinions, creative storytelling, and emotional appeals belong to other registers. This pairs with NIMCET 2022 Q103 (technical writing demands *factual* language — see the Fill in the Blanks note): NIMCET's syllabus lists technical writing, so expect one register question.

> **Remember:** Completion questions are logic questions wearing RC clothes. Premise + connector must produce the option — if the option fights the premise (larger samples after "small number of cases"), it dies regardless of how academic it sounds.

## 8. Inference and Tone (Standard Patterns)

Not yet in our NIMCET digest, but standard in JMI-style RC — prepare briefly, no PYQ claims:

- **Inference:** the answer is **one small step** beyond the text, never a leap. If the passage says costs fell and adoption rose, "cost was a barrier to adoption" is inferable; "everyone will adopt it by 2030" is not. Prefer options with *may, can, some, likely*; distrust *all, never, only, must*.
- **Tone:** match the author's adjectives. *Critical* ≠ *outraged*; *optimistic* ≠ *euphoric*; *informative/neutral* is the default for science reporting (both the VR and dark-energy passages are neutral-expository). An author who writes "somewhat unfairly charged" is measured, not combative.
- **Title questions:** the title = main idea compressed; apply the same too-narrow/distortion/overclaim filters as summaries.

> **Trap:** In inference items, an option that merely **restates** a line is sometimes the keyed "conclusion" and sometimes a decoy for a genuine inference — read the stem: "according to the passage" wants restatement; "can be inferred" wants the small step.

## Shortcut Tricks & Exam Hacks

1. **Questions before passage.** You read with targets, and main-idea questions get answered free after the detail hunts.
2. **Every answer needs a line.** Point at the supporting sentence; no line, no mark. Real-world-true but passage-absent options are traps.
3. **EXCEPT = find the untickable option.** Tick A–D against the text in passage order; watch for one-word subject swaps (VR→AI, NIMCET 2022 Q108).
4. **Two-subject passages → build a ledger.** Science|Religion columns turn reversal traps into 3-second lookups (NIMCET 2023 Q111/Q112).
5. **Summaries: gist first, options second.** Kill too-narrow (no central claim), distortion (new claim), overclaim (first/best/only) — NIMCET 2026 Q119 killed one of each.
6. **Vocab: contrast/example/restatement clues, then substitution.** However + natural → anthropogenic = human-induced. Roots (anthropo-, -genic) confirm.
7. **Completion: connector must fit premise.** Therefore/hence = result of the stated premise; nevertheless = contrast. Contradicting the premise eliminates instantly.
8. **Extreme words are red flags:** all, never, only, major feature of all — the passage's modest claim ("a sense of vertigo") becomes the option's inflated one.
9. **Technical register = data + objectivity.** Statistical data and analysis; factual language. Never anecdotes or emotional appeals.
10. **Ignore harmless typos in options** ("Trangible" for Tangible, NIMCET 2023 Q112) — match meaning, don't reject the keyed answer on spelling.
11. **Time budget:** ~60–90 s for the passage, ~30 s per detail question, ~45 s for summary/vocab. Skip nothing — RC marks are the cheapest in the English section.

## FAQ — PYQ Patterns

### Q: "The passage states all of the following EXCEPT" — how do I find the answer fast?
Tick each option against its passage line; the untickable one wins. In NIMCET 2022 Q108, vertigo was tied to VR immersion, not "all AI applications" — a subject swap plus an inflated claim made it the unsupported option.

### Q: Four statements shuffle claims between two subjects (science vs religion) — how do I avoid the reversal trap?
Build a two-column ledger while reading. Then check each option's pairing: metaphysical path → religion (not science), humility/fear of God → religion, penetrating mysteries → science. "Religion believes in ultimate reality" matched the text. NIMCET 2023 Q111.

### Q: "Which reason provides material comforts in case of science?" — cause-detail questions?
Trace the passage's causal chain: theories corroborated by **tangible proof** → extended into appliances for actual use → material comforts. Keyed: tangible proofs of theories. Beware mentions that are charges ("materialistic thinking"), not causes. NIMCET 2023 Q112 — whose keyed option contains the typo "Trangible"; read it as Tangible.

### Q: "Which BEST summarises the main idea?" among four long options?
Write your own gist (central claim + method), then eliminate: option without the finding (too narrow), "dark matter for the first time" (distortion), "best technique" (overclaim). The survivor states dark energy accelerating expansion + lensing + observation scale. NIMCET 2026 Q119.

### Q: What does 'anthropogenic' mean in the climate passage?
Use the contrast clue: However opposes it to *natural factors*, and the examples (burning coal, oil, gas) are human actions → **human-induced**. Root anthropo- = human confirms. NIMCET 2026 Q118.

### Q: Which sentence logically completes a passage about depth-over-breadth research?
The completion must extend the premise: small-N ethnography → rich, contextualised insights surveys miss ("Hence…"). Options claiming larger samples, less bias, or less time contradict the premise. NIMCET 2026 Q114.

### Q: What is an essential element of a technical report?
**Statistical data and analysis** — technical writing is objective and evidence-based; anecdotes, storytelling and emotional appeals are out of register. NIMCET 2024 Q116 (pairs with the factual-language blank of NIMCET 2022 Q103).

### Q: How do I handle inference and tone questions if they appear (JMI-style)?
Inference = one small step beyond the text, hedged wording preferred, extremes rejected; tone = match the author's adjective strength (critical, not outraged; neutral for science reporting). Standard patterns — not yet in our NIMCET digest.

## Quick Revision Sheet

- Workflow: questions → active single read → locate lines → answer with text support; main idea last.
- Every correct answer is passage-supported; real-world-true ≠ passage-true.
- EXCEPT: tick options in passage order; the unsupported one wins; watch subject swaps and added extremes (all/major/only).
- Comparison passages: two-column ledger kills reversal traps.
- Summary filters: too narrow (detail only), distortion (new claim), overclaim (first/best/only). Gist = central claim + how.
- Main idea lives in first/last sentences; numbers and hours are support, not headline.
- Vocab-in-context: contrast (however/unlike), example (such as), restatement clues; substitute your prediction; roots: anthropo- human, -genic produced by, chron- time, bene/mal good/bad, loqu speak, cred believe.
- Completion: therefore/hence = result of premise; nevertheless = contrast; contradiction with premise = instant elimination.
- Technical writing: statistical data + analysis, factual language, objectivity.
- Inference: one small step, prefer may/some/likely, reject all/never/only. Tone: match adjective strength; science passages default neutral.
- Typos in options (Trangible) don't invalidate the keyed meaning.