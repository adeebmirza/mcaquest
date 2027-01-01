Programming concepts is JMI's favorite fundamentals area after number systems — 8 PYQs in 2023–2025 alone — covering language generations, compiler vs interpreter, and OOP pillars. NIMCET and CUET test the same ground through algorithm properties, complexity and testing vocabulary. The questions are one-line conceptual discriminators: know which category each language, tool and pillar belongs to, and the marks are mechanical.

## 1. Language Generations & the C Family Tree

| Gen | Class | Examples | Traits |
|---|---|---|---|
| 1GL | Machine language | Binary opcodes | Machine-dependent, no translation needed, fastest execution |
| 2GL | Assembly | x86 ASM (mnemonics ADD, MOV) | Low-level, one-to-one with machine instructions, needs assembler |
| 3GL | High-level procedural | C, C++, Java, Python, FORTRAN | English-like, portable, needs compiler/interpreter |
| 4GL | Non-procedural / domain | **SQL**, MATLAB, report generators | Say *what* you want, not *how* |
| 5GL | Constraint/logic | **Prolog**, Mercury, OPS5 | State the problem/constraints; system finds the solution |

The generations climb one abstraction step each: 1GL speaks the CPU's own binary; 2GL names those binaries with mnemonics; 3GL describes *procedures* in English-like code; 4GL describes the *result* (`SELECT name FROM students` — no loop written); 5GL describes only the *problem and constraints* and an inference engine searches for the answer.

**Machine language is machine-dependent** — it is the processor's own instruction set (JMI 2025 Q89); it uses no English keywords and needs no compiler (the CPU executes it directly). **Assembly is a low-level language** (JMI 2025 Q79) — Python, C++ and Java are all high-level. "Which is a 5GL: ASP, JavaScript, SQL?" → **None of these** (JMI 2023 Q66): ASP/JavaScript are scripting languages, SQL is 4GL; 5GL means Prolog-style logic languages.

**C's ancestry:** BCPL → B (Ken Thompson) → **C** (Dennis Ritchie, Bell Labs, 1972) — C grew out of **BCPL and B** (JMI 2023 Q54). Valid C standards: **C89/C90, C99, C11** (then C17, C23) — there is **no "C07"** standard (JMI 2023 Q79).

> **Trap:** Low-level = machine + assembly only. C is high-level even though it feels close to hardware ("middle-level" is informal, never the exam answer). SQL = 4GL, Prolog = 5GL — the two most-swapped options.

## 2. Translators: Compiler, Interpreter, Assembler; Linker & Loader

| Tool | Input → Output | How it works | Examples |
|---|---|---|---|
| Assembler | Assembly → machine code | One-to-one mnemonic translation | NASM, MASM |
| Compiler | Whole source → object/executable | Translates the **entire program at once**, reports all syntax errors, then runs | GCC (C), javac |
| Interpreter | Source → direct execution | Translates and executes **one line/statement at a time**, stops at first error | Python, JavaScript, BASIC |

The primary difference (JMI 2025 Q93): **a compiler translates the entire program at once; an interpreter translates one line at a time**. Consequences follow from that one fact: compiled code runs faster (translation is already done) and ships without source; interpreters ease debugging (stop exactly at the failing line, no rebuild) and portability (same source, any machine with the interpreter). Java is hybrid: compiler → bytecode → JVM interprets/JIT-compiles.

```mermaid
flowchart TD
  S[Source program] --> C{Translation strategy?}
  C -->|compiler| D["Translate whole program"]
  D --> E["Object code, then linker and loader"]
  E --> F["Run executable: fast, no source needed"]
  C -->|interpreter| G["Translate one statement"]
  G --> H["Execute it immediately"]
  H --> I{More statements?}
  I -->|yes| G
  I -->|no| J[Done]
  G --> K["Stop at first error"]
```

A **compiler detects syntax errors** (JMI 2024 Q74) — grammar violations like a missing semicolon or undeclared identifier. **Logical errors** (wrong formula, wrong condition — `area = 2*pi*r` instead of `pi*r²`) compile fine and surface only at run time as wrong output; **runtime errors** (divide by zero, null dereference) crash during execution. After compilation, the **linker** combines object files + libraries into one executable (resolving external symbols like printf); the **loader** places the executable into memory and starts it.

> **Trick:** Error ladder — syntax: caught by compiler; runtime: crashes while running; logical: runs "successfully" but gives wrong answers. Compilers can never catch logical errors, because intent is not in the grammar.

