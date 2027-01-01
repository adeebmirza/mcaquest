This note is the NIMCET-flavoured toolkit: C fundamentals plus the bit-manipulation tricks behind NIMCET's computer section (4 PYQs in 2024–2025 covering bit masks, registers and tooling). JMI's older papers draw on the same operator and tracing basics. Everything here is mechanical — precedence tables, mask formulas and short traces — so it converts directly into fast marks.

## 1. Tokens, Keywords, Data Types & Sizes

**Tokens** are C's smallest units: keywords, identifiers, constants, string literals, operators, separators. C89 has **32 keywords** — all lowercase. `main`, `printf`, `scanf` are **not** keywords (they're identifiers); `auto`, `case`, `register`, `sizeof` are. **Identifier rules:** letters/digits/underscore, must not start with a digit, case-sensitive, no keywords.

| Type | Typical size (32/64-bit) | Range (signed) |
|---|---|---|
| char | 1 byte | −128 … 127 (unsigned: 0…255) |
| short | 2 bytes | −32768 … 32767 |
| int | 4 bytes (2 on old 16-bit Turbo C) | −2³¹ … 2³¹−1 |
| long | 4 on Windows / 8 on 64-bit Linux | platform-dependent |
| long long | 8 bytes | −2⁶³ … 2⁶³−1 |
| float | 4 bytes | ≈ ±1.18×10⁻³⁸ … 3.4×10³⁸, ~7 digits |
| double | 8 bytes | ≈ ±2.2×10⁻³⁰⁸ … 1.8×10³⁰⁸, ~15 digits |

**Storage classes** decide lifetime and visibility: `auto` (default local, dies at block exit), `register` (request to keep in a CPU register — a hint, and you cannot take its address with `&`), `static` (survives across calls; a static local keeps its value between invocations), `extern` (declares a variable defined in another file). `sizeof` is an **operator, not a function** — `sizeof(int)` is evaluated at compile time.

> **Trap:** On 16-bit compilers (old JMI questions assume these) int is 2 bytes: range −32768…32767, and `int x = 32768;` wraps to −32768. Always check which machine the question implies; `sizeof` answers change with it.

## 2. Operator Precedence & Associativity

High → low (same row = same precedence):

| Level | Operators | Associativity |
|---|---|---|
| 1 | () [] -> . postfix ++ -- | left → right |
| 2 | unary + − ! ~ ++x --x * & sizeof (type) | **right → left** |
| 3 | * / % | left → right |
| 4 | + − | left → right |
| 5 | << >> | left → right |
| 6 | < <= > >= | left → right |
| 7 | == != | left → right |
| 8 | & then 9: ^ then 10: \| | left → right |
| 11 | && then 12: \|\| | left → right |
| 13 | ?: | right → left |
| 14 | = += -= etc. | right → left |
| 15 | , (comma) | left → right |

**Worked precedence trace:** `int x = 5 + 3 * 2 - 4 / 2;` → `*` and `/` first: 5 + 6 − 2 → left-to-right + −: **9**. And `1 + 2 << 3` → `+` binds *tighter* than shifts: (1+2) << 3 = 3 × 8 = **24**, not 1 + 16.

**Integer division & %:** `/` on two ints truncates **toward zero**: 7/2 = 3, −7/2 = **−3** (not −4). `%` takes the sign of the **dividend**: −7 % 2 = **−1**, 7 % −2 = **1**. `%` works only on integers. `5/2*2.0` = 2×2.0 = 4.0, but `5/2.0*2` = 5.0 — one float operand flips the whole division to real. The identity to remember: a = (a/b)·b + a%b, with truncation toward zero forcing the remainder's sign.

**Pre/post increment:** `i++` yields the old value then increments; `++i` increments then yields the new value.

```c
#include <stdio.h>
int main(void){
    int i = 5;
    printf("%d ", i++);   /* prints 5, i becomes 6 */
    printf("%d ", ++i);   /* i becomes 7, prints 7 */
    printf("%d", i);      /* prints 7 */
    return 0;
}
```

Output: **5 7 7**.

> **Trap:** `j = i++ + ++i;` modifies i twice without a sequence point — **undefined behaviour**, not a puzzle with a fixed answer. Legitimate exam traces never mix two increments of the same variable in one expression; spaced minuses like `i - -2` are unary minus, not `--`.

## 3. Type Conversion & Promotion

