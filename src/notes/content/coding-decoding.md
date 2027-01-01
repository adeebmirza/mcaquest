Coding–decoding is a guaranteed scorer: the digest holds **24 questions (12 NIMCET, 4 CUET, 8 JMI)** and every one reduces to finding a letter/digit transformation and applying it mechanically. The families are: constant and position-dependent letter shifts, reversal codes, opposite-letter (Atbash) codes, numeric position codes, symbol/operator substitution, jumbled-letter rearrangement, whole-language substitution, and "X is called Y" conditionals. This note teaches each family with the actual PYQ worked letter by letter, gives the master attack flow, and honestly flags the three digest items whose published keys don't match a clean rule — so you learn the method, not a memorized answer.

## 1. The Master Attack Flow

Before anything, write the alphabet with positions (A=1 … Z=26, EJOTY anchors 5, 10, 15, 20, 25). Then compare the word and its code **letter by letter in a table** and compute code − word for each position.

- All differences equal → **constant shift**.
- Differences form a sequence (+1, −2, +3, −4… or +2, −2, +2, −2…) → **position-dependent shift**.
- Word letters and code letters are the same multiset → **rearrangement/reversal**.
- Each letter maps to its mirror (A↔Z) → **opposite letters (27 − n)**.
- Code is numbers → **positions, position arithmetic, or digit rules**.
- Code uses different words/symbols for things → **substitution**.

```mermaid
flowchart TD
  A["Word + code given"] --> B["Table: code − word<br/>per position"]
  B --> C{All shifts equal?}
  C -->|yes| D["Constant +k shift"]
  C -->|no| E{Shifts form a sequence?}
  E -->|yes| F["Position-dependent shifts"]
  E -->|no| G{Same letters jumbled?}
  G -->|yes| H["Reversal / pair-swap code"]
  G -->|no| I{"Letters map n to 27 − n?"}
  I -->|yes| J["Atbash / opposite letters"]
  I -->|no| K["Numeric or substitution code"]
```

> **Trick:** Test the shift hypothesis on the **first two letters** before building the full table. K→L and O→P (+1, +1) almost guarantees a constant shift; D→F and E→C (+2, −2) immediately screams alternating shifts.

## 2. Constant-Shift Codes (+k)

Every letter moves the same number of steps forward (or back).

**Example (NIMCET 2022 Q65):** KOLKOTA → LPMLPUB. K→L, O→P, L→M, K→L, O→P, T→U, A→B: all **+1**. So MUMBAI → M+1, U+1, M+1, B+1, A+1, I+1 = **NVNCBJ**.

**Example (JMI 2024 Q94):** LONDON → MPOEPO: all +1. DELHI → E, F, M, I, J = **EFMIJ**. (Option EFIMJ transposes the middle letters — a classic distractor; write your result and *then* match, never eyeball.)

**Example (JMI 2022 Q98):** ARUN : CTWP :: RITA : ? Each letter +2 → T, K, V, C = **TKVC**.

> **Trap:** Wrap-around: Y+2 = A, Z+1 = A (and A−1 = Z). Count on the position numbers mod 26 when a shift crosses the ends.

## 3. Position-Dependent Shifts

The shift depends on the letter's position in the word. Compute the shift list from the sample, verify it on a second sample if given, apply to the target.

**Alternating ±2 (NIMCET 2023 Q76):** DENMARK → FCPKCPM.
Shifts: D→F (+2), E→C (−2), N→P (+2), M→K (−2), A→C (+2), R→P (−2), K→M (+2) → pattern **+2, −2 alternating**.
SINGAPORE (9 letters): S+2 = U, I−2 = G, N+2 = P, G−2 = E, A+2 = C, P−2 = N, O+2 = Q, R−2 = P, E+2 = G → **UGPECNQPG**.

**Growing alternating shifts (NIMCET 2025 Q87):** REASON → TDDQSK.
R→T (+2), E→D (−1), A→D (+3), S→Q (−2), O→S (+4), N→K (−3) → **+2, −1, +3, −2, +4, −3** (odd positions climb +2, +3, +4; even positions fall −1, −2, −3).
PRAYER: P+2 = R, R−1 = Q, A+3 = D, Y−2 = W, E+4 = I, R−3 = O → **RQDWIO**.