## 3. Algorithms, Flowcharts & Pseudocode

An **algorithm** is a finite, ordered set of unambiguous steps to solve a problem. Required properties: **input** (0 or more), **output** (at least 1), **definiteness** (each step precise), **finiteness** (terminates), **effectiveness** (each step feasible). An algorithm is language-independent; a **program** is its implementation.

**Worked example — Euclid's GCD:** gcd(48, 18): 48 mod 18 = 12 → gcd(18, 12); 18 mod 12 = 6 → gcd(12, 6); 12 mod 6 = 0 → **gcd = 6**. Check the five properties: inputs 48, 18; output 6; each step is one precise modulo; the remainder strictly decreases so it must terminate; every step is a doable division. A "repeat until you feel like stopping" procedure fails definiteness *and* finiteness.

| Flowchart symbol | Shape | Meaning |
|---|---|---|
| Terminal | Oval / rounded rectangle | Start / Stop |
| Input/Output | Parallelogram | Read / Print |
| Process | Rectangle | Calculation, assignment |
| Decision | Diamond | Yes/No branch (if, loop test) |
| Flow lines | Arrows | Direction of control |
| Connector | Small circle | Join across pages/sections |

**Pseudocode** is an informal English-like algorithm description — no strict syntax, easy to convert to any language:

```text
IF marks >= 40 THEN
    PRINT "Pass"
ELSE
    PRINT "Fail"
END IF
```

> **Remember:** Diamond = decision, parallelogram = I/O, rectangle = process, oval = start/stop. The four-symbol mapping is the entire flowchart question bank.

## 4. Complexity: Big-O, Ω, Θ

Complexity measures how time/space grows with input size n, ignoring constants.

- **Big-O (O):** upper bound — worst-case growth ("at most").
- **Omega (Ω):** lower bound — best case ("at least").
- **Theta (Θ):** tight bound — same growth from both sides.

| Growth | Name | Typical algorithm |
|---|---|---|
| O(1) | Constant | Array access, stack push |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Linear search, traversal |
| O(n log n) | Linearithmic | Merge sort, heap sort, quicksort (average) |
| O(n²) | Quadratic | Bubble/insertion/selection sort |
| O(2ⁿ) | Exponential | Naive recursive Fibonacci, subsets |
| O(n!) | Factorial | Brute-force permutations (TSP) |

Order: 1 < log n < n < n log n < n² < n³ < 2ⁿ < n!. Example: binary search on 1024 sorted items needs at most ⌈log₂1024⌉ + 1 = **11 comparisons** (10 halvings + final check); linear search may need 1024.

**Worked counting:** a loop `for i = 1…n` containing `for j = 1…n` executes the body n × n times → **O(n²)**. Change the inner loop to `for j = 1…i` and the count is 1+2+…+n = n(n+1)/2 → still **O(n²)** (constants and lower terms drop). Two *sequential* (not nested) n-loops give n + n = 2n → **O(n)** — addition keeps the max, multiplication multiplies. A loop that halves its counter (`i = i/2`) runs log₂n times → **O(log n)**.

> **Trick:** O = worst-case ceiling (the default in exams), Ω = floor, Θ = exact sandwich. "Upper bound" in a question → Big-O, every time. Nested loops multiply; sequential loops add; halving means log.

## 5. OOP: The Four Pillars & Friends

A **class** is a blueprint (data + methods); an **object** is an instance with identity, state and behavior. Objects interact by **message passing** (calling each other's methods).

| Pillar | Meaning | Mechanism |
|---|---|---|
| Encapsulation | Wrap data + methods; hide internal state | private fields + getters/setters |
| Abstraction | Show essential features, hide complexity | abstract classes, interfaces |
| Inheritance | Child class reuses parent's code | extends / derived classes |
| Polymorphism | One interface, many forms | overloading + overriding |

**Inheritance is the code-reusability pillar** (JMI 2024 Q75). Types: **single** (one parent), **multilevel** (A→B→C), **hierarchical** (one parent, many children), **multiple** (many parents — C++ yes, Java via interfaces only), **hybrid** (combination). Java avoids multiple inheritance of classes to dodge the diamond problem (two parents providing conflicting versions of the same method).

```mermaid
flowchart TD
  subgraph Single
    A1[Animal] --> B1[Dog]
  end
  subgraph Multilevel
    A2[Animal] --> B2[Dog] --> C2[Puppy]
  end
  subgraph Hierarchical
    A3[Animal] --> B3[Dog]
    A3 --> C3[Cat]
  end
  subgraph Multiple
    A4[Printer] --> C4[AllInOne]
    B4[Scanner] --> C4
  end
```

```cpp
class Animal { public: void eat(){ /* shared code */ } };
class Dog : public Animal { };   // single inheritance
int main(){ Dog d; d.eat(); }    // reuse: eat() written once
```

**Polymorphism, two flavors:** **compile-time (static) = overloading** — same method name, different parameter lists (`area(int side)` vs `area(int l, int b)`), resolved by the compiler from the argument types; **run-time (dynamic) = overriding** — child redefines parent's method with the same signature, resolved via virtual dispatch on the actual object (`Animal* a = new Dog; a->speak();` calls Dog's version).

