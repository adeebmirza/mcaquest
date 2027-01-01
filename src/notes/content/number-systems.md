Number systems are the highest-frequency computer topic in JMI (21 PYQs in 2022–2025) and a steady scorer in NIMCET (7 PYQs), with CUET adding radix-algebra questions — 29 real questions in the digest. Almost every question is a mechanical conversion or a small arithmetic step, and with the grouping shortcuts below most take under 30 seconds. This note covers every pattern that has actually appeared: base identification, conversions in all directions (including fractions), arithmetic in binary/octal/hex, radix equations, digit-count estimates, and the complement questions that overlap with signed arithmetic. Nothing here requires long computation — only the right route.

## 1. The Four Number Systems

A number system with **base (radix) r** uses r digits (0 to r−1), and each position carries a weight that is a power of r. The value of a digit string is the sum of `digit × weight`. This is called a **positional** system: the same digit means different things in different places — the 1 in `101` is worth 4 on the left but 1 on the right.

| System | Base | Digits used | Where you see it |
|---|---|---|---|
| Binary | 2 | 0, 1 | Machine language, logic circuits |
| Octal | 8 | 0–7 | Shorthand for binary (3 bits = 1 digit) |
| Decimal | 10 | 0–9 | Human arithmetic |
| Hexadecimal | 16 | 0–9, A–F (A=10 … F=15) | Memory addresses, machine codes (4 bits = 1 digit) |

**Why binary at all?** Hardware stores two stable states — a transistor on/off, a voltage high/low. Two states are cheap and noise-resistant; ten states are not. Octal and hex exist purely as *human shorthand* for binary: they compress long bit strings without changing the value, because 8 and 16 are powers of 2.

A subscript tells you the base: `(101)₂ = 5`, `(101)₈ = 65`, `(101)₁₀ = 101`, `(101)₁₆ = 257`. Same digits, completely different values — always check the base first.

> **Trap:** "Which system is base-8 / base-16?" is a free-mark question JMI repeats almost every year (2025 Q81, Q94, Q95). Octal = 8, Hexadecimal = 16. Never overthink it, and never confuse octal's digit range 0–7 with 0–8: the digit 8 does not exist in octal.

## 2. Any Base → Decimal: Expand by Weights

Multiply each digit by its positional weight and add. Weights left of the point are r⁰, r¹, r²…; right of the point they are r⁻¹, r⁻²… This single rule converts *anything* to decimal — it is the definition of positional notation, so it can never fail.

**Example 1 — integer (JMI 2025 Q82):** `(1010)₂ = 1×8 + 0×4 + 1×2 + 0×1 = 8 + 2 = 10`.

**Example 2 — with fraction (NIMCET 2025 Q92):** `(10101.10101)₂`
- Integer part: 16 + 4 + 1 = 21
- Fraction: 1×2⁻¹ + 0×2⁻² + 1×2⁻³ + 0×2⁻⁴ + 1×2⁻⁵ = 0.5 + 0.125 + 0.03125 = 0.65625
- Answer: **21.65625**

**Example 3 — non-binary base (JMI 2022 Q76):** `(1032.2)₄ = 1×64 + 0×16 + 3×4 + 2×1 + 2×(1/4) = 64 + 12 + 2 + 0.5 = 78.5`.

**Example 4 (JMI 2024 Q68):** `(0.101)₂ = 1/2 + 1/8 = 0.625`.

**Example 5 — hex to decimal:** `(B7C5)₁₆ = 11×4096 + 7×256 + 12×16 + 5 = 45056 + 1792 + 192 + 5 = 47045`. Hex weights are 1, 16, 256, 4096 — worth memorizing like powers of 2.

| Fraction weight | 2⁻¹ | 2⁻² | 2⁻³ | 2⁻⁴ | 2⁻⁵ |
|---|---|---|---|---|---|
| Decimal value | 0.5 | 0.25 | 0.125 | 0.0625 | 0.03125 |

> **Trick:** With the negative-power table above, binary fractions become pure addition — no multiplication needed. `.10101` is just "first + third + fifth weights" = 0.5 + 0.125 + 0.03125.

## 3. Decimal → Any Base: Divide and Multiply

**Integer part — repeated division:** divide by the target base, collect remainders, read them **bottom-up**. Why bottom-up? The first division peels off the *least significant* digit (the remainder mod r), so the last remainder you compute is the leading digit.

**Example 6 — 265 to hex (NIMCET 2025 Q91):** 265 ÷ 16 = 16 rem **9**; 16 ÷ 16 = 1 rem **0**; 1 ÷ 16 = 0 rem **1**. Read up: **0x109**.

