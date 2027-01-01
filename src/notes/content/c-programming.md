C programming is the biggest JMI topic — 44 PYQs across 2022–2025, dominated by output tracing, pointers, arrays, strings, functions and files. NIMCET also tests basic C and bit operations. Nearly every question is a 30-second trace once you know the rule, so each rule is paired with the PYQ pattern it solves, with the memory model drawn out underneath. All outputs verified line by line.

## 1. From Source to Executable — and Where Everything Lives

C is a **compiled** language: your .c file passes through four stages before it runs. The **preprocessor** expands all `#` directives textually (why `#` is not an operator, JMI 2025 Q97); the **compiler** emits assembly; the **assembler** makes object code; the **linker** joins objects with the C library (where printf lives) into one executable.

```mermaid
flowchart LR
  A["prog.c (source)"] --> B["Preprocessor: macros, includes"]
  B --> C["prog.i (expanded C)"]
  C --> D["Compiler"]
  D --> E["prog.s (assembly)"]
  E --> F["Assembler"]
  F --> G["prog.o (object code)"]
  G --> H["Linker + C library"]
  H --> I["a.out (executable)"]
```

At run time, memory is split into segments — knowing where a variable lives answers every storage-class and lifetime question:

```mermaid
flowchart TD
  subgraph Mem["Process memory, high to low address"]
    A["Stack: locals, frames (grows down)"]
    B["Heap: malloc/calloc (grows up)"]
    C["BSS: uninitialized globals, zeroed"]
    D["Data: initialized globals, statics"]
    E["Text: program code, string literals"]
  end
  A --> B
  B --> C
  C --> D
  D --> E
```

Locals die when their frame pops (never return a pointer to a local); statics/globals live in Data/BSS for the whole program (zero-initialized); string literals sit in read-only Text — writing through `char *p = "hello";` is undefined.

## 2. Pointers — Declaration, Dereference, Arithmetic

A pointer stores an **address**: `int x = 5; int *p = &x;` — `&` is address-of, `*p` dereferences → 5; `*p = 9;` changes x. **Pointer-to-pointer:** `int **q = &p;` — `**q` is x. **void\*** is a generic address pointer (malloc returns it); dereferencing needs a cast.

Pointer states JMI asks by name (2022 Q53): **NULL** points to nothing; **wild** = uninitialized; **dangling** = points to freed/dead storage. A **far pointer** (16-bit DOS) carries segment + offset → accesses **all memory locations** (2022 Q52).

**Pointer arithmetic:** p+1 advances sizeof(\*p) bytes — the type sets the stride. String literals are char arrays (stride 1), so pointer + integer skips characters:

- `printf(3 + "goodbye");` → skips 'g','o','o' → prints **dbye** (JMI 2022 Q5).
- `printf("\nhello" + 3);` → skips '\n','h','e' → prints **llo** (JMI 2023 Q67). Count the escape character as one!

**Dereference vs increment combos (JMI 2023 Q75)** — unary operators associate right-to-left:

| Expression | Meaning |
|---|---|
| \*p++ | fetch \*p, then advance pointer (postfix ++ beats \*) |
| \*++p | advance pointer, then fetch |
| \*--p | **decrement pointer, then fetch** — the PYQ answer |
| --\*p | decrement the pointed-to value |
| (\*p)++ | fetch, then increment the pointed-to value |

**const and pointers (JMI 2023 Q45):** read right-to-left. `const float *p` = pointer to const float — \*p read-only, **p itself may change** (p++ fine). `float * const p` = const pointer — **p++ is the error**. `const float * const p` locks both.

> **Trap:** `printf("%d", p)` prints an address; `printf("%d", *p)` prints the value. JMI 2022 Q8: `char grade[] = {'A','B','C'};` → `*grade` with %c prints **A**, `grade` with %d prints **some address** → "GRADE=A, GRADE=some address of array".

## 3. Arrays & Pointers