**Signed growing shifts (NIMCET 2026 Q68):** INDIA → JLGEF: +1, −2, +3, −4, +5.
ROME: R+1 = S, O−2 = M, M+3 = P, E−4 = A → **SMPA**.

**Descending positive shifts (JMI 2022 Q95):** BEAT → GIDV: B→G (+5), E→I (+4), A→D (+3), T→V (+2) → **+5, +4, +3, +2**.
SOUP: S+5 = X, O+4 = S, U+3 = X, P+2 = R → **XSXR**.

**Descending odd negatives (JMI 2022 Q99):** THIN → MCFM: T→M (−7), H→C (−5), I→F (−3), N→M (−1) → **−7, −5, −3, −1**.
PRTV: P−7 = I, R−5 = M, T−3 = Q, V−1 = U → **IMQU**.

**A flagged item (NIMCET 2025 Q79):** SUN → RWK and MOON → LQLR.
Both samples verify the shift list **−1, +2, −3, +4**: S−1 = R, U+2 = W, N−3 = K ✓; M−1 = L, O+2 = Q, O−3 = L, N+4 = R ✓. Applying it to STAR gives S−1 = R, T+2 = V, A−3 = X, R+4 = V → **RVXV**, which *is* among the options. However, the published key marks **RUDY**, which fits no consistent rule extractable from the two samples. Learn the verified method (−1, +2, −3, +4); treat this key as a transcription/answer-key discrepancy and prefer the rule-consistent option in a real exam.

> **Remember:** The shift list is the answer. Write it as a row of signed numbers (+2, −1, +3, −2, …) — the pattern (alternating signs, climbing magnitudes, descending odds) becomes visible instantly, and applying it is pure arithmetic.

## 4. Reversal and Reverse-Plus-Shift Codes

If the code contains the same letters as the word (possibly shifted), test reversal first.

**Example (JMI 2022 Q100):** HEALTH → GSKZDG.
Reverse HEALTH → HTLAEH; shift each −1 → G, S, K, Z, D, G ✓. So the rule is **reverse, then −1**.
NORTH → reverse HTRON → −1 each → **GSQNM**.

**Reverse + numeric positions (NIMCET 2024 Q58):** HEART → 2018010508.
Read as two-digit blocks: 20 18 01 05 08 = T, R, A, E, H — the word **reversed**, each letter written as its 2-digit position. Check LUNGS → reversed S, G, N, U, L = 19 07 14 21 12 = 1907142112 ✓.
BRAIN → reversed N, I, A, R, B = 14 09 01 18 02 → 1409011802; the **last digit is 2**.

> **Trick:** Two-digit numeric codes: chop from the left in pairs (01–26 are letters). If the blocks decode to the word backwards, you've found the rule in one step. Always pad single positions with a leading zero (A = 05… A = 01).

## 5. Opposite Letters (Atbash): n ↔ 27 − n

Each letter maps to its mirror: A↔Z, B↔Y, C↔X… code position = **27 − original position**. Pairs to memorize: AZ BY CX DW EV FU GT HS IR JQ KP LO MN.

**Example (NIMCET 2023 Q83):** IMPACT → RNKZXG.
I(9)→R(18): 9+18 = 27 ✓; M(13)→N(14) ✓; P(16)→K(11) ✓; A(1)→Z(26) ✓ — pure Atbash.
DESCEND: D→W, E→V, S→H, C→X, E→V, N→M, D→W → **WVHXVMW**.

**Numeric Atbash (JMI 2022 Q94):** given D = 23 and H = 19: D(4)→23 and H(8)→19 both satisfy 27 − n. Decode 8767: digit d means letter at position 27 − d → 8→19 = S, 7→20 = T, 6→21 = U, 7→20 = T → **STUT**.

> **Trap:** Atbash is its own inverse — encoding and decoding are the same operation. If a code looks like gibberish with no shift pattern, test A↔Z on one letter before trying anything exotic.

## 6. Numeric and Digit-Rule Codes

**Position codes with a vowel twist (NIMCET 2026 Q60):** TRUTH → 7-18-21-20-8 and FALSE → 6-1-12-19-5 are plain alphabet positions. New rule: **vowels shift +2 before converting**. LOGIC: L = 12; O→Q = 17; G = 7; I→K = 11; C = 3 → **12-17-7-11-3**. (Read rule-change questions twice — the base code and the modification are separate layers.)

