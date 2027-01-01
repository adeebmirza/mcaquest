Seating arrangement is the **single biggest reasoning family in NIMCET**: the digest holds 25 NIMCET questions (2022–2026) plus 3 CUET PG questions. NIMCET folds several puzzle types into this family — linear rows, circular tables, stacking, scheduling with blocks, attribute grids and team grouping — and usually attaches 3–5 sub-questions to one setup, so a single correct arrangement can be worth 40+ marks. The 2026 paper alone carried a circular-profession puzzle, a team-formation puzzle, an ambiguous row and a file-attribute grid. This note teaches the solving framework once, then applies it to every pattern that has actually appeared.

## 1. The Universal Solving Framework

Every arrangement puzzle — seats, teams, files or schedules — yields to the same pipeline:

1. **Fix definite clues first.** "X is on the left end", "T is at the bottom", "G must be in Travel" — these are anchors. Place them before reading anything else.
2. **Compress adjacency clues into blocks.** "D follows B immediately" ⇒ glue **[BD]** as one unit. "A precedes E immediately" ⇒ **[AE]**. Blocks turn 5 objects into 3.
3. **Use relative clues next** ("second to the left of", "between"), which need an anchor to bite.
4. **Apply negative clues last** as filters ("not adjacent", "not at an end", "cannot be first") — they eliminate candidate placements rather than create them.
5. **Verify every clue** against the finished arrangement, including the ones you "obviously" satisfied.

```mermaid
flowchart TD
  A["Read all clues once"] --> B["Place definite anchors"]
  B --> C["Glue immediate-adjacency blocks"]
  C --> D["Place relative clues on anchors"]
  D --> E{"Any clue violated?"}
  E -->|yes| F["Try the other branch"]
  F --> D
  E -->|no| G["Verify all clues, answer all sub-Qs"]
```

> **Trick:** In a multi-question set, build the arrangement **once** on your rough sheet, box it, and answer every sub-question by reading it. Re-solving per question is the biggest time leak in this topic.

## 2. Linear Arrangements — Rows, Benches and Queues

For a row of n people facing North (the default unless stated), **left = your left on the page**. If they face **South, left and right flip** — the person's left is now the page's right. Always write the facing direction above your row.

**Worked example (NIMCET 2022 Q64):** U, V, W, X, T on a bench. T next to U; V next to W; W not with X; X on the left end; V second from the right; T right of U and X; T and V together. Where does T sit?

- Anchors: X at seat 1, V at seat 4 (second from right in a 5-seat row).
- T sits next to V ⇒ T at 3 or 5. T also sits next to U and right of U ⇒ U–T adjacent with U left of T. If T = 5, U = 4 = V — clash. So **T = 3, U = 2**.
- W next to V ⇒ W = 5 (seat 3 taken). Check "W not with X": W at 5, X at 1 ✓.
- Row: **X U T V W** ⇒ T sits **between U and V**.

```mermaid
flowchart LR
  X["1: X"] --- U["2: U"] --- T["3: T"] --- V["4: V"] --- W["5: W"]
```

**Worked example (CUET 2024 Q8):** Kamal left of Amrita; Dipak right of Amrita; Ankit between Amrita and Dipak. Who sits at the corners?

- Chain: Kamal < Amrita, and Amrita–Ankit–Dipak consecutive ⇒ **Kamal, Amrita, Ankit, Dipak**. Corners: **Kamal and Dipak**.

**Worked example (NIMCET 2025 Q56):** Queue of P, Q, R, S. Q ahead of P; R between P and S; S at the end. Who is at the front?

- S last, R between P and S ⇒ order …P, R, S. Q ahead of P ⇒ **Q, P, R, S**. Front: **Q**.

**Worked example (NIMCET 2025 Q84):** A next to B; C at an end; D between A and E; E right of D. Who is second?

- "D between A and E" with E right of D ⇒ block **A D E**. A next to B ⇒ B attaches left of A: **B A D E**. C at an end ⇒ **B A D E C**. Second position: **A**.

**When two arrangements survive (NIMCET 2026 Q61):** U, V, W, X, Y, Z in a line. Y between V and Z; W immediately left of V; X not at an end; U immediately right of Z; W far left. Who is 4th from the left?