A **constructor** initializes an object (same name as class, no return type, auto-called at creation; may be overloaded); a **destructor** releases resources when the object dies (~Class in C++; Java relies on garbage collection). A **copy constructor** builds a new object from an existing one.

> **Trap:** Encapsulation = wrapping/hiding data; abstraction = hiding complexity of behavior. Reusability → inheritance; "one name many forms" → polymorphism. Overloading = compile-time; overriding = run-time — memorize the pairing.

## 6. Paradigms, Scripting & the Tooling Vocabulary

| Paradigm | Unit of design | Examples |
|---|---|---|
| Procedural | Functions/procedures acting on data | C, Pascal, FORTRAN |
| Object-oriented | Objects (data + methods together) | C++, Java, Python |
| Functional | Pure functions, no mutable state | Lisp, Haskell, Erlang |
| Logic | Facts + rules, inference engine | Prolog |

```mermaid
flowchart TD
  P[Programming paradigms] --> I["Imperative: how to do it"]
  P --> D["Declarative: what to achieve"]
  I --> PR["Procedural: C, Pascal"]
  I --> OO["Object-oriented: C++, Java"]
  D --> F["Functional: Lisp, Haskell"]
  D --> L["Logic: Prolog (5GL)"]
  D --> Q["Query 4GL: SQL"]
```

**Scripting languages** (JavaScript, Python, PHP, Perl) are typically interpreted, glue components together and need no explicit compile step; **compiled languages** (C, C++) produce native executables — faster, but rebuild per platform. The line blurs: Python compiles to bytecode; Java is compiled then JIT-ed.

**Open source** (Linux, Python, MySQL — source viewable/modifiable, e.g. GPL/MIT licenses) vs **proprietary** (Windows, Oracle DB — closed source, licensed per use). An **API** is a published contract for calling software; a **library** is reusable code *you* call (printf); a **framework** is a skeleton that calls *your* code (inversion of control — Django, Spring).

**Structured programming** uses sequence/selection/iteration with no goto; **modular programming** splits a system into independent modules. **Top-down** starts from the big picture and refines (stepwise refinement); **bottom-up** builds and composes small pieces first. **Cohesion** = how strongly one module's parts belong together; **coupling** = interdependence between modules. Design goal: **high cohesion, low coupling** — a change inside one well-designed module should not ripple into others.

> **Remember:** Library: you call it. Framework: it calls you. Cohesion within a module (want high), coupling between modules (want low).

## 7. SDLC, Testing & Debugging

**SDLC phases:** requirement analysis → design → implementation (coding) → testing → deployment → maintenance. **Waterfall:** strictly sequential, each phase finishes before the next — simple but rigid (a late requirements change is expensive). **Agile:** short iterative sprints with continuous feedback and changing requirements (Scrum, XP). Others: spiral (risk-driven), prototype, V-model (testing mirrors each stage).

**Testing levels:** **unit** (single function/module, by developers) → **integration** (interfaces between modules) → **system** (whole system vs requirements) → **acceptance** (user sign-off; alpha at developer site, beta at user sites). Example ladder for a banking app: test `computeInterest()` alone (unit) → test it feeding the ledger module (integration) → test the whole app against the spec (system) → bank staff trial it (acceptance).

| Pair | Distinction |
|---|---|
| Black-box vs white-box | Test against spec without seeing code vs test internal logic/paths with code visible |
| Verification vs validation | "Are we building the product right?" (reviews, static) vs "Are we building the right product?" (execution, user needs) |
| Testing vs debugging | Testing *finds* failures; debugging *locates and fixes* the cause |

**Documentation** (internal: comments/design docs; external: user manuals) keeps software maintainable. A **test case** = inputs + expected output (e.g. input 40 → expected "Pass" for the marks example); a **stub/driver** simulates missing modules during integration testing — a *driver* calls the module under test (simulates the caller above), a *stub* is called by it (simulates the callee below).

