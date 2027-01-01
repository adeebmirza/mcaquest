Blood relations is one of the most reliable scoring areas in MCA entrance reasoning: the digest carries **9 NIMCET questions (2022–2026), 2 CUET PG questions and 4 JMI questions** — and almost every one of them falls to a single disciplined habit: draw the family tree instead of arguing in your head. NIMCET asks at least one pointing/portrait puzzle nearly every year, and the 2026 paper went further with a constraint-based puzzle and a seven-member family set. This note teaches the complete toolkit — tree notation, back-tracking through "my", long chains, coded relations and group puzzles — with every past-year pattern worked out step by step.

## 1. The Family-Tree Toolkit

Never solve a relations question verbally. Convert every sentence into a **picture** with fixed conventions, and the answer becomes a reading exercise:

- **Generations as rows.** Grandparents on the top row, parents on the next, children below. Anything stated about the same generation goes on the same horizontal level.
- **Gender symbols.** Mark each person **+** (male) or **−** (female) next to the name. If gender is not stated, leave it blank — never assume it from a name.
- **Marriage link.** Join husband and wife with a double line or an "=" sign: `P1 = P6` means P1 is P6's spouse.
- **Parent → child arrow.** Draw arrows downward from parent to child. Siblings share the same parent arrow, so they automatically sit on one row.
- **Unknowns stay open.** "A's child" could be a son or a daughter; keep the gender unmarked until a clue fixes it.

A tiny example shows the whole notation. "A is the brother of B. C is the father of A." gives:

```mermaid
flowchart TD
  C["C (+) father"] --> A["A (+) brother of B"]
  C --> B["B (gender unknown)"]
```

Two facts hide in that picture already: A is male (brother), B's gender is unknown, and C is father of **both**. Most wrong answers come from forgetting that siblings share parents.

> **Remember:** Every relation word carries gender information. Brother/son/uncle/father ⇒ male. Sister/daughter/aunt/mother ⇒ female. Spouse/child/sibling/cousin ⇒ gender unknown until stated.

**Vocabulary that exams exploit:**

| Term | Exact meaning |
|---|---|
| Paternal uncle / aunt | Father's brother / father's sister |
| Maternal uncle / aunt | Mother's brother / mother's sister |
| Nephew / niece | Brother's or sister's son / daughter |
| Cousin | Child of any uncle or aunt |
| Son-in-law | Daughter's husband |
| Daughter-in-law | Son's wife |
| Mother-in-law | Spouse's mother |
| Sibling | Brother or sister (gender open) |

> **Trap:** "Uncle" in these exams normally means a parent's brother, not an aunt's husband, unless the clue forces the marriage reading. And a "granddaughter of X" can be a daughter **or** a brother's/sister's daughter — check whether the question pins the direct line.

## 2. Pointing & Portrait Puzzles — Back-Track from "my"

This is NIMCET's favourite form: someone points at a photograph and describes the person through a chain of relations ending at the speaker. The method is mechanical:

1. Start at the word **"my"** (the speaker) — the anchor you know everything about.
2. Resolve the chain **backwards**, one link at a time, replacing each phrase with a concrete person.
3. The last replacement is the answer.

**Worked example (NIMCET 2022 Q62):** Looking at a portrait, Manu says, "Her mother is the wife of my father's son and I have no brother and sister." Back-track from "my":

- "my father's son" — Manu has **no brothers or sisters**, so the only son of his father is **Manu himself**.
- "the wife of my father's son" = **Manu's wife**.
- "Her mother is Manu's wife" ⇒ the person in the portrait is the child of Manu and his wife.

The keyed answer is **His son**. (The portrait is described as "a man", which fixes the child as male.)

> **Trick:** "Only son of my father" = the speaker himself (if male). "Only daughter of my mother" = the speaker herself (if female). "Only son of my father" said by a woman = her brother — the speaker's gender decides everything.

**Worked example (NIMCET 2026 Q86):** Arun (male) says, "She is the daughter of my father's only son."

- "my father's only son" = **Arun himself**.
- "the daughter of Arun" = his **daughter**. Answer: **Daughter**.

**Worked example (NIMCET 2025 Q64):** Mohan introduced Sarita as "the mother of his sister's brother."

- "his sister's brother" = Mohan's sister's brother = **Mohan himself or Mohan's brother** — either way, a son of Mohan's parents.
- That person's mother = Mohan's own **mother**. Answer: **Mother**.

**Worked example (NIMCET 2023 Q52):** Anjali says, "He is the only son of the father of my sister's brother."

- "my sister's brother" = Anjali's **brother**.
- "the father of my brother" = Anjali's **father**.
- "the only son of my father" = Anjali's **brother** (Anjali is female, so the only son is the brother himself).

