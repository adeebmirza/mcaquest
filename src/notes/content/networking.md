Computer networks connect devices to share data and resources, and this topic is now core for every MCA entrance: JMI has asked 10 PYQs (2022–2025), the CUET PG 2026 syllabus explicitly lists Computer Networks (OSI/TCP-IP, LAN, routing, IPv4, DNS, firewalls, cryptography), and NIMCET's Internet & Email section builds on these basics. JMI questions so far are mostly full forms and one-line concepts, but CUET's expansion means layer models and subnetting math must also be exam-ready. This note covers the full stack with worked math for every exam formula.

## 1. Network Types: PAN, LAN, MAN, WAN

A **computer network** is a set of **nodes** (computers, printers, phones) connected by **links** (cables, radio) to exchange data, classified by geographical span:

| Type | Full form | Span | Example |
|---|---|---|---|
| PAN | Personal Area Network | ~10 m | Bluetooth, USB |
| LAN | Local Area Network | Building/campus | Office Ethernet, lab Wi-Fi |
| MAN | Metropolitan Area Network | One city | Cable TV network |
| WAN | Wide Area Network | Country/world | The Internet |

LANs are privately owned, fast and low-error. WANs lease telecom links and use **routers** to interconnect separate networks. The **Internet** is the largest WAN — a network of networks running TCP/IP. Logically, networks are **client–server** (dedicated servers — Web, email) or **peer-to-peer** (every node is both client and server — BitTorrent).

> **Remember:** Size order PAN < LAN < MAN < WAN. The wireless technology built into gadgets for short-distance data exchange is **Bluetooth**, not Wi-Fi (JMI 2024 Q55). Wi-Fi is LAN-range.

## 2. Topologies: Cable Count & Failure Behavior

**Topology** is the arrangement of nodes and links — physical (how cables run) or logical (how data flows).

| Topology | Layout | Cables (n nodes) | Failure behavior |
|---|---|---|---|
| Bus | One shared backbone | 1 backbone + drops | Backbone break → all down |
| Star | Central hub/switch | n | Hub fails → all down; one cable fails → one node |
| Ring | Closed loop | n | One break can stop the ring |
| Mesh | Everyone to everyone | n(n−1)/2 | Many alternate paths, fault-tolerant |
| Tree | Hierarchical stars | Varies | Root failure splits network |

A **bus** allows one transmitter at a time; terminators absorb signals at the ends. A **ring** passes data node-to-node (token ring grants transmit rights via a token). A **star** is today's default LAN — cheap wiring, but the hub is a single point of failure.

### Worked example — full mesh

n = 6 devices: links = 6 × 5 ÷ 2 = **15 cables**; each device needs n − 1 = **5 ports**. For n = 10: **45 links**, 9 ports each. Why divide by 2? Each link joins two devices, so counting n(n−1) counts every link twice. Quadratic growth is why full mesh is reserved for small critical backbones where surviving link failures matters most.

> **Trap:** Star = n cables but single point of failure at the hub; mesh = n(n−1)/2 cables but survives link failures. Exams swap these properties between options.

## 3. Transmission Media & Signals

Media are **guided** (wired — signal confined to the cable) or **unguided** (wireless — signal radiates through air).

| Medium | Type | Key facts |
|---|---|---|
| Twisted pair | Guided | UTP = **Unshielded Twisted Pair** (JMI 2024 Q52); STP adds shielding; RJ-45; cheapest LAN cable |
| Coaxial | Guided | Core + shield; cable TV, old Ethernet; BNC connector |
| Optical fiber | Guided | Light via total internal reflection; highest bandwidth, EMI-immune, hard to tap |
| Radio | Unguided | Omnidirectional; Wi-Fi, Bluetooth |
| Microwave | Unguided | Line-of-sight; satellite and tower links |
| Infrared | Unguided | Very short range, cannot pass walls; TV remotes |

Twisting the pair cancels electromagnetic interference (EMI). Fiber carries light, not electricity: highest bandwidth, EMI-immune, hard to tap.

**Direction of transmission:** **simplex** = one direction only (TV broadcast); **half-duplex** = both directions but one at a time (walkie-talkie); **full-duplex** = both simultaneously (telephone).

