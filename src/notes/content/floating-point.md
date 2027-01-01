Floating-point representation is how computers store real numbers — a sign, a scaled fraction (mantissa) and an exponent — and it is explicitly in NIMCET's revised 2026 syllabus. The digest shows 4 NIMCET questions (2022–2025) and 2 CUET questions, mostly on IEEE 754 fields, special values and exponent ranges. This note covers the full IEEE 754 toolkit — normalization, the hidden bit, biasing, reserved patterns, denormals, precision — with step-by-step encodings and decodings, plus the computer codes (BCD, Excess-3, Gray, ASCII) that share this syllabus slot. Every question type here is a checklist, not a computation marathon.

## 1. Fixed Point vs Floating Point

**Fixed point** reserves a fixed number of integer and fraction bits — the binary point never moves. Simple, but the range is tiny: with 8 integer bits you cannot exceed 255, no matter how small the value you also need to store. To represent both the mass of a galaxy and the mass of an electron you would need hundreds of fixed-point bits.

**Floating point** writes a number as **mantissa × base^exponent**, so the point "floats": the same bits can describe 0.000001 or 1000000 by changing the exponent. It is scientific notation in hardware. That is why floating-point representation is used for **real numbers** (NIMCET 2022 Q95) — integers use plain binary/2's complement, and Booleans need one bit.

**Normalization** shifts the mantissa so exactly one nonzero digit sits left of the point. In binary that digit is always **1**, e.g. `1101.101 = 1.101101 × 2³` (point moved 3 places left → exponent +3) and `0.00101 = 1.01 × 2⁻³` (point moved 3 places right → exponent −3). Since the leading 1 is guaranteed for every nonzero normal number, IEEE 754 does not store it — the **hidden (implicit) bit**. A 23-bit stored fraction therefore carries 24 bits of precision: one bit of accuracy for free.

> **Remember:** Shifting the point *left* by k places gives exponent +k; shifting *right* gives −k. Count the shifts, don't guess the sign.

## 2. IEEE 754 Formats

Value = **(−1)ˢ × 1.M × 2^(E − bias)**, where S is the sign bit, E the *stored* (biased) exponent read as an unsigned integer, and M the fraction bits after the hidden 1.

| Format | Total | Sign | Exponent | Fraction | Bias | Normal E range |
|---|---|---|---|---|---|---|
| Single (binary32) | 32 | 1 | 8 | 23 | 127 | −126 … +127 |
| Double (binary64) | 64 | 1 | 11 | 52 | 1023 | −1022 … +1023 |

**Why bias instead of a signed exponent?** Storing E = actual exponent + bias makes every exponent field a non-negative integer, so two floats can be compared with plain *unsigned* magnitude comparison — no sign handling in the comparison hardware. Bias = 2^(k−1) − 1 for k exponent bits: 127 for 8 bits, 1023 for 11 bits.

The all-0s and all-1s exponent fields are reserved (Section 3), so the usable stored range is 1…254 (single) or 1…2046 (double).

**Exponent-range question (NIMCET 2024 Q107):** for double precision, E runs from 1 − 1023 = −1022 to 2046 − 1023 = +1023, i.e. **−1022 ≤ E ≤ 1023**. (The tempting −1023…+1023 ignores the reserved fields.) Single precision analogously gives −126…+127.

```mermaid
flowchart LR
  subgraph SG1["Single precision: 32 bits"]
    S1["Sign: 1 bit"] --> E1["Exponent: 8 bits, bias 127"]
    E1 --> M1["Fraction: 23 bits, hidden 1"]
  end
  subgraph SG2["Double precision: 64 bits"]
    S2["Sign: 1 bit"] --> E2["Exponent: 11 bits, bias 1023"]
    E2 --> M2["Fraction: 52 bits, hidden 1"]
  end
```

### Worked Example 1 — encode −13.625 in single precision

- Sign: negative → **S = 1**.
- Binary: 13 = 1101; 0.625 = 0.101 (0.5 + 0.125) → 1101.101.
- Normalize: 1.101101 × 2³ → actual exponent 3.
- Biased exponent: 3 + 127 = 130 = **10000010**.
- Fraction: drop the hidden 1, pad right to 23 bits → **10110100000000000000000**.
- Answer: **1 10000010 10110100000000000000000**.

### Worked Example 2 — encode +0.15625 in single precision

- Sign: positive → **S = 0**.
- 0.15625 = 0.125 + 0.03125 = 2⁻³ + 2⁻⁵ = `0.00101`.
- Normalize: 1.01 × 2⁻³ → actual exponent −3.
- Biased exponent: −3 + 127 = 124 = **01111100**.
- Fraction: `01` padded to 23 bits → **01000000000000000000000**.
- Answer: **0 01111100 01000000000000000000000**. Note that a *negative actual exponent* still gives a *positive stored field* — that is the bias doing its job.