**Digit arithmetic (NIMCET 2023 Q89):** 46873 → 91317157.
Chop the code by trying 2d+1 per digit: 4→9, 6→13, 8→17, 7→15, 3→7 → 9|13|17|15|7 ✓. So each digit d → **2d + 1**.
52191 → 11|5|3|19|3 = **1153193**.

**Digit-square code (JMI 2022 Q96):** 213 = 419, 322 = 924, 415 = 16125.
Rule: square the first and last digits, keep the middle: 2²|1|3² = 4|1|9 ✓; 3²|2|2² = 9|2|4 ✓; 4²|1|5² = 16|1|25 ✓.
215 → 4|1|25 = **4125**.

> **Trick:** For digit codes, test per-digit rules (2d+1, d², 9−d) before whole-number arithmetic. The code's *length* is the clue: 5 digits becoming 8 digits means digits expanded independently.

## 7. Symbol and Operator Substitution

Letters/symbols stand for arithmetic operators. Substitute, then evaluate with **BODMAS** — do not evaluate left to right.

**Example (NIMCET 2023 Q85):** E = +, F = −, M = ×, N = ÷.
19 M 5 E 39 N 3 F 8 = 19×5 + 39÷3 − 8 = 95 + 13 − 8 = **100**.

**Example (CUET 2024 Q15):** P = +, A = ×, B = −, J = ÷.
14J2P3A6B7 = 14÷2 + 3×6 − 7 = 7 + 18 − 7 = **18**.

**A flagged item (NIMCET 2023 Q75):** "20 − 10 means 200, 8 ÷ 4 means 12, 6 × 2 means 4" decodes as − → ×, ÷ → +, × → −. Then [(100 − 10) × (1000 ÷ 1000)] + (100 × 10) becomes [(100×10) − (1000+1000)] + (100−10) = 1000 − 2000 + 90 = **−910**, which matches none of the numeric options — "None of these" is the mathematically consistent choice. The published key marks **0**; flag this as a key/transcription discrepancy. The *method* (decode operators, then BODMAS) is what the exam tests.

> **Trap:** After substitution, multiplication and division bind tighter than addition and subtraction. Most wrong answers on operator-substitution items come from left-to-right evaluation.

## 8. Rearrangement (Jumbled-Letter) Codes

Same letters, new order. Number the positions 1…n in the word and write where each goes.

**Adjacent-pair swaps (CUET 2026 Q20):** CONDEMN → CNODMEN.
Positions: C(1)O(2)N(3)D(4)E(5)M(6)N(7) → C(1)N(3)O(2)D(4)M(6)E(5)N(7): **swap 2↔3 and 5↔6**, keep 1, 4, 7 fixed.
TEACHER → T A E C E H R = **TAECEHR**; the blanks (positions 2, 3, 6, 7) are A, E, H, R → option labels **B, C, A, D**.

**Pair-block shuffle (CUET 2025 Q4):** VISHWANATHAN → NAAWTHHSANIV.
Split into pairs: VI|SH|WA|NA|TH|AN. The code is NA·AW·TH·HS·AN·IV = pair4, pair3-reversed, pair5, pair2-reversed, pair6, pair1-reversed.
KA|RU|NA|KA|RA|NA → pair4 = KA, pair3-rev = AN, pair5 = RA, pair2-rev = UR, pair6 = NA, pair1-rev = AK → **KAANRAURNAAK**.

**A flagged item (JMI 2025 Q12):** STUBBORN → VUTAAOSP, and the official key codes SHIPPING as **JITOOHOJ**. This is a known SSC CGL 2017 item; the transcribed samples do not yield a clean reconstructable rule (the same source letter maps differently in the two words, so it is not a pure positional shift). Treat it as an answer-key item: in practice, test the standard families (pair-from-ends, reverse + shift), and if the paper repeats this exact item, the published key answer is JITOOHOJ. Don't burn exam minutes forcing a rule that isn't there.