**Pulse Code Modulation (PCM)** converts an analog signal into a digital bit stream (JMI 2024 Q50) in three steps: **sample → quantize → encode**. Sampling measures at fixed intervals; quantizing rounds to fixed levels; encoding writes each level in binary. **Nyquist:** sampling rate ≥ 2 × highest frequency. Telephony samples voice (≤ 4 kHz) at 8000 samples/s × 8 bits = **64 kbps** — the standard digital voice channel.

> **Trap:** Analog → digital bit stream = PCM, not a modem. A **modem** (MOdulator–DEModulator) puts digital data onto analog carriers and back.

## 4. The OSI 7-Layer Model

The **OSI (Open Systems Interconnection)** reference model splits networking into 7 independent layers, each solving one piece of the problem. Bottom to top: **P**hysical, **D**ata **L**ink, **N**etwork, **T**ransport, **S**ession, **P**resentation, **A**pplication ("Please Do Not Throw Sausage Pizza Away").

| # | Layer | Functions | PDU | Devices/protocols |
|---|---|---|---|---|
| 7 | Application | Network services to users | Data | HTTP, FTP, SMTP, DNS |
| 6 | Presentation | Translation, encryption, compression | Data | TLS, JPEG |
| 5 | Session | Session setup, sync, dialog control | Data | RPC |
| 4 | Transport | End-to-end delivery, reliability, ports | Segment/Datagram | TCP, UDP; gateway (L4+) |
| 3 | Network | IP addressing, routing | Packet | Router, IP, ICMP |
| 2 | Data Link | Framing, MAC addressing, error detection | Frame | Switch, bridge |
| 1 | Physical | Bit transmission, cables, signaling | Bit | Hub, repeater |

```mermaid
flowchart TD
  L7["7 Application: HTTP, FTP, SMTP, DNS"] -->|Data| L6["6 Presentation: encrypt, compress"]
  L6 -->|Data| L5["5 Session: dialog and sync"]
  L5 -->|Data| L4["4 Transport: TCP, UDP, ports"]
  L4 -->|Segment| L3["3 Network: IP addressing, routing"]
  L3 -->|Packet| L2["2 Data Link: MAC, framing"]
  L2 -->|Frame| L1["1 Physical: bits on the wire"]
```

**Why layers?** On the sender, each layer adds its own header (**encapsulation**): data → segment (ports) → packet (IP addresses) → frame (MAC) → bits. The receiver strips headers in reverse (**decapsulation**). Each layer talks logically to its peer on the other machine.

Device mapping is a favorite MCQ: **hub/repeater → L1** (bits), **bridge/switch → L2** (MAC), **router → L3** (IP), **gateway → L4+** (translates whole protocol stacks).

> **Trick:** A hub repeats to all ports (one collision domain); a switch forwards to one port per frame (per-port collision domains); a router separates broadcast domains.

## 5. TCP/IP Model, TCP vs UDP, 3-Way Handshake

The practical **TCP/IP model has 4 layers** — it merges OSI's top three into Application and bottom two into Network Access:

| TCP/IP layer | OSI layers | Protocols |
|---|---|---|
| Application | 5 + 6 + 7 | HTTP, FTP, SMTP, DNS, DHCP |
| Transport | 4 | TCP, UDP |
| Internet | 3 | IP, ICMP, ARP |
| Network Access | 1 + 2 | Ethernet, Wi-Fi |

```mermaid
flowchart LR
  subgraph osi ["OSI model"]
    A7[Application]
    A6[Presentation]
    A5[Session]
    A4[Transport]
    A3[Network]
    A2[Data Link]
    A1[Physical]
  end
  subgraph tcp ["TCP/IP model"]
    T4[Application]
    T3[Transport]
    T2[Internet]
    T1[Network Access]
  end
  A7 --> T4
  A6 --> T4
  A5 --> T4
  A4 --> T3
  A3 --> T2
  A2 --> T1
  A1 --> T1
```

| Feature | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented | Connectionless |
| Reliability | ACKs, retransmission, ordered | Best-effort, unordered |
| Overhead | 20-byte header, slower | 8-byte header, faster |
| Uses | Web, email, file transfer | DNS, VoIP, streaming |

**TCP 3-way handshake:** client and server first agree on starting sequence numbers to detect loss and reorder segments. Client sends **SYN** → server replies **SYN-ACK** → client sends **ACK**; then data flows.

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Server
  C->>S: SYN (seq = x)
  S-->>C: SYN-ACK (seq = y, ack = x+1)
  C->>S: ACK (ack = y+1)
  Note over C,S: Connection established, data flows