**Example 7 — 106 to base 3 (JMI 2023 Q42):** 106 ÷ 3 = 35 rem 1; 35 ÷ 3 = 11 rem 2; 11 ÷ 3 = 3 rem 2; 3 ÷ 3 = 1 rem 0; 1 ÷ 3 = 0 rem 1 → **(10221)₃**.

**Fraction part — repeated multiplication:** multiply the fraction by the target base, collect the integer parts, read them **top-down**, stop when the fraction becomes 0 (or you have enough digits). Here the *first* integer part is the most significant fraction digit, so the reading direction flips compared to integers.

**Example 8 — 25.375 to binary (NIMCET 2023 Q106, and JMI 2025 Q74 asks the integer 25 alone):**
- 25 = 16 + 8 + 1 = `11001`
- 0.375 × 2 = **0**.75 → 0.75 × 2 = **1**.5 → 0.5 × 2 = **1**.0 → stop. Fraction = `.011`
- Answer: **(11001.011)₂**

**Example 9 — 100.25 to hex (JMI 2023 Q44):** 100 = 6×16 + 4 = `64`; 0.25 × 16 = **4**.0 → `.4`. Answer: **(64.4)₁₆**.

> **Trap:** Some fractions never terminate. 0.1 in decimal is a repeating fraction in binary (0.0001100110011…), which is exactly why `0.1 + 0.2 ≠ 0.3` in most programming languages. If the multiplication loop repeats a fraction value you have seen before, the expansion is periodic — stop at the required precision.

> **Trick:** For decimal → binary, skip division entirely: subtract the largest powers of 2. 25 = 16 + 8 + 1 → put 1s at the 16, 8, 1 positions → 11001. Powers of 2 up to 2¹⁰ = 1024 should be instant recall: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024.

The two conversion directions, and when to use which route:

```mermaid
flowchart TD
  A[Conversion question] --> B{"Both bases powers of 2?"}
  B -->|"yes: 2, 4, 8, 16"| C["Group bits: 3 per octal, 4 per hex"]
  B -->|no| D{"Is one side decimal?"}
  D -->|"to decimal"| E["Expand: digit x weight, then add"]
  D -->|"from decimal"| F["Divide integers, multiply fractions"]
  D -->|neither| G["Route through decimal: expand, then divide"]
  C --> H["Answer with base subscript"]
  E --> H
  F --> H
  G --> H
```

```mermaid
flowchart TD
  A["Decimal number, e.g. 25.375"] --> B[Split at the point]
  B --> C["Integer 25: divide by 2 repeatedly"]
  B --> D["Fraction 0.375: multiply by 2 repeatedly"]
  C --> E["Remainders bottom-up: 11001"]
  D --> F["Integer parts top-down: 011"]
  E --> G["Join at the point: 11001.011"]
  F --> G
```

## 4. Binary ↔ Octal ↔ Hex: The Grouping Shortcut

Because 8 = 2³ and 16 = 2⁴, each octal digit *is* a 3-bit group and each hex digit *is* a 4-bit group. You never need decimal as a middleman:

- **Binary → octal:** group bits in **3s from the binary point** (pad the leftmost group with 0s), replace each group by its octal digit.
- **Binary → hex:** group in **4s from the point**, replace each group by its hex digit.
- Reverse direction: expand each octal digit to 3 bits / each hex digit to 4 bits.

| Hex | Bin | Hex | Bin | Oct | Bin |
|---|---|---|---|---|---|
| 0–7 | 0000–0111 | 8 | 1000 | 0 | 000 |
| 9 | 1001 | A | 1010 | 1 | 001 |
| B | 1011 | C | 1100 | 2 | 010 |
| D | 1101 | E | 1110 | 3 | 011 |
| F | 1111 | | | 4–7 | 100–111 |

**Example 10 (JMI 2022 Q65):** `(110100)₂` → group in 4s from the right: `0011 0100` → 3, 4 → **(34)₁₆**.

**Example 11 (JMI 2024 Q65):** `(0010010100)₂` → group in 3s from the right: `0 010 010 100` → 0, 2, 2, 4 → **(224)₈** (decimal check: 128 + 16 + 4 = 148 = 2×64 + 2×8 + 4 ✓).

**Example 12 (JMI 2022 Q61):** 16-bit strings like `1011011111000101` convert most easily to **hexadecimal** — 16 is a multiple of 4, so it splits into exactly four clean groups (`B7C5`). Octal would need padding since 16 is not a multiple of 3.

