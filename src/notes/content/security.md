Cyber security & cryptography carries 3 JMI PYQs so far, sits inside NIMCET's 20-question computer section (Internet & Email + online security), and the CUET PG 2026 syllabus now explicitly names firewalls and cryptography. JMI's questions are definitional (Trojan = malware, authentication, antivirus names), but CUET's inclusion means key sizes, symmetric vs asymmetric logic and digital-signature mechanics must also be ready. This note covers the full toolkit — attack taxonomy, firewalls, encryption math with worked examples, signatures, authentication and Indian cyber law.

## 1. The CIA Triad & Malware Taxonomy

Every security control defends one of three goals — the **CIA triad**: **Confidentiality** (only authorized eyes read data → encryption), **Integrity** (data is not altered undetected → hashing, signatures), **Availability** (systems serve legitimate users → DDoS defense, backups). Almost every attack MCQ can be solved by asking which of the three is being broken.

**Malware** = malicious software — the umbrella term over virus, worm, trojan, spyware, ransomware and more.

| Type | Defining behavior |
|---|---|
| Virus | Attaches to a host file/program; needs user action to spread; corrupts/modifies data |
| Worm | Standalone, **self-replicates across networks without a host or user action** |
| Trojan horse | Disguises itself as legitimate software; **does not self-replicate**; opens backdoors |
| Spyware | Silently collects user data (keystrokes, browsing) and reports it |
| Ransomware | Encrypts files / locks the system and demands payment (e.g. WannaCry) |
| Logic bomb | Malicious code triggered by a condition (date, event); often planted by insiders |
| Adware | Forces unwanted ads; rootkit hides deep in the OS to conceal other malware |

```mermaid
flowchart TD
  M[Malware] --> V["Virus: needs host file"]
  M --> W["Worm: standalone, self-replicates"]
  M --> T["Trojan: disguise, no replication"]
  M --> S["Spyware: silently collects data"]
  M --> R["Ransomware: encrypts, extorts"]
  M --> L["Logic bomb: triggers on condition"]
  V --> V1[Boot-sector virus]
  V --> V2[Macro virus in documents]
  V --> V3[File-infecting virus]
```

A **Trojan Horse is malware** (JMI 2024 Q42) — the exam's umbrella-category answer. It is not a virus or worm because it never self-replicates; it tricks you into installing it (a "free" game that opens a backdoor). Virus subtypes: **boot-sector virus** infects the disk's boot record and loads before the OS (hard to remove because it runs first); **macro virus** hides in document macros (Word/Excel) and is platform-independent — it infects documents, not executables; **file-infecting virus** attaches to executables and runs when the program runs.

**Antivirus** software detects/removes malware via signatures (known-malware patterns) and heuristics (suspicious behavior): **McAfee** is an antivirus (JMI 2024 Q48); Dreamweaver is a web editor, Flash a multimedia platform, Oracle a database. Other real antivirus names: Norton, Kaspersky, Quick Heal, Avast, Windows Defender.

> **Trap:** The three-way discriminator — virus **needs a host**, worm **self-replicates standalone**, trojan **disguises but never replicates**. Most malware MCQs reduce to this one line.

## 2. Social & Network Attacks

- **Phishing:** fake emails/sites impersonating trusted entities to steal credentials (bank login clones). **Spear phishing** targets a specific person with personalized bait; **pharming** poisons DNS to redirect even correctly-typed URLs.
- **Spoofing:** faking an identity — IP spoofing (forged source address), email spoofing (forged sender), ARP spoofing (fake MAC-to-IP replies to intercept LAN traffic).
- **Social engineering:** manipulating humans instead of machines — pretexting (invented story), baiting (free USB), tailgating (following through a secure door), quid pro quo. The human is the weakest link; no firewall patches gullibility.
- **Man-in-the-middle (MITM):** attacker secretly relays/alters communication between two parties who believe they talk directly; HTTPS + certificate checks defeat it.
- **DoS / DDoS:** Denial of Service floods a target so legitimate users can't get service; **DDoS** uses many compromised machines (a **botnet**) under one controller. SYN flood (half-open TCP connections exhaust the server), ping flood are classic forms.
- **SQL injection:** malicious SQL entered through input fields to manipulate the database (`' OR '1'='1` makes a WHERE clause always true). Defense: parameterized queries. **XSS (cross-site scripting):** attacker's script injected into a trusted page runs in other users' browsers — it attacks the site's *users*, while SQL injection attacks the site's *data*.
- **Brute force / dictionary attack:** trying all keys/passwords, or a wordlist of likely ones. Defense: long passwords, lockouts, rate limits.

| Attack | CIA goal broken |
|---|---|
| Phishing, MITM, eavesdropping | Confidentiality |
| Tampering, SQL injection, MITM alteration | Integrity |
| DoS/DDoS, ransomware | Availability |

