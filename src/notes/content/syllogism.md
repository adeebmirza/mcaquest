Syllogism is **NIMCET's largest reasoning family**: the digest carries 26 NIMCET questions (2022–2026), 2 CUET PG and 2 JMI — and the 2025 paper alone asked six. The family includes classic statements-and-conclusions items, three-statement chains, "choose the logically related set", conditional (if–then) deduction, truth-teller/liar puzzles and Venn-figure reading. One engine drives all of it: draw the **minimum-overlap Venn diagram**, and accept a conclusion only if it survives **every** diagram consistent with the statements. This note builds that engine from the four statement types up to the 2026-level items, with every PYQ pattern worked and the two known key/transcription quirks flagged honestly.

## 1. The Four Statement Types and Their Diagrams

Every syllogism statement is one of four types. Learn the diagram and the conversion rule for each:

| Type | Form | Venn picture | Valid conversion |
|---|---|---|---|
| A (universal +) | All A are B | A-circle inside B-circle | Some B are A |
| E (universal −) | No A is B | A and B disjoint | No B is A |
| I (particular +) | Some A are B | A and B overlap (≥1 common) | Some B are A |
| O (particular −) | Some A are not B | part of A outside B | **none** |

Two conversion facts decide dozens of PYQs:

- **"Some A are B" converts fully** to "Some B are A". Likewise "No A is B" ⇄ "No B is A".
- **"All A are B" does NOT convert to "All B are A"** — only to "Some B are A". The B-circle may be much bigger than A.

**Worked example (NIMCET 2025 Q59):** Statement: All engineers are good at math. Conclusions: (1) Some people good at math are engineers. (2) All people good at math are engineers.

Conclusion 1 is the legal conversion of an A-statement ⇒ follows. Conclusion 2 is the illegal full conversion ⇒ does not follow. Answer: **Only conclusion 1**. The same rule powers JMI 2025 Q14's "Some lovers are film directors" and CUET 2026 Q4's "No wall is door".

**Class-diagram variant (NIMCET 2022 Q67):** which diagram represents lions, elephants, animals? Lions and elephants are disjoint classes, both wholly inside animals ⇒ **one large circle containing two separate small circles**. This is the A/E diagram vocabulary tested pictorially.

> **Trap:** "All A are B" tells you nothing about the part of B outside A. Concluding "All B are A" (or "Some B are not A") from it is the single most common syllogism error.

## 2. The Minimum-Overlap Method — Valid in EVERY Diagram

Procedure for statements-and-conclusions items:

1. Draw the **minimum-overlap diagram**: satisfy the statements with the least commitment — don't overlap circles unless a "some" forces it, don't separate them unless a "no" forces it.
2. Test each conclusion on this diagram. If it fails here, it's invalid — done.
3. If it passes, ask: **can I redraw the diagram (still satisfying all statements) so the conclusion breaks?** If yes ⇒ invalid. Only conclusions true in **every** legal diagram follow.

```mermaid
flowchart TD
  A["Draw minimum-overlap Venn"] --> B{"Conclusion true here?"}
  B -->|no| C["Does NOT follow"]
  B -->|yes| D{"Can a legal redraw break it?"}
  D -->|yes| C
  D -->|no| E["FOLLOWS"]
```

**Worked example (NIMCET 2025 Q65):** All apples are fruits. All fruits are tasty. Conclusions: I. All apples are tasty. II. Some tasty things are apples.

Diagram: apples ⊆ fruits ⊆ tasty (nested circles). I reads straight off the nesting ⇒ follows. II: apples exist inside tasty, so some tasty things are apples ⇒ follows. Answer: **Both follow**. (Existence matters: exam convention treats every named class as non-empty, which is what licenses "all ⇒ some".)

**Worked example (NIMCET 2025 Q51):** All cakes are ice cream. No ice cream is chocolate. Conclusions: I. Some cakes are chocolate. II. No cake is chocolate.

Cakes sit inside ice cream; ice cream and chocolate are disjoint ⇒ cakes can never touch chocolate. II follows; I contradicts it. Answer: **Only conclusion II**.

**Worked example (NIMCET 2026 Q64):** Some professors are doctors. All doctors are patients. Conclusions: (1) Some professors are patients. (2) No doctor is professor.

