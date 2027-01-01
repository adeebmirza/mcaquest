Letter and alphabet series are the verbal twin of number series — every letter is secretly a number from 1 to 26, and once you convert, the same difference/ratio machinery applies. The digest holds **13 questions (8 NIMCET, 4 CUET, 1 JMI)**, and several more letter-series items appear inside the number-series papers (JMI 2023 Q100, JMI 2024 Q93). Beyond plain series, this family includes alphabet-rearrangement puzzles ("second half reversed…"), letter-transformation words (LAVISHLY-style), word-formation counts, and letter-grid puzzles. This note gives you the position toolkit (EJOTY, opposite letters), every series pattern asked, and the positional-counting discipline that makes rearrangement questions error-proof.

## 1. The Alphabet Toolkit: Positions, EJOTY, Opposite Letters

Write letters as numbers. **A=1, B=2, … Z=26.** Two memory aids make this instant:

**EJOTY** — the letters at positions **5, 10, 15, 20, 25**. From any anchor, count at most 4 steps: R is 2 after P(16)… or 2 before T(20) → 18.

**Opposite letters sum to 27.** A(1)↔Z(26), B(2)↔Y(25), C(3)↔X(24)… The position of a letter counted **from the right end** = 27 − (position from left). Memorize the pairs as words: **AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN** ("A to Z", "Boy", "Crux", "Dew", "EV", "Furious", "GT", "High School", "Indian Railways", "Jungle Queen", "King Pin", "LOve", "MaN").

| Letter | A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| Letter | N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
| Position | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 |

> **Trick:** "n-th from the right" = (27 − n)-th from the left. "n-th to the right of the m-th letter from the left" = letter number m + n. Convert every positional phrase into a single index **before** touching the alphabet.

```mermaid
flowchart TD
  A[Letter series or puzzle] --> B{Terms are letters?}
  B -->|yes| C["Convert to positions 1-26"]
  C --> D{Constant gaps?}
  D -->|yes| E["Step series: add gap"]
  D -->|no| F{Gaps grow / zig-zag?}
  F -->|growing gaps| G["+2, +3, +4... pattern"]
  F -->|zig-zag| H["Split odd/even chains"]
  B -->|position puzzle| I["Rewrite the alphabet,<br/>compute the index, read off"]
```

## 2. Constant-Step Series (Single and Multi-Letter Terms)

For 3-letter terms, track **each column separately** — each is its own mini-series.

**Example (NIMCET 2022 Q52):** HEC, JGE, LIG, NKI, ?
- 1st letters: H(8), J(10), L(12), N(14) → +2 → **P(16)**
- 2nd letters: E(5), G(7), I(9), K(11) → +2 → **M(13)**
- 3rd letters: C(3), E(5), G(7), I(9) → +2 → **K(11)**
Answer: **PMK**.

**Example (NIMCET 2022 Q58):** JAK, KBL, LCM, MDN, ? → every column steps +1 → N, E, O → **NEO**.

**Example (NIMCET 2022 Q59):** DNN, FQQ, HTT, ?, LZZ → 1st: D, F, H, ?, L → +2 → **J**; 2nd/3rd: N, Q, T, ?, Z → +3 → **W**. Answer: **JWW**.

> **Trap:** In NIMCET 2022 Q59 the columns move at *different* speeds (+2 vs +3). Never assume one step size for the whole term — always split columns.

The same logic covers the letter chains that appeared in the number-series papers: **Z, L, X, J, V, H, T, F, …** splits into two interleaved chains each stepping −2 → **R, D** (JMI 2023 Q100), and **FAG, GAF, HAI, IAH, …** pairs each term with its reversal → next forward term **JAK** (JMI 2024 Q93).

## 3. Growing-Gap Series

When constant steps fail, take differences of positions — they often form 2, 3, 4, 5…

**Example (CUET 2025 Q2):** A, C, F, J, ?, ?
Positions: 1, 3, 6, 10 → gaps +2, +3, +4 → next gaps +5, +6 → 10+5 = 15 = **O**, 15+6 = 21 = **U**. Answer: **O and U** — in the option labels, "(A) and (B) respectively". (These positions 1, 3, 6, 10, 15, 21 are triangular numbers — the letter version of the 2, 6, 12, 20 number pattern.)