An array name **decays to a pointer to its first element**. The identical forms: **a[i] == \*(a+i) == \*(i+a) == i[a]** (`2[a]` compiles — addition commutes). Exceptions: `sizeof(a)` and `&a` give the whole array.

```mermaid
flowchart LR
  subgraph Mem["int a[3] at address 1000"]
    X["a[0] = 10<br/>addr 1000"]
    Y["a[1] = 20<br/>addr 1004"]
    Z["a[2] = 14<br/>addr 1008"]
  end
  P["a decays to address 1000"] --> X
  Q["a + 1"] --> Y
  R["*(a+2) = 2[a] = a[2]"] --> Z
```

```c
#include <stdio.h>
int main(void){
    int a[3] = {10, 12, 14};
    a[1] = 20;
    int i = 0;
    while(i < 3){ printf("%d ", a[i]); i++; }
    return 0;
}
```

Trace: a becomes {10, 20, 14}; the loop prints **10 20 14** (JMI 2022 Q9 — a[1] overwrite, no error). Elements are freely assignable; only the array *name* is non-modifiable (`a++` illegal, `p++` fine).

**sizeof array vs pointer:** `int a[5];` → sizeof(a) = 20, sizeof(a[0]) = 4, count = sizeof(a)/sizeof(a[0]) = 5. `int *p = a;` → sizeof(p) = 8 (64-bit) or 4 (32-bit). Inside `void f(int a[])` the parameter **is a pointer** — sizeof gives pointer size, so pass the length separately.

**2D arrays are row-major:** `int m[2][3] = {{1,2,3},{4,5,6}};` stores 1 2 3 4 5 6 contiguously. `m[1][2]` = \*(\*(m+1)+2) = **6**; address = base + (i×3 + j)×4. Worked: with base 2000, m[1][2] sits at 2000 + (1×3+2)×4 = **2020**. m decays to pointer-to-row, so m+1 jumps 12 bytes (a whole row), while \*m+1 jumps 4 (one int).

## 4. Strings

A C string is a char array ending in **'\0'**. `char s[] = "hello";` is a modifiable 6-byte array; `char *p = "hello";` points to a read-only literal — writing through p is undefined. `char g[] = {'A','B','C'};` has **no '\0'** — not a string; strlen on it reads past the end.

- **strlen(s) = 5** (before '\0'); **sizeof(s) = 6** (includes '\0'). For `char *p`, sizeof(p) is pointer size (strlen lives in <string.h> — JMI 2025 Q10).
- `strcpy(dst, src)` copies including '\0', no bounds check; `strcat` appends; `strcmp(a,b)` = 0 when equal, <0/>0 by first differing char; `strchr(s,c)` → pointer to first occurrence or NULL.

**The strcmp-style loop (JMI 2023 Q76):** `for( ; *s == *t && *t != '\0'; s++, t++) ;` with s, t both pointing at "abc": condition true for 'a', 'b', 'c'; at the terminator '\0'=='\0' but `*t != '\0'` fails → body runs **3 times**. The empty body `;` still counts — iterations, not statements.

**String reversal in place:**

```c
void rev(char *s){
    int i = 0, j = strlen(s) - 1;
    while(i < j){ char t = s[i]; s[i] = s[j]; s[j] = t; i++; j--; }
}
```

rev("abc") (as an array) → "cba": swap a↔c, then i=j=1 stops.

> **Remember:** strlen counts characters, sizeof counts storage bytes. `char s[20] = "abc"` → strlen 3, sizeof 20.

## 5. Functions & Recursion

A **prototype is a declaration**: return type + name + parameter types + semicolon (JMI 2022 Q51). `int function(int a, int b);` is the correct form — the other options lack a return type or the semicolon (JMI 2025 Q8). **`void main();` is not a valid standard prototype** — main must return int (JMI 2025 Q1).

**Parameters are copies** (call by value); to modify the caller's variable, pass its address:

```c
#include <stdio.h>
void swap(int *x, int *y){ int t = *x; *x = *y; *y = t; }
int main(void){ int a = 5, b = 9; swap(&a, &b); printf("%d %d", a, b); return 0; }
```

Output: **9 5**. With plain `int` parameters it prints **5 9** — the most common C trap in every exam.

**Double recursion trace (JMI 2023 Q50):** `void e(int x){ if(x>0){ e(--x); printf("%2d", x); e(--x); } }` — each `--x` mutates the local x *before* the call:
1. e(3): x→2, call e(2).
2. e(2): x→1, call e(1).
3. e(1): x→0, e(0) nothing; print **0**; x→−1, e(−1) nothing.
4. e(2) resumes: print **1**; x→0, e(0) nothing.
5. e(3) resumes: print **2**; x→1, second e(1) prints **0**.

Output: **0 1 2 0**. Track each frame's current x through the call tree; the second e(1) is a fresh frame replaying the whole step-3 subtree. Prints happen while the call stack unwinds.

## 6. Operator Precedence & Expression Traps

Highest: postfix `() [] -> . ++ --`; then unary (right-to-left); then `* / %` > `+ −` > shifts > relations > `== !=` > `&` > `^` > `|` > `&&` > `||` > `?:` > assignment > comma. **`[ ]` is at the top** (JMI 2023 Q70); **() binds tightest** (JMI 2025 Q84). **Comma associates left-to-right** (JMI 2023 Q71); !, unary ++, ?: and assignment go right-to-left. **`#` is not an operator** — preprocessor symbol (JMI 2025 Q97). **`&&` = logical AND; `&` = bitwise AND** (JMI 2025 Q99); `&` with a 0-bit mask clears a bit (JMI 2022 Q62).

