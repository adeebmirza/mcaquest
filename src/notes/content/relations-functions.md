Relations and functions are the most consistently tested algebra topic after sets: 32 real PYQs in our record (NIMCET 16, JMI 16), and NIMCET averages 5–6 questions per year from the sets/relations/functions cluster. JMI asks definition-level checks (reflexive? symmetric? one-one?), while NIMCET pushes into counting functions, domains with greatest-integer traps, odd-function disguises, and piecewise compositions. This note covers every one of those patterns with full working, plus the counting formulas (nᵐ, ⁿPₘ, Bell numbers) that turn "how many" questions into 20-second answers.

## 1. Relations as Sets of Ordered Pairs

A **relation** R from A to B is any subset of A × B. On a set A with n elements there are 2^(n²) possible relations. A pair (a, b) ∈ R is often written aRb.

**Counting pairs of a rule-defined relation (NIMCET 2025 Q23):** A = {1, …, 20}, R = {(x, y) : y = 2x − 7} ⊆ A × A. Both coordinates must land in A:
- y = 2x − 7 ≥ 1 → x ≥ 4; y ≤ 20 → x ≤ 13.5 → x ≤ 13.
- x = 4 gives y = 1; x = 13 gives y = 19. Valid x: 4 … 13 → **10 pairs**.

> **Trick:** For R = {(x, y) : linear rule} on {1, …, n}, solve the double inequality 1 ≤ rule(x) ≤ n and count integers. Don't list pairs — bound x.

**Relations vs functions at infinite scale (NIMCET 2026 Q5):** R ⊆ ℕ × ℕ with Rₐ = {b : (a, b) ∈ R}. "At most one b per a" does NOT make R a function — a function must also be **defined for every a** (Rₐ could be empty). The true statement: if some Rₐ is infinite, then Rₐ and R have the **same cardinality** — both are countably infinite (ℵ₀), since Rₐ ⊆ R ⊆ ℕ × ℕ and ℕ × ℕ is countable. Any infinite subset of a countable set is countable.

## 2. Reflexive, Symmetric, Transitive — the Three Checks

For a relation R on set A:

| Property | Requirement | Fast check |
|---|---|---|
| Reflexive | (a, a) ∈ R for EVERY a ∈ A | all n diagonal pairs present |
| Symmetric | (a, b) ∈ R ⇒ (b, a) ∈ R | every off-diagonal pair has its mirror |
| Transitive | (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R | every 2-step chain has its shortcut |

**Worked example (JMI 2022 Q40, repeated as JMI 2024 Q1):** R = {(1,1), (2,2), (3,3), (1,2), (2,3), (1,3)} on {1, 2, 3}.
- Reflexive: all three diagonal pairs ✓.
- Symmetric: (1,2) ∈ R but (2,1) ∉ R ✗.
- Transitive: the only chain is (1,2), (2,3) → needs (1,3), which is present ✓.
Answer: **reflexive but not symmetric** (it IS transitive — check before choosing "neither" options).

**Vacuous transitivity (JMI 2024 Q2):** R = {(1, 2)} on {1, 2, 3}. There is no chain (a,b), (b,c) at all, so transitivity holds **vacuously** — a rule with no applicable case is never violated. Not reflexive (no diagonals), not symmetric (no (2,1)). Answer: **transitive**.

**Definition one-liner (JMI 2024 Q6):** "(a₁, a₂) ∈ R implies (a₂, a₁) ∈ R" is the definition of **symmetric**. Free mark.

**Real-number relations (JMI 2022 Q41):** xRy iff x − y + √2 is irrational.
- Reflexive: x − x + √2 = √2, irrational ✓.
- Symmetric: take x = √2, y = 0: x − y + √2 = 2√2 irrational, but y − x + √2 = 0 rational ✗.
- Transitive: x = √2, y = 2√2, z = √2… check xRy (−√2 + √2 = 0? rational — pick other witnesses); standard counterexamples break it. Answer: **reflexive** only.

**Modular relations (NIMCET 2026 Q2):** on {1, …, 10}, a ∼ b iff 3 | (a − 2b). Since −2 ≡ 1 (mod 3), a − 2b ≡ a + b (mod 3), so **a ∼ b ⟺ a + b ≡ 0 (mod 3)**.
- Symmetric: a + b = b + a ✓.
- Reflexive: needs 2a ≡ 0, i.e. 3 | a — fails for a = 1 (1 − 2 = −1 not divisible by 3) ✗.
- Transitive: 1 ∼ 2 and 2 ∼ 1, but 1 ≁ 1 ✗.
Answer: **symmetric but neither transitive nor reflexive**.

> **Trick:** Reduce the divisibility condition mod m FIRST (−2b ≡ +b mod 3). "a + b ≡ 0" is visibly symmetric; "a − b ≡ 0" would be the equivalence relation. One sign changes everything.

**Counting consequence (NIMCET 2023 Q42):** a reflexive relation on a 10-element set must contain all 10 diagonal pairs, so its size m satisfies **m ≥ 10** (up to 100). Reflexive ⇒ m ≥ n; equivalence on n elements has size between n and n².

```mermaid
flowchart TD
  A["Relation R on set A"] --> B{"All (a,a) present?"}
  B -->|no| C["Not reflexive"]
  B -->|yes| D["Reflexive"]
  C --> E{"Every (a,b) has mirror (b,a)?"}
  D --> E
  E -->|no| F["Not symmetric"]
  E -->|yes| G["Symmetric"]
  F --> H{"Every chain (a,b),(b,c)<br/>has shortcut (a,c)?"}
  G --> H
  H -->|"yes (or no chains)"| I["Transitive"]
  H -->|no| J["Not transitive"]
  I --> K{"All three hold?"}
  K -->|yes| L["Equivalence relation"]
```

## 3. Equivalence Relations & Partitions

An **equivalence relation** is reflexive + symmetric + transitive. Equivalence relations on A correspond exactly to **partitions** of A (the equivalence classes are the blocks).

- **Smallest** equivalence relation: the identity {(a, a)} — n pairs.
- **Largest** equivalence relation: A × A — everything related to everything. Hence ANY relation S on A satisfies **S ⊆ R** when R is the largest equivalence relation (JMI 2022 Q49).
- **Counting equivalence relations = counting partitions = Bell numbers:** B(1) = 1, B(2) = 2, B(3) = **5**, B(4) = 15, B(5) = 52. On {1, 2, 3} the 5 partitions are: {123}; {1}{23}; {2}{13}; {3}{12}; {1}{2}{3} → **5 equivalence relations** (JMI 2024 Q4).

> **Remember:** Memorize Bell numbers 1, 2, 5, 15, 52. "Maximum number of equivalence relations on a 3-set" is a repeated JMI one-liner.

## 4. Functions — Definition, Evaluation & Functional Equations

A **function** f : A → B assigns to EVERY element of A EXACTLY ONE element of B. Two failure modes: an input with no image (not total), or an input with two images (not well-defined).

**Pair-set check (JMI 2023 Q5):** which lists are functions? (i) {(1,(a,b)), (2,(b,c)), (3,(c,a)), (4,(a,b))} — inputs 1,2,3,4 all distinct ✓ (repeated OUTPUTS are fine). (ii) input 1 appears twice with different images ✗. (iii) all three inputs map to (a,b) — constant function, legal ✓. (iv) input 1 repeats with different images ✗. Answer: **i and iii**.

**Evaluation (JMI 2025 Q33):** f(x) = x² + 3x − 4 → f(−1) = 1 − 3 − 4 = **−6**. Substitute carefully with signs.

**"Not defined" trap (JMI 2024 Q7):** f : ℝ → ℝ, f(x) = 1/x. At x = 0 there is no value, so f is **not defined** as a function on all of ℝ — you cannot even ask one-one/onto. Always check the domain covers the declared source set.

**Functional-equation substitution (NIMCET 2024 Q9):** f((1 − x)/(1 + x)) = x + 2; find f(1).
Set the inner expression equal to the target: (1 − x)/(1 + x) = 1 → 1 − x = 1 + x → x = 0. Then f(1) = 0 + 2 = **2**.

> **Trick:** For f(g(x)) = expression questions asking f(k), solve g(x) = k and plug that x into the right side. No need to find the general formula for f.

**Polynomial interpolation trick (NIMCET 2023 Q31):** f has degree 4, f(n) = n + 1 for n = 1, 2, 3, 4, and f(0) = 25. Find f(5).
- f(x) − (x + 1) vanishes at 1, 2, 3, 4 → f(x) = k(x−1)(x−2)(x−3)(x−4) + x + 1.
- f(0) = k(−1)(−2)(−3)(−4) + 1 = 24k + 1 = 25 → k = 1.
- f(5) = (4)(3)(2)(1) + 6 = 24 + 6 = **30**.

**Greatest-integer inside trig (NIMCET 2024 Q32):** f(x) = cos[π²]x + cos[−π²]x. π² ≈ 9.87, so [π²] = 9 and [−π²] = **−10** (floor goes DOWN, not toward zero). f(x) = cos 9x + cos 10x; f(π/2) = cos(9π/2) + cos(5π) = 0 + (−1) = **−1**.

## 5. Types of Functions & Counting Them

- **One-one (injective):** different inputs → different outputs. For real functions, strictly monotonic ⇒ one-one.
- **Onto (surjective):** range = codomain.
- **Bijective** = both; only bijections have inverse functions.

**Worked checks:** f(x) = 3x on ℝ is strictly increasing (one-one) and hits every y via x = y/3 (onto) → **one-one onto** (JMI 2024 Q5). The floor function f : ℝ → ℤ, f(x) = [x], hits every integer (f(n) = n, onto) but f(1.2) = f(1.5) = 1 (not one-one) → **onto but not one-to-one** (JMI 2023 Q9).

**Inverse existence (JMI 2024 Q3):** on A = {1,2,3}, the map {(1,2), (2,1), (3,1)} sends both 2 and 3 to 1 — not one-one, **no inverse**. The other options are bijections (permutations).

**Counting formulas (the exam gold):** for |A| = m, |B| = n:

| Count | Formula | Example |
|---|---|---|
| All functions A → B | nᵐ | 3 → 5: 125 |
| One-one functions (m ≤ n) | ⁿPₘ = n!/(n−m)! | 3 → 5: 60 |
| Bijections (m = n) | n! | 3 → 3: 6 |
| Onto functions | Σ(−1)ᵏ ⁿCₖ (n−k)ᵐ | 3 → 2: 6 |

**Worked example (NIMCET 2024 Q19):** one-one f : {1,2,3} → {a,b,c,d,e}: 5 × 4 × 3 = **60**. (125 = all functions, 243 = 3⁵ reversed — classic decoys.)

**Constrained injections (NIMCET 2026 Q3):** injective f : {1,2,3,4} → {1,…,8} with even inputs mapping to even outputs.
- Even inputs {2, 4} → 4 even outputs, injectively: 4 × 3 = 12 ways.
- Odd inputs {1, 3} → remaining 6 values: 6 × 5 = 30 ways.
- n = 360 = 2³ × 3² × 5¹ → a + b + c = 3 + 2 + 1 = **6**.

> **Trick:** Handle the CONSTRAINED inputs first (they have fewer choices), then let the free inputs use everything left over. Multiply, then prime-factorize if the answer is asked as exponents.

```mermaid
flowchart TD
  A["f : A → B, |A| = m, |B| = n"] --> B{"What to count?"}
  B -->|"all functions"| C["nᵐ"]
  B -->|"one-one"| D{"m ≤ n?"}
  D -->|yes| E["n × (n−1) × … × (n−m+1)"]
  D -->|no| F["0 — pigeonhole"]
  B -->|"bijections"| G{"m = n?"}
  G -->|yes| H["n!"]
  G -->|no| I["0"]
  B -->|"constrained one-one"| J["Place constrained inputs first,<br/>then free inputs on leftovers"]
```

## 6. Domain Finding — the Checklist Method

The domain is every x where the formula makes sense. Run the checklist and INTERSECT all conditions:

| Piece | Condition |
|---|---|
| √(even root) | radicand ≥ 0 |
| 1/g(x) | g(x) ≠ 0 |
| log g(x) | g(x) > 0 (base > 0, ≠ 1) |
| sin⁻¹x, cos⁻¹x | −1 ≤ x ≤ 1 |
| [x] in denominator | x ∉ [0, 1) — floor is 0 there |

**Worked example (JMI 2023 Q10):** √(x−3) + √(x−4): need x ≥ 3 AND x ≥ 4 → **x ≥ 4**. Intersection, not union.

**Worked example (JMI 2022 Q43):** √(|x−2| − 1) + √(3 − |x−2|).
- |x−2| ≥ 1 → x ≤ 1 or x ≥ 3.
- |x−2| ≤ 3 → −1 ≤ x ≤ 5.
- Intersect: **[−1, 1] ∪ [3, 5]**. Substitute t = |x − 2| ∈ [1, 3] to see it instantly.

**Worked example (NIMCET 2022 Q42):** f(x) = cos⁻¹x / [x].
- cos⁻¹x needs −1 ≤ x ≤ 1.
- [x] ≠ 0 kills [0, 1). On [−1, 0): [x] = −1 ✓. At x = 1: [x] = 1 ✓.
- Domain: **[−1, 0) ∪ {1}** — the lonely point x = 1 is the trap; most students drop it.

> **Trap:** [x] = 0 on the whole interval [0, 1), not just at x = 0. And [x] jumps to 1 exactly AT x = 1, so closed endpoints of inverse-trig domains can survive.

## 7. Even/Odd, Inverses & Compositions

**Even:** f(−x) = f(x) (symmetric about y-axis). **Odd:** f(−x) = −f(x) (symmetric about the **origin**).

**The log-odd family (NIMCET 2022 Q41, NIMCET 2023 Q24):** f(x) = log(x + √(x² + 1)).
f(−x) = log(√(x²+1) − x). Multiply inside by the conjugate: (√(x²+1) − x)(√(x²+1) + x) = 1, so √(x²+1) − x = 1/(x + √(x²+1)) and f(−x) = −f(x) → **odd**, graph symmetric about the **origin**. The same works for log(x³ + √(x⁶ + 1)) — any log(u + √(u² + 1)) is odd in u, and u = x³ is odd.

> **Remember:** Whenever you see log(x + √(x² + 1)) (it is sinh⁻¹x), answer "odd / origin symmetry" without computing. NIMCET has asked it twice.

**Odd-part extraction (JMI 2022 Q42):** f(x) = ax³ + bx² + cx − 5 with f(−7) = 7; find the range of f(7) + 17cos x. The intended reading treats g(x) = f(x) + 5 as odd (odd-degree terms only), so g(−7) = 12 = −g(7) → f(7) = −12 − 5 = **−17**. Then f(7) + 17cos x ∈ [−17 − 17, −17 + 17] = **[−34, 0]**. Technique: split f into odd part + constant; odd part flips sign, constant doesn't. (Note: with the bx² term literally present this needs b = 0; the exam's intent is the odd-part trick.)