The person is Anjali's brother — not father, mother or cousin — so the answer is **None of these**. Notice how the option list itself is a hint: when the true relation is missing from the named options, "None of these" is genuinely in play.

```mermaid
flowchart LR
  A["my sister's brother"] --> B["Anjali's brother"]
  B --> C["his father = Anjali's father"]
  C --> D["father's only son = her brother"]
  D --> E["Answer: brother, so None of these"]
```

> **Trap:** "Sister's brother" and "brother's sister" loops always land back on the speaker's own sibling set — they never create cousins or in-laws. Don't let the length of the phrase scare you; each loop collapses in one step.

## 3. Longer Chains — Grandparents, Aunts and the Direct-Line Assumption

When the chain crosses generations, keep drawing rows. The subtle decisions are about **which branch** of the family a phrase points to.

**Worked example (NIMCET 2024 Q75):** Lucky (male) says, "This person is the only child of my paternal grandmother's daughter."

- "my paternal grandmother" = my **father's mother**.
- "her daughter" = my father's sister = my **aunt** (it cannot be my father — he is male).
- "the only child of my aunt" = my **cousin**. Answer: **His cousin**.

The gender logic did the work: grandmother's *daughter* forces the aunt branch, so the child is a cousin, never a brother or himself.

**Worked example (NIMCET 2025 Q72):** "John's mother's father's granddaughter is Maria. What is Maria to John?"

- "John's mother's father" = John's **maternal grandfather**.
- His granddaughter in the **direct line** is a daughter of John's mother — i.e. John's **sister**. Answer: **Sister**.

Strictly, a grandfather's granddaughter could also be a cousin (daughter of the mother's sibling), but the exam intends the direct line when no other branch is mentioned, and "Sister" is the keyed option. When both readings exist, prefer the one that appears in the options.

**Worked example (CUET 2025 Q7):** A woman introduces a man to her husband: "His brother's father is the only son of my grandfather."

- "the only son of my grandfather" = the woman's **father** (the grandfather's only son in her line).
- "his brother's father" = the man's **father** (a brother shares the father).
- So the man's father = the woman's father ⇒ they are siblings; the woman is his **sister**. Answer: **Sister**.

> **Remember:** "X's brother's father" = X's father. "X's sister's mother" = X's mother. Insert these collapses instantly and long chains become two-link chains.

## 4. Relation-Statement Puzzles — Build the Whole Tree

The second big family gives 3–6 short statements ("A is the brother of B…") and asks for one relation. Strategy: translate **every** statement into the tree first, mark genders, then read the answer off the picture. Do not answer statement-by-statement.

**Worked example (NIMCET 2022 Q90):** (1) A is the brother of B. (2) C is the father of A. (3) D is the brother of E. (4) E is the daughter of B. Who is the uncle of D?

- From (4): E is B's daughter; from (3): D is E's brother ⇒ **D is B's son**.
- From (1): A is B's brother ⇒ A is the brother of D's parent ⇒ **A is D's uncle**. Answer: **A**.

**Worked example (JMI 2024 Q100):** A and B are brothers; C and D are sisters; A's son is D's brother. How is B related to C?

- "A's son is D's brother" ⇒ D is a child of A; since C and D are sisters, **C and D are A's daughters**.
- B is A's brother ⇒ B is C's **uncle**. Answer: **Uncle**.

**Worked example (JMI 2023 Q96):** Sunil is the son of Kesav. Simran, Kesav's sister, has a son Maruti and a daughter Sita. Prem is the maternal uncle of Maruti. How is Sunil related to Maruti?

