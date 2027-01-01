Differential equations (DEs) are equations that connect a function with its derivatives — they are the language of growth, decay, and motion. For MCA entrances, DEs are a **JMI J-CAT topic** (Class XII NCERT): the digest holds 7 JMI PYQs from 2022–2025, mostly one-step order/degree questions plus a few genuinely clever solves. NIMCET asked one applied DE (NIMCET 2022 Q40), and differential equations are **not listed in the revised NIMCET 2026 units** or in CUET PG SCQP09 — so JMI aspirants should master this note fully, while NIMCET/CUET students can treat it as light background. This note covers every pattern actually asked: order and degree, direct integration, variable separable, homogeneous, linear with integrating factor, substitution tricks, forming DEs from families of curves, and the kinematics application.

## 1. Order and Degree — the Free Marks

A **differential equation** contains an unknown function y(x) and at least one of its derivatives. Two labels classify it instantly:

- **Order** = the order of the **highest derivative** appearing in the equation.
- **Degree** = the **power of that highest-order derivative**, after the equation is made free of radicals and fractions *in the derivatives* (polynomial form in derivatives).

**Example 1 (JMI 2024 Q31):** y″ + 5y′ + 6 = 0. The highest derivative is y″ (second derivative), so the **order is 2**. The constant 6 and the power of y′ are irrelevant.

**Example 2 (JMI 2025 Q44):** d²y/dx² + 3dy/dx = 5. Highest derivative d²y/dx² → **order 2**.

**Example 3 (JMI 2025 Q45):** (d²y/dx²)³ + dy/dx = 0. Highest derivative is d²y/dx² (order 2), and it is raised to the power 3 → **degree 3**.

**Example 4 — degree with a radical:** (1 + (dy/dx)²)^(3/2) = d²y/dx². To define degree, remove the fractional power: square both sides → (1 + (y′)²)³ = (y″)². Now the highest derivative y″ has power 2 → order 2, **degree 2**.

> **Trap:** Degree is the power of the *highest-order* derivative, NOT the largest power anywhere. In (y′)⁵ + y″ = 0 the degree is 1 (y″ has power 1), even though y′ sits at power 5. Also, if y appears inside sin, log, or eʸ, degree is **not defined** — the equation must be polynomial in the derivatives.

> **Remember:** Order and degree (when defined) are always positive integers. JMI has asked pure order/degree three times in two years — these are 10-second marks.

## 2. Forming a DE from a Family of Curves

A family of curves with **n arbitrary constants** satisfies a DE of **order n**. The recipe: differentiate n times, then eliminate the constants between the original equation and the derivatives.

```mermaid
flowchart TD
  A["Family with n constants"] --> B["Differentiate n times"]
  B --> C{"Constants eliminated?"}
  C -->|no| D["Combine equations,<br/>substitute back"]
  D --> C
  C -->|yes| E["DE of order n"]
```

**Example 5 — two constants:** y = A eˣ + B e⁻ˣ. Differentiate: y′ = A eˣ − B e⁻ˣ; again: y″ = A eˣ + B e⁻ˣ = y. So the DE is **y″ − y = 0** (order 2, degree 1 — two constants, two differentiations).

**Example 6 — one constant, circles:** family of circles through the origin with centre on the x-axis: x² + y² + 2gx = 0 (one constant g). Differentiate once: 2x + 2y y′ + 2g = 0 → g = −(x + y y′). Substitute back:

x² + y² − 2x(x + y y′) = 0 → **y² − x² = 2xy·(dy/dx)**.

One constant → first-order DE, exactly as promised.

**Example 7 — straight lines through origin:** y = mx → y′ = m → substitute: **y = x·(dy/dx)**.

> **Trick:** The number of *essential* arbitrary constants = the order of the DE. If a question says "the DE of all circles of fixed radius r", count constants: centre (h, k) gives 2 constants → order 2, even though the equation looks complicated.

## 3. Variable Separable — Split and Integrate

If the equation can be written as **f(y) dy = g(x) dx**, just integrate both sides: ∫f(y)dy = ∫g(x)dx + C. This is the first method to try, always.

**Example 8 (JMI 2025 Q61):** dy/dx = x. Integrate directly: **y = x²/2 + C**. (The options x³/3 + C and eˣ + C are the integrals of x² and eˣ — classic distractors.)