**Example (CUET 2026 Q5):** M, N, O, L, R, I, V, ?
Zig-zag → split. Odd positions: M(13), O(15), R(18), V(22) → gaps +2, +3, +4. Even positions: N(14), L(12), I(9), ? → gaps −2, −3, **−4** → 9 − 4 = 5 = **E**.

> **Remember:** Growing gaps and interleaving frequently combine in one question (CUET 2026 Q5 uses both). Split first, then difference each chain.

## 4. Alphanumeric Series: Letters and Numbers Together

Treat the letter part and number part as **two independent series**, solve each, then rejoin. CUET 2025 Q9 asked four at once — a perfect catalogue:

| Chain | Terms | Letter rule | Number rule | Missing |
|---|---|---|---|---|
| A | D4, F6, H8, J10, ? | +2 each: D, F, H, J, **L** | +2 each: 4, 6, 8, 10, **12** | **L12** |
| B | 2B, 4C, 8E, 14H, ? | +1, +2, +3, **+4**: B, C, E, H, **L** | +2, +4, +6, **+8**: 2, 4, 8, 14, **22** | **22L** |
| C | 3F, 6G, ?, 18L, 27P | +1, +2, +3, +4: F, G, **I**, L, P | +3, +5, +7, +9: 3, 6, **11**, 18, 27 | **11I** |
| D | W144, ?, S100, Q81, O64 | −2 each: W, **U**, S, Q, O | squares 12², **11²**, 10², 9², 8² | **U121** |

Work chain C fully: numbers 3, 6, ?, 18, 27 have gaps 3, ?, ?, 9 — odd numbers 3, 5, 7, 9 fit → 6+5 = 11 (check 11+7 = 18 ✓). Letters F(6), G(7), ?, L(12), P(16): gaps 1, ?, ?, 4 → 1, 2, 3, 4 → 7+2 = 9 = **I**. Missing term **11I**.

Chain D: recognize 144, 100, 81, 64 as 12², 10², 9², 8² — the missing square is 11² = 121, letter W(23) − 2 = U(21) → **U121**.

> **Trick:** Numbers like 144, 121, 100, 81, 64 or 4, 9, 16, 25 inside alphanumeric terms are squares — identify the square chain first, it's the fastest anchor.

## 5. Alphabet Rearrangement and Position Counting

These questions rewrite the alphabet (reverse a half, swap segments) and then ask for a letter at some position. Method: **write the new alphabet out**, convert the positional phrase to one index, read off.

**Example (CUET 2025 Q14):** second half of A–Z reversed; find the letter 7th to the right of the 12th from the left.
New series: A B C D E F G H I J K L M | Z Y X W V U T S R Q P O N.
- 12th from left = **L** (first half untouched).
- 7th to the right of the 12th = 12 + 7 = **19th overall**.
- Position 19 = 6th letter of the reversed half (19 − 13 = 6): Z, Y, X, W, V, **U** → answer **U**.

> **Trap:** "7th to the right of the 12th letter" is position 19, not 18 — you move 7 steps *from* the 12th. Off-by-one is the entire difficulty of these questions; write indices under the letters.

**Mirror-image word (NIMCET 2024 Q78):** NABMODINT rearranges to the game **BADMINTON**. Its mirror image reverses the letter order: NOTMIDAB. First and last letters: **N, B**. (A mirror flips left-right, so the string reads backwards; you don't need to mirror each letter's shape for first/last-letter questions.)

## 6. Letter-Transformation Words

Rule applied per letter (vowels vs consonants), then dedupe/sort. Grind it mechanically in a table.

**Example (NIMCET 2023 Q77):** LAVISHLY — consonants → previous letter, vowels → next letter; remove repeats, sort; find 3rd from left.

| Original | L | A | V | I | S | H | L | Y |
|---|---|---|---|---|---|---|---|---|
| Type | cons | vowel | cons | vowel | cons | cons | cons | cons |
| Becomes | K | B | U | J | R | G | K | X |

Letters: K, B, U, J, R, G, K, X → drop the duplicate K → {B, U, J, R, G, K, X} → sorted: **B, G, J, K, R, U, X** → 3rd from left = **J**.

