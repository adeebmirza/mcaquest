A flip-flop is a clocked, 1-bit memory element — the atom of all sequential logic, from registers to counters. CUET PG has asked 5 PYQs (2024–2026), all fundamentals: matching JK inputs to next states, recognizing JK-as-T behaviour, flip-flop terminology, and classifying flip-flops as sequential (never combinational). JMI and NIMCET test the same tables inside their digital-logic sections, so the four characteristic tables and four excitation tables below are non-negotiable memorization. This note derives each flip-flop's behaviour from its latch roots, explains the two famous failure modes (SR invalid state, JK race-around), and drills conversions and timing.

## 1. Latches, Flip-Flops and the Clock

- **Latch:** level-sensitive — transparent while the enable level is active; the output follows the inputs during the whole active level.
- **Flip-flop:** edge-triggered — samples inputs only at the rising (positive) or falling (negative) clock edge. A small triangle on the clock input marks edge triggering; a bubble marks the falling edge.
- **Trigger** (CUET 2024 Q75): a pulse that causes a logic device to be activated or change state.
- **Asynchronous** operation: not executed in step with the clock (e.g., direct PRESET/CLEAR inputs act immediately). **Synchronous** operation happens on clock edges. CUET 2024 Q75 matched exactly these two definitions plus "JK = set, reset, toggle and hold" and "D = set and reset".

