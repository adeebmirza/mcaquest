Internet, Web & Email is a guaranteed scorer in NIMCET — 6 of its PYQs come from this area, all from the 2026 paper — plus 1 JMI question, and the NIMCET computer-awareness section (20 Q) explicitly includes Internet & Email and online security. Questions are conceptual: which protocol does what, POP3 vs IMAP, DNS, cookies, browser internals. Learn the protocol roles cold and this entire block becomes free marks. This note walks one web request and one email end-to-end, so every protocol's job is anchored to a step you can picture.

## 1. Internet vs WWW, ISPs & the Web's Evolution

The **Internet** is the global network of networks — the physical/logical infrastructure running TCP/IP, carrying email, file transfer, streaming and more. The **World Wide Web (WWW)** is just one service on it: interlinked hypertext documents accessed via HTTP through browsers. Internet ⊃ Web; the Web was invented by **Tim Berners-Lee** (1989, CERN); the Internet grew from **ARPANET** (1969), whose first nodes linked US universities. **W3C (World Wide Web Consortium)** sets web standards (HTML, CSS, accessibility).

An **ISP (Internet Service Provider)** — e.g. Jio, Airtel, BSNL — sells access to the Internet and typically provides DNS servers, an IP address (via DHCP) and email accounts. ISPs themselves connect in tiers: local ISP → regional → national backbone → international links.

- **Web 1.0:** static, read-only pages — a digital brochure (early Yahoo directory pages).
- **Web 2.0:** interactive, user-generated content — social media, blogs, wikis; the user is the author.
- **Web 3.0:** semantic/decentralized web — machine-understandable data, blockchain-based ownership.

> **Trap:** "Internet and WWW are the same" is always false. Email, FTP and VoIP use the Internet but are not the Web. The Web needs HTTP + browsers; the Internet needs only TCP/IP.

## 2. URL Anatomy, Domains & TLDs

A **URL (Uniform Resource Locator)** is the complete address of a web resource. Anatomy of `https://www.example.com:443/docs/page?id=5#top`:

| Part | Value | Meaning |
|---|---|---|
| Scheme | https | Protocol to use |
| Host | www.example.com | Domain name of the server |
| Port | :443 | Optional; defaults 80/443 |
| Path | /docs/page | Resource location on server |
| Query | ?id=5 | Key=value parameters |
| Fragment | #top | Position within the page |

### Worked example — parse a URL

In `http://shop.example.in:8080/cart?item=42#summary`: scheme = **http**, host = **shop.example.in**, port = **8080** (non-default, so it must be written), path = **/cart**, query = **item=42**, fragment = **#summary**. The fragment never reaches the server — the browser scrolls locally; the query does reach the server as part of the GET request.

A **domain name** is the human-readable stand-in for an IP address. Hierarchy reads right-to-left: `www.example.com` → **root (.)** → **TLD (.com)** → **second-level (example)** → **subdomain (www)**. TLDs: generic (.com commercial, .org organization, .net network, .edu education, .gov government, .int international) and country-code (.in India, .uk, .jp). **ICANN** coordinates names and numbers; registration happens through registrars. An **IP address identifies a machine; a domain identifies it by name** — one IP can host many domains (shared hosting), and one domain can map to many IPs (load balancing).

> **Remember:** URL = Uniform Resource **Locator** — "Link", "Universal", "Registered" variants are the standard distractors (JMI 2024 Q56, JMI 2025 Q100 both tested exactly this).

## 3. DNS: How Names Become IP Addresses

**DNS (Domain Name System)** translates human-readable names like www.google.com into machine-readable IP addresses before the browser can send any request (NIMCET 2026 Q97). It is a distributed hierarchical database on **port 53** (UDP for ordinary queries; TCP for large responses and zone transfers).

Server hierarchy: **root servers** (know where TLD servers are) → **TLD servers** (.com, .in — know authoritative servers) → **authoritative servers** (hold the actual records for a domain). No single server knows everything; each level delegates to the next.

Resolution of `www.example.com` when nothing is cached:
1. Browser/OS asks the **local (recursive) resolver** — usually the ISP's or 8.8.8.8.
2. Resolver asks a **root server** → "ask the .com TLD server".
3. Resolver asks the **.com TLD server** → "ask example.com's authoritative server".
4. Resolver asks the **authoritative server** → returns the IP; resolver caches it (per **TTL**, time-to-live) and answers the browser.

```mermaid
sequenceDiagram
  participant B as Browser
  participant R as Local resolver
  participant Root as Root server
  participant T as TLD server
  participant A as Authoritative server
  B->>R: recursive query www.example.com
  R->>Root: iterative query
  Root-->>R: referral to .com TLD
  R->>T: iterative query
  T-->>R: referral to example.com server
  R->>A: iterative query
  A-->>R: IP address (with TTL)
  R-->>B: final IP answer (cached)
```