- W = 1, V = 2 (immediate-left clue). U immediately right of Z ⇒ block **[ZU]**. Y between V and Z ⇒ V … Y … Z. X avoids seats 1 and 6.
- Seats 3–6 hold X, Y, Z, U with [ZU] glued and Y before Z: either **W V X Y Z U** or **W V Y X Z U**. Both satisfy every clue.
- Position 4 is **X or Y** — and that is exactly the keyed option. When clues genuinely under-determine the row, the answer lists the possibilities; test the options instead of forcing uniqueness.

> **Trap:** "Between" in these exams usually means somewhere between (not necessarily adjacent) unless "immediately between" is written. "Immediate left/right" means adjacent; plain "to the left of" means anywhere left.

## 3. Circular Arrangements — Facing Rules and the Compass Trick

For n people around a circle **all facing the centre**:

- **Left = clockwise**, **right = anticlockwise** (verify with the person at the North seat: facing the centre means facing South, so their left hand points East — which is the clockwise direction from North).
- If everyone faces **outward**, both flip: left = anticlockwise.
- **Opposite** = n/2 seats away (only for even n). For 8 seats, opposite = 4 steps; for 6 seats, 3 steps.
- A circle has no "first" seat — **fix one person arbitrarily** to kill rotational duplicates, then place everyone relative to them.

**Compass variant (NIMCET 2023 Q55):** P, Q, R, S, T, U, V, W sit clockwise in that order at equal spacing; V sits at North. Where is S?

- 8 seats ⇒ 45° apart. Count clockwise from V: W(1), P(2), Q(3), R(4), **S(5)** ⇒ 5 × 45° = 225° clockwise from North.
- 180° is South; 225° is 45° past South towards West ⇒ **South-West**.

**Full solve (NIMCET 2024 Q59):** A–H around a round table facing centre. A second to the left of D; D third to the left of E; C third to the right of G; G not an immediate neighbour of E; H opposite E; B between A and C. Who sits opposite A?

Number seats 1–8 clockwise; left = clockwise, right = anticlockwise.

- Fix **E = 1**. D third to E's left ⇒ **D = 4**. A second to D's left ⇒ **A = 6**. H opposite E ⇒ **H = 5**.
- G not adjacent to E ⇒ G ∉ {2, 8}; free seats are {2, 3, 7, 8} ⇒ G ∈ {3, 7}.
- C third to G's right (anticlockwise 3): if G = 3 ⇒ C = 8; if G = 7 ⇒ C = 4 = D ✗. So **G = 3, C = 8**.
- B between A(6) and C(8) ⇒ **B = 7**; the last seat 2 goes to **F**.