> **Trap:** Verification = process/static check; validation = product/dynamic check. Debugging follows testing — it is not a testing level.

## Shortcut Tricks & Exam Hacks

1. **Generation ladder:** machine (1) → assembly (2) → C/Java (3) → SQL (4) → Prolog (5). Low-level = first two only.
2. **Compiler whole-program, interpreter line-by-line, assembler mnemonics; linker joins, loader loads.**
3. **Compilers catch syntax only** — logical errors wait for run time.
4. **C lineage BCPL → B → C; standards C89/90, C99, C11, C17, C23 — no C07.**
5. **OOP map:** reuse → inheritance; hiding data → encapsulation; hiding complexity → abstraction; many forms → polymorphism.
6. **Overloading = compile-time; overriding = run-time.**
7. **Flowchart:** diamond decision, parallelogram I/O, rectangle process, oval terminal.
8. **O = upper, Ω = lower, Θ = tight;** 1 < log n < n < n log n < n² < 2ⁿ < n!.
9. **Loop math:** nested multiply, sequential add, halving = log n.
10. **High cohesion, low coupling; library you call, framework calls you.**
11. **Verification = building it right (static); validation = building the right thing (dynamic).**

## FAQ — PYQ Patterns

### Q: C grew out of which two earlier languages?
**BCPL and B** — Ken Thompson's B came from BCPL; Dennis Ritchie built C from B at Bell Labs. JMI 2023 Q54.

### Q: Which of ASP, JavaScript, SQL is a fifth-generation language?
**None of these.** 5GLs are constraint/logic languages like Prolog; ASP and JavaScript are scripting languages and SQL is 4GL. JMI 2023 Q66.

### Q: Which is not a valid C standard version?
**C07 (2007)** — the published standards are C89/C90, C99, C11 (and later C17/C23). JMI 2023 Q79.

### Q: Which errors can a compiler check?
**Syntax errors** only. Logical errors produce wrong output at run time; the compiler cannot see intent. JMI 2024 Q74.

### Q: Which OOP feature indicates code reusability?
**Inheritance** — a child class reuses the parent's code. Abstraction hides complexity, encapsulation hides data, polymorphism gives many forms. JMI 2024 Q75.

### Q: Which language is low-level, and what is true of machine language?
**Assembly** is low-level (Python/C++/Java are high-level) — JMI 2025 Q79. Machine language is **machine-dependent**: it is the processor's own binary instruction set, with no English keywords and no compiler needed — JMI 2025 Q89.

### Q: What is the primary difference between a compiler and an interpreter?
**A compiler translates the entire program at once; an interpreter translates one line at a time** (and stops at the first error). Compiled execution is faster; interpretation eases debugging. JMI 2025 Q93.

## Quick Revision Sheet

- 1GL machine (machine-dependent), 2GL assembly (low-level), 3GL C/Java/Python, 4GL SQL, 5GL Prolog.
- C from BCPL + B (Ritchie, 1972); standards C89/90, C99, C11, C17, C23.
- Compiler: whole program, catches syntax; interpreter: line-by-line; assembler: ASM → machine; linker joins objects; loader loads into memory.
- Errors: syntax (compile), runtime (crash), logical (wrong output).
- Algorithm properties: input, output, definiteness, finiteness, effectiveness.
- Flowchart: oval terminal, parallelogram I/O, rectangle process, diamond decision, arrows flow.
- O upper / Ω lower / Θ tight; O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).
- Nested loops multiply, sequential add, halving = log; binary search on 1024 ≈ 11 comparisons.
- OOP: encapsulation (hide data), abstraction (hide complexity), inheritance (reuse), polymorphism (many forms).
- Inheritance types: single, multilevel, hierarchical, multiple (C++ yes, Java interfaces), hybrid.
- Overloading compile-time, overriding run-time; constructor initializes, destructor cleans; message passing = method calls.
- Procedural = functions; OOP = objects; functional = pure functions; scripting interpreted glue; open source vs proprietary.
- API contract, library you call, framework calls you; structured = no goto; modular = independent modules.
- Top-down refine, bottom-up compose; high cohesion, low coupling.
- SDLC: requirements → design → code → test → deploy → maintain; waterfall sequential, agile iterative.
- Unit → integration → system → acceptance; black-box spec vs white-box code; verification static vs validation dynamic; debugging fixes what testing finds.