**Recursive query:** the asked server must return the final answer (browser → resolver). **Iterative query:** the server returns a referral to the next server (resolver → root/TLD/authoritative). Caching at browser, OS and resolver means most visits skip steps 2–4 entirely.

| Record | Maps |
|---|---|
| A | name → IPv4 address |
| AAAA | name → IPv6 address |
| MX | domain → mail server (email routing) |
| CNAME | alias → canonical name |
| NS | domain → its name servers |

> **Trick:** Browser does one recursive query; the resolver does the iterative legwork. DNS = phonebook of the Internet; it does NOT send mail (SMTP) or transfer pages (HTTP).

## 4. HTTP/HTTPS, Methods, Status Codes & Cookies

**HTTP (HyperText Transfer Protocol)** is the stateless request–response protocol between browser and web server (port 80). **HTTPS** = HTTP inside **TLS encryption** (port 443) — confidentiality, integrity and server authentication via certificates.

**Methods:** **GET** requests a resource (parameters in URL, cacheable, idempotent); **POST** submits data in the request body (forms, logins — not cached); also PUT (replace), DELETE, HEAD (headers only). Idempotent means repeating the request changes nothing extra — refreshing a GET is safe, re-submitting a POST may duplicate an order.

| Code | Meaning |
|---|---|
| 200 | OK — success |
| 301 | Moved Permanently — redirect |
| 302 | Found — temporary redirect |
| 400 | Bad Request |
| 401 / 403 | Unauthorized / Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

**Stateless** means the server keeps no memory between requests — each request is a stranger. State is faked with **cookies**, sessions and tokens. **Cookies are small text files a website stores on the user's computer** to remember preferences, sessions and other details (NIMCET 2026 Q104) — not history lists and not viruses. The server sends `Set-Cookie`; the browser returns it on later requests to the same site.

### Worked example — how a login survives statelessness

You POST username/password → server verifies, creates a session record, and replies `Set-Cookie: session=abc123`. On your next GET, the browser automatically attaches `Cookie: session=abc123`; the server looks up abc123 and knows it's you. Clear cookies → the server forgets you, though your account still exists. This is why "log out everywhere" invalidates sessions server-side.

```mermaid
flowchart TD
  A["Type URL in browser"] --> B["DNS resolves name to IP"]
  B --> C["TCP connection + 3-way handshake"]
  C --> D["TLS handshake if HTTPS"]
  D --> E["Send HTTP GET request"]
  E --> F["Server responds: status + HTML"]
  F --> G["Rendering engine builds page"]
  G --> H["Fetch CSS, JS, images; JS engine runs scripts"]
```

> **Trap:** 4xx = client's fault (404 missing page), 5xx = server's fault (500 crash). GET is not "more secure" than POST — it just puts data in the URL; only HTTPS encrypts either.

## 5. HTML, Browsers & Search Engines

**HTML (HyperText Markup Language)** structures a page with tags (headings `h1`, paragraphs `p`, links `a` with `href`, images `img`); **CSS** styles it; **JavaScript** adds behavior. HTML is a markup language, not a programming language — it describes structure, not logic.

A **web browser** (Chrome, Firefox, Edge, Safari) requests, retrieves and displays web pages. Its components:

| Component | Job |
|---|---|
| Rendering (layout) engine | Parses HTML + CSS and paints the visual page — Blink (Chrome), Gecko (Firefox), WebKit (Safari) |
| JavaScript engine | Executes scripts — V8 (Chrome), SpiderMonkey (Firefox) |
| Networking stack | Fetches resources over HTTP/HTTPS |
| UI / storage | Chrome of the browser, cookies, cache, history |

The component that turns HTML, CSS and JavaScript into the page you interact with is the **rendering engine** (NIMCET 2026 Q103) — it builds the DOM tree from HTML, the style tree from CSS, lays out boxes and paints pixels. The JS engine only runs scripts (which can modify the DOM, triggering re-render).