Clockwise: **E, F, G, D, H, A, B, C**. Opposite A(6) is seat 2 = **F**. Answer: **F**. (The digest's printed circle order is slightly garbled, but this placement satisfies every clue and reproduces the keyed answer.)

```mermaid
flowchart TD
  E["Seat 1: E"] --> F["Seat 2: F"]
  F --> G["Seat 3: G"]
  G --> D["Seat 4: D"]
  D --> H["Seat 5: H"]
  H --> A["Seat 6: A"]
  A --> B["Seat 7: B"]
  B --> C["Seat 8: C"]
  C --> E
```

(Arrows run clockwise; opposites are E–H, F–A, G–D, B–C.)

**Circular + attributes (NIMCET 2026 Q76):** six analysts around a table facing centre, each in a different domain. Key clues: Finance third to the left of Arjun; Bhavesh immediately between Devika and the Strategy analyst; Eshan not adjacent to Arjun; Marketing opposite HR; Devika = Operations; Farah second to the right of Analytics; Arjun ≠ Finance/HR; Strategy ≠ Farah. Who is Finance?

- Fix Arjun at seat 1 (six seats, left = clockwise). Finance = seat 4.
- Try the block Devika–Bhavesh–Strategy with **Bhavesh = 2, Devika = 3**: then Strategy must be seat 1 = **Arjun** (allowed — he's only barred from Finance/HR).
- Eshan ∉ {2, 6} (not adjacent to Arjun) and seats 2, 3 are taken ⇒ Eshan = 5, so **Farah = 4 (Finance)** and Charu = 6.
- Farah second to the right of Analytics ⇒ Analytics = seat 6 = Charu ✓. Marketing/HR fill seats 2 and 5, which are opposite ✓ — every clue checks out.
- Finance = **Farah**. The lesson: seat the people first using position clues, then let domains fall out of the leftover seats and the "opposite" pairing.

> **Remember:** In 6-seat circles "third to the left" = opposite. In 8-seat circles "third to the left" ≠ opposite (that's fourth). Convert every clue to a seat number and the geometry never confuses you.

## 4. Scheduling with Blocks and a Break

The five-drama set (NIMCET 2022 Q81–Q85) is the template for order-with-constraints puzzles: five dramas A–E in six one-hour slots, one break hour.

Clues: break in hour 3 or 4; show cannot start with A or end with C; **[BD]** glued (D immediately follows B); A not immediately after D; **[AE]** glued (A immediately precedes E).

- Units: [BD], [AE], C, break — four units in six slots, blocks occupying two slots each.
- Break = 3: slots 1–2 must be a block; [AE] can't open (A first ✗) ⇒ **[BD] at 1–2**. Remaining slots 4–6 hold [AE] and C. C can't be last ⇒ C = 4, [AE] = 5–6. A (slot 5) is not immediately after D (slot 2) ✓. Schedule: **B, D, break, C, A, E** — the keyed intended schedule.
- Break = 4: the placement **B, D, C, break, A, E** also passes every clue **as transcribed** (A at 5 follows the break, not D). The published key nonetheless fixes the break at the 3rd hour, so a constraining clue was likely lost in transcription. Flagging honestly: learn the block method; the intended answer chain below uses B, D, break, C, A, E.

Answers read straight off **B, D, break, C, A, E**: break hour = **3rd** (NIMCET 2022 Q81); first drama = **B** (NIMCET 2022 Q82); drama immediately after the break = C, not in {A, D, B} ⇒ **None of these** (NIMCET 2022 Q83); drama after E = nothing, E is last ⇒ **None of these** (NIMCET 2022 Q85).

> **Trap (flagged discrepancy):** NIMCET 2022 Q84 asks "which drama is staged immediately **after** D?" and the key says **B** — but B is staged immediately **before** D (the clue itself says D follows B). The keyed answer only makes sense if "after" is a misprint for "before". Learn the method; in a real paper, if your arrangement is clue-consistent and the key wording contradicts a given clue, trust the clue.

## 5. Stacking — Vertical Linear Arrangements

Stacks are rows turned 90°: "above" = towards position 1 (top), "just above" = immediately above. Anchor the absolute clues, then chain the relative ones.

**Worked example (NIMCET 2026 Q85):** Boxes P, Q, R, S, T stacked. R above S but below Q; T at the bottom; P just above T. Which is on top?

- T = 5 (bottom), P = 4 (just above). Q > R > S fill 1–3 ⇒ **Q, R, S, P, T** top to bottom. Top box: **Q**.

**Worked example (CUET 2026 Q19):** Seven books. Sociology on top; Accountancy immediately below Education, which is immediately below Sociology; Economics immediately above Psychology but not in the middle; Hindi immediately below Psychology.

- Anchor chain: **Sociology(1), Education(2), Accountancy(3)**.
- Block **[Economics, Psychology, Hindi]** needs three consecutive slots from {4, 5, 6, 7}: either 4–6 or 5–7. Economics can't be in the middle (position 4) ⇒ block = 5–7, and **English = 4**.
- Final: **Sociology, Education, Accountancy, English, Economics, Psychology, Hindi**.

> **Trick:** A 3-book block in 4 free slots has only 2 placements — enumerate them and let the negative clue kill one. Blocks + few slots = tiny case trees, never guesswork.

## 6. Attribute-Grid Puzzles — Intersections and Elimination Tables

These give objects with 2–3 attributes and ask for a combination. Two sub-types:

**Type A — pure intersection.** List each attribute's member set and intersect.

- **NIMCET 2022 Q73 (books):** green = {B, C, E, F}; old = {C, E, F} (new are A, B, D); medical = {D, E, F} (law are A, B, C). Old ∩ medical ∩ green = **{E, F}**.
- **NIMCET 2026 Q70 (files):** Excel = {S, T, U}; read-only = {Q, R, T, U}; local-only = complement of cloud {P, Q, S} = {R, T, U}. Intersection = **{T, U}**.

> **Trick:** "Stored only on local disk" = NOT cloud-backed. Convert every negative attribute into a complement set before intersecting — one clean pass, no re-reading.

**Type B — one-to-one assignment grid.** People × dishes × drinks: draw a grid, cross out impossibilities, circle forced cells.

**NIMCET 2024 Q52 (dinner):** Bharat = salad, Chandan = pasta (given). Aditi ≠ pizza ⇒ **Aditi = burger**, Deepika = pizza. Aditi = orange juice (given). Bharat ≠ lemonade, and OJ is taken ⇒ Bharat = water or cola; Deepika ≠ OJ ✓ already; forcing the drink column: Bharat = **water**, Chandan = **lemonade**, Deepika = **cola**. Burger was ordered by **Aditi with orange juice**.

**NIMCET 2023 Q84 (activities):** rules: Gymnastics ⇒ Dance; Karate & Handwork always together; Music and Dance never together. Megan takes 4 ⇒ {K, H, D, G} (M is incompatible with D). Leena = {G, D} (G forces D; no Karate). Omar takes 3 ⇒ {K, H, D}. Pixie takes exactly 1 and is its only subscriber ⇒ Pixie = {M} (every other activity already has 2+ people). Neha takes 1 ⇒ must be **D** (any other choice would break Pixie's exclusivity or the pairing rules). Counts: K = 2, H = 2, G = 2, D = 4, M = 1 ⇒ **3 activities have exactly two subscribers**.

The engine here is **implication rules** (G ⇒ D, K ⇔ H, M ⇒ not D): apply them to every person's basket before counting.

## 7. Grouping & Team Formation

Assign people to vehicles/teams under size and compatibility constraints. Strategy: fill the **most constrained group first**, then use "same profession not together"-style rules as a distributed-pigeonhole.

**The vehicles set (NIMCET 2024 Q84–Q86, repeated as NIMCET 2025 Q69):** A–G in Swift/Creta/Nexon, ≥2 each; 2 engineers, 2 doctors, 3 teachers; same profession never shares a vehicle.

- Swift = **B (male engineer) + G (teacher)** only — "travels with only G" locks Swift at exactly 2.
- Sisters **A, F in Creta**; A ≠ engineer. C (lady doctor) can't join the sisters ⇒ C = **Nexon** (NIMCET 2024 Q85).
- D (male doctor) can't join C (same profession) ⇒ D = **Creta**. A is not engineer and not doctor (D is Creta's doctor) ⇒ A = **teacher**. F can't be teacher (A) or doctor (D) ⇒ F = **engineer** (NIMCET 2024 Q84; repeated as NIMCET 2025 Q69).
- Nexon needs ≥2 ⇒ E joins C; E can't be doctor (C) ⇒ E = teacher. Teachers = **G, E, A** (NIMCET 2024 Q86).

Three sub-questions, one arrangement — this is why the framework pays.

**Team formation (NIMCET 2026 Q52):** seven creators into Travel/Beauty/Tech; Tech exactly 2, no team >3, each ≥2. Hard anchors: G = Travel; C ∈ {Travel, Beauty}; C with B; F with exactly one of A/B, not Travel; A ≠ Beauty; A ≠ B's team; D in Tech ⇒ E in Tech; E ≠ G's team.

- B and C together; F must join A or B outside Travel. Try **Beauty = {B, C, F}** (F with B ✓).
- A ≠ Beauty, A ≠ B's team ✓; G = Travel and A can't be Tech-with-D-E complications — place **A = Travel** with G. Tech = {D, E}: D ⇒ E ✓, E not with G ✓, size 2 ✓, Travel = {G, A} size 2 ✓, all ≤3 ✓.
- Beauty team = **B, F, C**. Every constraint verified — the option that survives the full check is the answer; don't stop at the first clue it satisfies.

> **Trap:** "Only one of them is male" (2024 version) vs "only two are male" (2025 version) — the same puzzle was reprinted with edited gender counts. Read the numbers fresh each time; never trust memory of a "seen before" set.

## 8. Odds and Ends the Exams Fold into This Set

**Figure counting (NIMCET 2022 Q60):** total squares in the given figure = axis-parallel (8 small + 3 of size 2×2 = 11) plus tilted squares from the diagonals (10 small + 3 large = 13) ⇒ **24**. Lesson: count by orientation and size classes; tilted squares are the ones everyone misses.

**Venn-region reading (NIMCET 2024 Q82):** rectangle = married, circle = joint family, triangle = teachers. "Married teachers not in joint family" = rectangle ∩ triangle **minus** circle ⇒ the region labelled **R**. Translate the sentence into set operations before looking at the figure.

**Message counting (NIMCET 2025 Q60):** tally receipts per person from the exchange list: Anand 1, Beena 2, **Chirag 3** (Anand's message + the reminder + Dinesh's reply-all), Dinesh 1, Elango 2 ⇒ **Dr. Chirag** received the most. "Reply All" hits everyone in the original thread — count it once per recipient. Make a receipt table; never count from prose.

**Sentence sequencing (CUET 2024 Q10):** fragments (A) Aryabhatta was (B) Although a great mathematician (C) weak in science (D) right from his school days ⇒ **B, A, C, D**: "Although a great mathematician, Aryabhatta was weak in science right from his school days." The connector "Although" opens; the subject follows the comma. Treat it as a mini-arrangement: the opener is the fragment with no backward reference.

## Shortcut Tricks & Exam Hacks

1. **Definite → blocks → relative → negative.** This clue order solves every arrangement in the digest without backtracking.
2. **Facing flips left/right.** Row facing South: their left = page right. Circle facing centre: left = clockwise, right = anticlockwise; facing outward flips both.
3. **Opposite = n/2 steps.** 6 seats: third-to-left IS opposite. 8 seats: fourth-to-left is opposite.
4. **Fix one person at seat 1 in circles** — rotation is free, so anchoring costs nothing and removes duplicate cases.
5. **Number the seats** and convert every clue to arithmetic (left +k, right −k mod n). Geometry errors vanish.
6. **Glue immediate blocks** ([BD], [AE], [ZU], [Econ-Psy-Hindi]) — fewer units, fewer cases.
7. **Attribute questions = set intersection.** Write each attribute's set, complement the negatives, intersect once.
8. **One-to-one grids:** cross out impossibilities, and whenever a row/column has one cell left, circle it and propagate.
9. **Grouping:** fill the locked group first ("B travels with only G"), then distribute constrained professions with the no-repeat rule.
10. **Ambiguous rows are legal:** if two arrangements survive, the answer is the option listing both possibilities (X or Y). Test options rather than forcing a unique row.
11. **Multi-Q sets:** solve once, box the arrangement, answer all 3–5 sub-questions from it. Re-check the clue list before committing — one missed negative clue poisons every sub-answer.
12. **Count figures by class** (size × orientation); count messages with a receipt table, not by re-reading.

## FAQ — PYQ Patterns

### Q: Five people on a bench with adjacency and position clues — where do I start?
Anchor X at the left end and V second-from-right, then force T next to both V and U: X U T V W, T between U and V. NIMCET 2022.

### Q: Four students photographed on a bench — who's at the corners?
Chain the order: Kamal, Amrita, Ankit, Dipak ⇒ corners Kamal and Dipak. CUET 2024.

### Q: Queue with "ahead of" and "between" clues — who's at the front?
S last + R between P and S + Q ahead of P ⇒ Q, P, R, S ⇒ Q. NIMCET 2025.

### Q: Row where "D between A and E" and "E right of D" — how do I use that?
It builds the block A D E; attach B left of A and C at the end: B A D E C ⇒ second seat is A. NIMCET 2025.

### Q: What if the clues allow two valid rows?
Both W V X Y Z U and W V Y X Z U satisfy the 2026 clues, so position 4 is "X or Y" — pick the option covering both. NIMCET 2026.

### Q: Eight people clockwise with compass seats — how do I locate someone?
45° per seat; S is 5 steps clockwise of V(North) = 225° ⇒ South-West. NIMCET 2023.

### Q: Eight friends facing centre with left/right clues — who's opposite A?
Fix E, convert clues to seat numbers (left = clockwise): E F G D H A B C clockwise ⇒ F opposite A. NIMCET 2024.

### Q: Circular seating plus professions — how do I combine them?
Seat people with position clues first (Bhavesh between Devika and Strategy; Eshan non-adjacent to Arjun), then assign domains via opposite-pairs and leftovers ⇒ Farah is Finance. NIMCET 2026.

### Q: Scheduling dramas with glued pairs and a break hour?
Units [BD], [AE], C, break; A can't open, C can't close ⇒ intended schedule B, D, break, C, A, E. Break = 3rd hour; first = B; after break = C ("None of these"); after E = nothing. NIMCET 2022 asked all five reads. Two key quirks: as transcribed, a break-4 order also passes the printed clues (the key intends break-3), and Q84's key ("B after D") contradicts the clue "D follows B" — read it as "before D".

### Q: Boxes stacked with above/below clues — which is on top?
T bottom, P just above, Q > R > S ⇒ Q on top. NIMCET 2026.

### Q: Seven books with consecutive blocks and a "not in the middle" clue?
Sociology-Education-Accountancy anchor 1–3; the Economics-Psychology-Hindi block can't start at 4 ⇒ English at 4, block at 5–7. CUET 2026.

### Q: Which books/files satisfy three attributes at once?
Intersect the sets: old ∩ medical ∩ green = E, F (NIMCET 2022); Excel ∩ read-only ∩ local-only = T, U (NIMCET 2026).

### Q: Four friends, four dishes, four drinks — how do I grid it?
Place given cells (Bharat salad, Chandan pasta, Aditi OJ), eliminate (Aditi ≠ pizza ⇒ burger), propagate drinks ⇒ Aditi ordered burger with orange juice. NIMCET 2024.

### Q: Activity subscriptions with implication rules — how do I count?
Apply G⇒D, K⇔H, M⊥D to each basket; exclusivity forces Pixie = Music, Neha = Dance ⇒ K, H, G each have exactly 2 subscribers ⇒ 3. NIMCET 2023.

### Q: Seven travellers, three vehicles, profession rules — the full method?
Lock Swift = B+G; sisters in Creta with doctor D; C in Nexon with E; A teacher ⇒ F engineer; teachers G, E, A. NIMCET 2024 (three sub-Qs) and 2025 (repeat with edited gender count).

### Q: Team formation with ten constraints — where do I begin?
Anchor G = Travel and the C–B pair; F joins B outside Travel ⇒ Beauty = {B, F, C}; A with G in Travel; D, E in Tech satisfies every rule. NIMCET 2026.

### Q: Counting squares in a figure with diagonals?
Axis-parallel 11 + tilted 13 = 24; count by size and orientation. NIMCET 2022.

### Q: Which letter marks married teachers outside joint families?
Rectangle ∩ triangle minus circle ⇒ R. Translate to set ops first. NIMCET 2024.

### Q: Who received the most messages in the scientists' exchange?
Receipt table: Chirag 3 (message + reminder + reply-all) beats Beena 2 and Elango 2 ⇒ Dr. Chirag. NIMCET 2025.

### Q: Rearranging sentence fragments into a statement?
Connector-first: "Although a great mathematician, Aryabhatta was weak in science right from his school days" ⇒ B, A, C, D. CUET 2024.

## Quick Revision Sheet

- Clue order: definite anchors → immediate blocks → relative clues → negative filters → verify all.
- Row facing North: left = page left; facing South: flipped.
- Circle facing centre: left = clockwise, right = anticlockwise; outward flips both.
- Opposite seat = n/2 steps away (6 seats: 3rd-to-left = opposite; 8 seats: 4th).
- Fix one person to kill rotation; number seats and do modular arithmetic.
- "Between" ≠ adjacent unless "immediately" is stated.
- Blocks: glue immediate pairs/triples; enumerate their few placements.
- Stacks are vertical rows: top = position 1, "just above" = adjacent.
- Attribute sets: intersect; complement negatives ("local only" = not cloud).
- Grids: cross impossibilities, circle forced cells, propagate.
- Grouping: fill locked groups first; same-profession rule spreads duplicates across groups.
- Two surviving arrangements ⇒ answer is the "X or Y" option.
- Solve a multi-Q set once; reuse the boxed arrangement for every sub-question.
- Squares: count axis-parallel + tilted separately; messages: receipt table; Venn regions: set operations.