**Bitwise quick table:** `&` clear/mask, `|` set, `^` toggle, `~` flip all (~x = −x−1 in two's complement), `<<` ×2 per shift, `>>` ÷2. `x & (x−1)` clears the lowest set bit — loop it to count set bits fast.

**Spaced-minus classics (JMI 2022 Q6 and JMI 2022 Q7):** `i- - -2` tokenizes as `i - (-(-2))` = 1 − 2 = **−1**; `- -i-2` = `-(-i) - 2` = **−1**. Spaces break `--` into unary minuses; i is never decremented.

**XOR (JMI 2023 Q47):** 3^6 = 011⊕110 = 5; **a^a = 0 for any a, even uninitialized** → (3^6)+(a^a) = **5** (identical bit patterns XOR to zero — the exam key's reading). **Set-bit counter (JMI 2023 Q68):** `for(b=0; x!=0; x>>=1) if(x & 01) b++;` — 01 is octal 1 (leading 0 = octal); x=3 (11₂) → **2**.

**sizeof does not evaluate (JMI 2023 Q49):** `int x = 97; int y = sizeof(++x);` — the ++ never runs; x stays **97**. sizeof is resolved at compile time from the operand's *type*.

**Conditional type (JMI 2023 Q69):** in `expr1 ? expr2 : expr3` the result type balances **expr2 and expr3** only — the condition's type (float) is irrelevant; int branches → **int**.

## 7. Data Types, Keywords & Conversion

- `char ch = 130;` on signed 8-bit char wraps: 130 − 256 = **−126** (JMI 2023 Q46). Signed char holds −128…127; anything above 127 wraps by subtracting 256.
- **float range ≈ 1.17×10⁻³⁸ to 3.4×10³⁸** (IEEE-754 single) (JMI 2023 Q52); **float** stores real numbers, double is wider (JMI 2025 Q90).
- **`main` is not a keyword** — auto, case, register are (JMI 2022 Q10).
- **`register` was NOT added in C99** — it predates it; _Bool, inline, restrict were C99 additions (JMI 2023 Q78).
- Promotions: char/short → int; mixed int/float → float; assignment converts to the left type (`int x = 3.9;` → 3, truncation toward zero — not rounding).

## 8. Control Flow — Switch, Loops, Dangling else

**Switch fall-through + continue (JMI 2023 Q48):**

```c
int i;
for(i = 0; i <= 2; i++){
    switch(i){
        case 1: printf("%2d", i);
        case 2: printf("%2d", i); continue;
        default: printf("%2d", i);
    }
}
```

Trace: i=0 → default prints **0**. i=1 → case 1 prints **1**, *falls through* (no break) into case 2 printing **1** again, then `continue` — which applies to the **for loop**, so i++ runs. i=2 → case 2 prints **2**, continue. Output: **0 1 1 2**.

```mermaid
flowchart TD
  A["for: i = 0"] --> B{"switch(i)"}
  B -->|"i = 0"| C["default: print 0"]
  B -->|"i = 1"| D["case 1: print 1"]
  D --> E["no break: fall into case 2, print 1"]
  E --> F["continue: i++ in the for loop"]
  B -->|"i = 2"| G["case 2: print 2, continue"]
  C --> H["i++ and re-test i <= 2"]
  F --> H
  G --> H
  H --> B
```

**Nested switch in while (JMI 2023 Q49):** ch='A'; cases 'A'–'D' do ch++ then break, 'E','F' do ch++. Each iteration increments ch once; putchar prints the *new* value: B C D E F, then ch='F' ≤ 'F' runs once more printing G; 'G' > 'F' exits. With §6's sizeof line: **x is 97 BCDEFG**.

**Dangling else (JMI 2023 Q72):** `else` pairs with the **nearest preceding unmatched if** — in `if(n>0) for(...) if(a[i]>0){...} else ...`, the else belongs to the **inner if** (the "second" if). Braces override the pairing.

**Short-circuit && (JMI 2024 Q77):** a=10, b=5, c=10: `(a>b) && (a<=c)` → both true → then-branch: a = **11**, c stays **10**. && stops at the first false operand — the right operand's side effects may never run.

**break/continue (JMI 2023 Q77):** continue applies only to loops, not switch; break exits for/while/do/switch; continue starts the next iteration — all three statements true.

## 9. Storage Classes & Scope

| Class | Storage | Lifetime | Scope | Linkage | Default init |
|---|---|---|---|---|---|
| auto | stack | block | block | none | garbage |
| register | CPU reg (request) | block | block | none | garbage |
| static (local) | data segment | **whole program** | block | none | 0 |
| static (global) | data segment | whole program | file | internal | 0 |
| extern | data segment | whole program | program | external | 0 |

**Static local persistence:** initialized once, remembers its value between calls:

```c
#include <stdio.h>
void f(void){ static int n = 0; n++; printf("%d ", n); }
int main(void){ f(); f(); f(); return 0; }
```

Output: **1 2 3** (`auto int n = 0` would print 1 1 1). In recursion a static local is **shared by all frames**, not copied per call.

**Shadowing (JMI 2023 Q53):** a **local shadows the global** of the same name; "global takes precedence over local" is the invalid statement. Modifying the local leaves the global untouched.

## 10. Structures, Unions & Enums

All three **define new data types** — that is their shared similarity (JMI 2022 Q54).

- **struct:** members stored sequentially with own storage; sizeof = sum + **padding**. `struct S { char c; int i; };` → sizeof **8** (1 + 3 padding + 4), not 5 — the int must start at a 4-byte-aligned address.
- **union:** members **share storage**; sizeof = **largest member** (JMI 2024 Q80). `union U { int i; char c[4]; double d; };` → sizeof **8**; writing one member overwrites the others.
- **enum:** named int constants, `enum Day {MON, TUE, WED};` → 0, 1, 2.
- `typedef struct { int x; } Point;` creates an alias; arrays of structs `Point p[10];`; struct pointers use **arrow**: `pt->x` ≡ `(*pt).x`. Linked-list nodes are **self-referential structs**.

## 11. Dynamic Memory

`malloc(n)` — n raw bytes, uninitialized; `calloc(k, n)` — k×n bytes, **zeroed**; `realloc(p, n)` — resize (may move, so always reassign `p = realloc(p, n);`); **`free(p)` releases the allocation** — the only correct deallocator among remove/delete/dalloc (JMI 2022 Q55). malloc/calloc return NULL on failure — check before dereferencing. **Leak** = losing the last pointer without freeing; **dangling** = using p after free — set p = NULL after freeing.

## 12. File I/O

**`fopen()` opens files** in standard C (JMI 2025 Q4). `FILE *fp = fopen("data.txt", "r");` returns NULL on failure; always `fclose(fp)` — it flushes buffered writes.

| Mode | Meaning | Existing file | Missing file |
|---|---|---|---|
| "r" | read | open | fail |
| "w" | write | **truncate** | create |
| "a" | **append** — writes go to the end (JMI 2024 Q79) | keep | create |
| "r+" | read + write | open, no truncate | fail |
| "w+" | read + write | truncate | create |
| "a+" | read + append | keep | create |

Add **b** for binary: **"r+b" opens a pre-existing binary file for read+write without truncating** (JMI 2023 Q74) — "w+b" would erase it.

I/O: `fprintf/fscanf` (formatted), `fgetc/fputc` (one char), `fgets(buf, n, fp)` (line, keeps '\n', n−1 max). **EOF** (−1) signals end/error; `feof(fp)` tests the flag *after* a failed read; `rewind(fp)` returns to start; `fseek(fp, offset, SEEK_SET/CUR/END)` moves the position.

## 13. Preprocessor, printf/scanf & Command Line

**#define** is textual substitution before compilation (stage 1 of §1) — `#define SQ(x) x*x` then `SQ(2+3)` expands to `2+3*2+3` = **11**, not 25: parenthesize `((x)*(x))`. Macros skip type checks and call overhead. `#include` inserts headers; `#ifdef/#endif` do conditional compilation.

**printf returns the number of characters printed:** `printf("%d", printf("abc"));` → inner prints abc, returns 3 → output **abc3**. **scanf returns the count of items assigned.** Specifiers: %d int, %f float, %lf double (scanf), %c char, %s string, %x hex, %o octal.

**The %c whitespace trap (JMI 2023 Q51):** `scanf("%i%c", &i, &c);` with input `29 w` → %i reads 29, stops at the space; **%c does not skip whitespace** — it reads the **space** → i=29, c=' '. (" %c" with a leading space would skip it; %d/%f/%s all skip whitespace.)

**argc/argv (JMI 2023 Q73):** argv[0] is the program name; `copy file1 file2 file3` → argc = **4**.

## Shortcut Tricks & Exam Hacks

1. **String + integer skips characters:** printf(3+"goodbye") → dbye; '\n' counts as one.
2. **a[i] = \*(a+i) = i[a];** array name = address; \*array = first element; a++ illegal, p++ fine.
3. **sizeof array = total bytes, sizeof pointer = 4/8;** strlen excludes '\0', sizeof includes it; sizeof never evaluates (++x inside is dead).
4. **\*p++ fetch-then-advance; \*--p advance-then-fetch; --\*p changes the value.**
5. **const float \*p → p movable; float \* const p → p locked** (read right-to-left).
6. **Spaced minuses are unary:** i- - -2 = −1, no decrement; tokenizer takes longest operator.
7. **a^a = 0; ~x = −x−1; x&(x−1) clears lowest set bit; leading 0 = octal.**
8. **else → nearest unmatched if; continue → loop, not switch; switch falls through without break.**
9. **union = largest member; struct = members + padding; free() deallocates; NULL after free.**
10. **"a" appends; "r+b" updates binary without truncating; %c eats the space after a number; argc counts the program name.**

## FAQ — PYQ Patterns

### Q: What does printf(3+"goodbye") or printf("\nhello"+3) print?
Pointer arithmetic skips 3 characters: "dbye" (JMI 2022 Q5) and "llo" — '\n' counts as one skipped character (JMI 2023 Q67).

### Q: Which pointer statement is erroneous — ptrF1++ or ptrF2++?
ptrF2++: `float * const` cannot move; `const float *` (ptrF1) points to read-only data but may itself change. JMI 2023 Q45.

### Q: What do \*p--, \*--p, --\*p do?
\*p-- fetches then advances; \*--p decrements the pointer *before* fetching (the PYQ answer); --\*p decrements the pointed-to value. JMI 2023 Q75.

### Q: Output of the switch with fall-through and continue for i = 0…2?
0 (default), 1 1 (case 1 falls into case 2), 2 → 0 1 1 2; continue advances the for loop. JMI 2023 Q48.

### Q: Output of e(3) with e(--x); printf; e(--x)?
0 1 2 0 — trace each frame's mutated x; the second e(1) replays the subtree printing 0. JMI 2023 Q50.

### Q: What does scanf("%i%c", &i, &c) store for input "29 w"?
i = 29, c = ' ' — %c reads the next character including whitespace. JMI 2023 Q51.

### Q: Which fopen mode updates an existing binary file without truncation?
"r+b"; "w+b" truncates; "a" appends (JMI 2024 Q79); fopen() is the standard opener (JMI 2025 Q4). JMI 2023 Q74.

### Q: Quick-fire facts JMI repeats?
main isn't a keyword (2022 Q10); prototype = declaration (2022 Q51; type + semicolon, 2025 Q8); void main() invalid (2025 Q1); NULL points to nothing (2022 Q53); far pointer reaches all memory (2022 Q52); char 130 → −126 (2023 Q46); float range 1.17×10⁻³⁸–3.4×10³⁸ (2023 Q52), float stores reals (2025 Q90); [] top precedence (2023 Q70), () tightest (2025 Q84), comma L→R (2023 Q71); argc = 4 (2023 Q73); union = largest member (2024 Q80); struct/union/enum = new data types (2022 Q54); free() deallocates (2022 Q55); register predates C99 (2023 Q78); local shadows global (2023 Q53); # not an operator (2025 Q97); && logical, & bitwise (2025 Q99); strlen from <string.h> (2025 Q10).

## Quick Revision Sheet

- Stages: preprocess (#) → compile → assemble → link. Segments: Text (code, literals), Data/BSS (globals, statics), Heap (malloc), Stack (locals).
- & address-of, \* dereference; p+1 steps sizeof(\*p) bytes; NULL/wild/dangling/far; void\* needs cast.
- a[i] ≡ \*(a+i) ≡ i[a]; decay except sizeof/&; array parameters are pointers; 2D row-major: base + (i·cols + j)·size.
- strlen < sizeof for literals ('\0'); strcmp 0 = equal; literals read-only; brace-list char arrays have no '\0'.
- Prototype: type + name + params + ';'; main returns int; swap needs pointers (call by value only).
- Postfix top, unary R→L, comma bottom L→R; && logical, & bitwise; # not an operator.
- sizeof unevaluated; a^a = 0; ~x = −x−1; x&(x−1) clears lowest set bit; 01 = octal 1.
- switch falls through without break; continue → loop; else → nearest unmatched if; && short-circuits.
- static local: program lifetime, init once, shared across frames; local shadows global; auto/register = garbage init.
- struct = sum + padding (alignment); union = max member (shared storage); enum = int constants; -> ≡ (\*p).
- malloc raw / calloc zeroed / realloc resize (reassign!) / free release; NULL after free; leak vs dangling.
- r w a r+ w+ a+ (+b binary); r must exist, w truncates, a appends; EOF = −1; rewind/fseek/feof.
- printf returns char count (abc3); scanf returns assigned count; %c reads spaces; argc counts program name; SQ(2+3) macro = 11.
- char wrap: 130 → −126; float 4 B ≈ 1.17×10⁻³⁸…3.4×10³⁸; int x = 3.9 truncates to 3.