> **Remember:** Phishing steals via deception, DoS destroys availability, MITM breaks confidentiality/integrity in transit. Map attacks to the CIA triad and half the options eliminate themselves.

## 3. Firewalls

A **firewall** is hardware/software that filters traffic between a trusted internal network and untrusted external networks, enforcing an access policy — a system designed to **prevent unauthorized access**.

| Type | Works at | Logic |
|---|---|---|
| Packet filter | L3/L4 | Checks each packet's source/destination IP, port, protocol against rules; **stateless** — no memory of connections |
| Stateful inspection | L3/L4 + state table | Tracks connection state; allows return traffic of established connections only |
| Proxy / application gateway | L7 | Relays requests on behalf of clients; inspects content; hides internal hosts |

```mermaid
flowchart LR
  I[Internet] --> F1[Outer firewall]
  F1 --> D["DMZ: web and mail servers"]
  F1 --> F2[Inner firewall]
  F2 --> N[Trusted internal network]
  D --> F2
```

Rules are checked in order and end with a **default deny** (drop what isn't explicitly allowed) — the safe default, versus default allow which permits everything unlisted. A **DMZ** (demilitarized zone) is a buffer zone hosting public servers (web/mail) between two firewalls: outsiders reach the DMZ but not the internal LAN, and even a compromised web server sits behind the inner firewall. A firewall cannot stop malware already inside or attacks that bypass it (e.g. an infected USB) — it guards one door, not every door.

> **Trap:** Packet filter = per-packet, no memory; stateful = remembers connections; proxy = acts as middleman at application level. "Which firewall keeps a connection table?" → stateful.

## 4. Cryptography: Symmetric vs Asymmetric

**Cryptography** converts **plaintext → ciphertext** (encryption) and back (decryption) using a **key**. Security must rest on the key, not on hiding the algorithm (**Kerckhoffs's principle**) — published, well-analyzed algorithms with secret keys beat secret home-grown ciphers.

| Feature | Symmetric (secret-key) | Asymmetric (public-key) |
|---|---|---|
| Keys | Same key encrypts & decrypts | Public key encrypts, private key decrypts |
| Speed | Fast — bulk data | Slow — ~1000× costlier math |
| Problem | Key distribution over insecure channel | Slower; needs certified public keys |
| Examples | DES, 3DES, AES, RC4, Blowfish | RSA, ECC, Diffie–Hellman (key exchange) |
| Keys for n users | n(n−1)/2 | 2n (one pair each) |

```mermaid
flowchart LR
  subgraph sym ["Symmetric: one shared key"]
    P1[Plaintext] -->|"encrypt with K"| C1[Ciphertext]
    C1 -->|"decrypt with same K"| P2[Plaintext]
  end
  subgraph asym ["Asymmetric: key pair"]
    P3[Plaintext] -->|"encrypt with receiver public key"| C2[Ciphertext]
    C2 -->|"decrypt with receiver private key"| P4[Plaintext]
  end
```

**DES:** 64-bit block, **56-bit effective key** — 2⁵⁶ keys is now breakable by brute force. **3DES** applies DES three times (encrypt–decrypt–encrypt) as a stopgap. **AES:** 128-bit block, keys of **128/192/256 bits** — the current standard, used everywhere from Wi-Fi (WPA2) to disk encryption. **RSA** security rests on the hardness of **factoring large integers** (n = p × q): multiplying primes is easy, un-multiplying a 2048-bit product is infeasible. **Diffie–Hellman** lets two parties derive a shared secret over an open channel without ever sending it.

### Worked example — key counting

10 users want pairwise symmetric encryption: 10 × 9 ÷ 2 = **45 keys**. With public-key crypto: 10 × 2 = **20 keys**. Scale to 100 users: symmetric 100 × 99 ÷ 2 = **4950**, asymmetric **200** — quadratic vs linear. Same n(n−1)/2 growth as mesh cables: one formula, two topics.

### Worked example — toy RSA

Take primes p = 3, q = 11 → n = 33, φ(n) = (3−1)(11−1) = 20. Choose e = 3 (coprime to 20); find d with e·d ≡ 1 (mod 20) → d = 7 (3 × 7 = 21 ≡ 1). Public key (3, 33), private key (7, 33). Encrypt m = 4: c = 4³ mod 33 = 64 mod 33 = **31**. Decrypt: m = 31⁷ mod 33. Compute 31² mod 33 = 961 mod 33 = 4; then 31⁴ = 4² = 16; 31⁷ = 31⁴ × 31² × 31 = 16 × 4 × 31 = 1984 mod 33 = **4**. ✓ Real RSA is the same recipe with 300-digit primes.

**Hybrid encryption (TLS/HTTPS):** use asymmetric crypto once to authenticate the server and exchange a random **session key**, then use fast symmetric crypto (AES) for the actual data. Best of both worlds — asymmetric solves key distribution, symmetric solves speed.

> **Trick:** "Same key both ways, fast, key-distribution problem" → symmetric. "Public/private pair, slow, factoring" → RSA. HTTPS uses **both**: asymmetric handshake, symmetric bulk.

## 5. Hashing, Digital Signatures & Certificates

A **hash function** maps any input to a fixed-length digest: **one-way** (cannot invert), deterministic, **avalanche effect** (one flipped input bit changes ~half the output bits), and ideally **collision-free** (no two inputs share a digest). **MD5** (128-bit) and **SHA-1** (160-bit) are broken by practical collisions; **SHA-256** (SHA-2 family, 256-bit digest) is current. Hashing stores passwords (store the digest, never the password) and checks integrity (compare digests after download) — it is **not encryption**: no key, no decryption, many-to-one.

**Digital signature** = sender hashes the message, then encrypts the hash with the **sender's private key**. Receiver decrypts the signature with the **sender's public key** and compares against a fresh hash of the message. Match ⇒ the message came from the private-key holder and wasn't altered. This gives **authentication + integrity + non-repudiation** (sender cannot deny signing) — but not confidentiality (the message itself may travel in the clear). Signing the *hash*, not the whole message, keeps slow asymmetric math to one small block.

```mermaid
sequenceDiagram
  participant S as Sender
  participant R as Receiver
  Note over S: hash message, encrypt hash with sender private key
  S->>R: message + signature
  Note over R: decrypt signature with sender public key
  Note over R: hash received message, compare digests
  R-->>S: match means authentic and unaltered
```

A **digital certificate** (X.509) binds a public key to an identity, signed by a trusted **CA (Certificate Authority)** — e.g. DigiCert, Let's Encrypt. Browsers trust a chain of CAs; this is how HTTPS proves the server is who it claims and defeats MITM. Without certificates, anyone could publish "bank.com's public key".

> **Trap:** Encrypt with the **receiver's public key** for secrecy; sign with the **sender's private key** for proof of origin. Exams swap these two directions constantly. Secrecy uses the receiver's pair; signature uses the sender's pair.

## 6. Authentication & Access Control

**Authentication** = verifying identity — checking a login name and password is authentication (JMI 2024 Q49). **Authorization** = what an authenticated user may do (read this file, not that one). **Auditing** = logging what was done. Order matters: authenticate first, then authorize, and audit throughout.

Three factor classes: **something you know** (password, PIN), **something you have** (OTP token, smart card, phone), **something you are** (**biometrics** — fingerprint, iris, face; measurable physical traits). **2FA/MFA** combines two *different* classes — password + OTP is 2FA; password + PIN is not (both are "know"). Biometric quality is judged by **FAR** (false acceptance — impostor let in, a security failure) vs **FRR** (false rejection — genuine user denied, a convenience failure); tightening the threshold trades one against the other.

Access-control models worth one line each: **DAC** (owner grants rights), **MAC** (system-enforced labels, military), **RBAC** (permissions attached to roles — most organizations). Passwords should be stored **salted + hashed** so identical passwords produce different digests and rainbow tables fail.

> **Remember:** Authentication ≠ authorization. Verifying credentials = authentication; granting permissions = authorization. "Verification of login name and password" is the exact JMI phrasing for authentication.

## 7. Defenses, Cyber Law & Ethical Hacking

- **VPN (Virtual Private Network):** encrypted tunnel over the public Internet — remote users appear inside the private network; provides confidentiality over untrusted links (café Wi-Fi).
- **Backups:** **full** (everything, slowest backup/fastest restore), **incremental** (changes since last backup of any kind — smallest backup, restore needs full + every increment), **differential** (changes since last full — restore needs full + latest differential). The **3-2-1 rule**: 3 copies, 2 media, 1 offsite. Backups are the real ransomware answer.
- **Policies & patches:** a security policy defines acceptable use, password rules, incident response; patches close known vulnerabilities; least privilege limits blast radius.
- **IT Act 2000 (India):** legal recognition of electronic records and digital signatures; **Section 43** — compensation for damage/unauthorized access; **Section 66** — punishment for computer-related offences (hacking); **Sections 66C/66D** — identity theft and cheating by personation; **Section 67** — obscene material in electronic form. Amended in 2008 (added 66A, later struck down in Shreya Singhal v. Union of India, 2015). **CERT-In** is India's incident-response body.
- **Ethical hacking:** authorized probing of systems to find weaknesses. **White hat** = ethical/authorized; **black hat** = malicious (cracker); **grey hat** = in between (finds flaws without permission but without malice). **Penetration testing** simulates attacks with permission; a **vulnerability** is a weakness, an **exploit** is code that uses it, a **zero-day** is unknown to the vendor — so no patch exists yet.

## Shortcut Tricks & Exam Hacks

1. **Malware one-liners:** virus needs host, worm self-replicates standalone, trojan disguises (no replication) — trojan's category is **malware**.
2. **Antivirus names:** McAfee, Norton, Kaspersky, Quick Heal, Defender. Oracle = database, Dreamweaver = web editor, Flash = multimedia.
3. **DES 56/64, AES 128-block with 128/192/256 keys, RSA = factoring.** MD5 128-bit digest, SHA-1 160, SHA-256 256.
4. **Symmetric fast + same key + distribution problem; asymmetric slow + key pair.** n users: n(n−1)/2 vs 2n keys — 10 users → 45 vs 20.
5. **Sign = hash + sender's private key; verify = sender's public key.** Secrecy = receiver's public key. Secrecy ↔ receiver's pair; signature ↔ sender's pair.
6. **Hash = one-way, no key, fixed digest** — not encryption; used for passwords and integrity.
7. **Firewall ladder:** packet filter (stateless) → stateful (connection table) → proxy (L7 middleman); default deny; DMZ holds public servers.
8. **Authentication = who you are; authorization = what you may do.** Factors: know / have / are; 2FA needs two different classes.
9. **CIA triad:** phishing/MITM → confidentiality; tampering/SQL injection → integrity; DDoS/ransomware → availability.
10. **IT Act 2000:** e-records + digital signatures legal; Sec 43 damage, Sec 66 hacking, 66C identity theft; CERT-In responds; white hat = authorized.

## FAQ — PYQ Patterns

### Q: In the computer world, a Trojan Horse refers to what?
**Malware** — software disguised as legitimate. It is not a virus or worm because it does not self-replicate; spyware is a different behavior (spying). JMI 2024 Q42.

### Q: Which of these is an antivirus: Dreamweaver, McAfee, Flash, Oracle?
**McAfee.** Dreamweaver edits websites, Flash plays multimedia, Oracle is a database. JMI 2024 Q48 — pure product-category recall.

### Q: What is the term for verification of a login name and password?
**Authentication** — verifying identity. Configuration sets up a system, accessibility is ease of use, logging records events. JMI 2024 Q49.

### Q: How do I tell virus, worm and trojan apart in one line each?
Virus attaches to a host and needs user action; worm is standalone and self-replicates over networks; trojan masquerades as useful software and never replicates. This discriminator solves most malware MCQs across all three exams.

### Q: Who encrypts and who decrypts in a digital signature?
The sender signs (encrypts the message hash) with their own **private key**; anyone verifies with the sender's **public key**. It proves origin and integrity, not secrecy — a standard CUET-syllabus cryptography pattern.

## Quick Revision Sheet

- CIA: confidentiality (encryption), integrity (hash/signature), availability (backups, DDoS defense).
- Malware = umbrella; virus (host), worm (standalone replicator), trojan (disguise), spyware (spies), ransomware (extorts), logic bomb (trigger).
- Boot-sector virus loads before OS; macro virus lives in documents (platform-independent). Antivirus: McAfee & co.
- Phishing = fake trust; spoofing = fake identity; social engineering = hack the human; MITM = relay attack; DDoS = botnet flood (SYN flood).
- SQL injection attacks the database via inputs (parameterized queries fix it); XSS runs scripts in others' browsers.
- Firewall: packet filter stateless, stateful tracks connections, proxy relays at L7; default deny; DMZ for public servers between two firewalls.
- Symmetric: DES 56-bit key/64-bit block, AES 128-block with 128/192/256 keys; fast; key distribution problem. Asymmetric: RSA (factoring), Diffie–Hellman (key exchange); slow; 2n keys.
- Keys: symmetric n(n−1)/2, asymmetric 2n; TLS hybrid = asymmetric handshake → symmetric session key (AES).
- Hash: one-way, fixed digest, avalanche; MD5/SHA-1 broken, SHA-256 current; collision = two inputs, one digest; passwords salted + hashed.
- Signature: hash + sender's private key → verify with sender's public key; gives authentication, integrity, non-repudiation — not confidentiality.
- Certificate (X.509) binds key to identity; CA signs it; HTTPS trusts the chain, defeats MITM.
- Authentication (identity) vs authorization (rights) vs auditing (logs); factors know/have/are; biometrics = "are"; 2FA = two different classes; FAR vs FRR.
- VPN = encrypted tunnel; backups full/incremental/differential + 3-2-1 rule; IT Act 2000: Sec 43 damage, 66 hacking, 66C identity theft; CERT-In; white/black/grey hats; zero-day = no patch yet.