### Worked Example 3 — decode 0 10000001 01000000000000000000000

- S = 0 → positive. E = 10000001₂ = 129 → actual exponent 129 − 127 = 2.
- Mantissa = 1.01 (restore the hidden 1).
- Value = 1.01₂ × 2² = 101₂ = **5**.

### Worked Example 4 — decode a double-precision field

S = 1, exponent field = 10000000000₂ = 1024, fraction starts 1000…0.
- Actual exponent = 1024 − 1023 = 1. Mantissa = 1.1₂ = 1.5.
- Value = −1.5 × 2¹ = **−3**. Same checklist, only the bias and widths change.

> **Trick:** Encoding checklist — sign → binary → normalize → add bias → drop the hidden 1 → pad the fraction. Decoding reverses it. Most errors come from forgetting the bias or the hidden 1.

```mermaid
flowchart TD
  A["Decimal value, e.g. -13.625"] --> B["Sign bit: 1 if negative"]
  B --> C["Magnitude to binary: 1101.101"]
  C --> D["Normalize: 1.101101 x 2^3"]
  D --> E["Biased exponent: 3 + 127 = 130"]
  E --> F["Drop hidden 1, pad fraction to 23 bits"]
  F --> G["Assemble S, E, M fields"]
```

## 3. Special Values: Reserved Exponent Fields

| Exponent field | Fraction | Meaning |
|---|---|---|
| All 1s | All 0s | ±∞ (sign bit decides) |
| All 1s | Nonzero | NaN (not a number, e.g. 0/0, √−1) |
| All 0s | All 0s | ±0 (sign bit decides) |
| All 0s | Nonzero | Denormal (subnormal): 0.M × 2^(1−bias), no hidden 1 |

```mermaid
flowchart TD
  A["Exponent field E"] --> B{"All 1s?"}
  B -->|yes| C{"Fraction = 0?"}
  C -->|yes| D["Infinity, sign bit decides"]
  C -->|no| E["NaN"]
  B -->|no| F{"All 0s?"}
  F -->|yes| G{"Fraction = 0?"}
  G -->|yes| H["Zero, sign bit decides"]
  G -->|no| I["Denormal: 0.M x 2^(1-bias)"]
  F -->|no| J["Normal: 1.M x 2^(E-bias)"]
```

**Example 5 — +∞ on a 10-bit toy format (NIMCET 2023 Q110):** 1 sign + 5 exponent + 4 fraction bits. +∞ = sign 0, exponent all 1s, fraction all 0s → **0 11111 0000**. The same rule scales to any IEEE-style width — the format's *sizes* change, its *reserved patterns* never do. −∞ would be `1 11111 0000`; `0 11111 1111` would be NaN, not infinity.

**±0 (CUET 2025 Q71):** +0 and −0 have all-zero exponent *and* fraction; they **differ only in the sign bit**. They compare equal (+0 == −0 is true), but 1/(+0) = +∞ while 1/(−0) = −∞. Signed zero preserves the sign of underflowed results — a tiny negative number that rounds to zero stays "negative zero".

**NaN (CUET 2025 Q70):** NaN is unordered with everything, including itself, so **NaN == NaN is false**. In fact every comparison involving NaN except ≠ is false. This is why `x != x` is the standard programmatic test for NaN.

**Denormals — worked example:** single precision, E-field all 0s, fraction = 100…0 (bit 22 set). Value = 0.1₂ × 2^(1−127) = 0.5 × 2⁻¹²⁶ = **2⁻¹²⁷**. The smallest *normal* single is 1.0 × 2⁻¹²⁶; denormals continue the ladder below it with shrinking precision (fewer significant bits), filling the gap between zero and 2⁻¹²⁶ — "gradual underflow".

> **Trap:** Denormals use exponent 1 − bias (not 0 − bias) and mantissa 0.M (not 1.M). They fill the gap between zero and the smallest normal number, at the cost of precision. Both deviations from the normal rule are classic distractors.

## 4. Precision vs Range

- **Range** is set by the *exponent* bits: single reaches ≈ 3.4 × 10³⁸ (largest normal ≈ (2 − 2⁻²³) × 2¹²⁷), double ≈ 1.8 × 10³⁰⁸.
- **Precision** is set by the *fraction* bits: 24 significant bits ≈ 24 × 0.301 ≈ **7 decimal digits** (single); 53 bits ≈ 53 × 0.301 ≈ **15–16 digits** (double). The 0.301 is log₁₀2 — the same constant as the digit-count questions in Number Systems.
- More exponent bits → wider range; more fraction bits → finer resolution. Total bits fixed, so it is a trade-off: you can describe *more* numbers or describe them *more finely*, not both.
- Not every decimal is exact in binary: 0.1 has a repeating binary fraction, which is why 0.1 + 0.2 ≠ 0.3 exactly in most languages. Only fractions whose denominator is a power of 2 (0.5, 0.25, 0.375, 0.625…) terminate — which is why every exam example uses them.