**Implicit (usual arithmetic conversions):** in mixed expressions, operands climb char/short → int → unsigned int → long → … → float → double → long double; the result takes the highest type. `char + int` → int; `int / float` → float. **Integer promotion:** every char/short is promoted to int before arithmetic — so `char c = 130;` on signed char stores −126, and `c + 1` computes in int.

**Explicit cast:** `(int)3.9` → 3 (truncation, not rounding); `(float)7/2` → 3.5 (cast applies to 7 only, then float/int → float).

**Assignment conversion:** the value is converted to the *left* variable's type: `int x = 3.99;` → 3; `char ch = 300;` → 300 mod 256 = 44 (implementation-defined wrap on signed).

**Worked mixed trace:** `int i = 7; float f = 2.5; double d = 1.0;`
- `i / 2` → int/int = **3** (truncated before anything else happens)
- `i / f` → i promoted to float → 7.0/2.5 = **2.8**
- `i / f + d` → float + double → double **3.8**
- `(int)(i / f)` → truncates 2.8 → **2**
- `i = i / f;` → 2.8 converted to int on assignment → i becomes **2**

> **Remember:** The conversion happens *per operation*, not at the end — `7/2*2.5` is 3×2.5 = 7.5, never 8.75. Trace left to right, converting at each operator.

## 4. Bitwise Operators & Truth Tables

Bitwise ops act per bit; logical ops (`&&`, `||`, `!`) act on whole truth values and short-circuit (the right operand of `&&` is skipped if the left is false).

| a | b | a&b | a\|b | a^b | ~a |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 |