> **Remember:** Vowels = A, E, I, O, U only. Y is a consonant for these puzzles. "Previous letter" of A wraps to Z if needed — check whether the question intends wrap-around (here it never arises).

## 7. Word Formation and Letter-Count Questions

**Can this word be formed? (NIMCET 2023 Q57):** from RECCOMMENDATION.
Inventory: R×1, E×2, C×2, O×2, M×2, N×2, D×1, A×1, T×1, I×1.
- MEDIATE needs M, E, D, I, A, T, E → two E's available ✓ — **formable**.
- COMMUNICATE needs U ✗. MEDICINE needs two I's (only one) ✗. REMAINDER needs two R's (only one) ✗.
Answer: **MEDIATE**. Method: count letter frequencies in the source, then check each option's demands — the *repeated* letters are where options fail.

**How many meaningful words? (NIMCET 2023 Q58):** letters 1, 3, 7, 9 of SEPERATION → S, P, T, O. Words: STOP, SPOT, TOPS, POTS, OPTS, POST → **more than 4**. When options include "more than 4", find 5 quickly and stop — don't enumerate exhaustively.

> **Trick:** Extract the indexed letters first and write them big. Most errors in this family come from miscounting positions (count from 1, left to right), not from vocabulary.

## 8. Odd-One-Out Letter Groups and Letter Grids