**Example 9 — with initial condition (JMI 2022 Q36):** x(dy/dx) + 1 = 0, y(−1) = 0.

- Separate: dy = −dx/x.
- Integrate: y = −log|x| + C.
- Apply y(−1) = 0: 0 = −log|−1| + C = −0 + C → C = 0.
- Answer: **y = −log|x|**.

Note the modulus: log|x| is defined at x = −1, while log x is not. The initial point x = −1 is precisely why the options carry |x|.

**Example 10 — exponential split:** dy/dx = e^(x+y) = eˣ·eʸ. Separate: e⁻ʸ dy = eˣ dx → −e⁻ʸ = eˣ + C, i.e. **eˣ + e⁻ʸ = C′**. Any equation of the form dy/dx = f(ax + by + c) or a product g(x)h(y) is separable after a small rearrangement.

> **Trap:** Never forget the constant C in a general solution, and never forget to *use* the initial condition when one is given — JMI's options differ only by C (log|x| vs −log|x| vs log|2x|). One substitution decides it.

## 4. Homogeneous Equations — the y = vx Substitution

A first-order DE dy/dx = F(x, y) is **homogeneous** if F can be written purely as a function of y/x (every term of numerator and denominator has the same total degree). Substituting **y = vx**, so dy/dx = v + x·dv/dx, always turns it into a separable equation in v and x.

**Example 11:** dy/dx = (x + y)/x = 1 + y/x.

- Put y = vx: v + x dv/dx = 1 + v → x dv/dx = 1.
- Separate: dv = dx/x → v = log|x| + C.
- Back-substitute v = y/x: **y = x log|x| + Cx**.

**Example 12:** (x² + y²)dx = 2xy dy → dy/dx = (x² + y²)/(2xy). With y = vx: v + x dv/dx = (1 + v²)/(2v) → x dv/dx = (1 + v² − 2v²)/(2v) = (1 − v²)/(2v). Separate: 2v dv/(1 − v²) = dx/x → −log|1 − v²| = log|x| + C → x(1 − v²) = C′ → **x² − y² = C′x**.

> **Trick:** Test homogeneity by replacing x → tx, y → ty: if F(tx, ty) = F(x, y), it is homogeneous. If the equation has constants that break this (like +1), it is not homogeneous — try linear or a substitution instead.

## 5. Linear Equations — the Integrating Factor Machine

The **linear first-order** form is dy/dx + P(x)·y = Q(x), where P and Q depend only on x. The solution is fully mechanical:

1. Compute the **integrating factor IF = e^(∫P dx)** (no constant needed in this integral).
2. Multiply through: the left side collapses to d(y·IF)/dx.
3. Integrate: **y·IF = ∫Q·IF dx + C**.

```mermaid
flowchart TD
  A["Write dy/dx + Py = Q"] --> B["IF = e^(integral of P dx)"]
  B --> C["Left side becomes d(y times IF)/dx"]
  C --> D["Integrate Q times IF"]
  D --> E["y = (integral + C) / IF"]
```

**Example 13:** dy/dx + y/x = x² (x > 0). P = 1/x → ∫P dx = log x → IF = e^(log x) = x. Then d(xy)/dx = x³ → xy = x⁴/4 + C → **y = x³/4 + C/x**.

**Example 14 — linear in x, not y (JMI 2023 Q32):** (tan⁻¹y − x)dy = (1 + y²)dx.

Here y is the natural independent variable. Rewrite:

dx/dy + x/(1 + y²) = tan⁻¹y/(1 + y²).

This is linear in x with P(y) = 1/(1 + y²), so IF = e^(∫dy/(1+y²)) = **e^(tan⁻¹y)**. Writing t = tan⁻¹y (so dt = dy/(1+y²)):

x·eᵗ = ∫t eᵗ dt = (t − 1)eᵗ + C  (by parts).

Divide by eᵗ: **x = (tan⁻¹y − 1) + C e^(−tan⁻¹y)** — option B. The mirror form dx/dy + P(y)x = Q(y) works identically with IF = e^(∫P dy).