- Kesav and Simran are siblings ⇒ their children Sunil and Maruti are **cousins**. Answer: **Cousin**. (Prem being Maruti's maternal uncle just confirms Prem is Simran's brother — extra information, possibly a distractor; you don't need it.)

> **Trick:** Exams pad these sets with people you never need (Prem, Sita above). Build the tree, circle the two people the question asks about, and ignore every branch that doesn't connect them.

**Worked example (CUET 2024 Q9) — the full-tree classic:** K is the son of A's mother's sister. Q is the daughter of D, who is the father of G and grandfather of A. P is the daughter of H, who is the grandmother of K. D is the husband of H, and G is the husband of L. How is P related to Q?

Strip to the asked pair: **P is a daughter of H; Q is a daughter of D; D is H's husband.** Children of the same couple are siblings ⇒ P is Q's **sister**. Answer: **Sister**. Everything about K, A, G, L is scenery — a deliberate time sink.

```mermaid
flowchart TD
  D["D (+)"] --- H["H (−)"]
  D --> Q["Q (−) daughter"]
  H --> Q
  D --> P["P (−) daughter"]
  H --> P
  D --> G["G (+), husband of L"]
```

## 5. Constraint-Based and Family-Group Puzzles

NIMCET 2026 raised the difficulty: relations plus logical constraints, and a whole-family headcount. The method is still the tree — but now you also **count roles** (fathers, mothers, brothers, sisters) and use elimination.

**Worked example (NIMCET 2026 Q51):** "Mira's mother-in-law's mother is my grandmother. All my mother's offspring are unmarried till date." Which is true?

- Mira's mother-in-law is a **daughter of my grandmother** ⇒ she is **my mother or my aunt**.
- Mira's husband is that woman's son. If the woman were my mother, her son would be my brother — but **all my mother's children are unmarried**, so Mira cannot be married to him.
- Hence the mother-in-law is **my aunt**, and Mira is the wife of **my aunt's son**. Answer: **Mira is the wife of my aunt's son**.

The unmarried constraint is the entire question — underline such absolute statements ("all", "none", "only") the moment you read them.

**Worked example (NIMCET 2026 Q84) — seven-member picnic:** P4 is the sister of P7; P2 is the mother of P6's wife; P6 is the son-in-law of P3; P5 and P7 are grandsons of P3. The group has two fathers, two brothers, two mothers, one sister. Relation between P1 and P4?

- P6 is P3's son-in-law ⇒ P6 married P3's daughter. P2 is the mother of P6's wife ⇒ **P2 and P3 are the senior couple** (P2 = grandmother, P3 = grandfather).
- P5, P7 are P3's grandsons, and P4 is P7's sister ⇒ **P4, P5, P7 are the children** of P6 and his wife.
- The wife of P6 must be one of the seven; the only person left unplaced is **P1** ⇒ P1 is P6's wife and the children's mother.
- So P1 is P4's **mother**: answer **Mother–Daughter**.

Role check: fathers = P3, P6; mothers = P2, P1; brothers = P5, P7; sister = P4. Every headcount matches — always verify the counts at the end.

**Worked example (JMI 2025 Q11):** M has a son Q and a daughter R, no other children. E is the mother of P and the daughter-in-law of M. How is P related to M?

- Daughter-in-law of M = wife of M's son ⇒ **E is Q's wife** (R is a daughter, so her spouse would be a son-in-law).
- E's child P is Q's child ⇒ P is M's **grandchild**. Answer: **P is grandchild of M**. Note the gender of P is never stated — "grandchild", not "grandson", is the safe option.

## 6. Coded Relations — Symbols for Family Links

JMI styles relations as operators. The rule: **decode left to right, build the tree as you go, and check gender at every step.**

**Worked example (JMI 2022 Q97):** A+B means B is the brother of A; A×B means B is the husband of A; A−B means A is the mother of B; A%B means A is the father of B. Which expression shows Q is the grandmother of T?

| Code | Meaning | Gender forced |
|---|---|---|
| A+B | B is A's brother | B male |
| A×B | B is A's husband | B male, A female |
| A−B | A is B's mother | A female |
| A%B | A is B's father | A male |

Test **Q − P + R % T**: Q−P ⇒ Q is P's mother. P+R ⇒ R is P's brother, so R is also Q's child. R%T ⇒ R is T's father. Chain: Q (mother of R) → R (father of T) ⇒ **Q is T's grandmother**. Answer: **Q − P + R % T**.

> **Trick:** Eliminate options by gender before decoding fully. "Grandmother" needs Q female; any option whose first code forces Q male dies instantly. Here P × Q… makes Q a husband (male) — two options eliminated in five seconds. Also check generation count: grandmother = exactly two parent-links above T.

A fast routine for coded sets: (1) fix the target relation and its gender/generation gap; (2) scan each option's codes for a gender contradiction; (3) fully decode only the survivors; (4) verify the chain ends at the target person with the right number of generation hops.

## Shortcut Tricks & Exam Hacks

1. **"Only son of my father" = speaker (if male).** The single most reused collapse in NIMCET history (2022 Q62, 2026 Q86, and inside 2023 Q52).
2. **Back-track from "my".** Start at the speaker, replace one phrase at a time; never start from the far end of the chain.
3. **Loop collapse:** "sister's brother" / "brother's father" style loops reduce to sibling / father in one step.
4. **Gender first, tree second.** Mark +/− from relation words before drawing links; many options die on gender alone (especially coded relations).
5. **"Grandmother's daughter" = aunt; "grandfather's only son" = father.** Memorize these two-turn collapses.
6. **Direct-line preference:** "granddaughter of my mother's father" reads as sister unless a collateral branch is explicitly mentioned or forced by options.
7. **Count roles in group puzzles.** "Two fathers, two mothers, two brothers, one sister" is a checksum — a candidate tree that violates it is wrong.
8. **Absolute constraints are gold.** "No brothers or sisters", "all unmarried", "no other children" each collapse an entire branch of possibilities; use them before anything else.
9. **Ignore scenery people.** CUET 2024 Q9 names six people but needs three. Circle the asked pair and trace only the connecting path.
10. **In-law vocabulary:** mother-in-law = spouse's mother; son-in-law = daughter's husband; daughter-in-law = son's wife. Mixing these up is the top error in constraint puzzles like NIMCET 2026 Q51.

## FAQ — PYQ Patterns

### Q: "Her mother is the wife of my father's son, and I have no siblings" — whose portrait is it?
No siblings ⇒ my father's son = me ⇒ her mother = my wife ⇒ the person is my child; keyed as **his son**. Asked in NIMCET 2022.

### Q: How do I find an uncle from four relation statements?
Chain the sibling links: E is B's daughter, D is E's brother ⇒ D is B's son; A is B's brother ⇒ A is D's uncle. Asked in NIMCET 2022 and the same shape in JMI 2024 (B is C's uncle).