```mermaid
flowchart LR
  subgraph Word positions
    W1["1:C"] --> W2["2:O"] --> W3["3:N"] --> W4["4:D"] --> W5["5:E"] --> W6["6:M"] --> W7["7:N"]
  end
  subgraph Code positions
    K1["1:C"] --> K2["2:N"] --> K3["3:O"] --> K4["4:D"] --> K5["5:M"] --> K6["6:E"] --> K7["7:N"]
  end
  W2 --> K3
  W3 --> K2
  W5 --> K6
  W6 --> K5
```

> **Trick:** For rearrangement codes, write the permutation as a mapping (2→3, 3→2, 5→6, 6→5). Applying a permutation is then error-proof, even for 12-letter words.

## 9. Substitution Ciphers: Frequency and Elimination

Whole words are coded with shared digits/letters; deduce the mapping by **overlap and elimination**, not by guessing.

**Example (CUET 2024 Q14):** SCOTLAND = 12345678, LOAN = 1435, LOTS = 8124, DAN = 537, SON = 458. Find the code for C.
Letters appearing in the short words: L, O, A, N, T, S, D. Their codes must come from the digits used: LOAN{1,4,3,5}, LOTS{8,1,2,4}, DAN{5,3,7}, SON{4,5,8} → union {1,2,3,4,5,7,8}. SCOTLAND uses digits 1–8; the only digit never claimed by L, O, A, N, T, S, D is **6**, and the only letter left is **C** → C = **6**.

> **Remember:** In substitution sets, you often don't need the full mapping — count which letters and digits remain unpaired. Elimination answers the question in two lines.

## 10. Conditional Naming ("X is called Y")

No cipher at all — a chain of renamings. Answer the real-world question first, then translate **once** through the chain.

**Example (NIMCET 2023 Q56):** yellow→white, white→black, black→green, green→pink, pink→blue, blue→water. Colour of the sky?
Real answer: blue. In the code, blue is called **water**. Answer: **Water**.

> **Trap:** Apply exactly one renaming to the true answer. Chasing the chain further (water is called…?) or answering "Blue" are the two designed mistakes.

## Shortcut Tricks & Exam Hacks

1. **Write A=1…Z=26 with EJOTY anchors before starting.** All letter arithmetic becomes number arithmetic.
2. **First-two-letters test:** equal shifts → constant code; opposite shifts → alternating code. Decide the family in 10 seconds.
3. **Shift list as signed numbers:** +2, −1, +3, −2… patterns (climbing odds, descending evens, alternating signs) become obvious on paper.
4. **Atbash check:** if word position + code position = 27 for one letter, test another; two hits confirm n ↔ 27−n.
5. **Same letters jumbled → permutation, not shift.** Write the position mapping.
6. **Reverse-then-shift is one combined rule** (HEALTH → reverse → −1). Test reversal whenever shift-only fails.
7. **Two-digit numeric codes:** chop in pairs from the left; 01–26 = letters; check for reversal.
8. **Digit codes:** try per-digit rules (2d+1, d², keep-middle) — code length expansion is the tell.
9. **Operator substitution: substitute fully, then BODMAS.** Never left-to-right.
10. **Substitution sets: elimination beats full decoding** — find the unclaimed digit/letter.
11. **"Is called" chains: answer truly, rename once.**
12. **Distractor discipline:** transposed-letter options (EFIMJ vs EFMIJ) are deliberate — write your full code, then match character by character.
13. **Key discrepancies exist** (NIMCET 2023 Q75, NIMCET 2025 Q79, JMI 2025 Q12): trust a rule verified on all given samples over a memorized key.

## FAQ — PYQ Patterns

### Q: A word is coded with every letter moved the same step — how do I apply it fast?
Verify +k on two letters, then shift the target: KOLKOTA→LPMLPUB is +1 → MUMBAI = NVNCBJ (NIMCET 2022 Q65); LONDON→MPOEPO → DELHI = EFMIJ (JMI 2024 Q94); ARUN:CTWP is +2 → RITA = TKVC (JMI 2022 Q98).

### Q: The shifts differ per letter — what patterns should I look for?
Alternating ±2 (DENMARK→FCPKCPM → SINGAPORE = UGPECNQPG, NIMCET 2023 Q76); climbing alternating +2,−1,+3,−2,+4,−3 (REASON→TDDQSK → PRAYER = RQDWIO, NIMCET 2025 Q87); signed climbing +1,−2,+3,−4,+5 (INDIA→JLGEF → ROME = SMPA, NIMCET 2026 Q68); descending +5,+4,+3,+2 (BEAT→GIDV → SOUP = XSXR, JMI 2022 Q95); descending odds −7,−5,−3,−1 (THIN→MCFM → PRTV = IMQU, JMI 2022 Q99).

