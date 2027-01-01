Input/output devices are foundational computer-awareness material for all three exams — JMI's 40-question fundamentals and NIMCET's 20-question section both draw on them — though the digest records only 1 direct PYQ (NIMCET 2025 Q93). That PYQ is a reasoning question about I/O techniques, so this note covers the device catalog efficiently and goes deep on programmed vs interrupt-driven vs DMA I/O, where the mark lives.

## 1. Input, Output — or Both?

**Input devices** send data to the CPU; **output devices** present results; a few do both. Every device attaches through a **device controller** — a hardware circuit with data, status and control registers — which the CPU (or a DMA controller) reads and writes over the system bus. The OS talks to that controller through a **device driver**.

| Input only | Output only | Both (I/O) |
|---|---|---|
| Keyboard, mouse, scanner | Monitor, printer, speaker | **Touchscreen** (display + touch input) |
| Microphone, joystick, light pen | Plotter, projector | **Modem** (sends + receives) |
| OMR/OCR/MICR readers, webcam | Headphones | Network card, storage drives |

> **Trap:** Touchscreen and modem are the classic "both" answers. A monitor alone is output; add a touch layer and it becomes input + output. Storage drives are "both" because reading = input, writing = output.

## 2. Input Devices

- **Keyboard:** most common text input; QWERTY layout; 12 function keys F1–F12. Each keypress sends a scan code the driver maps to a character.
- **Mouse:** pointing device; optical/laser sensors track movement; sensitivity measured in **DPI** (dots per inch — higher DPI = cursor moves farther per cm of physical motion).
- **Scanner:** digitizes paper; quality measured in dpi. Specialized readers are frequent one-liners:

| Reader | Full form | Reads |
|---|---|---|
| OMR | Optical Mark Recognition | Filled bubbles — exam answer sheets |
| OCR | Optical Character Recognition | Printed/typed text → editable text |
| MICR | Magnetic Ink Character Recognition | Cheque numbers in magnetic ink — banks |
| Barcode/QR | — | 1-D stripes / 2-D matrix codes; QR stores far more, readable at any angle |