**Finding an inverse (NIMCET 2022 Q37):** f(x) = (10ˣ − 10⁻ˣ)/(10ˣ + 10⁻ˣ).
- Multiply top and bottom by 10ˣ: y = (10²ˣ − 1)/(10²ˣ + 1).
- Solve: y·10²ˣ + y = 10²ˣ − 1 → 10²ˣ(1 − y) = 1 + y → 10²ˣ = (1+y)/(1−y).
- x = (1/2)log₁₀((1+y)/(1−y)) → **f⁻¹(x) = (1/2)log₁₀((1+x)/(1−x))**.
Recipe: write y = f(x), solve for x, swap names. The componendo-dividendo step (y = (t−1)/(t+1) ⇒ t = (1+y)/(1−y)) is worth memorizing.

**Piecewise functions (NIMCET 2023 Q46):** f(x) = −1 on [−2, 0], x − 1 on [0, 2]. Test each claim on 0 ≤ x ≤ 1: f(|x|) = f(x) = x − 1; |f(x)| = |x − 1| = 1 − x. Then f(|x|) + |f(x)| = (x−1) + (1−x) = **0, not 1** — that statement is FALSE. On [1, 2]: |f(x)| = x − 1, so f(|x|) − |f(x)| = 0 ✓. Method: on each sub-interval, resolve |x| first, then which branch applies, then the outer modulus.