```mermaid
flowchart LR
  A["Binary 110100"] --> B["Group in 4s from the right"]
  B --> C["0011 and 0100"]
  C --> D["Digits 3 and 4"]
  D --> E["Hex 34"]
  F["Binary 0010010100"] --> G["Group in 3s from the right"]
  G --> H["0, 010, 010, 100"]
  H --> I["Digits 0, 2, 2, 4"]
  I --> J["Octal 224"]
```

> **Trap:** Group from the **binary point outward**, not from the left end. For fractions, pad the *rightmost* group with trailing zeros: `(0.1011)₂` → `0.101 100` → `(0.54)₈`. Padding on the wrong side changes the value; padding on the correct side never does.

## 5. Any Base ↔ Any Base

When neither base is a power of the other, route through decimal: source → decimal → target. Two expansions, zero cleverness — always safe.

**Example 13 (JMI 2022 Q63):** `(231)₄ → (?)₃`. Decimal: 2×16 + 3×4 + 1 = 45. To base 3: 45 = 1×27 + 2×9 + 0×3 + 0 → **(1200)₃**.

**Example 14 (JMI 2022 Q64):** `(1278)₁₂ → (?)₄`. Decimal: 1×1728 + 2×144 + 7×12 + 8 = 2108. To base 4: 2108 = 2×1024 + 0×256 + 0×64 + 3×16 + 3×4 + 0 → **(200330)₄**.

> **Trick:** If one base is a power of the other (4 = 2², 8 = 2³, 16 = 2⁴), convert each digit directly to 2/3/4 bits instead of going via decimal. `(231)₄ = 10 11 01₂` instantly; each hex digit of `B7C5` expands to its 4-bit group the same way. This also means base 4 ↔ base 16 goes through *binary*, never decimal.

## 6. Arithmetic in Other Bases

**Binary addition rules:** 0+0=0, 0+1=1, 1+1=10 (write 0 carry 1), 1+1+1=11 (write 1 carry 1). Subtraction borrows 2, octal borrows 8, hex borrows 16 — a borrow is always worth the *base*, that is the only thing that changes between systems.

**Worked binary addition:** `1011 + 0110` (11 + 6): rightmost 1+0=1; next 1+1=10, write 0 carry 1; next 0+1+1=10, write 0 carry 1; next 1+0+1=10, write 0 carry 1 → `10001` = 17 ✓.

**Exam shortcut for multiplication/division:** convert to decimal, compute, convert back — far faster and safer than long arithmetic in base 2. An 8-bit long multiplication has up to 8 partial products to add; the decimal detour is three small steps.

**Example 15 (NIMCET 2026 Q109):** `1100₂ × 1011₂` = 12 × 11 = 132 = **(10000100)₂**.

**Example 16 (JMI 2023 Q55):** `1101₂ × 1011₂` = 13 × 11 = 143 = **(10001111)₂**.

**Example 17 (NIMCET 2024 Q98):** `11010111₂ ÷ 101₂` = 215 ÷ 5 = 43 = **(101011)₂**.

**Example 18 — octal subtraction (JMI 2023 Q56):** `6357₈ − 2761₈`. Via decimal: 3311 − 1521 = 1790 = **(3376)₈**. Direct octal borrowing works too: 7−1=6; 5−6 needs a borrow → 13₈−6=7 (the borrow is worth 8); then 2−7 borrows → 12₈−7=3; 5−2=3. Same answer, but the decimal route has fewer places to slip.

> **Trick:** Divisibility and "which number is divisible by X" questions in 2's complement (JMI 2025 Q17) are just decimal divisibility in disguise: decode each option to decimal (a leading 1 means negative), then check. `11111011 = −5`, and among the options only `11100111 = −25` is a multiple of −5 (the others are −28, −41, −37).

## 7. Radix Algebra & Digit-Count Questions

These look scary but are one equation each.

**Pattern A — find the radix.** Expand both sides in powers of r and solve the resulting polynomial.

**Example 19 (CUET 2024 Q67):** `√((224)ᵣ) = (13)ᵣ`. Square both sides: 2r² + 2r + 4 = (r + 3)² = r² + 6r + 9 → r² − 4r − 5 = 0 → (r − 5)(r + 1) = 0 → **r = 5**. A radix must be positive *and larger than every digit used* — here the digit 4 appears, so r ≥ 5 anyway, which confirms the root.