> **Trap:** JMI's options for Q32 include tan⁻¹x versions — the roles of x and y are swapped. Always check *which variable is being solved for* before matching an option. The sign inside (t − 1) vs (t + 1) is the second trap: ∫t eᵗ dt = (t − 1)eᵗ, minus one.

> **Remember:** IF for P = 1/x is x; for P = tan x it is sec x; for P = cot x it is sin x; for P = 1/(1+y²) it is e^(tan⁻¹y). Recognizing the IF from the options is often faster than solving.

### Which method? The recognition tree

```mermaid
flowchart TD
  A["First-order DE"] --> B{"Can split f(y)dy = g(x)dx?"}
  B -->|yes| C["Separable: integrate both sides"]
  B -->|no| D{"dy/dx + P(x)y = Q(x)?"}
  D -->|yes| E["Linear: IF = e^(integral P dx)"]
  D -->|no| F{"F(tx, ty) = F(x, y)?"}
  F -->|yes| G["Homogeneous: put y = vx"]
  F -->|no| H["Try linear in x,<br/>or a substitution"]
```

## 6. Smart Substitutions and Option-Checking

Some JMI equations become linear only after a substitution — or can be cracked by verifying the options directly, which is legitimate and fast in an MCQ.

**Example 15 (JMI 2023 Q31):** dx/dy = (x log x + eʸ)/(1 + log x), with y(1) = 0.

**Method A — substitution.** Notice d(x log x)/dx = 1 + log x. Put **u = x log x**. Then du/dy = (1 + log x)·dx/dy = x log x + eʸ = u + eʸ. This is linear: du/dy − u = eʸ, IF = e⁻ʸ. So d(u e⁻ʸ)/dy = 1 → u e⁻ʸ = y + C → u = (y + C)eʸ. Initial condition: at y = 0, x = 1 → u = 1·log 1 = 0 → C = 0. Hence x log x = y eʸ, i.e. log(xˣ) = y eʸ, giving **xˣ = e^(y eʸ)**.

**Method B — option check.** Take the option xˣ = e^(y eʸ): it means x log x = y eʸ. Differentiate w.r.t. y: (1 + log x)dx/dy = eʸ(1 + y) = eʸ + y eʸ = eʸ + x log x — exactly the given DE. And x = 1 at y = 0 holds. Two checks, one answer, under a minute.

> **Trick:** When options are explicit solutions, differentiate the option instead of solving the DE. Checking the initial condition first usually eliminates half the options instantly.

## 7. Application: Motion with Acceleration as a Function of x

When acceleration is given as a function of position (not time), use the chain-rule form **a = v·dv/dx**. This converts Newton's law into a separable DE in v and x.

**Example 16 (NIMCET 2022 Q40):** A particle starts at rest at the origin and moves along the x-axis with acceleration x − x². Where does it next come to rest?

- Write v dv/dx = x − x². Separate: v dv = (x − x²)dx.
- Integrate: v²/2 = x²/2 − x³/3 + C. At x = 0, v = 0 → C = 0.
- So v² = x² − (2/3)x³ = x²(1 − 2x/3).
- The particle is at rest when v = 0: x = 0 (start) or 1 − 2x/3 = 0 → **x = 3/2**.

> **Remember:** Three faces of acceleration: a = dv/dt (function of t), a = v dv/dx (function of x), a = d²x/dt². Choosing the right face turns a hard problem into one integration. This is the only DE pattern NIMCET has ever asked — and it is really a separable-DE question in physics clothing.

## Shortcut Tricks & Exam Hacks

1. **Order = highest derivative; degree = its power after clearing radicals.** Answer in 5 seconds; JMI repeats this every year (2024 Q31, 2025 Q44, Q45).
2. **n arbitrary constants → order n.** Forming-DE questions reduce to counting constants.
3. **Try separable first.** Most JMI solves (2022 Q36, 2025 Q61) are one separation + one integration.
4. **IF recognition table:** P = 1/x → IF = x; P = −1/x → IF = 1/x; P = 1/(1+y²) → IF = e^(tan⁻¹y); P = tan x → sec x. Match options by IF shape.
5. **Linear in x?** If dy/dx is messy but dx/dy is clean, flip the roles (JMI 2023 Q32).
6. **Verify options by differentiation** when solutions are given explicitly; test the initial condition first to eliminate (JMI 2023 Q31).
7. **∫t eᵗ dt = (t − 1)eᵗ** — memorize; it appears inside every e^(tan⁻¹y)-type linear solve.
8. **Acceleration depending on x → v dv/dx**, then separate (NIMCET 2022 Q40).
9. **Initial condition kills C:** plug the point in immediately after integrating; options usually differ only in C or in |x| vs x.
10. **Scope check:** JMI only in current syllabi. Do not spend NIMCET/CUET revision time here beyond the kinematics trick.

