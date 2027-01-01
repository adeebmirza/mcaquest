Discrete mathematics is the mathematics of distinct, separated values — logic statements, truth values, sets, relations, and graphs — and it is the backbone of computer science. It matters for MCA prep for a fresh reason: **NIMCET's revised 2026 syllabus adds a Logic component** to its Set Theory unit (connectives, truth tables, tautology), so expect new NIMCET questions even though the digest has none yet from the new unit. JMI J-CAT has been testing this area for years: the digest holds **10 JMI PYQs (2022–2025)** covering converse/contrapositive, De Morgan negation, tautology/contradiction, truth-value evaluation, the handshaking lemma, relation properties, and a factorial digit puzzle. This note teaches the full logic toolkit from scratch — every JMI pattern plus the truth-table skills the new NIMCET unit demands.

## 1. Statements and Connectives

A **statement (proposition)** is a sentence that is definitely true (T) or false (F) — not questions, commands, or opinions. Build compound statements with five connectives:

| Connective | Symbol | Read as | True when… |
|---|---|---|---|
| Negation | ∼p | not p | p is false |
| Conjunction | p ∧ q | p and q | BOTH true |
| Disjunction | p ∨ q | p or q | AT LEAST ONE true |
| Implication | p → q | if p then q | false only when p = T, q = F |
| Biconditional | p ↔ q | p if and only if q | both have the SAME value |

Full truth table (memorize the rows — every logic question reduces to these):

| p | q | p ∧ q | p ∨ q | p → q | p ↔ q |
|---|---|---|---|---|---|
| T | T | T | T | T | T |
| T | F | F | T | F | F |
| F | T | F | T | T | F |
| F | F | F | F | T | T |

**Example 1 (JMI 2024 Q36):** "The compound statement with 'And' is false if ___ of its components are ___." A conjunction p ∧ q needs BOTH parts true; it collapses as soon as **any** component is **false**. Answer: **any, false**.

> **Trap:** The implication p → q is TRUE whenever p is false — "vacuous truth". A false hypothesis promises nothing, so the promise cannot be broken. This single row (F → anything = T) decides most exam evaluations.

> **Remember:** "Or" in mathematical logic is INCLUSIVE (both allowed). "But", "although", "however" all translate to ∧; "if p then q", "p only if q", "q if p", "p is sufficient for q", "q is necessary for p" all translate to p → q.

## 2. Implication Family — Converse, Inverse, Contrapositive

From p → q, three relatives are built:

| Name | Form | Equivalent to original? |
|---|---|---|
| Original | p → q | — |
| Converse | q → p | NO |
| Inverse | ∼p → ∼q | NO |
| Contrapositive | ∼q → ∼p | **YES — always** |

The contrapositive is logically equivalent to the original; the converse and inverse are equivalent to EACH OTHER but not to the original.

```mermaid
flowchart TD
  O["Original: p → q"] -->|"swap"| C["Converse: q → p"]
  O -->|"negate both"| I["Inverse: ~p → ~q"]
  O -->|"swap AND negate"| K["Contrapositive: ~q → ~p"]
  K -.->|"logically equivalent"| O
  C -.->|"equivalent to each other"| I
```

**Example 2 — converse (JMI 2022 Q22):** "If Ram secures 100 marks in maths, then he will get a smartphone" (p → q). Converse = q → p: **"If Ram will get a smartphone, then he secures 100 marks in maths."** Just swap — do NOT negate anything.

**Example 3 — nested contrapositive (JMI 2023 Q24):** contrapositive of p → (∼q → ∼r).

- Treat X = (∼q → ∼r) as one block: contrapositive is ∼X → ∼p.
- Negate the block: ∼(∼q → ∼r) = ∼q ∧ ∼(∼r) = **∼q ∧ r** (negation of an implication, Section 4).
- Answer: **(∼q ∧ r) → ∼p**.

> **Trick:** Contrapositive = swap + negate both. For nested implications, negate the inner implication with the rule ∼(a → b) ≡ a ∧ ∼b — the hypothesis stays, the conclusion flips.

## 3. Tautology, Contradiction, and Truth-Value Evaluation

A **tautology** is true for EVERY assignment of truth values (e.g. p ∨ ∼p); a **contradiction** is false for every assignment (e.g. p ∧ ∼p); anything else is a **contingency**.

**Example 4 — spot the contradiction (JMI 2022 Q26):** (p ∧ ∼q) ∧ (∼p ∧ q). Regroup: (p ∧ ∼p) ∧ (q ∧ ∼q) — contains p AND ∼p, so it is always false: **a contradiction**. No truth table needed: any conjunction containing a variable and its negation dies instantly.

**Example 5 — evaluate at given values (JMI 2023 Q7):** P = T, Q = T, R = F.

