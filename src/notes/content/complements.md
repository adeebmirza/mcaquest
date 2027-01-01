Complements are the mechanism computers use to represent negative integers and to turn subtraction into addition — NIMCET's revised 2026 syllabus explicitly lists two's-complement arithmetic, and the PYQ record backs it up: 12 NIMCET questions (2022–2026) plus 2 CUET questions. Almost every question is one of five mechanical patterns: find a range, encode a negative number, decode a bit string, add two signed numbers, or judge overflow. This note teaches all three signed schemes, explains *why* 2's complement won the hardware war, and drills every pattern with fully worked binary arithmetic. Master the tables and shortcuts below and each question takes under a minute.

## 1. Three Ways to Store a Sign

With n bits, one bit (the leftmost, MSB) acts as the sign bit: 0 = positive, 1 = negative. The three classic schemes differ in how the negative side is built. Positives look identical in all three — plain binary in the remaining n−1 bits.

| Scheme | How to form −N | −5 in 4 bits (+5 = 0101) | Zero |
|---|---|---|---|
| Sign-magnitude | Flip only the sign bit | 1101 | Two zeros: 0000, 1000 |
| 1's complement | Flip **every** bit of +N | 1010 | Two zeros: 0000, 1111 |
| 2's complement | Flip every bit, then **add 1** | 1011 | One zero: 0000 |

**Why complements at all?** A CPU would otherwise need separate subtractor hardware and sign-comparison logic. With complements, A − B becomes A + (−B), so a *single adder circuit* does everything. 2's complement goes further: arithmetic works **modulo 2ⁿ** — the wrap-around of an n-bit counter automatically produces correct signed results, and the carry out of the top bit can simply be thrown away. That is why every modern machine uses it.

**Ranges** — memorize this table; it is the single most repeated pattern:

| Scheme (n bits) | Minimum | Maximum | Distinct values |
|---|---|---|---|
| Unsigned | 0 | 2ⁿ − 1 | 2ⁿ |
| Sign-magnitude | −(2ⁿ⁻¹ − 1) | 2ⁿ⁻¹ − 1 | 2ⁿ − 1 |
| 1's complement | −(2ⁿ⁻¹ − 1) | 2ⁿ⁻¹ − 1 | 2ⁿ − 1 |
| 2's complement | **−2ⁿ⁻¹** | 2ⁿ⁻¹ − 1 | 2ⁿ |

The 2's-complement range is **asymmetric**: one extra negative value, because the pattern 100…0 has no positive twin (its "flip and add 1" is itself). For n = 8: −128 to +127 (NIMCET 2026 Q91 asks the minimum: **−128**, pattern 10000000). For n = 16: **−32768 to +32767** (NIMCET 2022 Q98, NIMCET 2023 Q91). The general formula −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1 was asked directly in CUET 2024 Q69.

> **Trap:** 1's complement and sign-magnitude have **two representations of zero** (+0 and −0) — this is the classic "potential problem of 1's complement" question (NIMCET 2023 Q99). Two zeros waste a bit pattern and force the comparison hardware to special-case "is it zero?". 2's complement has exactly one zero.

**Example 1 — 9-bit comparison (NIMCET 2025 Q97):** smallest number in (i) 1's complement = −(2⁸ − 1) = **−255**; (ii) 2's complement = −2⁸ = **−256**. The difference is always exactly 1 — the extra pattern 100000000.

```mermaid
flowchart TD
  A["n-bit signed schemes"] --> B["Sign-magnitude"]
  A --> C["1's complement"]
  A --> D["2's complement"]
  B --> E["Flip sign bit only; two zeros"]
  C --> F["Flip all bits; two zeros; end-around carry"]
  D --> G["Flip all bits, add 1; one zero; discard carry"]
  E --> H["Symmetric range, 2^n - 1 values"]
  F --> H
  G --> I["Range -2^(n-1) to 2^(n-1)-1, 2^n values"]
```

## 2. Computing the Complement: Two Routes