Why these three exist: OMR only needs to detect *presence of a mark* (cheap, fast, perfect for MCQ sheets — JMI's own J-CAT is OMR-read); OCR must recognize *shapes of characters* (harder, needs pattern matching); MICR reads *magnetic* ink, which survives stamps and folds that would defeat optical reading — that is exactly why banks chose it for cheques.

- **Microphone:** audio input (sound card samples and digitizes it). **Joystick/gamepad:** gaming, flight/training simulators, robot control. **Light pen:** detects screen position on CRTs by sensing the electron beam refresh. **Digitizer/graphics tablet:** converts pen strokes to coordinates — CAD/design. **Webcam:** video input. **Trackball:** stationary ball, finger-rotated — same function as a mouse.

> **Remember:** OMR = bubbles, OCR = text, MICR = cheques. This trio is the highest-yield device fact in fundamentals sections.

## 3. Monitors & Display Math

| Type | How it works | Traits |
|---|---|---|
| CRT | Electron beam hits phosphor | Bulky, high power, cheap, good contrast |
| LCD | Liquid crystals modulate a backlight (CCFL) | Thin, light, low power |
| LED | LCD panel with LED backlight | Brighter, thinner, most efficient |

An "LED monitor" is still an LCD panel — only the backlight changed. Key terms: **pixel** = smallest addressable dot; **resolution** = pixels across × down (1920 × 1080 = Full HD); **dpi/ppi** = dots/pixels per inch (sharpness); **refresh rate** = redraws per second in Hz (60/120/144); **VRAM** stores the frame buffer.

### Worked example 1 — VRAM for one frame

1920 × 1080 at 24-bit true color: pixels = 2,073,600; bytes = 2,073,600 × 3 = 6,220,800 B ≈ **5.93 MB** (÷ 1024²). Double buffering (one frame displayed while the next is drawn) needs ≈ 12 MB.

### Worked example 2 — smaller panel, shallower color

1024 × 768 at 16-bit color: pixels = 786,432; bytes per pixel = 16/8 = 2 → 1,572,864 B = **1.5 MB** exactly (÷ 1024²). Halving the depth from 32-bit to 16-bit halves VRAM — depth enters the formula linearly, just like width and height.

### Worked example 3 — refresh bandwidth

A 1920 × 1080, 24-bit display refreshed at 60 Hz must push 6,220,800 × 60 ≈ 373 MB/s from the frame buffer to the panel — which is why display interfaces (HDMI, DisplayPort) are rated in Gbps, not Mbps.

> **Trick:** Frame size = width × height × (color depth ÷ 8) bytes. 24-bit color = 3 bytes = 2²⁴ ≈ 16.7 million colors; 8-bit = 256 colors.

## 4. Printers

| Class | Type | Mechanism |
|---|---|---|
| Impact (strikes ribbon) | Dot-matrix | Pins strike ribbon; cheap, noisy, carbon copies |
| Impact | Daisy-wheel | Petal-shaped character wheel; letter quality, slow |
| Impact | Line printer | Prints a whole line per strike; high-volume batch |
| Non-impact | Inkjet | Sprays liquid ink; photos, home use |
| Non-impact | Laser | Toner + laser + heat; fast office printing |
| Non-impact | Thermal | Heat on special paper; receipts, ATMs |

The impact/non-impact split is *physical*: impact printers strike a ribbon against paper, so the force passes through carbon paper — **only impact printers make carbon copies** (courier slips, invoices). Non-impact printers never touch the paper with force, so they are quieter and faster but single-copy.

Speed = **ppm** (pages per minute); dot-matrix speed is often quoted in **cps** (characters per second); quality = **dpi** (dots per inch). **Laser printing steps:** processing → **charging** (drum gets uniform charge) → **exposing** (laser draws the image, discharging those spots) → **developing** (toner sticks to exposed areas) → **transferring** (toner to paper) → **fusing** (heat + pressure bonds toner) → cleaning. The drum is the heart: the laser "writes" an electrostatic image, and charged toner powder is attracted only to the written spots — that is why laser output is sharp and why it uses **toner (powder), not ink**.

```mermaid
flowchart LR
  A[Processing] --> B[Charging]
  B --> C[Exposing]
  C --> D[Developing]
  D --> E[Transferring]
  E --> F[Fusing]
  F --> G[Cleaning]
```

> **Trap:** Only impact printers can make carbon copies (they physically strike). Laser = non-impact, uses **toner** (powder), not ink. Fusing (heat) is why fresh laser pages feel warm.

## 5. Other Output & Storage-as-I/O

**Plotters** draw large vector line-art (blueprints, CAD) with pens — drum (paper rolls) and flatbed (paper fixed, pen moves both axes) types. Unlike printers, plotters draw *continuous lines*, not dot patterns. **Speakers/headphones** output audio; **projectors** output large displays; **3D printers** output physical objects layer by layer.

Secondary storage acts as both input and output:

| Device | Technology | Speed/use case |
|---|---|---|
| HDD | Magnetic spinning platters | ~100–200 MB/s; cheap bulk storage; seek + rotational latency |
| SSD | NAND flash, no moving parts | ~500 MB/s (SATA) to several GB/s (NVMe); fast boot, shock-proof |
| Optical (CD/DVD/Blu-ray) | Laser-read pits | CD 700 MB, DVD 4.7 GB, BD 25 GB; distribution/archival |
| Tape | Magnetic, **sequential access** | Slowest access, cheapest per TB; backups/archives |
| Flash (USB/SD) | NAND flash, portable | Removable transfer |

**HDD access time = seek time + rotational latency + transfer time.** Seek = arm moves to the track; rotational latency = wait for the sector to spin under the head (average = half a revolution: at 7200 rpm, one revolution = 60/7200 s ≈ 8.33 ms → average ≈ **4.17 ms**); transfer = actually reading the bytes. SSDs have *no* seek or rotational delay — that, not raw transfer rate alone, is why they feel dramatically faster.

> **Remember:** Access speed order: registers > cache > RAM > SSD > HDD > optical > tape. Tape = sequential = backup, the standard one-liner: to read record 1000 you must wind past 999 records.

## 6. Ports, Interfaces & Drivers

**Serial** sends bits one after another over few wires (USB, SATA, Ethernet); **parallel** sends many bits at once over many wires (old printer port) — short distances only, because bits on different wires arrive at slightly different times (**skew**) and high-speed parallel cables are bulky and interference-prone. Counter-intuitively, modern *serial* links beat old parallel ones: with one lane there is no skew, so the clock can be pushed far higher.

| Interface | Speed / use |
|---|---|
| USB 1.1 | 12 Mbps |
| USB 2.0 | 480 Mbps |
| USB 3.0 | 5 Gbps |
| USB 3.1 | 10 Gbps |
| HDMI | Digital audio + video to displays |
| VGA | Analog video only (legacy) |
| Ethernet (RJ-45) | Wired LAN, 100 Mbps–10 Gbps |

USB is hot-pluggable and supplies power. A **device driver** is software that lets the OS talk to a specific device; a **device controller** is the hardware circuit managing the device, with **data, status and control registers** the CPU reads and writes. Two ways the CPU reaches those registers: **memory-mapped I/O** (controller registers share the memory address space — ordinary load/store works) and **port-mapped/isolated I/O** (a separate I/O address space with special IN/OUT instructions).

## 7. I/O Techniques: Programmed, Interrupt-Driven, DMA

- **Programmed I/O (polling):** CPU issues the command then **busy-waits**, repeatedly checking the device's status register until ready. Zero interrupt overhead, but the CPU burns cycles waiting.
- **Interrupt-driven I/O:** CPU issues the command and **does other work**; the device raises an **interrupt** when ready; CPU saves context, runs the ISR, resumes. CPU is free during the wait, but each transfer costs interrupt overhead (context save/restore).
- **DMA (Direct Memory Access):** a DMA controller moves whole blocks between device and memory itself; the CPU sets up source, destination and count once, then is interrupted only **once per block**, not per byte — best for bulk transfers (disk, network).

```mermaid
sequenceDiagram
  participant C as CPU
  participant D as Device controller
  C->>D: issue read command
  C->>C: run other work
  D-->>C: interrupt when ready
  C->>D: save context, run ISR, read data
  C->>C: restore context, resume
```

```mermaid
flowchart TD
  A{What does the workload look like?} -->|"CPU has lots of other work"| B["Interrupt-driven I/O: CPU computes while device works"]
  A -->|"Device almost always ready, transfers dominate"| C["Programmed I/O: tight poll loop, no interrupt overhead"]
  A -->|"Bulk block transfer, e.g. disk"| D["DMA: controller moves block, one interrupt at end"]
```

### Worked reasoning — the NIMCET 2025 Q93 pattern

Two workloads: (a) CPU-intensive jobs, (b) I/O-intensive jobs.
- **CPU-intensive:** the CPU has plenty of computation to overlap with device waits, so **interrupt-driven I/O wins** — the CPU computes while devices work instead of polling. Polling would waste exactly the cycles these jobs need.
- **I/O-intensive:** transfers dominate; devices are almost always ready, so polling rarely waits, and programmed I/O's **tight loop avoids per-transfer interrupt overhead** (no context save/restore per unit) — programmed I/O wins under this exam's framing.
- Answer: **Interrupt-driven is better for CPU-intensive jobs (frees the CPU); programmed I/O is better for I/O-intensive jobs (tighter control)** — NIMCET 2025 Q93.

### Worked numeric — why DMA exists

A disk transfers a 4 KB block at 4 MB/s. Interrupt-driven with one interrupt per byte costs 4096 interrupts; if each ISR costs ~1 μs of CPU time, that is ≈ 4 ms of CPU overhead per block. With DMA the controller streams all 4096 bytes itself and raises **one** completion interrupt — overhead drops by a factor of ~4096. Scale that to gigabytes and the CPU would do nothing but service interrupts without DMA.

Speed units: **bps/KBps/MBps** for transfer, **ppm** printers, **cps** dot-matrix, **dpi** scanners/printers, **Hz** refresh. Transfer-time formula: time = data size ÷ rate — keep units consistent (bits vs bytes: 1 byte = 8 bits; a 10 MB file over a 10 Mbps link takes 80 Mbit ÷ 10 Mbps = 8 s, not 1 s).

> **Trick:** Overlap potential decides it — lots of CPU work to hide device latency → interrupts; near-constant I/O with always-ready devices → polling's tight loop beats interrupt overhead. DMA when the question says "block transfer without CPU".

## Shortcut Tricks & Exam Hacks

1. **Both I/O:** touchscreen, modem, NIC, storage. Everything else sorts cleanly input or output.
2. **Reader trio:** OMR bubbles, OCR text, MICR bank cheques.
3. **Impact = strikes = carbon copies** (dot-matrix, daisy-wheel, line); inkjet/laser/thermal are non-impact.
4. **Laser steps:** charge → expose → develop → transfer → fuse (then clean).
5. **Frame bytes = W × H × depth/8**; 24-bit = 3 bytes/pixel; double buffering ×2.
6. **USB ladder:** 12 Mbps → 480 Mbps → 5 Gbps → 10 Gbps (1.1/2.0/3.0/3.1).
7. **Tape = sequential = backup; SSD = flash = no moving parts.** HDD latency = seek + half-revolution + transfer.
8. **I/O technique:** CPU busy elsewhere → interrupts; constant ready I/O → polling; block transfer → DMA (one interrupt per block).
9. **Units:** printers ppm (dot-matrix cps), scanners dpi, refresh Hz, links bps; MB over Mbps needs ×8.
10. **Driver = software, controller = hardware** with data/status/control registers; memory-mapped I/O shares the memory address space.

## FAQ — PYQ Patterns

### Q: Which is better for CPU-intensive vs I/O-intensive workloads: interrupt-driven or programmed I/O?
**Interrupt-driven I/O for CPU-intensive jobs** — the CPU computes while devices work instead of busy-waiting. **Programmed I/O for I/O-intensive jobs** — devices are almost always ready, so the tight polling loop avoids per-transfer interrupt overhead. NIMCET 2025 Q93.

### Q: Is a touchscreen an input or output device?
**Both** — it displays output and accepts touch input. Same for modems (transmit + receive), network cards and storage drives.

### Q: Which reader is used for exam answer sheets, and which for bank cheques?
**OMR** reads marked bubbles; **MICR** reads magnetic-ink cheque characters; OCR converts printed text to editable text. Classic fundamentals one-liner trio.

### Q: How much memory does one 1920 × 1080 frame at 24-bit color need?
1920 × 1080 × 3 = 6,220,800 B ≈ **5.93 MB**. Formula: width × height × (depth ÷ 8). Double buffering doubles it; 1024 × 768 at 16-bit = 1.5 MB.

### Q: Which I/O method transfers a whole disk block with just one CPU interruption?
**DMA** — the controller moves the block directly to memory, interrupting only on completion; interrupt-driven interrupts per transfer unit, programmed polls without interrupts.

### Q: Which printers can print carbon copies, and what does a laser printer use?
Only **impact** printers (dot-matrix, daisy-wheel, line) — they physically strike the ribbon. Laser printers are non-impact and use **toner** powder, fused by heat; steps: charge, expose, develop, transfer, fuse, clean.

## Quick Revision Sheet

- Input: keyboard, mouse, scanner, mic, joystick, light pen, digitizer; output: monitor, printer, plotter, speaker, projector; both: touchscreen, modem, storage.
- OMR = marks, OCR = text, MICR = cheques; QR is 2-D, stores more than barcodes.
- CRT beam/phosphor; LCD crystals + backlight; LED = LCD with LED backlight; resolution W × H, refresh Hz, dpi sharpness.
- Frame bytes = W × H × depth/8; 24-bit = 3 B/pixel ≈ 16.7 M colors; 1080p frame ≈ 5.93 MB.
- Impact printers (dot-matrix, daisy-wheel, line) strike → carbon copies; inkjet/laser/thermal non-impact; ppm speed, dpi quality.
- Laser: processing, charging, exposing, developing, transferring, fusing, cleaning; toner not ink.
- Speed: SSD > HDD > optical > tape; tape sequential for backups; CD 700 MB, DVD 4.7 GB, BD 25 GB.
- HDD access = seek + rotational latency (avg half revolution) + transfer; SSD has neither delay.
- Serial (USB/SATA/Ethernet) vs parallel (old printer port, skew); USB 1.1/2.0/3.0/3.1 = 12 Mbps/480 Mbps/5 Gbps/10 Gbps; HDMI digital AV, VGA analog.
- Driver = software bridge OS↔device; controller = hardware with data/status/control registers; memory-mapped vs port-mapped I/O.
- Programmed I/O = busy-wait polling; interrupt-driven = CPU free, ISR on ready; DMA = block transfer, one interrupt per block.
- NIMCET pattern: interrupts win CPU-intensive; polling wins I/O-intensive (no interrupt overhead).