Statement 1: (P → (Q → R)) → ((P → Q) → (P → R)).
- Q → R = T → F = F. So P → (Q → R) = T → F = **F**.
- An implication with a FALSE hypothesis is vacuously **T** — stop, no need to evaluate the rest!

Statement 2: P → (Q ∨ R). Q ∨ R = T ∨ F = T; T → T = **T**. Answer: **T, T**.

```mermaid
flowchart TD
  A["Evaluate compound statement"] --> B["Work inside-out: innermost brackets"]
  B --> C{"Node is an implication?"}
  C -->|yes| D{"Hypothesis false?"}
  D -->|yes| E["Whole implication = T (vacuous)"]
  D -->|no| F["Value = value of conclusion"]
  C -->|no| G["Apply AND / OR / NOT row"]
  E --> H["Propagate outward"]
  F --> H
  G --> H
```

> **Trick:** For "which is a tautology?" MCQs, try to make the statement FALSE first (one counterexample kills tautology). For implications, falsify by hypothesis T + conclusion F. Checking one clever assignment beats writing a 8-row table.

> **Remember:** p → (Q → R) style formulas: if the outer hypothesis evaluates to F, the entire implication is T regardless of the messy conclusion — JMI 2023 Q7 was solved in two lines this way.

## 4. Negation and De Morgan's Laws

Negation rules — push ∼ inward, flipping connectives:

- **∼(p ∧ q) ≡ ∼p ∨ ∼q** and **∼(p ∨ q) ≡ ∼p ∧ ∼q** (De Morgan).
- **∼(∼p) ≡ p** (double negation).
- **∼(p → q) ≡ p ∧ ∼q** (the ONLY way an implication fails).
- **∼(p ↔ q) ≡ p ↔ ∼q** (exactly one holds).
- Quantifiers: ∼("all A are B") = "some A is not B"; ∼("some A is B") = "no A is B".

**Example 6 (JMI 2022 Q23):** negate q ∨ ∼(p ∧ r).

∼(q ∨ ∼(p ∧ r)) = ∼q ∧ ∼(∼(p ∧ r)) = **∼q ∧ (p ∧ r)** — De Morgan flips ∨ to ∧, then double negation cancels. Answer: ∼q ∧ (p ∧ r).

**Example 7 — negating a statement in words:** "It is raining and I am happy" negates to "It is NOT raining OR I am NOT happy" — not "it is not raining and I am not happy". And "If it rains, I stay home" negates to "It rains AND I do not stay home" — never another if-then.

> **Trap:** The negation of an implication is NOT an implication. ∼(p → q) = p ∧ ∼q. JMI tests this inside contrapositive-of-nested-implication questions (2023 Q24), where ∼(∼q → ∼r) = ∼q ∧ r.

## 5. Logical Equivalences Worth Memorizing

These identities let you rewrite statements without truth tables:

| Equivalence | Name / use |
|---|---|
| p → q ≡ ∼p ∨ q | implication as OR — the workhorse |
| p → q ≡ ∼q → ∼p | contrapositive |
| p ↔ q ≡ (p → q) ∧ (q → p) | biconditional split |
| p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) | distributive |
| p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) | distributive |
| ∼(p ∧ q) ≡ ∼p ∨ ∼q | De Morgan |
| p ∨ p ≡ p, p ∧ p ≡ p | idempotent |
| p ∨ T ≡ T, p ∧ F ≡ F | domination |
| p ∨ F ≡ p, p ∧ T ≡ p | identity |
| p ∨ (p ∧ q) ≡ p | absorption |

**Example 8 — verify p → q ≡ ∼p ∨ q:** the implication is false only at (T, F); ∼p ∨ q is false only when ∼p = F and q = F, i.e. exactly (T, F). Same failure row → equivalent. This identity converts every implication question into an OR question, where De Morgan applies directly.

**Example 9 — tautology check by rewriting:** (p ∧ q) → p ≡ ∼(p ∧ q) ∨ p ≡ ∼p ∨ ∼q ∨ p ≡ (∼p ∨ p) ∨ ∼q ≡ T ∨ ∼q ≡ **T** — tautology, no table.

> **Trick:** For NIMCET's new "tautology check" items, rewrite → as ∼…∨…, distribute, and hunt for a p ∨ ∼p pair (tautology) or p ∧ ∼p factor (contradiction). Algebra beats 2ⁿ-row tables.

## 6. Graph Basics — the Handshaking Lemma

A **graph** has vertices (people, cities, nodes) and edges (handshakes, roads, links). The **degree** of a vertex = number of edges touching it. Every edge contributes 2 to the total degree (one per endpoint):