**Route A — flip and add 1:** 1's complement = bitwise flip (0↔1). 2's complement = 1's complement + 1.

**Route B — the LSB-copy shortcut (fastest):** starting from the right, copy bits unchanged **up to and including the first 1**, then flip everything to its left. This gives the 2's complement directly, no addition. Why it works: adding 1 to the flipped string propagates a carry through the trailing 1s of the flipped string (trailing 0s of the original), restoring exactly those bits — so the tail survives unchanged and only the head stays flipped.

**Example 2:** 2's complement of `01101100`: from the right, copy `100` (through the first 1), flip the remaining `01101` → `10010`. Result: **10010100**. Check: 108 → −108 = 148 − 256. ✓

**Example 3 — encode −35 on a 10-bit machine (NIMCET 2023 Q103):**
- +35 in 10 bits = `0000100011` (32 + 2 + 1)
- Flip: `1111011100`
- Add 1: **1111011101**
- LSB-copy cross-check: copy `11` from the right through the first 1… the first 1 is the very last bit, so copy `1`, flip `000010001` → `111101110` → `1111011101` ✓. (The printed paper duplicated options (c) and (d) — both showed the same correct string.)

> **Trick:** Always write the positive number in the full n-bit width *first*. Most wrong answers come from complementing a short string and forgetting to pad. −35 in 8 bits and −35 in 10 bits are different strings (sign extension apart) — the width is part of the question.

```mermaid
flowchart TD
  A["Encode -N in n bits"] --> B["Write +N in full n-bit width"]
  B --> C["Flip every bit: 1's complement"]
  C --> D["Add 1: 2's complement"]
  E["Decode an n-bit string"] --> F{"MSB = 1?"}
  F -->|no| G["Read as unsigned: positive value"]
  F -->|yes| H["Re-complement the string"]
  H --> I["Read as unsigned, attach minus sign"]
```

## 3. Decoding: Bit String → Decimal

Two fast methods for a 2's-complement string:

- **Weighted sum:** give the sign bit weight **−2ⁿ⁻¹** and add the rest normally. `11001` (5 bits) = −16 + 8 + 1 = **−7**. This works because the encoding is literally the unsigned value minus 2ⁿ when the MSB is 1, and −2ⁿ⁻¹ + (remaining bits) = unsigned − 2ⁿ.
- **Re-complement:** if the MSB is 1, take the 2's complement of the string, read it as positive, and attach a minus sign. Negation is its own inverse: complementing twice returns the original.

**Example 4 (NIMCET 2026 Q99):** decode `11010011` (8 bits). MSB = 1 → negative. Flip → `00101100`, add 1 → `00101101` = 45. Value = **−45**. (Weighted check: −128 + 64 + 16 + 2 + 1 = −45. ✓)

**Example 5:** `11111111` (8 bits) = −128 + 127 = **−1**. In general, all-ones is −1 in *any* width — the single most useful landmark pattern.

**Example 6 — the edge case:** `10000000` (8 bits) = −128 + 0 = **−128**. Re-complementing gives `10000000` again — the pattern is its own negative, which is exactly why +128 does not exist in 8 bits and why the range is asymmetric.

> **Remember:** A leading 1 in 2's complement always means negative, and the magnitude is *not* the remaining bits read as unsigned. `11010011` is −45, not −83 and not +211 — both wrong readings appear as distractors (NIMCET 2026 Q99 offers exactly those traps).

## 4. Sign Extension

To widen a 2's-complement number, **copy the sign bit into the new left positions**; the value is unchanged. Positive numbers get 0s, negative numbers get 1s. Why: adding a new sign bit of weight −2ⁿ and giving the old sign bit its positive weight +2ⁿ⁻¹ changes the total by −2ⁿ + 2ⁿ⁻¹ + 2ⁿ⁻¹ = 0 for negatives — the weights cancel perfectly.