**Composition of piecewise functions (NIMCET 2026 Q33):** f(x) = 1 if |x| ≤ 1 else 0; g(x) = 2 − x² if |x| ≤ 2 else 2. h = f∘g equals 1 iff |g(x)| ≤ 1.
- For |x| ≤ 2: |2 − x²| ≤ 1 → 1 ≤ x² ≤ 3 → **1 ≤ |x| ≤ √3**.
- For |x| > 2: g = 2, |g| = 2 > 1 → h = 0 there.
Answer: h(x) = 1 throughout **1 ≤ |x| ≤ √3**. Work OUTSIDE-IN: f's condition on its input becomes an inequality on g(x).

**Signum composition (NIMCET 2025 Q41):** h(x) = sgn(g(x)). sgn is defined on ALL of ℝ (sgn 0 = 0), so h has **exactly the same domain** as g — the claim that the domains differ is NOT true. Continuity is a different story: h breaks wherever g crosses 0.

```mermaid
flowchart LR
  A["x"] --> B["g(x) — inner function"]
  B --> C{"abs(g(x)) ≤ 1?"}
  C -->|yes| D["f(g(x)) = 1"]
  C -->|no| E["f(g(x)) = 0"]
  D --> F["Solve inequality on x<br/>using each branch of g"]
  E --> F
```