Why edges exist at all: a transparent latch let feedback circuits re-enter their own inputs while enabled, causing oscillation (Section 3's race-around). Sampling at an *instant* closes the loop for exactly one clean update per clock — the whole reason modern design is edge-triggered.

**Classification facts CUET keeps testing:** combinational circuits have *no memory* and depend only on current inputs; sequential circuits *have memory elements* and depend on current inputs plus stored state. Flip-flops and latches are **sequential**; a multiplexer is **combinational** (CUET 2025 Q68 — statements A and D only; statement B reverses the definitions and statement C calls flip-flops combinational, both false). Assertion "flip-flops are used in counters and registers" is **true**; reason "flip-flops are combinational circuits" is **false** — they are sequential elements that store one bit (CUET 2026 Q69).

> **Trap:** Any option calling a flip-flop/latch "combinational" is automatically wrong, no matter how reasonable the rest of the sentence sounds.

## 2. SR Flip-Flop — Set, Reset, and the Forbidden State

The SR latch is two cross-coupled NOR gates: each gate's output feeds the other's input, creating two stable states (Q=1,Q′=0 and Q=0,Q′=1) that persist after the inputs return to 0. S=1 forces Q=1 (**set**), R=1 forces Q=0 (**reset**), S=R=0 **holds** the stored bit. Clocked SR adds gating so changes happen only at the clock edge.

| S | R | Qₙ₊₁ | Mode |
|---|---|---|---|
| 0 | 0 | Qₙ | Hold |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | ? | **Invalid / forbidden** |

S = R = 1 forces both outputs of the underlying NOR latch to 0, violating Q and Q′ being complements; when the inputs then return to 00 together, the gates race and the final state is unpredictable (it depends on which gate is faster). That's why the input combination is *forbidden*, not merely unused. **Characteristic equation:** Qₙ₊₁ = S + R′Qₙ, with constraint S·R = 0. Read it in English: "set, or else keep the old value unless reset."

## 3. JK Flip-Flop — All Four Modes

JK removes the forbidden state by feeding Q and Q′ back to the input gates: when Q=1 the J input is blocked, when Q=0 the K input is blocked — so the "both active" combination can never force both latch outputs equal. Instead, 11 makes the *opposite* action fire: **toggle**.

| J | K | Qₙ₊₁ | Mode |
|---|---|---|---|
| 0 | 0 | Qₙ | No change |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | Qₙ′ | **Toggle** |

CUET 2025 Q69 matched exactly this: 00 → no change, 01 → reset, 10 → set, 11 → toggle. Because it offers hold, set, reset *and* toggle, JK is the most versatile flip-flop (CUET 2024 Q75). **Characteristic equation:** Qₙ₊₁ = JQₙ′ + K′Qₙ — J can only act when Q=0, K′ lets Q survive when K=0.

```mermaid
stateDiagram-v2
  [*] --> Q0
  Q0 --> Q0: J=0 (hold or reset)
  Q0 --> Q1: J=1 (set or toggle)
  Q1 --> Q0: K=1 (reset or toggle)
  Q1 --> Q1: K=0 (hold or set)
```

The state diagram encodes the excitation insight early: from Q=0 only J matters, from Q=1 only K matters — the other input is a don't-care.

**With J = K = 1 the JK toggles on every clock pulse — exactly a T flip-flop with T = 1** (CUET 2026 Q67). More generally, tying J and K together to a common input T makes a T flip-flop.

### Race-around condition
In a *level-triggered* JK with J = K = 1, the output toggles, feeds back, and toggles again *while the clock is still high* — if the clock pulse width exceeds the propagation delay, the output oscillates and its final value is uncertain. This is the **race-around condition**. Fixes:
- **Edge triggering** (sample only at the instant of the edge) — the modern solution.
- **Master–slave JK:** two latches in series on opposite clock phases; the master samples while the clock is high, the slave updates when it goes low, so feedback never re-enters the master within one pulse.

```mermaid
flowchart TD
  subgraph High ["Clock HIGH phase"]
    M["Master latch: samples J, K"]
    S1["Slave latch: frozen, holds old Q"]
  end
  subgraph Low ["Clock LOW phase"]
    M2["Master: frozen (feedback cannot re-enter)"]
    S2["Slave: copies master to Q"]
  end
  High --> Low
  Low --> H["One clean toggle per full clock cycle"]
```

> **Remember:** Race-around happens only for J = K = 1 (toggle) in level-triggered JK. SR's problem is the *invalid input combination*; JK's problem is *timing*. Different diseases, different cures.

## 4. D and T Flip-Flops

**D (data/delay):** Qₙ₊₁ = D — whatever is on D at the clock edge appears at Q one edge later. Only set (D=1) and reset (D=0) modes, no hold-with-input, no toggle (CUET 2024 Q75 described D as "at least set and reset modes"). Internally D is SR with an inverter: S = D, R = D′ — the inverter guarantees S·R = 0, so the forbidden state is structurally impossible. Used in registers, pipeline stages, synchronizers.

**T (toggle):** T = 0 → hold; T = 1 → complement. **Qₙ₊₁ = T ⊕ Qₙ.** Check: T=0 → 0⊕Q = Q (hold); T=1 → 1⊕Q = Q′ (toggle). Used in counters and frequency dividers — each T stage toggles once per two clock cycles, dividing the clock by 2 (the ripple-counter principle in the Registers & Counters notes).

| Flip-flop | Characteristic equation | Modes | Signature use |
|---|---|---|---|
| SR | Qₙ₊₁ = S + R′Qₙ (S·R = 0) | hold, set, reset, (invalid) | basic latch storage |
| JK | Qₙ₊₁ = JQₙ′ + K′Qₙ | hold, set, reset, toggle | universal flip-flop |
| D | Qₙ₊₁ = D | set, reset | registers, delay |
| T | Qₙ₊₁ = T ⊕ Qₙ | hold, toggle | counters, dividers |

## 5. Characteristic vs Excitation Tables

The **characteristic table** answers "inputs + current state → next state" (the tables above). The **excitation table** answers the reverse, design question: "I need the transition Qₙ → Qₙ₊₁ — what inputs must I apply?" X = don't-care.

| Qₙ → Qₙ₊₁ | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

Derive, don't cram: for 0→1 in SR, S must be 1 and R must be 0 (S=R=1 forbidden); in JK, J=1 suffices and K is X because K only acts when Q=1. For 1→1, SR needs S=X, R=0; JK needs K=0, J=X. Memory aids: **D simply equals the target state; T equals "did it change?"** (T = Qₙ ⊕ Qₙ₊₁); for JK, J matters only when Q = 0 (J must equal the target), K matters only when Q = 1 (K must equal the target's complement).

**Worked example — reading an excitation row:** you need 1→0. SR: S=0, R=1. JK: J=X, K=1. D: D=0. T: T=1. Notice how JK's don't-care gives design freedom — that freedom is what makes conversions into JK cheap (Section 6).

**Characteristic equations, one line each:** SR: Qₙ₊₁ = S + R′Qₙ (SR = 0); JK: Qₙ₊₁ = JQₙ′ + K′Qₙ; D: Qₙ₊₁ = D; T: Qₙ₊₁ = T ⊕ Qₙ.