**Σ deg(v) = 2E** — the handshaking lemma. Consequence: **the number of odd-degree vertices is always EVEN** (the total is even, and even-degree vertices contribute an even amount, so the odd ones must come in pairs).

```mermaid
flowchart TD
  A["Each edge has 2 endpoints"] --> B["Sum of degrees = 2E (even)"]
  B --> C["Even-degree vertices contribute even sum"]
  C --> D["Odd-degree vertices must sum to even"]
  D --> E["Count of odd-degree vertices is EVEN"]
```

**Example 10 (JMI 2022 Q16):** the number of people on earth who have shaken hands an odd number of times is — model people as vertices, handshakes as edges: odd-degree count is **Even**. (A handshake between two people adds 1 to each degree; even self-referential phrasing cannot break the parity.)

> **Remember:** Handy corollaries: a graph cannot have exactly 1 or 3 odd-degree vertices; Σdeg = 2E lets you find E from a degree list (and spot impossible degree sequences instantly — useful for puzzle counting in reasoning sections too).

## 7. Relations and Existence Statements

Logic meets sets in "which statement is true" items. A relation R on a set is **reflexive** if xRx for ALL x, **symmetric** if xRy ⇒ yRx, **transitive** if xRy and yRz ⇒ xRz.

**Example 11 (JMI 2025 Q19):** on ordered pairs of positive integers, (p,q) R (r,s) ⇔ p − s = q − r, i.e. **p + r = q + s**.

- Reflexive? (p,q)R(p,q) needs p − q = q − p, i.e. p = q — fails for p ≠ q → **not reflexive**.
- Symmetric? p − s = q − r rearranges to r − q = s − p, which is exactly (r,s)R(p,q) → **symmetric**.
- Answer: **Not reflexive but symmetric**. (Rearranging the defining equation into a symmetric form p + r = q + s makes the check trivial.)

**Example 12 — existence statements (JMI 2025 Q20):**

- S1: infinite sets A, B, C with A ∩ (B ∪ C) finite. Take A = evens, B = odds, C = primes-odd… simplest: A disjoint from B ∪ C entirely → intersection EMPTY, and empty is finite. **S1 true.**
- S2: two irrationals with rational sum: x = √2, y = 1 − √2 → x + y = 1. **S2 true.**
- Answer: **Both correct**. Existence claims need just ONE example — construct, don't argue generally.

> **Trick:** To disprove "for all", find one counterexample; to prove "there exist", find one example. JMI's S1/S2 item is two constructions, not two proofs. For relation properties, first rewrite the condition in its cleanest symmetric form.

## 8. Number-Theory Logic — the Factorial Digit Pattern

JMI's discrete section also carries a number-theory counting item worth knowing.

**Example 13 (JMI 2023 Q19):** tens digit of 1! + 2! + 3! + … + 49!.

- **10! onward ends in 00**: 10! contains factors 2 and 5 at least twice (5 and 10 supply two 5s, plenty of 2s), so every term from 10! is divisible by 100 and cannot affect the last two digits.
- Sum the survivors: 1 + 2 + 6 + 24 + 120 + 720 + 5040 + 40320 + 362880 = **409113**.
- Last two digits 13 → tens digit **1**.

> **Remember:** n! ends in 00 from n = 10 (two factors of 5). More generally, trailing zeros of n! = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + … — the same fact powers the number-system trailing-zero questions. For "last k digits of a factorial sum", truncate where the terms become divisible by 10ᵏ.

## Shortcut Tricks & Exam Hacks

1. **Implication false ONLY at T → F.** False hypothesis ⇒ vacuously true. This row answers most evaluation MCQs (JMI 2023 Q7).
2. **Converse = swap; inverse = negate both; contrapositive = swap AND negate.** Only the contrapositive is equivalent to the original.
3. **∼(p → q) = p ∧ ∼q** — negation of if-then is an AND, never an if-then.
4. **De Morgan: flip the connective, negate the parts.** ∼(∨) → ∧ of negations; double negation cancels (JMI 2022 Q23).
5. **Contradiction radar:** a conjunction containing p and ∼p is always false — no table needed (JMI 2022 Q26).
6. **Tautology check:** rewrite p → q as ∼p ∨ q, then look for p ∨ ∼p. To REFUTE tautology, hunt the single falsifying assignment.
7. **AND dies if any part is false; OR lives if any part is true** (JMI 2024 Q36).
8. **Handshaking: Σdeg = 2E ⇒ odd-degree count is even** (JMI 2022 Q16). Also E = (Σdeg)/2.
9. **Relations:** rewrite the defining equation symmetrically before testing; reflexivity must hold for EVERY element, symmetry is an algebraic rearrangement (JMI 2025 Q19).
10. **Existence = one example:** disjoint sets make intersections empty (finite); √2 + (1 − √2) = 1 (JMI 2025 Q20).
11. **Factorial tails:** from 10!, every factorial ends 00; sum only 1!…9! = 409113 for last-two-digit questions (JMI 2023 Q19).
12. **Nested negation order:** work outside-in with De Morgan, inside-out for evaluation; keep ∼(a → b) ≡ a ∧ ∼b ready for contrapositive-of-implication chains.
13. **NIMCET 2026 prep:** the new logic unit lists truth tables, connectives, tautology — drill the 4-row table and the equivalence list in Section 5; no NIMCET PYQ exists yet, so JMI items are your best practice.