## Shortcut Tricks & Exam Hacks

1. **Reflexive on n elements ⇒ at least n pairs.** Symmetric fails on ONE missing mirror; transitive holds vacuously when no chain exists.
2. **Divisibility relations: reduce mod m first.** a − 2b ≡ a + b (mod 3) → symmetric only. a − b ≡ 0 would be full equivalence.
3. **Equivalence relations = partitions = Bell numbers 1, 2, 5, 15, 52.** Largest equivalence = A × A ⊇ every relation.
4. **Counting:** all functions nᵐ; one-one ⁿPₘ; bijections n!; constrained injections — restricted inputs first.
5. **f(g(x)) = h(x), find f(k):** solve g(x) = k, plug into h. No general formula needed.
6. **Degree-d polynomial with d known values:** f(x) = k·Π(x − roots) + pattern; use the extra condition to fix k.
7. **Domain = AND of all conditions.** [x] = 0 on [0, 1); [−π²] = −10 (floor rounds down); cos⁻¹ needs [−1, 1].
8. **log(x + √(x²+1)) is odd** — conjugate product = 1. Instant "origin symmetry" answers.
9. **Inverse of (t − 1)/(t + 1) form:** 10²ˣ = (1+y)/(1−y); remember componendo-dividendo.
10. **Piecewise composition: outside-in.** Convert the outer function's condition into an inequality on the inner function, branch by branch.
11. **sgn ∘ g keeps g's domain** (sgn 0 = 0); continuity is lost at zeros of g, not domain.
12. **f = odd part + constant:** f(−a) + f(a) = 2·constant. JMI's cubic-plus-constant question is this in disguise.

## FAQ — PYQ Patterns

### Q: How do I classify a relation given as an explicit pair list?
Check diagonals (reflexive), mirrors (symmetric), chain shortcuts (transitive). {(1,1),(2,2),(3,3),(1,2),(2,3),(1,3)} is reflexive + transitive, not symmetric — JMI 2022 Q40 and JMI 2024 Q1. A single pair {(1,2)} is vacuously transitive — JMI 2024 Q2. The mirror-implication definition is "symmetric" — JMI 2024 Q6.

### Q: How do I test relations defined by irrationality or divisibility on numbers?
Plug structural witnesses. x − y + √2 irrational: reflexive (√2 irrational), not symmetric/transitive (JMI 2022 Q41). a − 2b divisible by 3: reduce to a + b ≡ 0 (mod 3) — symmetric only (NIMCET 2026 Q2).

### Q: What do reflexive/equivalence relations imply about size and count?
Reflexive on 10 elements ⇒ m ≥ 10 (NIMCET 2023 Q42). Largest equivalence = A × A contains every S (JMI 2022 Q49). Equivalence relations on a 3-set = Bell number 5 (JMI 2024 Q4).

### Q: Which pair-sets are functions, and when does an inverse exist?
Unique image per input; repeated outputs OK (JMI 2023 Q5: i and iii). Inverse needs bijection — {(1,2),(2,1),(3,1)} fails (JMI 2024 Q3). 1/x on all of ℝ is "not defined" at 0 (JMI 2024 Q7). f(x) = 3x is one-one onto (JMI 2024 Q5); floor ℝ → ℤ is onto, not one-one (JMI 2023 Q9).