**Gap fingerprints (NIMCET 2024 Q62):** HEM, NKS, JGP, OLT — find the odd one.
Convert to positions and take within-term steps:
- HEM: 8, 5, 13 → −3, +8
- NKS: 14, 11, 19 → −3, +8
- OLT: 15, 12, 20 → −3, +8
- JGP: 10, 7, 16 → −3, **+9** ← different
Answer: **JGP**. (The digest's solution writes the gaps as "+3, +8"; the actual moves are back 3, forward 8 — the magnitudes 3 and 8 are what matter, and JGP breaks them.)

**Letter grid (JMI 2023 Q91):** rows (Z, ?, S), (R, O, ?), (?, G, C); each column steps down by 8 positions.
- Column 1: Z(26), R(18), ?(10) → **J**
- Column 2: ?(23), O(15), G(7) → **W**
- Column 3: S(19), ?(11), C(3) → **K**
Missing letters row-wise: row 1 → W, row 2 → K, row 3 → J = **WKJ**.

```mermaid
flowchart LR
  subgraph Column 1
    C11["Z (26)"] --> C12["R (18)"] --> C13["J (10)"]
  end
  subgraph Column 2
    C21["W (23)"] --> C22["O (15)"] --> C23["G (7)"]
  end
  subgraph Column 3
    C31["S (19)"] --> C32["K (11)"] --> C33["C (3)"]
  end
```

> **Trick:** In letter grids, test **columns** as often as rows — exam grids (like this −8-per-column one) frequently hide the rule vertically. Convert everything to numbers; the arithmetic pattern then jumps out.

## Shortcut Tricks & Exam Hacks

1. **EJOTY = 5, 10, 15, 20, 25.** Any letter's position is ≤4 steps from an anchor.
2. **Opposite letters sum to 27**: AZ BY CX DW EV FU GT HS IR JQ KP LO MN. Position from right = 27 − position from left.
3. **Multi-letter terms: one column = one series.** Solve columns independently; they may step at different speeds.
4. **Convert to numbers immediately** — letter series are number series in disguise; run the same differences → growing gaps → interleaved checklist.
5. **Triangular positions 1, 3, 6, 10, 15, 21** (A, C, F, J, O, U) = growing gaps +2, +3, +4…
6. **Zig-zag letters → split odd/even chains** before anything else.
7. **Alphanumeric: letters and numbers are separate series**; squares (64, 81, 100, 121, 144) are the fastest number anchor.
8. **Position phrases → single index:** "7th right of 12th from left" = 19th. Write the modified alphabet with indices; never count in your head.
9. **Word formation: count frequencies**, especially repeated letters — that's where wrong options fail (two I's, two R's, missing U).
10. **"More than 4 words" option:** find 5 and stop.
11. **Odd-one-out groups: compute gap pairs** (−3,+8) for every option; the misfit breaks the fingerprint.
12. **Mirror image of a word = reversed letter order** (BADMINTON → NOTMIDAB).

## FAQ — PYQ Patterns

### Q: How do I solve 3-letter term series like HEC, JGE, LIG, NKI?
Split into three column-series and step each: all +2 here → PMK (NIMCET 2022 Q52). Same method: JAK, KBL… → NEO (NIMCET 2022 Q58); DNN, FQQ… → JWW where columns step +2 and +3 (NIMCET 2022 Q59).

### Q: Letter gaps aren't constant — what pattern next?
Growing gaps: A, C, F, J → +2, +3, +4, +5, +6 → O, U (CUET 2025 Q2). These are triangular-number positions.

### Q: The letter series alternates up and down — how to handle?
Split odd/even positions: M, N, O, L, R, I, V, ? → forward chain +2, +3, +4 and backward chain −2, −3, −4 → E (CUET 2026 Q5). Z, L, X, J… → two −2 chains → R, D (JMI 2023 Q100).

### Q: How do I solve mixed letter-number series like D4, F6, H8, J10?
Two independent series: letters +2, numbers +2 → L12. CUET 2025 Q9 also used growing gaps (2B, 4C, 8E, 14H → 22L), odd-number gaps (3F, 6G, ? → 11I), and descending squares with −2 letters (W144, ? → U121).

### Q: The alphabet's second half is reversed — how do I find a letter at a position?
Write the new alphabet, convert the phrase to one index: 12th from left = L; 7th to its right = 19th overall = U (CUET 2025 Q14). Beware off-by-one: "7th to the right of X" means X + 7.

### Q: Consonants shift back, vowels shift forward, then sort — what's the method?
Tabulate per letter: LAVISHLY → K, B, U, J, R, G, K, X; dedupe and sort → B, G, J, K, R, U, X; 3rd = J (NIMCET 2023 Q77). Y counts as a consonant.

### Q: Which word can be formed from the letters of a given word?
Frequency-check the source: RECCOMMENDATION has two E's but one I, one R, no U → MEDIATE works (NIMCET 2023 Q57). Repeated-letter demands kill the other options.

### Q: How many meaningful words from selected letters of a word?
Extract indexed letters (1, 3, 7, 9 of SEPERATION = S, P, T, O), permute mentally: STOP, SPOT, TOPS, POTS, OPTS, POST → "more than 4" (NIMCET 2023 Q58).

### Q: How do I find the odd one out among letter groups?
Compute position gaps per term: HEM, NKS, OLT all move (−3, +8); JGP moves (−3, +9) → JGP (NIMCET 2024 Q62).

### Q: A word is rearranged into a game's name, then mirror-imaged — first/last letters?
Unscramble (NABMODINT → BADMINTON), reverse for the mirror (NOTMIDAB) → first N, last B (NIMCET 2024 Q78).

### Q: How do I solve a 3×3 letter grid with missing entries?
Convert to positions and find the row/column step: columns fall by 8 → missing W, K, J row-wise = WKJ (JMI 2023 Q91).

### Q: Letter terms that reverse each other, like FAG, GAF, HAI, IAH?
Pair terms as reversals; the next forward term advances the first letter F, H, J and keeps the middle A → JAK (JMI 2024 Q93).

## Quick Revision Sheet

- A=1 … Z=26; EJOTY anchors 5, 10, 15, 20, 25.
- Opposite pairs sum 27: AZ BY CX DW EV FU GT HS IR JQ KP LO MN; from-right position = 27 − from-left.
- Multi-letter terms: solve each column separately (steps may differ per column).
- Growing gaps +2, +3, +4… → triangular positions A, C, F, J, O, U.
- Zig-zag → odd/even chains; each chain gets its own gap pattern.
- Alphanumeric = two series; look for square chains 64…144.
- Position phrases: "k-th right of m-th from left" = index m + k; write the rewritten alphabet with indices.
- Transformations: vowels A, E, I, O, U forward, consonants (incl. Y) back; then dedupe + sort.
- Word formation: letter-frequency check; repeated letters are the trap.
- Mirror image = reversed string; odd-one-out = gap fingerprint; grids: test columns too.