```

Closing uses FIN/ACK from each side. TCP adds flow control and congestion control; UDP skips both.

> **Remember:** TCP = reliable, ordered, connection-oriented; UDP = fast, connectionless. Real-time voice/video prefers UDP — a late retransmitted packet is useless for live audio.

## 6. Switching: Circuit vs Packet

| Feature | Circuit | Packet |
|---|---|---|
| Path | Dedicated, reserved for whole call | Each packet routed independently |
| Bandwidth | Fixed, wasted in silence | Shared on demand |
| Phases | Setup → transfer → teardown | No setup (datagram) |
| Example | Old telephone network (PSTN) | The Internet |

The **Internet works on packet switching** (JMI 2024 Q76): data is split into packets carrying source/destination addresses, possibly taking different routes, reassembled at the destination. Flavors: **datagram** (connectionless — IP) and **virtual circuit** (logical path set up first, ordered — ATM/MPLS). Packet switching suits bursty data — idle users consume nothing; circuit switching guarantees constant delay, which is why telephony used it.

**Store-and-forward:** a switch receives the whole packet before forwarding, so an L-bit packet across k links of rate R takes k × L/R. A 10,000-bit packet over two 1 Mbps links = **20 ms**.

> **Trap:** "Both circuit and packet" is a tempting distractor — the Internet is purely packet-switched.

## 7. IP Addressing: Classes, Private Ranges, IPv6

**IPv4 = 32 bits**, four dotted octets, 2³² ≈ 4.3 billion addresses. **MAC = 48 bits** (6 bytes), burned into the NIC for local (Layer 2) delivery. **IPv6 = 128 bits**, eight hex groups — the fix for IPv4 exhaustion.

| Class | 1st octet | Default mask | Prefix | Hosts/network |
|---|---|---|---|---|
| A | 1–126 | 255.0.0.0 | /8 | 2²⁴ − 2 = 16,777,214 |
| B | 128–191 | 255.255.0.0 | /16 | 2¹⁶ − 2 = 65,534 |
| C | 192–223 | 255.255.255.0 | /24 | 2⁸ − 2 = 254 |
| D | 224–239 | — | — | Multicast |
| E | 240–255 | — | — | Reserved |

127.x.x.x = **loopback** (127.0.0.1 = this machine), so Class A stops at 126. **Private ranges:** 10.0.0.0/8, 172.16.0.0/12 (172.16–172.31), 192.168.0.0/16 — not routable publicly.

### Worked example — classify addresses

- **172.20.5.9** → first octet 172 → Class B; and 172.16 ≤ 172.20 ≤ 172.31 → **private**.
- **192.169.1.1** → Class C but **public** (private is 192.168, not 192.169 — a classic trap).
- **224.0.0.5** → Class D → multicast, never assigned to a host.
- **127.0.0.1** → loopback; traffic never leaves the machine.

Supporting protocols: **ARP** maps known IP → MAC; **RARP** the reverse. **DHCP** auto-assigns IP/mask/gateway/DNS (ports 67/68) via Discover → Offer → Request → Ack. **NAT** lets many private hosts share one public IP. **DNS** resolves names to IPs. **ICMP** carries error/report messages (ping, traceroute).

> **Trick:** Class boundaries 128, 192, 224, 240. 10.x → private A; 172.20 → private B; 192.168 → private C; ≥ 224 → never a host address.

## 8. Subnetting: /n and Block Size

Prefix **/n** = n network bits; host bits h = 32 − n. **Usable hosts = 2ʰ − 2** — subtract the all-zeros **network address** and all-ones **broadcast address**. Borrowing s host bits creates 2ˢ subnets. **Block size = 256 − mask octet**; subnets start at its multiples.

```mermaid
flowchart TD
  A["Given prefix /n"] --> B["Host bits h = 32 - n"]
  B --> C["Usable hosts per subnet = 2^h - 2"]
  A --> D["Mask: n ones then h zeros"]
  D --> E["Block size = 256 - mask octet"]
  E --> F["Subnets start at multiples of block"]
  F --> G["Broadcast = next subnet minus 1"]