**Search engines** (Google, Bing) work in three stages: **crawling** (bots called spiders follow links to discover pages) → **indexing** (store and organize content in a giant inverted index) → **ranking** (order results by relevance, e.g. PageRank's link-voting). A directory is human-curated; a crawler is automated. SEO is the practice of making pages crawlable and rank-worthy.

> **Remember:** Browser = program to request/retrieve/display pages; URL = complete resource address; DNS = name-to-address translation; HTTP = rules for exchanging web content — exactly the NIMCET 2026 Q106 matching (1-b, 2-d, 3-a, 4-c).

## 6. Email Architecture: MUA, MTA, MDA; SMTP vs POP3 vs IMAP

An email address is **local-part@domain** (e.g. `adeeb@gmail.com`): the local part names the mailbox, the domain names the mail server (found via DNS **MX records**).

| Component | Role | Example |
|---|---|---|
| MUA (Mail User Agent) | Composes/reads mail — the email client | Outlook, Gmail app, Thunderbird |
| MTA (Mail Transfer Agent) | Routes/sends mail between servers using SMTP | Sendmail, Postfix |
| MDA (Mail Delivery Agent) | Drops mail into the recipient's mailbox | Dovecot |

Journey of one email: sender's MUA → sender's MTA (**SMTP, port 25**, submission 587) → recipient's MTA (SMTP) → MDA stores it → recipient's MUA **pulls** it with POP3 or IMAP. **SMTP is push-only** (sending); it cannot read mail from a mailbox. Email is **store-and-forward**: each server stores the message before forwarding, so sender and receiver need not be online together.

```mermaid
sequenceDiagram
  participant S as Sender MUA
  participant M1 as Sender MTA
  participant D as DNS
  participant M2 as Recipient MTA
  participant MB as Mailbox and MDA
  participant R as Recipient MUA
  S->>M1: SMTP submit message
  M1->>D: query MX record of recipient domain
  D-->>M1: mail server address
  M1->>M2: SMTP transfer
  M2->>MB: MDA stores in mailbox
  R->>MB: POP3 download or IMAP sync
  MB-->>R: message contents
```

| Feature | POP3 (port 110) | IMAP (port 143) |
|---|---|---|
| Model | Download to one device, usually delete from server | Mail stays on server, synced across devices |
| Read/folder state | Local only | Synced (read flags, folders) |
| Offline | Full mail available offline | Needs connection (cached copies possible) |
| Best for | One device, limited server storage | Phone + laptop + webmail together |

So the protocol an email client uses specifically to **read** mail from the server is **IMAP** (or POP3) — not SMTP, DNS or ICMP (NIMCET 2026 Q95). And the primary POP3 vs IMAP difference: **POP3 downloads and usually deletes from the server; IMAP syncs across multiple devices** (NIMCET 2026 Q98). Practical test: if you read a mail on your phone and your laptop still shows it unread, the phone used POP3; if both show it read, IMAP.

**MIME (Multipurpose Internet Mail Extensions)** extends plain-text email to attachments (images, PDFs) and non-ASCII text by encoding binary as text (e.g. Base64, which inflates data by ~33%). Header fields: **To** (primary recipients), **CC (Carbon Copy)** — visible copies, **BCC (Blind Carbon Copy)** — copies hidden from all other recipients; BCC recipients receive the mail but their addresses are stripped from what others see.

> **Trick:** SMTP = Send Mail To People (push); POP3/IMAP = pull. "Read email" in a question instantly eliminates SMTP. Secure variants: SMTPS 465, POP3S 995, IMAPS 993.

## 7. Other Internet Services: FTP, Telnet/SSH, VoIP, IM

- **FTP (File Transfer Protocol):** uploads/downloads files; two connections — control (21, commands/login) and data (20, the actual file); login-based or **anonymous FTP**. Insecure (plaintext) → replaced by SFTP (over SSH) / FTPS (over TLS).
- **Telnet (23):** remote terminal login, everything in plaintext — even the password. **SSH (22):** the encrypted replacement — always prefer SSH in "secure remote login" questions.
- **VoIP (Voice over IP):** phone calls as IP packets (Skype, WhatsApp calls); uses UDP-based transport because low latency beats reliability for voice.
- **Instant messaging (IM):** real-time text/chat (WhatsApp, Telegram) — presence awareness and near-instant delivery, vs email's store-and-forward model.
- **Netiquette:** etiquette on the Internet — no ALL-CAPS (shouting), no spam/flaming, respect privacy, cite sources.

## 8. Cloud Computing & E-Commerce

**Cloud computing** = on-demand delivery of computing resources over the Internet with pay-as-you-go pricing.

| Model | You get | You manage | Examples |
|---|---|---|---|
| IaaS | Virtual machines, storage, networks | OS upward | AWS EC2, Azure VMs |
| PaaS | Ready platform to deploy code | Only your app + data | Google App Engine, Heroku |
| SaaS | Finished software in the browser | Nothing | Gmail, Google Docs, Salesforce |

```mermaid
flowchart LR
  A["IaaS: rent hardware"] --> B["PaaS: rent platform"]
  B --> C["SaaS: rent software"]
```

Moving right, the provider manages more and you manage less. Deployment models: **public** (shared provider infrastructure), **private** (one organization), **hybrid** (mix, burst to public), **community** (shared by similar organizations).

**E-commerce** types: **B2B** (business ↔ business, IndiaMART), **B2C** (business → consumer, Amazon), **C2C** (consumer ↔ consumer, OLX, eBay), **C2B** (freelancer → business, Upwork). Related: e-governance, online banking, digital wallets.

Current-affairs crossover: **Google** launched the **'Startup School'** initiative to mentor early-stage startups (JMI 2024 Q61) — JMI mixes tech-company news into its computer section, so skim major product/initiative launches before the exam.

> **Remember:** IaaS = rent hardware, PaaS = rent platform, SaaS = rent software. Gmail is SaaS; you never manage its servers or runtime.

## Shortcut Tricks & Exam Hacks

1. **Internet ⊃ Web.** Web = HTTP pages; email/FTP/VoIP are Internet but not Web.
2. **Mail verbs:** SMTP sends (push), POP3 downloads, IMAP syncs. "Read from server" → IMAP/POP3, never SMTP.
3. **DNS = name → IP**, port 53; browser asks recursively, resolver iterates root → TLD → authoritative.
4. **Cookies = small text files on the user's computer** for preferences/sessions — not history, not malware.
5. **Rendering engine paints the page; JS engine only runs scripts.**
6. **URL = Uniform Resource Locator**; scheme/host/port/path/query/fragment order; fragment stays in the browser.
7. **Status codes:** 2xx success, 3xx redirect, 4xx client error, 5xx server error; 200, 301, 404, 500 by heart.
8. **CC visible, BCC hidden; MIME enables attachments** (Base64 turns binary into text).
9. **Cloud ladder:** IaaS hardware → PaaS platform → SaaS software; more right = less you manage.
10. **Match-the-following:** anchor on the one pair you're sure of (DNS = name→address) and eliminate options.
11. **MX record = mail routing; A record = IPv4.** If the question says "email server lookup", the answer is MX, not A.

## FAQ — PYQ Patterns

### Q: Which protocol does an email client use specifically to read mail from the server?
**IMAP** (POP3 also reads); SMTP only sends, DNS resolves names, ICMP reports errors. NIMCET 2026 Q95.

### Q: Who translates www.google.com into an IP address?
**DNS** — the browser cannot send its HTTP request until DNS resolves the name. SMTP, HTTP and SSD are unrelated to name resolution. NIMCET 2026 Q97.

### Q: What is the primary difference between POP3 and IMAP?
**POP3 downloads mail and usually deletes it from the server; IMAP keeps mail on the server and syncs it (with read state and folders) across multiple devices.** NIMCET 2026 Q98.

### Q: Which browser component turns HTML, CSS and JavaScript into the visual page?
The **rendering engine** (Blink/Gecko/WebKit). The JavaScript engine only executes scripts; the network stack fetches resources. NIMCET 2026 Q103.

### Q: What are cookies?
**Small text files stored on the user's computer** by websites to save preferences, session details etc. — not browsing-history lists and not viruses. NIMCET 2026 Q104.

### Q: Match Web Browser, URL, DNS, HTTP to their meanings.
Browser = program to request/retrieve/display pages (b); URL = complete address of a web resource (d); DNS = name → numerical address (a); HTTP = rules for exchanging web content (c) → **1-b, 2-d, 3-a, 4-c**. NIMCET 2026 Q106.

### Q: Which company launched 'Startup School'?
**Google** — an initiative mentoring early-stage startups. JMI 2024 Q61; JMI includes such tech-current-affairs items.

## Quick Revision Sheet

- Internet = network of networks (TCP/IP, from ARPANET 1969); WWW = HTTP service on it (Berners-Lee 1989); W3C sets standards; ISP sells access.
- URL parts: scheme :// host : port / path ? query # fragment; URL = Uniform Resource Locator; fragment never sent to server.
- Domain hierarchy: root → TLD (.com/.org/.edu/.gov/.in) → domain → subdomain; ICANN coordinates; one IP ↔ many domains possible.
- DNS port 53: root → TLD → authoritative; recursive (client→resolver) vs iterative (resolver→servers); TTL controls caching; records A, AAAA, MX, CNAME, NS.
- HTTP 80 stateless; HTTPS 443 = HTTP + TLS; GET (URL params, idempotent) vs POST (body); 200 OK, 301 redirect, 404 not found, 500 server error.
- Cookies = small text files for state (Set-Cookie → Cookie); rendering engine paints HTML/CSS; JS engine runs scripts; search = crawl → index → rank.
- Email: local@domain; MUA client, MTA transfers (SMTP 25/587), MDA delivers; POP3 110 download-and-delete, IMAP 143 sync; store-and-forward; MIME attachments; CC visible, BCC hidden.
- FTP 20 data/21 control; Telnet 23 plaintext vs SSH 22 encrypted; VoIP voice over IP (UDP); IM real-time chat; netiquette = online manners.
- Cloud: IaaS (EC2), PaaS (App Engine), SaaS (Gmail); public/private/hybrid/community; e-commerce B2B/B2C/C2C/C2B.
- Web 1.0 read-only, 2.0 user-generated, 3.0 semantic/decentralized; Google = Startup School (JMI).