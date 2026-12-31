import type { PyqQuestion } from '../types.ts'
// NIMCET Previous Year Questions — FULL papers 2022–2026 (120 questions each, 600 total).
// Provenance (src='paper'): transcribed from published coaching reconstructions and cross-checked
// against published answer keys. NIMCET does not officially release question papers.
// 2022 follows the old 960-mark scheme (English +3/−0.75, per-item marks/neg); 2023+ uses 1000 marks.
// answer is 0-indexed into options; printed A–D option order is preserved.
// Dropped questions (2025 Q13/33/42) carry dropped:true — marks awarded to all.
// Figure questions carry img (cropped from the source paper).

export const PYQS: PyqQuestion[] = [
 {
  "id": "2022-1",
  "year": 2022,
  "n": 1,
  "subject": "math",
  "topic": "straight-lines",
  "q": "Area of the parallelogram formed by the lines y = 4x, y = 4x + 1, x + y = 0 and x + y = 1 is",
  "options": [
   "1/5",
   "2/5",
   "5",
   "10"
  ],
  "answer": 0,
  "sol": "Pairs 4x − y = 0, 4x − y = −1 and x + y = 0, x + y = 1 give area = |c₁ − c₂||d₁ − d₂| ÷ |a₁b₂ − a₂b₁| = (1 × 1)/|4×1 − (−1)×1| = 1/5.",
  "src": "paper"
 },
 {
  "id": "2022-2",
  "year": 2022,
  "n": 2,
  "subject": "math",
  "topic": "continuity",
  "q": "The function f(x) = { (1 + 2x)^(1/x), x ≠ 0; e², x = 0 } is",
  "options": [
   "Differentiable at x = 0",
   "Continuous at x = 0",
   "Discontinuous at x = 0",
   "Not differentiable at x = 0"
  ],
  "answer": 1,
  "sol": "lim(x→0) (1 + 2x)^(1/x) = e² = f(0), so f is continuous at x = 0.",
  "src": "paper",
  "flag": "f is in fact also differentiable at 0 (f′(0) = −2e²), so option A holds too; the key selects continuity."
 },
 {
  "id": "2022-3",
  "year": 2022,
  "n": 3,
  "subject": "math",
  "topic": "differentiation",
  "q": "If xᵐyⁿ = (x + y)ᵐ⁺ⁿ, then dy/dx is",
  "options": [
   "(x + y)/xy",
   "xy",
   "x/y",
   "y/x"
  ],
  "answer": 3,
  "sol": "Taking logs, m ln x + n ln y = (m+n) ln(x+y); differentiating, m/x + (n/y)y′ = (m+n)(1+y′)/(x+y), which simplifies to y′(nx − my)/(y(x+y)) = (nx − my)/(x(x+y)) → dy/dx = y/x.",
  "src": "paper"
 },
 {
  "id": "2022-4",
  "year": 2022,
  "n": 4,
  "subject": "math",
  "topic": "straight-lines",
  "q": "A straight line through the point (4, 5) is such that its intercept between the axes is bisected at A, then its equation is",
  "options": [
   "3x + 4y = 20",
   "3x − 4y + 7 = 0",
   "5x − 4y = 40",
   "5x + 4y = 40"
  ],
  "answer": 3,
  "sol": "If A(4,5) bisects the intercept between the axes, the intercepts are (8,0) and (0,10); x/8 + y/10 = 1 → 5x + 4y = 40.",
  "src": "paper"
 },
 {
  "id": "2022-5",
  "year": 2022,
  "n": 5,
  "subject": "math",
  "topic": "vectors",
  "q": "If â = λî + ĵ − 2k̂, b̂ = î + λĵ − 2k̂, ĉ = î + ĵ + k̂ and [â b̂ ĉ] = 7, then the values",
  "options": [
   "2, −6",
   "4, −2",
   "4, −2",
   "−4, 2"
  ],
  "answer": 0,
  "sol": "[â b̂ ĉ] = λ(λ+2) − 1(1+2) − 2(1−λ) = λ² + 4λ − 5 = 7 → λ² + 4λ − 12 = 0 → (λ−2)(λ+6) = 0 → λ = 2, −6.",
  "src": "paper"
 },
 {
  "id": "2022-6",
  "year": 2022,
  "n": 6,
  "subject": "math",
  "topic": "logarithms",
  "q": "The value of 3^(3 − log₃5) is",
  "options": [
   "5/27",
   "27/5",
   "9/5",
   "5/9"
  ],
  "answer": 1,
  "sol": "3^(3 − log₃5) = 3³ ÷ 3^(log₃5) = 27/5.",
  "src": "paper"
 },
 {
  "id": "2022-7",
  "year": 2022,
  "n": 7,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If a₁, a₂ ……… aₙ be Arithmetic Progression with common difference then d, then the sum sin d (cosec a₁ cosec a₂ + cosec a₂ cosec a₃ + …… + cosec aₙ₋₁ cosec aₙ) is equal to",
  "options": [
   "cot a₁ − cot aₙ",
   "sin a₁ − sin aₙ",
   "cosec a₁ − cosec aₙ",
   "a₁ − a₀"
  ],
  "answer": 0,
  "sol": "sin d·cosec aₖ cosec aₖ₊₁ = sin(aₖ₊₁ − aₖ)/(sin aₖ sin aₖ₊₁) = cot aₖ − cot aₖ₊₁, so the sum telescopes to cot a₁ − cot aₙ.",
  "src": "paper"
 },
 {
  "id": "2022-8",
  "year": 2022,
  "n": 8,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "The value of cot(cosec⁻¹(5/3) + tan⁻¹(2/3)) is",
  "options": [
   "6/17",
   "3/17",
   "4/17",
   "5/17"
  ],
  "answer": 0,
  "sol": "cosec⁻¹(5/3) = tan⁻¹(3/4); tan(sum) = (3/4 + 2/3)/(1 − (3/4)(2/3)) = (17/12)/(1/2) = 17/6, so cot = 6/17.",
  "src": "paper"
 },
 {
  "id": "2022-9",
  "year": 2022,
  "n": 9,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If a₁, a₂, ……… aₙ are any real number and n is any positive integer, then",
  "options": [
   "n∑ᵢ₌₁ⁿ aᵢ² < (∑ᵢ₌₁ⁿ aᵢ)²",
   "n∑ᵢ₌₁ⁿ aᵢ² ≥ (∑ᵢ₌₁ⁿ aᵢ)²",
   "∑ᵢ₌₁ⁿ aᵢ² ≥ (∑ᵢ₌₁ⁿ aᵢ)²",
   "None of these"
  ],
  "answer": 1,
  "sol": "By Cauchy–Schwarz, (Σaᵢ)² = (Σ1·aᵢ)² ≤ (Σ1²)(Σaᵢ²) = n Σaᵢ², i.e. n Σaᵢ² ≥ (Σaᵢ)².",
  "src": "paper"
 },
 {
  "id": "2022-10",
  "year": 2022,
  "n": 10,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "If cos⁻¹(x/2) + cos⁻¹(y/3) = ϕ, then 9x² − 12xy cos ϕ + 4y² is equal to",
  "options": [
   "−36 sin²ϕ",
   "36 sin²ϕ",
   "36 cos²ϕ",
   "36"
  ],
  "answer": 1,
  "sol": "Let α = cos⁻¹(x/2), β = cos⁻¹(y/3); cos(α+β) = xy/6 − √(4−x²)√(9−y²)/6 = cos ϕ. Squaring xy − 6cos ϕ = √((4−x²)(9−y²)) gives 9x² − 12xy cos ϕ + 4y² = 36(1 − cos²ϕ) = 36 sin²ϕ.",
  "src": "paper"
 },
 {
  "id": "2022-11",
  "year": 2022,
  "n": 11,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "If the roots of the quadratic equation x² + px + q = 0 are tan 30° and tan 15° respectively, then the value of 2 + p − q is",
  "options": [
   "3",
   "0",
   "1",
   "2"
  ],
  "answer": 2,
  "sol": "tan 45° = (tan30° + tan15°)/(1 − tan30°tan15°) = 1 → −p = 1 − q → p = q − 1, so 2 + p − q = 2 + (q−1) − q = 1.",
  "src": "paper"
 },
 {
  "id": "2022-12",
  "year": 2022,
  "n": 12,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "If cosec θ − cot θ = 2. Find cosec θ is",
  "options": [
   "5/3",
   "3/5",
   "4/5",
   "5/4"
  ],
  "answer": 3,
  "sol": "(cosec θ − cot θ)(cosec θ + cot θ) = cosec²θ − cot²θ = 1 → cosec θ + cot θ = 1/2; adding to cosec θ − cot θ = 2 gives 2 cosec θ = 5/2 → cosec θ = 5/4.",
  "src": "paper"
 },
 {
  "id": "2022-13",
  "year": 2022,
  "n": 13,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "Solution of the equation tan⁻¹√(x² + x) + sin⁻¹√(x² + x + 1) = π/2 are",
  "options": [
   "0, 1",
   "1, −1",
   "0, −1",
   "0, −2"
  ],
  "answer": 2,
  "sol": "sin⁻¹√(x²+x+1) needs x² + x ≤ 0 while tan⁻¹√(x²+x) needs x² + x ≥ 0, so x² + x = 0 → x = 0, −1 (both give 0 + π/2 = π/2).",
  "src": "paper"
 },
 {
  "id": "2022-14",
  "year": 2022,
  "n": 14,
  "subject": "math",
  "topic": "definite-integration",
  "q": "If a < b, then ∫ₐᵇ(|x − a| + |x − b|)dx, is equal to",
  "options": [
   "(b − a)²/2",
   "(b² − a²)/2",
   "(b³ − a³)/2",
   "(b − a)²"
  ],
  "answer": 3,
  "sol": "On [a,b], |x−a| + |x−b| = (x−a) + (b−x) = b−a, so ∫ₐᵇ (b−a)dx = (b−a)².",
  "src": "paper"
 },
 {
  "id": "2022-15",
  "year": 2022,
  "n": 15,
  "subject": "math",
  "topic": "vectors",
  "q": "Let â = 2i + 2j + k and b̂ be another vector such that â·b̂ = 14 and â × b̂ = 3i + j − 8k the vector b̂ =",
  "options": [
   "5i + j + 2k",
   "5i − j − 2k",
   "5i + j − 2k",
   "3i + j + 4k"
  ],
  "answer": 0,
  "sol": "b̂ = 5i + j + 2k satisfies â·b̂ = 10 + 2 + 2 = 14 and â×b̂ = (4−1)i + (5−4)j + (2−10)k = 3i + j − 8k.",
  "src": "paper"
 },
 {
  "id": "2022-16",
  "year": 2022,
  "n": 16,
  "subject": "math",
  "topic": "straight-lines",
  "q": "Let a be the distance between lines −2x + y = 2 and 2x − y = 2, and b be the distance between the lines 4x − 3y = 5 and 6y − 8x = 1, then",
  "options": [
   "40b = 11√5a",
   "40√2a = 11b",
   "11√2b = 40a",
   "11√2a = 40b"
  ],
  "answer": 0,
  "sol": "a = |2+2|/√5 = 4/√5 (lines −2x+y = 2 and −2x+y = −2); b = |5+1/2|/5 = 11/10 (lines 4x−3y = 5 and 4x−3y = −1/2). Then 40b = 44 = 11√5 × 4/√5 = 11√5 a.",
  "src": "paper"
 },
 {
  "id": "2022-17",
  "year": 2022,
  "n": 17,
  "subject": "math",
  "topic": "straight-lines",
  "q": "The area enclosed within the curve |x| + |y| = 2 is",
  "options": [
   "16 sq. units",
   "24 sq. units",
   "32 sq. units",
   "8 sq. units"
  ],
  "answer": 3,
  "sol": "|x| + |y| = 2 is a square with vertices (±2,0), (0,±2); each diagonal = 4, so area = d²/2 = 16/2 = 8 sq. units.",
  "src": "paper"
 },
 {
  "id": "2022-18",
  "year": 2022,
  "n": 18,
  "subject": "math",
  "topic": "sequences-series",
  "q": "In a Harmonic Progression, pᵗʰ term is q and qᵗʰ term is p. Then pqᵗʰ term is",
  "options": [
   "0",
   "1",
   "pq",
   "pq(p + q)"
  ],
  "answer": 1,
  "sol": "Reciprocals form an AP: 1/q = A+(p−1)D, 1/p = A+(q−1)D → D = 1/(pq), A = 1/(pq); the (pq)ᵗʰ reciprocal = A+(pq−1)D = 1, so the term is 1.",
  "src": "paper"
 },
 {
  "id": "2022-19",
  "year": 2022,
  "n": 19,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "Suppose that the temperature at a point (x, y) on a metal plate is T(x, y) = 4x² − 4xy + y². An ant, walking on the plate, traverses a circle of radius 5 centered at the origin. What is the highest temperature encountered by the ant?",
  "options": [
   "125",
   "120",
   "0",
   "25"
  ],
  "answer": 0,
  "sol": "T = (2x−y)² and by Cauchy–Schwarz (2x−y)² ≤ (2²+1²)(x²+y²) = 5×25 = 125, attained on the circle x²+y² = 25, so the highest temperature is 125.",
  "src": "paper"
 },
 {
  "id": "2022-20",
  "year": 2022,
  "n": 20,
  "subject": "math",
  "topic": "ellipse",
  "q": "If (x/a)² + (y/b)² = 1, (a > b) and x² − y² = c² cut at angles, then",
  "options": [
   "a² + b² = 2c²",
   "b² − a² = 2c²",
   "a² − b² = 2c²",
   "a² − b² = c²"
  ],
  "answer": 2,
  "sol": "Orthogonal cutting needs (−b²x/(a²y))(x/y) = −1 → b²x² = a²y²; solving with x² − y² = c² and the ellipse gives x² = a²(b²+c²)/(a²+b²), y² = b²(a²−c²)/(a²+b²), hence b²+c² = a²−c² → a² − b² = 2c².",
  "src": "paper",
  "flag": "Stem prints cut at angles; solved as cut at right angles (orthogonally), which yields the keyed relation."
 },
 {
  "id": "2022-21",
  "year": 2022,
  "n": 21,
  "subject": "math",
  "topic": "vectors",
  "q": "If (â × b̂) × ĉ = â × (b̂ × ĉ), then",
  "options": [
   "â and b̂ are collinear",
   "â and b̂ are perpendicular",
   "â and ĉ are collinear",
   "â and ĉ are perpendicular"
  ],
  "answer": 2,
  "sol": "(â×b̂)×ĉ = (â·ĉ)b̂ − (b̂·ĉ)â and â×(b̂×ĉ) = (â·ĉ)b̂ − (â·b̂)ĉ; equality forces (b̂·ĉ)â = (â·b̂)ĉ, i.e. â and ĉ are collinear.",
  "src": "paper"
 },
 {
  "id": "2022-22",
  "year": 2022,
  "n": 22,
  "subject": "math",
  "topic": "heights-distances",
  "q": "Angle of elevation of the top of the tower from 3 points (collinear) A, B and C on a road leading to the foot of tower are 30°, 45° and 60° respectively. The ratio of AB and BC is",
  "options": [
   "√3 : 1",
   "√3 : 2",
   "1 : 2",
   "2 : √3"
  ],
  "answer": 0,
  "sol": "Distances from the foot are h cot30° = √3h, h cot45° = h, h cot60° = h/√3; AB = h(√3−1), BC = h(√3−1)/√3 → AB : BC = √3 : 1.",
  "src": "paper"
 },
 {
  "id": "2022-23",
  "year": 2022,
  "n": 23,
  "subject": "math",
  "topic": "vectors",
  "q": "Let a, b and c be distinct non-negative numbers. If the vector aî + aĵ + ck̂, î + k̂ and cî + cĵ + bk̂ lie in a plane then c is equal to",
  "options": [
   "The Arithmetic Mean of a and b",
   "The Geometric Mean of a and b",
   "The Harmonic Mean of a and b",
   "Equal to zero"
  ],
  "answer": 1,
  "sol": "Coplanarity: det[a a c; 1 0 1; c c b] = −ac − a(b−c) + c² = c² − ab = 0 → c = √(ab), the geometric mean of a and b.",
  "src": "paper"
 },
 {
  "id": "2022-24",
  "year": 2022,
  "n": 24,
  "subject": "math",
  "topic": "sets",
  "q": "There are two sets A and B with |A| = m and |B| = n. If |P(A)| − |P(B)| = 112 then choose the wrong option (where |A| denotes the cardinality of A, and P(A) denotes the power set of A)",
  "options": [
   "m + n = 11",
   "2n − m = 1",
   "2m − n = 1",
   "3n − m = 5"
  ],
  "answer": 2,
  "sol": "2ᵐ − 2ⁿ = 112 = 2⁴(2³ − 1) → m = 7, n = 4; then m+n = 11, 2n−m = 1 and 3n−m = 5 are true, but 2m−n = 14−4 = 10 ≠ 1, so that option is wrong.",
  "src": "paper"
 },
 {
  "id": "2022-25",
  "year": 2022,
  "n": 25,
  "subject": "math",
  "topic": "statistics",
  "q": "The mean of 25 observations was found to be 38. It was later discovered that 23 and 38 were misread as 25 and 36, then the mean is",
  "options": [
   "32",
   "36",
   "38",
   "42"
  ],
  "answer": 2,
  "sol": "Corrected sum = 25×38 − (25+36) + (23+38) = 950 − 61 + 61 = 950, so the mean stays 950/25 = 38.",
  "src": "paper"
 },
 {
  "id": "2022-26",
  "year": 2022,
  "n": 26,
  "subject": "math",
  "topic": "probability",
  "q": "There are two circles in xy-plane whose equations are x² + y² − 2y = 0 and x² + y² − 2y − 3 = 0. A point (x, y) is chosen at random inside the larger circle. Then the probability that the point has been taken from smaller circle is",
  "options": [
   "1/3",
   "2/3",
   "1/2",
   "1/4"
  ],
  "answer": 3,
  "sol": "The circles x²+(y−1)² = 1 and x²+(y−1)² = 4 are concentric with radii 1 and 2; P = π(1)²/π(2)² = 1/4.",
  "src": "paper"
 },
 {
  "id": "2022-27",
  "year": 2022,
  "n": 27,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "The value of ∫ (x² − 1)dx / (x³√(2x⁴ − 2x² + 1)) is",
  "options": [
   "2√(2 − 2/x² + 1/x⁴) + c",
   "2√(2 + 2/x² + 1/x⁴) + c",
   "(1/2)√(2 − 2/x² + 1/x⁴) + c",
   "None of the above"
  ],
  "answer": 2,
  "sol": "Write √(2x⁴−2x²+1) = x²√(2−2/x²+1/x⁴); with u = 2−2/x²+1/x⁴, du = 4(x²−1)/x⁵ dx, so I = (1/4)∫u^(−1/2)du = (1/2)√(2−2/x²+1/x⁴) + c.",
  "src": "paper"
 },
 {
  "id": "2022-28",
  "year": 2022,
  "n": 28,
  "subject": "math",
  "topic": "probability",
  "q": "If 0 < P(A) < 1 and 0 < P(B) < 1, and P(A ∩ B) = P(A)P(B), then",
  "options": [
   "P(B | A) = P(B) − P(A)",
   "P(Aᶜ − Bᶜ) = P(Aᶜ) − P(Bᶜ)",
   "P(A ∪ B)ᶜ = P(Aᶜ)P(Bᶜ)",
   "P(A | B) = P(A) − P(B)"
  ],
  "answer": 2,
  "sol": "Independence extends to complements, so P((A∪B)ᶜ) = P(Aᶜ ∩ Bᶜ) = P(Aᶜ)P(Bᶜ).",
  "src": "paper"
 },
 {
  "id": "2022-29",
  "year": 2022,
  "n": 29,
  "subject": "math",
  "topic": "limits",
  "q": "Which of the following is NOT TRUE?",
  "options": [
   "lim(x→∞) x/eˣ = 0",
   "lim(x→0+) 1/(xe^(1/x)) = 0",
   "lim(x→0+) sin x/(1 + 2x) = 0",
   "lim(x→0+) cos x/(1 + 2x) = 0"
  ],
  "answer": 3,
  "sol": "lim(x→0+) cos x/(1+2x) = 1/1 = 1 ≠ 0, so that statement is NOT true; the other three limits are indeed 0.",
  "src": "paper"
 },
 {
  "id": "2022-30",
  "year": 2022,
  "n": 30,
  "subject": "math",
  "topic": "probability",
  "q": "A four digit number is formed using the digits 1, 2, 3, 4, 5 without repetition. The probability that it is divisible by 3 is",
  "options": [
   "1/3",
   "1/4",
   "1/5",
   "1/6"
  ],
  "answer": 2,
  "sol": "Total numbers = 5×4×3×2 = 120; the digit sum 15 − d must be divisible by 3, forcing the omitted digit d = 3, giving 4! = 24 favourable numbers → P = 24/120 = 1/5.",
  "src": "paper"
 },
 {
  "id": "2022-31",
  "year": 2022,
  "n": 31,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "The correct expression for cos⁻¹(−x) is",
  "options": [
   "π/2 − cos⁻¹x",
   "π − cos⁻¹x",
   "π + cos⁻¹x",
   "π/2 + cos⁻¹x"
  ],
  "answer": 1,
  "sol": "cos⁻¹(−x) = π − cos⁻¹x, since cos(π − θ) = −cos θ and π − cos⁻¹x lies in the range [0, π].",
  "src": "paper"
 },
 {
  "id": "2022-32",
  "year": 2022,
  "n": 32,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "If α and β are the roots of x² − x − 1 = 0, and Aₙ = αⁿ + βⁿ, then Arithmetic Mean of Aₙ₋₁ and Aₙ is",
  "options": [
   "2Aₙ₋₁",
   "(1/2)Aₙ₊₁",
   "2Aₙ − 2",
   "None of the above"
  ],
  "answer": 1,
  "sol": "α² = α + 1 and β² = β + 1 give Aₙ₊₁ = Aₙ + Aₙ₋₁, so AM of Aₙ₋₁ and Aₙ = (Aₙ₋₁ + Aₙ)/2 = (1/2)Aₙ₊₁.",
  "src": "paper"
 },
 {
  "id": "2022-33",
  "year": 2022,
  "n": 33,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If D = |1 1 1; 1 2 + x 1; 1 1 2 + y| (3×3 determinant with rows [1, 1, 1], [1, 2 + x, 1], [1, 1, 2 + y]), x ≠ 0, y ≠ 0 then D is?",
  "options": [
   "Divisible by x and y",
   "Divisible by x but not by y",
   "Divisible by (x + 1) and (y + 1)",
   "Divisible by (1 + x) but not (1 + y)"
  ],
  "answer": 2,
  "sol": "R₂ → R₂ − R₁ and R₃ → R₃ − R₁ give rows [1,1,1], [0,1+x,0], [0,0,1+y], so D = (1+x)(1+y), divisible by both (x+1) and (y+1).",
  "src": "paper"
 },
 {
  "id": "2022-34",
  "year": 2022,
  "n": 34,
  "subject": "math",
  "topic": "properties-triangle",
  "q": "In a triangle ABC, if the tangent of half the difference of two angles is equal to one third of the tangent of the sum of the angles, then the ratio of the sides opposite to the angle is",
  "options": [
   "2 : 1",
   "1 : 2",
   "3 : 1",
   "1 : 1"
  ],
  "answer": 0,
  "sol": "tan((A−B)/2) = ((a−b)/(a+b))cot(C/2) and tan((A+B)/2) = cot(C/2); the given ratio 1/3 gives (a−b)/(a+b) = 1/3 → 3a−3b = a+b → a : b = 2 : 1.",
  "src": "paper"
 },
 {
  "id": "2022-35",
  "year": 2022,
  "n": 35,
  "subject": "math",
  "topic": "vectors",
  "q": "If the volume of a parallelopiped whose adjacent edges are â = 2î + 3ĵ + 4k̂, b̂ = î + αĵ + 2k̂, ĉ = î + 2ĵ + αk̂ is 15, then α is equal to",
  "options": [
   "1",
   "5/2",
   "9/2",
   "0"
  ],
  "answer": 2,
  "sol": "V = |2(α²−4) − 3(α−2) + 4(2−α)| = |2α² − 7α + 6| = 15 → 2α² − 7α − 9 = 0 → (2α−9)(α+1) = 0 → α = 9/2 (taking the positive value).",
  "src": "paper"
 },
 {
  "id": "2022-36",
  "year": 2022,
  "n": 36,
  "subject": "math",
  "topic": "statistics",
  "q": "The first three moments of a distribution about 2 are 1, 16, 40 respectively. Then mean and variance of the distribution are",
  "options": [
   "(2, 16)",
   "(2, 15)",
   "(3, 15)",
   "(1, 16)"
  ],
  "answer": 2,
  "sol": "Mean = 2 + μ₁′ = 2 + 1 = 3; variance = μ₂′ − (μ₁′)² = 16 − 1 = 15.",
  "src": "paper"
 },
 {
  "id": "2022-37",
  "year": 2022,
  "n": 37,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Inverse of the function f(x) = (10ˣ − 10⁻ˣ)/(10ˣ + 10⁻ˣ) is",
  "options": [
   "log₁₀(2 − x)",
   "(1/2)log₁₀((1 + x)/(1 − x))",
   "(1/2)log₁₀(2x − 1)",
   "(1/4)log₁₀(2x/(2 − x))"
  ],
  "answer": 1,
  "sol": "y = (10²ˣ − 1)/(10²ˣ + 1) → 10²ˣ = (1+y)/(1−y) → x = (1/2)log₁₀((1+y)/(1−y)), so f⁻¹(x) = (1/2)log₁₀((1+x)/(1−x)).",
  "src": "paper"
 },
 {
  "id": "2022-38",
  "year": 2022,
  "n": 38,
  "subject": "math",
  "topic": "parabola",
  "q": "Coordinate of focus of the parabola 4y² + 12x − 20y + 67 = 0 is",
  "options": [
   "(−5/4, 17/4)",
   "(−17/2, 5/4)",
   "(−17/4, 5/2)",
   "(−5/2, 17/4)"
  ],
  "answer": 2,
  "sol": "4(y − 5/2)² = −12x − 42 → (y − 5/2)² = −3(x + 7/2); vertex (−7/2, 5/2), a = 3/4, opens left → focus (−7/2 − 3/4, 5/2) = (−17/4, 5/2).",
  "src": "paper"
 },
 {
  "id": "2022-39",
  "year": 2022,
  "n": 39,
  "subject": "math",
  "topic": "sequences-series",
  "q": "Which term of the series √5/3, √5/4, 1/√5, ………… is √5/13?",
  "options": [
   "12",
   "11",
   "10",
   "9"
  ],
  "answer": 1,
  "sol": "The terms are √5/3, √5/4, √5/5, …, √5/(n+2); √5/13 needs n + 2 = 13 → n = 11, the 11th term.",
  "src": "paper"
 },
 {
  "id": "2022-40",
  "year": 2022,
  "n": 40,
  "subject": "math",
  "topic": "differential-equations",
  "q": "A particle is at rest at the origin. It moves along the x-axis with an acceleration x − x², where x is the distance of the particle at time t. The particle next comes to rest after it has covered a distance",
  "options": [
   "1",
   "1/2",
   "3/2",
   "2"
  ],
  "answer": 2,
  "sol": "v dv/dx = x − x² with v(0) = 0 gives v²/2 = x²/2 − x³/3, so v² = x²(1 − 2x/3); the particle next comes to rest at x = 3/2.",
  "src": "paper"
 },
 {
  "id": "2022-41",
  "year": 2022,
  "n": 41,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The function f(x) = log(x + √(x² + 1)) is",
  "options": [
   "an even function",
   "an odd function",
   "a periodic function",
   "neither an even nor an odd function"
  ],
  "answer": 1,
  "sol": "f(−x) = log(√(x²+1) − x) = log(1/(√(x²+1) + x)) = −f(x), so f is an odd function.",
  "src": "paper"
 },
 {
  "id": "2022-42",
  "year": 2022,
  "n": 42,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The domain of the function f(x) = cos⁻¹x / [x] is",
  "options": [
   "[−1, 0) ∪ {1}",
   "[−1, 1]",
   "[−1, 1)",
   "None of the above"
  ],
  "answer": 0,
  "sol": "Need −1 ≤ x ≤ 1 for cos⁻¹x and [x] ≠ 0: [x] = −1 on [−1,0) and [x] = 1 only at x = 1, giving domain [−1,0) ∪ {1}.",
  "src": "paper"
 },
 {
  "id": "2022-43",
  "year": 2022,
  "n": 43,
  "subject": "math",
  "topic": "sets",
  "q": "A survey is done among a population of 200 people who like either tea or coffee. It is found that 60% of the population like tea and 72% of the population like coffee. Let x be the number of people who like both tea and coffee. Let m ≤ x ≤ n, then chose then correct option.",
  "options": [
   "n − m = 56",
   "n − m = 28",
   "n − m = 32",
   "n + m = 92"
  ],
  "answer": 0,
  "sol": "Tea = 120, coffee = 144 of 200; max x = min(120,144) = 120, min x = 120 + 144 − 200 = 64, so n − m = 120 − 64 = 56.",
  "src": "paper"
 },
 {
  "id": "2022-44",
  "year": 2022,
  "n": 44,
  "subject": "math",
  "topic": "trig-equations",
  "q": "The solutions of the equation 4cos²x + 6sin²x = 5 are",
  "options": [
   "x = nπ ± π/4",
   "x = nπ ± π/3",
   "x = nπ ± π/2",
   "x = nπ ± 2π/3"
  ],
  "answer": 0,
  "sol": "4cos²x + 6sin²x = 4 + 2sin²x = 5 → sin²x = 1/2 = sin²(π/4) → x = nπ ± π/4.",
  "src": "paper"
 },
 {
  "id": "2022-45",
  "year": 2022,
  "n": 45,
  "subject": "math",
  "topic": "continuity",
  "q": "f(x) = x + |x| is continuous for",
  "options": [
   "x ∈ (−∞, ∞)",
   "x ∈ (−∞, ∞) − {0}",
   "only x > 0",
   "No value of x"
  ],
  "answer": 0,
  "sol": "x and |x| are continuous everywhere, so their sum x + |x| is continuous for all x ∈ (−∞, ∞).",
  "src": "paper"
 },
 {
  "id": "2022-46",
  "year": 2022,
  "n": 46,
  "subject": "math",
  "topic": "statistics",
  "q": "The 10ᵗʰ and 50ᵗʰ percentiles of the observations 32, 49, 23, 29, 118 respectively are",
  "options": [
   "21, 32",
   "23, 32",
   "23, 33",
   "22, 31"
  ],
  "answer": 1,
  "sol": "Sorted: 23, 29, 32, 49, 118. P₁₀ position = 10×5/100 = 0.5 → 1st value 23; P₅₀ position = 50×5/100 = 2.5 → 3rd value 32.",
  "src": "paper"
 },
 {
  "id": "2022-47",
  "year": 2022,
  "n": 47,
  "subject": "math",
  "topic": "limits",
  "q": "For a ∈ R (the set of all real numbers), a ≠ −1, lim(n→∞) (1ᵃ + 2ᵃ + ... + nᵃ) / ((n + 1)ᵃ⁻¹[(na + 1) + (na + 2) + ... + (na + n)]) = 1/60. Then one of the values of a is",
  "options": [
   "5",
   "8",
   "−15/2",
   "−17/2"
  ],
  "answer": 3,
  "sol": "Σkᵃ ~ n^(a+1)/(a+1) and Σ(na+k) ~ n²(a + 1/2), so the limit = 1/((a+1)(a+1/2)) = 1/60 → (a+1)(2a+1) = 120 → 2a² + 3a − 119 = 0 → a = 7 or −17/2.",
  "src": "paper"
 },
 {
  "id": "2022-48",
  "year": 2022,
  "n": 48,
  "subject": "math",
  "topic": "ellipse",
  "q": "The eccentricity of an ellipse, with its centre at the origin is 1/3. If one of the directrices is x = 9, then the equation of ellipse is",
  "options": [
   "9x² + 8y² = 72",
   "8x² + 9y² = 72",
   "8x² + 7y² = 56",
   "7x² + 8y² = 56"
  ],
  "answer": 1,
  "sol": "a/e = 9 with e = 1/3 → a = 3; b² = a²(1−e²) = 9×8/9 = 8 → x²/9 + y²/8 = 1 → 8x² + 9y² = 72.",
  "src": "paper"
 },
 {
  "id": "2022-49",
  "year": 2022,
  "n": 49,
  "subject": "math",
  "topic": "ellipse",
  "q": "If the foci of the ellipse x²/25 + y²/b² = 1 and the hyperbola x²/144 − y²/81 = 1/25 are coincide, then the value of b² is",
  "options": [
   "25",
   "16",
   "64",
   "49"
  ],
  "answer": 1,
  "sol": "Hyperbola: x²/(144/25) − y²/(81/25) = 1 → c² = (144+81)/25 = 9; coinciding foci give 25 − b² = 9 → b² = 16.",
  "src": "paper"
 },
 {
  "id": "2022-50",
  "year": 2022,
  "n": 50,
  "subject": "math",
  "topic": "heights-distances",
  "q": "If the angle of elevation of the top of a hill from each of the vertices A, B and C of a horizontal is a, then the height of the hill is",
  "options": [
   "(1/2)b tan α sec B",
   "(1/2)b tan α cosec A",
   "(1/2)c tan α sin C",
   "(1/2)a tan α cosec A"
  ],
  "answer": 3,
  "sol": "Equal elevations from A, B, C put the foot of the hill at the circumcentre, at distance R = a/(2 sin A); h = R tan α = (1/2)a tan α cosec A.",
  "src": "paper"
 },
 {
  "id": "2022-51",
  "year": 2022,
  "n": 51,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Select the pair of words, which are related in the same way as the capitalized words are related to each other. Frugal : Extravagant",
  "options": [
   "Predecessor : Precursor",
   "Criticise : Advocate",
   "Teacher : Philanthropist",
   "Hermit : Philosopher"
  ],
  "answer": 1,
  "sol": "Frugal and extravagant are antonyms; similarly criticise and advocate are opposite in meaning.",
  "src": "paper"
 },
 {
  "id": "2022-52",
  "year": 2022,
  "n": 52,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "Fill in the blank : HEC, JGE, LIG, NKI, __________.",
  "options": [
   "PMK",
   "HGF",
   "KMP",
   "ONM"
  ],
  "answer": 0,
  "sol": "Each letter advances +2: H,J,L,N,P; E,G,I,K,M; C,E,G,I,K → PMK.",
  "src": "paper"
 },
 {
  "id": "2022-53",
  "year": 2022,
  "n": 53,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Replace the question mark with an appropriate image to complete the analogous pair.",
  "options": [
   "[Image: a dress/frock]",
   "[Image: a pair of scissors]",
   "[Image: a sewing needle]",
   "[Image: a needle with thread passed through it]"
  ],
  "answer": 3,
  "sol": "Paint is applied using a paintbrush; likewise thread is used with a needle that has thread passed through it — a threaded needle.",
  "src": "paper",
  "img": "/pyq/nimcet/2022/53.png"
 },
 {
  "id": "2022-54",
  "year": 2022,
  "n": 54,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "Deepak, Rahul, Manoj and Vinod are brothers. Who is the heaviest?\nI. Rahul is heavier than Deepak and Vinod, but lighter than Manoj.\nII. Deepak is lighter than Rahul and Manoj, but heavier than Vinod.",
  "options": [
   "Data in both the statements together are not sufficient.",
   "Statement II alone is sufficient, but statement I alone is not sufficient.",
   "Either I or II is sufficient.",
   "Statement I alone is sufficient, but statement II alone is not sufficient."
  ],
  "answer": 3,
  "sol": "From I: Manoj > Rahul > Deepak and Vinod, so Manoj is heaviest — I alone suffices; II leaves Manoj vs Rahul unresolved, so II alone is not sufficient.",
  "src": "paper"
 },
 {
  "id": "2022-55",
  "year": 2022,
  "n": 55,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Select the related word from the given alternatives.\nMELT : LIQUID : : FREEZE : ?",
  "options": [
   "PUSH",
   "CONDENSE",
   "ICE",
   "SOLID"
  ],
  "answer": 3,
  "sol": "Melting turns a substance into the liquid state; freezing turns it into the solid state — SOLID.",
  "src": "paper"
 },
 {
  "id": "2022-56",
  "year": 2022,
  "n": 56,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Identify the fifth number in the series : 122, 144, 166, 188, ?",
  "options": [
   "210",
   "310",
   "345",
   "234"
  ],
  "answer": 0,
  "sol": "Common difference +22: 122, 144, 166, 188, 188 + 22 = 210.",
  "src": "paper"
 },
 {
  "id": "2022-57",
  "year": 2022,
  "n": 57,
  "subject": "reasoning",
  "topic": "calendars",
  "q": "Today is Wednesday. What would be the day after 61 days?",
  "options": [
   "Sunday",
   "Monday",
   "Tuesday",
   "Saturday"
  ],
  "answer": 1,
  "sol": "61 = 7×8 + 5, so 5 odd days; Wednesday + 5 days = Monday.",
  "src": "paper"
 },
 {
  "id": "2022-58",
  "year": 2022,
  "n": 58,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "Fill in the blank : JAK, KBL, LCM, MDN, __________",
  "options": [
   "NEO",
   "OEP",
   "MEN",
   "PEQ"
  ],
  "answer": 0,
  "sol": "Each letter advances +1: J,K,L,M,N; A,B,C,D,E; K,L,M,N,O → NEO.",
  "src": "paper"
 },
 {
  "id": "2022-59",
  "year": 2022,
  "n": 59,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "DNN, FQQ, HTT, _______, LZZ",
  "options": [
   "JWW",
   "IWW",
   "JVV",
   "JXX"
  ],
  "answer": 0,
  "sol": "Each letter advances +2: D,F,H,J,L and N,Q,T,W,Z → JWW.",
  "src": "paper"
 },
 {
  "id": "2022-60",
  "year": 2022,
  "n": 60,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "In the following figure, find the total number of squares.",
  "options": [
   "24",
   "20",
   "36",
   "18"
  ],
  "answer": 0,
  "sol": "Axis-parallel squares: 8 (1×1) + 3 (2×2) = 11; the diagonals create 10 small tilted squares (centred on interior edge midpoints) and 3 large tilted squares (one per 2×2 block) = 13; total 11 + 13 = 24.",
  "src": "paper",
  "img": "/pyq/nimcet/2022/60.png"
 },
 {
  "id": "2022-61",
  "year": 2022,
  "n": 61,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Find the synonym that is most nearly similar in meaning to the word : DEBACLE",
  "options": [
   "Catastrophe",
   "Dandy",
   "Opulence",
   "Corker"
  ],
  "answer": 0,
  "sol": "Debacle means a sudden disastrous collapse or failure, i.e. a catastrophe; dandy, opulence and corker are unrelated.",
  "src": "paper"
 },
 {
  "id": "2022-62",
  "year": 2022,
  "n": 62,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "Looking at the portrait of a man, Manu said, “Her mother is the wife of my father’s son and I have no brother and sister.” Whose portrait was Manu looking at?",
  "options": [
   "His son",
   "His daughter",
   "His nephew",
   "His father"
  ],
  "answer": 0,
  "sol": "With no brothers or sisters, my fathers son is Manu himself, so the persons mother is Manus wife — the portrait is of Manus own son.",
  "src": "paper",
  "flag": "Stem prints Her mother and portrait of a man; with Her the person would be his daughter — keyed His son requires reading His mother."
 },
 {
  "id": "2022-63",
  "year": 2022,
  "n": 63,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Identify the sixth number in the series : 6, 11, 21, 36, 56, ?",
  "options": [
   "82",
   "21",
   "81",
   "52"
  ],
  "answer": 2,
  "sol": "Differences increase by 5: 5, 10, 15, 20, 25 → 56 + 25 = 81.",
  "src": "paper"
 },
 {
  "id": "2022-64",
  "year": 2022,
  "n": 64,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "U, V, W, X and T are sitting on a bench. T is sitting next to U, V is sitting next to W, W is not sitting with X who is on the left end of the bench. V is in the second position from the right. T is to the right of U and X. T and V are sitting together. In which position T is sitting?",
  "options": [
   "Between U and V",
   "Between X and W",
   "Between V and X",
   "Between U and W"
  ],
  "answer": 0,
  "sol": "X is at position 1 and V at 4 (second from right); T must sit next to both V and U and right of U, forcing X U T V W — T sits between U and V.",
  "src": "paper"
 },
 {
  "id": "2022-65",
  "year": 2022,
  "n": 65,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If in a certain language, KOLKOTA is coded as LPMLPUB, how is MUMBAI coded in that code?",
  "options": [
   "NVNBCJ",
   "OVNBBH",
   "NUNBCH",
   "NVNCBJ"
  ],
  "answer": 3,
  "sol": "Each letter is shifted +1 (K→L, O→P, L→M, …); MUMBAI → NVNCBJ.",
  "src": "paper"
 },
 {
  "id": "2022-66",
  "year": 2022,
  "n": 66,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Select the pair of words, which are related in the same way as the capitalized words are related to each other. BUTTERFLY : FREEDOM",
  "options": [
   "Frog : Water",
   "Self-reliant : Buoyant",
   "Horse : Speed",
   "Chicken : Rooster"
  ],
  "answer": 2,
  "sol": "A butterfly is a symbol of freedom; likewise a horse is a symbol of speed.",
  "src": "paper"
 },
 {
  "id": "2022-67",
  "year": 2022,
  "n": 67,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Which of the following diagrams correctly represents lions, elephants and animals?",
  "options": [
   "(a) One large circle containing two separate small circles inside it",
   "(b) Three circles in a row, each overlapping the next",
   "(c) Two overlapping circles with a smaller circle inside the left circle",
   "(d) Two overlapping circles plus a third separate circle"
  ],
  "answer": 0,
  "sol": "Lions and elephants are mutually disjoint classes, both wholly contained in animals — one large circle containing two separate small circles.",
  "src": "paper",
  "img": "/pyq/nimcet/2022/67.png"
 },
 {
  "id": "2022-68",
  "year": 2022,
  "n": 68,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Choose the word opposite in meaning to the given word : MITIGATE",
  "options": [
   "Abate",
   "Tranquilize",
   "Intensify",
   "Alleviate"
  ],
  "answer": 2,
  "sol": "Mitigate means to lessen or make less severe; its opposite is intensify (abate, tranquilize and alleviate are synonyms of mitigate).",
  "src": "paper"
 },
 {
  "id": "2022-69",
  "year": 2022,
  "n": 69,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Which of the following is to odd one from the given alternatives?",
  "options": [
   "Diving",
   "Driving",
   "Swimming",
   "Sailing"
  ],
  "answer": 1,
  "sol": "Diving, swimming and sailing are all water-based activities; driving is not — the odd one out.",
  "src": "paper"
 },
 {
  "id": "2022-70",
  "year": 2022,
  "n": 70,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Comprehension: In each question below are given two statements followed by two conclusion numbered I and II. You have to take the given two statements to be true even if they seem to be at variance from commonly known facts. Read the conclusion and then decide which of the following given conclusions logically follows from the two given statements, disregarding commonly known facts. Statements : No women teacher play. Some women teachers are athletes. Conclusions: I. Male athletes can play. II. Some athletes can play.",
  "options": [
   "Neither I nor II follows",
   "Only conclusions I follows",
   "Either I or II follows",
   "Only conclusions II follows"
  ],
  "answer": 0,
  "sol": "I introduces male athletes, about whom nothing is stated; II fails because the only athletes known to exist are women teachers, who cannot play — neither I nor II follows.",
  "src": "paper"
 },
 {
  "id": "2022-71",
  "year": 2022,
  "n": 71,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Comprehension: In each question below are given two statements followed by two conclusion numbered I and II. You have to take the given two statements to be true even if they seem to be at variance from commonly known facts. Read the conclusion and then decide which of the following given conclusions logically follows from the two given statements, disregarding commonly known facts. Statements : All mangoes are golden in colour. No golden-coloured things are cheap. Conclusions: I. All mangoes are cheap. II. Golden-coloured mangoes are not chap.",
  "options": [
   "Neither I or II follows",
   "Only conclusions II follows",
   "Only conclusions I follows",
   "Either I or II follows"
  ],
  "answer": 1,
  "sol": "All mangoes are golden and no golden-coloured thing is cheap → no mango is cheap, so I is false and II (golden-coloured mangoes are not chap, i.e. cheap) follows.",
  "src": "paper"
 },
 {
  "id": "2022-72",
  "year": 2022,
  "n": 72,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Comprehension: In each question below are given two statements followed by two conclusion numbered I and II. You have to take the given two statements to be true even if they seem to be at variance from commonly known facts. Read the conclusion and then decide which of the following given conclusions logically follows from the two given statements, disregarding commonly known facts. Statements : All young scientists are open-minded. No open-minded men are superstitious. Conclusions: I. No scientist is superstitious II. No young people are superstitious.",
  "options": [
   "Either I or II follows",
   "Neither I or II follows",
   "Only conclusions II follows",
   "Only conclusions I follows"
  ],
  "answer": 1,
  "sol": "Only young scientists are covered: no young scientist is superstitious, but nothing follows about all scientists (I) or all young people (II) — neither follows.",
  "src": "paper"
 },
 {
  "id": "2022-73",
  "year": 2022,
  "n": 73,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Six books are labelled A, B, C, D, E and F are placed side by side. Books B, C, E and F have green covers while others have yellow covers. Book A, B and D are new while the rest are old volumes. Book A, B and C are law reports while the rest are medical extracts. Which two books are old medical extracts and have green covers?",
  "options": [
   "B and C",
   "E and F",
   "C and F",
   "C and E"
  ],
  "answer": 1,
  "sol": "Old books: C, E, F; medical extracts: D, E, F; green covers: B, C, E, F — the intersection is E and F.",
  "src": "paper"
 },
 {
  "id": "2022-74",
  "year": 2022,
  "n": 74,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Find out the wrong number in the FOLLOWING series. 30, −5, −45, −90, −145, −195, −255.",
  "options": [
   "−145",
   "−255",
   "−5",
   "−195."
  ],
  "answer": 0,
  "sol": "Differences should be −35, −40, −45, −50, −55, −60: after −90 comes −140, not −145 (−140 − 55 = −195 and −195 − 60 = −255 check out).",
  "src": "paper"
 },
 {
  "id": "2022-75",
  "year": 2022,
  "n": 75,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Find out the wrong number in the FOLLOWING series. 2, 5, 10, 17, 26, 38, 50, 65",
  "options": [
   "26",
   "38",
   "65",
   "50"
  ],
  "answer": 1,
  "sol": "Pattern n² + 1: 2, 5, 10, 17, 26, 37, 50, 65 — 38 is wrong, it should be 37.",
  "src": "paper"
 },
 {
  "id": "2022-76",
  "year": 2022,
  "n": 76,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "The following questions are based on the pie-charts given below: Percentage-wise distribution of students studying in Arts and Commerce in seven different institutions Different institutions – A, B, C, D, E, F and G. Total number of students studying Arts = 3800. Arts percentage-wise distribution: A 15%, B 8%, C 17%, D 21%, E 14%, F 13%, G 12%. Total number of students studying commerce = 4200. Commerce percentage-wise distribution: A 12%, B 17%, C 15%, D 14%, E 18%, F 13%, G 11%. What is the total number of students studying Arts in Institutes A and G together?",
  "options": [
   "1206",
   "1226",
   "1026",
   "1126"
  ],
  "answer": 2,
  "sol": "Arts in A and G = (15% + 12%) of 3800 = 0.27×3800 = 1026.",
  "src": "paper"
 },
 {
  "id": "2022-77",
  "year": 2022,
  "n": 77,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "The following questions are based on the pie-charts given below: Percentage-wise distribution of students studying in Arts and Commerce in seven different institutions Different institutions – A, B, C, D, E, F and G. Total number of students studying Arts = 3800. Arts percentage-wise distribution: A 15%, B 8%, C 17%, D 21%, E 14%, F 13%, G 12%. Total number of students studying commerce = 4200. Commerce percentage-wise distribution: A 12%, B 17%, C 15%, D 14%, E 18%, F 13%, G 11%. How many students from Institute B study Arts and Commerce?",
  "options": [
   "1108",
   "1180",
   "1018",
   "1208"
  ],
  "answer": 2,
  "sol": "Institute B: Arts = 8% of 3800 = 304; Commerce = 17% of 4200 = 714; total = 304 + 714 = 1018.",
  "src": "paper"
 },
 {
  "id": "2022-78",
  "year": 2022,
  "n": 78,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "The following questions are based on the pie-charts given below: Percentage-wise distribution of students studying in Arts and Commerce in seven different institutions Different institutions – A, B, C, D, E, F and G. Total number of students studying Arts = 3800. Arts percentage-wise distribution: A 15%, B 8%, C 17%, D 21%, E 14%, F 13%, G 12%. Total number of students studying commerce = 4200. Commerce percentage-wise distribution: A 12%, B 17%, C 15%, D 14%, E 18%, F 13%, G 11%. The ratio of the number of students studying Arts to that studying Commerce in institute E is:",
  "options": [
   "27 : 14",
   "19 : 28",
   "19 : 27",
   "19 : 16"
  ],
  "answer": 2,
  "sol": "Arts E = 14%×3800 = 532; Commerce E = 18%×4200 = 756; 532 : 756 = 19 : 27 (dividing by 28).",
  "src": "paper"
 },
 {
  "id": "2022-79",
  "year": 2022,
  "n": 79,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "Statement: Many shops in the local market have extended their shops and occupied most part of the footpath in front of their shops. Cause of Action: I. The civic authority should immediately activate a task force to clear all the footpaths encroached by the shop owners. II. The civic authority should charge hefty penalty to the shop owners for occupying the footpath. III. The civic authority should setup a monitoring system so that encroachments do not recur in future.",
  "options": [
   "None follows",
   "II and III follows",
   "I and II follow",
   "All I, II and III follows"
  ],
  "answer": 3,
  "sol": "Clearing the encroachments (I), penalising the shop owners (II) and preventing recurrence via monitoring (III) are all practical, relevant courses of action — all I, II and III follow.",
  "src": "paper"
 },
 {
  "id": "2022-80",
  "year": 2022,
  "n": 80,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "Statement: There is a significant increase in the number of patients affected by some disease in a city. Cause of Action: I. Municipal corporation of the city should take immediate action. II. This problem should be raised in the UNESCO. III. Hospitals in the city should be equipped properly for the treatment of the patients.",
  "options": [
   "Only III follow",
   "All follow",
   "I and II follow",
   "I and III follow"
  ],
  "answer": 3,
  "sol": "Immediate municipal action (I) and properly equipping hospitals (III) directly address the rise in patients; raising it in UNESCO (II) is irrelevant — I and III follow.",
  "src": "paper"
 },
 {
  "id": "2022-81",
  "year": 2022,
  "n": 81,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Direction: Read the following information carefully and answer the questions. Five Dramas A, B, C, D and E have to be staged in 6 hour where 1 hour needs to be given per drama. 1. A break of 1 hour has to be taken in third or four hour. 2. Drama show cannot be started with A and cannot end in C. 3. D has to follow B immediately with no break in between. 4. A cannot be done immediately after D. 5. A has to precede E immediately with no break in between. Which hour is a break hour?",
  "options": [
   "5th",
   "2nd",
   "3rd",
   "4th"
  ],
  "answer": 2,
  "sol": "The intended schedule is B, D, break, C, A, E (BD and AE blocks intact, A not first, C not last, A not right after D), placing the break in the 3rd hour.",
  "src": "paper",
  "flag": "As printed, B D C break A E also satisfies every constraint (break in the 4th hour), so the break hour is not uniquely forced; the key assumes the 3rd."
 },
 {
  "id": "2022-82",
  "year": 2022,
  "n": 82,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Direction: Read the following information carefully and answer the questions. Five Dramas A, B, C, D and E have to be staged in 6 hour where 1 hour needs to be given per drama. 1. A break of 1 hour has to be taken in third or four hour. 2. Drama show cannot be started with A and cannot end in C. 3. D has to follow B immediately with no break in between. 4. A cannot be done immediately after D. 5. A has to precede E immediately with no break in between. Which is the drama to be staged first?",
  "options": [
   "A",
   "D",
   "B",
   "None of these"
  ],
  "answer": 2,
  "sol": "A cannot open the show and the BD block must stay together; the schedule B, D, break, C, A, E starts with B.",
  "src": "paper"
 },
 {
  "id": "2022-83",
  "year": 2022,
  "n": 83,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Direction: Read the following information carefully and answer the questions. Five Dramas A, B, C, D and E have to be staged in 6 hour where 1 hour needs to be given per drama. 1. A break of 1 hour has to be taken in third or four hour. 2. Drama show cannot be started with A and cannot end in C. 3. D has to follow B immediately with no break in between. 4. A cannot be done immediately after D. 5. A has to precede E immediately with no break in between. Which is the drama staged immediately after the break?",
  "options": [
   "A",
   "D",
   "B",
   "None of these"
  ],
  "answer": 3,
  "sol": "In B, D, break, C, A, E the drama staged immediately after the break is C, which is not among A, D, B — None of these.",
  "src": "paper"
 },
 {
  "id": "2022-84",
  "year": 2022,
  "n": 84,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Direction: Read the following information carefully and answer the questions. Five Dramas A, B, C, D and E have to be staged in 6 hour where 1 hour needs to be given per drama. 1. A break of 1 hour has to be taken in third or four hour. 2. Drama show cannot be started with A and cannot end in C. 3. D has to follow B immediately with no break in between. 4. A cannot be done immediately after D. 5. A has to precede E immediately with no break in between. Which drama is staged immediately after D?",
  "options": [
   "None of these",
   "E",
   "B",
   "C"
  ],
  "answer": 2,
  "sol": "In the schedule B, D, break, C, A, E, B is staged immediately before D (D has to follow B); the keyed B reverses this order.",
  "src": "paper",
  "flag": "Keyed B cannot be staged after D since D must immediately follow B; the intended answer is likely C (or None of these if the break counts)."
 },
 {
  "id": "2022-85",
  "year": 2022,
  "n": 85,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Direction: Read the following information carefully and answer the questions. Five Dramas A, B, C, D and E have to be staged in 6 hour where 1 hour needs to be given per drama. 1. A break of 1 hour has to be taken in third or four hour. 2. Drama show cannot be started with A and cannot end in C. 3. D has to follow B immediately with no break in between. 4. A cannot be done immediately after D. 5. A has to precede E immediately with no break in between. Which drama is staged immediately after E?",
  "options": [
   "C",
   "A",
   "E",
   "None of these"
  ],
  "answer": 3,
  "sol": "E is the last drama staged (B, D, break, C, A, E), so no drama follows it — None of these.",
  "src": "paper"
 },
 {
  "id": "2022-86",
  "year": 2022,
  "n": 86,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "A person’s present age two-fifth of the age of his mother. After 8 years, he will be one-half of the age of his mother. What is the present age of the mother?",
  "options": [
   "40",
   "60",
   "30",
   "50"
  ],
  "answer": 0,
  "sol": "Let the mothers age be m: (2m/5 + 8) = (m + 8)/2 → 4m/5 + 16 = m + 8 → m/5 = 8 → m = 40.",
  "src": "paper"
 },
 {
  "id": "2022-87",
  "year": 2022,
  "n": 87,
  "subject": "reasoning",
  "topic": "time-work",
  "q": "Running at the same constant rate, 6 identical machines can produce a total of 270 bottles per minute. At this rate, how many bottles could 10 such machines produce in 4 minutes?",
  "options": [
   "2700",
   "648",
   "10800",
   "1800"
  ],
  "answer": 3,
  "sol": "One machine produces 270/6 = 45 bottles/min; 10 machines in 4 minutes produce 45×10×4 = 1800 bottles.",
  "src": "paper"
 },
 {
  "id": "2022-88",
  "year": 2022,
  "n": 88,
  "subject": "reasoning",
  "topic": "clocks",
  "q": "At what time, in minutes, between 3 o’clock and 4 o’clock both the needles will coincide each other?",
  "options": [
   "5 1/11",
   "12 4/11",
   "13 4/11",
   "16 4/11"
  ],
  "answer": 2,
  "sol": "At 3:00 the minute hand is 15 minute-spaces behind the hour hand; it gains 55 spaces in 60 min, so they coincide at 15×60/55 = 180/11 = 16 4/11 min past 3.",
  "src": "paper",
  "flag": "Correct value is 16 4/11 (option D); the key marks 13 4/11 — apparent key error."
 },
 {
  "id": "2022-89",
  "year": 2022,
  "n": 89,
  "subject": "reasoning",
  "topic": "number-system-qa",
  "q": "The greatest number which on dividing 1657 and 2037 leaves remainders 6 and 5 respectively is",
  "options": [
   "127",
   "123",
   "235",
   "305"
  ],
  "answer": 0,
  "sol": "Required number = HCF(1657−6, 2037−5) = HCF(1651, 2032) = HCF(13×127, 16×127) = 127.",
  "src": "paper"
 },
 {
  "id": "2022-90",
  "year": 2022,
  "n": 90,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "1. A is the brother of B. 2. C is the father of A. 3. D is brother of E. 4. E is the daughter of B. Then, the uncle of D is?",
  "options": [
   "B",
   "C",
   "E",
   "A"
  ],
  "answer": 3,
  "sol": "E is Bs daughter and D is Es brother, so D is Bs son; A is Bs brother, hence A is the uncle of D.",
  "src": "paper"
 },
 {
  "id": "2022-91",
  "year": 2022,
  "n": 91,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "The Boolean expression AB + AB'+ A'C + AC is unaffected by the value of the Boolean variable",
  "options": [
   "C",
   "A",
   "B",
   "None of these"
  ],
  "answer": 2,
  "sol": "AB + AB′ + A′C + AC = A(B+B′) + C(A′+A) = A + C, which contains no B — the expression is unaffected by B.",
  "src": "paper"
 },
 {
  "id": "2022-92",
  "year": 2022,
  "n": 92,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Suppose the largest n bit number requires, ‘d’ digits in decimal representation. Which of the following relations between ‘n’ and ‘d’ approximately correct.",
  "options": [
   "d = 2ⁿ",
   "n = 2ᵈ",
   "d < n log₁₀ 2",
   "d > n log₁₀ 2"
  ],
  "answer": 2,
  "sol": "The largest n-bit number is 2ⁿ − 1 < 2ⁿ, so log₁₀(2ⁿ−1) < n log₁₀2; taking d ≈ log₁₀(2ⁿ−1) gives d < n log₁₀2.",
  "src": "paper",
  "flag": "Actual decimal digit count is d = ⌊n log₁₀2⌋ + 1 > n log₁₀2; the keyed inequality holds only if d is treated as log₁₀(2ⁿ−1)."
 },
 {
  "id": "2022-93",
  "year": 2022,
  "n": 93,
  "subject": "computer",
  "topic": "memory",
  "q": "FFFF will be the last memory location in a memory is size",
  "options": [
   "32 k",
   "16 k",
   "64 k",
   "1 k"
  ],
  "answer": 2,
  "sol": "FFFF₁₆ = 65535, so addresses 0 through FFFF span 65536 = 64K memory locations.",
  "src": "paper"
 },
 {
  "id": "2022-94",
  "year": 2022,
  "n": 94,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Which of the following is equivalent to the Boolean expression : (X + Y)·(X + Ȳ)·(X̄ + Y)",
  "options": [
   "XY",
   "ȲX",
   "X̄Y",
   "X̄Ȳ"
  ],
  "answer": 0,
  "sol": "(X+Y)(X+Ȳ) = X + YȲ = X; then X(X̄+Y) = XX̄ + XY = XY.",
  "src": "paper"
 },
 {
  "id": "2022-95",
  "year": 2022,
  "n": 95,
  "subject": "computer",
  "topic": "floating-point",
  "q": "‘Floating point representation’ is used to represent",
  "options": [
   "Integers",
   "Real numbers",
   "Boolean Values",
   "Whole numbers"
  ],
  "answer": 1,
  "sol": "Floating-point representation (mantissa and exponent) is used to represent real numbers, including fractional values.",
  "src": "paper"
 },
 {
  "id": "2022-96",
  "year": 2022,
  "n": 96,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "If a processor clock is rated as 2500 million cycles per second, then its clock period is",
  "options": [
   "2.50 × 10⁻¹⁰ sec",
   "4.00 × 10⁻¹⁰ sec",
   "1.00 × 10⁻¹⁰ sec",
   "None of these"
  ],
  "answer": 1,
  "sol": "T = 1/f = 1/(2500×10⁶) = 1/(2.5×10⁹) = 4.00 × 10⁻¹⁰ sec.",
  "src": "paper"
 },
 {
  "id": "2022-97",
  "year": 2022,
  "n": 97,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "The minimum number of NAND gates required for implementing of Boolean expression, AB + AB̄C + AB̄C̄ is",
  "options": [
   "1",
   "0",
   "2",
   "3"
  ],
  "answer": 1,
  "sol": "AB + AB̄C + AB̄C̄ = AB + AB̄(C+C̄) = A(B+B̄) = A — just a wire, so 0 NAND gates are needed.",
  "src": "paper"
 },
 {
  "id": "2022-98",
  "year": 2022,
  "n": 98,
  "subject": "computer",
  "topic": "complements",
  "q": "The maximum and minimum value represented in signed 16 bit 2’s complement representations are",
  "options": [
   "−16384 and 16383",
   "0 and 32767",
   "−32768 and 32767",
   "0 and 65535"
  ],
  "answer": 2,
  "sol": "n-bit 2s complement range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1; for n = 16: −32768 to 32767.",
  "src": "paper"
 },
 {
  "id": "2022-99",
  "year": 2022,
  "n": 99,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Write the simplified form of the Boolean expression (A + C)(AD + AD') + AC + C",
  "options": [
   "A + C'",
   "A + C",
   "A'+ C",
   "A + D"
  ],
  "answer": 1,
  "sol": "AD + AD′ = A, so (A+C)A + AC + C = A + AC + C = A + C.",
  "src": "paper"
 },
 {
  "id": "2022-100",
  "year": 2022,
  "n": 100,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "If a signal passing through a gate is inhibited by sending a low into one of the inputs, and the output is high, the gate is a(n):",
  "options": [
   "OR",
   "NOR",
   "NAND",
   "AND"
  ],
  "answer": 2,
  "sol": "A LOW input that inhibits the signal while forcing the output HIGH is NAND behaviour: any 0 input gives output 1.",
  "src": "paper"
 },
 {
  "id": "2022-101",
  "year": 2022,
  "n": 101,
  "subject": "english",
  "topic": "idioms",
  "q": "“Bite the bullet” means",
  "options": [
   "to stop a conflict",
   "to become mad",
   "to accept something that is difficult or unpleasant",
   "to analyse your faults"
  ],
  "answer": 2,
  "sol": "Bite the bullet means to accept or endure something difficult or unpleasant that cannot be avoided.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-102",
  "year": 2022,
  "n": 102,
  "subject": "english",
  "topic": "one-word",
  "q": "What can you call a person who leads an unconventional style or living?",
  "options": [
   "Cynic",
   "Bohemian",
   "Altruist",
   "Agnostic"
  ],
  "answer": 1,
  "sol": "A bohemian is a person who leads an unconventional, nonconformist style of living.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-103",
  "year": 2022,
  "n": 103,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Fill in the blanks with the correct option. Technical writing demands ________ use of language.",
  "options": [
   "Poetic",
   "Factual",
   "Figurative",
   "Dramatic"
  ],
  "answer": 1,
  "sol": "Technical writing must be precise and fact-based, so it demands factual use of language (not poetic, figurative or dramatic).",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-104",
  "year": 2022,
  "n": 104,
  "subject": "english",
  "topic": "sentence-improvement",
  "q": "The county cleared this path and paved it with packed gravel, so they have a peaceful place to hike and bike. Which of the following alternatives to the underlined portion would NOT be acceptable? (underlined portion: “path and paved”)",
  "options": [
   "path, paving",
   "path and then paved",
   "path before paving",
   "path paved"
  ],
  "answer": 3,
  "sol": "Path paved yields cleared this path paved it…, a run-on with no connector; the other three alternatives (path, paving / path and then paved / path before paving) are grammatical.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-105",
  "year": 2022,
  "n": 105,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Select the correct form of verb/subject verb agreement. The principal, along with his assistants, ________ the meeting.",
  "options": [
   "are attending",
   "attend",
   "is attending",
   "attending"
  ],
  "answer": 2,
  "sol": "Along with his assistants is parenthetical; the subject the principal is singular, so the verb is is attending.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-106",
  "year": 2022,
  "n": 106,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Select correct articles. He is ......... M.A. with PhD and teaches in ...... university.",
  "options": [
   "the, the",
   "an, the",
   "a, an",
   "a, the"
  ],
  "answer": 1,
  "sol": "M.A. begins with a vowel sound (em), so an M.A.; the specific institution takes the definite article — the university.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-107",
  "year": 2022,
  "n": 107,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Fill in the blank with the most appropriate option. Kedar ________ this project for a month and now he is about to join a new project.",
  "options": [
   "guides",
   "guided",
   "has been guiding",
   "guiding"
  ],
  "answer": 2,
  "sol": "An action continuing for a month up to the present takes the present perfect continuous: has been guiding.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-108",
  "year": 2022,
  "n": 108,
  "subject": "english",
  "topic": "comprehension",
  "q": "Comprehension: Read the following passage carefully and answer the questions: You might think you’ve experienced VR, and you might have been pretty impressed. Particularly, if you’re a gamer, there are some great experiences to be had out there (or rather, in there) today. But over the next few year, in VR as in all fields of technology, we’re going to see things that make what is cutting-edge today look like space Invaders. And although the games will be amazing, the effects of this transformation will be far broader, touching on our work, education, and social lives. Today’s most popular VR applications involve taking total control of user’s sense (sight and hearing, particularly) to create a totally immersive experience that places the user in a fully virtual environment that feels pretty realistic. Climb up something high and look down, and you’re likely to get a sense of vertigo. If you see an object moving quickly towards your head, you’ll feel an urge to duck out of the way. Very soon, VR creators will extend this sensory hijacking to our other facilities – for example, touch and smell – to deepen that sense of immersion. At the same time, the devices we use to visit these virtual worlds will become cheaper and lighter, removing the friction that can currently be a barrier. I believe extended reality (XR) – a term that covers virtual reality (VR), augmented reality (AR), and mixed reality (MR) – will be one of the most transformative tech trends of the next five years. It will be enabled and augmented by other tech trends, including super-fast networking, that will let us experience VR as a cloud service just like we currently consume music and movies. And artificial intelligence (AI) will provide us with more personalized virtual worlds to explore, even giving us realistic virtual characters to share our experiences with. The passage states all the following about VR applications except.",
  "options": [
   "Future AI will allow us to share our experiences with realistic virtual characters",
   "Vertigo is a major feature of all AI applications",
   "VR applications creates a virtual environment that feels pretty realistic",
   "VR applications takes control of the user’s senses"
  ],
  "answer": 1,
  "sol": "The passage links vertigo to VR experiences, not to AI applications; the other three statements are all stated in the passage.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-109",
  "year": 2022,
  "n": 109,
  "subject": "english",
  "topic": "idioms",
  "q": "Comprehension: Read the following passage carefully and answer the questions: You might think you’ve experienced VR, and you might have been pretty impressed. Particularly, if you’re a gamer, there are some great experiences to be had out there (or rather, in there) today. But over the next few year, in VR as in all fields of technology, we’re going to see things that make what is cutting-edge today look like space Invaders. And although the games will be amazing, the effects of this transformation will be far broader, touching on our work, education, and social lives. Today’s most popular VR applications involve taking total control of user’s sense (sight and hearing, particularly) to create a totally immersive experience that places the user in a fully virtual environment that feels pretty realistic. Climb up something high and look down, and you’re likely to get a sense of vertigo. If you see an object moving quickly towards your head, you’ll feel an urge to duck out of the way. Very soon, VR creators will extend this sensory hijacking to our other facilities – for example, touch and smell – to deepen that sense of immersion. At the same time, the devices we use to visit these virtual worlds will become cheaper and lighter, removing the friction that can currently be a barrier. I believe extended reality (XR) – a term that covers virtual reality (VR), augmented reality (AR), and mixed reality (MR) – will be one of the most transformative tech trends of the next five years. It will be enabled and augmented by other tech trends, including super-fast networking, that will let us experience VR as a cloud service just like we currently consume music and movies. And artificial intelligence (AI) will provide us with more personalized virtual worlds to explore, even giving us realistic virtual characters to share our experiences with. ‘Duck out of something’ means",
  "options": [
   "To avoid doing something",
   "To hit something hard",
   "To fall down",
   "To meet with an accident"
  ],
  "answer": 0,
  "sol": "Duck out of something means to avoid or escape doing something.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-110",
  "year": 2022,
  "n": 110,
  "subject": "english",
  "topic": "antonyms",
  "q": "Comprehension: Read the following passage carefully and answer the questions: You might think you’ve experienced VR, and you might have been pretty impressed. Particularly, if you’re a gamer, there are some great experiences to be had out there (or rather, in there) today. But over the next few year, in VR as in all fields of technology, we’re going to see things that make what is cutting-edge today look like space Invaders. And although the games will be amazing, the effects of this transformation will be far broader, touching on our work, education, and social lives. Today’s most popular VR applications involve taking total control of user’s sense (sight and hearing, particularly) to create a totally immersive experience that places the user in a fully virtual environment that feels pretty realistic. Climb up something high and look down, and you’re likely to get a sense of vertigo. If you see an object moving quickly towards your head, you’ll feel an urge to duck out of the way. Very soon, VR creators will extend this sensory hijacking to our other facilities – for example, touch and smell – to deepen that sense of immersion. At the same time, the devices we use to visit these virtual worlds will become cheaper and lighter, removing the friction that can currently be a barrier. I believe extended reality (XR) – a term that covers virtual reality (VR), augmented reality (AR), and mixed reality (MR) – will be one of the most transformative tech trends of the next five years. It will be enabled and augmented by other tech trends, including super-fast networking, that will let us experience VR as a cloud service just like we currently consume music and movies. And artificial intelligence (AI) will provide us with more personalized virtual worlds to explore, even giving us realistic virtual characters to share our experiences with. Select an antonym for the word ‘argument’ from the options given below:",
  "options": [
   "Aggrandize",
   "Curtail",
   "Inflate",
   "Reinforce"
  ],
  "answer": 1,
  "sol": "Curtail means to reduce or cut short, the opposite of increasing; aggrandize, inflate and reinforce all mean to increase or strengthen.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75,
  "flag": "Stem prints argument; the options fit an antonym of augment — curtail is the only word meaning reduce."
 },
 {
  "id": "2022-111",
  "year": 2022,
  "n": 111,
  "subject": "english",
  "topic": "error-spotting",
  "q": "Read the following sentence to find if there is any error in any part: If I were him / I would teach / him a lesson / No error",
  "options": [
   "him a lesson",
   "No error",
   "If I were him",
   "I would teach"
  ],
  "answer": 1,
  "sol": "If I were … I would teach is the correct subjunctive second-conditional form, and were him is accepted in modern usage — no error.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-112",
  "year": 2022,
  "n": 112,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Fill in the blanks with the correct preposition. Jugdish is waiting for me ________ the campus.",
  "options": [
   "On",
   "At",
   "In",
   "Out"
  ],
  "answer": 0,
  "sol": "On the campus is the standard collocation for being located within the campus grounds.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-113",
  "year": 2022,
  "n": 113,
  "subject": "english",
  "topic": "one-word",
  "q": "Select the word which means the same as the following: To read something carefully",
  "options": [
   "Presume",
   "Perverse",
   "Peruse",
   "Persiflage"
  ],
  "answer": 2,
  "sol": "Peruse means to read or examine something carefully and thoroughly.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-114",
  "year": 2022,
  "n": 114,
  "subject": "english",
  "topic": "sentence-improvement",
  "q": "Select the one which best expresses the same sentence in indirect/direct speech: He said, “I am glad to be here this evening.”",
  "options": [
   "He says he was glad to be here his evening",
   "He said he was glad to be here this evening.",
   "He said that he was glad to be there that evening",
   "He asked he is glad to be here this evening"
  ],
  "answer": 2,
  "sol": "In indirect speech: said → said that, am → was, here → there, this evening → that evening: He said that he was glad to be there that evening.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-115",
  "year": 2022,
  "n": 115,
  "subject": "english",
  "topic": "antonyms",
  "q": "Choose the antonym: BOLD",
  "options": [
   "Nervous",
   "Timid",
   "Fearful",
   "Coy"
  ],
  "answer": 1,
  "sol": "Bold means confident and courageous; its direct opposite is timid, lacking courage or confidence.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-116",
  "year": 2022,
  "n": 116,
  "subject": "english",
  "topic": "sentence-improvement",
  "q": "Which of the phrases given below should replace the phrase printed in bold to make the sentence grammatically correct. He is addicted to smoke.",
  "options": [
   "addicted with smoking",
   "addict of smoke",
   "used to smoke",
   "addicted to smoking"
  ],
  "answer": 3,
  "sol": "In addicted to, the to is a preposition and must be followed by a gerund: addicted to smoking.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-117",
  "year": 2022,
  "n": 117,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Choose the correct alternative with the correct choice given below each statement. You are to conform ________ the rules of the institute.",
  "options": [
   "with",
   "to",
   "on",
   "of"
  ],
  "answer": 1,
  "sol": "The verb conform takes the preposition to: conform to the rules of the institute.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-118",
  "year": 2022,
  "n": 118,
  "subject": "english",
  "topic": "synonyms",
  "q": "Choose the synonym. LIBERAL",
  "options": [
   "Generous",
   "Affectionate",
   "Sober",
   "Reactionary"
  ],
  "answer": 0,
  "sol": "Liberal means open-handed and generous in giving; affectionate, sober and reactionary do not match.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-119",
  "year": 2022,
  "n": 119,
  "subject": "english",
  "topic": "synonyms",
  "q": "Identify the word that is similar in meaning to the underlined word. Raghu make adulatory remarks about the waiter who served the food. (underlined word: adulatory)",
  "options": [
   "Complimentary",
   "Ironic",
   "Derogatory",
   "Slanderous"
  ],
  "answer": 0,
  "sol": "Adulatory means excessively praising or flattering, i.e. complimentary; ironic, derogatory and slanderous are opposites in tone.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2022-120",
  "year": 2022,
  "n": 120,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Fill in the blank. Neither Peter nor I ________ responsible for this blunder.",
  "options": [
   "am",
   "are",
   "is",
   "were"
  ],
  "answer": 0,
  "sol": "With neither…nor, the verb agrees with the nearer subject I → am responsible.",
  "src": "paper",
  "marks": 3,
  "neg": 0.75
 },
 {
  "id": "2023-1",
  "year": 2023,
  "n": 1,
  "subject": "math",
  "topic": "parabola",
  "q": "A circle touches the x–axis and also touches the circle with centre (0, 3) and radius 2. The locus of the centre of the circle is",
  "options": [
   "a circle",
   "an ellipse",
   "a parabola",
   "a hyperbola"
  ],
  "answer": 2,
  "sol": "Let the centre be (h, k); touching the x-axis gives radius |k|. External touch: √(h² + (k−3)²) = k + 2 → h² + k² − 6k + 9 = k² + 4k + 4 → h² = 10k − 5, a parabola.",
  "src": "paper"
 },
 {
  "id": "2023-2",
  "year": 2023,
  "n": 2,
  "subject": "math",
  "topic": "probability",
  "q": "A computer producing factory has only two plants T₁ and T₂. Plant T₁ produces 20% and plant T₂ produces 80% of total computers produced. 7% of computers produced in the factory turn out to be defective. It is known that P (computer turns out to be defective given that it is produced in plant T₁) = 10P (computer turns out to be defective given that it is produced in plant T₂), where P(E) denotes the probability of an event E. A computer produced in the factory is randomly selected and it does not turn out to be defective. Then the probability that it is produced in plant T₂ is",
  "options": [
   "36/73",
   "47/79",
   "78/93",
   "75/83"
  ],
  "answer": 2,
  "sol": "Let P(D|T₂) = p, so P(D|T₁) = 10p: 0.2(10p) + 0.8p = 0.07 → p = 0.025. P(T₂|not defective) = 0.8×0.975/0.93 = 0.78/0.93 = 78/93.",
  "src": "paper"
 },
 {
  "id": "2023-3",
  "year": 2023,
  "n": 3,
  "subject": "math",
  "topic": "statistics",
  "q": "The mean of 5 observation is 5 and their variance is 124. If three of the observations are 1, 2 and 6; then the mean deviation from the mean of the data is:",
  "options": [
   "2.5",
   "2.6",
   "2.8",
   "2.4"
  ],
  "answer": 2,
  "sol": "Σx = 25, so the other two observations sum to 16; Σx² = 5(12.4 + 25) = 187 gives a² + b² = 146, hence a, b = 5, 11. Mean deviation = (4 + 3 + 1 + 0 + 6)/5 = 2.8.",
  "src": "paper",
  "flag": "Variance printed as 124; the consistent value is 12.4, giving observations 1, 2, 5, 6, 11."
 },
 {
  "id": "2023-4",
  "year": 2023,
  "n": 4,
  "subject": "math",
  "topic": "properties-triangle",
  "q": "The perimeter of a ΔABC is 6 times the arithmetic mean of the sines of its angles. If the side a is 1, then the angle A is",
  "options": [
   "π/6",
   "π/3",
   "π/2",
   "π"
  ],
  "answer": 0,
  "sol": "a + b + c = 6×(sin A + sin B + sin C)/3 = 2Σsin; with a = 2R sin A this forces 2R = 2, R = 1. Then sin A = a/(2R) = 1/2 → A = π/6.",
  "src": "paper"
 },
 {
  "id": "2023-5",
  "year": 2023,
  "n": 5,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "In an examination of nine papers, a candidate has to pass in more papers than the number of papers in which he fails in order to be successful. The number of ways in which he can be unsuccessful is",
  "options": [
   "255",
   "256",
   "128",
   "9 × 8!"
  ],
  "answer": 1,
  "sol": "Unsuccessful means failing in at least 5 of the 9 papers: Σ C(9,k) for k = 5…9 = 2⁹/2 = 256.",
  "src": "paper"
 },
 {
  "id": "2023-6",
  "year": 2023,
  "n": 6,
  "subject": "math",
  "topic": "statistics",
  "q": "For a group of 100 candidates, the mean and standard deviation of scores were found to be 40 and 15 respectively. Later on, it was found that the scores 25 and 35 were misread as 52 and 53 respectively. Then the corrected mean and standard deviation corresponding to the corrected figures are",
  "options": [
   "39.9, 14.97",
   "39.5, 14",
   "39.55, 14.97",
   "40.19, 15.1"
  ],
  "answer": 2,
  "sol": "Corrected Σx = 4000 − 52 − 53 + 25 + 35 = 3955 → mean 39.55. Σx² = 100(15² + 40²) = 182500 → 178837 after correction; SD = √(1788.37 − 39.55²) ≈ 14.97.",
  "src": "paper"
 },
 {
  "id": "2023-7",
  "year": 2023,
  "n": 7,
  "subject": "math",
  "topic": "statistics",
  "q": "Consider the following frequency distribution table.\nClass interval | 10-20 | 20-30 | 30-40 | 40-50 | 50-60 | 60-70 | 70-80\nFrequency | 180 | f₁ | 34 | 180 | 136 | f₂ | 50\nIf the total frequency is 685 & median is 42.6 then the values of f₁ and f₂ are",
  "options": [
   "80, 25",
   "83, 22",
   "79, 26",
   "82, 23"
  ],
  "answer": 3,
  "sol": "f₁ + f₂ = 685 − 580 = 105. Median 42.6 lies in 40–50: 42.6 = 40 + (342.5 − 214 − f₁)×10/180 → f₁ ≈ 82, f₂ = 23.",
  "src": "paper"
 },
 {
  "id": "2023-8",
  "year": 2023,
  "n": 8,
  "subject": "math",
  "topic": "limits",
  "q": "If f(x) = lim(x→0) (6ˣ − 3ˣ − 2ˣ + 1)/(logₑ 9(1 − cos x)) is a real number then lim(x→0) f(x) =",
  "options": [
   "2",
   "3",
   "logₑ 2",
   "logₑ 3"
  ],
  "answer": 2,
  "sol": "6ˣ − 3ˣ − 2ˣ + 1 = (3ˣ − 1)(2ˣ − 1) ≈ x² ln3 ln2, and ln9·(1 − cos x) ≈ 2ln3·x²/2 = x²ln3, so the limit is ln 2.",
  "src": "paper"
 },
 {
  "id": "2023-9",
  "year": 2023,
  "n": 9,
  "subject": "math",
  "topic": "sequences-series",
  "q": "The sum of infinite terms of decreasing GP is equal to the greatest value of the function f(x) = x³ + 3x − 9 in the interval [−2, 3] and difference between the first two terms is f′(0). Then the common ratio of the GP is",
  "options": [
   "−2/3",
   "4/3",
   "+2/3",
   "−4/3"
  ],
  "answer": 2,
  "sol": "f′ = 3x² + 3 > 0, so max on [−2,3] is f(3) = 27 = a/(1−r); also a − ar = f′(0) = 3. Dividing: (1−r)² = 3/27 = 1/9 → r = 2/3 for the decreasing GP.",
  "src": "paper"
 },
 {
  "id": "2023-10",
  "year": 2023,
  "n": 10,
  "subject": "math",
  "topic": "definite-integration",
  "q": "The value of ∫ (from −π/3 to π/3) (x sin x)/(cos² x) dx is",
  "options": [
   "(1/3)(4π + 1)",
   "4π/3 − 2 log tan(5π/12)",
   "4π/3 + log tan(5π/12)",
   "4π/3 − log tan(5π/3)"
  ],
  "answer": 1,
  "sol": "Even integrand: 2∫₀^{π/3} x sin x/cos²x dx; by parts with v = sec x: 2[x sec x]₀^{π/3} − 2∫₀^{π/3} sec x dx = 4π/3 − 2ln(2+√3) = 4π/3 − 2log tan(5π/12), since tan 75° = 2 + √3.",
  "src": "paper"
 },
 {
  "id": "2023-11",
  "year": 2023,
  "n": 11,
  "subject": "math",
  "topic": "parabola",
  "q": "The equation of the tangent at any point of curve x = a cos 2t, y = 2√2a sin t with m as its slope is",
  "options": [
   "y = mx + a(m − 1/m)",
   "y = mx − a(m + 1/m)",
   "y = mx + a(a + 1/a)",
   "y = amx + a(m − 1/m)"
  ],
  "answer": 1,
  "sol": "sin t = y/(2√2a) and x = a(1 − 2sin²t) → y² = −4a(x − a). Tangent of slope m to this parabola: y = m(x − a) − a/m = mx − a(m + 1/m).",
  "src": "paper"
 },
 {
  "id": "2023-12",
  "year": 2023,
  "n": 12,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "If ∏(i=1 to n) tan(αᵢ) = 1 ∀ αᵢ ∈ [0, π/2] where i = 1, 2, 3, ……, n. Then maximum of value of ∏(i=1 to n) sin αᵢ.",
  "options": [
   "1/2ⁿ",
   "1/2^(n/2)",
   "1",
   "None of these"
  ],
  "answer": 1,
  "sol": "Πtan αᵢ = 1 → Πsin αᵢ = Πcos αᵢ, so (Πsin αᵢ)² = Π(sin αᵢ cos αᵢ) = Πsin 2αᵢ / 2ⁿ ≤ 1/2ⁿ → maximum of Πsin αᵢ is 1/2^(n/2), attained at all αᵢ = π/4.",
  "src": "paper"
 },
 {
  "id": "2023-13",
  "year": 2023,
  "n": 13,
  "subject": "math",
  "topic": "probability",
  "q": "A speaks truth in 60% and B speaks the truth in 50% cases. In what percentage of cases they are likely in contradict each other while narrating some incident is",
  "options": [
   "1/2",
   "1/4",
   "2/3",
   "1/3"
  ],
  "answer": 0,
  "sol": "Contradiction = P(A truthful, B lies) + P(A lies, B truthful) = 0.6×0.5 + 0.4×0.5 = 0.5 = 1/2.",
  "src": "paper"
 },
 {
  "id": "2023-14",
  "year": 2023,
  "n": 14,
  "subject": "math",
  "topic": "vectors",
  "q": "If a and b are vector in space, given by a = (î − 2ĵ)/√5 and b = (2î + ĵ + 3k̂)/√14, then the value of (2a + b)·[(a × b) × (a − 2b)] is",
  "options": [
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": 2,
  "sol": "a·b = (2 − 2)/√70 = 0 and both are unit vectors, so (a×b)×a = b and (a×b)×b = −a; hence (a×b)×(a − 2b) = b + 2a. Then (2a + b)·(2a + b) = 4 + 1 + 4a·b = 5.",
  "src": "paper"
 },
 {
  "id": "2023-15",
  "year": 2023,
  "n": 15,
  "subject": "math",
  "topic": "vectors",
  "q": "Let A = 2i + j − 2k and B = i + j, If C is a vector such that |C − A| = 3 and the angle between A × B and C is 30°, then [(A × B) × C] = 3 then the value of A⃗·C⃗ is equal to",
  "options": [
   "25/8",
   "2",
   "5",
   "1/8"
  ],
  "answer": 1,
  "sol": "A×B = (2, −2, 1) with |A×B| = 3; |(A×B)×C| = 3|C|sin30° = 3 → |C| = 2. |C − A|² = 9 → 4 + 9 − 2A·C = 9 → A·C = 2.",
  "src": "paper"
 },
 {
  "id": "2023-16",
  "year": 2023,
  "n": 16,
  "subject": "math",
  "topic": "sets",
  "q": "Let A and B be sets. A ∩ X = B ∩ X = ϕ and A ∪ X = B ∪ X for some set X, relation between A & B.",
  "options": [
   "A = B",
   "A ∪ B = X",
   "B = X",
   "A = X"
  ],
  "answer": 0,
  "sol": "A = A∩(A∪X) = A∩(B∪X) = (A∩B)∪(A∩X) = A∩B; similarly B = A∩B, hence A = B.",
  "src": "paper"
 },
 {
  "id": "2023-17",
  "year": 2023,
  "n": 17,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If a, b, c, d are in HP and arithmetic mean of ab, bc, cd is 9 then which of the following number is the value of ad?",
  "options": [
   "3",
   "9",
   "12",
   "4"
  ],
  "answer": 1,
  "sol": "Let the reciprocals be A, A+D, A+2D, A+3D (AP). Then ab + bc + cd = (1/D)(1/A − 1/(A+3D)) = 3/(A(A+3D)) = 3ad; given ab + bc + cd = 27 → ad = 9.",
  "src": "paper"
 },
 {
  "id": "2023-18",
  "year": 2023,
  "n": 18,
  "subject": "math",
  "topic": "hyperbola",
  "q": "Find foci of the equation x² + 2x − 4y² + 8y − 7 = 0",
  "options": [
   "(√5 ± 1, 1)",
   "(−1 ± √5, 1)",
   "(−1√5 ± 1)",
   "(1, −1 ± √5)"
  ],
  "answer": 1,
  "sol": "(x+1)² − 4(y−1)² = 4 → (x+1)²/4 − (y−1)²/1 = 1; c = √(4+1) = √5, so foci are (−1 ± √5, 1).",
  "src": "paper"
 },
 {
  "id": "2023-19",
  "year": 2023,
  "n": 19,
  "subject": "math",
  "topic": "parabola",
  "q": "The locus of the mid-point of all chords of the parabola y² = 4x which are drawn through its vertex is",
  "options": [
   "y² = 8x",
   "y² = 2x",
   "y² + 4y² = 16",
   "x² = 2y"
  ],
  "answer": 1,
  "sol": "A chord from the vertex (0,0) to (t², 2t) on y² = 4x has midpoint (t²/2, t); eliminating t gives y² = 2x.",
  "src": "paper"
 },
 {
  "id": "2023-20",
  "year": 2023,
  "n": 20,
  "subject": "math",
  "topic": "vectors",
  "q": "If a = î − k̂, b = xî + ĵ + (1 − x)k̂ and c = yî + xĵ + (1 + x − y)k̂, then [a b c] depends on",
  "options": [
   "Neither x nor y",
   "Only x",
   "Only y",
   "Both x and y"
  ],
  "answer": 0,
  "sol": "[a b c] = det[1 0 −1; x 1 1−x; y x 1+x−y] = (1 + x − y − x + x²) − (x² − y) = 1, independent of both x and y.",
  "src": "paper"
 },
 {
  "id": "2023-21",
  "year": 2023,
  "n": 21,
  "subject": "math",
  "topic": "vectors",
  "q": "If a⃗, b⃗ are unit vectors such that 2a⃗ + b⃗ = 3 then which of the following statement is true?",
  "options": [
   "a⃗ is parallel to b⃗",
   "a⃗ is perpendicular to b⃗",
   "a⃗ is perpendicular to 2a⃗ + b⃗",
   "b⃗ is parallel to 2a⃗ + b⃗"
  ],
  "answer": 0,
  "sol": "|2a + b|² = 9 → 4 + 1 + 4a·b = 9 → a·b = 1 = |a||b|, so the angle is 0 and a is parallel to b.",
  "src": "paper"
 },
 {
  "id": "2023-22",
  "year": 2023,
  "n": 22,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "∫f(x)dx = g(x) then ∫x⁵f(x³)dx",
  "options": [
   "(1/3)x³g(x³) − 3∫x⁴g(x³)dx + c",
   "(1/3)x³g(x³) − ∫x²g(x³)dx + c",
   "(1/3)x³g(x³) − ∫x³g(x³)dx + c",
   "None of these"
  ],
  "answer": 1,
  "sol": "Put t = x³: ∫x⁵f(x³)dx = (1/3)∫t f(t)dt = (1/3)[t g(t) − ∫g(t)dt] = (1/3)x³g(x³) − ∫x²g(x³)dx + c.",
  "src": "paper"
 },
 {
  "id": "2023-23",
  "year": 2023,
  "n": 23,
  "subject": "math",
  "topic": "limits",
  "q": "lim(x→1) (x⁴ − 1)/(x − 1) = lim(x→k) (x³ − k²)/(x² − k²) then find k",
  "options": [
   "8/3",
   "4/3",
   "2/3",
   "1"
  ],
  "answer": 0,
  "sol": "LHS = 4. RHS = lim(x→k)(x³ − k³)/(x² − k²) = 3k²/(2k) = 3k/2; setting 3k/2 = 4 gives k = 8/3.",
  "src": "paper",
  "flag": "Numerator printed as x³ − k²; the intended finite-limit form is x³ − k³."
 },
 {
  "id": "2023-24",
  "year": 2023,
  "n": 24,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The graph of function f(x) = logₑ(x³ + √(x⁶ + 1)) is symmetric about:",
  "options": [
   "x–axis",
   "y-axis",
   "origin",
   "y = x"
  ],
  "answer": 2,
  "sol": "f(−x) = ln(√(x⁶+1) − x³) = ln(1/(x³ + √(x⁶+1))) = −f(x), so f is odd and its graph is symmetric about the origin.",
  "src": "paper"
 },
 {
  "id": "2023-25",
  "year": 2023,
  "n": 25,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "If the equation |x² − 6x + 8| = a has four real solution then find the value of a?",
  "options": [
   "a ∈ 0",
   "a = 1",
   "a ∈ (0, 1)",
   "a ∈ [1, 2]"
  ],
  "answer": 2,
  "sol": "|x² − 6x + 8| = |(x−3)² − 1| has a W-shaped graph with local maximum 1 at x = 3; y = a cuts it in four points exactly when a ∈ (0, 1).",
  "src": "paper"
 },
 {
  "id": "2023-26",
  "year": 2023,
  "n": 26,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "Largest value of cos²θ − 6 sin θ cos θ + 3 sin²θ + 2",
  "options": [
   "4",
   "0",
   "4 + √10",
   "4 − √10"
  ],
  "answer": 2,
  "sol": "cos²θ − 6sinθcosθ + 3sin²θ + 2 = 4 − (cos 2θ + 3sin 2θ); since cos 2θ + 3sin 2θ ∈ [−√10, √10], the largest value is 4 + √10.",
  "src": "paper"
 },
 {
  "id": "2023-27",
  "year": 2023,
  "n": 27,
  "subject": "math",
  "topic": "probability",
  "q": "Given to events A and B such that odd in favour A are 2 : 1 and odd in favour of A ∪ B are 3 : 1. Consistent with this information the smallest and largest value for the probability of event B are given by",
  "options": [
   "1/12 ≤ P(B) ≤ 3/4",
   "1/3 ≤ P(B) ≤ 1/2",
   "1/6 ≤ P(B) ≤ 1/3",
   "None of these"
  ],
  "answer": 0,
  "sol": "P(A) = 2/3, P(A∪B) = 3/4. P(B) = P(A∪B) − P(A) + P(A∩B) = 1/12 + P(A∩B); smallest 1/12 (disjoint), largest 3/4 (A ⊆ B).",
  "src": "paper"
 },
 {
  "id": "2023-28",
  "year": 2023,
  "n": 28,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If A and B are square matrices such that B = −A⁻¹BA, then (A + B)² is",
  "options": [
   "0",
   "A² + B²",
   "A² + 2AB + B²",
   "A + B"
  ],
  "answer": 1,
  "sol": "B = −A⁻¹BA → AB = −BA → AB + BA = 0, so (A+B)² = A² + AB + BA + B² = A² + B².",
  "src": "paper"
 },
 {
  "id": "2023-29",
  "year": 2023,
  "n": 29,
  "subject": "math",
  "topic": "probability",
  "q": "A bag contain different kind of balls in which 5 yellow, 4 black & 3 green balls. If 3 balls are drawn at random then find the probability that no black ball is chosen",
  "options": [
   "14/55",
   "1/66",
   "2/9",
   "None of these"
  ],
  "answer": 0,
  "sol": "P(no black) = C(8,3)/C(12,3) = 56/220 = 14/55.",
  "src": "paper"
 },
 {
  "id": "2023-30",
  "year": 2023,
  "n": 30,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "Between any two real roots of the equation eˣ sin x = 1, the equation eˣ cos x = −1 has",
  "options": [
   "Atleast one root",
   "Exactly one root",
   "No root",
   "None of these"
  ],
  "answer": 0,
  "sol": "g(x) = e⁻ˣ − sin x vanishes at two roots of eˣsin x = 1; by Rolle’s theorem g′(x) = −e⁻ˣ − cos x = 0 between them, i.e. eˣcos x = −1 has at least one root there.",
  "src": "paper"
 },
 {
  "id": "2023-31",
  "year": 2023,
  "n": 31,
  "subject": "math",
  "topic": "relations-functions",
  "q": "If f(x) is a polynomial of degree 4, f(n) = n + 1 & f(0) = 25, then find f(5) = ?",
  "options": [
   "30",
   "20",
   "25",
   "None of these"
  ],
  "answer": 0,
  "sol": "f(x) = k(x−1)(x−2)(x−3)(x−4) + x + 1 since f(n) = n + 1 for n = 1…4; f(0) = 24k + 1 = 25 → k = 1. Then f(5) = 24 + 6 = 30.",
  "src": "paper"
 },
 {
  "id": "2023-32",
  "year": 2023,
  "n": 32,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "The maximum value of f(x) = (x − 1)²(x + 1)³ is equal to (2ᵖ3ᑫ)/3125 then the ordered pair of (p, q) will be",
  "options": [
   "(3, 7)",
   "(7, 3)",
   "(5, 5)",
   "(4, 4)"
  ],
  "answer": 1,
  "sol": "f′(x) = (x−1)(x+1)²(5x−1); the maximum occurs at x = 1/5: (−4/5)²(6/5)³ = 3456/3125 = 2⁷×3³/3125 → (p, q) = (7, 3).",
  "src": "paper"
 },
 {
  "id": "2023-33",
  "year": 2023,
  "n": 33,
  "subject": "math",
  "topic": "binomial-theorem",
  "q": "The coefficient of x⁵⁰ in the expression of (1 + x)¹⁰⁰⁰ + 2x(1 + x)⁹⁹⁹ + 3x²(1 + x)⁹⁹⁸ + …… + 1001x¹⁰⁰⁰",
  "options": [
   "¹⁰⁰⁵C₅₀",
   "¹⁰⁰⁵C₄₈",
   "¹⁰⁰²C₅₀",
   "¹⁰⁰²C₅₁"
  ],
  "answer": 2,
  "sol": "Using Σ xᵏ(1+x)ⁿ⁻ᵏ = (1+x)ⁿ⁺¹ − xⁿ⁺¹, shifting and subtracting the series gives S = (1+x)¹⁰⁰² − x¹⁰⁰² − 1002x¹⁰⁰¹, so the coefficient of x⁵⁰ is ¹⁰⁰²C₅₀.",
  "src": "paper"
 },
 {
  "id": "2023-34",
  "year": 2023,
  "n": 34,
  "subject": "math",
  "topic": "complex-numbers",
  "q": "If xₖ = cos(2πk/n) + i sin(2πk/n), then Σ(k=1 to n)(xₖ) = ?",
  "options": [
   "1",
   "−1",
   "0",
   "None of these"
  ],
  "answer": 2,
  "sol": "xₖ = e^{2πik/n} run through all n nth roots of unity, whose sum is 0 (coefficient of xⁿ⁻¹ in xⁿ − 1).",
  "src": "paper"
 },
 {
  "id": "2023-35",
  "year": 2023,
  "n": 35,
  "subject": "math",
  "topic": "continuity",
  "q": "Number of point of which f(x) is not differentiable f(x) = |cos x| + 3 in [−π, π]",
  "options": [
   "2",
   "3",
   "4",
   "None of these"
  ],
  "answer": 0,
  "sol": "|cos x| has corners where cos x = 0, i.e. x = ±π/2 in [−π, π] — 2 points of non-differentiability.",
  "src": "paper"
 },
 {
  "id": "2023-36",
  "year": 2023,
  "n": 36,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "If n₁ and n₂ are the number of real valued solutions x = |sin⁻¹x| & x = sin(x) respectively, then the value of n₂ − n₁ is",
  "options": [
   "1",
   "0",
   "2",
   "3"
  ],
  "answer": 0,
  "sol": "x = |sin⁻¹x| holds only at x = 0 (n₁ = 1) and x = sin x only at x = 0 (n₂ = 1), giving n₂ − n₁ = 0; the key marks 1.",
  "src": "paper",
  "flag": "Key inconsistent: both equations have the unique solution x = 0, so n₂ − n₁ = 0, not 1."
 },
 {
  "id": "2023-37",
  "year": 2023,
  "n": 37,
  "subject": "math",
  "topic": "straight-lines",
  "q": "Let a, b, c, d be no zero numbers. If the point of intersection of the line 4ax + 2ay + c = 0 & 5bx + 2by + d = 0 lies in the fourth quadrant and is equidistance from the two are then",
  "options": [
   "a + b + c + d = 0",
   "ad − bc = 0",
   "3bc − 2ad = 0",
   "3bc + 2ad = 0"
  ],
  "answer": 2,
  "sol": "Equidistant from both axes in the fourth quadrant → point (h, −h): 4ah − 2ah + c = 0 and 5bh − 2bh + d = 0 → h = −c/(2a) = −d/(3b) → 3bc − 2ad = 0.",
  "src": "paper"
 },
 {
  "id": "2023-38",
  "year": 2023,
  "n": 38,
  "subject": "math",
  "topic": "sets",
  "q": "The negation of ~S ∨ (~R ∧ S) is equivalent to",
  "options": [
   "S ∨ (R ∨ ~S)",
   "S ∧ ~R",
   "S ∧ R",
   "S ∧ (R ∧ ~S)"
  ],
  "answer": 2,
  "sol": "~(~S ∨ (~R ∧ S)) = S ∧ (R ∨ ~S) = (S ∧ R) ∨ (S ∧ ~S) = S ∧ R.",
  "src": "paper"
 },
 {
  "id": "2023-39",
  "year": 2023,
  "n": 39,
  "subject": "math",
  "topic": "parabola",
  "q": "A point P in the first quadrant, lies on y² = 4ax, a > 0, and keeps a distance of 5a units from its focus. Which of the following points lies on the locus of P?",
  "options": [
   "(1, 0)",
   "(1, 1)",
   "(0, 2)",
   "(2, 0)"
  ],
  "answer": 1,
  "sol": "Focal distance = x + a = 5a → x = 4a, y² = 16a² → y = 4a (first quadrant), so P = (4a, 4a) lies on y = x; among the options, (1, 1) lies on this locus.",
  "src": "paper"
 },
 {
  "id": "2023-40",
  "year": 2023,
  "n": 40,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "If ∫ x sin x sec³x dx = (1/2)[f(x)sec²x + g(x)(tan x/x)] + c then which of the following is true",
  "options": [
   "f(x) − g(x) = 0",
   "f(x)·g(x) = 0",
   "f(x) + g(x) = 0",
   "f(x) + g(x) = 1"
  ],
  "answer": 2,
  "sol": "∫x tan x sec²x dx = x·tan²x/2 − (1/2)∫tan²x dx = (1/2)(x sec²x − tan x); comparing, f(x) = x and g(x) = −x, so f(x) + g(x) = 0.",
  "src": "paper"
 },
 {
  "id": "2023-41",
  "year": 2023,
  "n": 41,
  "subject": "math",
  "topic": "vectors",
  "q": "θ = cos⁻¹(3/√20) is the angle between a⃗ = î − 2xĵ + 2yk̂ & b⃗ = xî + ĵ + yk̂ then possible values at (x, y) that lie on the locus",
  "options": [
   "(0, 1)",
   "(1, 0)",
   "(1, 1)",
   "(0, 0)"
  ],
  "answer": 0,
  "sol": "cos θ = (a·b)/(|a||b|) = (2y² − x)/√((1 + 4x² + 4y²)(1 + x² + y²)); the key selects (0, 1), where a = (1, 0, 2), b = (0, 1, 1) give cos θ = 2/√10.",
  "src": "paper",
  "flag": "(0,1) yields cos θ = 2/√10 ≈ 0.632, not 3/√20 ≈ 0.671; no listed option satisfies the given angle exactly."
 },
 {
  "id": "2023-42",
  "year": 2023,
  "n": 42,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Let R be reflexive relation on the finite set a having 10 elements and if m is the number of ordered pair in R, then",
  "options": [
   "m ≥ 10",
   "m = 100",
   "m = 10",
   "m ≤ 10"
  ],
  "answer": 0,
  "sol": "Reflexivity forces all 10 pairs (a, a) into R, so the number of ordered pairs m ≥ 10.",
  "src": "paper"
 },
 {
  "id": "2023-43",
  "year": 2023,
  "n": 43,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "If |x − 6| = |x² − 4x| − |x² − 5x + 6|, where x is a real variable",
  "options": [
   "x = (2, 5)",
   "x ∈ [2, 3] ∪ [6, ∞)",
   "R − [2, 6]",
   "None of these"
  ],
  "answer": 1,
  "sol": "Since x² − 4x = (x² − 5x + 6) + (x − 6), the equation says |A + B| = |A| + |B|, which needs AB ≥ 0: (x−2)(x−3)(x−6) ≥ 0 → x ∈ [2, 3] ∪ [6, ∞).",
  "src": "paper"
 },
 {
  "id": "2023-44",
  "year": 2023,
  "n": 44,
  "subject": "math",
  "topic": "straight-lines",
  "q": "The range of values of ϑ in the interval (0, π) such that the points (3, 2) and (cos θ, sin θ) lie on the same sides of the line x + y − 1 = 0, is",
  "options": [
   "(0, 3π/4)",
   "(0, π/2)",
   "(0, π/3)",
   "(0, π/4)"
  ],
  "answer": 1,
  "sol": "(3, 2) gives 3 + 2 − 1 = 4 > 0, so we need cos θ + sin θ − 1 > 0 → √2 sin(θ + π/4) > 1 → θ + π/4 ∈ (π/4, 3π/4) → θ ∈ (0, π/2).",
  "src": "paper"
 },
 {
  "id": "2023-45",
  "year": 2023,
  "n": 45,
  "subject": "math",
  "topic": "logarithms",
  "q": "Which of the following number is the coefficient of x¹⁰⁰ in the expansion of logₑ((1 + x)/(1 + x²)), |x| < 1?",
  "options": [
   "0.01",
   "0.02",
   "−0.03",
   "−0.01"
  ],
  "answer": 0,
  "sol": "ln(1+x) − ln(1+x²): the x¹⁰⁰ coefficient is −1/100 from ln(1+x) and +1/50 from −ln(1+x²) (its x¹⁰⁰ term is +x¹⁰⁰/50), total 0.01.",
  "src": "paper"
 },
 {
  "id": "2023-46",
  "year": 2023,
  "n": 46,
  "subject": "math",
  "topic": "relations-functions",
  "q": "A real valued function f is defined as f(x) = { −1, −2 ≤ x ≤ 0; x − 1, 0 ≤ x ≤ 2 }. Which of the following statement is FALSE?",
  "options": [
   "f(|x|) = |x| − 1, if 0 ≤ x ≤ 1",
   "|f(x)| = x − 1, if 1 ≤ x ≤ 2",
   "f(|x|) + |f(x)| = 1, if 0 ≤ x ≤ 1",
   "f(|x|) − |f(x)| = 0, if 1 ≤ x ≤ 2"
  ],
  "answer": 2,
  "sol": "For 0 ≤ x ≤ 1: f(|x|) = x − 1 and |f(x)| = 1 − x, so f(|x|) + |f(x)| = 0 ≠ 1 — statement (c) is FALSE; the other three statements verify directly.",
  "src": "paper"
 },
 {
  "id": "2023-47",
  "year": 2023,
  "n": 47,
  "subject": "math",
  "topic": "heights-distances",
  "q": "A line segment AB of length 10 meters is passing through the foot of the perpendicular of a pillar, which is standing at right angle to the ground. Tip of the pillar subtends angles tan⁻¹ 3 and tan⁻¹ 2 at A and B respectively. Which of the following choice represents the height of the pillar?",
  "options": [
   "10 meter",
   "8 meter",
   "12 meter",
   "15 meter"
  ],
  "answer": 2,
  "sol": "With height h, AF = h/3 and BF = h/2 (tan values 3 and 2); AF + BF = 10 → 5h/6 = 10 → h = 12 metres.",
  "src": "paper"
 },
 {
  "id": "2023-48",
  "year": 2023,
  "n": 48,
  "subject": "math",
  "topic": "vectors",
  "q": "If a vector having magnitude of 5 units, makes equal angle with each of the three mutually perpendicular axes, then the sum of the magnitude of the projections on each of the axis is",
  "options": [
   "15/3 unit",
   "5√3 unit",
   "15√3/2 units",
   "None of these"
  ],
  "answer": 1,
  "sol": "Equal angles with the axes give each direction cosine = 1/√3; each projection = 5/√3, so the sum = 15/√3 = 5√3 units.",
  "src": "paper"
 },
 {
  "id": "2023-49",
  "year": 2023,
  "n": 49,
  "subject": "math",
  "topic": "probability",
  "q": "Bag I contains 3 red, 4 black and 3 white balls and Bag II contains 2 red, 5 black and 2 white balls. One balls is transferred from Bag I to Bag II and then a ball is drawn from Bag II. The ball so drawn is found to be black in colour. Then the probability, that the transferred is red, is:",
  "options": [
   "4/9",
   "5/18",
   "1/6",
   "3/10"
  ],
  "answer": 1,
  "sol": "P(black drawn) = (3/10)(5/10) + (4/10)(6/10) + (3/10)(5/10) = 54/100; by Bayes, P(red transferred | black) = (15/100)/(54/100) = 5/18.",
  "src": "paper"
 },
 {
  "id": "2023-50",
  "year": 2023,
  "n": 50,
  "subject": "math",
  "topic": "limits",
  "q": "Let f(x) = (x² − 1)/(|x| − 1). Then the value of lim(x→−1) f(x) is",
  "options": [
   "−1",
   "1",
   "2",
   "3"
  ],
  "answer": 2,
  "sol": "Near x = −1, |x| = −x, so f(x) = (x−1)(x+1)/(−(x+1)) = 1 − x → limit = 2.",
  "src": "paper"
 },
 {
  "id": "2023-51",
  "year": 2023,
  "n": 51,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Complete the series: 3, 10, 24, 45, 73, ......",
  "options": [
   "69",
   "91",
   "108",
   "121"
  ],
  "answer": 2,
  "sol": "Differences are 7, 14, 21, 28 (increasing by 7); next difference 35 → 73 + 35 = 108.",
  "src": "paper"
 },
 {
  "id": "2023-52",
  "year": 2023,
  "n": 52,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "Pointing towards a person in the photograph, Anjali said, “He is the only son of the father of my sister’s brother”. How is that person related to Anjali?",
  "options": [
   "father",
   "mother",
   "cousing",
   "None of these"
  ],
  "answer": 3,
  "sol": "Sister’s brother = Anjali’s brother; his father = Anjali’s father; the father’s only son = Anjali’s brother — not father, mother or cousin, so None of these.",
  "src": "paper"
 },
 {
  "id": "2023-53",
  "year": 2023,
  "n": 53,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Book : Publisher : : Film : ?",
  "options": [
   "Director",
   "Producer",
   "Editor",
   "Writer"
  ],
  "answer": 1,
  "sol": "A book is brought out by its publisher; likewise a film is financed and brought out by its producer.",
  "src": "paper"
 },
 {
  "id": "2023-54",
  "year": 2023,
  "n": 54,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "A sum of money distributed among four person P, Q, R, S in ratio 2 : 5 : 4 : 3. If Q get Rs. 2000 more than S, then what will be the total amount",
  "options": [
   "18000",
   "16000",
   "14000",
   "15000"
  ],
  "answer": 2,
  "sol": "Q − S = (5 − 3) = 2 parts = Rs. 2000 → 1 part = 1000; total = (2 + 5 + 4 + 3)×1000 = Rs. 14000.",
  "src": "paper"
 },
 {
  "id": "2023-55",
  "year": 2023,
  "n": 55,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "P, Q, R, S, T, U, V, W are sitting around a table in the same order, for group discussion at equal distances. Their position are clockwise. If V sit in north, then what will be the position of ‘S’",
  "options": [
   "East",
   "South",
   "South – East",
   "South – West"
  ],
  "answer": 3,
  "sol": "Eight seats are 45° apart; S is 5 places clockwise from V (V→W→P→Q→R→S), i.e. 225° clockwise from North → South-West.",
  "src": "paper"
 },
 {
  "id": "2023-56",
  "year": 2023,
  "n": 56,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If yellow is called white, white is called black, black is called green, green is called pink, pink is called blue and blue is called water, what is the colour of sky.",
  "options": [
   "Black",
   "Water",
   "White",
   "Blue"
  ],
  "answer": 1,
  "sol": "The sky is blue, and blue is called water, so the colour of the sky is water.",
  "src": "paper"
 },
 {
  "id": "2023-57",
  "year": 2023,
  "n": 57,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "Which of the following can be formed from “RECCOMMENDATION” word letters",
  "options": [
   "MEDIATE",
   "COMMUNICATE",
   "MEDICINE",
   "REMAINDER"
  ],
  "answer": 0,
  "sol": "RECCOMMENDATION supplies M, E, D, I, A, T, E for MEDIATE; COMMUNICATE needs U, MEDICINE needs two I’s, REMAINDER needs two R’s — none available.",
  "src": "paper"
 },
 {
  "id": "2023-58",
  "year": 2023,
  "n": 58,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "How many meaningful words can be formed with the first, the third, the seventh and the ninth letters of the word SEPERATION using each letter only once in each word?",
  "options": [
   "3",
   "4",
   "more than 4",
   "2"
  ],
  "answer": 2,
  "sol": "Letters 1, 3, 7, 9 of SEPERATION are S, P, T, O, which form STOP, SPOT, TOPS, POTS, OPTS, POST — more than 4 meaningful words.",
  "src": "paper"
 },
 {
  "id": "2023-59",
  "year": 2023,
  "n": 59,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Find a number from the given options which best completes the series: 39, 416, 525, ........., 749, 864",
  "options": [
   "439",
   "436",
   "636",
   "644"
  ],
  "answer": 2,
  "sol": "Each term is n followed by n²: 3|9, 4|16, 5|25, 6|36, 7|49, 8|64 → the missing term is 636.",
  "src": "paper"
 },
 {
  "id": "2023-60",
  "year": 2023,
  "n": 60,
  "subject": "reasoning",
  "topic": "time-work",
  "q": "A can do a piece of work in 10 days and B can do a work in 20 days after 4 days B left and C joins then A and C to work together in 2 days. In how many days C alone do the work",
  "options": [
   "12 days",
   "15 days",
   "10 days",
   "20 days"
  ],
  "answer": 2,
  "sol": "A and B together do 4(1/10 + 1/20) = 3/5 in 4 days; the remaining 2/5 is done by A and C in 2 days → A+C rate = 1/5, so C = 1/5 − 1/10 = 1/10 → C alone takes 10 days.",
  "src": "paper"
 },
 {
  "id": "2023-61",
  "year": 2023,
  "n": 61,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "Thirty-six vehicles are parked in a parking lot in a single row. After the first car, there is one scooter. After the second car, there are two scooters. After the third car, there are three scooters and so on. Work out the number of scooter in the second half row.",
  "options": [
   "15",
   "17",
   "12",
   "10"
  ],
  "answer": 0,
  "sol": "Cars sit at positions 1, 3, 6, 10, 15, 21, 28, 36 (the k-th car is followed by k scooters). Scooters in positions 19–36 are 19, 20; 22–27; 29–35 → 2 + 6 + 7 = 15.",
  "src": "paper"
 },
 {
  "id": "2023-62",
  "year": 2023,
  "n": 62,
  "subject": "reasoning",
  "topic": "direction-sense",
  "q": "Deepa moved a distance of 75 metre towards the north. She then turned left and walking for about 25 meter, turned left again and waked 80 meters. Finally, she turned to the right at an angle of 45°. In which direction was she moving finally?",
  "options": [
   "North – East",
   "North – West",
   "South – East",
   "South – West"
  ],
  "answer": 3,
  "sol": "North 75 m, left → West 25 m, left → South 80 m; a 45° right turn from South points South-West.",
  "src": "paper"
 },
 {
  "id": "2023-63",
  "year": 2023,
  "n": 63,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "A 30 litres mixture of milk and water 10% water. How much milk should be added so that the percentage of water in the mixture in the mixture comes down to 2%?",
  "options": [
   "120",
   "80",
   "90",
   "60"
  ],
  "answer": 0,
  "sol": "Water stays 3 L: 3/(30 + x) = 2/100 → 30 + x = 150 → x = 120 litres of milk.",
  "src": "paper"
 },
 {
  "id": "2023-64",
  "year": 2023,
  "n": 64,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "Rakesh says to Mahesh – “I am as old as you were when I was one-third as you are”. If the sum of their ages is 60 year, find the present age of the Mahesh (in years).",
  "options": [
   "45",
   "36",
   "30",
   "24"
  ],
  "answer": 1,
  "sol": "When Rakesh was M/3 (R − M/3 years ago), Mahesh was M − (R − M/3); so R = M − R + M/3 → R = 2M/3. With R + M = 60 → M = 36 years.",
  "src": "paper"
 },
 {
  "id": "2023-65",
  "year": 2023,
  "n": 65,
  "subject": "reasoning",
  "topic": "interest",
  "q": "Hari invested an amount at a certain rate of interest on simple interest and he got 60% more amount after 8 years. If he invest Rs. 9600 at the same rate of interest on simple interest then find total interest he would get after four years.",
  "options": [
   "Rs. 2520",
   "Rs. 2260",
   "Rs. 2880",
   "Rs. 2160"
  ],
  "answer": 2,
  "sol": "60% interest over 8 years → r = 7.5% per annum; SI on Rs. 9600 for 4 years = 9600×7.5×4/100 = Rs. 2880.",
  "src": "paper"
 },
 {
  "id": "2023-66",
  "year": 2023,
  "n": 66,
  "subject": "reasoning",
  "topic": "profit-loss",
  "q": "Ritu purchased 20 dozen of Banana at the rate of Rs. 375 per dozen. She sold each one of them at the rate of Rs. 33. What was the percentage profit.",
  "options": [
   "12.3%",
   "5.6%",
   "6.5%",
   "10%"
  ],
  "answer": 1,
  "sol": "CP per banana = 375/12 = Rs. 31.25, SP = Rs. 33 → profit % = 1.75/31.25 × 100 = 5.6%.",
  "src": "paper"
 },
 {
  "id": "2023-67",
  "year": 2023,
  "n": 67,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "A university is offering elective courses in Mathematics, Economics and Sociology. Each of its 100 undergraduate students has to opt for at least one of these electives. Course enrollment data showed that 47 students enrolled for Mathematics, 47 students enrolled for Economics and 57 students enrolled for Sociology. If 7 students enrolled for all three courses, how many students enrolled for exactly one course?",
  "options": [
   "60",
   "56",
   "58",
   "Cann’t say"
  ],
  "answer": 1,
  "sol": "47 + 47 + 57 = 151 = 100 + (exactly two) + 2×7 → exactly two = 37; exactly one = 100 − 37 − 7 = 56.",
  "src": "paper"
 },
 {
  "id": "2023-68",
  "year": 2023,
  "n": 68,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "Yamini has atleast two sister younger than her, Rakhi, Pooja, Yamini and Sweta are four sister. Pooja is younger than Rakhi who is not oldest. Sweta is older than Pooja but younger than rakhi, then who is oldest among them?",
  "options": [
   "Sweta",
   "Yamini",
   "Pooja",
   "Rakhi"
  ],
  "answer": 1,
  "sol": "Rakhi > Sweta > Pooja in age and Rakhi is not the oldest, so Yamini is the oldest (consistent with Yamini having at least two younger sisters).",
  "src": "paper"
 },
 {
  "id": "2023-69",
  "year": 2023,
  "n": 69,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Statements:\nStatement I: At most teachers are boys.\nStatement II: Some boys are students.\nConclusion:\nI. Some teacher are students.\nII. Some students are boys.",
  "options": [
   "Neither I or II follows",
   "Neither I nor II follows",
   "Only II follows",
   "Only I follows"
  ],
  "answer": 3,
  "sol": "Statement II converts to Some students are boys (conclusion II), while At most teachers are boys gives no definite teacher–student link, so I does not follow; the key marks option (d) Only I follows.",
  "src": "paper",
  "flag": "Key inconsistent: standard syllogism rules give Only II follows, not Only I follows."
 },
 {
  "id": "2023-70",
  "year": 2023,
  "n": 70,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Identify the next two numbers in the following sequence: 17, 20, 9, 12, 5, 6, 3, 2, ?, ?",
  "options": [
   "(0, 2)",
   "(1, 2)",
   "(2, 0)",
   "(2, 1)"
  ],
  "answer": 2,
  "sol": "First elements 17, 9, 5, 3 decrease by 8, 4, 2, 1 → next 2; second elements 20, 12, 6, 2 decrease by 8, 6, 4, 2 → next 0; the pair is (2, 0).",
  "src": "paper"
 },
 {
  "id": "2023-71",
  "year": 2023,
  "n": 71,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Study the diagram and answer the question that follows:",
  "options": [
   "16",
   "31",
   "15",
   "61"
  ],
  "answer": 0,
  "sol": "From the Venn diagram, the region inside both Girl and Player but outside Coach carries the count 16, which is the keyed answer.",
  "src": "paper",
  "img": "/pyq/nimcet/2023/71.png",
  "flag": "Stem is truncated (no actual query printed); keyed 16 matches the Girl∩Player-only region."
 },
 {
  "id": "2023-72",
  "year": 2023,
  "n": 72,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "Three persons A, B and C are standing in queue. There are five persons between A and B and eight persons between B and C. If there are three persons ahead of C and 21 behind A, then what could be the minimum number of persons in the queue?",
  "options": [
   "40",
   "27",
   "28",
   "41"
  ],
  "answer": 2,
  "sol": "Minimum queue orders C, A, B: C at position 4 (3 ahead), A at 7, B at 13 (5 between A and B, 8 between B and C); 21 behind A → total 7 + 21 = 28.",
  "src": "paper"
 },
 {
  "id": "2023-73",
  "year": 2023,
  "n": 73,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "Hemant deposits 10% of his salary in PF. He saves 30% of remaining salary. The ratio of his expenses on medicine and groceries is 3 : 4 of remaining salary after saving. If his expenses in medicine was Rs. 2700, then find his monthly salary.",
  "options": [
   "Rs. 30,000",
   "Rs. 20,000",
   "Rs. 10,000",
   "Rs. 15,000"
  ],
  "answer": 2,
  "sol": "After PF, 90% remains; saving 30% of that leaves 63%; medicine = (3/7)×63% = 27% of salary = 2700 → salary Rs. 10,000.",
  "src": "paper"
 },
 {
  "id": "2023-74",
  "year": 2023,
  "n": 74,
  "subject": "reasoning",
  "topic": "time-speed-distance",
  "q": "Rajdhani Train running at a speed of 54 km/hr crosses a platform of length same as that of the train in 36 sec. If a Duranto train, which is 230 meters long crosses the same platform in 25 sec, then find speed of Duranto train (in km/hr)?",
  "options": [
   "54 km/h",
   "72 km/h",
   "84 km/h",
   "90 km/hr"
  ],
  "answer": 1,
  "sol": "Rajdhani: 15 m/s × 36 s = 540 m = 2L → train = platform = 270 m. Duranto covers 230 + 270 = 500 m in 25 s → 20 m/s = 72 km/h.",
  "src": "paper"
 },
 {
  "id": "2023-75",
  "year": 2023,
  "n": 75,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If 20 − 10 means 200, 8 ÷ 4 mean 12, 6 × 2 means 4 then [(100 − 10) × (1000 ÷ 1000)] + (100 × 10) =",
  "options": [
   "20",
   "0",
   "1090",
   "None of these"
  ],
  "answer": 1,
  "sol": "The symbols mean − → ×, ÷ → +, × → −: [(100×10) − (1000+1000)] + (100−10) = 1000 − 2000 + 90 = −910; the key marks 0.",
  "src": "paper",
  "flag": "Strict substitution gives −910; keyed 0 requires reading the last term (100×10) as 1000."
 },
 {
  "id": "2023-76",
  "year": 2023,
  "n": 76,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If DENMARK in coded on FCPKCPM Then code SINGAPORE of which option.",
  "options": [
   "UGPECNQPG",
   "UGPFCNRPG",
   "UGPEDNQTC",
   "UGPECNQTC"
  ],
  "answer": 0,
  "sol": "Alternating +2, −2 letter shifts (D→F, E→C, N→P, M→K, A→C, R→P, K→M); SINGAPORE → U,G,P,E,C,N,Q,P,G = UGPECNQPG.",
  "src": "paper"
 },
 {
  "id": "2023-77",
  "year": 2023,
  "n": 77,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "In the given word “LAVISHLY” if all the consonants replaced with its previous letter and all the vowels replaced with its next letter after that remove all the repeated letter and arranged them in alphabetical order then, which of the following letters is 3rd from the left end",
  "options": [
   "R",
   "U",
   "J",
   "G"
  ],
  "answer": 2,
  "sol": "Consonants go one letter back, vowels one forward: LAVISHLY → K,B,U,J,R,G,K,X; dropping repeats and sorting: B,G,J,K,R,U,X — 3rd from the left is J.",
  "src": "paper"
 },
 {
  "id": "2023-78",
  "year": 2023,
  "n": 78,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "In the half yearly exam only 60% of the student were passes. Out of these (passed in half-yearly) only 70% students are passed in annual exam, out of remaining students (who fail in half-yearly exam) 80% passed in annual exam. What percent of the students passed the annual exam?",
  "options": [
   "76%",
   "72%",
   "74%",
   "65%"
  ],
  "answer": 2,
  "sol": "Passed annual = 60%×70% + 40%×80% = 42% + 32% = 74%.",
  "src": "paper"
 },
 {
  "id": "2023-79",
  "year": 2023,
  "n": 79,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "Arrange in correct order\n(1) Database (2) Analysis (3) Survery (4) Policy formation (5) Interpreration",
  "options": [
   "2, 1, 5, 3, 4",
   "5, 4, 3, 1, 2",
   "3, 1, 2, 4, 5",
   "3, 1, 2, 5, 4"
  ],
  "answer": 3,
  "sol": "Logical sequence: Survey (3) → Database (1) → Analysis (2) → Interpretation (5) → Policy formation (4).",
  "src": "paper"
 },
 {
  "id": "2023-80",
  "year": 2023,
  "n": 80,
  "subject": "reasoning",
  "topic": "direction-sense",
  "q": "Two friends A and B were standing at the diagonally opposite corners of a rectangular plot whose perimeter is 100m. A first walked x meters along the length of the plot towards East and then y meters towards the South. B walked x meters along the breadth towards North and then y meters towards West. At the end of their walks, A and B were standing at the diagonally opposite corners of a smaller rectangular plot whose perimeter is 40m. How much distance did A walk?",
  "options": [
   "15",
   "40",
   "25",
   "50"
  ],
  "answer": 0,
  "sol": "L + B = 50; the smaller rectangle has sides L − (x+y) and B − (x+y), so 50 − 2(x+y) = 20 → x + y = 15 m, the distance A walked.",
  "src": "paper"
 },
 {
  "id": "2023-81",
  "year": 2023,
  "n": 81,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "On Monday, Akash run 4 km less than the distance he ran on Tuesday. Sanjay, who ran the same distance on Monday and Tuesday, ran 5 km more on Tuesday than the distance Akash ran on Monday. Find the difference between the distance covered by Akash and Sanjay over the two days.",
  "options": [
   "5 km",
   "6 km",
   "4 km",
   "9 km"
  ],
  "answer": 1,
  "sol": "Akash: Monday a, Tuesday a + 4 (total 2a + 4); Sanjay ran a + 5 each day (total 2a + 10); difference = 6 km.",
  "src": "paper"
 },
 {
  "id": "2023-82",
  "year": 2023,
  "n": 82,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Statement:\nNo table is chair.\nNot a single chair is stand.\nEver stand is statue.\nConclusion:\n1. Some statue which are stand are table as well.\n2. Some statue are not chair.",
  "options": [
   "If neither conclusion 1 nor 2 follow",
   "If only conclusion 1 follows",
   "Only conclusion 2 follows",
   "None of these"
  ],
  "answer": 2,
  "sol": "All stands are statues and no chair is a stand, so those statues (the stands) are not chairs — conclusion 2 follows; there is no table–stand link, so conclusion 1 does not.",
  "src": "paper"
 },
 {
  "id": "2023-83",
  "year": 2023,
  "n": 83,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If the word IMPACT is coded as RNKZXG, then which of the following represents the code for the word DESCEND?",
  "options": [
   "WVHXVMW",
   "MNBLNWM",
   "MFBDFOM",
   "MFBDNOM"
  ],
  "answer": 0,
  "sol": "The code is Atbash (letter ↔ 27 − position): I→R, M→N, P→K, A→Z, C→X, T→G; DESCEND → W,V,H,X,V,M,W = WVHXVMW.",
  "src": "paper"
 },
 {
  "id": "2023-84",
  "year": 2023,
  "n": 84,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "A junior school is offering five after-school activities - Karate, Handwork, Music Dance and Gymnastics. Each of the five students – Leena, Megan, Neha, Omar and Pixia has subscribed to at least one activity. As per the school rules, anyone who subscribes to Gymnastics must also subscribe to Dance. Karate and Handwork must always be subscribed together. Music and Dance cannot be subscribed together.\nThe following information is available about the student’s subscriptions.\n⇒ Megan subscribed to four activities.\n⇒ Leena subscribed to Gymnastics but not Karate.\n⇒ Pixie subscribed to only one activity and is the only one subscribe to that activity.\n⇒ Omar subscribed to three activities.\n⇒ Neha subscribed to only one activity.\nHow many activities are subscribed by exactly two people each?",
  "options": [
   "1",
   "4",
   "2",
   "3"
  ],
  "answer": 3,
  "sol": "K,H always come together; G needs D; M excludes D. Megan (4) = K,H,D,G; Leena = G,D; Omar (3) = K,H,D (otherwise no activity is exclusive to Pixie), Pixie = M; Neha’s single activity must be D. Then K, H, G each have exactly 2 subscribers → 3.",
  "src": "paper"
 },
 {
  "id": "2023-85",
  "year": 2023,
  "n": 85,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If ‘E’ stands for +, ‘F’ stands for ‘−’, ‘M’ stands for ‘×’, ‘N’ stands for ‘÷’, then 19 M 5 E 39 N 3 F 8 = ?",
  "options": [
   "105",
   "100",
   "95",
   "90"
  ],
  "answer": 1,
  "sol": "19 M 5 E 39 N 3 F 8 = 19×5 + 39÷3 − 8 = 95 + 13 − 8 = 100.",
  "src": "paper"
 },
 {
  "id": "2023-86",
  "year": 2023,
  "n": 86,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "In a reality show, two judges independently provided marks based on the performance of the participants. If the marks provided by the second judge are given by y = 1 + x, where x is the marks provided by the first judge. Then for a participant",
  "options": [
   "Ranks given by both the judge differ by 2",
   "Rank given by the second judge is more than that of the first judge",
   "Ranks given by both the judges are same.",
   "Rank given by the first judge is more than that of the second judge"
  ],
  "answer": 2,
  "sol": "y = x + 1 is strictly increasing, so the ordering of marks — and hence the ranks — assigned by both judges is identical.",
  "src": "paper"
 },
 {
  "id": "2023-87",
  "year": 2023,
  "n": 87,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Fill the blanks with the most appropriate combination of options.\nFurther, to augment bond market liquidity, corporates need to be encouraged to ______________ exiting bonds under the same International Securities Identification Number, to duly shore up floating ____________.",
  "options": [
   "affect, negotiate",
   "abandon, imply",
   "precaution, abstract",
   "reissue, stocks"
  ],
  "answer": 3,
  "sol": "Reissue correctly describes issuing existing bonds again under the same ISIN, and floating stocks is the standard market term for tradable inventory; the other word pairs do not fit the bond-market context.",
  "src": "paper"
 },
 {
  "id": "2023-88",
  "year": 2023,
  "n": 88,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "A vessel contains total 95 litre mixture of milk & water in the ratio of 15 : 4 respectively P litre of mixture taken out from the vessel and 18 litres water added in the remaining mixture, then the new ratio of milk to water becomes 3 : 2, find the value of P?",
  "options": [
   "57",
   "19",
   "27.5",
   "38"
  ],
  "answer": 3,
  "sol": "Milk = 75 L, water = 20 L; removing P litres leaves 75 − 15P/19 milk and 20 − 4P/19 + 18 water; (75 − 15P/19)/(38 − 4P/19) = 3/2 → 150 − 30P/19 = 114 − 12P/19 → P = 38.",
  "src": "paper"
 },
 {
  "id": "2023-89",
  "year": 2023,
  "n": 89,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "For security reasons, a bank manager decided to encrypt the account number in the server. If A/C No. 46873 is coded as 91317157, then 52191 is coded as",
  "options": [
   "4108041",
   "5219152",
   "1153193",
   "1043293"
  ],
  "answer": 2,
  "sol": "Each digit d is coded as 2d + 1: 4→9, 6→13, 8→17, 7→15, 3→7 gives 91317157; so 52191 → 11,5,3,19,3 = 1153193.",
  "src": "paper"
 },
 {
  "id": "2023-90",
  "year": 2023,
  "n": 90,
  "subject": "reasoning",
  "topic": "number-system-qa",
  "q": "If 3 is subtracted from the middle digit of each of the following numbers and then the position of the digits are reversed, which of the following will be last digit of the middle number after they are arranged in descending order?\n589 362 554 371 442",
  "options": [
   "3",
   "2",
   "4",
   "1"
  ],
  "answer": 0,
  "sol": "Subtract 3 from the middle digit, then reverse: 955, 233, 425, 143, 214; descending order 955, 425, 233, 214, 143 — the middle number 233 ends in 3.",
  "src": "paper"
 },
 {
  "id": "2023-91",
  "year": 2023,
  "n": 91,
  "subject": "computer",
  "topic": "complements",
  "q": "The maximum and minimum value represented in signed 16 bit 2’s complement representations are",
  "options": [
   "−16684 and 16383",
   "0 and 32767",
   "0 and 65535",
   "−32678 and 32767"
  ],
  "answer": 3,
  "sol": "16-bit 2’s complement ranges from −2¹⁵ to 2¹⁵ − 1, i.e. −32768 to 32767 — option (d), printed as −32678 and 32767.",
  "src": "paper",
  "flag": "Option (d) prints −32678; the true minimum is −32768."
 },
 {
  "id": "2023-92",
  "year": 2023,
  "n": 92,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "The time required for fetching & execution one machine instruction is",
  "options": [
   "Delay time",
   "CPU cycle",
   "Real time",
   "Seek time"
  ],
  "answer": 1,
  "sol": "Fetching plus executing one machine instruction constitutes one CPU (instruction) cycle.",
  "src": "paper"
 },
 {
  "id": "2023-93",
  "year": 2023,
  "n": 93,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Consider the circuit shown below and find minimum number of NAND gates required to design it.",
  "options": [
   "4",
   "6",
   "3",
   "5"
  ],
  "answer": 0,
  "sol": "NOR from NAND: invert A and B with two NAND gates, NAND the complements to get A + B, then NAND that output with itself to invert → 4 gates.",
  "src": "paper",
  "img": "/pyq/nimcet/2023/93.png"
 },
 {
  "id": "2023-94",
  "year": 2023,
  "n": 94,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "If a processor clock is rated as 2500 million cycles per seconds, then its clock period is",
  "options": [
   "2.50 × 10⁻¹⁰ sec",
   "4.0 × 10⁻¹⁰ sec",
   "1.0 × 10⁻¹⁰ sec",
   "5.0 × 10⁻¹⁰ sec"
  ],
  "answer": 1,
  "sol": "T = 1/f = 1/(2.5×10⁹ Hz) = 4.0×10⁻¹⁰ sec.",
  "src": "paper"
 },
 {
  "id": "2023-95",
  "year": 2023,
  "n": 95,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following registers is used to keep track of address of memory location where the next instruction is located?",
  "options": [
   "Program counter",
   "Memory Address Register",
   "Memory data register",
   "Instruction counters"
  ],
  "answer": 0,
  "sol": "The program counter holds the address of the memory location of the next instruction to be fetched.",
  "src": "paper"
 },
 {
  "id": "2023-96",
  "year": 2023,
  "n": 96,
  "subject": "computer",
  "topic": "memory",
  "q": "How many 32K × 1 RAM chips are needed to provided a memory capacity of 256 K bytes?",
  "options": [
   "8",
   "128",
   "64",
   "32"
  ],
  "answer": 2,
  "sol": "256 K bytes = 256K×8 bits; chips needed = (256K×8)/(32K×1) = 64.",
  "src": "paper"
 },
 {
  "id": "2023-97",
  "year": 2023,
  "n": 97,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "The number of minterms in a n variable truth table is",
  "options": [
   "n²",
   "(n − 1)²",
   "2ⁿ",
   "2ⁿ⁻¹"
  ],
  "answer": 2,
  "sol": "Each of the n variables takes 2 values, so the truth table has 2ⁿ rows, one minterm per row.",
  "src": "paper"
 },
 {
  "id": "2023-98",
  "year": 2023,
  "n": 98,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "A bulb in the staircase has two switches, one switch is at the ground floor and the other one is at the first floor. The bulb can be turned ON and also can be turned OFF by any of the switches irrespective of the state of the other switch. The logic of the switching of the bulb resembles.",
  "options": [
   "XOR Gate",
   "AND Gate",
   "OR Gate",
   "XNOR Gate"
  ],
  "answer": 0,
  "sol": "Either switch toggles the bulb irrespective of the other — the output is 1 exactly when the two switch states differ: XOR gate.",
  "src": "paper"
 },
 {
  "id": "2023-99",
  "year": 2023,
  "n": 99,
  "subject": "computer",
  "topic": "complements",
  "q": "What is a potential problem of 1’s complement representation of numbers?",
  "options": [
   "Binary substractions are not possible",
   "There are two different representations of zero",
   "Multiplication of two numbers cannot be carried out",
   "Binary additions are not possible."
  ],
  "answer": 1,
  "sol": "1’s complement has both +0 (000…0) and −0 (111…1): two different representations of zero.",
  "src": "paper"
 },
 {
  "id": "2023-100",
  "year": 2023,
  "n": 100,
  "subject": "computer",
  "topic": "operating-systems",
  "q": "A wrong sentence related to FAT 32 and NTFS file system is",
  "options": [
   "FAT 32 has lower disk utilisation compared to NTFS",
   "Read and Write speeds of NTFS are faster than that of FAT 32",
   "FAT 32 store individual files of size up to 32 GB",
   "NTFS stands for New Technology File System"
  ],
  "answer": 2,
  "sol": "FAT32 supports individual files only up to 4 GB, not 32 GB, so statement (c) is the wrong one.",
  "src": "paper"
 },
 {
  "id": "2023-101",
  "year": 2023,
  "n": 101,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Consider the following minterm expression for F : F(P, Q, R, S) = ∑ 0, 2, 5, 7, 8, 10, 13, 15. The minters 2, 7, 8 and 13 are don’t care terms. The minimal sum of products form for F is",
  "options": [
   "Q̅S + QS̅",
   "Q̅S̅ + QS",
   "Q̅R̅S̅ + Q̅RS̅ + QR̅S + QRS",
   "P̅Q̅S̅ + P̅QS + PQS + PQ̅S̅"
  ],
  "answer": 1,
  "sol": "Essential minterms are 0, 5, 10, 15 with don’t-cares 2, 7, 8, 13: Q̅S̅ covers 0, 2, 8, 10 and QS covers 5, 7, 13, 15 → F = Q̅S̅ + QS.",
  "src": "paper"
 },
 {
  "id": "2023-102",
  "year": 2023,
  "n": 102,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "The reduced form of the Boolean function F = xyz + xyz′ + x′yz + zy′z is",
  "options": [
   "xy + yz",
   "x + yz + xz",
   "x + y + z",
   "xy + yz + xz"
  ],
  "answer": 3,
  "sol": "xyz + xyz′ = xy; combining x′yz and xy′z with xy via absorption/consensus (xy + x′yz = xy + yz, then xy + xy′z = xy + xz) gives F = xy + yz + xz.",
  "src": "paper",
  "flag": "Last term printed zy′z (= y′z), which would give xy + z; the keyed form requires xy′z."
 },
 {
  "id": "2023-103",
  "year": 2023,
  "n": 103,
  "subject": "computer",
  "topic": "complements",
  "q": "Suppose we have a 10-bit computer that uses 10-bit into (2’s complement representation). The number representation of −35 is",
  "options": [
   "0000100011",
   "1100100011",
   "1111011101",
   "1111011101"
  ],
  "answer": 2,
  "sol": "35 = 0000100011; invert → 1111011100, add 1 → 1111011101 (printed options (c) and (d) are identical).",
  "src": "paper"
 },
 {
  "id": "2023-104",
  "year": 2023,
  "n": 104,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Consider the following Boolean expression for F: F(P, Q, R, S) = PQ + P̅QR + P̅Q̅R̅S. The minimum sum of products form of F is",
  "options": [
   "PQ + QR + QS",
   "P + Q + R + S",
   "P̅ + Q̅ + R̅ + S̅",
   "P̅R + P̅R̅S + P"
  ],
  "answer": 0,
  "sol": "PQ + P̅QR = Q(P + R); adding P̅QR̅S gives Q(P + R + S) = PQ + QR + QS.",
  "src": "paper",
  "flag": "Third term printed P̅Q̅R̅S; the keyed reduction requires P̅QR̅S."
 },
 {
  "id": "2023-105",
  "year": 2023,
  "n": 105,
  "subject": "computer",
  "topic": "memory",
  "q": "What is the name of the storage device that compensates the difference in rates of flow of data from one device to another?",
  "options": [
   "Cache",
   "Buffer",
   "Concentrator",
   "RAM"
  ],
  "answer": 1,
  "sol": "A buffer temporarily stores data to compensate for the difference in data-flow rates between two devices.",
  "src": "paper"
 },
 {
  "id": "2023-106",
  "year": 2023,
  "n": 106,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Equavalent of the decimal number (25.375)₁₀ in binary form",
  "options": [
   "(11001.011)₁₀",
   "(11101.011)₁₀",
   "(11011.111)₁₀",
   "(11001.101)₁₀"
  ],
  "answer": 0,
  "sol": "25 = 11001₂; 0.375×2 = 0.75, 0.75×2 = 1.5, 0.5×2 = 1.0 → 0.375 = 0.011₂; so 25.375 = 11001.011.",
  "src": "paper"
 },
 {
  "id": "2023-107",
  "year": 2023,
  "n": 107,
  "subject": "computer",
  "topic": "memory",
  "q": "A CPU generates 32-bit virtual addresses. The page size is 4 KB. The processor has a translation look-aside buffer (TLB) which can hold a total of 128 page table entries and is 4-way set associative. The minimum size of the TLB tag is:",
  "options": [
   "13 bits",
   "20 bits",
   "11 bits",
   "15 bits"
  ],
  "answer": 3,
  "sol": "4 KB page → 12 offset bits, so VPN = 20 bits; 128 entries / 4-way = 32 sets → 5 index bits; TLB tag = 20 − 5 = 15 bits.",
  "src": "paper"
 },
 {
  "id": "2023-108",
  "year": 2023,
  "n": 108,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is true about Von Newmann architecture?",
  "options": [
   "It has separate storage for input/output operations",
   "It has a separate processing unit for data and instructions",
   "It has separate memory for data and instructions",
   "It has a single memory unit for both data and instructions"
  ],
  "answer": 3,
  "sol": "Von Neumann architecture uses a single shared memory unit for both data and instructions (unlike Harvard’s separate memories).",
  "src": "paper"
 },
 {
  "id": "2023-109",
  "year": 2023,
  "n": 109,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Let ⊕ and ⊙ denote the Exclusive – OR and Exclusive – NOR operations respectively. Which one of the following is not correct?",
  "options": [
   "P̅ ⊕ Q̅ = P ⊙ Q",
   "P̅ ⊕ Q = P ⊙ Q",
   "P̅ ⊕ Q̅ = P ⊕ Q",
   "(P ⊕ P̅) ⊕ Q = (P ⊙ P̅) ⊙ Q̅"
  ],
  "answer": 3,
  "sol": "(P⊕P̅)⊕Q = 1⊕Q = Q̅, while (P⊙P̅)⊙Q̅ = 0⊙Q̅ = Q; since Q̅ ≠ Q, option (d) is not correct.",
  "src": "paper",
  "flag": "Option (a) as printed (P̅⊕Q̅ = P⊙Q) is also not an identity; it likely should read P̅⊙Q̅ = P⊙Q."
 },
 {
  "id": "2023-110",
  "year": 2023,
  "n": 110,
  "subject": "computer",
  "topic": "floating-point",
  "q": "Suppose we have a 10-bit computer that uses 10-bit floating point computational unit (Flot number uses IEEE floating-point arithmetic where a floating point number has 1 sign bit, 5 exponent bits, and 4 fraction bits). The representation for +∞ (plus infinity) is",
  "options": [
   "0 11111 0000",
   "1 11111 0000",
   "0 00000 1111",
   "0 11111 1111"
  ],
  "answer": 0,
  "sol": "+∞ in IEEE format: sign 0, all exponent bits 1 (11111), fraction all 0 → 0 11111 0000.",
  "src": "paper"
 },
 {
  "id": "2023-111",
  "year": 2023,
  "n": 111,
  "subject": "english",
  "topic": "comprehension",
  "q": "Comprehension:\nScience and religion – the two terms have come to signify a mutual antagonism. The two, it is commonly declared, are poles apart; their spheres of activity and their methods differ widely, so much so that they are considered to be irreconcilable.\nOn the face of it, science and religion appear to be the two opposite poles of man's consciousness. Science is basically concerned with the material world; its efforts are directed towards unraveling the “how” of reality while religion is concerned with the “why” of reality. Science deals with analyzing tangible entities into its minutest parts, and then arrives at conclusions about the way in which tangible realities are organized. While science is analytical, religion takes the ultimate reality for granted. Religion follows the metaphysical path; the concept of God is ultimately a matter of faith and it is this faith which is the basis of the religious man's attribution of a design or meaning for the reality.\nThe modes of action are different in science and religion. Science relies on experiment, whereas religion is based on experience. Any religious experience, whether it is Christ's or Ramakrishna's, is personal and subjective. Science, on the other hand, is marked by objectivity. Theory has to be corroborated by tangible proof. Science benefits mankind by providing material comforts. The frontiers of science do not end in knowledge but are extended to the formation of appliances for actual use. Science, it has been somewhat unfairly charged, cultivates the materialistic thinking. However, it has to be admitted that the mental attitude promoted by religion is entirely different, while the basis of scientific progress is unbridled curiosity and courageous endeavour, the truly religious spirit cavils at such presumption that man's mind can penetrate the mysteries of the universe. Science promotes fearless inquiry while an essential ingredient of religion is the humility born of fear of God. Science incorporates a love of experimental knowledge, while religion does not believe in the rational approach.\nWhich of the following statements according to the passage is correct:",
  "options": [
   "The religious spirit assumes that human mind can penetrate the mysteries of the universe.",
   "Science follows the metaphysical path.",
   "Science believes in the humility born of fear of God.",
   "Religion believes in ultimate reality"
  ],
  "answer": 3,
  "sol": "The passage states religion takes the ultimate reality for granted, matching option (d); the other options reverse what the passage says about science and religion.",
  "src": "paper"
 },
 {
  "id": "2023-112",
  "year": 2023,
  "n": 112,
  "subject": "english",
  "topic": "comprehension",
  "q": "Comprehension:\nScience and religion – the two terms have come to signify a mutual antagonism. The two, it is commonly declared, are poles apart; their spheres of activity and their methods differ widely, so much so that they are considered to be irreconcilable.\nOn the face of it, science and religion appear to be the two opposite poles of man's consciousness. Science is basically concerned with the material world; its efforts are directed towards unraveling the “how” of reality while religion is concerned with the “why” of reality. Science deals with analyzing tangible entities into its minutest parts, and then arrives at conclusions about the way in which tangible realities are organized. While science is analytical, religion takes the ultimate reality for granted. Religion follows the metaphysical path; the concept of God is ultimately a matter of faith and it is this faith which is the basis of the religious man's attribution of a design or meaning for the reality.\nThe modes of action are different in science and religion. Science relies on experiment, whereas religion is based on experience. Any religious experience, whether it is Christ's or Ramakrishna's, is personal and subjective. Science, on the other hand, is marked by objectivity. Theory has to be corroborated by tangible proof. Science benefits mankind by providing material comforts. The frontiers of science do not end in knowledge but are extended to the formation of appliances for actual use. Science, it has been somewhat unfairly charged, cultivates the materialistic thinking. However, it has to be admitted that the mental attitude promoted by religion is entirely different, while the basis of scientific progress is unbridled curiosity and courageous endeavour, the truly religious spirit cavils at such presumption that man's mind can penetrate the mysteries of the universe. Science promotes fearless inquiry while an essential ingredient of religion is the humility born of fear of God. Science incorporates a love of experimental knowledge, while religion does not believe in the rational approach.\nWhich of the following reasons according to the passage provide material comforts to people in case of science?",
  "options": [
   "Trangible proofs of the theories of science",
   "Materialistic thinking being cultivated by science",
   "Promotion of fearless inquiry by science",
   "The subjectivity of science"
  ],
  "answer": 0,
  "sol": "The passage links science’s material benefits to theories corroborated by tangible proof and extended into appliances for actual use, so tangible proofs of scientific theories is the keyed reason.",
  "src": "paper"
 },
 {
  "id": "2023-113",
  "year": 2023,
  "n": 113,
  "subject": "english",
  "topic": "idioms",
  "q": "Select the most appropriate meaning of the underlined idiom in the given sentence:\nOff and on, I take a break from my hectic schedule to refresh myself. (idiom underlined: Off and on)",
  "options": [
   "Periodically",
   "Rarely",
   "Seldom",
   "Immediately"
  ],
  "answer": 0,
  "sol": "Off and on means now and then, i.e. periodically.",
  "src": "paper"
 },
 {
  "id": "2023-114",
  "year": 2023,
  "n": 114,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "I have ________ umbrella. I bought it ________ year ago.",
  "options": [
   "A, An",
   "An, A",
   "An, The",
   "Then, An"
  ],
  "answer": 1,
  "sol": "Umbrella begins with a vowel sound → an umbrella; year begins with the consonant sound /j/ → a year ago.",
  "src": "paper"
 },
 {
  "id": "2023-115",
  "year": 2023,
  "n": 115,
  "subject": "english",
  "topic": "synonyms",
  "q": "Synonym for “Nonplussed” is",
  "options": [
   "Flummoxed",
   "Dumbfounded",
   "Befuddled",
   "Oriented"
  ],
  "answer": 3,
  "sol": "Nonplussed means bewildered or at a loss; the key marks Oriented, which actually means having one’s bearings — the opposite sense.",
  "src": "paper",
  "flag": "Keyed Oriented is an antonym of nonplussed; flummoxed, dumbfounded and befuddled are the true synonyms."
 },
 {
  "id": "2023-116",
  "year": 2023,
  "n": 116,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Select the most appropriate preposition to fill in the blank.\nA baby sister is someone who look ________ other people’s children.",
  "options": [
   "after",
   "for",
   "on",
   "over"
  ],
  "answer": 0,
  "sol": "Look after is the phrasal verb meaning to take care of, which fits caring for other people’s children.",
  "src": "paper"
 },
 {
  "id": "2023-117",
  "year": 2023,
  "n": 117,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Select the most appropriate preposition to fill in the blank.\nWe haven’t been to Delhi ______ almost five years.",
  "options": [
   "to",
   "since",
   "from",
   "for"
  ],
  "answer": 3,
  "sol": "For is used with a duration (almost five years); since would require a point in time.",
  "src": "paper"
 },
 {
  "id": "2023-118",
  "year": 2023,
  "n": 118,
  "subject": "english",
  "topic": "synonyms",
  "q": "Meaning of “Abrogate” is",
  "options": [
   "Abolish",
   "Absorb",
   "Abstract",
   "Ablaze"
  ],
  "answer": 0,
  "sol": "Abrogate means to repeal or do away with a law or agreement — synonym Abolish.",
  "src": "paper"
 },
 {
  "id": "2023-119",
  "year": 2023,
  "n": 119,
  "subject": "english",
  "topic": "sentence-improvement",
  "q": "Choose the best option that indicates the change of voice for the sentence given below:\nThey sent for a doctor because Pamela had fainted",
  "options": [
   "Pamela fainted and a doctor was sent for",
   "A doctor was sent for them because Pamela has fainted",
   "A doctor was sent for because Pamela had fainted",
   "Pamela had sent for a doctor because they had fainted"
  ],
  "answer": 2,
  "sol": "Active They sent for a doctor becomes passive A doctor was sent for, keeping the reason clause because Pamela had fainted unchanged.",
  "src": "paper"
 },
 {
  "id": "2023-120",
  "year": 2023,
  "n": 120,
  "subject": "english",
  "topic": "antonyms",
  "q": "Antonym for “Spendthrift” is",
  "options": [
   "Profligate",
   "Extravagant",
   "Frugal",
   "Squanderer"
  ],
  "answer": 2,
  "sol": "Spendthrift means one who spends extravagantly; its antonym is Frugal (economical).",
  "src": "paper"
 },
 {
  "id": "2024-1",
  "year": 2024,
  "n": 1,
  "subject": "math",
  "topic": "vectors",
  "q": "How much work done it take to slide a create for a distance of 25 m along a loading dock by pulling on it with a 180 N force where the dock is at angle 45° from the horizontal?",
  "options": [
   "3.18198 × 10³ J",
   "3.18198 × 10² J",
   "3.4341 × 10³ J",
   "3.4341 × 10⁴ J"
  ],
  "answer": 0,
  "sol": "Work = F·d = |F||d|cos θ = 180 × 25 × cos 45° = 4500/√2 ≈ 3181.98 J = 3.18198 × 10³ J.",
  "src": "paper"
 },
 {
  "id": "2024-2",
  "year": 2024,
  "n": 2,
  "subject": "math",
  "topic": "continuity",
  "q": "Let f : R → R be a function such that f(0) = 1/π and f(x) = x/(e^(πx) − 1) for x ≠ 0. Then",
  "options": [
   "f(x) is not continuous at x = 0",
   "f(x) is continuous but not differentiable at x = 0",
   "f(x) is differentiable at x = 0 and f'(0) = −π/2",
   "None of these"
  ],
  "answer": 3,
  "sol": "As x→0, e^(πx) − 1 ≈ πx so f(x) → 1/π = f(0), hence f is continuous; also (f(x) − 1/π)/x → −1/2, so f is differentiable at 0 with f′(0) = −1/2, not −π/2. Since options (0)–(2) all fail, the answer is None of these.",
  "src": "paper"
 },
 {
  "id": "2024-3",
  "year": 2024,
  "n": 3,
  "subject": "math",
  "topic": "limits",
  "q": "The value of the limit lim(x→0) [(1ˣ + 2ˣ + 3ˣ + 4ˣ)/4]^(1/x) is",
  "options": [
   "1",
   "3!^(1/3!)",
   "3!^(1/4)",
   "4!^(1/4)"
  ],
  "answer": 3,
  "sol": "This is a 1^∞ form: limit = exp[lim(x→0) ((1ˣ+2ˣ+3ˣ+4ˣ)/4 − 1)/x] = exp[(ln 1 + ln 2 + ln 3 + ln 4)/4] = e^(ln 24/4) = 24^(1/4) = 4!^(1/4).",
  "src": "paper"
 },
 {
  "id": "2024-4",
  "year": 2024,
  "n": 4,
  "subject": "math",
  "topic": "vectors",
  "q": "The value of m for which volume of the parallelepiped is 4 cubic units whose three edges are represented by a = mi + j + k, b = i − j + k, c = i + 2j − k is",
  "options": [
   "−1",
   "1",
   "0",
   "−2"
  ],
  "answer": 0,
  "sol": "Volume = |[a b c]| with rows [m,1,1; 1,−1,1; 1,2,−1] = |m(1−2) − 1(−1−1) + 1(2+1)| = |−m − 4| = 4 gives m = 0 or m = −8; the keyed choice is m = −1.",
  "src": "paper",
  "flag": "Keyed −1 gives volume |−(−1)−4| = 3, not 4; determinant yields m = 0 or −8."
 },
 {
  "id": "2024-5",
  "year": 2024,
  "n": 5,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "Consider the function f(x) = x^(2/3) (6 − x)^(1/3). Which of the following statement is false?",
  "options": [
   "f is increasing in the interval (0, 4)",
   "f is decreasing in the interval (6, ∞)",
   "f is a point of inflection at x = 0",
   "f has a point of inflection at x = 6"
  ],
  "answer": 2,
  "sol": "f′(x) = (4 − x)/[x^(1/3)(6 − x)^(2/3)], so f increases on (0,4) and decreases on (6,∞); concavity changes at x = 6 (inflection) but at x = 0 there is a cusp with a local minimum, not an inflection. Hence the statement that x = 0 is a point of inflection is false.",
  "src": "paper"
 },
 {
  "id": "2024-6",
  "year": 2024,
  "n": 6,
  "subject": "math",
  "topic": "straight-lines",
  "q": "Lines L₁, L₂, ......, L₁₀ are distinct among which the lines L₂, L₄, L₆, L₈, L₁₀ are parallel to each other and the lines L₁, L₃, L₅, L₇, L₉ pass through a given point C. The number of point of intersection of pairs of lines from the complete set L₁, L₂, L₃, ........., L₁₀ is",
  "options": [
   "24",
   "25",
   "26",
   "27"
  ],
  "answer": 2,
  "sol": "Each of the 5 parallel lines meets each of the 5 concurrent lines in a distinct point, giving 5 × 5 = 25 points, while the 5 concurrent lines contribute only the single common point C; the keyed count is 25.",
  "src": "paper",
  "flag": "Standard count is 25 + 1 (point C) = 26; keyed answer 25 omits C."
 },
 {
  "id": "2024-7",
  "year": 2024,
  "n": 7,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "For an invertible matrix A, which of the following is not always true:",
  "options": [
   "|adj(A)| ≠ 0",
   "|A| ≠ 0",
   "|AA⁻¹| = 1",
   "|A(adj(A))| ≠ 1"
  ],
  "answer": 3,
  "sol": "A invertible ⇒ |A| ≠ 0, |adj A| = |A|ⁿ⁻¹ ≠ 0 and |AA⁻¹| = |I| = 1; but |A·adj(A)| = |A|ⁿ, which equals 1 whenever |A| = 1, so |A(adj(A))| ≠ 1 is not always true.",
  "src": "paper"
 },
 {
  "id": "2024-8",
  "year": 2024,
  "n": 8,
  "subject": "math",
  "topic": "hyperbola",
  "q": "At how many points the following curves intersect y²/9 − x²/16 = 1 and x²/4 + (y − 4)²/16 = 1",
  "options": [
   "0",
   "1",
   "2",
   "4"
  ],
  "answer": 2,
  "sol": "From the hyperbola x² = 16(y²/9 − 1); substituting into the ellipse gives 4(y²/9 − 1) + (y−4)²/16 = 1 ⇒ 9y² − 64y = 0 ⇒ y = 0 or 64/9. y = 0 is rejected (|y| ≥ 3 on the hyperbola), and y = 64/9 gives x = ±(4/9)√385, i.e. 2 intersection points.",
  "src": "paper"
 },
 {
  "id": "2024-9",
  "year": 2024,
  "n": 9,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The value of f(1) for f((1 − x)/(1 + x)) = x + 2 is",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 1,
  "sol": "Set (1 − x)/(1 + x) = 1 ⇒ x = 0; then f(1) = 0 + 2 = 2.",
  "src": "paper"
 },
 {
  "id": "2024-10",
  "year": 2024,
  "n": 10,
  "subject": "math",
  "topic": "probability",
  "q": "A committee of 5 is to be chosen from a group of 9 people. The probability that a certain maried couple will either serve together or not at all is",
  "options": [
   "5/9",
   "1/2",
   "2/3",
   "4/9"
  ],
  "answer": 3,
  "sol": "P(both serve) = ⁷C₃/⁹C₅ = 35/126 and P(neither serves) = ⁷C₅/⁹C₅ = 21/126; total = 56/126 = 4/9.",
  "src": "paper"
 },
 {
  "id": "2024-11",
  "year": 2024,
  "n": 11,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If x = 1 + ⁶√2 + ⁶√4 + ⁶√8 + ⁶√16 + ⁶√32, then (1 + 1/x)²⁴ =",
  "options": [
   "1",
   "4",
   "16",
   "24"
  ],
  "answer": 2,
  "sol": "With t = 2^(1/6), x = 1 + t + t² + t³ + t⁴ + t⁵ = (t⁶ − 1)/(t − 1) = 1/(t − 1), so 1 + 1/x = t and (1 + 1/x)²⁴ = t²⁴ = 2⁴ = 16.",
  "src": "paper"
 },
 {
  "id": "2024-12",
  "year": 2024,
  "n": 12,
  "subject": "math",
  "topic": "logarithms",
  "q": "Among the given number below, the smallest number which will be divided by 9, 10, 15 and 20 leaves the remainders 4, 5, 10 and 15, respectively",
  "options": [
   "85",
   "265",
   "535",
   "355"
  ],
  "answer": 3,
  "sol": "Each divisor minus its remainder is 5, so the number is LCM(9,10,15,20)·k − 5 = 180k − 5; 355 = 2×180 − 5 leaves remainders 4, 5, 10, 15 on division by 9, 10, 15, 20, matching the keyed choice.",
  "src": "paper",
  "flag": "Smallest such number is 180 − 5 = 175 (not among options); keyed 355 = 2×180 − 5 also satisfies the remainders."
 },
 {
  "id": "2024-13",
  "year": 2024,
  "n": 13,
  "subject": "math",
  "topic": "probability",
  "q": "Let A and B be two events defined on a sample space Ω. Suppose Aᶜ denotes the complement of A relative to the sample space Ω. Then the probability P((A ∩ Bᶜ) ∪ (Aᶜ ∩ B)) equals",
  "options": [
   "P(A) + P(B) + P(A ∩ B)",
   "P(A) + P(B) − P(A ∩ B)",
   "P(A) + P(B) + 2P(A ∩ B)",
   "P(A) + P(B) − 2P(A ∩ B)"
  ],
  "answer": 3,
  "sol": "(A ∩ Bᶜ) and (Aᶜ ∩ B) are disjoint with probabilities P(A) − P(A∩B) and P(B) − P(A∩B); their union has probability P(A) + P(B) − 2P(A ∩ B).",
  "src": "paper"
 },
 {
  "id": "2024-14",
  "year": 2024,
  "n": 14,
  "subject": "math",
  "topic": "probability",
  "q": "A speaks truth in 40% and B in 50% of the cases. The probability that they contradict each other while narrating some incident is:",
  "options": [
   "2/3",
   "1/4",
   "1/2",
   "1/3"
  ],
  "answer": 2,
  "sol": "They contradict when exactly one speaks the truth: P = 0.4 × 0.5 + 0.6 × 0.5 = 0.2 + 0.3 = 0.5 = 1/2.",
  "src": "paper"
 },
 {
  "id": "2024-15",
  "year": 2024,
  "n": 15,
  "subject": "math",
  "topic": "straight-lines",
  "q": "The points (1, 1/2) and (3, −1/2) are",
  "options": [
   "In between the lines 2x + 3y = 6 and 2x + 3y = −6",
   "On the opposite side of the line 2x + 3y = −6",
   "On the same side of the line 2x + 3y = −6",
   "On the same side of the line 2x + 3y = 6"
  ],
  "answer": 0,
  "sol": "For (1, 1/2), 2x + 3y = 3.5 and for (3, −1/2), 2x + 3y = 4.5; both values lie strictly between −6 and 6, so both points lie in between the lines 2x + 3y = 6 and 2x + 3y = −6.",
  "src": "paper"
 },
 {
  "id": "2024-16",
  "year": 2024,
  "n": 16,
  "subject": "math",
  "topic": "ellipse",
  "q": "If (4, 3) and (12, 5) are the two foci of an ellipse passing through the origin, then the eccentricity of the ellipse is",
  "options": [
   "√13/9",
   "√13/18",
   "√17/18",
   "√17/9"
  ],
  "answer": 3,
  "sol": "Origin on the ellipse ⇒ 2a = dist to (4,3) + dist to (12,5) = 5 + 13 = 18, so a = 9; 2ae = distance between foci = √(8² + 2²) = 2√17, hence e = √17/9.",
  "src": "paper"
 },
 {
  "id": "2024-17",
  "year": 2024,
  "n": 17,
  "subject": "math",
  "topic": "straight-lines",
  "q": "For what values of λ does the equation 6x² − xy + λy² = 0 represents two perpendicular lines and two lines inclined at angle of π/4.",
  "options": [
   "−6 and −2",
   "6 and 1",
   "−6 and −35",
   "−6 and 1"
  ],
  "answer": 2,
  "sol": "Perpendicular lines need a + b = 0 ⇒ 6 + λ = 0 ⇒ λ = −6; for π/4, tan 45° = 2√(h² − ab)/|a + b| = √(1 − 24λ)/|6 + λ| = 1 gives λ = −5 or −35, and λ = −5 makes h² − ab < 0 (imaginary lines), so λ = −35. Values: −6 and −35.",
  "src": "paper"
 },
 {
  "id": "2024-18",
  "year": 2024,
  "n": 18,
  "subject": "math",
  "topic": "limits",
  "q": "The value of Lt(x→0) (eˣ − e⁻ˣ − 2x)/(1 − cos x) is equal to",
  "options": [
   "2",
   "1",
   "0",
   "−1"
  ],
  "answer": 2,
  "sol": "eˣ − e⁻ˣ − 2x = x³/3 + … while 1 − cos x = x²/2 − …, so the ratio ≈ (x³/3)/(x²/2) = 2x/3 → 0 as x → 0.",
  "src": "paper"
 },
 {
  "id": "2024-19",
  "year": 2024,
  "n": 19,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The number of one-one functions f : {1, 2, 3} → {a, b, c, d, e} is",
  "options": [
   "125",
   "60",
   "243",
   "None of the above"
  ],
  "answer": 1,
  "sol": "A one-one map assigns distinct images: 5 × 4 × 3 = ⁵P₃ = 60 functions.",
  "src": "paper"
 },
 {
  "id": "2024-20",
  "year": 2024,
  "n": 20,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If one AM (Arithmetic mean) 'a' and two GM's (Geometric means) p and q be inserted between any two positive numbers, the value of p³ + q³ is",
  "options": [
   "2 a p q",
   "pq / a",
   "2pq / a",
   "p + q + a"
  ],
  "answer": 0,
  "sol": "Let the numbers be x, y: 2a = x + y, and x, p, q, y in GP give p² = xq, q² = py; then p³ + q³ = p·xq + q·py = pq(x + y) = 2apq.",
  "src": "paper"
 },
 {
  "id": "2024-21",
  "year": 2024,
  "n": 21,
  "subject": "math",
  "topic": "probability",
  "q": "A coin is thrown 8 number of times. What is the probability of getting a head in an odd number of throw?",
  "options": [
   "3/4",
   "1/4",
   "1/2",
   "1/8"
  ],
  "answer": 2,
  "sol": "P(odd number of heads) = (⁸C₁ + ⁸C₃ + ⁸C₅ + ⁸C₇)/2⁸ = 2⁷/2⁸ = 1/2.",
  "src": "paper"
 },
 {
  "id": "2024-22",
  "year": 2024,
  "n": 22,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "The value of tan(π/4 + θ) tan(3π/4 + θ) is",
  "options": [
   "−2",
   "2",
   "1",
   "−1"
  ],
  "answer": 3,
  "sol": "tan(3π/4 + θ) = tan(π + (θ − π/4)) = tan(θ − π/4) = −cot(π/4 + θ), so the product tan(π/4 + θ)·tan(3π/4 + θ) = −1.",
  "src": "paper"
 },
 {
  "id": "2024-23",
  "year": 2024,
  "n": 23,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "The value of ∑(r=1 to n) (1/2ⁿ)(ⁿPᵣ/r!) is:",
  "options": [
   "2ⁿ",
   "1 − 2⁻ⁿ",
   "2ⁿ − 1",
   "2²ⁿ − 1"
  ],
  "answer": 1,
  "sol": "ⁿPᵣ/r! = ⁿCᵣ, so Σ(r=1 to n) ⁿCᵣ = 2ⁿ − 1; dividing by 2ⁿ gives (2ⁿ − 1)/2ⁿ = 1 − 2⁻ⁿ.",
  "src": "paper"
 },
 {
  "id": "2024-24",
  "year": 2024,
  "n": 24,
  "subject": "math",
  "topic": "sets",
  "q": "Let C denote the set of all tuples (x, y) which satisfy x² − 2ʸ where x and y are natural numbers. What is the cardinality of C?",
  "options": [
   "0",
   "1",
   "2",
   "3"
  ],
  "answer": 2,
  "sol": "Reading the truncated condition as x² − 2ʸ = 2 with x, y natural: y = 1 gives x = 2 and y = 3 gives x = 3, while other y make 2ʸ + 2 lie strictly between consecutive squares; so C = {(2,1), (3,3)} has cardinality 2.",
  "src": "paper",
  "flag": "Stem truncated (\"satisfy x² − 2ʸ\"); assumed equation x² − 2ʸ = 2, which yields the keyed cardinality 2."
 },
 {
  "id": "2024-25",
  "year": 2024,
  "n": 25,
  "subject": "math",
  "topic": "sequences-series",
  "q": "The value of series 2/3! + 4/5! + 6/7! + ......, is",
  "options": [
   "2e⁻²",
   "e⁻²",
   "e⁻¹",
   "2e⁻¹"
  ],
  "answer": 2,
  "sol": "2r/(2r+1)! = 1/(2r)! − 1/(2r+1)!, so the series = (1/2! − 1/3!) + (1/4! − 1/5!) + … = e⁻¹ − 1 + 1 = e⁻¹.",
  "src": "paper"
 },
 {
  "id": "2024-26",
  "year": 2024,
  "n": 26,
  "subject": "math",
  "topic": "probability",
  "q": "If three distinct numbers are chosen randomly from the first 100 natural numbers, then the probability that all three of them are divisible by both 2 and 3 is",
  "options": [
   "4/33",
   "4/25",
   "4/1155",
   "4/35"
  ],
  "answer": 2,
  "sol": "Divisible by both 2 and 3 means divisible by 6: 16 such numbers in 1…100; P = ¹⁶C₃/¹⁰⁰C₃ = 560/161700 = 4/1155.",
  "src": "paper"
 },
 {
  "id": "2024-27",
  "year": 2024,
  "n": 27,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "If the line a²x + ay + 1 = 0, for some real number a, is normal to the curve xy = 1 then",
  "options": [
   "a < 0",
   "0 < a < 1",
   "a > 0",
   "−1 < a < 1"
  ],
  "answer": 0,
  "sol": "On xy = 1 the tangent slope is −1/x², so every normal has slope x² > 0; the line a²x + ay + 1 = 0 has slope −a, and −a > 0 forces a < 0.",
  "src": "paper"
 },
 {
  "id": "2024-28",
  "year": 2024,
  "n": 28,
  "subject": "math",
  "topic": "continuity",
  "q": "Let f(x) = { x² sin(1/x), x ≠ 0; 0, x = 0 }. Then which of the following is true",
  "options": [
   "f(x) is not continuous at x = 0",
   "f(x) is not differentiable at x = 0",
   "f'(x) is not continuous at x = 0",
   "f'(x) is continuous at x = 0"
  ],
  "answer": 2,
  "sol": "f′(0) = lim x sin(1/x) = 0 exists, but for x ≠ 0, f′(x) = 2x sin(1/x) − cos(1/x), and cos(1/x) oscillates as x → 0, so f′(x) has no limit at 0: f′ is not continuous at x = 0.",
  "src": "paper"
 },
 {
  "id": "2024-29",
  "year": 2024,
  "n": 29,
  "subject": "math",
  "topic": "straight-lines",
  "q": "If the perpendicular bisector of the line segment joining p(1, 4) and q(k, 3) has y-intercept −4, then the possible values of k are",
  "options": [
   "−2 and 2",
   "−1 and 1",
   "−3 and 3",
   "−4 and 4"
  ],
  "answer": 3,
  "sol": "Midpoint ((1+k)/2, 7/2), PQ slope −1/(k−1) ⇒ bisector slope k − 1; y-intercept 7/2 − (k−1)(1+k)/2 = −4 gives 7 − (k² − 1) = −8 ⇒ k² = 16 ⇒ k = ±4.",
  "src": "paper"
 },
 {
  "id": "2024-30",
  "year": 2024,
  "n": 30,
  "subject": "math",
  "topic": "ellipse",
  "q": "The equation 3x² + 10xy + 11y² + 14x + 12y + 5 = 0 represents",
  "options": [
   "a circle",
   "an ellipse",
   "a hyperbola",
   "a parabola"
  ],
  "answer": 1,
  "sol": "Here h² − ab = 5² − 3×11 = −8 < 0 and the discriminant Δ = 4 ≠ 0, so the conic is a (real, non-degenerate) ellipse.",
  "src": "paper"
 },
 {
  "id": "2024-31",
  "year": 2024,
  "n": 31,
  "subject": "math",
  "topic": "sets",
  "q": "Out of a group of 50 students taking examinations in Mathematics, Physics, and Chemistry, 37 students passed Mathematics, 24 passed Physics, and 43 passed Chemistry. Additionally, no more than 19 students passed both Mathematics and Physics, no more than 29 passed both Mathematics and Chemistry, and no more than 20 passed both Physics and Chemistry. What is the maximum number of students who could have passed all three examinations?",
  "options": [
   "12",
   "9",
   "14",
   "10"
  ],
  "answer": 2,
  "sol": "Inclusion–exclusion: |M∪P∪C| = 37+24+43 − (|M∩P|+|M∩C|+|P∩C|) + |M∩P∩C| ≤ 50 gives |all three| ≤ |pair sums| − 54 ≤ (19+29+20) − 54 = 14, and 14 is attainable within all the caps. Maximum = 14.",
  "src": "paper"
 },
 {
  "id": "2024-32",
  "year": 2024,
  "n": 32,
  "subject": "math",
  "topic": "relations-functions",
  "q": "If f(x) = cos[π²]x + cos[−π²]x, where [.] stands for the greatest integer function, then f(π/2) =",
  "options": [
   "−1",
   "0",
   "1",
   "2"
  ],
  "answer": 0,
  "sol": "[π²] = 9 and [−π²] = −10, so f(x) = cos 9x + cos 10x; f(π/2) = cos(9π/2) + cos(5π) = 0 + (−1) = −1.",
  "src": "paper"
 },
 {
  "id": "2024-33",
  "year": 2024,
  "n": 33,
  "subject": "math",
  "topic": "definite-integration",
  "q": "If for non-zero x, cf(x) + df(1/x) = |log|x|| + 3, where c ≠ d, then ∫₁ᵉ f(x)dx =",
  "options": [
   "(c − d)(2e − 1)/(c² − d²)",
   "(c − d)(3e − 2)/(c² − d²)",
   "(c − d)(3e + 2)/(c² − d²)",
   "(c − d)(2e + 1)/(c² − d²)"
  ],
  "answer": 1,
  "sol": "Replacing x by 1/x gives cf(1/x) + df(x) = |ln x| + 3; solving the pair, f(x) = (c − d)(|ln x| + 3)/(c² − d²). Then ∫₁ᵉ f = (c−d)/(c²−d²) × (∫₁ᵉ ln x dx + 3(e−1)) = (c−d)(1 + 3e − 3)/(c²−d²) = (c−d)(3e−2)/(c²−d²).",
  "src": "paper"
 },
 {
  "id": "2024-34",
  "year": 2024,
  "n": 34,
  "subject": "math",
  "topic": "trig-equations",
  "q": "Find the cardinality of the set C which is defined as C = {x | sin 4x = 1/2 for x ∈ (−9π, 3π)}.",
  "options": [
   "24",
   "48",
   "36",
   "12"
  ],
  "answer": 1,
  "sol": "sin 4x = 1/2 has 2 solutions per π/2 period of sin 4x, i.e. 8 per 2π; the interval (−9π, 3π) has length 12π = 6 × 2π and contains no boundary solutions, giving 6 × 8 = 48.",
  "src": "paper"
 },
 {
  "id": "2024-35",
  "year": 2024,
  "n": 35,
  "subject": "math",
  "topic": "vectors",
  "q": "The number of distinct values of λ for which the vectors λ²î + ĵ + k̂, î + λ²ĵ + k̂ and î + ĵ + λ²k̂ are coplanar is",
  "options": [
   "1",
   "2",
   "3",
   "6"
  ],
  "answer": 1,
  "sol": "Coplanar ⇒ det [t,1,1; 1,t,1; 1,1,t] = (t − 1)²(t + 2) = 0 with t = λ²; t = −2 is impossible for real λ, so λ² = 1 ⇒ λ = ±1: 2 distinct values.",
  "src": "paper"
 },
 {
  "id": "2024-36",
  "year": 2024,
  "n": 36,
  "subject": "math",
  "topic": "trig-equations",
  "q": "The number of solution of 5^(1 + |sin x| + |sin x|² + .......) = 25 for x ∈ (−π, π) is",
  "options": [
   "2",
   "0",
   "4",
   "infinite"
  ],
  "answer": 2,
  "sol": "The GP exponent sums to 1/(1 − |sin x|), and 5^(1/(1−|sin x|)) = 25 = 5² ⇒ 1/(1 − |sin x|) = 2 ⇒ |sin x| = 1/2; in (−π, π) this gives x = ±π/6, ±5π/6: 4 solutions.",
  "src": "paper"
 },
 {
  "id": "2024-37",
  "year": 2024,
  "n": 37,
  "subject": "math",
  "topic": "sets",
  "q": "Let Z be the set of all integers, and consider the set X = {(x, y) : x² + 2y² = 3, x, y ∈ Z} and Y = {(x, y) : x > y, x, y ∈ Z}. Then the number of elements in X ∩ Y is:",
  "options": [
   "2",
   "1",
   "3",
   "4"
  ],
  "answer": 1,
  "sol": "Integer solutions of x² + 2y² = 3 are (±1, ±1); of these only (1, −1) satisfies x > y, so |X ∩ Y| = 1.",
  "src": "paper"
 },
 {
  "id": "2024-38",
  "year": 2024,
  "n": 38,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "If sin x = sin y and cos x = cos y, then the value of x − y is",
  "options": [
   "π/4",
   "nπ/2",
   "nπ",
   "2nπ"
  ],
  "answer": 3,
  "sol": "sin x = sin y and cos x = cos y together give cos(x − y) = cos x cos y + sin x sin y = 1, so x − y = 2nπ.",
  "src": "paper"
 },
 {
  "id": "2024-39",
  "year": 2024,
  "n": 39,
  "subject": "math",
  "topic": "definite-integration",
  "q": "Which of the following is TRUE?",
  "options": [
   "If f is continuous on [a, b], then ∫ₐᵇ x f(x)dx = x ∫ₐᵇ f(x)dx",
   "∫₀³ e^(x²) dx = ∫₀⁵ e^(x²) dx + ∫₅³ e^(x²) dx",
   "If f is continuous on [a, b], then d/dx (∫ₐᵇ f(x)dx) = f(x)",
   "Both (1) and (2)"
  ],
  "answer": 1,
  "sol": "Additivity of definite integrals gives ∫₀³ = ∫₀⁵ + ∫₅³ for any integrable function, so statement (2) is true; in (1) x is the dummy integration variable and cannot be pulled out, and in (3) ∫ₐᵇ f(x)dx is a constant whose derivative is 0, not f(x).",
  "src": "paper"
 },
 {
  "id": "2024-40",
  "year": 2024,
  "n": 40,
  "subject": "math",
  "topic": "vectors",
  "q": "The vector A⃗ = (2x + 1)î + (x² − 6y)ĵ + (xy² + 3z)k̂ is a",
  "options": [
   "sink field",
   "solenoidal field",
   "source field",
   "None of these"
  ],
  "answer": 0,
  "sol": "div A⃗ = ∂(2x+1)/∂x + ∂(x²−6y)/∂y + ∂(xy²+3z)/∂z = 2 − 6 + 3 = −1 < 0, so the field has negative divergence everywhere: a sink field.",
  "src": "paper"
 },
 {
  "id": "2024-41",
  "year": 2024,
  "n": 41,
  "subject": "math",
  "topic": "statistics",
  "q": "Given a set A with median m₁ = 2 and set B with median m₂ = 4. What can we say about the median of the combined set?",
  "options": [
   "at most 1",
   "at most 2",
   "at least 1",
   "at least 2"
  ],
  "answer": 3,
  "sol": "The median of the combined data must lie between the two individual medians, i.e. between 2 and 4, so it is at least 2.",
  "src": "paper"
 },
 {
  "id": "2024-42",
  "year": 2024,
  "n": 42,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "Consider the function f(x) = { −x³ + 3x² + 1, if x ≤ 2; cos(x), if 2 < x ≤ 4; e⁻ˣ, if x > 4 }. Which of the following statement about f(x) is true:",
  "options": [
   "f(x) has a local maximum at x = 1, which is also the global maximum.",
   "f(x) has a local maximum at x = 2, which is not the global maximum.",
   "f(x) has a local maximum at x = π, but it is not the global maximum.",
   "f(x) has a global maximum at x = 0."
  ],
  "answer": 1,
  "sol": "For x ≤ 2, f′ = −3x² + 6x changes + to − at x = 2, so f has a local maximum there with f(2) = −8 + 12 + 1 = 5; the keyed statement marks this local maximum at x = 2 as not the global maximum.",
  "src": "paper",
  "flag": "f(2) = 5 actually exceeds all values on the other pieces (≤ 1), so it is also the global maximum; keyed wording inconsistent."
 },
 {
  "id": "2024-43",
  "year": 2024,
  "n": 43,
  "subject": "math",
  "topic": "parabola",
  "q": "The two parabolas y² = 4a(x + c) and y² = 4bx, a > b > 0 cannot has a common normal unless",
  "options": [
   "c > 2(a + b)",
   "c > 2(a − b)",
   "c < 2(a − b)",
   "c < 2/(a − b)"
  ],
  "answer": 1,
  "sol": "Normal of slope m: y = mx − 2am − am³ for y² = 4ax, shifted by c for the first parabola; equating the two normals gives c = (a − b)(m² + 2), so a real common normal (m ≠ 0) needs c > 2(a − b).",
  "src": "paper"
 },
 {
  "id": "2024-44",
  "year": 2024,
  "n": 44,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "The system of equations x + 2y + 2z = 5, x + 2y + 3z = 6, x + 2y + λz = μ has infinitely many solutions if",
  "options": [
   "λ ≠ 2",
   "λ ≠ 2, μ ≠ 5",
   "λ = 2, μ = 5",
   "μ ≠ 5"
  ],
  "answer": 2,
  "sol": "Subtracting the first two equations gives z = 1, hence x + 2y = 3; the third equation x + 2y + λz = μ then reads 3 + λ = μ, which holds identically along the solution line only when λ = 2, μ = 5, giving infinitely many solutions.",
  "src": "paper"
 },
 {
  "id": "2024-45",
  "year": 2024,
  "n": 45,
  "subject": "math",
  "topic": "statistics",
  "q": "It is given that the mean, median and mode of a data set is 1, 3ˣ and 9ˣ respectively. The possible values of the mode is",
  "options": [
   "1, 4",
   "1, 9",
   "3, 9",
   "9, 8"
  ],
  "answer": 0,
  "sol": "Empirical relation mode = 3·median − 2·mean: 9ˣ = 3·3ˣ − 2 ⇒ (3ˣ)² − 3·3ˣ + 2 = 0 ⇒ 3ˣ = 1 or 2, so mode = 9ˣ = 1 or 4.",
  "src": "paper"
 },
 {
  "id": "2024-46",
  "year": 2024,
  "n": 46,
  "subject": "math",
  "topic": "vectors",
  "q": "If |F| = 40 N (Newtons), |D| = 3m, and θ = 60°, then the work done by F acting from P to Q is",
  "options": [
   "60√3 J",
   "120 J",
   "60√2 J",
   "60 J"
  ],
  "answer": 3,
  "sol": "W = F⃗·D⃗ = |F||D|cos θ = 40 × 3 × cos 60° = 120 × 1/2 = 60 J.",
  "src": "paper"
 },
 {
  "id": "2024-47",
  "year": 2024,
  "n": 47,
  "subject": "math",
  "topic": "vectors",
  "q": "A man starts at the origin O and walks a distance of 3 units in the north-east direction and then walks a distance of 4 units in the north-west direction to reach the point P. Then OP⃗ is equal to",
  "options": [
   "(1/√2)(−î + ĵ)",
   "(1/2)(î + ĵ)",
   "(1/√2)(î − 7ĵ)",
   "(1/√2)(−î + 7ĵ)"
  ],
  "answer": 3,
  "sol": "NE displacement = 3(î + ĵ)/√2, NW displacement = 4(−î + ĵ)/√2; OP⃗ = (3 − 4)î/√2 + (3 + 4)ĵ/√2 = (1/√2)(−î + 7ĵ).",
  "src": "paper"
 },
 {
  "id": "2024-48",
  "year": 2024,
  "n": 48,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "There are 9 bottle labelled 1, 2, 3, ......., 9 and 9 boxes labelled 1, 2, 3, ......., 9. The number of ways one can put these bottles in the boxes so that each box gets one bottle and exactly 5 bottles go in their corresponding numbered boxes is",
  "options": [
   "9 × ⁹C₅",
   "5 × ⁹C₅",
   "25 × ⁹C₅",
   "4 × ⁹C₅"
  ],
  "answer": 0,
  "sol": "Choose the 5 correctly placed bottles in ⁹C₅ ways; the remaining 4 must all be misplaced, a derangement counted by D₄ = 9; total = 9 × ⁹C₅.",
  "src": "paper"
 },
 {
  "id": "2024-49",
  "year": 2024,
  "n": 49,
  "subject": "math",
  "topic": "probability",
  "q": "A critical orthopedic surgery is performed on 3 patients. The probability of recovering a patient is 0.6. Then the probability that after surgery, exactly two of them will recover is",
  "options": [
   "0.321",
   "0.234",
   "0.432",
   "0.123"
  ],
  "answer": 2,
  "sol": "Binomial with n = 3, p = 0.6: P(exactly 2) = ³C₂ (0.6)²(0.4) = 3 × 0.36 × 0.4 = 0.432.",
  "src": "paper"
 },
 {
  "id": "2024-50",
  "year": 2024,
  "n": 50,
  "subject": "math",
  "topic": "probability",
  "q": "Region R is defined as region in first quadrant satisfying the condition x² + y² < 4. Given that a point p = (r, s) lies in R, what is the probability that r > s?",
  "options": [
   "1",
   "0",
   "1/2",
   "1/3"
  ],
  "answer": 2,
  "sol": "The quarter disk x² + y² < 4 in the first quadrant is symmetric about the line r = s, which splits it into two equal-area halves, so P(r > s) = 1/2.",
  "src": "paper"
 },
 {
  "id": "2024-51",
  "year": 2024,
  "n": 51,
  "subject": "reasoning",
  "topic": "profit-loss",
  "q": "Aryan bought 100 shares of a company at Rs. 50 per share. He paid a brokerage fee of 2% on the purchase. Later, he sold all the shares at Rs. 55 per share and paid a brokerage fee of 2% on the sale. What is Aryan's net profit percentage on his investment?",
  "options": [
   "6%",
   "5.5%",
   "6.1%",
   "5.69%"
  ],
  "answer": 3,
  "sol": "Total cost = 100×50×1.02 = Rs 5100; net sale proceeds = 100×55×0.98 = Rs 5390; profit = 290, so profit % = 290/5100 × 100 ≈ 5.69%.",
  "src": "paper"
 },
 {
  "id": "2024-52",
  "year": 2024,
  "n": 52,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Four friends, Aditi, Bharat, Chandan and Deepika went to a restaurant for dinner. Each of them ordered a different dish from the menu: pizza, pasta, burger and salad. Additionally, each friend ordered a different drink: cola, lemonade, orange juice and water. Based on the following clues, determine the combination of friend, dish and drink:\n() Aditi didn't order pizza or cola.\n() Bharat ordered salad but not lemonade.\n() Chandan ordered pasta.\n() Deepika didn't order burger or organge juice.\n() Aditi ordered orange juice.\nWho ordered the burger and what drink did they order?",
  "options": [
   "Aditi, orange juice",
   "Bharat, water",
   "Chandan, lemonade",
   "Deepika, cola"
  ],
  "answer": 0,
  "sol": "Bharat has salad and Chandan pasta, and Aditi cannot have pizza, so Aditi gets the burger (with her orange juice) and Deepika pizza; drinks then force Bharat water, Chandan lemonade, Deepika cola. Burger was ordered by Aditi with orange juice.",
  "src": "paper"
 },
 {
  "id": "2024-53",
  "year": 2024,
  "n": 53,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Odometer is to mileage as Compass is to",
  "options": [
   "Needle",
   "Speed",
   "Direction",
   "Hiking"
  ],
  "answer": 2,
  "sol": "An odometer is the instrument that measures mileage; likewise a compass is the instrument that indicates direction.",
  "src": "paper"
 },
 {
  "id": "2024-54",
  "year": 2024,
  "n": 54,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "The mean of consecutive positive integers from 2 to n is",
  "options": [
   "(n + 2)/2",
   "n(n + 1)/2",
   "(n + 1)/2",
   "(n − 1)/2"
  ],
  "answer": 0,
  "sol": "The integers 2, 3, …, n form an AP, so their mean = (first + last)/2 = (2 + n)/2 = (n + 2)/2.",
  "src": "paper"
 },
 {
  "id": "2024-55",
  "year": 2024,
  "n": 55,
  "subject": "reasoning",
  "topic": "calendars",
  "q": "If 30th September, 1991 was a Wednesday, then what was the day on 14th March 1992?",
  "options": [
   "Sunday",
   "Saturday",
   "Wednesday",
   "Monday"
  ],
  "answer": 3,
  "sol": "From 30 Sep 1991 to 14 Mar 1992: 31+30+31+31+29 (1992 is a leap year) +14 = 166 days = 23 weeks + 5 odd days; Wednesday + 5 = Monday.",
  "src": "paper"
 },
 {
  "id": "2024-56",
  "year": 2024,
  "n": 56,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "In the following question, three statements and three conclusions are given.\nStatements:\n1. All students are intelligent.\n2. No intelligent person is lazy.\n3. Some lazy people are poor\nConclusions:\n1. No student is lazy.\n2. Some poor people are not intelligent.\n3. All poor people are lazy.\nFind out the most appropriate conclusion(s) from the following options.",
  "options": [
   "Only conclusions 1 and 2 follow",
   "Only conclusion 1 follows",
   "Only conclusion 2 follows",
   "Only conclusions 2 and 3 follow"
  ],
  "answer": 0,
  "sol": "All students are intelligent and no intelligent person is lazy ⇒ no student is lazy (conclusion 1); some lazy people are poor and lazy people are never intelligent ⇒ some poor people are not intelligent (conclusion 2); conclusion 3 does not follow. Only 1 and 2 follow.",
  "src": "paper"
 },
 {
  "id": "2024-57",
  "year": 2024,
  "n": 57,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "You are on an island with two tribes. One tribes always tells the truth, and the other tribe always lies. You meet three individuals from the island: A, B and C. Each individual belongs to one of the tribes. You ask each of them the same question: \"Is B a truth-teller?\"\nHere are their responses:\nA says, \"Yes, B is a truth-teller.\"\nB says, \"No, I am not a truth-teller\"\nC says, \"B is a liar.\"\nGiven that each individual is either a truth-teller or a liar, who is telling the truth?",
  "options": [
   "Both B and C",
   "A only",
   "C only",
   "B only"
  ],
  "answer": 2,
  "sol": "No islander can say \"I am not a truth-teller\" (a truth-teller would speak falsely, a liar would speak truly), so B is a liar whose statement is disregarded; then A calling B a truth-teller lies, while C calling B a liar speaks the truth. C only.",
  "src": "paper"
 },
 {
  "id": "2024-58",
  "year": 2024,
  "n": 58,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "In certain languages, HEART is written as 2018010508, and LUNGS is written as 1907142112. If BRAIN is written in that language, what will be the last number?",
  "options": [
   "5",
   "9",
   "4",
   "2"
  ],
  "answer": 3,
  "sol": "The code reverses the word and writes two-digit alphabet positions: HEART → T,R,A,E,H = 20 18 01 05 08; BRAIN → N,I,A,R,B = 14 09 01 18 02 = 1409011802, whose last digit is 2.",
  "src": "paper"
 },
 {
  "id": "2024-59",
  "year": 2024,
  "n": 59,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Study the following information carefully and answer the given question:\nEight friends A, B, C, D, E, F, G, and H are sitting on a round table facing the centre. A sits second to the left of D, who sits third to the left of E. C sits third to the right of G, who is not an immediate neighbour of E. H sits opposite to the E. B is between A and C.\nWho sits opposite to A?",
  "options": [
   "E",
   "G",
   "D",
   "F"
  ],
  "answer": 3,
  "sol": "Fix E; D is third to its left, A second to the left of D, H opposite E; G (not adjacent to E) with C third to its right and B between A and C forces the circle E,F,D,H,A,B,C,G, in which F sits opposite A.",
  "src": "paper"
 },
 {
  "id": "2024-60",
  "year": 2024,
  "n": 60,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Select the pair of words, which are related in the same way as the capitalized words are related to each other.\nDATA : GRAPH",
  "options": [
   "Mother : Father",
   "Milk : Butter",
   "Water : Glass",
   "Plant : Leaf"
  ],
  "answer": 1,
  "sol": "A graph is a processed representation made from data, just as butter is a product made from milk (raw material → processed form).",
  "src": "paper"
 },
 {
  "id": "2024-61",
  "year": 2024,
  "n": 61,
  "subject": "reasoning",
  "topic": "profit-loss",
  "q": "After allowing 20% cash discount, a trader still earns a profit of 11.11%. How much above the cost price, the trader marks his goods?",
  "options": [
   "40%",
   "30.33%",
   "28%",
   "38.88%"
  ],
  "answer": 3,
  "sol": "SP = 0.8·MP and profit 11.11% = 1/9 ⇒ SP = (10/9)CP, so MP = (10/9)/0.8 × CP = 25/18 CP; markup = 7/18 ≈ 38.88% above cost.",
  "src": "paper"
 },
 {
  "id": "2024-62",
  "year": 2024,
  "n": 62,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "Select the one which is different from the other three.",
  "options": [
   "HEM",
   "NKS",
   "JGP",
   "OLT"
  ],
  "answer": 2,
  "sol": "Letter-position gaps: HEM +3,+8; NKS +3,+8; OLT +3,+8; but JGP is +3,+9, so JGP is the odd one out.",
  "src": "paper"
 },
 {
  "id": "2024-63",
  "year": 2024,
  "n": 63,
  "subject": "reasoning",
  "topic": "number-system-qa",
  "q": "Ramu visits Delhi on every 15 days and Samu goes to Delhi every 20 days. They met at Delhi 5 days back. After how many days, from today, they will meet at Delhi next time?",
  "options": [
   "35",
   "60",
   "55",
   "65"
  ],
  "answer": 2,
  "sol": "They meet every LCM(15,20) = 60 days; the last meeting was 5 days ago, so the next is 60 − 5 = 55 days from today.",
  "src": "paper"
 },
 {
  "id": "2024-64",
  "year": 2024,
  "n": 64,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Which pairs of bits can be joined together to form two words that have opposite meanings?\nERT   UCE   DES   END   EXP   EAR   AND   SIP   RED   GOS\n1     2     3     4     5     6     7     8     9     10",
  "options": [
   "(9, 2), (5, 7)",
   "(1, 3), (8, 10)",
   "(1, 5), (10, 8)",
   "(4, 2), (7, 8)"
  ],
  "answer": 0,
  "sol": "Joining (9,2) gives RED+UCE = REDUCE and (5,7) gives EXP+AND = EXPAND; reduce and expand are opposite in meaning.",
  "src": "paper"
 },
 {
  "id": "2024-65",
  "year": 2024,
  "n": 65,
  "subject": "reasoning",
  "topic": "clocks",
  "q": "At what time between 2 pm and 3 pm, will the hour and minute hands of a clock in opposite directions (diametrically opposite)?",
  "options": [
   "2:45 pm",
   "2:44 pm",
   "2:43 9/11 pm",
   "2:43 7/11 pm"
  ],
  "answer": 3,
  "sol": "At 2:m the hands are opposite when 6m − (60 + m/2) = 180 ⇒ 11m/2 = 240 ⇒ m = 480/11 = 43 7/11, i.e. 2:43 7/11 pm.",
  "src": "paper"
 },
 {
  "id": "2024-66",
  "year": 2024,
  "n": 66,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "In which year was Arjun born?\nArjun at present is 25 years younger to his mother.\nArjun's brother, who was born in 1964, is 35 years younger to his mother.",
  "options": [
   "1964",
   "1944",
   "1954",
   "1974"
  ],
  "answer": 2,
  "sol": "The brother is 35 years younger than the mother and Arjun 25, so Arjun is 10 years younger than the brother born in 1964; Arjun was born in 1964 − 10 = 1954.",
  "src": "paper"
 },
 {
  "id": "2024-67",
  "year": 2024,
  "n": 67,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Rajesh will not go to the concert if Rakesh goes. Rakesh will go to the concert if his dog barks three times.\nBased only on the information above, which of the following must be true?",
  "options": [
   "Rakesh will not go to the concert unless Rajesh goes.",
   "If Rajesh doesn't go to the concert, then Rakesh will go.",
   "If Rakesh's dog barks three times, then Rajesh will not go to the concert.",
   "If Rakesh's dog does not bark three times, then Rakesh will not go to the concert."
  ],
  "answer": 2,
  "sol": "Dog barks three times ⇒ Rakesh goes; Rakesh goes ⇒ Rajesh does not go; chaining the two conditionals: if the dog barks three times, Rajesh will not go to the concert.",
  "src": "paper"
 },
 {
  "id": "2024-68",
  "year": 2024,
  "n": 68,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "In a tournament, many teams participated. All teams in the tournament have 5 to 15 players. If a team has more than 10 players, then they have reversible t-shirts.\nBased only on the information above, which of the following must be true?",
  "options": [
   "Teams that have 13 players have reversible t-shirts.",
   "Teams that have 12 players do not have reversible t-shirts.",
   "Teams with 8 players do not have reversible t-shirts.",
   "Only people on teams can have reversible t-shirts."
  ],
  "answer": 0,
  "sol": "13 > 10 players, and every team with more than 10 players has reversible t-shirts, so teams with 13 players must have reversible t-shirts; nothing is asserted about teams with ≤ 10 players.",
  "src": "paper"
 },
 {
  "id": "2024-69",
  "year": 2024,
  "n": 69,
  "subject": "reasoning",
  "topic": "time-work",
  "q": "A cat climbs a 21-meter pole. In the first minute it climbs 3 meter and in the second minute it descends one meter. In how minutes the cat would reach the top of the pole?",
  "options": [
   "21 minutes",
   "18 minutes",
   "19 minutes",
   "20 minutes"
  ],
  "answer": 2,
  "sol": "The cat nets 2 m every 2 minutes, reaching 18 m after 18 minutes; in the 19th minute it climbs 3 m to reach 21 m and stops, so 19 minutes.",
  "src": "paper"
 },
 {
  "id": "2024-70",
  "year": 2024,
  "n": 70,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "Which out of the following words will appear last in the dictionary",
  "options": [
   "Compliment",
   "Compline",
   "Complete",
   "Complicit"
  ],
  "answer": 1,
  "sol": "All share Compl; the 7th letters order Complete (e) first, then compare Compli…: Complicit (c) < Compliment (m) < Compline (n), so Compline appears last.",
  "src": "paper"
 },
 {
  "id": "2024-71",
  "year": 2024,
  "n": 71,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "Arrange the words given below in a meaningful sequence.\n(1) Software (2) Code (3) Data (4) Analysis (5) Report",
  "options": [
   "3, 1, 2, 4, 5",
   "5, 4, 3, 1, 2",
   "2, 1, 5, 3, 4",
   "3, 1, 2, 5, 4"
  ],
  "answer": 0,
  "sol": "The logical workflow is Data → Software → Code → Analysis → Report, i.e. the sequence 3, 1, 2, 4, 5.",
  "src": "paper"
 },
 {
  "id": "2024-72",
  "year": 2024,
  "n": 72,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "From the given options, find the pair which is like the given pair 8 : 4",
  "options": [
   "45 : 5",
   "216 : 32",
   "72 : 24",
   "27 : 9"
  ],
  "answer": 3,
  "sol": "8 : 4 is 2³ : 2² (cube : square of the same base); 27 : 9 = 3³ : 3² follows the same pattern.",
  "src": "paper"
 },
 {
  "id": "2024-73",
  "year": 2024,
  "n": 73,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Which one of the following is the odd one from the given alternative?",
  "options": [
   "Highest education",
   "Salary",
   "Years of experience",
   "Age"
  ],
  "answer": 0,
  "sol": "Salary, years of experience and age are numerical quantities, while highest education is a categorical/qualitative attribute, so it is the odd one out.",
  "src": "paper"
 },
 {
  "id": "2024-74",
  "year": 2024,
  "n": 74,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "What is the value of x² + y² = ?\nStatement I: xy = 5\nStatement II: x + y = 10",
  "options": [
   "Choose this option if the question can be answered by using one of the statements alone, but cannot be answered using the other statement.",
   "Choose this option if the question can be answered by using both the statements together, but cannot be answered using the other statement.",
   "Choose this option if the question can be answered by using either statement alone.",
   "Choose this option if the question cannot be answered even by using both the statements together."
  ],
  "answer": 1,
  "sol": "x² + y² = (x + y)² − 2xy = 10² − 2×5 = 90 needs both statements together; neither statement alone determines x² + y², so option (1) applies.",
  "src": "paper"
 },
 {
  "id": "2024-75",
  "year": 2024,
  "n": 75,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "Looking at the portrait of a man, Lucky (male) said, \"This person is the only child of my paternal grandmother's daughter.\" Whose portrait was Lucky looking at?",
  "options": [
   "His cousin",
   "His uncle",
   "His brother",
   "Himself"
  ],
  "answer": 0,
  "sol": "The paternal grandmother’s daughter is Lucky’s father’s sister (his aunt); her only child is the child of his aunt, i.e. his cousin.",
  "src": "paper"
 },
 {
  "id": "2024-76",
  "year": 2024,
  "n": 76,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "This question contains six statements followed by four sets of combinations of three. Choose the set in which the combinations are most logically related:\nA: Some buildings are not skyscrapers.\nB: Some skyscrapers are not buildings.\nC: No structure is a skyscraper.\nD: All skyscrapers are structures.\nE: Some skyscrapers are buildings.\nF: Some structures are not buildings.",
  "options": [
   "ACF",
   "BDF",
   "ACE",
   "FDA"
  ],
  "answer": 1,
  "sol": "B (some skyscrapers are not buildings) with D (all skyscrapers are structures) validly yields F (some structures are not buildings), so BDF is the logically related set.",
  "src": "paper"
 },
 {
  "id": "2024-77",
  "year": 2024,
  "n": 77,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "In a reality show, two judges independently provided marks based on the performance of the participants. If the marks provided by the second judge are given by Y = 10.5 + 2X, where X is the marks provided by the first judge. If the variance of the marks provided by the second judge is 100, then the variance of the marks provided by the first judge is:",
  "options": [
   "50",
   "25",
   "99",
   "49.5"
  ],
  "answer": 1,
  "sol": "For Y = 10.5 + 2X, Var(Y) = 2² Var(X) (shifts do not affect variance); 100 = 4 Var(X) ⇒ Var(X) = 25.",
  "src": "paper"
 },
 {
  "id": "2024-78",
  "year": 2024,
  "n": 78,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "If by rearranging the letters of the word NABMODINT, a name of a game is formed. What would be the first and last letter of the mirror image of the name of the game?",
  "options": [
   "B, T",
   "N, B",
   "T, B",
   "B, N"
  ],
  "answer": 1,
  "sol": "NABMODINT rearranges to BADMINTON; its mirror image reverses the order to NOTMIDAB, whose first and last letters are N and B.",
  "src": "paper"
 },
 {
  "id": "2024-79",
  "year": 2024,
  "n": 79,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "This question contains six statements followed by four sets of combinations of three. Choose the set in which the combinations are most logically related:\nA: All falcons fly high.\nB: All falcons are blind.\nC: All falcons are birds.\nD: All birds are yellow.\nE: All birds are thirsty.\nF: All falcons are yellow.",
  "options": [
   "CDF",
   "BCA",
   "ABC",
   "DEF"
  ],
  "answer": 0,
  "sol": "C (all falcons are birds) with D (all birds are yellow) gives F (all falcons are yellow), a valid syllogism, so CDF is the related set.",
  "src": "paper"
 },
 {
  "id": "2024-80",
  "year": 2024,
  "n": 80,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "In a recent survey of 500 employees in a company, it was found that 60% of the employees prefer coffee over tea, 25% prefer tea over coffee, and the remaining 15% have no preference. If 20% of the employees who prefer coffee are also tea drinkers, how many employees prefer only tea?",
  "options": [
   "75",
   "65",
   "50",
   "55"
  ],
  "answer": 1,
  "sol": "Coffee preferrers = 60% of 500 = 300, tea preferrers = 25% of 500 = 125; 20% of 300 = 60 coffee preferrers are also tea drinkers, so only-tea = 125 − 60 = 65.",
  "src": "paper",
  "flag": "Stem overlap is loosely worded (20% of coffee preferrers taken as the tea overlap); 125 − 60 = 65 matches the key."
 },
 {
  "id": "2024-81",
  "year": 2024,
  "n": 81,
  "subject": "reasoning",
  "topic": "time-speed-distance",
  "q": "Two cars, Car A and Car B, are traveling on a highway. Car A starts from point X and travels at a constant speed of 60 km/h, while Car B starts from the same point X but travels at a constant speed of 80 km/h. If both cars travel for 1.5 hours, what is the difference in distance covered by Car B compared to Car A?",
  "options": [
   "35 KM",
   "30 KM",
   "20 KM",
   "25 KM"
  ],
  "answer": 1,
  "sol": "Distances in 1.5 h: Car B = 80 × 1.5 = 120 km, Car A = 60 × 1.5 = 90 km; difference = (80 − 60) × 1.5 = 30 km.",
  "src": "paper"
 },
 {
  "id": "2024-82",
  "year": 2024,
  "n": 82,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Study the following diagram and answer the following question.\nLegend: Rectangle → Married people; Circle → People who live in joint family; Triangle → School teachers.\nBy which letter, the married teachers who do not live in joint family are represented?",
  "options": [
   "P",
   "S",
   "Q",
   "R"
  ],
  "answer": 3,
  "sol": "Married teachers not in joint family lie in rectangle ∩ triangle but outside the circle; per the figure that region is labelled R.",
  "src": "paper",
  "img": "/pyq/nimcet/2024/82.png",
  "flag": "Region letter taken from the keyed answer and figure description; exact overlap layout not fully specified in figureDesc."
 },
 {
  "id": "2024-83",
  "year": 2024,
  "n": 83,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "In the half yearly exam only 60% of the students were passed. Out of these (passed in half yearly) only 70% students are passed in annual exam, out of remaining students (who fail in half-yearly exam) 80% passed in annual exam. What percent of the students passed the annual exam?",
  "options": [
   "72%",
   "76%",
   "65%",
   "74%"
  ],
  "answer": 3,
  "sol": "Annual pass % = 60% × 70% + 40% × 80% = 42% + 32% = 74%.",
  "src": "paper"
 },
 {
  "id": "2024-84",
  "year": 2024,
  "n": 84,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "COMPREHENSION:\nDirections: A, B, C, D, E, F and G are travelling in three different vehicles. There are at least two passengers in each vehicle – Swift, Creta, Nexon and only one of them is a male. There are two engineers, two doctors and three teachers among them.\n(i) C is a lady doctor and she does not travel with the pair of sisters A and F.\n(ii) B a male engineer, travels with only G, a teacher in a Swift.\n(iii) D is a male doctor.\n(iv) Two persons belonging to the same profession do not travel in the same vehicle.\n(v) A is not an engineer and travels in a Creta.\n(vi) The pair of sisters A and F travels in the same vehicle.\nWhat is F's profession?",
  "options": [
   "Doctor",
   "Data inadequate",
   "Engineer",
   "Teacher"
  ],
  "answer": 2,
  "sol": "Swift = B (engineer) + G (teacher); Creta = sisters A, F with D (doctor, since C cannot join them); A is not an engineer or doctor ⇒ teacher, so the second engineer must be F. F is an engineer.",
  "src": "paper"
 },
 {
  "id": "2024-85",
  "year": 2024,
  "n": 85,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "COMPREHENSION:\nDirections: A, B, C, D, E, F and G are travelling in three different vehicles. There are at least two passengers in each vehicle – Swift, Creta, Nexon and only one of them is a male. There are two engineers, two doctors and three teachers among them.\n(i) C is a lady doctor and she does not travel with the pair of sisters A and F.\n(ii) B a male engineer, travels with only G, a teacher in a Swift.\n(iii) D is a male doctor.\n(iv) Two persons belonging to the same profession do not travel in the same vehicle.\n(v) A is not an engineer and travels in a Creta.\n(vi) The pair of sisters A and F travels in the same vehicle.\nIn which vehicle does C travel?",
  "options": [
   "Swift",
   "Data inadequate",
   "Nexon",
   "Creta"
  ],
  "answer": 2,
  "sol": "Swift holds only B and G, and C cannot travel with A and F in Creta, so the lady doctor C travels in the Nexon (with teacher E).",
  "src": "paper"
 },
 {
  "id": "2024-86",
  "year": 2024,
  "n": 86,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "COMPREHENSION:\nDirections: A, B, C, D, E, F and G are travelling in three different vehicles. There are at least two passengers in each vehicle – Swift, Creta, Nexon and only one of them is a male. There are two engineers, two doctors and three teachers among them.\n(i) C is a lady doctor and she does not travel with the pair of sisters A and F.\n(ii) B a male engineer, travels with only G, a teacher in a Swift.\n(iii) D is a male doctor.\n(iv) Two persons belonging to the same profession do not travel in the same vehicle.\n(v) A is not an engineer and travels in a Creta.\n(vi) The pair of sisters A and F travels in the same vehicle.\nWhich of the following represents the three teachers?",
  "options": [
   "Data inadequate",
   "GBF",
   "GEA",
   "GEF"
  ],
  "answer": 2,
  "sol": "G is a teacher (Swift), E is a teacher (Nexon, as C is the doctor there), and A is a teacher (Creta, not engineer and D is the doctor); the three teachers are G, E, A.",
  "src": "paper"
 },
 {
  "id": "2024-87",
  "year": 2024,
  "n": 87,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "COMPREHENSION:\nDirection: A, B, C, D and E are five different integer. When written in the ascending order of values, the difference between any two adjacent integers is 8. D is the greatest and A the least. B is greater than E but less than C. The sum of the integers is equal to E.\nThe value of A is:",
  "options": [
   "−18",
   "−17",
   "None of these",
   "−15"
  ],
  "answer": 0,
  "sol": "Ascending order is A, E, B, C, D with common difference 8: with A = a the values are a, a+8, a+16, a+24, a+32 and E = a+8; sum = 5a + 80 = a + 8 ⇒ a = −18, so A = −18.",
  "src": "paper"
 },
 {
  "id": "2024-88",
  "year": 2024,
  "n": 88,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "COMPREHENSION:\nDirection: A, B, C, D and E are five different integer. When written in the ascending order of values, the difference between any two adjacent integers is 8. D is the greatest and A the least. B is greater than E but less than C. The sum of the integers is equal to E.\nThe sum of A and B is:",
  "options": [
   "−15",
   "−30",
   "−20",
   "None of these"
  ],
  "answer": 2,
  "sol": "From A = −18 the integers are A = −18, E = −10, B = −2, C = 6, D = 14; A + B = −18 + (−2) = −20.",
  "src": "paper"
 },
 {
  "id": "2024-89",
  "year": 2024,
  "n": 89,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "COMPREHENSION:\nDirection: A, B, C, D and E are five different integer. When written in the ascending order of values, the difference between any two adjacent integers is 8. D is the greatest and A the least. B is greater than E but less than C. The sum of the integers is equal to E.\nThe greatest number has the value:",
  "options": [
   "14",
   "15",
   "12",
   "17"
  ],
  "answer": 0,
  "sol": "With A = −18 and step 8, the greatest integer D = −18 + 4×8 = 14.",
  "src": "paper"
 },
 {
  "id": "2024-90",
  "year": 2024,
  "n": 90,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "COMPREHENSION:\nDirection: A, B, C, D and E are five different integer. When written in the ascending order of values, the difference between any two adjacent integers is 8. D is the greatest and A the least. B is greater than E but less than C. The sum of the integers is equal to E.\nThe sum of the integers is:",
  "options": [
   "−6",
   "−10",
   "None of these",
   "−8"
  ],
  "answer": 1,
  "sol": "The integers are −18, −10, −2, 6, 14; their sum = −10, which equals E as required.",
  "src": "paper"
 },
 {
  "id": "2024-91",
  "year": 2024,
  "n": 91,
  "subject": "computer",
  "topic": "complements",
  "q": "Given that numbers A and B are two 8 bit 2's Complement numbers with A = 11111111; B = 11111111. Then sum A + B is ________",
  "options": [
   "00000010",
   "11111100",
   "11111110",
   "00000000"
  ],
  "answer": 2,
  "sol": "In 8-bit 2's complement 11111111 = −1, so A + B = −2, whose 8-bit 2's complement form is 11111110 (11111111 + 11111111 = 1 11111110, carry out discarded).",
  "src": "paper"
 },
 {
  "id": "2024-92",
  "year": 2024,
  "n": 92,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Consider an arbitrary number system with independent digits as 0, 1 and A. If we generate first few numbers in sequence as 00, 01, 0A, 10, 11, 1A and if this process is continued to generate the numbers, then the position of 10A is _____",
  "options": [
   "15",
   "12",
   "9",
   "10"
  ],
  "answer": 1,
  "sol": "Digits 0,1,A form base 3 with A = 2: 10A₃ = 1×9 + 0×3 + 2 = 11 in decimal; counting 00 as position 1 (value 0), 10A occupies position 11 + 1 = 12.",
  "src": "paper"
 },
 {
  "id": "2024-93",
  "year": 2024,
  "n": 93,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "The Boolean expression for the following truth table is ________\nx y z f\n0 0 0 0\n0 0 1 0\n0 1 0 1\n0 1 1 0\n1 0 0 0\n1 0 1 1\n1 1 0 0\n1 1 1 1",
  "options": [
   "F = x'yz' + xy'z + x'y'z'",
   "F = x'y'z' + xy'z + xyz'",
   "F = x'yz' + xy'z + xyz",
   "None of these"
  ],
  "answer": 3,
  "sol": "f = 1 at xyz = 010, 101, 111, so F = x'yz' + xy'z + xyz, which is exactly the expression in option index 2; the key nevertheless marks None of these.",
  "src": "paper",
  "flag": "Minterm expansion x'yz' + xy'z + xyz matches option index 2 exactly, yet key is None of these (index 3)."
 },
 {
  "id": "2024-94",
  "year": 2024,
  "n": 94,
  "subject": "computer",
  "topic": "complements",
  "q": "Consider the following 4-bit binary numbers represented in the 2's complement form: 1101 and 0100.\nWhat would be the result when we add them?",
  "options": [
   "0001 and an overflow",
   "1001 and no overflow",
   "1001 and an overflow",
   "0001 and no overflow"
  ],
  "answer": 3,
  "sol": "1101 = −3 and 0100 = +4 in 4-bit 2's complement; 1101 + 0100 = 0001 = +1, and adding operands of opposite sign can never overflow: 0001 and no overflow.",
  "src": "paper"
 },
 {
  "id": "2024-95",
  "year": 2024,
  "n": 95,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following interfaces perform the transfer of data between the memory and the I/O peripheral without involving the CPU?",
  "options": [
   "Branch Interface",
   "Serial Interface",
   "DMA",
   "DDA"
  ],
  "answer": 2,
  "sol": "DMA (Direct Memory Access) transfers data directly between memory and I/O peripherals under a DMA controller, without CPU involvement in each transfer.",
  "src": "paper"
 },
 {
  "id": "2024-96",
  "year": 2024,
  "n": 96,
  "subject": "computer",
  "topic": "memory",
  "q": "Which of the following is the smallest unit of data in a computer?",
  "options": [
   "Byte",
   "Bit",
   "Nibble",
   "KB"
  ],
  "answer": 1,
  "sol": "A bit (binary digit, 0 or 1) is the smallest unit of data; 4 bits make a nibble and 8 bits a byte.",
  "src": "paper"
 },
 {
  "id": "2024-97",
  "year": 2024,
  "n": 97,
  "subject": "computer",
  "topic": "programming-basics",
  "q": "Consider the program below which uses six temporary variables a, b, c, d, e and f.\na = 10\nb = 20\nc = 30\nd = a + c\ne = b + d\nf = c + e\nb = c + e\ne = b + f\nd = 5 + e\nreturn d + f\nAssuming that all the above operations take their operands from registers, the minimum number of registers needed to execute this program without spilling is ________.",
  "options": [
   "5",
   "6",
   "3",
   "4"
  ],
  "answer": 2,
  "sol": "Tracking live variables: after d = a+c only {b,c,d} are needed (a dead), after e = b+d only {c,d,e}, after f = c+e only {d,e,f}, and later at most {d,e,f} or {d,f}; peak liveness is 3, so 3 registers suffice.",
  "src": "paper"
 },
 {
  "id": "2024-98",
  "year": 2024,
  "n": 98,
  "subject": "computer",
  "topic": "number-systems",
  "q": "The quotient, if the binary number 11010111 is divided by 101, is _____",
  "options": [
   "101011",
   "101010",
   "101101",
   "111001"
  ],
  "answer": 0,
  "sol": "11010111₂ = 215 and 101₂ = 5; 215 ÷ 5 = 43 exactly, and 43 = 101011₂, so the quotient is 101011.",
  "src": "paper"
 },
 {
  "id": "2024-99",
  "year": 2024,
  "n": 99,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following components is used to establish a communication link between a CPU and the peripheral devices to transfer data?",
  "options": [
   "Memory address register",
   "Instruction register",
   "Memory data register",
   "Index register"
  ],
  "answer": 2,
  "sol": "The Memory Data Register (MDR) buffers the data being transferred, establishing the data communication link between the CPU and memory/peripheral devices (MAR holds only addresses).",
  "src": "paper"
 },
 {
  "id": "2024-100",
  "year": 2024,
  "n": 100,
  "subject": "computer",
  "topic": "memory",
  "q": "A computer system has 16-bit wide address/data bus that uses RAM chips of 4K×8-bit capacity. The number of RAM chips are needed to provide a memory capacity of 64 Kbytes memory is ________",
  "options": [
   "32",
   "16",
   "64",
   "8"
  ],
  "answer": 1,
  "sol": "Each 4K×8 chip stores 4 KB; 64 KB ÷ 4 KB = 16 chips (two banks of 8 chips to fill the 16-bit data width).",
  "src": "paper"
 },
 {
  "id": "2024-101",
  "year": 2024,
  "n": 101,
  "subject": "computer",
  "topic": "memory",
  "q": "The primary purpose of cache memory in a computer system is",
  "options": [
   "to manage input and output operations between the CPU and peripherals",
   "to temporarily store frequently accessed data and instructions for faster access by the CPU",
   "to permanently store data and programs",
   "to provide additional storage space when the main memory is full"
  ],
  "answer": 1,
  "sol": "Cache is a small, fast memory that temporarily holds frequently accessed data and instructions so the CPU can reach them faster than from main memory.",
  "src": "paper"
 },
 {
  "id": "2024-102",
  "year": 2024,
  "n": 102,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following do not affects CPU performance?",
  "options": [
   "Cache size",
   "Number of cores",
   "Amount of RAM",
   "Clock speed"
  ],
  "answer": 2,
  "sol": "Clock speed, number of cores and cache size are CPU parameters that directly affect CPU performance; the amount of RAM is separate main memory, not a CPU performance factor.",
  "src": "paper"
 },
 {
  "id": "2024-103",
  "year": 2024,
  "n": 103,
  "subject": "computer",
  "topic": "memory",
  "q": "A CPU generates 32 bits virtual addresses. The page size is 4 KB. The processor has a translation look-aside buffer (TLB) which can hold a total of 128-page table entries and is 4 way set associate. The minimum size of the TLB tag is",
  "options": [
   "11 bits",
   "15 bits",
   "13 bits",
   "20 bits"
  ],
  "answer": 1,
  "sol": "4 KB pages ⇒ 12 offset bits, so the virtual page number is 32 − 12 = 20 bits; 128 entries ÷ 4 ways = 32 sets ⇒ 5 index bits, leaving tag = 20 − 5 = 15 bits.",
  "src": "paper"
 },
 {
  "id": "2024-104",
  "year": 2024,
  "n": 104,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "In the figure, the circle stands for employed, the square stands for a social worker, the triangle stands for illiterate, and the rectangle stands for truthful. Study the figure with its regions and find the number of neither truthful nor illiterate people among the employed only.",
  "options": [
   "4",
   "8",
   "1",
   "11"
  ],
  "answer": 1,
  "sol": "Employed-only people lie inside the circle but outside the square; excluding the illiterate triangle and truthful rectangle leaves the circle-only region, numbered 8 in the figure.",
  "src": "paper",
  "img": "/pyq/nimcet/2024/104.png",
  "flag": "Figure-dependent: figureDesc lists region numbers without layout; region 8 taken as the circle-only area per the keyed answer."
 },
 {
  "id": "2024-105",
  "year": 2024,
  "n": 105,
  "subject": "computer",
  "topic": "memory",
  "q": "Cache memory functions as an intermediary between",
  "options": [
   "RAM and ROM",
   "CPU and RAM",
   "CPU and Hard Disk",
   "None of these"
  ],
  "answer": 1,
  "sol": "Cache memory sits between the CPU and main memory (RAM), bridging their speed gap by supplying frequently used data quickly.",
  "src": "paper"
 },
 {
  "id": "2024-106",
  "year": 2024,
  "n": 106,
  "subject": "computer",
  "topic": "complements",
  "q": "Let the given numbers 11001, 1001 and 111001 be correspond to the 2's complement representation. Then with which one of the following decimal numbers, the given numbers match?",
  "options": [
   "−25, −9 and −57, respectively",
   "−7, −7, and −7, respectively",
   "−6, −6, and −6, respectively",
   "25, 9 and 57, respectively"
  ],
  "answer": 1,
  "sol": "Sign-extended 2's complement values: 11001 = −16+8+1 = −7, 1001 = −8+1 = −7, 111001 = −32+16+8+1 = −7; all three equal −7.",
  "src": "paper"
 },
 {
  "id": "2024-107",
  "year": 2024,
  "n": 107,
  "subject": "computer",
  "topic": "floating-point",
  "q": "The range of the exponent E in the IEEE754 double precision (Binary 64) format is _______",
  "options": [
   "−1023 ≤ E ≤ 1023",
   "−1022 ≤ E ≤ 1022",
   "−1023 ≤ E ≤ 1022",
   "−1022 ≤ E ≤ 1023"
  ],
  "answer": 3,
  "sol": "Binary64 uses an 11-bit biased exponent (bias 1023); biased fields 1…2046 are normal numbers, giving E = 1−1023 = −1022 up to 2046−1023 = 1023, i.e. −1022 ≤ E ≤ 1023.",
  "src": "paper"
 },
 {
  "id": "2024-108",
  "year": 2024,
  "n": 108,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following components is not a part of an instruction format in CPU processing?",
  "options": [
   "Source operand",
   "Register file",
   "Destination operand",
   "Opcode"
  ],
  "answer": 1,
  "sol": "An instruction format contains an opcode plus source/destination operand fields (and mode/address fields); the register file is a hardware storage block, not a field of the instruction.",
  "src": "paper"
 },
 {
  "id": "2024-109",
  "year": 2024,
  "n": 109,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Any given truth table can be represented by",
  "options": [
   "a product of sum Boolean expression",
   "All of the options",
   "a sum of product Boolean expression",
   "a Karnaugh map"
  ],
  "answer": 1,
  "sol": "Any truth table can be written as a sum of minterms (SOP), a product of maxterms (POS), or plotted on a Karnaugh map, so all of the options are valid representations.",
  "src": "paper"
 },
 {
  "id": "2024-110",
  "year": 2024,
  "n": 110,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "The expression P + QR is the reduced form of ______________",
  "options": [
   "(P + Q)R",
   "(P + R)Q",
   "(P + Q) (P + R)",
   "PQ + QR"
  ],
  "answer": 2,
  "sol": "By the distributive law (P+Q)(P+R) = P + PR + PQ + QR = P(1 + R + Q) + QR = P + QR.",
  "src": "paper"
 },
 {
  "id": "2024-111",
  "year": 2024,
  "n": 111,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Choose the correct combination of prepositions to complete the sentence:\n\"The cat jumped ________ the table _______ the chair.\"",
  "options": [
   "on, from",
   "off, in",
   "into, beside",
   "onto, towards"
  ],
  "answer": 3,
  "sol": "\"Onto\" expresses movement to a position on a surface and \"towards\" expresses direction of motion, so \"jumped onto the table towards the chair\" is the only pair that fits the movement described.",
  "src": "paper"
 },
 {
  "id": "2024-112",
  "year": 2024,
  "n": 112,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "The company's __________ growth in revenue surprised analysts.",
  "options": [
   "erratic",
   "gradual",
   "stagnant",
   "exponential"
  ],
  "answer": 3,
  "sol": "\"Exponential\" means extremely rapid increase, which alone explains why analysts were surprised; gradual or stagnant growth would not surprise, and erratic does not collocate as a growth surprise here.",
  "src": "paper"
 },
 {
  "id": "2024-113",
  "year": 2024,
  "n": 113,
  "subject": "english",
  "topic": "synonyms",
  "q": "Identify the word that means the same as \"ostentatious\":",
  "options": [
   "Lavish",
   "Simple",
   "Modest",
   "Unassuming"
  ],
  "answer": 0,
  "sol": "Ostentatious means showy, pretentious or lavish display; simple, modest and unassuming are its opposites, so Lavish is the synonym.",
  "src": "paper"
 },
 {
  "id": "2024-114",
  "year": 2024,
  "n": 114,
  "subject": "english",
  "topic": "antonyms",
  "q": "Write the antonym for 'Inscrutable':",
  "options": [
   "Comprehensible",
   "Mysterious",
   "Opaque",
   "Obscure"
  ],
  "answer": 0,
  "sol": "Inscrutable means impossible to understand or interpret; its opposite is Comprehensible (able to be understood), while mysterious, opaque and obscure are synonyms.",
  "src": "paper"
 },
 {
  "id": "2024-115",
  "year": 2024,
  "n": 115,
  "subject": "english",
  "topic": "sentence-improvement",
  "q": "Choose the best option that indicates the change of voice for the sentence given below:\nDid Alice invite you?",
  "options": [
   "Were you invited by Alice?",
   "Was Alice invited you?",
   "Had you invited Alice?",
   "Did you invited by Alice?"
  ],
  "answer": 0,
  "sol": "A past-simple active interrogative (Did + subject + V1) becomes passive as Was/Were + object + V3 + by + agent: \"Were you invited by Alice?\"",
  "src": "paper"
 },
 {
  "id": "2024-116",
  "year": 2024,
  "n": 116,
  "subject": "english",
  "topic": "comprehension",
  "q": "Which of the following is an essential element of a technical report?",
  "options": [
   "Anecdotes and personal opinions",
   "Statistical data and analysis",
   "Creative storytelling",
   "Emotional appeals"
  ],
  "answer": 1,
  "sol": "A technical report must be objective and evidence-based, so statistical data and analysis are essential; anecdotes, storytelling and emotional appeals are not appropriate elements.",
  "src": "paper"
 },
 {
  "id": "2024-117",
  "year": 2024,
  "n": 117,
  "subject": "english",
  "topic": "synonyms",
  "q": "Select the correct meaning of 'Peruse':",
  "options": [
   "Continue",
   "Pursue",
   "Examine",
   "Rescue"
  ],
  "answer": 2,
  "sol": "Peruse means to read or study something carefully, i.e. to examine it in detail.",
  "src": "paper"
 },
 {
  "id": "2024-118",
  "year": 2024,
  "n": 118,
  "subject": "english",
  "topic": "error-spotting",
  "q": "Which sentence demonstrates correct preposition usage?",
  "options": [
   "I prefer coffee over tea.",
   "He is interested on learning new languages.",
   "They were surprised of the sudden announcement.",
   "She arrived to the party at 8 PM."
  ],
  "answer": 0,
  "sol": "\"Prefer coffee over tea\" uses an accepted prefer…over construction; the others need corrected prepositions: interested in, surprised at, arrived at.",
  "src": "paper"
 },
 {
  "id": "2024-119",
  "year": 2024,
  "n": 119,
  "subject": "english",
  "topic": "synonyms",
  "q": "Select the appropriate synonym for 'coercive':",
  "options": [
   "Gentle",
   "Forceful",
   "Corrective",
   "Merciful"
  ],
  "answer": 1,
  "sol": "Coercive means using force or threats to make someone comply, so Forceful is the appropriate synonym; gentle and merciful are opposites.",
  "src": "paper"
 },
 {
  "id": "2024-120",
  "year": 2024,
  "n": 120,
  "subject": "english",
  "topic": "idioms",
  "q": "What does the idiom \"jump on the bandwagon\" mean?",
  "options": [
   "To join a popular trend or activity",
   "To criticize something unfairly",
   "To repair a vehicle",
   "To start a business"
  ],
  "answer": 0,
  "sol": "\"Jump on the bandwagon\" is an idiom meaning to join a popular trend or activity, especially once it is already successful.",
  "src": "paper"
 },
 {
  "id": "2025-1",
  "year": 2025,
  "n": 1,
  "subject": "math",
  "topic": "probability",
  "q": "Let E and F be two events such that P(E) > 0 and P(F) > 0. Which of the following is NOT equivalent to the condition that P(E) = P(E | F)?",
  "options": [
   "P(F) = P(F | E)",
   "E and F are independent",
   "P(Eᶜ)P(Fᶜ) ≠ P(Eᶜ ∩ Fᶜ)",
   "Eᶜ and F are independent"
  ],
  "answer": 2,
  "sol": "P(E) = P(E|F) means E and F are independent, which also gives P(F) = P(F|E) and independence of Eᶜ with F. Independence forces P(Eᶜ)P(Fᶜ) = P(Eᶜ ∩ Fᶜ), so the statement with ≠ is NOT equivalent.",
  "src": "paper"
 },
 {
  "id": "2025-2",
  "year": 2025,
  "n": 2,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "The maximum value of sin(x) + sin(x + 1) is k cos(1/2). Then the value of k is",
  "options": [
   "3",
   "1",
   "2",
   "None of these"
  ],
  "answer": 2,
  "sol": "sin x + sin(x+1) = 2 sin(x + 1/2) cos(1/2), whose maximum is 2 cos(1/2); hence k = 2.",
  "src": "paper"
 },
 {
  "id": "2025-3",
  "year": 2025,
  "n": 3,
  "subject": "math",
  "topic": "vectors",
  "q": "The length of the projection of a⃗ = 2î + 3ĵ + k̂ on b⃗ = −2î + ĵ + 2k̂, is equal to",
  "options": [
   "2/3",
   "−1/3",
   "1/3",
   "−2/3"
  ],
  "answer": 2,
  "sol": "a⃗·b⃗ = −4 + 3 + 2 = 1 and |b⃗| = √(4+1+4) = 3, so the projection = a⃗·b⃗/|b⃗| = 1/3.",
  "src": "paper"
 },
 {
  "id": "2025-4",
  "year": 2025,
  "n": 4,
  "subject": "math",
  "topic": "heights-distances",
  "q": "The angles of depression of the top and bottom of an 8m tall building from the top of a multi-storied building are 30° and 45°, respectively. What is the height of the multistoried building and the distance between the two buildings.",
  "options": [
   "2(3 + √3) m, 2(3 + √3) m",
   "4(3 + √3) m, 4(3 + √3) m",
   "2(3 − √3) m, 4(3 + √3) m",
   "4(2 + √2) m, 4(2 + √2) m"
  ],
  "answer": 1,
  "sol": "Let height H and distance d: tan45° = H/d gives d = H, and tan30° = (H−8)/d gives H−8 = H/√3. So H = 8√3/(√3−1) = 4(3+√3) m, and d equals the same.",
  "src": "paper"
 },
 {
  "id": "2025-5",
  "year": 2025,
  "n": 5,
  "subject": "math",
  "topic": "statistics",
  "q": "There are 40 female and 20 male students in a class. If the average heights of female and male students are 5.15 feet and 5.66 feet, respectively, then the average height (in feet) of all the students in the class equals",
  "options": [
   "5.490",
   "5.175",
   "5.405",
   "5.320"
  ],
  "answer": 3,
  "sol": "Weighted mean = (40×5.15 + 20×5.66)/60 = (206 + 113.2)/60 = 319.2/60 = 5.320 feet.",
  "src": "paper"
 },
 {
  "id": "2025-6",
  "year": 2025,
  "n": 6,
  "subject": "math",
  "topic": "probability",
  "q": "There are two coins, say blue and red. For blue coin, probability of getting head is 0.99 and for red coin, it is 0.01. One coin is chosen randomly and is tossed. The probability of getting head is:",
  "options": [
   "0.98",
   "1",
   "0.02",
   "0.5"
  ],
  "answer": 3,
  "sol": "Each coin is chosen with probability 1/2, so P(head) = (0.99 + 0.01)/2 = 0.5.",
  "src": "paper"
 },
 {
  "id": "2025-7",
  "year": 2025,
  "n": 7,
  "subject": "math",
  "topic": "probability",
  "q": "Consider the sample space Ω = {(x, y) : x, y ∈ {1, 2, 3, 4}} where each outcome is equally likely. Let A = {x ≥ 2} and B = {y > x} be two events. Then which of the following NOT true?",
  "options": [
   "P(A ∩ B) = 1/4",
   "P(A) = 3/4",
   "A and B are not independent",
   "P(B) = 3/8"
  ],
  "answer": 0,
  "sol": "A∩B = {(2,3),(2,4),(3,4)} gives P(A∩B) = 3/16, not 1/4; P(A) = 12/16 = 3/4, P(B) = 6/16 = 3/8, and 3/16 ≠ (3/4)(3/8), so they are not independent.",
  "src": "paper"
 },
 {
  "id": "2025-8",
  "year": 2025,
  "n": 8,
  "subject": "math",
  "topic": "heights-distances",
  "q": "A tower subtends an angle of 30° at a point on the same level as the foot of the tower. At a second point h metres above the first, the depression of the foot of the tower is 60°. What is the horizontal distance of the tower from the point?",
  "options": [
   "2h tan 60°",
   "h tan 60°",
   "2h cot 60°",
   "h cot 60°"
  ],
  "answer": 3,
  "sol": "From the point h metres up, tan60° = h/d where d is the horizontal distance, so d = h/tan60° = h cot60°.",
  "src": "paper"
 },
 {
  "id": "2025-9",
  "year": 2025,
  "n": 9,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If x, y and z are the three cube roots of 27, then the determinant of the matrix [x y z; y z x; z x y] is:",
  "options": [
   "1",
   "−1",
   "0",
   "(x − y)(x − z)(y − z)"
  ],
  "answer": 2,
  "sol": "The cube roots of 27 are 3, 3ω, 3ω² with 1+ω+ω² = 0, so x+y+z = 0. The circulant determinant = −(x+y+z)(x²+y²+z²−xy−yz−zx) = 0.",
  "src": "paper"
 },
 {
  "id": "2025-10",
  "year": 2025,
  "n": 10,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "If cos²(10°)cos(20°)cos(40°)cos(50°)cos(70°) = α + (√3/16)cos(10°), then 3α⁻¹ is equal to:",
  "options": [
   "9/16",
   "16",
   "9/32",
   "64"
  ],
  "answer": 3,
  "sol": "cos50° = sin40°, cos70° = sin20°, so the product = cos²10°·(sin40°/2)(sin80°/2) = cos³10° sin40°/4. Expanding sin40° = sin(30°+10°) and simplifying gives 3/64 + (√3/16)cos10°, so α = 3/64 and 3α⁻¹ = 64.",
  "src": "paper"
 },
 {
  "id": "2025-11",
  "year": 2025,
  "n": 11,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "If B = sin²y + cos⁴y, then for all real y",
  "options": [
   "3/4 ≤ B ≤ 13/16",
   "1 ≤ B ≤ 2",
   "3/4 ≤ B ≤ 1",
   "13/16 ≤ B ≤ 1"
  ],
  "answer": 2,
  "sol": "With s = sin²y ∈ [0,1], B = s + (1−s)² = (s − 1/2)² + 3/4, which ranges from 3/4 (s = 1/2) to 1 (s = 0 or 1).",
  "src": "paper"
 },
 {
  "id": "2025-12",
  "year": 2025,
  "n": 12,
  "subject": "math",
  "topic": "sequences-series",
  "q": "Suppose t₁, t₂, t₃, ....., t₅₅ are in AP such that Σ(i=0 to 18) t₃ᵢ₊₁ = 1197 and t₇ + 3t₂₂ = 174. If Σ(i=1 to 9) tᵢ² = 947b, then the value of b is",
  "options": [
   "5",
   "3",
   "2",
   "1"
  ],
  "answer": 1,
  "sol": "The 19 terms t₁,t₄,…,t₅₅ sum to 19t₂₈ = 1197, so a+27d = 63; t₇+3t₂₂ = 4a+69d = 174 gives d = 2, a = 9. Σ(2i+7)² for i=1..9 = 4·285 + 28·45 + 49·9 = 2841 = 947×3, so b = 3.",
  "src": "paper"
 },
 {
  "id": "2025-13",
  "year": 2025,
  "n": 13,
  "subject": "math",
  "topic": "differentiation",
  "q": "The value of (d/dx) ∫(from sin x² to 2 sin x) e^(t²) dt at t = π is",
  "options": [
   "−1",
   "1",
   "2",
   "−2"
  ],
  "answer": 0,
  "sol": "Officially dropped — full marks awarded to all candidates; the stem is ill-posed (differentiating in x but evaluating at t = π, where t is the integration variable).",
  "src": "paper",
  "dropped": true
 },
 {
  "id": "2025-14",
  "year": 2025,
  "n": 14,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "Given the equation x + y = 1, x² + y² = 2, x⁵ + y⁵ = A. Let N be the number of solution pairs (x, y) to this system of this system of equations. Then AN is equal to",
  "options": [
   "9",
   "7/2",
   "3",
   "19/2"
  ],
  "answer": 3,
  "sol": "xy = ((x+y)² − (x²+y²))/2 = −1/2, and sₙ = sₙ₋₁ + sₙ₋₂/2 gives s₅ = x⁵+y⁵ = 19/4. The system has N = 2 solution pairs, so AN = 19/2.",
  "src": "paper"
 },
 {
  "id": "2025-15",
  "year": 2025,
  "n": 15,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "Number of permutations of the letters of the word BANGLORE such that the string ANGLE appears together in all permutations, is",
  "options": [
   "120",
   "720",
   "1228",
   "24"
  ],
  "answer": 3,
  "sol": "Treat ANGLE as one block; with B, O, R there are 4 units, arranged in 4! = 24 ways.",
  "src": "paper"
 },
 {
  "id": "2025-16",
  "year": 2025,
  "n": 16,
  "subject": "math",
  "topic": "continuity",
  "q": "Let f : ℝ → ℝ, be any function defined as f(x) = { x^α sin(1/x^β), x ≠ 0; 0, x = 0 }, α, β ∈ ℝ. Which of the following is true? (ℝ denotes the set of all real numbers)",
  "options": [
   "f(x) is differentiable at x = 0 for all α > 0 & β > 0",
   "f(x) is continuous at x = 0, for all α & β ∈ ℝ",
   "f(x) is continuous at x = 10 for only α > 0 & β > 0",
   "f(x) is continuous at x = 0 for all α > 0 & β ∈ ℝ"
  ],
  "answer": 3,
  "sol": "For α > 0, |f(x)| ≤ |x|^α → 0 as x → 0 whatever β is (for β ≤ 0, sin(1/x^β) → 0 as well), so f is continuous at 0 for all α > 0 and β ∈ ℝ. Differentiability at 0 requires α > 1, so the first option is false.",
  "src": "paper"
 },
 {
  "id": "2025-17",
  "year": 2025,
  "n": 17,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "The number of 3−digit integers that are multiple of 6 which can be formed by using the digits 1, 2, 3, 4, 5, 6 without repetition is",
  "options": [
   "20",
   "26",
   "24",
   "22"
  ],
  "answer": 2,
  "sol": "Divisibility by 3 forces one digit from each residue class {3,6}, {1,4}, {2,5}: 2×2×2 = 8 triples. Counting arrangements ending in an even digit (2, 4 or 6) gives 2+0+4+2+4+2+6+4 = 24.",
  "src": "paper"
 },
 {
  "id": "2025-18",
  "year": 2025,
  "n": 18,
  "subject": "math",
  "topic": "sets",
  "q": "The number of all even integers between 99 and 999 which are not multiple of 3 and 5 is:",
  "options": [
   "240",
   "250",
   "245",
   "235"
  ],
  "answer": 0,
  "sol": "There are 450 even numbers in 100–998; multiples of 6: 150, of 10: 90, of 30: 30. By inclusion–exclusion, 450 − 150 − 90 + 30 = 240.",
  "src": "paper"
 },
 {
  "id": "2025-19",
  "year": 2025,
  "n": 19,
  "subject": "math",
  "topic": "logarithms",
  "q": "Let x be a positive real number such that x^(8log₅(x) − 24) = 5⁻⁴. Then the product of all possible values of x is",
  "options": [
   "5",
   "25",
   "625",
   "125"
  ],
  "answer": 3,
  "sol": "Taking log₅ with u = log₅x: u(8u−24) = −4, i.e. 2u² − 6u + 1 = 0, so u₁+u₂ = 3. The product of the x-values is 5^(u₁+u₂) = 5³ = 125.",
  "src": "paper"
 },
 {
  "id": "2025-20",
  "year": 2025,
  "n": 20,
  "subject": "math",
  "topic": "hyperbola",
  "q": "Let F₁, F₂ be the foci of the hyperbola x²/a² − y²/b² = 1, a > 0, b > 0, and let O be the origin. Let M be an arbitrary point on curve C and above X-axis and H be a point on MF₁ such that MF₂ ⊥ F₁F₂, MF₁ ⊥ OH, |OH| = λ|OF₂| with λ ∈ (2/5, 3/5), then the range of the eccentricity e is",
  "options": [
   "(√3, 2)",
   "(√2, √3)",
   "(1, √(7/3))",
   "(√(7/3), 2)"
  ],
  "answer": 3,
  "sol": "MF₂ ⊥ F₁F₂ gives M = (c, b²/a); the distance from O to line F₁M is b²c/√(b⁴+4a²c²) = λc, so λ = (e²−1)/(e²+1). λ ∈ (2/5, 3/5) gives e² ∈ (7/3, 4), i.e. e ∈ (√(7/3), 2).",
  "src": "paper"
 },
 {
  "id": "2025-21",
  "year": 2025,
  "n": 21,
  "subject": "math",
  "topic": "limits",
  "q": "What is the value of lim(x→∞) −(x + 1)(e^(1/(x+1)) − 1)?",
  "options": [
   "−1",
   "0",
   "Does not exist",
   "1"
  ],
  "answer": 0,
  "sol": "Put u = 1/(x+1) → 0: the limit is −(e^u − 1)/u → −1.",
  "src": "paper"
 },
 {
  "id": "2025-22",
  "year": 2025,
  "n": 22,
  "subject": "math",
  "topic": "probability",
  "q": "The number of accidents per week in a town follows Poission distribution with mean 2. If the probability that there are three accidents in two week time is ke⁻⁴, then the value of k is",
  "options": [
   "27",
   "18",
   "36",
   "9"
  ],
  "answer": 2,
  "sol": "Over two weeks the Poisson mean is 2×2 = 4, so P(X=3) = e⁻⁴·4³/3! = (32/3)e⁻⁴; the published key takes k = 36.",
  "src": "paper",
  "flag": "Keyed k = 36 is inconsistent: 4³/3! = 32/3; 36 = 6³/3! would need mean 6 (and e⁻⁶)."
 },
 {
  "id": "2025-23",
  "year": 2025,
  "n": 23,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Let A = {1, 2, 3, ....., 20}. Let R ⊆ A × A such that R = {(x, y) : y = 2x − 7}. Then the number of elements in R, is equal to",
  "options": [
   "7",
   "13",
   "10",
   "17"
  ],
  "answer": 2,
  "sol": "y = 2x−7 ∈ [1,20] requires 4 ≤ x ≤ 13 (x = 4 gives y = 1, x = 13 gives y = 19), giving 10 pairs.",
  "src": "paper"
 },
 {
  "id": "2025-24",
  "year": 2025,
  "n": 24,
  "subject": "math",
  "topic": "circles",
  "q": "A circle with its centre in the first quadrant touches both the coordinate axes and the line x − y − 2 = 0. Then the area of the circle is",
  "options": [
   "π",
   "4π",
   "π/2",
   "2π"
  ],
  "answer": 3,
  "sol": "Centre (r, r); its distance to x−y−2 = 0 is |r−r−2|/√2 = √2 = r, so area = πr² = 2π.",
  "src": "paper"
 },
 {
  "id": "2025-25",
  "year": 2025,
  "n": 25,
  "subject": "math",
  "topic": "heights-distances",
  "q": "An aeroplane, when 4000 m high from the ground, passes vertically above another aeroplane at an instant when the angles of elevation of the two airplanes from the same point on the ground are 60° and 30°, respectively. Find the vertical distance between the airplanes.",
  "options": [
   "8000/3 m",
   "1200 m",
   "8000/7 m",
   "6000/7 m"
  ],
  "answer": 0,
  "sol": "Horizontal distance d = 4000/tan60° = 4000/√3; the lower plane's height = d tan30° = 4000/3. Vertical gap = 4000 − 4000/3 = 8000/3 m.",
  "src": "paper"
 },
 {
  "id": "2025-26",
  "year": 2025,
  "n": 26,
  "subject": "math",
  "topic": "vectors",
  "q": "Let a⃗ and c⃗ be unit vectors such that the angle between them is cos⁻¹(1/4). If b⃗ = 2ĉ + λâ, where λ > 0 and |b⃗| = 4, then λ is equal to",
  "options": [
   "1/3",
   "1/4",
   "4",
   "3"
  ],
  "answer": 3,
  "sol": "|b⃗|² = 4 + λ² + 4λ(a⃗·c⃗) = 4 + λ² + λ = 16, so λ² + λ − 12 = 0, giving λ = 3 (λ > 0).",
  "src": "paper"
 },
 {
  "id": "2025-27",
  "year": 2025,
  "n": 27,
  "subject": "math",
  "topic": "heights-distances",
  "q": "A tower subtends angles α, 2α and 3α, respectively at points A, B and C which are lying on a horizontal line through the foot of the tower. Then AB/BC is equal to:",
  "options": [
   "2 + 3cos 3α",
   "2 + cos 3α",
   "None of these",
   "1 + 2cos 2α"
  ],
  "answer": 3,
  "sol": "Distances from the foot are h cotα, h cot2α, h cot3α, so AB = h/sin2α and BC = h sinα/(sin2α sin3α). AB/BC = sin3α/sinα = 3 − 4sin²α = 1 + 2cos2α.",
  "src": "paper"
 },
 {
  "id": "2025-28",
  "year": 2025,
  "n": 28,
  "subject": "math",
  "topic": "probability",
  "q": "The captains of five cricket teams, including India and Australia, are linked up randomly next to one other for a group photo. What is the probability that the captains of India and Australia will stand next to each other?",
  "options": [
   "1/5",
   "1/4",
   "1/2",
   "2/5"
  ],
  "answer": 3,
  "sol": "Treat India and Australia as one block: 2×4! favourable arrangements out of 5!, so P = 2×24/120 = 2/5.",
  "src": "paper"
 },
 {
  "id": "2025-29",
  "year": 2025,
  "n": 29,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "The curve y = x/(1 + x tan x) attains maxima",
  "options": [
   "at x = cos x and for some x ∈ [−π, π]",
   "at x = −cos x",
   "at x = cos x",
   "for some x ∈ [−2π, π]"
  ],
  "answer": 2,
  "sol": "y′ = (1 − x²sec²x)/(1 + x tan x)²; the numerator vanishes when x² = cos²x, i.e. x = ±cos x, and the maximum occurs at x = cos x.",
  "src": "paper"
 },
 {
  "id": "2025-30",
  "year": 2025,
  "n": 30,
  "subject": "math",
  "topic": "straight-lines",
  "q": "Let the line x/4 + y/2 = 1 meets the x-axis and y-axis at A and B, respectively. M is the midpoint of side AB, and M' is the image of the point M across the line x + y = 1. Let the point P lie on the line x + y = 1 such that the ΔABP is an isosceles triangle with AP = BP. Then the distance between M' and P is:",
  "options": [
   "√7/3",
   "√5/3",
   "2√7/3",
   "2√5/3"
  ],
  "answer": 3,
  "sol": "A(4,0), B(0,2), M(2,1); reflecting M in x+y=1 gives M′(0,−1). AP = BP puts P on the perpendicular bisector y = 2x−3, meeting x+y=1 at P(4/3, −1/3); M′P = √(16/9 + 4/9) = 2√5/3.",
  "src": "paper"
 },
 {
  "id": "2025-31",
  "year": 2025,
  "n": 31,
  "subject": "math",
  "topic": "vectors",
  "q": "If a⃗ = î + ĵ + k̂, b⃗ = 2î − ĵ + 3k̂ and c⃗ = î − 2ĵ + k̂, then the vector of magnitude √22 which is parallel to 2a⃗ − b⃗ + 3c⃗ is",
  "options": [
   "(î − 4ĵ + 2k̂)√(22/21)",
   "3î − 3ĵ + 2k̂",
   "(î − 4ĵ − 2k̂)√(22/21)",
   "3î − 3ĵ − 2k̂"
  ],
  "answer": 1,
  "sol": "2a⃗ − b⃗ + 3c⃗ = (3, −3, 2) with magnitude √(9+9+4) = √22, so the required vector is 3î − 3ĵ + 2k̂ itself.",
  "src": "paper"
 },
 {
  "id": "2025-32",
  "year": 2025,
  "n": 32,
  "subject": "math",
  "topic": "vectors",
  "q": "If a⃗ and b⃗ are two vectors such that |a⃗| = 3, |b⃗| = 4 and |a⃗ + b⃗| = 1, then the value of |a⃗ − b⃗| is",
  "options": [
   "2",
   "6",
   "7",
   "1"
  ],
  "answer": 2,
  "sol": "|a⃗+b⃗|² + |a⃗−b⃗|² = 2(|a⃗|²+|b⃗|²) = 2(9+16) = 50, so |a⃗−b⃗|² = 50 − 1 = 49 and |a⃗−b⃗| = 7.",
  "src": "paper"
 },
 {
  "id": "2025-33",
  "year": 2025,
  "n": 33,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "Let A and B be two square matrices of same order satisfying A² + 5A + 5I = 0 and B² + 3B + I = 0 respectively. Where I is the identities matrix. Then the inverse of the inverse of the matrix C = BA + 2B + 2A + 4I is",
  "options": [
   "AB − A + 3B − 3I",
   "BA + 3B + A + 3I",
   "AB + A + 3B + 3I",
   "BA − 3B + A − 3I"
  ],
  "answer": 0,
  "sol": "Officially dropped — full marks awarded to all candidates; the phrase 'inverse of the inverse' makes the demand ambiguous.",
  "src": "paper",
  "dropped": true
 },
 {
  "id": "2025-34",
  "year": 2025,
  "n": 34,
  "subject": "math",
  "topic": "statistics",
  "q": "Which one of the following is NOT a correct statement?",
  "options": [
   "The variance is expressed in the same units as the units of observation",
   "The standard deviation is greater than or equal to the mean deviation (about mean)",
   "The value of standard deviation changes by a change of scale",
   "The sum of squares of deviations is minimum when taken from the mean"
  ],
  "answer": 0,
  "sol": "Variance is expressed in squared units of the observations (it is the standard deviation that shares the original units), so statement 1 is NOT correct; the other three are standard properties.",
  "src": "paper"
 },
 {
  "id": "2025-35",
  "year": 2025,
  "n": 35,
  "subject": "math",
  "topic": "trig-equations",
  "q": "What is the general solution of the equation cot θ + tan θ = 2?",
  "options": [
   "θ = nπ + π/4",
   "θ = nπ/2 + π/8",
   "θ = nπ/2 + π/4",
   "θ = nπ/2 + π/6"
  ],
  "answer": 0,
  "sol": "cotθ + tanθ = 1/(sinθcosθ) = 2/sin2θ = 2 gives sin2θ = 1, so 2θ = 2nπ + π/2, i.e. θ = nπ + π/4.",
  "src": "paper"
 },
 {
  "id": "2025-36",
  "year": 2025,
  "n": 36,
  "subject": "math",
  "topic": "circles",
  "q": "The circle x² + y² + αx + βy + γ = 0 is the image of the circle x² + y² − 6x − 10y + 30 = 0 across the line 2x + y = 2. The value of [α + β + γ] is (where [ . ] represents the floor function.)",
  "options": [
   "22",
   "23",
   "20",
   "21"
  ],
  "answer": 3,
  "sol": "Original centre (3,5), r² = 9+25−30 = 4; reflecting (3,5) in 2x+y=2 gives (−21/5, 7/5), so α = 42/5, β = −14/5, γ = 490/25 − 4 = 78/5. α+β+γ = 106/5 = 21.2, floor = 21.",
  "src": "paper"
 },
 {
  "id": "2025-37",
  "year": 2025,
  "n": 37,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "The slope of the normal line to the curve x = t² + 3t − 8 and y = 2t² − 2t − 5 at the point (2, −1) is",
  "options": [
   "−7/6",
   "−5",
   "−6/7",
   "22/7"
  ],
  "answer": 0,
  "sol": "(2,−1) corresponds to t = 2 (common root of t²+3t−10 = 0 and t²−t−2 = 0); dy/dx = (4t−2)/(2t+3) = 6/7, so the normal slope = −7/6.",
  "src": "paper"
 },
 {
  "id": "2025-38",
  "year": 2025,
  "n": 38,
  "subject": "math",
  "topic": "straight-lines",
  "q": "The obtuse angle between lines 2y = x + 1 and y = 3x + 2 is",
  "options": [
   "2π/3",
   "5π/6",
   "3π/4",
   "4π/5"
  ],
  "answer": 2,
  "sol": "Slopes are 1/2 and 3: tanθ = |(3 − 1/2)/(1 + 3×1/2)| = 1, so the acute angle is π/4 and the obtuse angle is 3π/4.",
  "src": "paper"
 },
 {
  "id": "2025-39",
  "year": 2025,
  "n": 39,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "If α and β are the two roots of the equation x² + ax + b = 0, (ab ≠ 0) then the quadratic equation with roots 1/(α³ + α) and 1/(β³ + β) is:",
  "options": [
   "b(b² + 1 + a² − 2b)x² − (a³ + a − 3ab)x + 1 = 0",
   "b(b² + 1 + a² − 2b)x² + (a³ + a − 3ab)x + 1 = 0",
   "b(b² + 1 + a² + 2b)x² − (a³ + a − 3ab)x + 1 = 0",
   "b(b² + 1 + a² + 2b)x² + (a³ + a − 3ab)x + 1 = 0"
  ],
  "answer": 1,
  "sol": "α+β = −a, αβ = b; (α³+α)(β³+β) = b(b²+a²−2b+1) and (α³+β³)+(α+β) = −(a³+a−3ab). Forming x² − Sx + P = 0 and clearing denominators gives b(b²+1+a²−2b)x² + (a³+a−3ab)x + 1 = 0.",
  "src": "paper"
 },
 {
  "id": "2025-40",
  "year": 2025,
  "n": 40,
  "subject": "math",
  "topic": "vectors",
  "q": "Let a⃗ = 2i − 3j + 4k, b⃗ = i + 2j − k & c⃗ = 3i + j + λk be the co-terminal edge of a parallelopiped whose volume is 5 units. Then the value of λ is",
  "options": [
   "3",
   "4",
   "2",
   "1"
  ],
  "answer": 2,
  "sol": "Volume = |a⃗·(b⃗×c⃗)| with b⃗×c⃗ = (2λ+1, −λ−3, −5), so |4λ+2+3λ+9−20| = |7λ−9| = 5, giving λ = 2 (the other root 4/7 is not an option).",
  "src": "paper"
 },
 {
  "id": "2025-41",
  "year": 2025,
  "n": 41,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Let g : ℝ → ℝ & h : ℝ → ℝ, be two functions such that h(x) = sgn(g(x)). Then select which of the following is not true? (ℝ denotes the set of all real numbers, sgn stands for signum function).",
  "options": [
   "The domain of continuity of h(x) equal the domain of continuity of g(x) − {x ∈ ℝ, g(x) = 0}",
   "g(x) is continuous at g(x) = 0.",
   "The domain of h(x) is same as the domain of g(x).",
   "The domain of h(x) is different from the domain of g(x) at the same point."
  ],
  "answer": 3,
  "sol": "sgn is defined on all of ℝ (sgn 0 = 0), so h = sgn∘g has exactly the same domain as g; the claim that the domains differ is not true.",
  "src": "paper"
 },
 {
  "id": "2025-42",
  "year": 2025,
  "n": 42,
  "subject": "math",
  "topic": "vectors",
  "q": "If a⃗, b⃗ & c⃗ are three vectors such that a⃗ × b⃗ = c⃗, a⃗ · c⃗ = 2 and b⃗ · c⃗ = 1. If |b⃗| = 1, then the value of |a⃗| is",
  "options": [
   "2",
   "3",
   "4",
   "1"
  ],
  "answer": 0,
  "sol": "Officially dropped — full marks awarded to all candidates; a⃗×b⃗ = c⃗ forces a⃗·c⃗ = 0, contradicting the given a⃗·c⃗ = 2.",
  "src": "paper",
  "dropped": true
 },
 {
  "id": "2025-43",
  "year": 2025,
  "n": 43,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "Consider the matrix B = [−1 −1 2; 0 −1 −1; 0 0 −1]. The sum of all the entries of the matrix B¹⁹ is.",
  "options": [
   "−192",
   "−163",
   "−171",
   "−174"
  ],
  "answer": 3,
  "sol": "B = −(I − N) with N = [0 −1 2; 0 0 −1; 0 0 0] and N³ = 0, so B¹⁹ = −(I − 19N + 171N²) = [−1 −19 −133; 0 −1 −19; 0 0 −1]. Entry sum = −3 − 38 − 133 = −174.",
  "src": "paper"
 },
 {
  "id": "2025-44",
  "year": 2025,
  "n": 44,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "Number of three digit numbers that can be formed using 0, 1, 2, 3 and 5 where these digits all allowed to repeat any number of times, is equal to",
  "options": [
   "140",
   "100",
   "125",
   "115"
  ],
  "answer": 1,
  "sol": "Hundreds digit: 4 choices (nonzero); tens and units: 5 each, so 4×5×5 = 100.",
  "src": "paper"
 },
 {
  "id": "2025-45",
  "year": 2025,
  "n": 45,
  "subject": "math",
  "topic": "parabola",
  "q": "An equilateral triangle is inscribed in the parabola y² = x. One vertex of the triangle is at the vertex of the parabola. The centroid of triangle is",
  "options": [
   "(2, 0)",
   "(1, 0)",
   "(√2, 0)",
   "(√3, 0)"
  ],
  "answer": 0,
  "sol": "By symmetry the other vertices are (t², ±t); the side from the origin makes 30° with the axis, so t/t² = tan30° = 1/√3, giving t = √3. Vertices (0,0), (3,±√3) have centroid (2, 0).",
  "src": "paper"
 },
 {
  "id": "2025-46",
  "year": 2025,
  "n": 46,
  "subject": "math",
  "topic": "statistics",
  "q": "The scores of students in a national level examination are normally distributed with a mean of 500 and a standard deviation of 100. If the value of the cumulative distribution of the standard normal random variable at 0.5 is 0.691, then the probability that a randomly selected student scored between 450 and 500 is",
  "options": [
   "0.391",
   "0.191",
   "0.591",
   "0.091"
  ],
  "answer": 1,
  "sol": "z = (450−500)/100 = −0.5; P(450<X<500) = Φ(0) − Φ(−0.5) = 0.5 − (1 − 0.691) = 0.191.",
  "src": "paper"
 },
 {
  "id": "2025-47",
  "year": 2025,
  "n": 47,
  "subject": "math",
  "topic": "definite-integration",
  "q": "The value of the integral ∫(from 0 to π/2) (1 + 2cos x)/(2 + cos x)² dx lies in the interval",
  "options": [
   "(1, 2)",
   "(−1, 0)",
   "(0, 1)",
   "(−2, −1)"
  ],
  "answer": 2,
  "sol": "d/dx[sin x/(2+cos x)] = (1+2cos x)/(2+cos x)², so the integral = [sin x/(2+cos x)] from 0 to π/2 = 1/2, which lies in (0, 1).",
  "src": "paper"
 },
 {
  "id": "2025-48",
  "year": 2025,
  "n": 48,
  "subject": "math",
  "topic": "logarithms",
  "q": "If 8^(x−1) = (1/4)^x then value of 1/(log_(x+1) 4 − log_(x+1) 5) + 1/(log_(1−x) 4 − log_(1−x) 5) is",
  "options": [
   "5/4",
   "1",
   "2",
   "4/5"
  ],
  "answer": 2,
  "sol": "2^(3x−3) = 2^(−2x) gives 5x = 3, x = 3/5. The expression = log_(4/5)(x+1) + log_(4/5)(1−x) = log_(4/5)(1−x²) = log_(4/5)(16/25) = 2.",
  "src": "paper"
 },
 {
  "id": "2025-49",
  "year": 2025,
  "n": 49,
  "subject": "math",
  "topic": "definite-integration",
  "q": "The area enclosed between the curve y = sin x, y = cos x, 0 ≤ x ≤ π/2 is",
  "options": [
   "(√2 + 1)",
   "2(√2 − 1)",
   "2(√2 + 1)",
   "(√2 − 1)"
  ],
  "answer": 1,
  "sol": "By symmetry about π/4, area = 2∫₀^{π/4}(cos x − sin x)dx = 2[sin x + cos x]₀^{π/4} = 2(√2 − 1).",
  "src": "paper"
 },
 {
  "id": "2025-50",
  "year": 2025,
  "n": 50,
  "subject": "math",
  "topic": "binomial-theorem",
  "q": "Let A = {5ⁿ − 4n − 1 : n ∈ ℕ} and B = {16(n − 1) : n ∈ ℕ} be sets. Then",
  "options": [
   "A ∩ B is a finite set",
   "A ⊂ B",
   "Neither A ⊂ B nor B ⊂ A",
   "B ⊂ A"
  ],
  "answer": 1,
  "sol": "5ⁿ − 4n − 1 = (1+4)ⁿ − 4n − 1 = Σ_{k≥2} C(n,k)4ᵏ is divisible by 16, so every element of A lies in B = {0,16,32,…}; 32 ∈ B but not in A, hence A ⊂ B.",
  "src": "paper"
 },
 {
  "id": "2025-51",
  "year": 2025,
  "n": 51,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Statements:\nI. All cakes are ice cream.\nII. No ice cream is chocolate.\nConclusion:\nI. Some cakes are chocolate.\nII. No cake is chocolate.",
  "options": [
   "Only conclusion II follows",
   "Only conclusion I follows",
   "Neither conclusion I nor conclusion II follows",
   "Both conclusion I and conclusion II follows"
  ],
  "answer": 0,
  "sol": "All cakes lie inside ice cream, and ice cream and chocolate are disjoint, so no cake is chocolate (II follows); 'some cakes are chocolate' contradicts this.",
  "src": "paper"
 },
 {
  "id": "2025-52",
  "year": 2025,
  "n": 52,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "At an IIM entrepreneurship summit, two yound founders – Karan and Deepak – introduced their startup. In their quirky opening, they said: “The product of out ages is 240. And just like in our startup strategy, twice Deepak’s age is 4 years more than Karan’s age.” How old was Deepak two years ago?",
  "options": [
   "10 years",
   "8 years",
   "6 years",
   "15 years"
  ],
  "answer": 0,
  "sol": "K·D = 240 and K = 2D − 4 give 2D² − 4D − 240 = 0, i.e. D² − 2D − 120 = 0, so D = 12; two years ago Deepak was 10.",
  "src": "paper"
 },
 {
  "id": "2025-53",
  "year": 2025,
  "n": 53,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "What comes next in the sequence?\n2, 6, 12, 20, 30, ______",
  "options": [
   "42",
   "36",
   "56",
   "50"
  ],
  "answer": 0,
  "sol": "Terms are n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, so next is 6×7 = 42.",
  "src": "paper"
 },
 {
  "id": "2025-54",
  "year": 2025,
  "n": 54,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "Ten years ago, Ram was twice as old as Shyam. Ten years from now, the ratio of their ages will be 3 : 2. What is Ram’s present age?",
  "options": [
   "60",
   "50",
   "40",
   "70"
  ],
  "answer": 1,
  "sol": "R − 10 = 2(S − 10) gives R = 2S − 10; (R+10)/(S+10) = 3/2 then gives 4S = 3S + 30, so S = 30 and R = 50.",
  "src": "paper"
 },
 {
  "id": "2025-55",
  "year": 2025,
  "n": 55,
  "subject": "reasoning",
  "topic": "time-work",
  "q": "If 1 man or 2 women can finish a job in 20 days, how many days will 3 men and women take to finish to same job?",
  "options": [
   "3",
   "6",
   "4",
   "5"
  ],
  "answer": 2,
  "sol": "1 man ≡ 2 women, so total work = 20 man-days. Reading the team as 3 men and 4 women ≡ 5 men, time = 20/5 = 4 days.",
  "src": "paper",
  "flag": "Stem omits the number of women ('3 men and women'); keyed 4 days requires 4 women (≡ 5 men)."
 },
 {
  "id": "2025-56",
  "year": 2025,
  "n": 56,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Four people (P, Q, R & S) are standing in a queue. Q is ahead of P. R is between P and S. If S is at the end of the queue, who is at the front of queue?",
  "options": [
   "R",
   "S",
   "Q",
   "P"
  ],
  "answer": 2,
  "sol": "S is last and R lies between P and S, with Q ahead of P: the order is Q, P, R, S, so Q is at the front.",
  "src": "paper"
 },
 {
  "id": "2025-57",
  "year": 2025,
  "n": 57,
  "subject": "reasoning",
  "topic": "interest",
  "q": "A sum of money was divided into 2 parts in the ratio 2 : 5. First part was invested for 2 years at the annual interest rate of 20% compound annually. At what rate of simple interest per annum the second part must be invested for 2 years, so that the interest earned in both cases is the same?",
  "options": [
   "102%",
   "8.8%",
   "Cannot be determined",
   "9.6%"
  ],
  "answer": 1,
  "sol": "CI on the 2-part: 2k(1.2² − 1) = 0.88k; SI on the 5-part: 5k×2r/100 = 0.1kr. Equating gives r = 8.8% per annum.",
  "src": "paper"
 },
 {
  "id": "2025-58",
  "year": 2025,
  "n": 58,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Which number replaces the question mark?\n4, 9, 16, 25, ?, 49.",
  "options": [
   "40",
   "32",
   "30",
   "36"
  ],
  "answer": 3,
  "sol": "Consecutive squares 2², 3², 4², 5², 6², 7²: the missing term is 6² = 36.",
  "src": "paper"
 },
 {
  "id": "2025-59",
  "year": 2025,
  "n": 59,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Statement: All engineers are good at math.\nConclusion:\n01. Some people good at match are engineers.\n02. All people good at match are engineers.",
  "options": [
   "Only Conclusion 2 follows",
   "Both conclusion follows",
   "Only Conclusion 1 follows",
   "Neither follows"
  ],
  "answer": 2,
  "sol": "'All engineers are good at math' converts to 'some people good at math are engineers' (conclusion 1); the universal converse (conclusion 2) does not follow.",
  "src": "paper"
 },
 {
  "id": "2025-60",
  "year": 2025,
  "n": 60,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "In a remote research outpost, five scientists (Dr. Anand, Dr. Beena, Dr. Chirag, Dr, Dinesh and Dr, Elango) are studying a rare phenomenon. They communicate through a secure, text-based system. Over the course of an hour, the following exchanges occur:\n01. Dr. Anand sends a message to Dr. Beena and Dr. Chirag.\n02. Dr. Beena replies only to Dr. Anand.\n03. Dr. Anand sends a reminder message to who did not reply.\n04. Dr. Chirag sends a message to Dr. Dinesh and Dr. Elango.\n05. While replying to Dr. Chirag, Dr. Dinesh accidentally sends a “Reply All”.\n06. Dr. Elango, having received Dr. Chirag’s message, sends a message to Dr. Beena.\nAt the end of this hour, who has received the most message directly from other scientists within the group? (Consider only messages sent within the described hour and only between the five scientists mentioned).",
  "options": [
   "Dr. Anand",
   "Dr. Chirag",
   "Dr. Beena",
   "Dr. Dinesh"
  ],
  "answer": 1,
  "sol": "Receipts: Anand 1 (Beena's reply), Beena 2 (Anand + Elango), Chirag 3 (Anand's message, the reminder, Dinesh's reply-all), Dinesh 1, Elango 2 (Chirag + reply-all). Dr. Chirag receives the most.",
  "src": "paper"
 },
 {
  "id": "2025-61",
  "year": 2025,
  "n": 61,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Consider the following statement followed by two conclusions.\nStatement:\n01. Some men are great.\n02. Some men are wise.\nConclusions:\n01. Men are either great or wise.\n02. Some men are neither great nor wise.",
  "options": [
   "Neither of the conclusions is valid",
   "Both the conclusions are valid",
   "Only conclusion 2 is valid",
   "Only conclusion 1 is valid"
  ],
  "answer": 0,
  "sol": "Two 'some' statements give only partial overlaps; neither 'men are either great or wise' nor 'some men are neither great nor wise' is forced, so neither conclusion is valid.",
  "src": "paper"
 },
 {
  "id": "2025-62",
  "year": 2025,
  "n": 62,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Which number replaces the question mark?\n3, 6, 18, 72, ?, 432",
  "options": [
   "360",
   "288",
   "216",
   "144"
  ],
  "answer": 2,
  "sol": "Multipliers run 2, 3, 4, 3, 2 (symmetric): 72×3 = 216 and 216×2 = 432.",
  "src": "paper"
 },
 {
  "id": "2025-63",
  "year": 2025,
  "n": 63,
  "subject": "reasoning",
  "topic": "number-system-qa",
  "q": "Consider the sequence formed by concatenating the positive integers in increasing order 12345678910111213... Which among the following is the closest to the 2028th digit in this infinite sequence?",
  "options": [
   "4",
   "1",
   "7",
   "9"
  ],
  "answer": 1,
  "sol": "Digits of 1–9 give 9, of 10–99 give 180 (total 189); 2028 − 189 = 1839 = 3×613, so the 2028th digit is the last digit of 712, namely 2. Among the options, 1 is closest to 2.",
  "src": "paper"
 },
 {
  "id": "2025-64",
  "year": 2025,
  "n": 64,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "Mohan introduced Sarita as the mother of his sister's brother. How Sarita is related to Mohan?",
  "options": [
   "Mother",
   "Aunt",
   "Niece",
   "Sister"
  ],
  "answer": 0,
  "sol": "His sister's brother is Mohan himself (or his brother), and that person's mother is Mohan's own mother.",
  "src": "paper"
 },
 {
  "id": "2025-65",
  "year": 2025,
  "n": 65,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Statements:\nAll apples are fruits.\nAll fruits are tasty.\nConclusions:\nI. All apples are tasty.\nII. Some tasty things are apples.",
  "options": [
   "Only II follows",
   "Both follow",
   "Neither follows",
   "Only I follows"
  ],
  "answer": 1,
  "sol": "Apples ⊆ fruits ⊆ tasty gives 'all apples are tasty' (I); since apples exist and are tasty, some tasty things are apples (II). Both follow.",
  "src": "paper"
 },
 {
  "id": "2025-66",
  "year": 2025,
  "n": 66,
  "subject": "reasoning",
  "topic": "time-speed-distance",
  "q": "Two ships are sailing in the sea on the two sides of lighthouse. The angle of elevation of the top of the lighthouse is observed from the ships are 30° and 45° respectively. If the lighthouse is 100 m high, the distance between two ships is",
  "options": [
   "273 m",
   "173 m",
   "200 m",
   "300 m"
  ],
  "answer": 0,
  "sol": "The ships are on opposite sides of the lighthouse: distance = 100cot30° + 100cot45° = 100√3 + 100 ≈ 273 m.",
  "src": "paper"
 },
 {
  "id": "2025-67",
  "year": 2025,
  "n": 67,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "A group of 630 children is arranged in a rows for a group photograph. Each row contains three fewer children than the row in front of it. What number of row is not possible?",
  "options": [
   "6",
   "3",
   "4",
   "5"
  ],
  "answer": 0,
  "sol": "n rows of a, a−3, … children give n(2a − 3(n−1)) = 1260; n = 6 forces 2a = 225 (non-integer), while n = 3, 4, 5 give integer a (213, 162, 132), so 6 rows is impossible.",
  "src": "paper"
 },
 {
  "id": "2025-68",
  "year": 2025,
  "n": 68,
  "subject": "reasoning",
  "topic": "number-system-qa",
  "q": "A two digit number is such that the product of its digits is 12. If 36 is added to the number, the digits interchange their places. What is the number?",
  "options": [
   "26",
   "38",
   "25",
   "24"
  ],
  "answer": 0,
  "sol": "26 has digit product 2×6 = 12, and 26 + 36 = 62, the number with digits interchanged.",
  "src": "paper"
 },
 {
  "id": "2025-69",
  "year": 2025,
  "n": 69,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "A, B, C, D, E, F and G are travelling in three different vehicles: Swift, Creta and Nexon.\nThere are at least two passengers in each vehicle. Among them, only two are male. There are two engineers, two doctors and three teachers.\n(i) C is a lady doctor and she does not travel with A and F, who are sister.\n(i) B, a male engineer, travels with only G, a teacher in Swift.\n(iii) D is a male doctor.\n(iv) Two persons belonging to the same profession do not travel in same vehicle.\n(v) A is not an engineer and travels in a Creta.\n(iv) The pair of sisters A and F travel in same vehicle\nWhat is the profession F?",
  "options": [
   "Teacher",
   "Engineer",
   "Data Inadequate",
   "Doctor"
  ],
  "answer": 1,
  "sol": "Swift: B (engineer) + G (teacher); C (doctor) can join neither Swift nor the sisters in Creta, so C is in Nexon and D (doctor) joins A, F in Creta. A is a teacher, so F can be neither teacher (clashes with A) nor doctor (both placed) — F is the second engineer.",
  "src": "paper"
 },
 {
  "id": "2025-70",
  "year": 2025,
  "n": 70,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "A research team is studying the effects of three different fertilizer (X, Y and Z) on the growth of a specific plant species. They have four experimental plots with different fertilizer combinations:\nPlot 1 : Fertilizer X only\nPlot 2 : Fertilizer Y only\nPlot 3 : Fertilizer X and Fertilizer Z only\nPlot 4 : Fertilizer Y and Fertilizer Z only\nAfter a period of observation they note the following:\n• Plants in plots with Fertilizer X showed significantly increased height compared to a control group (no fertilizer).\n• Plants in plot with Fertilizer Y showed slightly increased leaf area compared to control group.\n• Plants in plot 3 (X and Z) showed no significant difference in height as compared to the control group.\n• Plants in plot 4 (Y and Z) showed significantly increased height compared to a control group\nBased on these observations, which of the following conclusions is best supported?",
  "options": [
   "Fertilizer Z inhibits the height growth promoted by Fertilizer X.",
   "Fertilizer Z has no effect on the growth of this plant species.",
   "Fertilizer Z enhances the leaf area increase caused by Fertilizer Y.",
   "Fertilizer X is the only fertilizer that significantly increases the height of this plant species."
  ],
  "answer": 0,
  "sol": "X alone increased height (plot 1) but X+Z did not (plot 3), so Z inhibits the height growth promoted by X; the other options are not supported by the plot comparisons.",
  "src": "paper"
 },
 {
  "id": "2025-71",
  "year": 2025,
  "n": 71,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "The percentage change in the area of a rectangle by decreasing its length and increasing its breadth by 5% is",
  "options": [
   "0.25% decrease",
   "0.25% increase",
   "2.5 % increase",
   "No change"
  ],
  "answer": 0,
  "sol": "New area = 0.95 × 1.05 = 0.9975 of the original, a 0.25% decrease.",
  "src": "paper"
 },
 {
  "id": "2025-72",
  "year": 2025,
  "n": 72,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "If John's mother's father's grand daughter is Maria, what is Maria's relation to John?",
  "options": [
   "Cousin",
   "Sister",
   "Niece",
   "Aunt"
  ],
  "answer": 1,
  "sol": "The maternal grandfather's granddaughter (in the direct line) is a daughter of John's mother, i.e. John's sister.",
  "src": "paper"
 },
 {
  "id": "2025-73",
  "year": 2025,
  "n": 73,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Complete the next series\n2    8    12\n8    40   45\n40   240  246\n__   __   __",
  "options": [
   "48, 288, 295",
   "200, 1000, 1005",
   "240, 1680 1687",
   "160, 960, 967"
  ],
  "answer": 2,
  "sol": "Each row starts with the previous row's middle term; multiply by 4, 5, 6, 7 and add the same number: 240×7 = 1680, 1680+7 = 1687.",
  "src": "paper"
 },
 {
  "id": "2025-74",
  "year": 2025,
  "n": 74,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "In a box, there are 8 red, 7 blue and 6 green balls. One ball is picked up randomly. What is the probability that it is neither red nor green?",
  "options": [
   "3 / 4",
   "1 / 3",
   "7/ 19",
   "8 / 21"
  ],
  "answer": 1,
  "sol": "Neither red nor green means blue: 7/(8+7+6) = 7/21 = 1/3.",
  "src": "paper"
 },
 {
  "id": "2025-75",
  "year": 2025,
  "n": 75,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "Statements:\nI. The meteorological department predicts deficient rainfall during monsoon season.\nII. The GDP growth estimates have been revised downwards by the government.\nChoose the correct option",
  "options": [
   "Both the statements I and II are independent causes",
   "Statement I is the cause and Statement II is the effect.",
   "Both the statements I and II are effect of independent causes",
   "Both the statements I and II are effect of some common cause"
  ],
  "answer": 2,
  "sol": "The rainfall forecast follows from meteorological data and the GDP revision from economic estimates; each is the effect of its own independent cause rather than one causing the other.",
  "src": "paper"
 },
 {
  "id": "2025-76",
  "year": 2025,
  "n": 76,
  "subject": "reasoning",
  "topic": "time-speed-distance",
  "q": "A monkey climbs 30 feet at the beginning of each hour and rest for a while when he slips back 20 feet before he again starts climbing in the beginning of next hour. If he begins his ascent at 08:00 am, at what time will he first touch a flag at 120 feet from the ground?",
  "options": [
   "9:00 pm",
   "5:00 pm",
   "8:00 pm",
   "6:00 pm"
  ],
  "answer": 3,
  "sol": "Net gain is 10 ft per hour, so at 5 pm he is at 90 ft; during the next hour's 30-ft climb he first touches 120 ft at 6 pm, before slipping back.",
  "src": "paper"
 },
 {
  "id": "2025-77",
  "year": 2025,
  "n": 77,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "A remote island has a unique social structure. Individual are either 'Truth-tellers' (who always speak truth) or 'Tricksters' (who always lie). You encounter three inhabitants: X, Y and Z?\nX says: \"Y is a tricksters\"\nY says: \"Exactly one of us is a truth teller\"\nWhat can definitely conclude about Z?",
  "options": [
   "Z is a Trickster",
   "Z could be either Truth-Teller or Trickster",
   "The information is insufficient to determine Z's identity",
   "Z is a Truth teller"
  ],
  "answer": 1,
  "sol": "If Y is truthful he is the sole truth-teller, making Z a trickster; if Y lies, X must be truthful (Y is indeed a trickster) and 'not exactly one truth-teller' forces Z to be truthful too. Both cases are consistent, so Z could be either.",
  "src": "paper"
 },
 {
  "id": "2025-78",
  "year": 2025,
  "n": 78,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "Read definition and all four choices carefully, and find the answer that provides the best example of the given definition. Answer the question solely based on the definition given.\nDefinition:\nAn informal gathering occurs when a group of people get together in a casual, relaxed manner.\nWhich situation below is the best example of an informal gathering?",
  "options": [
   "Whenever she eats at the Italian restaurant, Kamalika seems to run into peter.",
   "After finding about the promotion, Jeremy and a few coworkers decide to go out for a quick drink after work",
   "Marry sends out 25 invitations for the bridal shower she is giving for her sister.",
   "The book club meets on the first Thursday evening for every month"
  ],
  "answer": 1,
  "sol": "An informal gathering is casual and unplanned: Jeremy and coworkers spontaneously going for a quick drink fits, while the bridal shower and book club are organised events and the restaurant meetings are coincidental.",
  "src": "paper"
 },
 {
  "id": "2025-79",
  "year": 2025,
  "n": 79,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "In a certain code language, 'SUN' is written as 'RWK' and 'MOON' is written as 'LQLR'. Following the same pattern, how will 'STAR' be written?",
  "options": [
   "RUXV",
   "SVXU",
   "RUDY",
   "RVXV"
  ],
  "answer": 2,
  "sol": "SUN→RWK and MOON→LQLR use letter shifts −1, +2, −3, +4; applying these to STAR gives R, V, X, V, but the published key marks RUDY.",
  "src": "paper",
  "flag": "The −1,+2,−3,+4 pattern yields RVXV (option 4); keyed RUDY does not follow the stated code."
 },
 {
  "id": "2025-80",
  "year": 2025,
  "n": 80,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "If a number is increased by 30% and then decreased by 20%, what is the net change?",
  "options": [
   "4% increase",
   "6% decrease",
   "6% increase",
   "8% increase"
  ],
  "answer": 0,
  "sol": "1.30 × 0.80 = 1.04, a net 4% increase.",
  "src": "paper"
 },
 {
  "id": "2025-81",
  "year": 2025,
  "n": 81,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "What is the next number in each of the following 3 sequences?\n8    17    33    67    133    ?(1)\n7    23    67    203   607    ?(2)\n6    27    105   423   1689   ?(3)",
  "options": [
   "254, 968, 3689",
   "238, 1846, 6389,",
   "267, 1823, 6759",
   "213, 1534, 7635"
  ],
  "answer": 2,
  "sol": "Rules are ×2±1, ×3±2, ×4±3 with alternating signs: 133×2+1 = 267, 607×3+2 = 1823, 1689×4+3 = 6759.",
  "src": "paper"
 },
 {
  "id": "2025-82",
  "year": 2025,
  "n": 82,
  "subject": "reasoning",
  "topic": "calendars",
  "q": "If 1st January 2022 was a Saturday, what day of the week will 1st January 2023 be?",
  "options": [
   "Sunday",
   "Monday",
   "Tuesday",
   "Wednesday"
  ],
  "answer": 0,
  "sol": "2022 is a normal year of 365 days = 52 weeks + 1 day, so the weekday advances by one: Saturday → Sunday.",
  "src": "paper"
 },
 {
  "id": "2025-83",
  "year": 2025,
  "n": 83,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "How many triangles are there in the figure given below?",
  "options": [
   "24",
   "32",
   "21",
   "13"
  ],
  "answer": 0,
  "sol": "The horizontal diagonal carries 5 marked points (two ends, centre, two intermediate), each joined to the top and bottom vertices: C(5,2) = 10 triangles above, 10 below, plus 4 using the vertical diagonal with an off-centre point — 24 in all.",
  "src": "paper",
  "img": "/pyq/nimcet/2025/83.png"
 },
 {
  "id": "2025-84",
  "year": 2025,
  "n": 84,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Five friends A, B, C, D and E are sitting in a row. The following conditions hold:\nA is sitting next to B.\nC is sitting at one of the ends.\nD is sitting between A and E.\nE is sitting to the right of D.\nWho is sitting at the second position?",
  "options": [
   "D",
   "E",
   "A",
   "C"
  ],
  "answer": 2,
  "sol": "The order B, A, D, E, C satisfies every condition (A beside B, D between A and E, E right of D, C at an end), so A sits in the second position.",
  "src": "paper"
 },
 {
  "id": "2025-85",
  "year": 2025,
  "n": 85,
  "subject": "reasoning",
  "topic": "profit-loss",
  "q": "Average Cost (AC) is defined as the sum of Average Fixed Cost (AFC) and Average Variable Cost (AVC), and dumping is defined as selling a product at a price less than AC but more than AVC. A company in India, suddenly, found that the demand for its product \"ZOOM\" has fallen to 60% of the output produced in that financial year. As a result, the company must sell 40% of the produced output in a foreign market. If it decides to \"dump\" 40% of its output in a neighbouring country (by reducing the price by 20%), what would be the objective of its 'dumping strategy', among the following? (The company has set a profit margin of 10% of AC while fixing the price of its product for sale in India).\n(a) To minimize losses\n(b) to maximize profits,\n(c) to contribute to the recovery of fixed costs\n(d) to contribute to the recovery of variable costs",
  "options": [
   "(a) and (b)",
   "(b) and (d)",
   "(b) and (c)",
   "(a) and (c)"
  ],
  "answer": 3,
  "sol": "Dump price = 0.8 × 1.1AC = 0.88AC, below AC but above AVC, so each sale covers its variable cost and contributes the surplus toward fixed costs, minimising losses — objectives (a) and (c).",
  "src": "paper"
 },
 {
  "id": "2025-86",
  "year": 2025,
  "n": 86,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Which word in the following is the \"odd man\" out?",
  "options": [
   "Pampering",
   "Nurturing",
   "Incubating",
   "Promoting"
  ],
  "answer": 0,
  "sol": "Nurturing, incubating and promoting all mean fostering growth or development; pampering means overindulging, so it is the odd one out.",
  "src": "paper"
 },
 {
  "id": "2025-87",
  "year": 2025,
  "n": 87,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "In a certain code language, the word \"REASON\" is encoded as TDDQSK. Using the same rule, how is the word PRAYER coded?",
  "options": [
   "SSAYDU",
   "RQDZCU",
   "RTBXCT",
   "RQDWIO"
  ],
  "answer": 3,
  "sol": "REASON→TDDQSK uses shifts +2, −1, +3, −2, +4, −3; applying them to PRAYER gives R, Q, D, W, I, O = RQDWIO.",
  "src": "paper"
 },
 {
  "id": "2025-88",
  "year": 2025,
  "n": 88,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "A number which, when increased by 15% becomes 161. What is the original number?",
  "options": [
   "145",
   "140",
   "130",
   "135"
  ],
  "answer": 1,
  "sol": "Original number = 161/1.15 = 140.",
  "src": "paper"
 },
 {
  "id": "2025-89",
  "year": 2025,
  "n": 89,
  "subject": "reasoning",
  "topic": "direction-sense",
  "q": "A person walks 8 km north, turns right, walk 4 km, turns right again and walks 6 km. Finally, he turns left and walk 3 km. How far is he from the starting point?",
  "options": [
   "8.92 km",
   "5.89 km",
   "6.45 km",
   "7.62 km"
  ],
  "answer": 3,
  "sol": "He ends 4+3 = 7 km east and 8−6 = 2 km north of the start; the keyed 7.62 km equals √(7² + 3²) = √58 ≈ 7.62.",
  "src": "paper",
  "flag": "Correct distance is √(7²+2²) = √53 ≈ 7.28 km; keyed 7.62 appears to use 3 km north instead of 2."
 },
 {
  "id": "2025-90",
  "year": 2025,
  "n": 90,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "\"In order to be a teacher one must graduate from college. All poets are poor. Some Mathematicians are poets. No college graduate is poor.\"",
  "options": [
   "Some Mathematicians are not teachers",
   "Poets are not teachers.",
   "Teachers are not poot.",
   "Some teachers are not Mathematicians."
  ],
  "answer": 3,
  "sol": "Teachers are graduates and no graduate is poor, while all poets are poor, so poets are not teachers and the mathematician-poets are not teachers; the first three options all follow. 'Some teachers are not Mathematicians' cannot be deduced.",
  "src": "paper",
  "flag": "Stem omits the question line; the keyed option is the only conclusion that does NOT follow."
 },
 {
  "id": "2025-91",
  "year": 2025,
  "n": 91,
  "subject": "computer",
  "topic": "number-systems",
  "q": "What is the hexadecimal representation of the decimal number 265?",
  "options": [
   "0x100001001",
   "0x109",
   "0x411",
   "0x190"
  ],
  "answer": 1,
  "sol": "265 = 256 + 9 = 1×16² + 0×16 + 9, i.e. 0x109.",
  "src": "paper"
 },
 {
  "id": "2025-92",
  "year": 2025,
  "n": 92,
  "subject": "computer",
  "topic": "number-systems",
  "q": "What is the equivalent decimal value of the unsigned binary number 10101.10101?",
  "options": [
   "51.125",
   "25.375",
   "125.25",
   "21.65625"
  ],
  "answer": 3,
  "sol": "10101₂ = 16+4+1 = 21; .10101₂ = 1/2 + 1/8 + 1/32 = 0.65625, so the value is 21.65625.",
  "src": "paper"
 },
 {
  "id": "2025-93",
  "year": 2025,
  "n": 93,
  "subject": "computer",
  "topic": "io-devices",
  "q": "Consider a system running under two types of workloads:\n(a) CPU-intensive jobs,\n(b) I/O-intensive jobs.\nWhich of the following statements about the relative performance of Interrupt-driven I/O and Programmed I/O is correct?",
  "options": [
   "Interrupt-driven I/O performs better for CPU-intensive jobs by freeing the CPU, while programmed I/O performs better for I/O-intensive jobs due to tighter control.",
   "Programmed I/O performs better in both CPU-intensive and I/O-intensive workloads because it gives the CPU full control.",
   "Programmed I/O performs better for CPU-intensive jobs, while interrupt-driven I/O performs better for I/O-intensive jobs.",
   "Interrupt-driven I/O performs better in both CPU-intensive and I/O-intensive workloads because it always reduces CPU involvement."
  ],
  "answer": 0,
  "sol": "Interrupt-driven I/O frees the CPU to compute while devices work, benefiting CPU-intensive jobs; under I/O-intensive loads, programmed I/O's tight polling loop avoids per-transfer interrupt overhead.",
  "src": "paper"
 },
 {
  "id": "2025-94",
  "year": 2025,
  "n": 94,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Consider a system with a CPU having 6 registers and 32-bit instructions. The maximum possible size of the main memory is 512 KB (1K = 2¹⁰). Each instruction takes two registers and one memory address as operands. Which one of the following correctly gives the maximum possible distinct instructions that can be there in the instruction set of the CPU?",
  "options": [
   "64",
   "128",
   "1024",
   "256"
  ],
  "answer": 1,
  "sol": "512 KB = 2¹⁹ bytes needs 19 address bits, and each of the two register fields needs 3 bits (6 registers), leaving 32 − 19 − 6 = 7 opcode bits: 2⁷ = 128 instructions.",
  "src": "paper"
 },
 {
  "id": "2025-95",
  "year": 2025,
  "n": 95,
  "subject": "computer",
  "topic": "complements",
  "q": "In 8-bit two's complement arithmetic, compute the result of the following addition:\nA = 10011001, B = 11010111. What is the resulting 8-bit binary value?",
  "options": [
   "Result is invalid",
   "01110001",
   "11100100",
   "01110000"
  ],
  "answer": 0,
  "sol": "A = −103 and B = −41 in two's complement; the sum −144 is below −128, and the binary addition yields 01110000 (positive) with overflow, so the 8-bit result is invalid.",
  "src": "paper"
 },
 {
  "id": "2025-96",
  "year": 2025,
  "n": 96,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Which of the following is the CORRECT truth table for the XOR Gate with two binary inputs A and B?",
  "options": [
   "A B | A XOR B\n0 0 | 0\n0 1 | 0\n1 0 | 1\n1 1 | 1",
   "A B | A XOR B\n0 0 | 1\n0 1 | 1\n1 0 | 1\n1 1 | 0",
   "A B | A XOR B\n0 0 | 1\n0 1 | 0\n1 0 | 0\n1 1 | 1",
   "A B | A XOR B\n0 0 | 0\n0 1 | 1\n1 0 | 1\n1 1 | 0"
  ],
  "answer": 3,
  "sol": "XOR outputs 1 exactly when the inputs differ: 0, 1, 1, 0 for inputs 00, 01, 10, 11.",
  "src": "paper"
 },
 {
  "id": "2025-97",
  "year": 2025,
  "n": 97,
  "subject": "computer",
  "topic": "complements",
  "q": "Consider a 9-bit representation. Which of the following correctly gives the smallest number that can be represented in: (i) 1's complement, (ii) 2's complement.",
  "options": [
   "(i) −255, (ii) −255",
   "(i) −255, (ii) −256",
   "(i) −256, (ii) −256",
   "(i) −256, (ii) −255"
  ],
  "answer": 1,
  "sol": "With 9 bits, 1's complement ranges down to −(2⁸−1) = −255, while 2's complement reaches −2⁸ = −256.",
  "src": "paper"
 },
 {
  "id": "2025-98",
  "year": 2025,
  "n": 98,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "In the design of a control unit of a processor, two common approaches are used:\nHardware control and microprogrammed control. Consider the following statements:\nI. Hardware control units are generally faster but more difficult to modify than microprogrammed control units.\nII. In a horizontal microprogrammed control unit, each control signal has a separate bit in the control word.\nIII. Vertical microprogramming leads to longer control words but provides greater parallelism.\nIV. Microprogrammed control units are typically easier to implement and modify than hardware control units.",
  "options": [
   "I, II, and IV only",
   "II, III, and IV only",
   "I, II, III and IV",
   "I, III, and IV only"
  ],
  "answer": 0,
  "sol": "Vertical microprogramming uses encoded fields, giving shorter control words and less parallelism, so III is false; I, II and IV are correct.",
  "src": "paper"
 },
 {
  "id": "2025-99",
  "year": 2025,
  "n": 99,
  "subject": "computer",
  "topic": "programming-basics",
  "q": "Debugger is a program that",
  "options": [
   "links object code to produce an executable",
   "does not allow step by step execution of a segment of program",
   "compiles source code to object code",
   "allows to set breakpoints, execute a segment of program and display contents of Register"
  ],
  "answer": 3,
  "sol": "A debugger lets you set breakpoints, execute program segments step by step and display register/memory contents; linking and compiling are done by the linker and compiler.",
  "src": "paper"
 },
 {
  "id": "2025-100",
  "year": 2025,
  "n": 100,
  "subject": "computer",
  "topic": "programming-basics",
  "q": "Given an unsigned 32-bit integer x, which of the following C/C++ expressions correctly toggles m bits starting from position p (with the least significant bit at position 0)?\nAssume: x is the input integer; p is the starting position of the bit range (0-based, LSB at position 0); m is the number of bits to toggle; and No overflow or invalid input conditions occur.\nWhich of the following correctly toggles m bits of x starting from position p?",
  "options": [
   "x | ((1 << m) << p)",
   "x&~{((1 << m) – 1) <<p}",
   "x ^ ((1 << m) – 1) <<p)",
   "x^ ((1 << m) << p)"
  ],
  "answer": 2,
  "sol": "(1<<m) − 1 is a mask of m ones; shifting it left by p aligns it with bits p…p+m−1, and XOR with x toggles exactly those bits.",
  "src": "paper"
 },
 {
  "id": "2025-101",
  "year": 2025,
  "n": 101,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Suppose that C represents the set of all countries, R represents the set of all countries that have at least one river flowing through it, M represents the set of all countries that have at least one mountain in it, and D represents the set of all countries that have at least one desert in it. It is given that (R ∪ M ∪ D) = C. Which one of the following gives the set of all countries that have either a mountain or a river, but does not have a desert in it? The notation Dᶜ represents the complement of the set D with respect to the universal set C.",
  "options": [
   "(R ∪ M) – (R ∩ M)",
   "(R ∪ M) – (R ∩ M ∩ Dᶜ)",
   "(R ∩ M) ∩ Dᶜ",
   "(R ∪ M) ∩ Dᶜ"
  ],
  "answer": 3,
  "sol": "Countries with a river or a mountain form R∪M; excluding desert countries means intersecting with Dᶜ, giving (R∪M)∩Dᶜ.",
  "src": "paper"
 },
 {
  "id": "2025-102",
  "year": 2025,
  "n": 102,
  "subject": "computer",
  "topic": "programming-basics",
  "q": "Match all items in Group 1 with correct options from those given in Group 2.\nGroup 1\nP. Intermediate representation\nQ. Top-down parsing\nR. Runtime environments\nS. Register allocation\nGroup 2\n(1) Activation records\n(2) Code generation\n(3) Leftmost derivation\n(4) Graph colouring",
  "options": [
   "P – 4, Q – 2, R – 3, S – 1",
   "P – 2, Q – 3, R – 1, S – 4",
   "P – 1, Q – 2, R – 3, S – 4",
   "P – 2, Q – 3, R – 4, S – 1"
  ],
  "answer": 1,
  "sol": "Intermediate representation belongs to code generation (2), top-down parsing produces leftmost derivations (3), runtime environments use activation records (1), and register allocation is modelled as graph colouring (4).",
  "src": "paper"
 },
 {
  "id": "2025-103",
  "year": 2025,
  "n": 103,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Consider the Boolean function in a CPU control unit: Y = (A + B·C̄)·(Ā·B + C)",
  "options": [
   "A·C + Ā·B + B·C̄",
   "A·C + B·C̄",
   "A·B + C",
   "A·C + Ā·B·C̄"
  ],
  "answer": 3,
  "sol": "Expanding: A·ĀB = 0, A·C = AC, BC̄·ĀB = ĀBC̄ and BC̄·C = 0, so Y = A·C + Ā·B·C̄.",
  "src": "paper"
 },
 {
  "id": "2025-104",
  "year": 2025,
  "n": 104,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Given the Boolean expression (A ⊕ B) ^ (B → C), which of the following rows in the truth table would have an output of 1(True)?",
  "options": [
   "A = 0, B = 0, C = 0",
   "A = 0, B = 1, C = 0",
   "A = 1, B = 1, C = 1",
   "A = 1, B = 0, C = 1"
  ],
  "answer": 3,
  "sol": "A=1, B=0 gives A⊕B = 1, and B→C is true whenever B = 0, so the row (1,0,1) outputs 1; every other listed row fails the XOR or the implication.",
  "src": "paper"
 },
 {
  "id": "2025-105",
  "year": 2025,
  "n": 105,
  "subject": "computer",
  "topic": "memory",
  "q": "Which of the following secondary storage devices has the fastest access time: Optical Drive, Magnetic Tape Drive, Hard Disk Drive (HDD), Solid State Drive (SDD)?",
  "options": [
   "Optical Drive",
   "Solid State Drive (SDD)",
   "Magnetic Tape Drive",
   "Hard Disk Drive (HDD)"
  ],
  "answer": 1,
  "sol": "SSDs use flash memory with no mechanical seek or rotational delay, giving far faster access than HDDs, optical drives or magnetic tape.",
  "src": "paper"
 },
 {
  "id": "2025-106",
  "year": 2025,
  "n": 106,
  "subject": "computer",
  "topic": "memory",
  "q": "In computer architecture, which of the following correctly matches the fundamental unit used in the CPU, cache, and main memory respectively?",
  "options": [
   "CPU → Block, Cache → Page, Memory → Word",
   "CPU → Page, Cache → Word, Memory → Block",
   "CPU → Word, Cache → Block, Memory → Page",
   "CPU → Block, Cache → Word, Memory → Page"
  ],
  "answer": 2,
  "sol": "The CPU operates on words, cache–memory transfers happen in blocks (lines), and OS memory management uses pages.",
  "src": "paper"
 },
 {
  "id": "2025-107",
  "year": 2025,
  "n": 107,
  "subject": "computer",
  "topic": "floating-point",
  "q": "Which of the following statements about ASCII and Unicode is correct?",
  "options": [
   "Unicode and ASCII are completely different and share no common characters.",
   "ASCII uses 16 bits per character, while Unicode uses only 7 bits.",
   "Unicode is backward compatible with ASCII and includes all ASCII characters in its encoding.",
   "ASCII can represent more characters than Unicode because it uses fewer bits per character."
  ],
  "answer": 2,
  "sol": "Unicode's first 128 code points coincide with ASCII, making it backward compatible; ASCII uses 7 bits per character, not 16.",
  "src": "paper"
 },
 {
  "id": "2025-108",
  "year": 2025,
  "n": 108,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Consider the Boolean expression X = overline((A + B)·C) [bar over the entire expression (A + B)·C] over two Boolean variable A and B. Which one of the following Boolean expressions is equivalent to the given Boolean expression X?",
  "options": [
   "Ā·B̄ + C̄",
   "Ā·B̄ + C",
   "overline(A·C) + overline(B·C)",
   "Ā + B̄·C̄"
  ],
  "answer": 0,
  "sol": "By De Morgan, the complement of (A+B)·C is ¬(A+B) + C̄ = Ā·B̄ + C̄.",
  "src": "paper"
 },
 {
  "id": "2025-109",
  "year": 2025,
  "n": 109,
  "subject": "computer",
  "topic": "memory",
  "q": "Dynamic RAM (DRAM) stores each bit of data in a separate capacitor. Due to leakage, the stored charge tends to dissipate over time and needs to be refreshed periodically. Consider the following statements:\nP: DRAM requires refreshing because it uses capacitors to store bits.\nQ: SRAM does not require refreshing because it uses flip-flops instead of capacitors.\nR: DRAM is faster than SRAM because it needs less frequent access.\nS: DRAM is more suitable for main memory than SRAM due to its density.",
  "options": [
   "P and S are true; Q and R are false.",
   "All statements P, Q, R, and S are true.",
   "Only P and Q are true; R is false, and S is irrelevant",
   "P, Q and S are true; R is false."
  ],
  "answer": 3,
  "sol": "P, Q and S are true; R is false because SRAM (flip-flops, no refresh) is faster than DRAM, not slower.",
  "src": "paper"
 },
 {
  "id": "2025-110",
  "year": 2025,
  "n": 110,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "In an instruction execution pipeline, the earliest that the instruction TLB and data TLB can be accessed are",
  "options": [
   "Memory stage and execute stage respectively",
   "Fetch stage and fetch stage respectively",
   "Fetch stage and memory stage respectively",
   "Memory stage and memory stage respectively"
  ],
  "answer": 2,
  "sol": "The instruction address is translated when the instruction is fetched, while data addresses are formed later and translated at the memory stage.",
  "src": "paper"
 },
 {
  "id": "2025-111",
  "year": 2025,
  "n": 111,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "One of the employees __________ planning to transfer to another department.",
  "options": [
   "is",
   "are",
   "were",
   "has"
  ],
  "answer": 0,
  "sol": "The subject is 'One' (singular), so the singular verb 'is' is required despite the plural 'employees'.",
  "src": "paper"
 },
 {
  "id": "2025-112",
  "year": 2025,
  "n": 112,
  "subject": "english",
  "topic": "error-spotting",
  "q": "Identify the incorrect sentence based on the usage of the verb:",
  "options": [
   "Their understanding of the problem was incorrect.",
   "They are understanding the problem",
   "It's been raining since morning",
   "It has clear ideas."
  ],
  "answer": 1,
  "sol": "'Understand' is a stative verb and is not used in the progressive form, so 'They are understanding the problem' is incorrect.",
  "src": "paper"
 },
 {
  "id": "2025-113",
  "year": 2025,
  "n": 113,
  "subject": "english",
  "topic": "error-spotting",
  "q": "Which of the following sentences uses the correct form of the verb \"to lay\"?",
  "options": [
   "She is laying down for a nap.",
   "She lays on the bed every night.",
   "She has lain the keys on the counter.",
   "She laid the book on the table."
  ],
  "answer": 3,
  "sol": "'Lay' is transitive (lay–laid–laid) and takes an object: 'She laid the book on the table' is correct; reclining uses lie–lay–lain, so the other options misuse the forms.",
  "src": "paper"
 },
 {
  "id": "2025-114",
  "year": 2025,
  "n": 114,
  "subject": "english",
  "topic": "error-spotting",
  "q": "Study the following sentence: The statue of Christ the Redeemer is located on Rio de Janeiro, the largest city of Brazil. (Which of the following parts of the sentence is grammatically incorrect)",
  "options": [
   "The statue of Christ the Redeemer",
   "is located",
   "on Rio de Janeiro",
   "the largest city of Brazil"
  ],
  "answer": 2,
  "sol": "Cities take the preposition 'in', so 'on Rio de Janeiro' should be 'in Rio de Janeiro'.",
  "src": "paper"
 },
 {
  "id": "2025-115",
  "year": 2025,
  "n": 115,
  "subject": "english",
  "topic": "idioms",
  "q": "After running around the city all day delivering invitations for the wedding, I desperately needed to hit the sack. (Identify the meaning of the underlined phrase):",
  "options": [
   "To go to bed",
   "To pack one's bags",
   "To watch television",
   "To exercise for fitness"
  ],
  "answer": 0,
  "sol": "'Hit the sack' is an idiom meaning to go to bed.",
  "src": "paper"
 },
 {
  "id": "2025-116",
  "year": 2025,
  "n": 116,
  "subject": "english",
  "topic": "antonyms",
  "q": "Even though in official statements, the Presidential office has warned against violating the 25% protocol, the government's inaction against the Market group shows the government's tacit approval of the movement. (Choose the antonym of the underlined word):",
  "options": [
   "Undeclared",
   "Unvoiced",
   "Unequivocal",
   "Implicit"
  ],
  "answer": 2,
  "sol": "'Tacit' means implied or unspoken; its antonym is 'unequivocal' (explicit and clear). Undeclared, unvoiced and implicit are near-synonyms.",
  "src": "paper"
 },
 {
  "id": "2025-117",
  "year": 2025,
  "n": 117,
  "subject": "english",
  "topic": "idioms",
  "q": "\"The new iPhone seems to cost everyone not just an arm and a leg, but also a kidney.\" What does \"to cost an arm and a leg\" mean?",
  "options": [
   "To be afraid of surgery",
   "To be very short-lived",
   "To be very cheap",
   "To be very expensive"
  ],
  "answer": 3,
  "sol": "'To cost an arm and a leg' means to be very expensive.",
  "src": "paper"
 },
 {
  "id": "2025-118",
  "year": 2025,
  "n": 118,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "The man and the dog (flee) through the forest. (fill in the blank with the most appropriate form)",
  "options": [
   "were fleeing",
   "fleeing",
   "has fled",
   "flees"
  ],
  "answer": 0,
  "sol": "'The man and the dog' is a plural subject needing a plural finite verb: 'were fleeing'; 'flees' and 'has fled' are singular and 'fleeing' alone is non-finite.",
  "src": "paper"
 },
 {
  "id": "2025-119",
  "year": 2025,
  "n": 119,
  "subject": "english",
  "topic": "synonyms",
  "q": "What is the synonym of \"Belligerent\"",
  "options": [
   "Hostile",
   "Peaceful",
   "Bellyful",
   "Equanimity"
  ],
  "answer": 0,
  "sol": "'Belligerent' means hostile and aggressive, so 'Hostile' is the synonym.",
  "src": "paper"
 },
 {
  "id": "2025-120",
  "year": 2025,
  "n": 120,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Which of the following statements correctly explains the use of articles in the following sentence: After earning an MBA, Srinivas was able to approach a mathematical problem from both a business and analytical perspective.",
  "options": [
   "Both articles are used incorrectly because \"an MBA\" should use a and \"a mathematical problem\" should use the.",
   "\"An MBA\" should use a instead, because it refers to a specific degree, and \"a mathematical problem\" should use the to refer to a specific problem.",
   "\"An MBA\" uses a because MBA is an acronym, and \"a mathematical problem\" should use the since it is referring to a unique or previously mentioned problem.",
   "\"An MBA\" uses the indefinite article an because it begins with a vowel sound, and \"a mathematical problem\" uses a because \"mathematical\" begins with a consonant sound."
  ],
  "answer": 3,
  "sol": "Article choice depends on sound: 'MBA' starts with the vowel sound /em/ (an MBA), while 'mathematical' starts with a consonant sound (a mathematical problem).",
  "src": "paper"
 },
 {
  "id": "2026-1",
  "year": 2026,
  "n": 1,
  "subject": "math",
  "topic": "sets",
  "q": "The set (A Δ B) ∩ C is not equal to",
  "options": [
   "(A ∩ C) Δ (B ∩ C)",
   "((A ∩ Bᶜ) ∩ C) ∪ ((B ∩ Aᶜ) ∩ C)",
   "(A ∩ B)ᶜ ∩ C",
   "(A ∩ B ∩ C)ᶜ ∩ ((A ∪ B) ∩ C)"
  ],
  "answer": 2,
  "sol": "(A Δ B) ∩ C consists of elements of C lying in exactly one of A, B. (A ∩ B)ᶜ ∩ C also contains elements of C outside both A and B, so it is not equal in general; options (0), (1), (3) all reduce to (A Δ B) ∩ C.",
  "src": "paper"
 },
 {
  "id": "2026-2",
  "year": 2026,
  "n": 2,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Define a relation ∼ on the set {1,2,3,4,5,6,7,8,9,10} by a ∼ b if a − 2b is divisible by 3. Then",
  "options": [
   "∼ is not symmetric, not reflexive and not transitive",
   "∼ is reflexive but neither symmetric nor transitive",
   "∼ is symmetric but neither transitive nor reflexive",
   "∼ is transitive but neither reflexive nor symmetric"
  ],
  "answer": 2,
  "sol": "a − 2b ≡ a + b (mod 3), so a ∼ b ⟺ a + b ≡ 0 (mod 3), which is symmetric. Not reflexive: 1 − 2 = −1 is not divisible by 3. Not transitive: 1 ∼ 2 and 2 ∼ 1 but 1 ≁ 1.",
  "src": "paper"
 },
 {
  "id": "2026-3",
  "year": 2026,
  "n": 3,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Let n be the number of injective functions f : {1,2,3,4} → {1,2,3,4,5,6,7,8} sending an even number to an even number. If n = 2ᵃ3ᵇ5ᶜ, then a + b + c is",
  "options": [
   "5",
   "6",
   "7",
   "8"
  ],
  "answer": 1,
  "sol": "The even inputs {2,4} must map to the 4 even outputs: 4 × 3 = 12 ways; the odd inputs {1,3} then map injectively into the remaining 6 values: 6 × 5 = 30. n = 360 = 2³ × 3² × 5¹, so a + b + c = 3 + 2 + 1 = 6.",
  "src": "paper"
 },
 {
  "id": "2026-4",
  "year": 2026,
  "n": 4,
  "subject": "math",
  "topic": "sets",
  "q": "If there are 5 sets represented via a Venn diagram, the number of regions that arise in the Venn diagram equals",
  "options": [
   "22",
   "20",
   "28",
   "32"
  ],
  "answer": 3,
  "sol": "Each of the 5 sets independently includes or excludes any element, giving 2⁵ = 32 regions in a full Venn diagram.",
  "src": "paper"
 },
 {
  "id": "2026-5",
  "year": 2026,
  "n": 5,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Let R ⊂ ℕ × ℕ. Which of the following statement is necessarily true?",
  "options": [
   "If for each a ∈ ℕ the set Rₐ := {b ∈ ℕ : (a,b) ∈ R} has cardinality at most 1, then R represents a function f : ℕ → ℕ",
   "If for each b ∈ ℕ the set Rᵇ := {a ∈ ℕ : (a,b) ∈ R} has cardinality at most 1, then R represents a function f : ℕ → ℕ",
   "If for some a ∈ ℕ the set Rₐ is infinite then Rₐ and R have the same cardinality",
   "If for all a ∈ ℕ the set Rₐ is infinite then the cardinality of R is larger than that of Rₐ."
  ],
  "answer": 2,
  "sol": "R ⊆ ℕ × ℕ is countable and an infinite Rₐ ⊆ ℕ is countably infinite; R contains a copy of Rₐ, so R is also countably infinite and both have cardinality ℵ₀. Options (0), (1) fail since Rₐ may be empty (no totality), and (3) fails as ℕ × ℕ is still countable.",
  "src": "paper"
 },
 {
  "id": "2026-6",
  "year": 2026,
  "n": 6,
  "subject": "math",
  "topic": "sets",
  "q": "The number of triples of sets (A,B,C) with A,B,C ⊆ {1…,n} such that (A ∩ B) ⊆ C ⊆ (A ∪ B) is",
  "options": [
   "5ⁿ",
   "6ⁿ",
   "7ⁿ",
   "8ⁿ"
  ],
  "answer": 1,
  "sol": "For each element, membership bits (a,b,c) must satisfy a∧b ≤ c ≤ a∨b: (0,0) forces c=0 (1 way), (0,1) and (1,0) leave c free (2 each), (1,1) forces c=1 (1 way). That is 6 choices per element, hence 6ⁿ triples.",
  "src": "paper"
 },
 {
  "id": "2026-7",
  "year": 2026,
  "n": 7,
  "subject": "math",
  "topic": "sets",
  "q": "The number of ordered tuples (p,q,r) in the truth table for which the statement (¬p ∨ q) ⇒ r is true is",
  "options": [
   "2",
   "3",
   "4",
   "5"
  ],
  "answer": 3,
  "sol": "(¬p ∨ q) ⇒ r is false only when r = 0 and ¬p ∨ q = 1. Of the 4 rows with r = 0, only p=1, q=0 makes ¬p ∨ q false, so 3 rows fail and 8 − 3 = 5 rows are true.",
  "src": "paper"
 },
 {
  "id": "2026-8",
  "year": 2026,
  "n": 8,
  "subject": "math",
  "topic": "probability",
  "q": "In a tuition batch of two students, the probability that X will pass the exam is 2/5 and that of Y is 3/4. What is the probability that neither of X and Y will pass the exam? Assume that the outcomes of exams for X and Y are independent of each other",
  "options": [
   "3/10",
   "3/20",
   "1/5",
   "1/10"
  ],
  "answer": 1,
  "sol": "P(neither passes) = (1 − 2/5)(1 − 3/4) = (3/5)(1/4) = 3/20, by independence.",
  "src": "paper"
 },
 {
  "id": "2026-9",
  "year": 2026,
  "n": 9,
  "subject": "math",
  "topic": "probability",
  "q": "A die is rolled twice independently. What is the probability that either the first throw shows a number less than 4 or the second throw shows at least 4?",
  "options": [
   "3/4",
   "2/3",
   "5/6",
   "1/2"
  ],
  "answer": 0,
  "sol": "The event fails only if the first throw is ≥ 4 and the second is < 4: probability (1/2)(1/2) = 1/4. Required probability = 1 − 1/4 = 3/4.",
  "src": "paper"
 },
 {
  "id": "2026-10",
  "year": 2026,
  "n": 10,
  "subject": "math",
  "topic": "probability",
  "q": "Let A₁, A₂, A₃ are three events in a sample space with the condition: A₁ ∩ A₂ ≠ ∅, then always",
  "options": [
   "P(A₁ ∩ A₂ ∩ A₃) = P(A₁)P(A₂ / A₁)P(A₃ / (A₁ ∩ A₂))",
   "P(A₁ ∩ A₂ ∩ A₃) = P(A₁)P(A₃ / A₂)",
   "P(A₁ ∩ A₂ ∩ A₃) = P(A₁)P(A₂ / A₃)",
   "P(A₁ ∩ A₂ ∩ A₃) = P(A₁)P(A₁ / A₂)P(A₁ / (A₂ ∩ A₃))"
  ],
  "answer": 0,
  "sol": "This is the chain (multiplication) rule: P(A₁ ∩ A₂ ∩ A₃) = P(A₁) · P(A₂|A₁) · P(A₃|A₁ ∩ A₂), which always holds when the conditioning events have positive probability.",
  "src": "paper"
 },
 {
  "id": "2026-11",
  "year": 2026,
  "n": 11,
  "subject": "math",
  "topic": "statistics",
  "q": "The distances (in meters) for seven throws of a shotputter are: 14.5, 15.2, 16.8, 17.1, 15.9, 16.3, 14.7. Calculate the sample mean and sample standard deviation. (Rounded to two decimals)",
  "options": [
   "15.79, 1.02",
   "15.79, 0.96",
   "14.79, 1.15",
   "14.79, 0.88"
  ],
  "answer": 0,
  "sol": "Mean = 110.5/7 ≈ 15.79. Σ(x − mean)² ≈ 6.209, so sample SD = √(6.209/6) ≈ √1.0348 ≈ 1.02 (dividing by n − 1 = 6).",
  "src": "paper"
 },
 {
  "id": "2026-12",
  "year": 2026,
  "n": 12,
  "subject": "math",
  "topic": "statistics",
  "q": "Consider the following grouped data:\nClass Interval    Number of Students\n20–25             8\n25–30             14\n30–35             20\n35–40             18\n40–45             10\n45–50             6\nFind the mode?",
  "options": [
   "32.14",
   "31.67",
   "33.75",
   "34.12"
  ],
  "answer": 2,
  "sol": "The modal class is 30–35 (highest frequency 20). Mode = l + ((f₁ − f₀)/(2f₁ − f₀ − f₂)) × h = 30 + ((20 − 14)/(40 − 14 − 18)) × 5 = 30 + (6/8) × 5 = 33.75.",
  "src": "paper"
 },
 {
  "id": "2026-13",
  "year": 2026,
  "n": 13,
  "subject": "math",
  "topic": "statistics",
  "q": "An investigator has missed a value while collecting data in an experiment. Denoting the missing value by x, the observations are: 10, 4, 11, 6, 17, 15, 9, 8, x. What should be the value of x, if he wants mean = median = mode for this data set?",
  "options": [
   "9",
   "10",
   "11",
   "12"
  ],
  "answer": 1,
  "sol": "With x = 10 the data sum to 90, so mean = 10; sorted: 4, 6, 8, 9, 10, 10, 11, 15, 17 gives median = 10, and 10 is the only repeated value, so mode = 10. Hence mean = median = mode = 10.",
  "src": "paper"
 },
 {
  "id": "2026-14",
  "year": 2026,
  "n": 14,
  "subject": "math",
  "topic": "probability",
  "q": "Let X and Y be two independent identically distributed Bernoulli random variables with common probability mass function: P(X = 1) = 1/2 and P(X = 0) = 1/2. If Z = XY then the distribution of Z is",
  "options": [
   "Bernoulli with P(Z = 1) = 1/2 and P(Z = 0) = 1/2",
   "Bernoulli with P(Z = 1) = 2/3 and P(Z = 0) = 1/3",
   "Bernoulli with P(Z = 1) = 1/3 and P(Z = 0) = 2/3",
   "Bernoulli with P(Z = 1) = 1/4 and P(Z = 0) = 3/4"
  ],
  "answer": 3,
  "sol": "Z = XY = 1 only when X = Y = 1, with probability (1/2)(1/2) = 1/4; otherwise Z = 0. So Z is Bernoulli with P(Z = 1) = 1/4 and P(Z = 0) = 3/4.",
  "src": "paper"
 },
 {
  "id": "2026-15",
  "year": 2026,
  "n": 15,
  "subject": "math",
  "topic": "statistics",
  "q": "For a given sample, the computed values of the variance and fourth central moment are 3 and 63 respectively. Then the underlying frequency distribution is classified as",
  "options": [
   "Normal",
   "Mesokurtic",
   "Platykurtic",
   "Leptokurtic"
  ],
  "answer": 3,
  "sol": "β₂ = μ₄/μ₂² = 63/3² = 7 > 3, so the distribution is more peaked than the normal (β₂ = 3): leptokurtic.",
  "src": "paper"
 },
 {
  "id": "2026-16",
  "year": 2026,
  "n": 16,
  "subject": "math",
  "topic": "sequences-series",
  "q": "Let a and b be two positive numbers such that their arithmetic mean is 5 and the harmonic mean is 3.2. Then the numbers are",
  "options": [
   "a = 1, b = 9",
   "a = 2, b = 8",
   "a = 3, b = 7",
   "a = 4, b = 6"
  ],
  "answer": 1,
  "sol": "a + b = 2 × 5 = 10 and 2ab/(a + b) = 3.2 give ab = 16. Then a, b are roots of t² − 10t + 16 = 0, i.e. t = 2 and 8.",
  "src": "paper"
 },
 {
  "id": "2026-17",
  "year": 2026,
  "n": 17,
  "subject": "math",
  "topic": "sequences-series",
  "q": "The roots of the quadratic equation 3x² − px + q = 0 are the 10ᵗʰ and 11ᵗʰ terms of an arithmetic progression with common difference 3/2. If the sum of the first 11 terms of this arithmetic progression is 88, then q − 2p is",
  "options": [
   "464",
   "474",
   "484",
   "494"
  ],
  "answer": 1,
  "sol": "S₁₁ = (11/2)(2a + 10 × 3/2) = 88 gives a = 1/2, so the 10th and 11th terms are 14 and 15.5. By Vieta on 3x² − px + q = 0: p = 3(14 + 15.5) = 88.5 and q = 3(14 × 15.5) = 651, hence q − 2p = 651 − 177 = 474.",
  "src": "paper"
 },
 {
  "id": "2026-18",
  "year": 2026,
  "n": 18,
  "subject": "math",
  "topic": "binomial-theorem",
  "q": "The coefficient of x¹⁰ in the expansion of (x² + 1/x)¹² + (x + 1/x²)¹² is",
  "options": [
   "0",
   "12",
   "66",
   "112"
  ],
  "answer": 0,
  "sol": "In (x² + 1/x)¹² the general term carries x^(24−3k); 24 − 3k = 10 has no integer solution. In (x + 1/x²)¹² the power is x^(12−3k); 12 − 3k = 10 also has none. So the coefficient of x¹⁰ is 0.",
  "src": "paper"
 },
 {
  "id": "2026-19",
  "year": 2026,
  "n": 19,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "The value of the determinant of the following matrix at x = 2026 is\n| x    x+1  x+3 |\n| x+1  x+3  x+6 |\n| x+3  x+6  x+10 |",
  "options": [
   "−1",
   "0",
   "1",
   "2026"
  ],
  "answer": 0,
  "sol": "Apply R₂ → R₂ − R₁ and R₃ → R₃ − R₂: rows become (x, x+1, x+3), (1, 2, 3), (2, 3, 4); then R₃ → R₃ − R₂ gives (1, 1, 1). Expanding: −x + 2(x+1) − (x+3) = −1, independent of x, so the value at x = 2026 is −1.",
  "src": "paper"
 },
 {
  "id": "2026-20",
  "year": 2026,
  "n": 20,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "The number of values of θ in the interval [0,2π] for which the following homogeneous system of equations has a non-trivial solution is\nx + (sin θ)y + (cos θ)z = 0\nx + (cos θ)y + (sin θ)z = 0\nx − (sin θ)y − (cos θ)z = 0",
  "options": [
   "0",
   "2",
   "4",
   "6"
  ],
  "answer": 2,
  "sol": "Adding the first and third equations gives 2x = 0, so x = 0; the remaining system (sinθ)y + (cosθ)z = 0, (cosθ)y + (sinθ)z = 0 has a nontrivial solution iff sin²θ − cos²θ = 0, i.e. cos2θ = 0. In [0, 2π]: θ = π/4, 3π/4, 5π/4, 7π/4 — 4 values.",
  "src": "paper"
 },
 {
  "id": "2026-21",
  "year": 2026,
  "n": 21,
  "subject": "math",
  "topic": "sequences-series",
  "q": "Let Aₖ be the arithmetic mean of the squares of the first k natural numbers. If n is a natural number such that Σₖ₌₁ⁿ (6Aₖ − 3k) = 31 then, the value of n:",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 2,
  "sol": "Aₖ = (k+1)(2k+1)/6, so 6Aₖ − 3k = (k+1)(2k+1) − 3k = 2k² + 1. Then Σₖ₌₁ⁿ (2k² + 1) = 2n(n+1)(2n+1)/6 + n; at n = 3 this equals 2 × 14 + 3 = 31.",
  "src": "paper"
 },
 {
  "id": "2026-22",
  "year": 2026,
  "n": 22,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "Let a, b, c be nonzero real numbers such that a + b + c ≠ 0 and 4a − 2b + c ≠ 0. If α and β are the roots of the quadratic equation ax² + bx + c = 0, then which of the following equations has the roots (α + 2)/(α − 1) and (β + 2)/(β − 1)?",
  "options": [
   "(a + b + c)x² − (4a + b − 2c)x + (4a − 2b + c) = 0",
   "(a + b + c)x² + (4a − 2b + c)x + (4a + b − 2c) = 0",
   "(a + b + c)x² − (4a − 2b + c)x + (4a + b − 2c) = 0",
   "(a + b + c)x² + (4a + b − 2c)x + (4a − 2b + c) = 0"
  ],
  "answer": 3,
  "sol": "Put y = (x + 2)/(x − 1), so x = (y + 2)/(y − 1). Substituting into ax² + bx + c = 0 and clearing denominators: a(y+2)² + b(y+2)(y−1) + c(y−1)² = 0, which expands to (a+b+c)y² + (4a+b−2c)y + (4a−2b+c) = 0.",
  "src": "paper"
 },
 {
  "id": "2026-23",
  "year": 2026,
  "n": 23,
  "subject": "math",
  "topic": "logarithms",
  "q": "If x, y are real numbers such that 2^(x+(1/2)) × 4^(y−(5/6)) = 3^(x−(1/2)) × 9^(y−(1/3)), then which of the following is true?",
  "options": [
   "6x + 12y + 7 = 0",
   "6x − 12y + 7 = 0",
   "6x + 12y − 7 = 0",
   "6x − 12y − 7 = 0"
  ],
  "answer": 2,
  "sol": "In prime bases: 2^(x + 1/2 + 2y − 5/3) = 3^(x − 1/2 + 2y − 2/3), and both exponents equal x + 2y − 7/6. So (2/3)^(x+2y−7/6) = 1, giving x + 2y = 7/6, i.e. 6x + 12y − 7 = 0.",
  "src": "paper"
 },
 {
  "id": "2026-24",
  "year": 2026,
  "n": 24,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "Let x, y, z be positive real numbers such that 2√(x + y) − 3√(y + z) = 2 and 4x − 5y − 9z = 8. Then the value of √((20x + 38y + 18z + 1)/(9y + 9z + 2)) is",
  "options": [
   "3",
   "4",
   "5",
   "6"
  ],
  "answer": 1,
  "sol": "Let u = √(x+y), v = √(y+z). Then 4x − 5y − 9z = 4u² − 9v² = (2u−3v)(2u+3v) = 2(2u+3v) = 8, so 2u + 3v = 4; with 2u − 3v = 2 this gives u = 3/2, v = 1/3. Numerator 20u² + 18v² + 1 = 45 + 2 + 1 = 48, denominator 9v² + 2 = 3, so √(48/3) = 4.",
  "src": "paper"
 },
 {
  "id": "2026-25",
  "year": 2026,
  "n": 25,
  "subject": "math",
  "topic": "sequences-series",
  "q": "Which of the following is a value of n if (Σₖ₌₁ⁿ (−1)ᵏ⁻¹k)² − Σₖ₌₁ⁿ (−1)ᵏ⁻¹k² + 2450 = 0?",
  "options": [
   "98",
   "99",
   "100",
   "101"
  ],
  "answer": 1,
  "sol": "For odd n, Σ(−1)ᵏ⁻¹k = (n+1)/2 and Σ(−1)ᵏ⁻¹k² = n(n+1)/2. The equation becomes (n+1)²/4 − n(n+1)/2 + 2450 = 0 → (n² − 1)/4 = 2450 → n² = 9801 → n = 99 (odd, consistent).",
  "src": "paper"
 },
 {
  "id": "2026-26",
  "year": 2026,
  "n": 26,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If x, y, z satisfy the equations: x + y + z = 1, 4x + 9y + 16z = 25, 16x + 81y + 256z = 625 simultaneously, then which of the following is true?",
  "options": [
   "x = −36/15",
   "x = −15/36",
   "x = 15/36",
   "x = 36/15"
  ],
  "answer": 3,
  "sol": "Eliminate z via z = 1 − x − y: the second equation gives −12x − 7y = 9 and the third gives −240x − 175y = 369. Substituting y = (−9 − 12x)/7 yields 60x = 144, so x = 12/5 = 36/15.",
  "src": "paper"
 },
 {
  "id": "2026-27",
  "year": 2026,
  "n": 27,
  "subject": "math",
  "topic": "straight-lines",
  "q": "Let (x₀, y₀) ∈ ℤ² be a point on the straight line 8x − 3y = 11 which is equidistant from the co-ordinate axes. Then, the point (x₀, y₀) will lie only in",
  "options": [
   "I quadrant",
   "II quadrant",
   "III quadrant",
   "IV quadrant"
  ],
  "answer": 3,
  "sol": "Equidistant from the axes means y = x or y = −x. y = x gives 5x = 11 (non-integer); y = −x gives 11x = 11, so (x₀, y₀) = (1, −1), which lies in the IV quadrant.",
  "src": "paper"
 },
 {
  "id": "2026-28",
  "year": 2026,
  "n": 28,
  "subject": "math",
  "topic": "straight-lines",
  "q": "A triangle has vertex at (1, 2) and the mid-points of the two sides through it are (−1, 1) and (2, 3). Then, the area of this triangle is",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 1,
  "sol": "The other vertices are B = 2(−1,1) − (1,2) = (−3,0) and C = 2(2,3) − (1,2) = (3,4). Area = ½|1(0−4) + (−3)(4−2) + 3(2−0)| = ½|−4 − 6 + 6| = 2.",
  "src": "paper"
 },
 {
  "id": "2026-29",
  "year": 2026,
  "n": 29,
  "subject": "math",
  "topic": "circles",
  "q": "Segment of the lines 2x + 3y = 1 and 4x − 3y = 11 are diameters of a circle of area 153.94 (rounded to two decimal) square units. Then, the equation of this circle with integer radius is",
  "options": [
   "x² + y² + 4x − 2y − 44 = 0",
   "x² + y² + 4x − 2y + 44 = 0",
   "x² + y² − 4x + 2y − 44 = 0",
   "x² + y² − 4x + 2y + 44 = 0"
  ],
  "answer": 2,
  "sol": "The centre is the intersection of the diameters: 2x + 3y = 1 and 4x − 3y = 11 give (2, −1). πr² = 153.94 → r² ≈ 49, so r = 7. Circle: (x−2)² + (y+1)² = 49, i.e. x² + y² − 4x + 2y − 44 = 0.",
  "src": "paper"
 },
 {
  "id": "2026-30",
  "year": 2026,
  "n": 30,
  "subject": "math",
  "topic": "parabola",
  "q": "Which of the following equation can represent a common tangent to the parabolas y = −x² and y = (x − 2)²?",
  "options": [
   "y = 4x + 4",
   "y = 5x + 25/4",
   "y = −4x + 4",
   "y = −5x + 25/4"
  ],
  "answer": 2,
  "sol": "y = mx + c touches y = −x² when x² + mx + c = 0 has equal roots: c = m²/4. Touching y = (x−2)² requires (4+m)² = 4(4−c), i.e. c = −2m − m²/4. Equating: m²/2 + 2m = 0 → m = −4 (m = 0 gives y = 0, not listed), c = 4: y = −4x + 4.",
  "src": "paper"
 },
 {
  "id": "2026-31",
  "year": 2026,
  "n": 31,
  "subject": "math",
  "topic": "ellipse",
  "q": "The eccentricity of an ellipse whose center is at the origin is 1/2. If one of its directrices is x = −4, then the equation of the normal to it at (1, 3/2) is",
  "options": [
   "6x − 3y = 3/2",
   "6x + 3y = 21/2",
   "4x + 2y = 7",
   "4x − 2y = 1"
  ],
  "answer": 3,
  "sol": "Directrix x = −a/e = −4 with e = 1/2 gives a = 2, b² = a²(1 − e²) = 3: ellipse x²/4 + y²/3 = 1, and (1, 3/2) lies on it. Normal: a²x/x₁ − b²y/y₁ = a² − b² → 4x/1 − 3y/(3/2) = 1, i.e. 4x − 2y = 1.",
  "src": "paper"
 },
 {
  "id": "2026-32",
  "year": 2026,
  "n": 32,
  "subject": "math",
  "topic": "hyperbola",
  "q": "The area of the triangle in the right half plane formed by the lines x − y = 0, x + y = 0, and the tangent to the hyperbola x² − y² = a², where a is a non-zero real number, is",
  "options": [
   "a²/2",
   "a²",
   "2a²",
   "4a²"
  ],
  "answer": 1,
  "sol": "The tangent at (a secθ, a tanθ) is x secθ − y tanθ = a. It meets y = x at P(t, t) and y = −x at Q(s, −s) with t = a/(secθ − tanθ), s = a/(secθ + tanθ), so ts = a². Area of triangle OPQ = ½|t(−s) − s·t| = ts = a².",
  "src": "paper"
 },
 {
  "id": "2026-33",
  "year": 2026,
  "n": 33,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Given f(x) = { 1 if |x| ≤ 1; 0 if |x| > 1 }, g(x) = { 2 − x² if |x| ≤ 2; 2 if |x| > 2 }. If h(x) = f[g(x)], then an interval in which h(x) = 1 for all values of x in that interval is",
  "options": [
   "1/2 ≤ |x| ≤ √3",
   "|x| ≤ √2",
   "1 ≤ |x| ≤ √3",
   "|x| ≤ √3"
  ],
  "answer": 2,
  "sol": "h(x) = 1 iff |g(x)| ≤ 1. For |x| ≤ 2, g = 2 − x² and |2 − x²| ≤ 1 gives 1 ≤ x² ≤ 3, i.e. 1 ≤ |x| ≤ √3; for |x| > 2, g = 2 so h = 0. Hence h = 1 throughout 1 ≤ |x| ≤ √3.",
  "src": "paper"
 },
 {
  "id": "2026-34",
  "year": 2026,
  "n": 34,
  "subject": "math",
  "topic": "limits",
  "q": "Find the value of limₓ→₀ ((x² + 2cos x − 2)/(x sin³ x))?",
  "options": [
   "1/12",
   "1/6",
   "1/3",
   "1/2"
  ],
  "answer": 0,
  "sol": "Using cos x = 1 − x²/2 + x⁴/24 − …, the numerator x² + 2cos x − 2 = x⁴/12 + O(x⁶), while x sin³x ~ x⁴. The limit is 1/12.",
  "src": "paper"
 },
 {
  "id": "2026-35",
  "year": 2026,
  "n": 35,
  "subject": "math",
  "topic": "limits",
  "q": "Find the value of limₓ→∞ (√x / √(x + √(x + √x)))?",
  "options": [
   "0",
   "√2",
   "1",
   "√3"
  ],
  "answer": 2,
  "sol": "Divide inside the root by x: √x/√(x + √(x+√x)) = 1/√(1 + √(1/x + x^(−3/2))). As x → ∞ the inner term → 0, so the limit is 1.",
  "src": "paper"
 },
 {
  "id": "2026-36",
  "year": 2026,
  "n": 36,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "Find the acute angle at which the curves y = (x − 2)² and y = −4 + 6x − x² intersect?",
  "options": [
   "tan⁻¹(4/7)",
   "tan⁻¹(5/7)",
   "tan⁻¹(6/7)",
   "π/4"
  ],
  "answer": 2,
  "sol": "Intersections: (x−2)² = −4 + 6x − x² → x² − 5x + 4 = 0 → x = 1, 4. Slopes there: 2(x−2) = −2 and 6 − 2x = 4 (they swap at x = 4). tanθ = |(4 − (−2))/(1 + (−2)(4))| = 6/7, so the acute angle is tan⁻¹(6/7).",
  "src": "paper"
 },
 {
  "id": "2026-37",
  "year": 2026,
  "n": 37,
  "subject": "math",
  "topic": "definite-integration",
  "q": "The value of the integral: ∫₀^(π/4) dx/cos⁴x is",
  "options": [
   "1/3",
   "2/3",
   "1",
   "4/3"
  ],
  "answer": 3,
  "sol": "∫₀^(π/4) sec⁴x dx = ∫ (1 + tan²x) sec²x dx; with t = tan x (limits 0 → 1): ∫₀¹ (1 + t²) dt = 1 + 1/3 = 4/3.",
  "src": "paper"
 },
 {
  "id": "2026-38",
  "year": 2026,
  "n": 38,
  "subject": "math",
  "topic": "definite-integration",
  "q": "Let f⁻¹ denote the inverse of a function f. Let f : [0, ∞) → ℝ defined by f(x) = (x² − 1)/(x² + 1). Then the value of the integral ∫₋₁¹ f⁻¹(y)dy is equal to",
  "options": [
   "π",
   "2π",
   "π/2",
   "0"
  ],
  "answer": 0,
  "sol": "Inverting y = (x²−1)/(x²+1) on [0, ∞) gives f⁻¹(y) = √((1+y)/(1−y)). Substituting y = −cosθ: ∫₋₁¹ √((1+y)/(1−y)) dy = ∫₀^π tan(θ/2) sinθ dθ = ∫₀^π (1 − cosθ) dθ = π.",
  "src": "paper"
 },
 {
  "id": "2026-39",
  "year": 2026,
  "n": 39,
  "subject": "math",
  "topic": "limits",
  "q": "The value of the limit: limₓ→₀ (|x| logₑ(1 + |sin 2x|))/(x²(|x| + 3)) is",
  "options": [
   "exists and is equal to 2/3",
   "exists and is equal to 1/3",
   "does not exist",
   "exists and is equal to 0"
  ],
  "answer": 0,
  "sol": "As x → 0, logₑ(1 + |sin 2x|) ~ |sin 2x| ~ 2|x|, so the expression ~ |x| · 2|x|/(x² · 3) = 2/3 from both sides. The limit exists and equals 2/3.",
  "src": "paper"
 },
 {
  "id": "2026-40",
  "year": 2026,
  "n": 40,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "Let f : ℝ → ℝ be a function defined by f(x) = |x + 1| e^(−x²). Then which of the following statement is true?",
  "options": [
   "f has a point of global maxima in (1, 2)",
   "f has a point of maxima in (−2, −1)",
   "f has a point of global minima in (0, 1)",
   "f has a point of local minima in (0, 1)"
  ],
  "answer": 1,
  "sol": "For x < −1, f(x) = −(x+1)e^(−x²) and f′(x) = −e^(−x²)(1 − 2x² − 2x), vanishing at x = (−1−√3)/2 ≈ −1.37 ∈ (−2, −1). Since f(−1) = 0, f > 0 nearby and f → 0 as x → −∞, this is a point of maxima.",
  "src": "paper"
 },
 {
  "id": "2026-41",
  "year": 2026,
  "n": 41,
  "subject": "math",
  "topic": "continuity",
  "q": "For a ∈ ℝ, consider the real valued function defined on (−1, 1)\nf(x) = { ((1 + x)^(1/3) − (1 + 2x)^(1/4))/x, x ≠ 0; a, x = 0 }\nIf the f is differentiable at x = 0, then the value of a + f'(0) is equal to",
  "options": [
   "7/72",
   "31/72",
   "19/72",
   "−1/6"
  ],
  "answer": 0,
  "sol": "Expanding, (1+x)^(1/3) − (1+2x)^(1/4) = (1 + x/3 − x²/9 + …) − (1 + x/2 − 3x²/8 + …) = −x/6 + (19/72)x² + …, so f(x) = −1/6 + (19/72)x + … near 0. Differentiability forces a = −1/6 and f′(0) = 19/72, giving a + f′(0) = −12/72 + 19/72 = 7/72.",
  "src": "paper"
 },
 {
  "id": "2026-42",
  "year": 2026,
  "n": 42,
  "subject": "math",
  "topic": "differentiation",
  "q": "Let f : [0, ∞) → ℝ be a function defined by f(x) = (3x² + 4x + 1)/(x² + 3x + 2). Then the value of (f⁻¹)'(2) is equal to",
  "options": [
   "5",
   "25",
   "15",
   "0"
  ],
  "answer": 0,
  "sol": "f(x) = (3x+1)(x+1)/((x+1)(x+2)) = (3x+1)/(x+2) for x ≥ 0. f(x) = 2 at x = 3, and f′(x) = 5/(x+2)² gives f′(3) = 5/25 = 1/5. Hence (f⁻¹)′(2) = 1/f′(3) = 5.",
  "src": "paper"
 },
 {
  "id": "2026-43",
  "year": 2026,
  "n": 43,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "Let cos 6x = (a)cos⁶x + (b)cos⁴x + (c)cos²x + d for any real number x, where a, b, c and d are real constants. Then, the value of a + b + c is equal to",
  "options": [
   "49",
   "13",
   "7",
   "2"
  ],
  "answer": 3,
  "sol": "cos 6x = 2cos²3x − 1 with cos 3x = 4cos³x − 3cos x gives cos 6x = 2(4cos³x − 3cos x)² − 1 = 32cos⁶x − 48cos⁴x + 18cos²x − 1. So a + b + c = 32 − 48 + 18 = 2.",
  "src": "paper"
 },
 {
  "id": "2026-44",
  "year": 2026,
  "n": 44,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "Let x − y tan 35° = tan 25° (y + x tan 35°) for some x, y ∈ ℝ. Then, which one of the following is true?",
  "options": [
   "x > y",
   "x < y",
   "x = y",
   "No such x, y exist."
  ],
  "answer": 0,
  "sol": "Rearranging: x(1 − tan25° tan35°) = y(tan25° + tan35°), so x/y = (tan25° + tan35°)/(1 − tan25° tan35°) = tan(25° + 35°) = tan60° = √3 > 1, giving x > y.",
  "src": "paper",
  "flag": "x = √3y yields x > y only for y > 0; the stem allows any real x, y, so the keyed inequality implicitly assumes positivity."
 },
 {
  "id": "2026-45",
  "year": 2026,
  "n": 45,
  "subject": "math",
  "topic": "trig-equations",
  "q": "Consider the graphs of the functions f(x) = 2cos(x/2) + 3 and g(x) = 4. The number of points of intersection of the two graphs in the interval [0,4π] is",
  "options": [
   "4",
   "3",
   "1",
   "2"
  ],
  "answer": 3,
  "sol": "2cos(x/2) + 3 = 4 → cos(x/2) = 1/2. For x ∈ [0, 4π], x/2 ∈ [0, 2π] gives x/2 = π/3, 5π/3, i.e. x = 2π/3 and 10π/3: 2 points of intersection.",
  "src": "paper"
 },
 {
  "id": "2026-46",
  "year": 2026,
  "n": 46,
  "subject": "math",
  "topic": "properties-triangle",
  "q": "If BC = a, AC = b, and AB = c are the sides of a triangle ABC, and ∠C ≠ π/2, then which one of the following is not correct?",
  "options": [
   "a/sin A = b/sin B = c/sin C",
   "(a − b)/(a + b) = (sin A − sin B)/(sin A + sin B)",
   "(a − b)/(a + b) = cot((A + B)/2) tan((A − B)/2)",
   "(a − b)/(a + b) = tan((A − B)/2)/tan(C/2)"
  ],
  "answer": 3,
  "sol": "By Napier's analogy (a−b)/(a+b) = tan((A−B)/2) cot((A+B)/2), and cot((A+B)/2) = tan(C/2), so the correct form is tan((A−B)/2) × tan(C/2). Option (3) divides by tan(C/2) instead, so it is not correct.",
  "src": "paper"
 },
 {
  "id": "2026-47",
  "year": 2026,
  "n": 47,
  "subject": "math",
  "topic": "properties-triangle",
  "q": "An engineer standing at a point P wishes to determine the width of a new rectangular pond. She finds the distance to the western-most point A of the pond from P to be 60 m, while the distance to the northern-most point B of the pond from P is 80 m. If the angle between the two lines of sight at P is 60°, then the width AB (in metres) of the pond is (AB is not parallel to line of North-South)",
  "options": [
   "20√13",
   "13√20",
   "10√13",
   "13√10"
  ],
  "answer": 0,
  "sol": "By the cosine rule in triangle PAB: AB² = 60² + 80² − 2 × 60 × 80 × cos60° = 3600 + 6400 − 4800 = 5200, so AB = √5200 = 20√13 m.",
  "src": "paper"
 },
 {
  "id": "2026-48",
  "year": 2026,
  "n": 48,
  "subject": "math",
  "topic": "heights-distances",
  "q": "From the top of a viewpoint at a height of 80 m, the angles of depression of the top and bottom of a flag standing on the same plane are observed to be 30° and 45°, respectively. Find the height (in metres) of the flag?",
  "options": [
   "80(1 − 1/√3)",
   "80(√3 − 1)",
   "40√3",
   "80/√3"
  ],
  "answer": 0,
  "sol": "Depression 45° to the foot gives horizontal distance d = 80/tan45° = 80 m. The flag top is 80 − d tan30° = 80 − 80/√3 above the ground, so the flag's height = 80(1 − 1/√3) m.",
  "src": "paper"
 },
 {
  "id": "2026-49",
  "year": 2026,
  "n": 49,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "The value of cos⁻¹(cos(−π/6)) + sin⁻¹(sin(5π/6))",
  "options": [
   "2π/3",
   "π/3",
   "5π/3",
   "Not defined"
  ],
  "answer": 1,
  "sol": "cos⁻¹(cos(−π/6)) = cos⁻¹(cos π/6) = π/6, and sin⁻¹(sin 5π/6) = π − 5π/6 = π/6 since 5π/6 lies outside [−π/2, π/2]. Sum = π/6 + π/6 = π/3.",
  "src": "paper"
 },
 {
  "id": "2026-50",
  "year": 2026,
  "n": 50,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "The number of solutions of the equation: tan⁻¹(3x) + tan⁻¹(2x) = π/4 is",
  "options": [
   "0",
   "2",
   "1",
   "Infinitely many"
  ],
  "answer": 2,
  "sol": "Taking tan of both sides: 5x/(1 − 6x²) = 1 → 6x² + 5x − 1 = 0 → x = 1/6 or x = −1. x = −1 makes both arctangents negative, so their sum cannot be π/4; only x = 1/6 works: 1 solution.",
  "src": "paper"
 },
 {
  "id": "2026-51",
  "year": 2026,
  "n": 51,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "Mira's mother-in-law's mother is my grandmother. All my mother offspring are unmarried till date. Based on this which of the following is true?",
  "options": [
   "Mira is the wife of my uncle's son",
   "Mira is the wife of my aunt's grandson",
   "Mira is the wife of my aunt son",
   "Mira is my brother's wife"
  ],
  "answer": 2,
  "sol": "Mira's mother-in-law is a daughter of my grandmother, i.e. my mother or my aunt. Since all my mother's offspring are unmarried, Mira's husband cannot be my mother's son, so her mother-in-law is my aunt: Mira is the wife of my aunt's son.",
  "src": "paper"
 },
 {
  "id": "2026-52",
  "year": 2026,
  "n": 52,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Youtube is organizing an event with seven content creators – A, B, C, D, E, F and G, by grouping them into three teams based on – Travel, Beauty and Tech. Each team needs at least 2 content creators and a creator can be only in a single team. There are certain constraints on the team formations.\n(a) A and B refuse to be on the same team.\n(b) C can be in team Travel or Beauty but not Tech.\n(c) If D goes to Tech then E also must be in Tech.\n(d) F must be with either A or B but not both and not in the Travel Team\n(e) G must be in team Travel.\n(f) The Tech team should have exactly 2 members.\n(g) No team can have more than 3 creators.\n(h) E must not be in same team as G.\n(i) C and B must be on the same team.\n(j) A cannot be in team Beauty.\nWho are the members of the Beauty Team?",
  "options": [
   "B, F, C",
   "D, E, C",
   "G, A",
   "G, A, F"
  ],
  "answer": 0,
  "sol": "C and B share a team (i) and F joins B outside Travel (d); taking Beauty = {B, F, C} forces G, A into Travel (e, j) and D, E into Tech, satisfying D→E (c), E not with G (h), Tech size exactly 2 (f), A apart from B (a) and all size limits. So the Beauty team is B, F, C.",
  "src": "paper"
 },
 {
  "id": "2026-53",
  "year": 2026,
  "n": 53,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "Here you are given one statement and two course of Action I and II. Assuming the statements to be true, decide which of the two courses of action most logically follows?\nStatement: Indian children are very talented but are instead weak in Science and Mathematics.\nCourses of Action\n(I) Teaching and textbooks are not available in mother language.\n(II) Education based on experiments in both the subjects is lacking.",
  "options": [
   "Only I follows",
   "Only II follows",
   "Either I or II follows",
   "Neither I nor II follows"
  ],
  "answer": 1,
  "sol": "Talent coexisting with weakness in Science and Mathematics points to a teaching deficiency: introducing experiment-based education (II) directly addresses the learning gap and follows as a course of action, while (I) merely asserts a cause about mother-tongue materials. Only II follows.",
  "src": "paper"
 },
 {
  "id": "2026-54",
  "year": 2026,
  "n": 54,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "The sum of three numbers is 98. If the ratio of the first to the second is 2 : 3 and that of the second to the third is 5 : 8, then the second number is",
  "options": [
   "20",
   "30",
   "48",
   "58"
  ],
  "answer": 1,
  "sol": "First : second = 2 : 3 = 10 : 15 and second : third = 5 : 8 = 15 : 24, so the numbers are 10k, 15k, 24k with 49k = 98 → k = 2. The second number = 15 × 2 = 30.",
  "src": "paper"
 },
 {
  "id": "2026-55",
  "year": 2026,
  "n": 55,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "Run scored by Sachin in a charity match are 10 more than the balls faced by Lara. The number of balls faced by Sachin is 5 less than the runs scored by Lara. Together, they have scored 105 runs and Sachin faced 10 Balls less than the balls faced by Lara. How many runs were scored by Sachin?",
  "options": [
   "40",
   "50",
   "60",
   "120"
  ],
  "answer": 2,
  "sol": "Let Lara face b balls; then Sachin's runs = b + 10, Sachin faces b − 10 balls, and Lara's runs = (b − 10) + 5 = b − 5. Total runs: (b + 10) + (b − 5) = 105 → b = 50, so Sachin scored 60.",
  "src": "paper"
 },
 {
  "id": "2026-56",
  "year": 2026,
  "n": 56,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "An examination consists of 160 questions. One mark is given for every correct option. If a 1/4 mark is deducted for each wrong option and a half mark is deducted for each unanswered question, then a student scores 79. If half mark is deducted for every wrong option and 1/4 mark is deducted for every unanswered question, the person scores 76. Find the number of correct answers he wrote?",
  "options": [
   "80",
   "100",
   "120",
   "140"
  ],
  "answer": 1,
  "sol": "With c + w + u = 160: c − w/4 − u/2 = 79 and c − w/2 − u/4 = 76. Adding: 2c − (3/4)(w + u) = 155, and w + u = 160 − c gives 2.75c = 275 → c = 100 (w = 36, u = 24 reproduce both scores).",
  "src": "paper"
 },
 {
  "id": "2026-57",
  "year": 2026,
  "n": 57,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "Say 10600 is divided into positive quantities A, B, C and D. Use the following information to find the value of D. If you remove A, the average of the other 3 numbers is 1000. If you remove B, the average of the other 3 numbers is 3220. If you remove C, the average of the other 3 numbers is 3180.",
  "options": [
   "1120",
   "880",
   "7600",
   "1000"
  ],
  "answer": 3,
  "sol": "B + C + D = 3 × 1000 = 3000 → A = 7600; A + C + D = 3 × 3220 = 9660 → B = 940; A + B + D = 3 × 3180 = 9540 → C = 1060. Hence D = 10600 − 7600 − 940 − 1060 = 1000.",
  "src": "paper"
 },
 {
  "id": "2026-58",
  "year": 2026,
  "n": 58,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "A researcher found that 70% of people who own a cat also own a dog, but only 20% of dog owners also own a cat. If there are 1001 dog owners, how many cat owners are there?",
  "options": [
   "254",
   "286",
   "453",
   "771"
  ],
  "answer": 1,
  "sol": "Cat-and-dog owners = 20% of 1001 = 200.2, and this equals 70% of all cat owners, so cat owners = 200.2/0.7 = 286.",
  "src": "paper"
 },
 {
  "id": "2026-59",
  "year": 2026,
  "n": 59,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Which of the following arguments is a \"circular argument\"?",
  "options": [
   "If it rains, the grass gets wet. The grass is wet, so it must have rained.",
   "Free speech is important because people should be able to say what they want",
   "Most people buy this brand, so it must be the best quality.",
   "He is a good doctor because he graduated from a top university."
  ],
  "answer": 1,
  "sol": "A circular argument restates its conclusion as its premise: 'free speech is important because people should be able to say what they want' merely rephrases the claim. The other options are different fallacies (affirming the consequent, bandwagon, appeal to authority).",
  "src": "paper"
 },
 {
  "id": "2026-60",
  "year": 2026,
  "n": 60,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "In a specific code, \"TRUTH\" is coded as \"7-18-21-20-8\" and \"FALSE\" is coded as \"6-1-12-19-5\". How would \"LOGIC\" be coded if the rule changes such that every vowel is shifted by +2 in the alphabet before being converted to its numeral position?",
  "options": [
   "12-17-7-11-3",
   "12-15-7-9-3",
   "12-17-7-9-3",
   "10-17-5-9-1"
  ],
  "answer": 0,
  "sol": "The code is each letter's alphabet position (FALSE → 6-1-12-19-5); with vowels shifted +2 first, LOGIC becomes L=12, O→Q=17, G=7, I→K=11, C=3, i.e. 12-17-7-11-3.",
  "src": "paper"
 },
 {
  "id": "2026-61",
  "year": 2026,
  "n": 61,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Six people U, V, W, X, Y and Z stand in a line. Y is between V and Z. W is to the immediate left of V. X is not at either end. U is to the immediate right of Z. If W is at the far left, who is in the 4th position from the left?",
  "options": [
   "U or V",
   "X or Y",
   "V or W",
   "W or Z"
  ],
  "answer": 1,
  "sol": "W is at position 1 and V at 2 (W immediately left of V). Z must be immediately before U, Y lies between V and Z, and X avoids the ends, giving e.g. W V X Y Z U or W V Y X Z U. The 4th position is X or Y.",
  "src": "paper"
 },
 {
  "id": "2026-62",
  "year": 2026,
  "n": 62,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Statement:\n1: All polymers are compounds.\n2: Some compounds are not plastics.\n3: All plastics are synthetic.\nWhich of the following must be false?",
  "options": [
   "Some polymers are synthetic.",
   "Some synthetic materials are not compounds",
   "No polymer is a plastic",
   "All compounds are synthetic"
  ],
  "answer": 3,
  "sol": "Some compounds are not plastics, and the synthetic materials here are the plastics, so those compounds fall outside the synthetics; hence 'All compounds are synthetic' must be false, while each other option can be true.",
  "src": "paper",
  "flag": "As printed, 'All plastics are synthetic' does not strictly force option (3) false (non-plastic synthetics are possible); the keyed answer assumes synthetics coincide with plastics."
 },
 {
  "id": "2026-63",
  "year": 2026,
  "n": 63,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "In a school, 70 play only hockey. 100 plays only football. 30 plays both the games. 150 do not play anything at all. What is the percentage (rounded to two decimals) of hockey players to total students in the school?",
  "options": [
   "46.6%",
   "20%",
   "28.57%",
   "66.6%"
  ],
  "answer": 2,
  "sol": "Hockey players = 70 (only hockey) + 30 (both) = 100; total students = 70 + 100 + 30 + 150 = 350. Percentage = (100/350) × 100 = 28.57%.",
  "src": "paper"
 },
 {
  "id": "2026-64",
  "year": 2026,
  "n": 64,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Two statements are given below followed by two conclusions numbered (1) and (2). Which of the given conclusions logically follows from the two given statements? Please disregard commonly known facts.\nStatements :\nSome professors are doctors.\nAll the doctors are patients.\nConclusions :\n1. Some professors are patients.\n2. No doctors is professor.",
  "options": [
   "Only (1) conclusion follows",
   "Only (2) conclusion follows",
   "Neither (1) Nor (2) follows",
   "Both (1) and (2) follows"
  ],
  "answer": 0,
  "sol": "Some professors are doctors and all doctors are patients, so those professors are patients: conclusion 1 follows. Conclusion 2 ('No doctor is professor') contradicts 'Some professors are doctors', so it does not follow.",
  "src": "paper"
 },
 {
  "id": "2026-65",
  "year": 2026,
  "n": 65,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "Read the given paragraph. Select a conclusion which can be closely deduced?\nGig and Platform workers need to work for at least 90 days annually with an aggregator to avail of social security benefits, said the final set of rules formulated under the new Code on Social Security (CoSS). In case a worker is engaged with multiple aggregators, the threshold is raised to 120 days, a decision that will affect those working with Swiggy and Zomato or Uber, Ola and Rapido. The rules pave the way for the states to notify their own rules by taking cue from central ones. Under these latest CoSS rules, an eligible gig and platform worker includes all such workers engaged by the aggregator directly or through an associate, holding or subsidiary company or through a third party. Any income earned from aggregator on a day will be treated as one-day with the platform. For those on multiple platforms, workdays are cumulative. For instance, earning from three aggregators in one calendar day will be counted as three days of engagement.",
  "options": [
   "All gig workers are automatically eligible to access social security benefits.",
   "If a gig worker works in three aggregator platforms, they need to work for 120 days in each platform to get the benefit",
   "Aggregator platforms like Blinkit and Flipkart minutes who work on same business models as Swiggy or Rapido are not covered under Code on Social Security.",
   "Code of Social Security is given by the central government."
  ],
  "answer": 3,
  "sol": "The rules are formulated under the new Code on Social Security with states notifying their own rules 'by taking cue from central ones', so the Code is given by the central government. Eligibility needs 90/120 days (not automatic), workdays are cumulative across platforms (not 120 per platform), and similar aggregators are not excluded.",
  "src": "paper"
 },
 {
  "id": "2026-66",
  "year": 2026,
  "n": 66,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Find the missing figure in the sequence?",
  "options": [
   "[Figure: 2×2 grid — top-left ⊗I, top-right ⊗ with underline; bottom-left ⊗ with overline, bottom-right ⊞ (grid square)]",
   "[Figure: 2×2 grid — top-left ⊗I, top-right ⊗ with underline; bottom-left ⊗ with overline, bottom-right ⊠ (boxed circle-X)]",
   "[Figure: 2×2 grid — top-left I⊕, top-right ⊗ with underline; bottom-left ⊗ with overline, bottom-right ⊞ (grid square)]",
   "[Figure: 2×2 grid — top-left ⊗ with overline, top-right ⊗I; bottom-left ⊞ (grid square), bottom-right ⊗ with underline]"
  ],
  "answer": 0,
  "sol": "Tracking each symbol through the three grids, the entries cycle positions in a fixed rotation; extending the cycle places ⊗I at top-left, underlined ⊗ at top-right, overlined ⊗ at bottom-left and ⊞ at bottom-right, matching option (0).",
  "src": "paper",
  "img": "/pyq/nimcet/2026/66.png"
 },
 {
  "id": "2026-67",
  "year": 2026,
  "n": 67,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Which is next number in the sequence : 28 , 327 , 464 , 5125 , ______?",
  "options": [
   "6216",
   "6126",
   "6621",
   "6612"
  ],
  "answer": 0,
  "sol": "Each term is n followed by n³: 2|8 = 28, 3|27 = 327, 4|64 = 464, 5|125 = 5125. The next is 6|216 = 6216.",
  "src": "paper"
 },
 {
  "id": "2026-68",
  "year": 2026,
  "n": 68,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If India is coded as JLGEF, the Rome be coded as",
  "options": [
   "SQPA",
   "SMPA",
   "QMPA",
   "QQPA"
  ],
  "answer": 1,
  "sol": "INDIA → JLGEF uses shifts +1, −2, +3, −4, +5 on successive letters. ROME: R+1 = S, O−2 = M, M+3 = P, E−4 = A → SMPA.",
  "src": "paper"
 },
 {
  "id": "2026-69",
  "year": 2026,
  "n": 69,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "The following chart presents data of two companies A and B on following three parameters – Revenue, Costs and Customer Satisfaction (CS) score.\n[Bar chart: Company A and Company B: Revenue, Costs and CS Score; values labelled on bars]\nYear | A Revenue | A Costs | A CS Score | B Revenue | B Costs | B CS Score\nFY21 | 100 | 88 | 60 | 150 | 125 | 80\nFY22 | 122 | 108 | 66 | 168 | 135 | 88\nFY23 | 150 | 132 | 72 | 188 | 146 | 97\nFY24 | 184 | 162 | 80 | 211 | 157 | 107\nFY25 | 226 | 200 | 88 | 238 | 168 | 117\nWhich of the two companies has higher profit growth rate?",
  "options": [
   "Company A",
   "Company B",
   "Both",
   "Insufficient Information"
  ],
  "answer": 1,
  "sol": "Profit A: FY21 100 − 88 = 12 → FY25 226 − 200 = 26, growth 26/12 ≈ 117%. Profit B: 150 − 125 = 25 → 238 − 168 = 70, growth 70/25 = 180%. Company B has the higher profit growth rate.",
  "src": "paper"
 },
 {
  "id": "2026-70",
  "year": 2026,
  "n": 70,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Six files in a directory are labelled P, Q, R, S, T , and U. You are tasked with identifying specific files based on their system attributes:\n(i) File P, Q and R are Word Documents (.docx), while S, T and U are Excel Spreadsheets (.xlsx).\n(ii) File Q, R , T and U are marked as Read-Only, while the others are Editable.\n(iii) Files P, Q and S are backed up to the cloud, while the others are stored only on the Local Disk.\nWhich two files are Read-Only, Excel Spreadsheets stored only on the Local Disk?",
  "options": [
   "R and T",
   "S and U",
   "Q and R",
   "T and U"
  ],
  "answer": 3,
  "sol": "Excel files: S, T, U; read-only files: Q, R, T, U; local-only (not cloud-backed): R, T, U. Intersecting all three attributes leaves T and U.",
  "src": "paper"
 },
 {
  "id": "2026-71",
  "year": 2026,
  "n": 71,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Let W, X, Y, Z be some entities?\nStatements :\n(a) All Zs are Ys.\n(b) No Y is a X.\n(c) Every X is a W.\nConclusions :\nI. Some Ws are Zs.\nII. Zs are not Xs.",
  "options": [
   "Neither conclusion I nor II follows",
   "Only conclusion I follows",
   "Only conclusion II follows",
   "Both conclusions I and II follow"
  ],
  "answer": 2,
  "sol": "All Zs are Ys and no Y is an X, so no Z is an X: conclusion II follows. 'Every X is a W' does not link Ws to Zs (Xs and Zs are disjoint), so 'Some Ws are Zs' need not hold.",
  "src": "paper"
 },
 {
  "id": "2026-72",
  "year": 2026,
  "n": 72,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "Kartik has three solid objects – a cone, a hemisphere, and a cylinder.\nAll three have the same base radius and the same height. He completely immerses each solid in a bucket full of water.\nWhat is the ratio of the volumes of the cylinder : cone : hemisphere?",
  "options": [
   "1 : 2 : 3",
   "3 : 1 : 2",
   "2 : 1 : 3",
   "1: 1: 1"
  ],
  "answer": 1,
  "sol": "With equal base radius and height (h = r for the hemisphere): cylinder πr²h, cone (1/3)πr²h, hemisphere (2/3)πr³. Ratio = 1 : 1/3 : 2/3 = 3 : 1 : 2.",
  "src": "paper"
 },
 {
  "id": "2026-73",
  "year": 2026,
  "n": 73,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Consider the sequence: 72, 69, 66, …………\nThe number continue in the same pattern as long as they remain positive. What will be the maximum possible sum of the terms of this sequence?",
  "options": [
   "900",
   "897",
   "882",
   "903"
  ],
  "answer": 0,
  "sol": "Terms decrease by 3: 72, 69, 66, …, staying positive down to 3 (the 24th term; the 25th would be 0). Maximum sum = (24/2)(72 + 3) = 12 × 75 = 900.",
  "src": "paper"
 },
 {
  "id": "2026-74",
  "year": 2026,
  "n": 74,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Find the missing Number in the following table\n4 | 5 | 3 | 2 | 0\n7 | 3 | 4 | 4 | 21\n6 | 4 | 4 | 5 | 22\n9 | 6 | 5 | 5 | ?",
  "options": [
   "34",
   "42",
   "44",
   "45"
  ],
  "answer": 0,
  "sol": "In each row, last = first × fourth − second − third: 4×2 − 5 − 3 = 0, 7×4 − 3 − 4 = 21, 6×5 − 4 − 4 = 22. So the missing value is 9×5 − 6 − 5 = 45 − 11 = 34.",
  "src": "paper"
 },
 {
  "id": "2026-75",
  "year": 2026,
  "n": 75,
  "subject": "reasoning",
  "topic": "direction-sense",
  "q": "Vikram starts from a point and walks 18 metres towards the West. He then turns left and walks 14 metres. After that, he turns right and walk 11 metres. He again turns right and walks 7 metres. Then he turns left and walks 16 metres. Finally, he turns right and walks 9 metres. In which direction is he facing at the end?",
  "options": [
   "North",
   "South",
   "East",
   "West"
  ],
  "answer": 0,
  "sol": "Starting West, the turns give: left → South (14 m), right → West (11 m), right → North (7 m), left → West (16 m), right → North (9 m). He ends facing North.",
  "src": "paper"
 },
 {
  "id": "2026-76",
  "year": 2026,
  "n": 76,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Six senior analysts – Arjun, Bhavesh, Charu, Devika , Eshan and Farah – are seated around a circular conference table facing the centre. Each work in a different domain: Finance, Marketing, Operations, Analytics, HR and Strategy.\nThe following information is known?\n1. The Finance analyst sits third to the left of Arjun.\n2. Bhavesh sits immediately between Devika and The strategy analyst.\n3. Eshan is not an immediate neigbour of Arjun.\n4. The Marketing analyst sits opposite the HR analyst.\n5. Devika works in operations.\n6. Farah sits second to the right of the Analytics analyst.\n7. Arjun does not work in Finance and HR.\n8. The Strategy analyst is not Farah.\nWho is the Finance analyst",
  "options": [
   "Arjun",
   "Bhavesh",
   "Eshan",
   "Farah"
  ],
  "answer": 3,
  "sol": "Fix Arjun's seat; Finance sits opposite him (third to his left). Placing the Devika–Bhavesh–Strategy block (Devika in Operations), keeping Eshan non-adjacent to Arjun, Farah second to the right of Analytics, and Marketing opposite HR forces a unique arrangement up to reflection, in which Farah occupies the Finance seat — consistent with Arjun ≠ Finance/HR and Strategy ≠ Farah.",
  "src": "paper"
 },
 {
  "id": "2026-77",
  "year": 2026,
  "n": 77,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "X, Y, W, Z jointly purchased an office space for Rs 84 lakhs. The amount contributed by Y, W and Z put together is three times of X. The amount contributed by X , W and Z put together is 320% of Y. Further, the amount contributed by W is 20% of X, Y, and Z put together. What is the contribution of Z?",
  "options": [
   "32 lakhs",
   "14 lakhs",
   "29 lakhs",
   "42 lakhs"
  ],
  "answer": 2,
  "sol": "Y + W + Z = 3X → 84 − X = 3X → X = 21 lakhs; X + W + Z = 3.2Y → 84 = 4.2Y → Y = 20; W = 0.2(84 − W) → 1.2W = 16.8 → W = 14. Hence Z = 84 − 21 − 20 − 14 = 29 lakhs.",
  "src": "paper"
 },
 {
  "id": "2026-78",
  "year": 2026,
  "n": 78,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "Suppose the price of liquefied petroleum gas (LPG) increases by 16%, by how much percentage of the consumption of the LPG be reduced by the household in order to keep the expenditure on LPG at the same level?",
  "options": [
   "13.79%",
   "15.26%",
   "16.66%",
   "33.33%"
  ],
  "answer": 0,
  "sol": "To keep expenditure unchanged after a 16% price rise, consumption must fall by r/(100 + r) × 100 = 16/116 × 100 ≈ 13.79%.",
  "src": "paper"
 },
 {
  "id": "2026-79",
  "year": 2026,
  "n": 79,
  "subject": "reasoning",
  "topic": "percentages",
  "q": "There are three products A, B, C and its composition of micro nutrition is given below?\nProduct | Protein % | Carbohydrates % | Fat%\nA | 20 | 10 | 40\nB | 10 | 20 | 30\nC | 20 | 15 | 10\nRanveer is very health conscious and wants to pick a diet that is highest in the protein and lowest in fat. From the option which diet should he choose",
  "options": [
   "200 grams of B and 200 grams of C",
   "150 grams of A and 200 grams of B",
   "350 grams of C.",
   "100 gram of A and 250 grams of C"
  ],
  "answer": 2,
  "sol": "350 g of C: protein 20% × 350 = 70 g, fat 10% × 350 = 35 g. Option (3) also gives 70 g protein but 65 g fat; (0) gives 60 g protein/80 g fat and (1) 50 g/120 g. So 350 g of C is highest in protein and lowest in fat.",
  "src": "paper"
 },
 {
  "id": "2026-80",
  "year": 2026,
  "n": 80,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Crossroads, a wellness centre allows a member to spend a maximum of one hour in a mediation hall. Shailaja has been in a meditation hall for at least one and a half hours.\nWhich of the following is a valid conclusion if only the above information is used?",
  "options": [
   "If Shailaja is meditating at Crossroads, she will not be allowed entry the next time.",
   "Shailaja is not meditating in the meditating hall at Crossroads",
   "The mediation hall is not spacious to accommodate all the members.",
   "If Shailaja is not violating the wellness centre rule, she is not meditating at Crossroads."
  ],
  "answer": 3,
  "sol": "The rule caps a Crossroads session at 1 hour, but Shailaja has meditated for at least 1.5 hours. So if she is not violating the rule, her meditation cannot be at Crossroads — exactly option (3). Nothing implies a future entry ban or the hall's spaciousness.",
  "src": "paper"
 },
 {
  "id": "2026-81",
  "year": 2026,
  "n": 81,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "In a class of a student ranked 35th from top and 32nd from bottom. How many students are there in the class?",
  "options": [
   "66",
   "67",
   "78",
   "23"
  ],
  "answer": 0,
  "sol": "Total students = rank from top + rank from bottom − 1 = 35 + 32 − 1 = 66.",
  "src": "paper"
 },
 {
  "id": "2026-82",
  "year": 2026,
  "n": 82,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "A hand-held gaming device takes X and Y as two input values. These values get updated as X = XY/2 and Y = Y+1 at each iteration and the game stops when X is greater than or equal to N. For X = 2, Y = 4 and N = 3000. What would be the final value of X when the game stops?",
  "options": [
   "5450",
   "9450",
   "12860",
   "13450"
  ],
  "answer": 1,
  "sol": "Iterating X = XY/2 then Y = Y + 1 from (X, Y) = (2, 4): X becomes 4, 10, 30, 105, 420, 1890, 9450 as Y runs 4…10. The first X ≥ 3000 is 9450, where the game stops.",
  "src": "paper"
 },
 {
  "id": "2026-83",
  "year": 2026,
  "n": 83,
  "subject": "reasoning",
  "topic": "interest",
  "q": "Rajan invests an amount of INR 15, 860 in the names of his three sons Rohan, Sohan and Mohan in such a way that they get the same interest amount after two, three, and four years respectively. If the rate of simple interest is 5% then the ratio of amounts invested among Rohan, Sohan and Mohan will be",
  "options": [
   "10 : 15 : 20",
   "22 : 23 : 24",
   "6 : 4 : 3",
   "2 : 3 : 4"
  ],
  "answer": 2,
  "sol": "Equal simple interest at 5% for 2, 3, 4 years means P₁ × 2 = P₂ × 3 = P₃ × 4, so P₁ : P₂ : P₃ = 1/2 : 1/3 : 1/4 = 6 : 4 : 3.",
  "src": "paper"
 },
 {
  "id": "2026-84",
  "year": 2026,
  "n": 84,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "Seven people of a family P1, P2, P3 , P4, P5, P6 & P7 go on a picnic in a sports utility vehicle. P4 is the sister of P7, P2 is the mother of P6's wife. P6 is the son-in-law of P3. P5 and P7 are the grandsons of P3. Two people in that group of 7 are fathers; two are brothers; and two are mothers; one is a sister.\nWhat is the relationship between P1 and P4?",
  "options": [
   "Mother – Daughter",
   "Father – Son",
   "Brother- Sister",
   "Husband - Wife"
  ],
  "answer": 0,
  "sol": "P6 is P3's son-in-law and P2 is the mother of P6's wife, so P2–P3 are the senior couple (the two mothers include P2). P5, P7 (grandsons of P3) and P4 (P7's sister) are children of P6 and his wife; the only person left to be P6's wife is P1, so P1 is P4's mother: Mother–Daughter.",
  "src": "paper"
 },
 {
  "id": "2026-85",
  "year": 2026,
  "n": 85,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Five boxes P, Q, R , S , T are stacked one above the other. R is above S but below Q. T is at the bottom. P is just above T. Which box is at the top?",
  "options": [
   "R",
   "Q",
   "S",
   "P"
  ],
  "answer": 1,
  "sol": "T is at the bottom (5th) and P just above it (4th). Q above R above S fills positions 1–3, so Q is at the top.",
  "src": "paper"
 },
 {
  "id": "2026-86",
  "year": 2026,
  "n": 86,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "Pointing to a woman, Arun says: She is the daughter of my father's only son. How is the woman related to Arun?",
  "options": [
   "Sister",
   "Daughter",
   "Mother",
   "Cousin"
  ],
  "answer": 1,
  "sol": "My father's only son is Arun himself, so the woman is the daughter of Arun: she is his daughter.",
  "src": "paper"
 },
 {
  "id": "2026-87",
  "year": 2026,
  "n": 87,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "Five years ago, A was three times as old as B. Now A is twice as old as B. What is A's current age (in years)?",
  "options": [
   "20",
   "15",
   "25",
   "30"
  ],
  "answer": 0,
  "sol": "A = 2B now and A − 5 = 3(B − 5) five years ago give 2B − 5 = 3B − 15 → B = 10, so A = 20 years.",
  "src": "paper"
 },
 {
  "id": "2026-88",
  "year": 2026,
  "n": 88,
  "subject": "reasoning",
  "topic": "clocks",
  "q": "A train crosses Park Street every forty-five minutes. About 15 minutes ago, one train has crossed Park Street, and the next train will be crossing Park Street by 9:45. What is the time now?",
  "options": [
   "8:45 am",
   "9:00 am",
   "9:15 am",
   "9:30 am"
  ],
  "answer": 2,
  "sol": "Trains cross every 45 minutes, so the previous train crossed at 9:45 − 45 min = 9:00. That was 15 minutes ago, hence the time now is 9:15 am.",
  "src": "paper"
 },
 {
  "id": "2026-89",
  "year": 2026,
  "n": 89,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "10 people went to a restaurant to have a meal as a group. Of these, 9 had already contributed Rs 400 each, while the 10th person had to give the entire additional amount required to honour the restaurant's bill. How much did this person pay if he had to pay Rs 900 more than groups average?",
  "options": [
   "Rs 1360",
   "Rs 1350",
   "Rs 1400",
   "Rs 1300"
  ],
  "answer": 2,
  "sol": "Let the 10th person pay x; the group average is (9 × 400 + x)/10. Then x = (3600 + x)/10 + 900 → 10x = 3600 + x + 9000 → 9x = 12600 → x = Rs 1400.",
  "src": "paper"
 },
 {
  "id": "2026-90",
  "year": 2026,
  "n": 90,
  "subject": "reasoning",
  "topic": "ratio-proportion",
  "q": "The ratio of alcohol to water in two containers, A and B, is 5 : 3 and 1 : 3, respectively, with both containers having infinite capacity. Suppose that the aim is to obtain 2.1 litres of liquid, which is composed of equal quantities of alcohol and water. How much liquid should be drawn from A (in litres)?",
  "options": [
   "1.4",
   "1.05",
   "0.35",
   "1.1"
  ],
  "answer": 0,
  "sol": "Alcohol fractions: A = 5/8, B = 1/4, target 1/2. By alligation, A : B = (1/2 − 1/4) : (5/8 − 1/2) = 1/4 : 1/8 = 2 : 1, so draw (2/3) × 2.1 = 1.4 litres from A.",
  "src": "paper"
 },
 {
  "id": "2026-91",
  "year": 2026,
  "n": 91,
  "subject": "computer",
  "topic": "complements",
  "q": "An embedded computer uses 8-bit 2's complement representation for signed integers. What is the minimum negative integer value which can be represented in this computer?",
  "options": [
   "0 (i.e. no negative integers can be represented)",
   "−8",
   "−128",
   "−256"
  ],
  "answer": 2,
  "sol": "In 8-bit 2's complement the range is −2⁷ to 2⁷ − 1, so the minimum representable integer is −128 (bit pattern 1000 0000).",
  "src": "paper"
 },
 {
  "id": "2026-92",
  "year": 2026,
  "n": 92,
  "subject": "computer",
  "topic": "memory",
  "q": "A hard drive system has 2 circular disks with a total of 4 surfaces. The disk has 5000 tracks, each with 2000 sectors. How many sectors can be read without the reading head having to make a mechanical movement?",
  "options": [
   "10000",
   "20000",
   "4000",
   "8000"
  ],
  "answer": 3,
  "sol": "Without mechanical head movement the heads read one cylinder: all 4 surfaces × 2000 sectors per track = 8000 sectors, since switching between heads is electronic.",
  "src": "paper"
 },
 {
  "id": "2026-93",
  "year": 2026,
  "n": 93,
  "subject": "computer",
  "topic": "operating-systems",
  "q": "A computer has 16GB of RAM. It typically needs to support 100 processes, each of which require an average of 100MB. Will this computer benefit from a Virtual Memory system? Choose the correct option and reasoning below.",
  "options": [
   "Yes, since Virtual Memory is faster than RAM",
   "No, since total memory requirement is less than total RAM available",
   "Yes, since Virtual Memory provides protection across different processes",
   "No, since Virtual Memory makes the system vulnerable to security attacks"
  ],
  "answer": 2,
  "sol": "100 × 100 MB = 10 GB fits within 16 GB, but virtual memory still benefits the system by giving each process its own protected address space, isolating processes from one another. VM is not faster than RAM, so option (2) is the correct reasoning.",
  "src": "paper"
 },
 {
  "id": "2026-94",
  "year": 2026,
  "n": 94,
  "subject": "computer",
  "topic": "operating-systems",
  "q": "Which ONE of the following is a DISADVANTAGE of using dynamically linked library (DLL), compared to using statically linked library?",
  "options": [
   "Executable file size is larger with DLL",
   "RAM usage is larger with DLL",
   "A program cannot take advantage of bug-fixes in the DLL, long after the program is written",
   "None of the other options"
  ],
  "answer": 3,
  "sol": "DLLs make executables smaller (library code is not embedded), reduce RAM usage through sharing, and let programs benefit from library bug-fixes automatically — so none of the listed statements is a genuine disadvantage: option (3).",
  "src": "paper"
 },
 {
  "id": "2026-95",
  "year": 2026,
  "n": 95,
  "subject": "computer",
  "topic": "internet-email",
  "q": "Which ONE of the following protocols is used specifically by an email client to read emails from an email server?",
  "options": [
   "DNS – Domain Name System",
   "ICMP – Internet Control Message Protocol",
   "IMAP – Internet Message Access Protocol",
   "SMTP – Simple Mail Transfer Protocol"
  ],
  "answer": 2,
  "sol": "IMAP is a mail-access protocol used by email clients to read messages from a server (as is POP3); SMTP only sends mail, while DNS and ICMP are unrelated to reading email.",
  "src": "paper"
 },
 {
  "id": "2026-96",
  "year": 2026,
  "n": 96,
  "subject": "computer",
  "topic": "memory",
  "q": "Which one of the following is correct order of memory types in increasing access speed (Slowest to Fastest)?",
  "options": [
   "Hard Drive → RAM → Cache → CPU Registers",
   "RAM → Hard Drive → Cache → CPU Registers",
   "Cache → RAM → CPU Registers → Hard Drive",
   "Hard Drive → Cache → RAM → CPU Registers"
  ],
  "answer": 0,
  "sol": "Access speed increases up the memory hierarchy: Hard Drive (slowest) → RAM → Cache → CPU Registers (fastest).",
  "src": "paper"
 },
 {
  "id": "2026-97",
  "year": 2026,
  "n": 97,
  "subject": "computer",
  "topic": "internet-email",
  "q": "When navigating to a website (Web Browsing), your computer sends a request to a server. If the server's IP address is not known, which system is responsible for \"translating\" the human-readable URL (e.g., www.google.com) into a machine-readable IP address?",
  "options": [
   "SMTP (Simple Mail Transfer Protocol)",
   "DNS (Domain Name System)",
   "HTTP (Hypertext Transfer Protocol)",
   "SSD (Solid State Drive)"
  ],
  "answer": 1,
  "sol": "DNS (Domain Name System) resolves human-readable domain names like www.google.com into machine-readable IP addresses before the browser can send its request to the server.",
  "src": "paper"
 },
 {
  "id": "2026-98",
  "year": 2026,
  "n": 98,
  "subject": "computer",
  "topic": "internet-email",
  "q": "In the context of \"Sending, receiving, and managing emails\", what is the primary difference between the POP3 and IMAP protocols?",
  "options": [
   "POP3 is used for security, while IMAP is used for browsing.",
   "POP3 downloads and usually deletes the email from the server, while IMAP syncs the email across multiple devices.",
   "IMAP can only be used on Linux, while POP3 is for Windows.",
   "There is no difference; they are different names for the same protocol."
  ],
  "answer": 1,
  "sol": "POP3 downloads mail to one device and usually deletes it from the server, whereas IMAP keeps mail on the server and synchronises it (and its state) across multiple devices.",
  "src": "paper"
 },
 {
  "id": "2026-99",
  "year": 2026,
  "n": 99,
  "subject": "computer",
  "topic": "complements",
  "q": "Which one of the following is decimal equivalent of 8-bit two's complement number 1101 0011?",
  "options": [
   "−45",
   "−44",
   "−211",
   "+211"
  ],
  "answer": 0,
  "sol": "1101 0011 has sign bit 1, so it is negative: invert the bits to 0010 1100 and add 1 → 0010 1101 = 45. The value is −45.",
  "src": "paper"
 },
 {
  "id": "2026-100",
  "year": 2026,
  "n": 100,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "A CPU uses a 16-bit instruction format. If 4 bits are used for the opcode and the remaining bits specify a single memory address, what is the maximum addressable memory space for this instruction format?",
  "options": [
   "4,096 locations",
   "1,024 locations",
   "65,536 locations",
   "16 locations"
  ],
  "answer": 0,
  "sol": "16 − 4 opcode bits leaves 12 address bits, which can address 2¹² = 4096 memory locations.",
  "src": "paper"
 },
 {
  "id": "2026-101",
  "year": 2026,
  "n": 101,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "In a standard machine language instruction, which component identifies the specific operation to be performed, such as addition or data movement?",
  "options": [
   "Operand",
   "Opcode",
   "Register",
   "Immediate Address"
  ],
  "answer": 1,
  "sol": "The opcode (operation code) field of an instruction identifies the operation to perform, such as addition or data movement; operands supply the data.",
  "src": "paper"
 },
 {
  "id": "2026-102",
  "year": 2026,
  "n": 102,
  "subject": "computer",
  "topic": "memory",
  "q": "Consider the following table.\nI. Solid State Drive\nII. Cache Memory\nIII. Random Access Memory (RAM)\nIV. CPU Registers\nA. Volatile main memory that holds data currently in use by the OS and applications\nB. Long-term, non-volatile storage used for the operating system and large files\nC. Fastest and smallest storage available for processor computations\nD. High-speed buffer memory between the CPU and RAM that holds frequently accessed data\nWhich of the following options is the correct match between the entries (I–IV) and the descriptions (A–D)?",
  "options": [
   "I-A, II-C, III-D, IV-B",
   "I-A, II-B, III-D, IV-C",
   "I-B, II-D, III-A, IV-C",
   "I-B, II-C, III-D, IV-A"
  ],
  "answer": 2,
  "sol": "SSD = non-volatile long-term storage (B); cache = high-speed buffer between CPU and RAM (D); RAM = volatile main memory holding data in active use (A); registers = fastest, smallest processor storage (C): I-B, II-D, III-A, IV-C.",
  "src": "paper"
 },
 {
  "id": "2026-103",
  "year": 2026,
  "n": 103,
  "subject": "computer",
  "topic": "internet-email",
  "q": "Which component of a web browser is responsible for taking HTML, CSS, and JavaScript code and turning it into the visual page you interact with?",
  "options": [
   "Javascript Engine",
   "Rendering Engine",
   "Network Protocol Stack",
   "Transport Layer Security Protocol"
  ],
  "answer": 1,
  "sol": "The rendering (layout) engine parses HTML and CSS and paints the visual page; the JavaScript engine only executes scripts, and the other components handle networking/security.",
  "src": "paper"
 },
 {
  "id": "2026-104",
  "year": 2026,
  "n": 104,
  "subject": "computer",
  "topic": "internet-email",
  "q": "What are 'Cookies' in the context of web browsing?",
  "options": [
   "The list of all websites that the user has visited in the current browsing session",
   "Small text files stored on the user's computer to save site preferences and other details",
   "The list of all websites that the user has visited in the previous browsing session",
   "Viruses that are used to steal the user's sensitive data"
  ],
  "answer": 1,
  "sol": "Cookies are small text files a website stores on the user's computer to remember site preferences, sessions and other details — not browsing history lists or viruses.",
  "src": "paper"
 },
 {
  "id": "2026-105",
  "year": 2026,
  "n": 105,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following statements about the fetch-decode-execute cycle in a CPU are correct?\nI. The Program Counter is incremented after each instruction is fetched so the CPU moves to the next instruction.\nII. The Control Unit is responsible for fetching instructions and placing them in the Instruction Register.\nIII. The ALU is responsible for decoding instructions and determining which operation to perform.\nIV. Registers are used to permanently store the operating system's files for fast access.\nIdentify the CORRECT option.",
  "options": [
   "II and III only",
   "I and II only",
   "I, II, and III only",
   "III and IV only"
  ],
  "answer": 1,
  "sol": "I and II are correct: the Program Counter increments after each fetch, and the Control Unit fetches instructions into the Instruction Register. Decoding is done by the Control Unit, not the ALU (III false), and registers are tiny volatile CPU stores, not permanent OS file storage (IV false).",
  "src": "paper"
 },
 {
  "id": "2026-106",
  "year": 2026,
  "n": 106,
  "subject": "computer",
  "topic": "internet-email",
  "q": "Match the following web-browsing terms with their correct meanings\nColumn A: Term\n1. Web Browser\n2. URL\n3. DNS\n4. HTTP\nColumn B: Meaning\na. Converts a human-readable website name into a numerical network address\nb. Program used to request, retrieve, and display web pages\nc. Standard rules used by browsers and servers to exchange web content\nd. Complete address that identifies the location of a web resource\nWhich of the following is the CORRECT matching?",
  "options": [
   "1 → b, 2 → d, 3 → a, 4 → c",
   "1 → d, 2 → b, 3 → c, 4 → a",
   "1 → b, 2 → a, 3 → d, 4 → c",
   "1 → c, 2 → d, 3 → a, 4 → b"
  ],
  "answer": 0,
  "sol": "Web browser = program to request, retrieve and display pages (b); URL = complete address of a web resource (d); DNS = name-to-address translation (a); HTTP = rules for exchanging web content (c): 1-b, 2-d, 3-a, 4-c.",
  "src": "paper"
 },
 {
  "id": "2026-107",
  "year": 2026,
  "n": 107,
  "subject": "computer",
  "topic": "operating-systems",
  "q": "A system administrator is analysing the software layers of a corporate computer. Which of the following statements correctly distinguish system software from application software?\nI. Device drivers are classified as application software because end-users install them to run devices.\nII. Linux, macOS, and Android are operating systems and are classified as system software.\nIII. The OS kernel manages CPU scheduling, memory allocation, and hardware access on behalf of programs.\nIV. A web browser and a word processor are examples of system software because they help users perform common tasks.\nIdentify the CORRECT option.",
  "options": [
   "II and III only",
   "I and IV only",
   "I, II, and III only",
   "II, III, and IV only"
  ],
  "answer": 0,
  "sol": "II and III are true: Linux/macOS/Android are system software, and the kernel manages CPU scheduling, memory allocation and hardware access. Device drivers are system software, not applications (I false), and browsers/word processors are application software (IV false).",
  "src": "paper"
 },
 {
  "id": "2026-108",
  "year": 2026,
  "n": 108,
  "subject": "computer",
  "topic": "complements",
  "q": "Consider the following statements about the range of numbers in a 9-bit 1's complement and 2's complement system.\nI. In 9-bit 1's complement, the range is –255 to +255, and there exist two representations of zero.\nII. In 9-bit 2's complement, the range is –256 to +255, and both 1's complement and 2's complement can represent exactly 512 unique values.\nIII. The maximum positive number representable is +255 in both 1's complement and 2's complement 9-bit systems.\nIdentify the CORRECT option.",
  "options": [
   "I and II only",
   "II and III only",
   "I and III only",
   "I, II and III only"
  ],
  "answer": 2,
  "sol": "9-bit 1's complement ranges from −(2⁸ − 1) = −255 to +255 with two representations of zero (I true). Both systems have 512 bit patterns, but 1's complement represents only 511 distinct values because of the double zero (II false). The maximum positive is +2⁸ − 1 = 255 in both (III true). So I and III only.",
  "src": "paper"
 },
 {
  "id": "2026-109",
  "year": 2026,
  "n": 109,
  "subject": "computer",
  "topic": "number-systems",
  "q": "The multiplication of the following two binary numbers 1100 and 1011 in binary notation is",
  "options": [
   "10111",
   "10000100",
   "1000100",
   "1000010"
  ],
  "answer": 1,
  "sol": "1100₂ = 12 and 1011₂ = 11; 12 × 11 = 132 = 10000100₂.",
  "src": "paper"
 },
 {
  "id": "2026-110",
  "year": 2026,
  "n": 110,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "The simplified Boolean value of the expression (x + y' + z') (x + y' + z) (x + y + z') is",
  "options": [
   "x'.y + z'",
   "x + y'z'",
   "x'y + z",
   "x.y + z"
  ],
  "answer": 1,
  "sol": "(x + y' + z')(x + y' + z) = x + y', since (A + z')(A + z) = A. Then (x + y')(x + y + z') = x + y'(y + z') = x + y'z'.",
  "src": "paper"
 },
 {
  "id": "2026-111",
  "year": 2026,
  "n": 111,
  "subject": "english",
  "topic": "error-spotting",
  "q": "Choose the sentence(s) that demonstrate correct subject-verb agreement:\nI. Neither the principal investigator nor the associates was available for comment.\nII. A series of workshops on research ethics are scheduled for next month.\nIII. The majority of the manuscript has been revised.\nIV. Each of the participants were given an informed consent form.",
  "options": [
   "I only",
   "III only",
   "I and III",
   "II and IV"
  ],
  "answer": 1,
  "sol": "III is correct: 'the majority of the manuscript' takes a singular verb (has been). I needs 'were' (nearest subject 'associates' is plural), II needs 'is' (head noun 'a series' is singular), IV needs 'was' ('each' is singular).",
  "src": "paper"
 },
 {
  "id": "2026-112",
  "year": 2026,
  "n": 112,
  "subject": "english",
  "topic": "idioms",
  "q": "How many of the following sentences use the phrasal verbs correctly?\nI. The researchers carried out the experiment as planned.\nII. The journal turned down the paper due to methodological flaws.\nIII. The student came across a rare primary source in the archives.\nIV. The professor called off the lecture owing to illness.",
  "options": [
   "0",
   "1",
   "2",
   "4"
  ],
  "answer": 3,
  "sol": "All four phrasal verbs are used correctly: carry out = perform, turn down = reject, come across = find by chance, call off = cancel. So 4 sentences are correct.",
  "src": "paper"
 },
 {
  "id": "2026-113",
  "year": 2026,
  "n": 113,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Match the following:\nVerb\n1. conduct\n2. refute\n3. propose\n4. analyze\nNoun\nA. a theory\nB. a study\nC. data\nD. an argument",
  "options": [
   "1-B, 2-D, 3-A, 4-C",
   "1-C, 2-A, 3-D, 4-B",
   "1-A, 2-C, 3-B, 4-D",
   "1-D, 2-B, 3-C, 4-A"
  ],
  "answer": 0,
  "sol": "The standard verb–noun collocations are: conduct a study (1-B), refute an argument (2-D), propose a theory (3-A), analyze data (4-C).",
  "src": "paper"
 },
 {
  "id": "2026-114",
  "year": 2026,
  "n": 114,
  "subject": "english",
  "topic": "comprehension",
  "q": "Select the sentence that logically completes the following passage:\n\"Qualitative research often prioritises depth over breadth. Unlike large-scale surveys that aim for statistical generalisability, ethnographic studies typically focus on a small number of cases. _______\"",
  "options": [
   "Therefore, they usually require larger sample sizes than quantitative studies.",
   "Consequently, their findings are rarely influenced by the researcher's bias.",
   "Hence, they can provide rich, contextualised insights that surveys may miss.",
   "Nevertheless, they are less time-consuming than questionnaire-based research."
  ],
  "answer": 2,
  "sol": "The passage contrasts depth-focused ethnography with breadth-focused surveys, so the logical continuation is that small-case studies provide rich, contextualised insights surveys may miss. The other options contradict the depth-over-breadth premise (larger samples, less bias, less time).",
  "src": "paper"
 },
 {
  "id": "2026-115",
  "year": 2026,
  "n": 115,
  "subject": "english",
  "topic": "synonyms",
  "q": "In the sentence \"Brevity is the soul of wit,\" the word \"brevity\" means:",
  "options": [
   "Intelligence",
   "Conciseness",
   "Humour",
   "Cleverness"
  ],
  "answer": 1,
  "sol": "'Brevity' means briefness or conciseness of expression — the quote says wit is best expressed concisely.",
  "src": "paper"
 },
 {
  "id": "2026-116",
  "year": 2026,
  "n": 116,
  "subject": "english",
  "topic": "error-spotting",
  "q": "Select the sentence that correctly expresses the sequence of past events.",
  "options": [
   "The curator replaces the exhibit after it deteriorated.",
   "The curator replaced the exhibit after it has deteriorated.",
   "The curator replaced the exhibit after it had deteriorated.",
   "The curator replaces the exhibit after it had deteriorated."
  ],
  "answer": 2,
  "sol": "For two past events, the earlier one takes the past perfect: 'The curator replaced the exhibit after it had deteriorated' correctly places the deterioration before the replacement; the other options mix present or present-perfect tenses inconsistently.",
  "src": "paper"
 },
 {
  "id": "2026-117",
  "year": 2026,
  "n": 117,
  "subject": "english",
  "topic": "sentence-improvement",
  "q": "Identify the underlined phrase in each sentence and match it with its correct type.\nColumn A\nA. The heavy grocery bag slipped from her hand in the kitchen. (underlined: heavy grocery bag)\nB. He finished his breakfast quite quickly before leaving for office. (underlined: quite quickly)\nC. The spare keys under the doormat are useful in emergencies. (underlined: under the doormat)\nD. She felt a bit nervous while waiting for her interview results. (underlined: a bit nervous)\nColumn B\n(i) Noun Phrase\n(ii) Adjectival Phrase\n(iii) Adverbial Phrase\n(iv) Prepositional Phrase",
  "options": [
   "a–(iii), b–(ii), c–(iv), d–(i)",
   "a–(iv), b–(ii), c–(iii), d–(i)",
   "a–(iii), b–(iv), c–(ii), d–(i)",
   "a–(i), b–(iii), c–(iv), d–(ii)"
  ],
  "answer": 3,
  "sol": "'Heavy grocery bag' is a noun phrase (i); 'quite quickly' modifies the verb — adverbial phrase (iii); 'under the doormat' is a prepositional phrase (iv); 'a bit nervous' describes the subject — adjectival phrase (ii): a-i, b-iii, c-iv, d-ii.",
  "src": "paper"
 },
 {
  "id": "2026-118",
  "year": 2026,
  "n": 118,
  "subject": "english",
  "topic": "comprehension",
  "q": "The term 'Climate change' denotes significant, long-term changes in global temperatures and meteorological patterns. Such changes can occur due to natural factors such as changes in the sun's activity and large volcanic eruptions. However, since the Industrial Revolution, anthropogenic activities—specifically the combustion of fossil fuels such as coal, oil and gas—have been the prime causes of climatic shifts.\nWhich of the following is closest in meaning to the underlined word 'anthropogenic' in the text above?",
  "options": [
   "superinduced",
   "synthetic",
   "natural",
   "human-induced"
  ],
  "answer": 3,
  "sol": "The passage contrasts natural factors (solar activity, volcanoes) with anthropogenic activities since the Industrial Revolution — burning coal, oil and gas — so 'anthropogenic' means human-induced.",
  "src": "paper"
 },
 {
  "id": "2026-119",
  "year": 2026,
  "n": 119,
  "subject": "english",
  "topic": "comprehension",
  "q": "According to a recent newspaper report, an international team of astronomers studying nearly 446,000 galaxies via the Hubble Space Telescope has confirmed that the expansion of the universe is accelerating. By utilising a technique known as \"weak gravitational lensing\" to observe how light is distorted by dark matter, researchers mapped the distribution of matter and the history of cosmic expansion, determining that an unknown force called \"dark energy\" has been driving this acceleration for the past two billion years. This study, which involved 1,000 hours of observation and 600 Earth orbits by the Hubble telescope, marks the first time such measurements were successfully conducted using gravitational lensing alone, and it further reinforces the existence of an invisible web of dark matter that constitutes 80% of the universe.\nWhich of the following BEST summarises the main idea of the text above?",
  "options": [
   "According to a recent newspaper report, an international team of astronomers have meticulously studied nearly 446,000 galaxies involving 1000 hours of observation and 600 Earth orbits by the Hubble telescope.",
   "An international team of astronomers has noticed the presence of dark matter in the universe for the first time, according to a newspaper report. They did this by studying nearly 446,000 galaxies through the Hubble Space Telescope.",
   "According to a recent newspaper report, 'weak gravitational lensing' is the best technique to study dark matter in the universe. An international team of astronomers has arrived at this conclusion after 1000 hours of observation and 600 Earth orbits by the Hubble Space Telescope.",
   "An international team of astronomers has affirmed that 'dark energy' has been accelerating the expansion of the universe, according to a recent newspaper report. The study used 'weak gravitational lensing' and involved 1000 hours of observvation and 600 Earth orbits by the Hubble Space Telescope."
  ],
  "answer": 3,
  "sol": "The main idea is the confirmation that 'dark energy' has been accelerating the universe's expansion, established via weak gravitational lensing with 1000 hours of observation over 600 Earth orbits. The other options omit this central claim or misstate it (dark matter was not observed for the first time, and lensing is not called the best technique).",
  "src": "paper"
 },
 {
  "id": "2026-120",
  "year": 2026,
  "n": 120,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "In the case of the recent plane crash, new findings from the analysis of flight data recorder _________ the theory of pilot suicide.",
  "options": [
   "collaborate",
   "collide",
   "collude",
   "corroborate"
  ],
  "answer": 3,
  "sol": "'Corroborate' means to support or confirm with evidence — new findings from the flight data recorder corroborate a theory. Collaborate (work together), collide (crash) and collude (conspire) do not fit the context.",
  "src": "paper"
 }
]

export const pyqsOfYear = (y: number) => PYQS.filter(p => p.year === y)
export const pyqsOfTopic = (t: string) => PYQS.filter(p => p.topic === t)
export const pyqsOfSubject = (s: string) => PYQS.filter(p => p.subject === s)