**Pattern B — digits needed.** The largest n-bit unsigned number is 2ⁿ − 1. Its decimal digit count d ≈ log₁₀(2ⁿ) = n·log₁₀2 ≈ 0.301n, and since 2ⁿ − 1 < 2ⁿ, strictly **d < n·log₁₀2** (NIMCET 2022 Q92). The strict inequality is the whole question: options usually include both `<` and `>`.

Related one-liners worth memorizing:
- Minimum bits to represent N *distinct values* = **⌈log₂N⌉** (e.g. 1000 values need 10 bits since 2¹⁰ = 1024 ≥ 1000).
- Bits to store the *value* N itself = ⌊log₂N⌋ + 1 (e.g. 1000 needs 10 bits; 1024 needs 11).

**Pattern C — exotic digit sets.** Digits `0, 1, A` simply mean base 3 with A = 2 (NIMCET 2024 Q92). `10A₃ = 9 + 0 + 2 = 11` in decimal. If the sequence starts at `00` as position 1, value v sits at position **v + 1** → 10A is at position **12**.

> **Trap:** In "position of X" questions, check whether counting starts at 0 or 1 — the options usually differ by exactly 1 (11 vs 12 here). Read the listed sequence: `00, 01, 0A, 10, …` shows 00 at position 1.

## 8. Complements in Base r (Quick Link)

Two JMI 2024 questions live here but belong to the complements toolkit:

- **r's complement** of a k-digit number N = rᵏ − N. The 10's complement of 455 = 1000 − 455 = **545** (JMI 2024 Q66). The 2's complement of 5 (as 0101) = 10000 − 0101 = **1011** (JMI 2024 Q67).
- **Zero has two representations** (+0 and −0) in **sign-magnitude and 1's complement**; 2's complement has a unique zero (JMI 2025 Q18). This is exactly why hardware uses 2's complement: one adder circuit handles signed addition and subtraction (JMI 2023 Q59).

The full complement toolkit — the LSB-copy shortcut, ranges, overflow rules — is in the **1's & 2's Complement** notes.

## Shortcut Tricks & Exam Hacks

1. **Binary ↔ hex/octal: group, never convert via decimal.** 4-bit and 3-bit groups from the point outward.
2. **Decimal → binary: subtract powers of 2** instead of dividing.
3. **Multiply/divide in binary: detour through decimal.** Convert → compute → convert back.
4. **Fractional binary: memorize 0.5, 0.25, 0.125, 0.0625, 0.03125** and add.
5. **Radix equations: expand, square if needed, solve the quadratic**, reject negative roots and roots ≤ the largest digit.
6. **Digit counts: d ≈ 0.301n** (log₁₀2 ≈ 0.301); bits for N values = ⌈log₂N⌉.
7. **Sanity check every answer:** the largest digit must be < base; `(231)₄` is valid, `(281)₈` is invalid — 8 is not an octal digit. Options containing illegal digits can be eliminated instantly.
8. **Hex arithmetic:** A=10 … F=15; when a sum exceeds 15, subtract 16 and carry 1. E + 3 = 17 = 11₁₆.
9. **Reading direction:** division remainders bottom-up, multiplication integer-parts top-down. Say it once before starting and you will never reverse a string.
10. **Hex weights 1, 16, 256, 4096** and powers of 2 to 1024 — instant recall removes almost all written work.

## FAQ — PYQ Patterns

### Q: Which number system is base 8? Which is base 16?
Octal is base 8 (digits 0–7); hexadecimal is base 16 (0–9, A–F). Pure recall, asked three times in one paper: JMI 2025 Q81, Q94, Q95.

### Q: What is the decimal value of a binary number like 1010 or 10101.10101?
Add positional weights. 1010₂ = 8 + 2 = 10 (JMI 2025 Q82). For fractions add negative powers: 10101.10101₂ = 21 + 0.5 + 0.125 + 0.03125 = 21.65625 (NIMCET 2025 Q92). Same rule in any base: (1032.2)₄ = 78.5 (JMI 2022 Q76), (0.101)₂ = 0.625 (JMI 2024 Q68).

### Q: How do I convert a decimal number with a fraction (like 25.375) to binary?
Split at the point. Integer: powers-of-2 subtraction or repeated division (25 = 11001, also asked alone in JMI 2025 Q74). Fraction: repeatedly multiply by 2 and take the integer parts top-down (0.375 → 0.011). Join: 11001.011. NIMCET 2023 Q106. Hex works identically: 100.25 → 64.4₁₆ (JMI 2023 Q44), 265 → 0x109 (NIMCET 2025 Q91), and base 3 by division: 106 → 10221₃ (JMI 2023 Q42).