## FAQ — PYQ Patterns

### Q: How do I find the order of a DE like y″ + 5y′ + 6 = 0?
Look only at the highest derivative present: y″ → order 2. Powers and constants do not matter. Asked in JMI 2024 Q31 and JMI 2025 Q44.

### Q: How do I find the degree of (d²y/dx²)³ + dy/dx = 0?
Degree is the exponent of the highest-order derivative once the equation is polynomial in derivatives: here (y″)³ → degree 3. JMI 2025 Q45.

### Q: What is the solution of dy/dx = x?
Integrate once: y = x²/2 + C. JMI 2025 Q61 — a pure warm-up question.

### Q: How do I solve x(dy/dx) + 1 = 0 with y(−1) = 0?
Separate: dy = −dx/x → y = −log|x| + C; the condition y(−1) = 0 gives C = 0, so y = −log|x|. The modulus matters because the initial x is negative. JMI 2022 Q36.

### Q: How do I solve (tan⁻¹y − x)dy = (1 + y²)dx?
Treat x as the dependent variable: dx/dy + x/(1+y²) = tan⁻¹y/(1+y²). IF = e^(tan⁻¹y); with t = tan⁻¹y the integral ∫t eᵗ dt = (t−1)eᵗ gives x = (tan⁻¹y − 1) + Ce^(−tan⁻¹y). JMI 2023 Q32.

### Q: How do I handle dx/dy = (x log x + eʸ)/(1 + log x)?
Substitute u = x log x (since du/dx = 1 + log x); the equation becomes linear du/dy − u = eʸ. Solving and using y(1) = 0 gives xˣ = e^(y eʸ). Alternatively differentiate the options. JMI 2023 Q31.

### Q: A particle has acceleration x − x² and starts at rest at the origin — where does it stop again?
Use v dv/dx = x − x², integrate with v(0) = 0: v² = x²(1 − 2x/3). Next rest at x = 3/2. NIMCET 2022 Q40.

### Q: How do I form the DE of a family of curves?
Count essential constants n, differentiate n times, eliminate. y = Aeˣ + Be⁻ˣ → y″ = y; circles x² + y² + 2gx = 0 → y² − x² = 2xy·y′. Standard JMI/NCERT pattern (no verbatim PYQ in the digest, but the order-counting fact underlies the order questions).

### Q: When is y = vx the right substitution?
When dy/dx = F(x,y) with F(tx,ty) = F(x,y) — homogeneous. Then v + x dv/dx = F(1,v) is always separable. NCERT Class XII pattern for JMI; no verbatim homogeneous PYQ appears in the digest yet.

## Quick Revision Sheet

- Order = highest derivative; degree = power of that derivative in polynomial form (undefined if derivatives sit inside sin/log/exp).
- n essential constants ⇔ DE of order n; differentiate n times and eliminate.
- Separable: f(y)dy = g(x)dx → integrate both sides + C.
- Homogeneous: F(tx,ty) = F(x,y); put y = vx, dy/dx = v + x dv/dx → separable.
- Linear: dy/dx + Py = Q → IF = e^(∫P dx); solution y·IF = ∫Q·IF dx + C. Same machinery for dx/dy + P(y)x = Q(y).
- IF shortcuts: 1/x → x; 1/(1+y²) → e^(tan⁻¹y); tan x → sec x; cot x → sin x.
- ∫t eᵗ dt = (t − 1)eᵗ + C.
- u = x log x has du/dx = 1 + log x (JMI 2023 substitution).
- Kinematics: a = dv/dt = v dv/dx; use v dv/dx when a is a function of x.
- Always apply initial conditions to fix C; keep |x| inside logs when x can be negative.
- Scope: JMI J-CAT yes; NIMCET 2026 units and CUET SCQP09 — not listed.