## 6. Converting One Flip-Flop Type to Another

Recipe: (1) write the target flip-flop's excitation requirements for each transition, (2) express them in terms of the target input and current Q using the *available* flip-flop's excitation table, (3) simplify (K-map if needed). In practice four conversions cover every exam variant:

```mermaid
flowchart LR
  JK["JK flip-flop"] -->|"J = D, K = D′"| D["D flip-flop"]
  JK -->|"J = K = T"| T["T flip-flop"]
  D -->|"D = T ⊕ Q"| T
  SR["SR flip-flop"] -->|"S = JQ′, R = KQ"| JK
  D -->|"D = JQ′ + K′Q"| JK
```

### Worked example 1 — JK to D
Want Qₙ₊₁ = D. From the JK excitation table: for Q = 0 → D, need J = D (K is X); for Q = 1 → D, need K = D′ (J is X). So **J = D, K = D′** — feed D to J and D through an inverter to K. Check: D=1 → J=1,K=0 → set ✓; D=0 → J=0,K=1 → reset ✓. One inverter, no extra gates.

### Worked example 2 — JK to T
Tie the inputs: **J = K = T**. T=0 → 00 hold; T=1 → 11 toggle ✓ (this is CUET 2026 Q67's fact in reverse). Zero gates — just a wire.

### Worked example 3 — D to T
T=1 must flip Q, T=0 must keep it: D = Q′ when T=1, D = Q when T=0 → **D = T ⊕ Q**. One XOR gate fed back from Q. This is the standard T-stage used to build binary counters from D flip-flops.

### Worked example 4 — SR to JK
Need J's set action only when Q=0, K's reset only when Q=1: **S = J·Q′, R = K·Q**. Check Q=0: S=J, R=0 → Qₙ₊₁ = J ✓; Q=1: S=0, R=K → Qₙ₊₁ = K′ ✓. Bonus: S·R = JQ′·KQ = 0 always — the feedback automatically forbids the invalid input. (Similarly SR→D: S = D, R = D′.)

### Worked example 5 — D to JK
D must equal the JK characteristic equation: **D = JQ′ + K′Q**. Two ANDs + one OR (plus the inverter for K). This direction needs the characteristic equation, not the excitation table — D has no don't-cares to exploit.

> **Trick:** Conversions *into* JK or SR need the excitation table (don't-cares give freedom); conversions *into* D or T need only the characteristic equation — D = desired next state, T = Q ⊕ desired next state.

## 7. Timing Basics: Setup, Hold, and Why Edges Win

- **Setup time (t_su):** D/J/K/S/R must be stable *before* the clock edge for at least t_su.
- **Hold time (t_h):** inputs must remain stable *after* the edge for at least t_h.
- **Propagation delay (t_pd):** Q settles to its new value t_pd after the edge.
- Violating setup/hold can drive the flip-flop **metastable** — output hovers between 0 and 1 before randomly settling; the circuit has no defined state until it resolves.

Picture a window around the clock edge: inputs must not change from t_su before to t_h after it. Maximum clock frequency of a single-stage loop ≈ 1/(t_pd + t_su) (plus combinational delay between flip-flops, if any). Edge triggering wins over level triggering because the sampling window is an instant, not a whole pulse — no race-around, and one clean state change per clock.

**Applications (CUET 2026 Q69):** flip-flops are the storage cells of **registers** (n flip-flops store n bits) and **counters** (flip-flops cycling through states) — covered fully in the Registers & Counters notes. That assertion is true precisely *because* flip-flops are sequential: only a state-holding element can count or remember.

## Shortcut Tricks & Exam Hacks

1. **JK column = SR column with 11 fixed:** 00 hold, 01 reset, 10 set, 11 toggle. Learn once, use everywhere.
2. **J = K = 1 → T flip-flop; J = K = T generally.** "JK behaves as T when…" is a guaranteed CUET-style one-liner.
3. **D = next state; T = change indicator (Q ⊕ Qₙ₊₁).** Excitation tables for D and T need zero memorization.
4. **JK excitation mnemonic:** J mirrors the target when Q=0, K mirrors the *complement* of the target when Q=1; the other input is X.
5. **Invalid ≠ race-around:** SR invalid at S=R=1 (input problem); JK race-around at J=K=1 with level clocking (timing problem) — fixed by edge triggering or master–slave.
6. **Any "flip-flops are combinational" statement is false**; MUX/adder/decoder statements saying combinational are true.
7. **Conversion shortcuts:** JK→D: K = D′; D→T: D = T⊕Q; SR→JK: S = JQ′, R = KQ; D→JK: D = JQ′ + K′Q.
8. **Trigger = activating pulse; asynchronous = off-clock.** Terminology matches are free marks.
9. **01 is RESET, not set** — K is the reset input; the most-missed matching row.
10. **Each T stage divides frequency by 2** — the bridge to counter questions.

## FAQ — PYQ Patterns

### Q: Match: asynchronous, trigger, JK flip-flop, D flip-flop.
Asynchronous = operation not in step with the clock; trigger = pulse that activates/changes state; JK = has set, reset, toggle and hold; D = has set and reset (CUET 2024 Q75).

### Q: Which statements about combinational vs sequential circuits are correct?
"Combinational has no memory, sequential has memory" and "a multiplexer is combinational" are true. "Sequential depends only on current inputs" reverses the definitions, and "flip-flops/latches are combinational" is false — they are sequential (CUET 2025 Q68).

### Q: What does each JK input pair do?
00 → no change, 01 → reset (Q=0), 10 → set (Q=1), 11 → toggle (Qₙ′) (CUET 2025 Q69). Note 01 is *reset*, not set — K is the reset input.

### Q: When does a JK flip-flop behave as a T flip-flop?
J = K = 1: it toggles every clock, which is T with T=1 (CUET 2026 Q67). Wiring J = K = T gives a fully general T flip-flop.

### Q: Assertion: flip-flops are used in counters and registers. Reason: flip-flops are combinational circuits storing data temporarily.
Assertion true, reason false — flip-flops do build counters and registers, but they are *sequential* elements, not combinational (CUET 2026 Q69).

### Q: Why is S = R = 1 invalid, and what problem does JK have instead?
S=R=1 drives both NOR-latch outputs equal (Q=Q′=0) and leaves an unpredictable state on release. JK allows 11 (toggle) but a level-triggered JK at J=K=1 can race around while the clock is high; master–slave or edge triggering cures it.

### Q: How do I convert JK to D, or D to T?
JK→D: J = D, K = D′ (one inverter). D→T: D = T ⊕ Q (one XOR). Derive them from the excitation table: force each transition 0→0, 0→1, 1→0, 1→1 to produce the target behaviour.

### Q: What are setup and hold times?
Setup: inputs stable before the clock edge; hold: inputs stable after it. Violations risk metastability. Edge triggering samples at an instant, avoiding the level-clocked race-around entirely.

### Q: What are the characteristic equations of the four flip-flops?
SR: Qₙ₊₁ = S + R′Q (with SR=0); JK: Qₙ₊₁ = JQ′ + K′Q; D: Qₙ₊₁ = D; T: Qₙ₊₁ = T ⊕ Q. Each is just its characteristic table written as algebra.

## Quick Revision Sheet

- Latch = level-sensitive; flip-flop = edge-triggered; trigger = state-changing pulse; asynchronous = not clock-stepped.
- SR: 00 hold, 01 reset, 10 set, 11 invalid. Qₙ₊₁ = S + R′Q (SR=0).
- JK: 00 hold, 01 reset, 10 set, 11 toggle. Qₙ₊₁ = JQ′ + K′Q. Race-around at J=K=1 (level) → master–slave / edge.
- D: Qₙ₊₁ = D (delay). T: Qₙ₊₁ = T ⊕ Q (toggle); T stage divides frequency by 2.
- Excitation: D = target; T = changed?; J = target when Q=0 else X; K = target′ when Q=1 else X.
- Conversions: JK→D (J=D, K=D′); JK→T (J=K=T); D→T (D=T⊕Q); SR→JK (S=JQ′, R=KQ); D→JK (D=JQ′+K′Q).
- Setup before edge, hold after edge; violations → metastability; f_max ≈ 1/(t_pd + t_su).
- Master–slave: master samples on clock HIGH, slave updates on LOW — feedback can't loop within one pulse.
- Flip-flops are sequential, store 1 bit, and build registers and counters.