### Q: "He is the only son of the father of my sister's brother" — why is the answer "None of these"?
Collapse the loops: sister's brother = my brother; his father = my father; father's only son = my brother. The relation is "brother", which isn't among father/mother/cousin. NIMCET 2023.

### Q: "The only child of my paternal grandmother's daughter" — who is that?
Grandmother's daughter = my aunt (father's sister); her child = my cousin. NIMCET 2024.

### Q: "The mother of his sister's brother" — how is she related to the speaker?
Sister's brother is the speaker (or his brother); that person's mother is the speaker's own mother. NIMCET 2025.

### Q: "John's mother's father's granddaughter" — sister or cousin?
Direct-line reading: the maternal grandfather's granddaughter is the mother's daughter = John's sister. NIMCET 2025 keyed Sister.

### Q: How do I use an "all unmarried" style constraint?
Mira's mother-in-law is my mother or aunt; my mother's sons are all unmarried, so Mira's husband must be my aunt's son. NIMCET 2026.

### Q: How do I place seven family members with role counts?
Anchor the senior couple via son-in-law/mother clues, hang the grandchildren below, and let elimination assign the last person (P1 = P6's wife ⇒ P1 is P4's mother). Verify fathers/mothers/brothers/sister counts. NIMCET 2026.

### Q: "She is the daughter of my father's only son" — relation?
Father's only son = the male speaker; his daughter = the speaker's daughter. NIMCET 2026.

### Q: Big CUET family statements — how do I avoid drowning?
Extract only the asked pair's parentage: P is H's daughter, Q is D's daughter, D = H's husband ⇒ sisters. CUET 2024.

### Q: "His brother's father is the only son of my grandfather" — how is the woman related to the man?
Both phrases point to the same father ⇒ the woman is the man's sister. CUET 2025.

### Q: How do I decode operator-coded relations like Q − P + R % T?
Decode each code into a tree edge, track forced genders, and count generations: Q mother of P, R brother of P, R father of T ⇒ Q is T's grandmother. Eliminate options where Q's gender turns male. JMI 2022.

### Q: Children of siblings — what relation is that?
Cousins. Sunil (Kesav's son) and Maruti (Simran's son) are cousins because Kesav and Simran are siblings. JMI 2023.

### Q: "E is the daughter-in-law of M and mother of P" — P to M?
Daughter-in-law = son's wife, so P is the son's child = M's grandchild (gender unknown). JMI 2025.

## Quick Revision Sheet

- Draw the tree: generations as rows, + male / − female, "=" marriage, arrows parent→child; unknown gender stays blank.
- Back-track from "my"; resolve one link at a time.
- Only son of my father = me (male speaker); only daughter of my mother = me (female speaker).
- Sister's brother = my brother; brother's father = my father; loops collapse instantly.
- Paternal grandmother's daughter = aunt; her child = cousin.
- Maternal grandfather's granddaughter (direct line) = sister.
- Uncle = parent's brother; nephew/niece = sibling's child; cousins = children of siblings.
- Mother-in-law = spouse's mother; daughter-in-law = son's wife; son-in-law = daughter's husband.
- Group puzzles: anchor the senior couple, place grandchildren, eliminate for the last slot, verify role counts.
- Coded relations: gender-eliminate options first, then decode survivors left to right and count generation hops.
- Absolute clues ("no siblings", "all unmarried", "no other children") collapse branches — apply them first.