### Q: What is the fastest way to convert long binary strings to octal or hex?
Group bits from the binary point — 3 per octal digit, 4 per hex digit — padding the outermost group with zeros. `0010010100` → `0 010 010 100` → 224₈ (JMI 2024 Q65); `110100` → `0011 0100` → 34₁₆ (JMI 2022 Q65). A 16-bit string converts most easily to hex because 16 is a multiple of 4 (JMI 2022 Q61).

### Q: How do I convert between two non-binary bases, e.g. base 4 to base 3?
Go through decimal: expand the source by weights, then repeatedly divide by the target base and read remainders bottom-up. (231)₄ = 45₁₀ = 1200₃; (1278)₁₂ = 2108₁₀ = 200330₄. JMI 2022 asked both (Q63, Q64).

### Q: How do I multiply or divide binary numbers quickly?
Convert both to decimal, do the arithmetic, convert the result back. 11010111 ÷ 101 = 215 ÷ 5 = 43 = 101011₂ (NIMCET 2024 Q98); 1100 × 1011 = 12 × 11 = 132 = 10000100₂ (NIMCET 2026 Q109); 1101 × 1011 = 143 = 10001111₂ (JMI 2023 Q55).

### Q: How do I subtract two octal numbers like 6357₈ − 2761₈?
Either borrow in base 8 (each borrow is worth 8) or detour through decimal: 3311 − 1521 = 1790 = 3376₈. The decimal route is safer under time pressure. JMI 2023 Q56.

### Q: How do I find an unknown radix r from an equation like √(224)ᵣ = (13)ᵣ?
Expand each side as a polynomial in r, square to remove the root, solve the quadratic, and keep only the positive root greater than every digit appearing in the numbers. Here r = 5. CUET 2024 Q67.

### Q: How many decimal digits does the largest n-bit number need?
About n·log₁₀2 ≈ 0.301n, and strictly less than n·log₁₀2 because the value is 2ⁿ − 1, not 2ⁿ. NIMCET 2022 Q92.

### Q: A number system uses digits 0, 1, A — how do I find the position of a string like 10A?
Treat it as base 3 with A = 2. Decode to decimal (10A₃ = 11) and add 1 if the list starts counting at position 1 for value 0 → position 12. NIMCET 2024 Q92.

### Q: In which representations does zero have two forms?
Sign-magnitude and 1's complement (+0 and −0). 2's complement has exactly one zero, which is why computers use it for signed arithmetic — one adder performs both addition and subtraction (JMI 2023 Q59). JMI 2025 Q18.

### Q: How do I check divisibility between 2's-complement binary numbers?
Decode each to signed decimal (leading 1 → negative: value = unsigned − 2ⁿ), then test ordinary divisibility. −25 is divisible by −5; −28, −37, −41 are not. JMI 2025 Q17.

### Q: What is the r's complement of a decimal number, e.g. the 10's complement of 455?
rᵏ − N where k is the digit count: 1000 − 455 = 545. Equivalently, 9's complement (digit-wise 9−d) plus 1. Binary case: 2's complement of 5 = flip 0101 → 1010, +1 → 1011. JMI 2024 Q66 and Q67.

## Quick Revision Sheet

- Bases: binary 2, octal 8, decimal 10, hex 16 (A=10…F=15). Octal digits stop at 7.
- To decimal: Σ digit × rᵖᵒˢⁱᵗⁱᵒⁿ; fractions use negative powers.
- From decimal: integers ÷ base (remainders bottom-up), fractions × base (integers top-down).
- Binary ↔ octal: 3-bit groups; binary ↔ hex: 4-bit groups — from the point outward.
- 2ⁿ values need n bits; largest n-bit number = 2ⁿ − 1; decimal digits ≈ 0.301n (strictly <).
- Bits for N values = ⌈log₂N⌉; bits for value N = ⌊log₂N⌋ + 1.
- Binary fraction weights: .1 = 0.5, .01 = 0.25, .001 = 0.125, .0001 = 0.0625, .00001 = 0.03125.
- Hex weights: 1, 16, 256, 4096. Powers of 2: 1…1024 by heart.
- Multiply/divide via decimal; radix equations → polynomial → quadratic, reject r ≤ largest digit.
- 0.1 decimal repeats in binary — not every fraction terminates.
- r's complement = rᵏ − N; two zeros exist only in sign-magnitude and 1's complement.