> **Remember:** Exponent → range, fraction → precision. If a question asks "which field would you widen to store larger numbers?", the answer is the exponent; "more accurate numbers?" → the fraction.

## 5. Computer Codes

Numbers are not the only things encoded — digits and characters get their own codes.

**BCD (8421):** each decimal digit is coded separately in 4 bits with weights 8-4-2-1. `45 → 0100 0101`. Codes 1010–1111 are invalid. BCD is *not* plain binary: 45 in binary is 101101 (6 bits), in BCD it is 8 bits. BCD wastes space but keeps decimal digits exact — ideal for financial displays. **BCD addition rule:** add digit groups in binary; if a group exceeds 9 (or produces a carry), add 6 (0110) to skip the six invalid codes and carry into the next digit. Example: 5 + 8 → 0101 + 1000 = 1101 (invalid, 13) → +0110 = 1 0011 → BCD "13". ✓

**Excess-3:** BCD with 3 added to each digit: `5 → 5+3 = 8 → 1000`. It is **self-complementing** — the bitwise flip of a digit's code gives the 9's complement of that digit (flip of 5's code 1000 is 0111 = 4 = 9 − 5). Why: flipping 4 bits computes 15 − code = 15 − (d+3) = (9−d) + 3, which is exactly the Excess-3 code of 9−d. That makes decimal subtraction via 9's complements a pure bit-flip.

**Gray code (reflected binary):** successive values differ in **exactly one bit** — used in shaft encoders and K-maps to avoid transient errors. If a sensor's position moves from 3 (011) to 4 (100) in plain binary, three bits switch and any timing skew reads a garbage intermediate value; in Gray, only one bit switches, so no false reading is possible. It is not a weighted code — no positional weights reproduce its values.

| Decimal | Binary | Gray |
|---|---|---|
| 0 | 0000 | 0000 |
| 1 | 0001 | 0001 |
| 2 | 0010 | 0011 |
| 3 | 0011 | 0010 |
| 4 | 0100 | 0110 |
| 5 | 0101 | 0111 |
| 6 | 0110 | 0101 |
| 7 | 0111 | 0100 |

- **Binary → Gray:** keep the MSB; each next Gray bit = XOR of adjacent binary bits. `1011 → 1, 1⊕0, 0⊕1, 1⊕1 = 1110`.
- **Gray → binary:** keep the MSB; each next binary bit = previous *binary* bit XOR current Gray bit. `1110 → 1, 1⊕1=0, 0⊕1=1, 1⊕1=0 = 1011`. ✓

```mermaid
flowchart LR
  A["Binary b3 b2 b1 b0"] --> B["g3 = b3, copy MSB"]
  B --> C["g2 = b3 XOR b2"]
  C --> D["g1 = b2 XOR b1"]
  D --> E["g0 = b1 XOR b0"]
```

**Character codes:**

| Code | Width | Notes |
|---|---|---|
| ASCII | 7 bits (128 chars) | 'A' = 65, 'a' = 97, '0' = 48, space = 32 |
| EBCDIC | 8 bits | IBM mainframes |
| Unicode | up to 21 bits | First 128 code points = ASCII |

**ASCII vs Unicode (NIMCET 2025 Q107):** Unicode is **backward compatible with ASCII** — its first 128 code points are exactly the ASCII characters. ASCII uses 7 bits (not 16), and Unicode covers vastly *more* characters, not fewer. Every wrong option in that PYQ inverted one of these facts.

> **Remember:** 'A' = 65 = 01000001₂; 'a' = 'A' + 32 (lowercase flips bit 5); digit characters start at 48 ('0'), so char − 48 gives the numeric value. 'Z' = 90, 'z' = 122 follow by counting.

## Shortcut Tricks & Exam Hacks

1. **Field splits by heart:** single = 1+8+23, bias 127; double = 1+11+52, bias 1023.
2. **Value formula:** (−1)ˢ × 1.M × 2^(E−bias); the leading 1 is hidden, never stored.
3. **Exponent range:** normal E = (1−bias) … (2ᵏ−2−bias) for k exponent bits: single −126…127, double −1022…1023. Reserved fields shave one value off each end.
4. **All-1s exponent:** fraction 0 → ∞, fraction ≠ 0 → NaN. **All-0s exponent:** fraction 0 → ±0, else denormal.
5. **NaN == NaN is false**; +0 == −0 is true; ±0 differ only in the sign bit; `x != x` tests for NaN.
6. **Encode in six steps:** sign, binary, normalize, bias, drop hidden 1, pad. Reverse to decode.
7. **Bias quick math:** stored = actual + 127 (single). Actual −3 → 124; actual 3 → 130. Memorize 127 ± small numbers.
8. **Gray code:** MSB unchanged; then XOR neighbours (binary→Gray) or XOR running result (Gray→binary). One bit changes per step — that is its whole purpose.
9. **Excess-3 = BCD + 3**, self-complementing; BCD = 4 bits per digit, weights 8421; add 6 to fix an invalid BCD sum.
10. **ASCII anchors:** 'A' = 65, 'a' = 97, '0' = 48, space = 32; Unicode's first 128 = ASCII.
11. **Terminating fractions:** only denominators that are powers of 2 terminate in binary — 0.625 yes, 0.1 no.

## FAQ — PYQ Patterns

### Q: What is floating-point representation used for?
Real numbers, including fractional values, via a mantissa and an exponent. Integers use fixed binary/2's complement; Booleans need a single bit. NIMCET 2022 Q95.

### Q: How is +∞ represented in a custom IEEE-style format (say 1 sign, 5 exponent, 4 fraction bits)?
Sign 0, exponent field all 1s, fraction all 0s: 0 11111 0000. −∞ flips the sign bit; a nonzero fraction with all-1s exponent would be NaN instead. NIMCET 2023 Q110.

### Q: What is the exponent range of IEEE 754 double precision?
The 11-bit biased field (bias 1023) uses 1…2046 for normal numbers, so E spans 1−1023 to 2046−1023 = −1022 ≤ E ≤ 1023. Fields 0 and 2047 are reserved for zero/denormals and ∞/NaN. NIMCET 2024 Q107.

### Q: Is NaN == NaN true or false?
False. IEEE 754 makes NaN unordered with everything, including itself; all ordered comparisons with NaN return false (only ≠ returns true). CUET 2025 Q70.

### Q: How do the representations of +0 and −0 differ?
Only in the sign bit — both have all-zero exponent and mantissa fields. They compare equal but behave differently under division (1/+0 = +∞, 1/−0 = −∞). CUET 2025 Q71.

### Q: Which statement about ASCII and Unicode is correct?
Unicode is backward compatible with ASCII: its first 128 code points are exactly ASCII. ASCII is 7-bit (128 characters), not 16-bit, and Unicode represents far more characters. NIMCET 2025 Q107.

### Q: How do I convert between binary and Gray code?
Binary → Gray: copy the MSB, then XOR each pair of adjacent binary bits (1011 → 1110). Gray → binary: copy the MSB, then XOR each Gray bit with the previously computed binary bit (1110 → 1011). Adjacent Gray values differ in exactly one bit — the "reflected" property examiners ask about.

### Q: How do I encode or decode a full single-precision number?
Encode: sign → binary → normalize to 1.M × 2ᵉ → stored exponent e + 127 → 23-bit fraction without the hidden 1. −13.625 → 1 10000010 10110100000000000000000. Decode: restore the hidden 1, subtract the bias, shift the point. 0 10000001 010…0 → 1.01 × 2² = 5. Standard drill pattern built on the same fields as NIMCET 2023 Q110 and 2024 Q107.

## Quick Revision Sheet

- Floating point = real numbers: mantissa × 2^exponent; fixed point can't scale.
- Single: 1+8+23, bias 127, E ∈ −126…127, ≈7 decimal digits, max ≈ 3.4×10³⁸.
- Double: 1+11+52, bias 1023, E ∈ −1022…1023, ≈15–16 digits, max ≈ 1.8×10³⁰⁸.
- Value = (−1)ˢ × 1.M × 2^(E−bias); hidden leading 1 not stored (24-bit precision from 23 stored).
- E all 1s: M=0 → ±∞, M≠0 → NaN. E all 0s: M=0 → ±0, M≠0 → denormal (0.M × 2^(1−bias)).
- NaN == NaN false; ±0 differ only in sign bit; denormals give gradual underflow.
- Exponent bits → range; fraction bits → precision; decimal digits ≈ bits × 0.301.
- BCD 8421: 4 bits/digit, codes 1010–1111 invalid, add 6 to correct sums.
- Excess-3 = BCD+3, self-complementing (bit-flip = 9's complement).
- Gray: 1-bit change, reflective, unweighted; MSB + XOR conversions.
- ASCII 7-bit: 'A'=65, 'a'=97, '0'=48, space=32; EBCDIC 8-bit (IBM); Unicode first 128 = ASCII.