**Example 7 (NIMCET 2024 Q106):** `11001`, `1001`, `111001` — do they match one decimal value?
- `1001` (4 bits) = −8 + 1 = −7
- `11001` (5 bits) = −16 + 8 + 1 = −7 (sign-extended `1001`)
- `111001` (6 bits) = −32 + 16 + 8 + 1 = −7 (extended again)
- All three are **−7, −7, −7**.

> **Trap:** Sign-extension applies to *signed* numbers only. Widening an unsigned number pads with 0s regardless of the MSB — unsigned `1001` is 9, and its 8-bit form is `00001001`, not `11111001`.

## 5. Addition & Subtraction

**2's complement:** add the bit strings like unsigned numbers and **discard any carry out of the sign bit**. To compute A − B, add A to the 2's complement of B. Hardware does this with one trick: feed B's flipped bits into the adder and set carry-in = 1, which supplies the "+1" of the complement for free.

**Example 8 (NIMCET 2024 Q91):** A = B = `11111111` (= −1 each). Sum: `11111111 + 11111111 = 1 11111110` → discard the carry → **11111110** = −2. ✓ No overflow: two negatives gave a negative.

**Example 9 (NIMCET 2024 Q94):** 4-bit `1101 + 0100`. Decode: −3 + 4 = +1. Binary: `1101 + 0100 = 1 0001` → **0001, no overflow** — operands of *opposite signs can never overflow*, because the true sum lies between the two operands, hence inside the range.

**Example 10 — subtraction, 7 − 3 in 4 bits:** 2's complement of 3 (`0011`) is `1101`. Then `0111 + 1101 = 1 0100` → discard carry → **0100 = 4**. ✓

**1's complement:** add the same way, but if a carry comes out of the sign bit, **add it back into the LSB — the end-around carry**. The wrap-around adds the missing 1 that distinguishes 1's from 2's complement. If *no* carry emerges, the result is negative and stored in 1's-complement form: re-complement it to read the magnitude.

**Example 11 — 7 − 3 in 4-bit 1's complement:** 1's complement of `0011` is `1100`. `0111 + 1100 = 1 0011` → end-around carry: `0011 + 1` = **0100 = 4**. ✓

**Example 12 — 3 − 7 in 4-bit 1's complement (no carry):** `0011 + 1000` (1's comp of 7) = `1011`, no carry out. MSB 1 → negative; flip `1011` → `0100` = 4, so the value is **−4**. ✓

> **Remember:** 2's complement → **discard** the carry. 1's complement → **wrap** the carry (end-around). Mixing these up is the most common arithmetic error.

```mermaid
flowchart TD
  A["Add A and B as plain unsigned bits"] --> B{"Carry out of sign bit?"}
  B -->|"yes, 2's comp"| C[Discard the carry]
  B -->|"yes, 1's comp"| D["Add it back into the LSB"]
  B -->|no| E[Keep the n-bit result]
  C --> E
  D --> E
  E --> F{"Operands had the same sign?"}
  F -->|no| G["No overflow possible"]
  F -->|yes| H{"Result sign opposite?"}
  H -->|yes| I["OVERFLOW: stored result invalid"]
  H -->|no| J[Valid signed result]
```

## 6. Overflow Detection

Overflow means the true result lies outside the n-bit range, so the stored answer is wrong. Two equivalent tests:

- **Sign rule:** adding two operands of the **same sign** produces a result of the **opposite sign** → overflow. Opposite-sign operands never overflow.
- **Carry rule:** overflow ⇔ **carry into the sign bit ≠ carry out of the sign bit** (i.e., their XOR is 1). The final carry-out alone does *not* indicate overflow in signed arithmetic.

| Operand signs | Result sign | Verdict |
|---|---|---|
| + and + | + | valid |
| + and + | − | overflow |
| − and − | − | valid |
| − and − | + | overflow |
| + and − | anything | always valid |

**Example 13 — overflow (NIMCET 2025 Q95):** 8-bit A = `10011001` = −103, B = `11010111` = −41. True sum = −144, below the minimum −128. Binary addition gives `1 01110000` → stored `01110000` = +112: two negatives "added" to a positive → **result is invalid (overflow)**. Note the stored pattern 01110000 *is* an option — the exam wants you to reject it, not to report it.