### Q: What about NIMCET 2025 Q79 (SUN→RWK, MOON→LQLR)?
The samples verify −1,+2,−3,+4, which gives STAR = RVXV (an available option), but the published key marks RUDY — a flagged key discrepancy. Learn the verified shift method.

### Q: How do I recognize and apply opposite-letter codes?
Word + code positions sum to 27: IMPACT→RNKZXG is Atbash → DESCEND = WVHXVMW (NIMCET 2023 Q83). Numeric version: D=23, H=19 means code = 27−n → 8767 = STUT (JMI 2022 Q94).

### Q: The code is the word backwards with a shift — method?
Reverse first, then shift: HEALTH→HTLAEH→−1→GSKZDG; NORTH→HTRON→GSQNM (JMI 2022 Q100). Numeric version: HEART→2018010508 is reversed 2-digit positions; BRAIN→1409011802, last digit 2 (NIMCET 2024 Q58).

### Q: How do I crack numeric codes like 46873 → 91317157?
Per-digit arithmetic: d → 2d+1 → 52191 = 1153193 (NIMCET 2023 Q89). Or digit rules: square first and last, keep middle → 215 = 4125 (JMI 2022 Q96). Plain positions with a vowel +2 twist → LOGIC = 12-17-7-11-3 (NIMCET 2026 Q60).

### Q: Symbols stand for operators — how do I evaluate safely?
Substitute then BODMAS: 19×5 + 39÷3 − 8 = 100 (NIMCET 2023 Q85); 14÷2 + 3×6 − 7 = 18 (CUET 2024 Q15). NIMCET 2023 Q75 decodes to −910 ("None of these" is consistent) though the key marks 0 — flagged discrepancy; the method stands.

### Q: Same letters, different order — how do I find the permutation?
Index positions: CONDEMN→CNODMEN swaps 2↔3 and 5↔6 → TEACHER = TAECEHR, blanks A, E, H, R (CUET 2026 Q20). Pair-block shuffle: VISHWANATHAN→NAAWTHHSANIV reorders 2-letter blocks with reversals → KARUNAKARANA = KAANRAURNAAK (CUET 2025 Q4). JMI 2025 Q12 (STUBBORN/SHIPPING) has no clean reconstructable rule; official key JITOOHOJ — flagged.

### Q: Several words share a digit code — how do I find one letter's code?
Elimination: L, O, A, N, T, S, D claim digits {1,2,3,4,5,7,8}; the leftover digit 6 must be C (CUET 2024 Q14).

### Q: "Blue is called water" — what's the colour of the sky?
Answer truly (blue), rename once (water) — NIMCET 2023 Q56. Never follow the chain further.

## Quick Revision Sheet

- Alphabet positions A=1…Z=26; EJOTY = 5, 10, 15, 20, 25; opposite pairs sum 27 (AZ BY CX DW EV FU GT HS IR JQ KP LO MN).
- Attack: shift table first → constant / sequence / jumble / Atbash / numeric / substitution.
- Shift families: +k; ±k alternating; +2,−1,+3,−2…; +1,−2,+3,−4,+5; +5,+4,+3,+2; −7,−5,−3,−1.
- Wrap around ends: Z+1 = A, A−1 = Z (work mod 26).
- Reversal codes: reverse then shift; numeric = reversed 2-digit positions (pad 01–09).
- Atbash: code = 27 − position; self-inverse.
- Digit codes: 2d+1; square first/last keep middle; vowels +2 before positions.
- Operators: substitute fully, then BODMAS.
- Jumbles: write the position permutation; pair-block shuffles keep 2-letter blocks.
- Substitution sets: eliminate claimed digits/letters; leftover pair is the answer.
- "Is called": true answer, one renaming.
- Flagged keys: NIMCET 2023 Q75 (computes −910, key 0), NIMCET 2025 Q79 (rule gives RVXV, key RUDY), JMI 2025 Q12 (key JITOOHOJ, rule unreconstructable).