```

### Worked example — 192.168.1.0/26

- h = 32 − 26 = 6 → hosts = 2⁶ − 2 = **62**.
- Mask 255.255.255.192; block = 256 − 192 = **64** → subnets .0, .64, .128, .192 → **4 subnets**.
- Subnet .0: network **.0**, usable hosts **.1–.62**, broadcast **.63**; the next subnet just shifts by 64.

### Worked example — 192.168.10.0/27

h = 5 → **30 hosts**; mask octet 224 → block = 256 − 224 = **32** → 8 subnets (.0, .32, .64, …). The subnet containing 192.168.10.70 is .64 (64 ≤ 70 < 96); its broadcast is .95. A **/28** gives 14 hosts (block 16); a **/30** gives 2 hosts — standard for point-to-point router links.

> **Trap:** 2ʰ counts all addresses; exams want **2ʰ − 2**.

## 9. Routing: Static vs Dynamic, RIP vs OSPF

**Routing** (Layer 3) chooses a packet's path across networks. **Static:** manual entries — simple, no overhead, secure, but doesn't adapt to failures. **Dynamic:** routers exchange updates automatically and reconverge when links change.

| Protocol | Algorithm | Metric | One-liner |
|---|---|---|---|
| RIP | Distance vector | Hops (max 15) | Shares whole table with neighbors every 30 s; slow convergence |
| OSPF | Link state | Cost (bandwidth) | Floods link info; each router runs Dijkstra on the full map |
| BGP | Path vector | Policy | Routes between autonomous systems — the Internet's glue |

Distance vector = Bellman–Ford: routers know only what neighbors say, so bad news spreads slowly (**count-to-infinity**; RIP treats 16 hops as unreachable). Link state = Dijkstra: every router floods link info and all build the same map — faster convergence, more memory. RIP/OSPF are **interior** protocols (inside one organization); BGP is **exterior**.

## 10. Protocols, Ports & Performance Terms

A **port** (16-bit, 0–65535) identifies the application; **socket = IP + port**. Ports 0–1023 are well-known.

| Port | Protocol | Purpose |
|---|---|---|
| 20 / 21 | FTP | File transfer (data/control) |
| 22 | SSH | Secure remote login |
| 23 | Telnet | Unencrypted remote login |
| 25 | SMTP | Sending email |
| 53 | DNS | Name resolution |
| 80 | HTTP | Web |
| 110 | POP3 | Email download |
| 143 | IMAP | Email sync |
| 443 | HTTPS | HTTP over TLS |

Full-form bank: **HTTP = HyperText Transfer Protocol** (JMI 2025 Q6); **URL = Uniform Resource Locator** (JMI 2024 Q56, JMI 2025 Q100); **W3C = World Wide Web Consortium** (JMI 2024 Q46), the web standards body. A **firewall** is a system designed to **prevent unauthorized access** to/from a network (JMI 2024 Q53).

**Performance:** bandwidth = capacity (bps); throughput = actual achieved rate; goodput = useful data rate minus headers/retransmissions; latency = delay. Goodput ≤ throughput ≤ bandwidth always. Goodput, throughput and maximum throughput all describe transfer rate — they associate with **bit rate** (JMI 2022 Q4). Two delay components: **transmission time = frame size ÷ link rate**; **propagation time = distance ÷ signal speed** (~2 × 10⁸ m/s in copper).

**Error & flow control:** error control = detection (parity, checksum, CRC) + retransmission (ARQ); flow control protects a slow receiver from a fast sender. **Stop-and-Wait** efficiency = **1/(1 + 2a)** where a = propagation ÷ transmission time.

### Worked example — stop-and-wait vs sliding window

1000-bit frame on a 1 Mbps link → transmission = 1000/10⁶ = 1 ms; propagation = 5 ms → a = 5 → efficiency 1/(1+10) = 1/11 ≈ **9.09%**. **Sliding window** keeps W frames in flight: efficiency = min(1, W/(1+2a)); W = 11 here gives **100%**.

> **Trick:** Stop-and-wait is a sliding window with W = 1; full link use needs W ≥ 1 + 2a.

## Shortcut Tricks & Exam Hacks

1. **Size order:** PAN < LAN < MAN < WAN; Bluetooth = PAN, Wi-Fi = LAN.
2. **Mesh:** n(n−1)/2 links, n−1 ports; star: n cables, hub = single point of failure.
3. **OSI mnemonic:** Please Do Not Throw Sausage Pizza Away; PDUs bit → frame → packet → segment → data.
4. **Devices:** hub/repeater L1, switch/bridge L2, router L3, gateway L4+.
5. **Classes:** A < 128, B < 192, C < 224, D < 240, E ≥ 240; 127 = loopback.
6. **Hosts = 2^(32−n) − 2**; block size = 256 − mask octet; subnets = 2ˢ for s borrowed bits.
7. **Ports:** SMTP 25 sends, POP3 110 / IMAP 143 receive; HTTP 80 / HTTPS 443; SSH 22 / Telnet 23; FTP 20/21; DNS 53.
8. **Full forms:** UTP, PCM, HTTP, URL, W3C — free JMI marks; read every option, distractors swap one word (Transfer vs Transport, Locator vs Link).
9. **Duplex:** simplex one-way, half-duplex turn-taking, full-duplex simultaneous.
10. **Efficiency:** stop-and-wait 1/(1+2a); window W → min(1, W/(1+2a)); compute a = propagation/transmission first.

## FAQ — PYQ Patterns

### Q: Goodput, throughput and maximum throughput are associated with what?
**Bit rate** — all three measure data transfer rate, not response time or memory. Goodput excludes protocol overhead. JMI 2022 Q4.

### Q: What is UTP, and what converts analog signals to a digital bit stream?
UTP = **Unshielded Twisted Pair** (JMI 2024 Q52). Analog → digital = **Pulse Code Modulation**: sample, quantize, encode (JMI 2024 Q50).

### Q: What is a firewall?
A system designed to **prevent unauthorized access** to or from a network — not a physical boundary, an OS, or browsing software. JMI 2024 Q53.

### Q: Which wireless technology exchanges data over short distances between gadgets?
**Bluetooth** (PAN, ~10 m). Wi-Fi is LAN-range; a modem is for modulation; USB is wired. JMI 2024 Q55.

### Q: What do HTTP, URL and W3C stand for?
HyperText **Transfer** Protocol (JMI 2025 Q6); Uniform Resource **Locator** (JMI 2024 Q56, JMI 2025 Q100); World Wide Web **Consortium** (JMI 2024 Q46).

### Q: Does the Internet use circuit or packet switching?
**Packet switching** — packets are routed independently and reassembled. Circuit switching reserves a dedicated path (old telephony). JMI 2024 Q76.

### Q: How many usable hosts in a /26 subnet?
h = 6 → 2⁶ − 2 = **62**; block size 64 gives 4 subnets of a Class C network. Standard subnetting pattern now in the CUET syllabus.

## Quick Revision Sheet

- PAN/LAN/MAN/WAN by span; Internet = largest WAN, packet-switched; client–server vs peer-to-peer.
- Mesh n(n−1)/2 links; star n links + hub failure risk; bus backbone failure kills all; ring = token passing.
- Guided: UTP/STP, coax, fiber (fastest, EMI-immune); unguided: radio, microwave, infrared.
- Simplex one-way; half-duplex alternate; full-duplex simultaneous. PCM: sample → quantize → encode; Nyquist ≥ 2 × max frequency; voice = 64 kbps.
- OSI PDUs: bits/frames/packets/segments/data; hub L1, switch L2, router L3, gateway L4+; encapsulate down, decapsulate up.
- TCP/IP: Network Access, Internet, Transport, Application; handshake SYN → SYN-ACK → ACK; TCP 20-byte header, UDP 8-byte.
- IPv4 32-bit, IPv6 128-bit, MAC 48-bit; A 1–126, B 128–191, C 192–223, D multicast, E reserved; 127 loopback.
- Private: 10/8, 172.16/12, 192.168/16; ARP IP→MAC, RARP reverse; DHCP auto-IP; NAT shares public IP; ICMP = ping/traceroute.
- Hosts = 2^(32−n) − 2; block = 256 − mask octet; /26 → 62 hosts, /27 → 30, /28 → 14, /30 → 2.
- RIP distance vector (hops ≤ 15, Bellman–Ford); OSPF link state (Dijkstra); BGP exterior; static manual, dynamic auto.
- Ports: FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, IMAP 143, HTTPS 443.
- Transmission time = size/rate; propagation = distance/speed; stop-and-wait 1/(1+2a); window W ≥ 1+2a for full use.