### Q: How do I count functions and constrained injections?
One-one {1,2,3} → 5 elements: 5·4·3 = 60 (NIMCET 2024 Q19). Even-to-even injections {1..4} → {1..8}: 12 × 30 = 360 = 2³3²5 → exponent sum 6 (NIMCET 2026 Q3).

### Q: How do I count pairs in a rule-defined relation on {1,…,20}?
Bound x so y stays in range: y = 2x − 7 ∈ [1,20] → x ∈ [4,13] → 10 pairs (NIMCET 2025 Q23). For infinite relations, "≤ 1 image" isn't enough for a function (totality!), and infinite subsets of ℕ×ℕ stay countable (NIMCET 2026 Q5).

### Q: How do I find domains with roots, moduli, floors and inverse trig?
Intersect all conditions: √(x−3)+√(x−4) → x ≥ 4 (JMI 2023 Q10); √(|x−2|−1)+√(3−|x−2|) → [−1,1] ∪ [3,5] (JMI 2022 Q43); cos⁻¹x/[x] → [−1,0) ∪ {1} (NIMCET 2022 Q42).

### Q: How do I evaluate f at a point or through a functional equation?
Direct substitution: f(−1) = −6 (JMI 2025 Q33). f((1−x)/(1+x)) = x+2 → set inner = 1, x = 0, f(1) = 2 (NIMCET 2024 Q9). Floor constants: [π²] = 9, [−π²] = −10 → f(π/2) = −1 (NIMCET 2024 Q32). Degree-4 interpolation → f(5) = 30 (NIMCET 2023 Q31).

### Q: How do I detect even/odd symmetry and use it?
log(x + √(x²+1)) and log(x³ + √(x⁶+1)) are odd (conjugate = 1) → origin symmetry (NIMCET 2022 Q41, NIMCET 2023 Q24). Odd part + constant: f(−7) = 7 ⇒ f(7) = −17, range of f(7) + 17cos x = [−34, 0] (JMI 2022 Q42).

### Q: How do I invert an exponential-fraction function?
y = (10²ˣ−1)/(10²ˣ+1) ⇒ 10²ˣ = (1+y)/(1−y) ⇒ f⁻¹(x) = ½log₁₀((1+x)/(1−x)) (NIMCET 2022 Q37).

### Q: How do I handle piecewise functions and their compositions?
Resolve branches interval by interval: the false statement is f(|x|) + |f(x)| = 1 on [0,1] — it equals 0 (NIMCET 2023 Q46). For h = f∘g, solve |g(x)| ≤ 1 branchwise → 1 ≤ |x| ≤ √3 (NIMCET 2026 Q33). sgn∘g has the same domain as g (NIMCET 2025 Q41).

## Quick Revision Sheet

- Relation ⊆ A × B; on n-set: 2^(n²) relations; reflexive ⇒ ≥ n pairs.
- Reflexive: all (a,a). Symmetric: mirrors. Transitive: chain shortcuts; vacuously true if no chains.
- Equivalence = R + S + T ↔ partition; counts = Bell 1, 2, 5, 15, 52; largest = A × A.
- a − 2b ≡ a + b (mod 3): symmetric only.
- Functions: total + single-valued; all = nᵐ; one-one = ⁿPₘ; bijections = n!; onto via inclusion–exclusion.
- Constrained counting: restricted inputs first, multiply leftovers.
- Domain: roots ≥ 0, denominators ≠ 0, logs > 0, sin⁻¹/cos⁻¹ on [−1,1]; [x] = 0 on [0,1); [−9.87] = −10.
- Even: y-axis symmetry; odd: origin symmetry; log(x + √(x²+1)) is odd.
- f(−a) + f(a) = 2c for f = odd + c.
- Inverse: solve y = f(x) for x; (t−1)/(t+1) ↦ (1+y)/(1−y).
- f(g(x)) = h(x): to get f(k), solve g(x) = k.
- Polynomial with known values: f = k·Π(x − xᵢ) + pattern.
- Composition: outside-in; sgn defined everywhere (sgn 0 = 0).
- Strictly monotonic ⇒ one-one; floor ℝ→ℤ onto not one-one; 1/x not a function on all ℝ.