## FAQ — PYQ Patterns

### Q: How many people have shaken hands an odd number of times — odd or even?
Even. Handshaking lemma: Σdeg = 2E forces the odd-degree count to be even. JMI 2022 Q16.

### Q: How do I write the converse of "If Ram secures 100 marks, he gets a smartphone"?
Swap hypothesis and conclusion, negate nothing: "If Ram gets a smartphone, then he secures 100 marks." JMI 2022 Q22.

### Q: How do I negate q ∨ ∼(p ∧ r)?
De Morgan: ∼q ∧ ∼∼(p ∧ r) = ∼q ∧ (p ∧ r). JMI 2022 Q23.

### Q: Is (p ∧ ∼q) ∧ (∼p ∧ q) a tautology or contradiction?
Contradiction — it contains p ∧ ∼p, always false. JMI 2022 Q26.

### Q: How do I evaluate implications at given truth values quickly?
Inside-out, using vacuous truth: with P=T, Q=T, R=F, the outer hypothesis P → (Q → R) is F, so the whole implication is T; P → (Q ∨ R) = T → T = T. Both T. JMI 2023 Q7.

### Q: How do I find the contrapositive of p → (∼q → ∼r)?
∼(inner) → ∼p, and ∼(∼q → ∼r) = ∼q ∧ r, giving (∼q ∧ r) → ∼p. JMI 2023 Q24.

### Q: When is an "And" compound statement false?
When ANY component is false. JMI 2024 Q36.

### Q: How do I test reflexivity and symmetry of a relation on ordered pairs?
Reflexive needs the condition for ALL (p,q): p − q = q − p fails unless p = q → not reflexive. Symmetry: p − s = q − r rearranges to the same condition with roles swapped → symmetric. JMI 2025 Q19.

### Q: Can infinite sets have a finite intersection? Can two irrationals sum to a rational?
Yes to both: take A disjoint from B ∪ C (empty intersection); √2 + (1 − √2) = 1. Existence needs one example each. JMI 2025 Q20.

### Q: How do I find the tens digit of 1! + 2! + … + 49!?
Terms from 10! end in 00; sum 1!…9! = 409113 → tens digit 1. JMI 2023 Q19.

### Q: What should I drill for NIMCET's new logic unit?
The five connectives' truth tables, tautology/contradiction identification, De Morgan, and contrapositive equivalence — exactly the JMI patterns above. No NIMCET PYQ from the new unit exists yet; the syllabus lists truth tables, connectives, and tautology explicitly.

## Quick Revision Sheet

- Statement: definitely T or F. Connectives: ∼, ∧, ∨, →, ↔.
- ∧ true only if all true; ∨ false only if all false; → false only at T → F; ↔ true when equal.
- Vacuous truth: F → anything = T.
- Converse q → p; inverse ∼p → ∼q; contrapositive ∼q → ∼p ≡ original.
- p → q ≡ ∼p ∨ q; ∼(p → q) ≡ p ∧ ∼q.
- De Morgan: ∼(p ∧ q) = ∼p ∨ ∼q; ∼(p ∨ q) = ∼p ∧ ∼q; ∼∼p = p.
- Tautology: always T (p ∨ ∼p); contradiction: always F (p ∧ ∼p); else contingency.
- Quantifier negation: ∼all = some-not; ∼some = none.
- Distributive: p ∨ (q ∧ r) = (p ∨ q) ∧ (p ∨ r); absorption: p ∨ (p ∧ q) = p.
- Handshaking: Σdeg = 2E; number of odd-degree vertices is even.
- Reflexive: all xRx; symmetric: xRy ⇒ yRx; transitive: xRy, yRz ⇒ xRz.
- Existence claims: one example suffices; universal claims: one counterexample refutes.
- n! ends in 00 for n ≥ 10; 1! + … + 9! = 409113; trailing zeros = ⌊n/5⌋ + ⌊n/25⌋ + …
- NIMCET 2026 adds logic (truth tables, tautology); JMI has 10 digest PYQs; CUET tests set/logic basics under Thinking & Decision Making.