- `&` AND: both 1 → 1. `|` OR: any 1 → 1. `^` XOR: different → 1 (**a^a = 0, a^0 = a**). `~` NOT: flips every bit — on 32-bit int, ~5 = **−6** (two's complement: ~x = −x−1).
- `x << k` = x × 2ᵏ; `x >> k` = x ÷ 2ᵏ (floor for unsigned/non-negative; arithmetic shift keeps the sign bit for negative signed values). 3 << 2 = **12**; 20 >> 2 = **5**; −8 >> 2 = **−2** with arithmetic shift.
- Precedence: shifts sit *below* + −, and & ^ | sit *below* comparisons — `x & 1 == 0` parses as `x & (1==0)`! Parenthesize masks.

**Example (JMI 2023 Q47):** n1=3, n2=6 → 3^6 = 011⊕110 = 101 = 5; a^a = 0 even for uninitialized a (same bits XOR themselves) → (3^6)+(a^a) = **5**.

## 5. Bit Masks — The Core NIMCET Toolkit

For bit position p (LSB = position 0), mask = 1 << p:

| Operation | Expression | Example (x = 1010₂ = 10, p = 0) |
|---|---|---|
| Set bit p | x \| (1<<p) | 1010 \| 0001 = 1011 = 11 |
| Clear bit p | x & ~(1<<p) | 1011 & ~0001 = 1010 = 10 |
| Toggle bit p | x ^ (1<<p) | 1010 ^ 0001 = 1011 = 11 |
| Test bit p | (x >> p) & 1 | (10>>0)&1 = 0 → bit off |

Why the verbs work: OR with 1 forces 1 (set); AND with 0 forces 0 while AND with 1 preserves (clear via AND-NOT); XOR with 1 flips while XOR with 0 preserves (toggle). The mask puts the "active" bit exactly where the change should happen and keeps every other bit neutral.

```mermaid
flowchart TD
  A{"What must happen to bit p?"} -->|"set to 1"| B["x | (1 << p)"]
  A -->|"clear to 0"| C["x & ~(1 << p)"]
  A -->|flip| D["x ^ (1 << p)"]
  A -->|only test| E["(x >> p) & 1"]
```

**Toggle m bits starting at position p (NIMCET 2025 Q100):** build m ones with `(1<<m) − 1`, shift to position, XOR:

`x ^ (((1 << m) - 1) << p)` — **the answer**. Example: x = 45 (101101₂), m = 3, p = 1: mask = (8−1)<<1 = 1110₂ = 14; 45 ^ 14 = 101101 ⊕ 001110 = 100011 = **35**. (OR would only set, AND-NOT only clear — XOR is the only toggler.)

```mermaid
flowchart LR
  A["want m flipped bits"] --> B["(1 << m) - 1 gives m ones"]
  B --> C["shift left by p to align"]
  C --> D["XOR with x flips exactly bits p to p+m-1"]
```

**Classic one-liners:**
- `x & (x−1)` clears the **lowest set bit**: 12 (1100) & 11 (1011) = 1000 = 8. Why: subtracting 1 flips the lowest 1 to 0 and all bits below it to 1; AND keeps everything above untouched.
- `x & −x` **isolates** the lowest set bit: 12 & −12 = 4. Why: −x = ~x+1 in two's complement matches x only at the lowest set bit and below.
- **Odd/even:** `x & 1` → 1 odd, 0 even (faster-looking than %, same idea).
- **Count set bits (JMI 2023 Q68 pattern):** `while(x){ x &= x-1; count++; }` — loops once per set bit; 3 (11₂) → **2**. The shift version `for(; x; x >>= 1) if(x & 1) b++;` gives the same.
- **Power of 2 test:** `x && !(x & (x−1))` — a power of 2 has exactly one set bit, so clearing it leaves 0 (the `x &&` guards x = 0).
- **Swap without temp:** `a ^= b; b ^= a; a ^= b;` — trace a=5, b=9: a=5^9=12; b=9^12=5; a=12^5=9. Done: **a=9, b=5**. (Fails if a and b are the same variable — it zeroes itself.)
- **x ^ x = 0 and x ^ 0 = x** also find the unique odd-occurrence element: XOR the whole array; pairs cancel.
- **Turn off one bit (JMI 2022 Q62):** bitwise `&` with a 0 at the target position — logical `&&` cannot touch individual bits.

> **Trick:** Mask formulas reduce to three verbs: OR sets, AND-NOT clears, XOR toggles. Any "which expression turns on/off/flips bit p" MCQ is answered by the verb alone.

## 6. Control Flow & Loop Tracing

`if/else` (else binds to nearest unmatched if), `switch` (integer/char cases, fall-through without break, default anywhere), `for(init; cond; step)`, `while`, `do…while` (runs ≥ once). `break` exits the nearest loop/switch; `continue` skips to the next iteration (loops only — inside a switch nested in a loop, continue applies to the **loop**).

```c
#include <stdio.h>
int main(void){
    int s = 0;
    for(int i = 1; i <= 5; i++){
        if(i == 2) continue;
        if(i == 5) break;
        s += i;
    }
    printf("%d", s);
    return 0;
}
```

Trace: i=1 → s=1; i=2 → continue; i=3 → s=4; i=4 → s=8; i=5 → break. Output: **8**.

**Trace discipline for any loop MCQ:** write a table of (iteration, condition value, variables changed, output so far). For `for`, the order per pass is condition → body → step; `continue` jumps to the **step**, not past it — an infinite-loop trap when the increment lives in the body instead of the header.

## 7. Tooling & Compiler Concepts (NIMCET Match-the-Column)

**Toolchain:** preprocessor (expands #include/#define) → compiler (source → object code) → linker (objects + libraries → executable, resolving external symbols) → loader (places executable in memory and starts it). A **debugger** lets you *set breakpoints, step through code, and inspect registers/memory* — it does not compile or link (NIMCET 2025 Q99).

```mermaid
flowchart LR
  A["Source (.c)"] --> B[Preprocessor]
  B --> C[Compiler]
  C --> D["Object code (.o)"]
  D --> E["Linker: objects + libraries"]
  E --> F[Executable]
  F --> G["Loader: into memory, run"]
```

**Compiler internals matching (NIMCET 2025 Q102):** intermediate representation → **code generation** (the IR is what the code generator consumes); top-down parsing → **leftmost derivation** (a top-down parser expands the leftmost nonterminal first); runtime environments → **activation records** (one stack frame per call: locals, parameters, return address); register allocation → **graph colouring** (variables = nodes, simultaneous liveness = edges, registers = colours). Answer: **P–2, Q–3, R–1, S–4**.

**Minimum registers = peak live variables (NIMCET 2024 Q97):** a variable is *live* from its definition to its last use; a variable that is **reassigned before being read again dies at its previous last read**. Track the live set line by line:

| After line | Live set | Why |
|---|---|---|
| a=10, b=20, c=30 | {a,b,c} | all three still needed |
| d=a+c | {b,c,d} | a's last use — a dies |
| e=b+d | {c,e} | b dies (redefined later before use); d dies (reassigned by d=5+e without being read) |
| f=c+e | {c,e,f} | c still needed for b=c+e; e needed twice more |
| b=c+e | {b,e,f} | c's last use — c dies |
| e=b+f | {e,f} | b dies |
| d=5+e | {d,f} | e dies |
| return d+f | — | both consumed |

Peak live set = **3** → minimum **3 registers**, no spilling — even though six variables exist. (Some solutions keep d "live" conservatively after e=b+d; killing it at reassignment is the precise rule and still gives peak 3.)

> **Remember:** Registers needed ≠ variables declared. Count only simultaneously-live values; a variable dies right after its final read — including when it is overwritten before any further read.

## Shortcut Tricks & Exam Hacks

1. **OR sets, AND-NOT clears, XOR toggles** — one verb per mask question.
2. **m ones = (1<<m)−1**; align with <<p; toggle m bits from p = x ^ (((1<<m)−1)<<p).
3. **x&(x−1)** clears lowest set bit; **x&−x** isolates it; set-bit count loops = popcount.
4. **<<k = ×2ᵏ, >>k = ÷2ᵏ**; ~x = −x−1; a^a = 0.
5. **Int division truncates toward zero; % takes the dividend's sign.**
6. **Postfix yields old, prefix yields new**; two increments of one variable in one expression = undefined.
7. **& ^ | bind looser than comparisons; shifts bind looser than + −** — parenthesize every mask test.
8. **Min registers = max live-set size**, not variable count; reassignment-before-read kills the old value.
9. **Debugger = breakpoints + step + inspect**; linker joins objects; top-down parsing = leftmost derivation; register allocation = graph colouring.
10. **Conversion happens per operator, left to right** — 7/2*2.5 = 7.5, not 8.75.

## FAQ — PYQ Patterns

### Q: Which expression toggles m bits of x starting at position p?
x ^ (((1<<m)−1) << p): (1<<m)−1 is m ones, shifting aligns them to bits p…p+m−1, XOR flips exactly those. OR only sets; AND-NOT only clears. NIMCET 2025 Q100.

### Q: What does a debugger do?
Allows setting breakpoints, executing a program segment step by step, and displaying register/memory contents. Compiling and linking belong to the compiler and linker. NIMCET 2025 Q99.

### Q: How many registers does a straight-line program need without spilling?
The peak number of simultaneously live variables. Track liveness after each assignment (a variable dies after its last read, including overwrite-before-read); for the six-variable NIMCET program the peak is 3 → 3 registers. NIMCET 2024 Q97.

### Q: Match compiler concepts — IR, top-down parsing, runtime environments, register allocation?
IR → code generation; top-down parsing → leftmost derivation; runtime environments → activation records; register allocation → graph colouring. NIMCET 2025 Q102.

### Q: Which operator turns off a particular bit?
Bitwise & with a mask having 0 at the target bit and 1 elsewhere: x & ~(1<<p). Logical && cannot touch individual bits. JMI 2022 Q62.

### Q: What does (n1^n2)+(a^a) print for n1=3, n2=6 and uninitialized a?
5 — XOR of a value with itself is 0 whatever the bits, and 3^6 = 5. JMI 2023 Q47. The same identity powers the set-bit counter loop (JMI 2023 Q68 pattern: count(3) = 2).

## Quick Revision Sheet

- 32 keywords, lowercase; main/printf are identifiers, not keywords; sizeof is an operator.
- Sizes (typical): char 1, short 2, int 4 (2 on 16-bit), float 4, double 8, long long 8.
- Storage classes: auto local, register hint (no &), static persists, extern cross-file.
- Precedence: postfix > unary (R→L) > * / % > + − > shifts > relations > == != > & > ^ > | > && > || > ?: > = > comma.
- 7/2=3, −7/2=−3, −7%2=−1, 7%−2=1; % integers only.
- i++ old-then-add; ++i add-then-new; mixed double-increment = UB.
- Promotions: char/short→int; mixed int/float→float; assignment converts to LHS type; per-operator, left to right.
- ~x = −x−1; x<<k = ×2ᵏ; x>>k = ÷2ᵏ; a^a=0, a^0=a.
- Set x|(1<<p); clear x&~(1<<p); toggle x^(1<<p); test (x>>p)&1; m ones = (1<<m)−1.
- x&(x−1) clears lowest set bit; x&−x isolates; x&1 odd/even; XOR-swap needs distinct variables.
- continue → next loop iteration (not switch); break → exit loop/switch; do-while runs ≥ once.
- Toolchain: preprocessor → compiler → linker → loader; debugger = breakpoints/step/inspect.
- Min registers = peak liveness; IR→code gen; top-down→leftmost; runtime→activation records; reg alloc→graph colouring.