**Example 14 — carry ≠ overflow:** 4-bit `0101 + 0100` (5 + 4 = 9 > 7): result `1001` = −7. Carry into sign bit = 1, carry out = 0 → overflow, even though no final carry appeared. Conversely, Example 8 had a final carry but no overflow.

> **Trap:** In *unsigned* arithmetic the final carry-out signals overflow; in *2's-complement* arithmetic it is ignored. Read whether the question says signed or unsigned before judging.

## 7. Range Statements & Value-Counting Questions

Check multi-statement range questions against these facts (n bits):

- 1's complement: range −(2ⁿ⁻¹ − 1) to +(2ⁿ⁻¹ − 1), **two zeros**, so 2ⁿ bit patterns but only **2ⁿ − 1 distinct values**.
- 2's complement: range −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1), one zero, **2ⁿ distinct values**.
- The **maximum positive is the same** in both: 2ⁿ⁻¹ − 1 (pattern 011…1).

**Example 15 (NIMCET 2026 Q108), n = 9:**
- I. 1's complement range −255 to +255 with two zeros → **true**.
- II. Both systems represent exactly 512 unique values → **false**: both have 512 patterns, but 1's complement represents only 511 values (double zero).
- III. Maximum positive is +255 in both → **true**.
- Answer: **I and III only**.

> **Trick:** "Patterns" vs "values" is the examiner's favourite word-swap. Patterns are always 2ⁿ; values are 2ⁿ only when zero is unique.

## 8. Decimal Complements: (r−1)'s and r's

The same idea works in base 10 (and any radix r). For a k-digit number N:

- **(r−1)'s complement** = (rᵏ − 1) − N. In decimal, the **9's complement**: subtract each digit from 9.
- **r's complement** = rᵏ − N = (r−1)'s complement **+ 1**. In decimal, the **10's complement**.

**Example 16:** 9's complement of 278 = 999 − 278 = **721**; 10's complement = 721 + 1 = **722**. Likewise the 10's complement of 455 = 999 − 455 + 1 = 544 + 1 = **545** (the JMI-style question; full treatment in the Number Systems note).

Subtraction with 10's complement mirrors binary: 623 − 278 → 623 + 722 = 1345 → discard the leading carry → **345**. ✓ If no carry emerges (smaller minus larger), the answer is negative: 278 − 623 → 278 + 377 = 655, no carry → re-complement: 1000 − 655 = 345 → **−345**. In binary (r = 2) these are exactly the 1's and 2's complements of Sections 2–5.

> **Trick:** 9's complement never needs borrowing — it is digit-wise 9 − d. Do it digit by digit, then add 1 for the 10's complement.

## Shortcut Tricks & Exam Hacks

1. **Ranges:** 2's comp = −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1 (asymmetric); 1's comp/sign-mag = ±(2ⁿ⁻¹ − 1) with two zeros. n = 8 → −128…127; n = 16 → −32768…32767.
2. **2's complement in one pass:** copy from the right through the first 1, flip the rest.
3. **Decode negatives fast:** re-complement and attach a minus, or give the MSB weight −2ⁿ⁻¹.
4. **All-ones = −1** in any width; `100…0` = −2ⁿ⁻¹ (the extra negative, its own complement).
5. **Sign extension:** pad with copies of the sign bit — value unchanged.
6. **Carry:** discard in 2's comp, end-around in 1's comp. No carry in 1's comp subtraction → answer is negative, re-complement to read it.
7. **Overflow:** same-sign operands → opposite-sign result, or carry-in ⊕ carry-out of sign bit = 1. Opposite signs never overflow.
8. **Encode −N:** write +N in full n-bit width, flip, add 1. Pad first!
9. **Value counts:** 1's comp has 2ⁿ patterns but 2ⁿ − 1 values; 2's comp has 2ⁿ of both. Max positive 2ⁿ⁻¹ − 1 is shared.
10. **Landmark patterns (8-bit):** 00000000 = 0, 01111111 = +127, 10000000 = −128, 11111111 = −1. Anchor any decode near these.