The professors who are doctors lie inside the doctors circle, which is inside patients ⇒ those professors are patients ⇒ (1) follows. (2) directly contradicts "some professors are doctors" (which converts to "some doctors are professors") ⇒ fails. Answer: **Only (1)**.

**Worked example (CUET 2026 Q4):** All windows are doors. No door is wall. Conclusions: I. No window is wall. II. No wall is door.

Windows ⊆ doors, doors disjoint from walls ⇒ I follows. II is the E-conversion of statement 2 ⇒ follows. Answer: **Both follow**.

> **Remember:** A conclusion mentioning a term the statements never linked (or linking two terms only through "some…some") is almost always invalid. Check the vocabulary of the conclusion before drawing anything.

## 3. Two-Statement Combinations and the Classic Traps

When statement 1 links A→B and statement 2 links B→C, the pair type determines the conclusion mechanically:

| Combination | Conclusion (A vs C) |
|---|---|
| All + All | All A are C |
| All + No | No A is C |
| Some + All | Some A are C |
| Some + No | Some A are not C |
| No + All | Some C are not A (reversed!) |
| No + Some | Some C are not A (reversed!) |
| Some + Some | **nothing** |
| All + Some | nothing definite |
| No + No | nothing |

**Worked example (NIMCET 2022 Q71):** All mangoes are golden. No golden thing is cheap. All + No ⇒ **No mango is cheap**. Conclusion I "All mangoes are cheap" is false; II "Golden-coloured mangoes are not cheap" restates the valid conclusion ⇒ **Only II follows**. (The paper's "chap" is a typo for "cheap".)

**Worked example (NIMCET 2025 Q61):** Some men are great. Some men are wise. Some + Some ⇒ nothing. "Men are either great or wise" and "Some men are neither great nor wise" both overreach — the two overlaps might cover all men, or leave some outside; neither is forced. Answer: **Neither conclusion is valid**.

**Worked example (JMI 2025 Q13):** Some kangaroos are chimpanzees. No chimpanzee is dinosaur. Some + No ⇒ "Some kangaroos are not dinosaurs". Conclusion I "All kangaroos are chimpanzees" upgrades a some to an all ✗; II "Some dinosaurs are kangaroos" has no positive support ✗. Answer: **Neither**.

**Worked example (JMI 2025 Q14):** All lovers are singers. All film directors are lovers. Chain: directors ⊆ lovers ⊆ singers ⇒ I "All film directors are singers" ✓; II "Some lovers are film directors" is the A-conversion ✓. Answer: **Both**.

**The subset trap (NIMCET 2022 Q72):** All young scientists are open-minded. No open-minded men are superstitious. Valid conclusion: **no young scientist is superstitious**. Conclusion I says "No scientist is superstitious" — drops the qualifier *young* ✗. II says "No young people are superstitious" — drops *scientists* ✗. Answer: **Neither follows**. The statements only cover the intersection class; any conclusion about a strictly larger class is invalid.

**The new-term trap (NIMCET 2022 Q70):** No woman teacher plays. Some women teachers are athletes. Conclusions: I. Male athletes can play — *male athletes* never appear in the statements ✗. II. Some athletes can play — the only athletes guaranteed to exist are women teachers, who cannot play; other athletes are not guaranteed at all ✗. Answer: **Neither follows**.

> **Trap:** Watch qualifiers like *young*, *male*, *golden-coloured* word by word. A conclusion that widens or switches the class fails even when it "sounds right".

## 4. Three-Statement Chains

Chain the links: convert statements so the middle terms touch, then combine pairwise using the table. Draw one diagram with all classes.

**Worked example (NIMCET 2024 Q56):** All students are intelligent. No intelligent person is lazy. Some lazy people are poor.

- All + No ⇒ **No student is lazy** (conclusion 1 ✓).
- The lazy people who are poor can never be intelligent (lazy ∩ intelligent = ∅) ⇒ **Some poor people are not intelligent** (conclusion 2 ✓).
- Conclusion 3 "All poor people are lazy" upgrades some→all ✗. Answer: **Only 1 and 2 follow**.

**Worked example (NIMCET 2023 Q82):** No table is chair. No chair is stand. Every stand is statue.

- Stands ⊆ statues, stands ∩ chairs = ∅ ⇒ those statues (the stands) are not chairs ⇒ conclusion 2 "Some statues are not chairs" ✓.
- Conclusion 1 needs a table–stand link; tables and stands are only related through two "no" statements (No + No ⇒ nothing) ✗. Answer: **Only conclusion 2**.

**Worked example (CUET 2024 Q5):** Some pens are books. All schools are books. Some colleges are schools.

- Some colleges are schools + all schools are books ⇒ **Some colleges are books** (C ✓).
- Pens–schools and pens–colleges: both would need a some→some bridge through books ⇒ nothing (A, B ✗). Answer: **(C) only**.

**Worked example (NIMCET 2026 Q71):** All Zs are Ys. No Y is X. Every X is W.

- All + No ⇒ No Z is X ⇒ conclusion II "Zs are not Xs" ✓.
- I "Some Ws are Zs": Xs are Ws, but Xs and Zs are disjoint; W's region beyond X need not touch Z ✗. Answer: **Only II**.

**The "which does NOT follow" chain (NIMCET 2025 Q90):** To be a teacher one must graduate; all poets are poor; some mathematicians are poets; no college graduate is poor.

- Teachers ⊆ graduates; graduates ∩ poor = ∅; poets ⊆ poor ⇒ **poets are not teachers** ✓ and **teachers are not poor** ✓.
- The mathematician-poets are poor, hence not teachers ⇒ **Some mathematicians are not teachers** ✓.
- "Some teachers are not mathematicians": nothing prevents *all* teachers from being mathematicians ⇒ **cannot be deduced** — the keyed answer.

> **Trick:** In "which cannot be deduced" items, verify the three easy options quickly and pick the survivor; don't hunt for a counter-diagram first.

**Flagged key discrepancy (NIMCET 2023 Q69):** statements as transcribed: "At most teachers are boys" (garbled — likely "All/Most teachers are boys") and "Some boys are students". Conclusion II "Some students are boys" is the **direct conversion of statement II** and must follow under any reading; conclusion I "Some teachers are students" is not forced (teachers ⊆ boys need not touch the student part of boys). The key marks "Only I follows", contradicting its own solution text. Learn the rule — **I-statement conversion always follows** — and treat this item's key as mislabeled.

## 5. Either–Or Pairs and "Must Be False"

**Either–or** is the answer when: (1) both conclusions are individually invalid, (2) they share the same subject and predicate, and (3) they form a **complementary pair** — one must be true in every diagram:

| Complementary pair | Why exhaustive |
|---|---|
| Some A are B / No A is B | overlap exists or it doesn't |
| All A are B / Some A are not B | containment holds or something escapes |

"Some A are B / Some A are not B" is **not** a complementary pair — both can be true together. JMI 2025 offers "Either I or II" as a standing option; in Q13 and Q14 it never applies because the conclusions aren't complementary. Check the three conditions before ever choosing it.

**"Must be false" items (NIMCET 2026 Q62):** All polymers are compounds; some compounds are not plastics; all plastics are synthetic. Which must be false? Keyed: **All compounds are synthetic**. The intended reading: the compounds that are not plastics fall outside the synthetic class (the exam treats the plastics as the synthetics here), so "all compounds are synthetic" breaks. Honest caveat: under strict logic, "all plastics are synthetic" doesn't forbid non-plastic compounds from being synthetic too, so the item leans on the intended plastics↔synthetic identification. The other three options ("some polymers are synthetic", "some synthetic materials are not compounds", "no polymer is a plastic") are each clearly *possible*, so the keyed option is the only defensible choice — eliminate the possible ones and take the survivor.

## 6. "Choose the Logically Related Set"

Six statements, four triples; pick the triple where two statements **validly yield the third**. Test each option as a mini-syllogism: find the middle term, match the combination table.

**Worked example (NIMCET 2024 Q79):** C: All falcons are birds. D: All birds are yellow. F: All falcons are yellow. All + All = All with middle term *birds* ⇒ **CDF** is a valid syllogism. Other triples (e.g., ABC) share the subject "falcons" with no linking middle ⇒ nothing follows.

**Worked example (NIMCET 2024 Q76):** B: Some skyscrapers are not buildings. D: All skyscrapers are structures. F: Some structures are not buildings. The skyscrapers that are not buildings are structures (by D) ⇒ some structures are not buildings ⇒ **BDF**. This is the O + All pattern: "Some A are not B" + "All A are C" ⇒ "Some C are not B".

> **Trick:** Scan for the middle term first — the term appearing in two statements but not in the third. Triples without such a term are dead on arrival; usually only one option survives this 5-second filter.

## 7. Conditional Deduction — If–Then Chains and the Contrapositive

For "if P then Q" statements, only two moves are legal: **affirm the antecedent** (P true ⇒ Q true) and **deny the consequent** (Q false ⇒ P false — the contrapositive). Affirming Q or denying P gives nothing.

**Worked example (NIMCET 2024 Q67):** Rajesh will not go if Rakesh goes: Rakesh goes ⇒ Rajesh doesn't. Rakesh goes if his dog barks three times: barks ⇒ Rakesh goes. Chain: **barks ⇒ Rakesh goes ⇒ Rajesh doesn't go**. Answer: "If Rakesh's dog barks three times, then Rajesh will not go to the concert." The wrong options reverse arrows ("if Rajesh doesn't go, Rakesh goes" affirms the consequent) or deny the antecedent ("dog doesn't bark ⇒ Rakesh doesn't go").

```mermaid
flowchart LR
  A["Dog barks 3 times"] --> B["Rakesh goes"]
  B --> C["Rajesh does NOT go"]
  A -.->|"chained conclusion"| C
```

**Worked example (NIMCET 2024 Q68):** All teams have 5–15 players; teams with >10 players have reversible t-shirts. 13 > 10 ⇒ **teams with 13 players have reversible t-shirts** — affirming the antecedent. Nothing is claimed about teams with ≤10 players, so "8-player teams do not have reversible t-shirts" is denying the antecedent ✗.

**Worked example (NIMCET 2026 Q80):** Crossroads caps meditation at 1 hour; Shailaja has meditated ≥1.5 hours. If she were meditating at Crossroads, she'd be violating the rule. Contrapositive: **if she is not violating the rule, she is not meditating at Crossroads** — the keyed option. The other options invent future bans or hall-size claims the premises never mention.

> **Remember:** P ⇒ Q is equivalent to ¬Q ⇒ ¬P, and to nothing else. "Grass is wet, so it rained" (affirming the consequent) is exactly the fallacy option in NIMCET 2026 Q59's list.

## 8. Truth-Tellers and Liars

Rules: a truth-teller's statement is true; a liar's is false. The killer technique is the **self-reference test**: no islander can ever say "I am a liar" / "I am not a truth-teller" — a truth-teller saying it would make it false, a liar saying it would make it true. Such a statement is impossible from either type.

**Worked example (NIMCET 2024 Q57):** A: "B is a truth-teller." B: "No, I am not a truth-teller." C: "B is a liar."

B's self-denial is impossible as a genuine statement; the exam treats B as a **liar** whose utterance is disregarded. Then A's claim "B is a truth-teller" is false ⇒ A lies; C's claim "B is a liar" is true ⇒ C speaks truth. Answer: **C only**.

**Worked example (NIMCET 2025 Q77):** X: "Y is a trickster." Y: "Exactly one of us is a truth-teller." What about Z?

- **Case Y truthful:** his statement holds ⇒ exactly one truth-teller = Y ⇒ X, Z tricksters. Check X: "Y is a trickster" is false ✓ (X lies). Consistent, Z = trickster.
- **Case Y liar:** "exactly one" is false. X's "Y is a trickster" is now true ⇒ X truthful. Truth-tellers ≠ 1 and ≥1 (X) ⇒ Z must also be truthful (total 2). Consistent, Z = truth-teller.

Both cases survive ⇒ **Z could be either**. When two consistent worlds disagree about a person, the answer is "cannot be determined / could be either" — not one of the worlds picked arbitrarily.

```mermaid
flowchart TD
  A{"Y truthful?"} -->|yes| B["Exactly one truth-teller = Y"]
  B --> C["X and Z are tricksters"]
  A -->|no| D["X's claim true, so X truthful"]
  D --> E["Count not 1, so Z truthful too"]
  C --> F["Z differs across cases: could be either"]
  E --> F
```

## 9. Venn Figures, Data and Fallacy Odds-and-Ends

**Region counting (NIMCET 2023 Q71):** the answer is the number in the region "Girl ∩ Player, outside Coach" = **16**. Translate the asked phrase into set operations, then read that single region — never sum neighbouring regions by eye.

**Triangle counting (NIMCET 2025 Q83):** the figure's horizontal diagonal carries 5 marked points joined to top and bottom vertices: C(5,2) = 10 triangles above + 10 below, plus 4 using the vertical diagonal with an off-centre point ⇒ **24**. Count systematically by which base line a triangle uses.

**Experiment-based inference (NIMCET 2025 Q70):** X alone raised height (plot 1); X+Z didn't (plot 3) ⇒ **Z inhibits the height growth promoted by X**. Compare only the plots that isolate one variable; options about "Z has no effect" or "X is the only fertilizer" overreach beyond the four observations.

**Circular argument (NIMCET 2026 Q59):** "Free speech is important because people should be able to say what they want" restates the conclusion as the premise ⇒ **circular**. The distractors are other fallacies: wet grass ⇒ rain (affirming the consequent), most people buy it ⇒ best (bandwagon), top university ⇒ good doctor (appeal to authority).

## Shortcut Tricks & Exam Hacks

1. **Minimum overlap, maximum doubt:** draw the least-committed diagram; a conclusion must survive every legal redraw.
2. **Conversion rules:** Some ⇄ Some, No ⇄ No, All → only Some (reversed), Some-not → nothing.
3. **Combination table:** All+All=All, All+No=No, Some+All=Some, Some+No=Some-not, No+All=Some-not reversed, Some+Some=nothing.
4. **Qualifier check:** conclusions dropping *young/male/golden* or introducing new terms fail instantly (NIMCET 2022 Q70, Q72).
5. **Some+Some is always nothing** — two partial overlaps never chain (NIMCET 2025 Q61).
6. **Either–or needs all three:** both invalid, same terms, complementary pair (Some/No or All/Some-not).
7. **"Must be false":** eliminate every option that *can* be true in one legal diagram; the survivor is the answer.
8. **Related-set items:** find the middle term (in two statements, absent from the third); usually one option survives.
9. **If–then:** only affirm-antecedent and contrapositive are valid. P⇒Q ≡ ¬Q⇒¬P; chain arrows in one direction.
10. **Liars:** nobody can say "I am a liar". Case-split on one speaker; if two consistent worlds disagree, answer "could be either".
11. **Exam convention:** named classes are non-empty, so "All A are B" licenses "Some B are A".
12. **Key quirks to know:** NIMCET 2023 Q69's key contradicts its own conversion logic; NIMCET 2026 Q62 leans on an intended plastics↔synthetic reading. Trust the method over a shaky key.

## FAQ — PYQ Patterns

### Q: All A are B — which conclusions can I draw?
Some B are A (conversion), plus chains through B. Never "All B are A". Asked directly in NIMCET 2025 (engineers/math) and JMI 2025 (lovers/singers/directors).

### Q: All + No statements — what follows?
No A is C: mangoes golden + nothing golden cheap ⇒ no mango cheap (NIMCET 2022); cakes/ice-cream/chocolate (NIMCET 2025); windows/doors/walls with the E-conversion bonus (CUET 2026).

### Q: Two "some" statements — why is nothing valid?
Partial overlaps can be arranged to avoid each other; neither "either-or coverage" nor "some outside both" is forced. NIMCET 2025 (men great/wise).

### Q: Conclusions about a bigger class than the statements cover?
Invalid. "No young scientist is superstitious" doesn't give "no scientist" or "no young people" (NIMCET 2022); "male athletes" appear from nowhere (NIMCET 2022 Q70).

### Q: Some + No — what's the valid conclusion?
Some A are not C. Kangaroos/chimpanzees/dinosaurs: only "some kangaroos are not dinosaurs" follows; the offered all/positive-some both fail (JMI 2025).

### Q: Three statements with a some-not conclusion — how do I chain?
Lazy∩intelligent=∅ and some lazy are poor ⇒ some poor are not intelligent; plus All+No for no student lazy (NIMCET 2024). Stands⊆statues with stands∩chairs=∅ ⇒ some statues not chairs (NIMCET 2023).

### Q: Which conclusion CANNOT be deduced (teachers/poets/mathematicians)?
Teachers⊆graduates, graduates∩poor=∅, poets⊆poor ⇒ three options follow; "some teachers are not mathematicians" doesn't — all teachers could be mathematicians. NIMCET 2025.

### Q: When is "Either I or II" the answer?
Both conclusions invalid, same subject/predicate, complementary pair: Some/No or All/Some-not. Standing option in JMI 2025, never applicable in its two keyed items.

### Q: "Which must be false" with polymers/compounds/plastics?
Eliminate the three possibly-true options; the key takes "All compounds are synthetic" as false via the intended plastics↔synthetic reading (strictly a loose step — flagged). NIMCET 2026.

### Q: How do I pick the logically related triple of statements?
Middle-term filter + combination table: CDF (All+All=All) and BDF (Some-not + All ⇒ Some-not) in NIMCET 2024.

### Q: If–then chains (dog barks / Rakesh / Rajesh)?
Chain arrows: barks ⇒ Rakesh goes ⇒ Rajesh stays home. Reversals and denials of the antecedent are traps. NIMCET 2024; the >10-players item is pure affirm-antecedent.

### Q: Rule says max 1 hour, person meditated 1.5 hours — valid conclusion?
Contrapositive: not violating the rule ⇒ not at Crossroads. NIMCET 2026.

### Q: Someone says "I am not a truth-teller" — what now?
No type can say it; treat the speaker as a liar (statement disregarded), then evaluate the others: A lies, C truths ⇒ C only. NIMCET 2024.

### Q: Two consistent case-worlds disagree about Z — what's the answer?
"Z could be either truth-teller or trickster." Case-split on Y; both worlds survive. NIMCET 2025.

### Q: Which diagram shows lions, elephants, animals?
Two disjoint circles inside one big circle. NIMCET 2022.

### Q: Reading a number from a Venn figure?
Translate to set ops (Girl ∩ Player minus Coach) and read that region: 16. NIMCET 2023.

### Q: Counting triangles in a diagonal figure?
Count by base line: C(5,2)=10 above + 10 below + 4 vertical-based = 24. NIMCET 2025.

### Q: Fertilizer plots — which conclusion is supported?
Compare plots isolating one variable: X raised height, X+Z didn't ⇒ Z inhibits X's effect. NIMCET 2025.

### Q: Identifying a circular argument?
The premise rephrases the conclusion ("free speech… say what they want"). Distinguish from bandwagon, authority and affirming-the-consequent options. NIMCET 2026.

### Q: A key that contradicts the conversion rule?
NIMCET 2023 Q69: "Some students are boys" is the direct conversion of "Some boys are students" and must follow; the printed key ("Only I") is mislabeled. Own the rule, flag the item.

## Quick Revision Sheet

- Four types: All (A), No (E), Some (I), Some-not (O); diagram each before judging.
- Conversions: I ⇄ I, E ⇄ E, A → I reversed only, O → none.
- Valid only if true in EVERY minimum-overlap-consistent diagram.
- All+All=All; All+No=No; Some+All=Some; Some+No=Some-not; No+All=Some-not reversed; Some+Some=nothing.
- Named classes are non-empty: All A are B ⇒ Some B are A.
- Qualifier widening (young→all) or new terms ⇒ invalid.
- Either–or: both invalid + same terms + (Some/No) or (All/Some-not).
- Related triples: middle term in two statements, absent in the third.
- P⇒Q ≡ ¬Q⇒¬P; affirm antecedent or deny consequent only; chain one-way arrows.
- No one can say "I am a liar"; case-split liars, "could be either" when worlds disagree.
- Venn figures: set-op translation first; count triangles by base line, C(n,2) per fan.
- Circular argument = premise restates conclusion.