## FAQ — PYQ Patterns

### Q: What are the max and min of signed 16-bit 2's complement?
−2¹⁵ = −32768 and 2¹⁵ − 1 = 32767. NIMCET asked this in 2022 (Q98) and 2023 (Q91); CUET 2024 Q69 asked the general formula −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1. If an option has a typo (e.g. −32678), pick the intended −32768 choice.

### Q: What is the main problem with 1's complement?
Two different representations of zero (+0 = 000…0, −0 = 111…1). NIMCET 2023 Q99.

### Q: How do I represent −35 on a 10-bit 2's-complement machine?
+35 = 0000100011 → flip = 1111011100 → +1 = 1111011101. NIMCET 2023 Q103 (its options (c) and (d) were printed identically — both the correct string).

### Q: Two 8-bit 2's-complement numbers are both 11111111 — what is their sum?
Each is −1, so the sum is −2 = 11111110; the ninth-bit carry is discarded, and there is no overflow (the carry-out of a valid negative sum is normal). NIMCET 2024 Q91.

### Q: When does signed addition overflow, and when is the result "invalid"?
When two same-sign operands yield an opposite-sign result (equivalently carry-in ≠ carry-out at the sign bit). NIMCET 2025 Q95: −103 + (−41) = −144 < −128, so the 8-bit result is invalid. NIMCET 2024 Q94: −3 + 4 mixes signs, so 0001 with no overflow.

### Q: Do 11001, 1001 and 111001 represent different numbers?
No — all are sign-extended forms of −7 (−16+8+1 = −8+1 = −32+16+8+1 = −7). NIMCET 2024 Q106.

### Q: How do 9-bit 1's and 2's complement ranges and value counts compare?
1's: −255…+255, two zeros, 511 distinct values. 2's: −256…+255, one zero, 512 values. Max positive +255 in both. Statement II ("both represent 512 unique values") is false. NIMCET 2025 Q97 and 2026 Q108.

### Q: What is the decimal value of the 8-bit 2's-complement number 11010011?
Negative (MSB 1). Flip → 00101100, +1 → 00101101 = 45, so the value is −45. NIMCET 2026 Q99. The minimum 8-bit value overall is −128 (NIMCET 2026 Q91).

### Q: How do I match signed decimal sums to 8-bit binary outputs?
Compute in decimal, then encode: +6+13 = 19 = 00010011; −6+13 = 7 = 00000111; −6−13 = −19 = 11101101; +6−13 = −7 = 11111001. CUET 2025 Q65 used exactly these four; its printed option for −7 (11111101) has a one-bit misprint — trust your own encoding.

## Quick Revision Sheet

- Sign bit: 0 = +, 1 = −. Positives identical in all three schemes.
- 1's comp = flip all bits; 2's comp = flip + 1 = LSB-copy shortcut.
- Ranges: 2's −2ⁿ⁻¹…2ⁿ⁻¹−1; 1's/sign-mag ±(2ⁿ⁻¹−1); two zeros only in 1's/sign-mag.
- 8-bit: −128…127. 9-bit 2's: −256…255; 9-bit 1's: −255…255. 16-bit: −32768…32767.
- Decode: MSB weight −2ⁿ⁻¹, or re-complement and negate.
- Sign extension: replicate the sign bit; 1001 = 11001 = 111001 = −7.
- Add: discard carry (2's), end-around carry (1's). A − B = A + (2's comp of B).
- Overflow: same signs → opposite sign; carry-in ⊕ carry-out = 1 at sign bit.
- Patterns vs values: 2ⁿ patterns always; 1's comp only 2ⁿ − 1 values.
- Landmarks: all-ones = −1; 100…0 = −2ⁿ⁻¹; 011…1 = +2ⁿ⁻¹ − 1.
- 9's comp of N: digit-wise 9 − d; 10's comp = 9's + 1; r's comp = rᵏ − N.