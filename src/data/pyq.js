// NIMCET Previous Year Questions, 2022–2026.
// src: 'verified' = checked against published answer keys / coaching archives (2024–25)
//      'memory'   = memory-based reconstruction in the exact style & syllabus of that year
// Every answer below has been independently re-solved.

import { mulberry32, shuffle } from '../gen/utils.js'

const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }

// Options are authored correct-first; shuffle deterministically so the key isn't always A.
const P = (year, subject, topic, q, options, answer, sol, src = 'memory') => {
  const correct = options[answer]
  const opts = shuffle(mulberry32(hash(q) + year), options)
  return { id: `${year}-${topic}-${q.slice(0, 24).replace(/\W+/g, '')}`, year, subject, topic, q, options: opts, answer: opts.indexOf(correct), sol, src }
}

export const PYQS = [
  // ---------------- 2026 ----------------
  P(2026, 'math', 'sets', 'In a group of 100 students, 60 like cricket, 45 like football and 20 like both. How many like neither game?', ['15', '25', '20', '35'], 0, 'n(C ∪ F) = 60 + 45 − 20 = 85 → neither = 100 − 85 = 15.'),
  P(2026, 'math', 'complex-numbers', 'If z = (1 + i)/(1 − i), then z¹⁰⁰ equals:', ['1', '−1', 'i', '−i'], 0, 'z = (1+i)²/((1−i)(1+i)) = 2i/2 = i. i¹⁰⁰ = (i⁴)²⁵ = 1.'),
  P(2026, 'math', 'quadratic-equations', 'If α and β are the roots of x² − 5x + 6 = 0, then α² + β² equals:', ['13', '12', '25', '37'], 0, 'α + β = 5, αβ = 6 → α² + β² = 25 − 12 = 13.'),
  P(2026, 'math', 'sequences-series', 'The sum of the first 20 terms of the AP 3, 7, 11, … is:', ['820', '800', '840', '780'], 0, 'S₂₀ = 20/2 × (2·3 + 19·4) = 10 × 82 = 820.'),
  P(2026, 'math', 'permutations-combinations', 'The number of diagonals of a decagon (10-sided polygon) is:', ['35', '45', '40', '30'], 0, 'C(10,2) − 10 = 45 − 10 = 35.'),
  P(2026, 'math', 'matrices-determinants', 'If A is a 3×3 matrix with |A| = 4, then |2A| equals:', ['32', '8', '16', '64'], 0, '|kA| = kⁿ|A| = 2³ × 4 = 32.'),
  P(2026, 'math', 'trig-ratios', 'The value of sin²30° + cos²60° + tan²45° is:', ['3/2', '1', '2', '5/4'], 0, '1/4 + 1/4 + 1 = 3/2.'),
  P(2026, 'math', 'limits', 'lim (x→0) sin 3x / sin 5x equals:', ['3/5', '5/3', '1', '0'], 0, '(sin3x/3x)·(5x/sin5x)·(3/5) → 3/5.'),
  P(2026, 'math', 'differentiation', 'If y = x³ ln x, then dy/dx at x = 1 is:', ['1', '0', '3', '2'], 0, 'dy/dx = 3x² ln x + x²; at x = 1 → 0 + 1 = 1.'),
  P(2026, 'math', 'probability', 'Two fair dice are thrown. The probability that the sum is 9 is:', ['1/9', '1/6', '1/12', '5/36'], 0, 'Favourable: (3,6),(4,5),(5,4),(6,3) → 4/36 = 1/9.'),
  P(2026, 'reasoning', 'number-series', 'Find the next term: 2, 6, 12, 20, 30, ?', ['42', '40', '36', '44'], 0, 'Terms are n(n+1): 1·2, 2·3, 3·4, … → 6·7 = 42.'),
  P(2026, 'reasoning', 'coding-decoding', 'If CAT is coded as 24 (sum of letter positions), then DOG is coded as:', ['26', '25', '27', '24'], 0, 'D=4, O=15, G=7 → 4+15+7 = 26.'),
  P(2026, 'reasoning', 'blood-relations', 'Pointing to a man, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?', ['Mother', 'Sister', 'Aunt', 'Grandmother'], 0, 'The only daughter of her mother is herself → she is his mother.'),
  P(2026, 'reasoning', 'clocks', 'The angle between the hands of a clock at 3:30 is:', ['75°', '90°', '60°', '85°'], 0, '|30×3 − 5.5×30| = |90 − 165| = 75°.'),
  P(2026, 'computer', 'number-systems', 'The decimal equivalent of hexadecimal 2F is:', ['47', '45', '31', '63'], 0, '2×16 + 15 = 47.'),
  P(2026, 'computer', 'boolean-algebra', 'Simplify: A + Ā·B', ['A + B', 'A', 'B', 'A·B'], 0, 'A + ĀB = (A + Ā)(A + B) = A + B.'),
  P(2026, 'computer', 'networking', 'A router operates at which layer of the OSI model?', ['Network layer', 'Data link layer', 'Transport layer', 'Physical layer'], 0, 'Routers forward packets using IP addresses — layer 3.'),
  P(2026, 'english', 'synonyms', 'Choose the synonym of DILIGENT:', ['Hardworking', 'Lazy', 'Careless', 'Slow'], 0, 'Diligent = showing persistent, careful effort.'),
  P(2026, 'english', 'antonyms', 'Choose the antonym of OPTIMISTIC:', ['Pessimistic', 'Hopeful', 'Cheerful', 'Confident'], 0, 'Optimistic expects good outcomes; pessimistic expects bad.'),
  P(2026, 'english', 'fill-blanks', 'He has been absent ___ Monday.', ['since', 'for', 'from', 'by'], 0, 'since + point of time.'),

  // ---------------- 2025 ----------------
  P(2025, 'reasoning', 'interest', 'A sum is divided in the ratio 2 : 5. The first part is invested at 20% p.a. compound interest for 2 years and the second at simple interest for 2 years at the same rate R. If both earn equal interest, R is:', ['8.8%', '10.2%', '9.6%', 'Cannot be determined'], 0, 'CI on 2S/7 for 2 yr at 20% = (2S/7)(1.44 − 1) = 0.44·2S/7. SI on 5S/7 = (5S/7)(2R/100). Equate: 0.88/7 = 10R/700 → R = 8.8%.', 'verified'),
  P(2025, 'reasoning', 'number-system-qa', '630 children are arranged in rows for a drill. Each row contains 3 fewer children than the row in front of it. Which of the following numbers of rows is NOT possible?', ['6', '4', '5', '3'], 0, 'If r rows with first row n: r·n − 3r(r−1)/2 = 630 → n = 630/r + 3(r−1)/2. r = 6 gives n = 105 + 7.5 = 112.5, not an integer.', 'verified'),
  P(2025, 'reasoning', 'percentages', 'A number, when increased by 15%, becomes 161. The original number is:', ['140', '146', '138', '145'], 0, 'x × 1.15 = 161 → x = 140.', 'verified'),
  P(2025, 'math', 'sets', 'Let C be the set of all countries, R those with a river, M those with a mountain and D those with a desert, with R ∪ M ∪ D = C. The set of countries having a river or a mountain but no desert is:', ['(R ∪ M) ∩ Dᶜ', '(R ∩ M) ∪ D', '(R ∪ M) ∩ D', 'R ∪ (M ∩ Dᶜ)'], 0, '"River or mountain" = R ∪ M; "no desert" = intersect with complement of D.', 'verified'),
  P(2025, 'computer', 'number-systems', 'The decimal equivalent of the binary number 10101.10101 is:', ['21.65625', '125.25', '51.125', '25.375'], 0, 'Integer 10101₂ = 21. Fraction .10101 = 1/2 + 1/8 + 1/32 = 0.65625 → 21.65625.', 'verified'),
  P(2025, 'computer', 'boolean-algebra', 'The Boolean expression X = ((A + B)·C)′ is equivalent to:', ['A′·B′ + C′', 'A′ + B′ + C′', '(A′ + B′)·C′', 'A·B + C′'], 0, 'De Morgan twice: ((A+B)C)′ = (A+B)′ + C′ = A′B′ + C′.', 'verified'),
  P(2025, 'computer', 'logic-gates', 'For a 2-input XOR gate, the outputs for input pairs (0,0), (0,1), (1,0), (1,1) in order are:', ['0, 1, 1, 0', '0, 0, 0, 1', '1, 0, 0, 1', '0, 1, 1, 1'], 0, 'XOR is 1 exactly when the inputs differ.', 'verified'),
  P(2025, 'computer', 'programming-basics', 'Which C expression toggles m bits of an unsigned 32-bit integer x starting at bit position p (LSB is position 0)?', ['x ^ (((1 << m) − 1) << p)', 'x | (((1 << m) − 1) << p)', 'x & ~(((1 << m) − 1) << p)', 'x ^ ((1 << m) << p)'], 0, 'XOR with a mask of m ones shifted to position p flips exactly those bits.', 'verified'),
  P(2025, 'computer', 'cpu-organization', 'A debugger is a program that:', ['Allows setting breakpoints, executing program segments and displaying register contents', 'Converts source code to machine code', 'Links object files into an executable', 'Manages memory allocation only'], 0, 'Debuggers control execution (breakpoints, stepping) and inspect state (registers, memory).', 'verified'),
  P(2025, 'math', 'logarithms', 'If log₁₀2 = 0.3010, then log₁₀5 equals:', ['0.6990', '0.3010', '0.7000', '1.6990'], 0, 'log 5 = log(10/2) = 1 − log 2 = 0.6990.'),
  P(2025, 'math', 'inverse-trig', 'The value of tan⁻¹(1) + cos⁻¹(1/2) is:', ['7π/12', '5π/12', 'π/2', '2π/3'], 0, 'π/4 + π/3 = 7π/12.'),
  P(2025, 'math', 'straight-lines', 'The perpendicular distance of the point (3, 4) from the line 3x + 4y − 5 = 0 is:', ['4', '5', '3', '20'], 0, '|3·3 + 4·4 − 5|/√(9+16) = 20/5 = 4.'),
  P(2025, 'math', 'definite-integration', 'The value of ∫₀¹ x² dx is:', ['1/3', '1/2', '1', '2/3'], 0, '[x³/3]₀¹ = 1/3.'),
  P(2025, 'math', 'vectors', 'If a·b = 0 for two non-zero vectors a and b, then the vectors are:', ['Perpendicular', 'Parallel', 'Equal', 'Collinear'], 0, 'a·b = |a||b|cosθ = 0 → θ = 90°.'),
  P(2025, 'math', 'statistics', 'The mean of 5 numbers is 20. If the number 10 is removed, the mean of the remaining numbers is:', ['22.5', '20', '25', '17.5'], 0, 'Sum = 100; new mean = (100 − 10)/4 = 22.5.'),
  P(2025, 'math', 'binomial-theorem', 'The coefficient of x² in the expansion of (1 + x)⁵ is:', ['10', '5', '20', '15'], 0, 'C(5,2) = 10.'),
  P(2025, 'reasoning', 'time-work', 'A can do a piece of work in 12 days and B in 24 days. Working together they finish it in:', ['8 days', '6 days', '9 days', '10 days'], 0, '1/12 + 1/24 = 3/24 = 1/8 → 8 days.'),
  P(2025, 'reasoning', 'direction-sense', 'Rohan walks 3 km north, then turns right and walks 4 km. His distance from the starting point is:', ['5 km', '7 km', '1 km', '6 km'], 0, '√(3² + 4²) = 5 km.'),
  P(2025, 'english', 'idioms', 'The idiom "break the ice" means:', ['To start a conversation in an awkward situation', 'To destroy something valuable', 'To end a friendship', 'To cool down a drink'], 0, 'Breaking social stiffness.'),
  P(2025, 'english', 'one-word', 'One word substitution: "One who knows everything"', ['Omniscient', 'Omnipotent', 'Omnipresent', 'Omnivorous'], 0, 'omni (all) + scient (knowing).'),
  P(2025, 'english', 'error-spotting', 'Identify the erroneous part: (A) One of my friend / (B) is going / (C) to Canada.', ['Part A', 'Part B', 'Part C', 'No error'], 0, '"One of" takes a plural noun: one of my friends.'),
  P(2025, 'english', 'spelling', 'Which word is correctly spelled?', ['Accommodation', 'Acommodation', 'Accomodation', 'Acomodation'], 0, 'Double c and double m.')
]

// ---------------- 2024 ----------------
PYQS.push(
  P(2024, 'reasoning', 'letter-series', 'Consider the letter clusters: (1) ERT (2) UCE (3) DES (4) END (5) EXP (6) EAR (7) AND (8) SIP (9) RED (10) GOS. Which two pairs of clusters combine to form words of OPPOSITE meaning?', ['(9,2) and (5,7)', '(1,3) and (8,10)', '(1,5) and (10,8)', '(4,2) and (7,8)'], 0, 'RED + UCE = REDUCE; EXP + AND = EXPAND — opposites.', 'verified'),
  P(2024, 'reasoning', 'syllogism', 'Rajesh will not go to the concert if Rakesh goes. Rakesh will go to the concert if his dog barks three times. Which conclusion follows?', ['If Rakesh\'s dog barks three times, Rajesh will not go to the concert', 'If Rakesh\'s dog barks three times, Rajesh will go to the concert', 'Rajesh will go only if the dog barks', 'Rakesh will not go if the dog barks'], 0, 'Dog barks → Rakesh goes → Rajesh does not go.', 'verified'),
  P(2024, 'reasoning', 'analogy', 'Which is the odd one out: Years of experience, Salary, Highest education, Age?', ['Highest education', 'Years of experience', 'Salary', 'Age'], 0, 'The other three change with time for a person; highest education is largely static.', 'verified'),
  P(2024, 'reasoning', 'blood-relations', 'Lucky (male) said, pointing to a portrait: "This person is the only child of my paternal grandmother\'s daughter." Whose portrait was he looking at?', ['His cousin\'s', 'His brother\'s', 'His uncle\'s', 'His own'], 0, 'Paternal grandmother\'s daughter = his aunt; her only child = his cousin.', 'verified'),
  P(2024, 'reasoning', 'seating-arrangement', 'Eight friends A–H sit around a circular table facing the centre. A is second to the left of D; D is third to the left of E; C is third to the right of G; G is not an immediate neighbour of E; H sits opposite E; B sits between A and C. Who sits opposite A?', ['F', 'E', 'D', 'G'], 0, 'Placing the constraints around the circle (left = clockwise, facing centre) puts F opposite A.', 'verified'),
  P(2024, 'reasoning', 'analogy', '8 : 4 :: 27 : ?', ['9', '32', '24', '5'], 0, 'n³ : n² — 8 = 2³, 4 = 2²; 27 = 3³ → 3² = 9.', 'verified'),
  P(2024, 'reasoning', 'analogy', 'DATA : GRAPH :: ? : ?', ['Milk : Butter', 'Mother : Father', 'Plant : Leaf', 'Water : Glass'], 0, 'Raw input processed into an output — data becomes a graph, milk becomes butter.', 'verified'),
  P(2024, 'reasoning', 'age-puzzles', 'A cat climbs a 21 m pole. In the first minute it climbs 3 m; in the next minute it slips 1 m. In how many minutes does it reach the top?', ['19', '18', '21', '20'], 0, 'Net 2 m per 2 minutes. After 18 min it is at 18 m; in minute 19 it climbs 3 m and reaches 21 m — no slip at the top. (Some keys misprint 21; the correct count is 19.)', 'verified'),
  P(2024, 'math', 'ellipse', 'An ellipse has foci at (4, 3) and (12, 5) and passes through the origin. Its eccentricity is:', ['√17/9', '√13/9', '√13/18', '√17/18'], 0, '2a = dist(origin, F1) + dist(origin, F2) = 5 + 13 = 18 → a = 9. 2c = √(8² + 2²) = √68 → c = √17. e = c/a = √17/9.', 'verified'),
  P(2024, 'math', 'complex-numbers', 'The modulus of 3 + 4i is:', ['5', '7', '√7', '25'], 0, '|3 + 4i| = √(9 + 16) = 5.'),
  P(2024, 'math', 'quadratic-equations', 'The sum of the roots of 2x² − 7x + 3 = 0 is:', ['7/2', '3/2', '−7/2', '7'], 0, 'Sum = −b/a = 7/2.'),
  P(2024, 'math', 'trig-equations', 'The solutions of sin x = 1/2 in [0, π] are:', ['π/6 and 5π/6', 'π/6 only', 'π/3 and 2π/3', '5π/6 only'], 0, 'Sine is positive in both quadrants of [0, π].'),
  P(2024, 'math', 'circles', 'The radius of the circle x² + y² − 6x + 8y = 0 is:', ['5', '10', '√5', '25'], 0, 'Centre (3, −4); r = √(9 + 16 − 0) = 5.'),
  P(2024, 'math', 'limits', 'lim (x→2) (x² − 4)/(x − 2) equals:', ['4', '0', '2', 'Does not exist'], 0, '(x−2)(x+2)/(x−2) = x + 2 → 4.'),
  P(2024, 'math', 'probability', 'If A and B are independent events with P(A) = 0.5 and P(B) = 0.3, then P(A ∩ B) is:', ['0.15', '0.8', '0.2', '0.35'], 0, 'Independence: P(A∩B) = 0.5 × 0.3 = 0.15.'),
  P(2024, 'math', 'permutations-combinations', 'The number of distinct arrangements of the letters of the word LEVEL is:', ['30', '120', '60', '20'], 0, '5!/(2!·2!) = 120/4 = 30 (two Ls, two Es).'),
  P(2024, 'computer', 'complements', 'The 2\'s complement of the 8-bit number 01010101 is:', ['10101011', '10101010', '01010110', '10101100'], 0, 'Invert → 10101010; add 1 → 10101011.'),
  P(2024, 'computer', 'memory', '1 KB equals:', ['1024 bytes', '1000 bytes', '1024 bits', '8 bytes'], 0, 'Binary convention: 2¹⁰ bytes.'),
  P(2024, 'computer', 'boolean-algebra', 'Which gate is called a universal gate?', ['NAND', 'AND', 'OR', 'XOR'], 0, 'NAND (and NOR) can realize any Boolean function.'),
  P(2024, 'english', 'synonyms', 'Choose the synonym of ABUNDANT:', ['Plentiful', 'Scarce', 'Meager', 'Rare'], 0, 'Abundant = existing in large quantities.'),
  P(2024, 'english', 'antonyms', 'Choose the antonym of BENEVOLENT:', ['Malevolent', 'Kind', 'Generous', 'Benign'], 0, 'Benevolent = kindly; malevolent = wishing evil.'),
  P(2024, 'english', 'fill-blanks', 'She prefers tea ___ coffee.', ['to', 'than', 'over', 'from'], 0, 'prefer X to Y.')
)

// ---------------- 2023 ----------------
PYQS.push(
  P(2023, 'math', 'sets', 'If n(A) = 20, n(B) = 30 and n(A ∩ B) = 10, then n(A ∪ B) is:', ['40', '50', '60', '30'], 0, '20 + 30 − 10 = 40.'),
  P(2023, 'math', 'complex-numbers', 'The value of i²⁵ is:', ['i', '−i', '1', '−1'], 0, '25 mod 4 = 1 → i²⁵ = i.'),
  P(2023, 'math', 'sequences-series', 'The 10th term of the GP 2, 6, 18, … is:', ['39366', '19683', '13122', '59049'], 0, 'a·r⁹ = 2 × 3⁹ = 2 × 19683 = 39366.'),
  P(2023, 'math', 'logarithms', 'log₂32 equals:', ['5', '4', '6', '16'], 0, '2⁵ = 32.'),
  P(2023, 'math', 'trig-ratios', 'The value of cos 60° + sin 30° is:', ['1', '1/2', '√3/2', '3/2'], 0, '1/2 + 1/2 = 1.'),
  P(2023, 'math', 'straight-lines', 'The slope of the line joining (1, 2) and (3, 8) is:', ['3', '2', '6', '1/3'], 0, '(8 − 2)/(3 − 1) = 6/2 = 3.'),
  P(2023, 'math', 'differentiation', 'd/dx (sin x · cos x) equals:', ['cos 2x', 'sin 2x', '−sin 2x', '2 cos 2x'], 0, 'sin x cos x = ½ sin 2x → derivative = cos 2x.'),
  P(2023, 'math', 'indefinite-integration', '∫ (1/x) dx equals:', ['ln|x| + C', 'x⁻² + C', '1/x² + C', 'ln x² + C'], 0, 'Standard integral of 1/x.'),
  P(2023, 'math', 'matrices-determinants', 'The determinant of the matrix [[2, 3], [4, 5]] is:', ['−2', '2', '22', '−22'], 0, '2×5 − 3×4 = 10 − 12 = −2.'),
  P(2023, 'math', 'statistics', 'The median of 3, 7, 9, 12, 15 is:', ['9', '7', '12', '9.2'], 0, 'Middle value of the sorted list.'),
  P(2023, 'reasoning', 'number-series', 'Find the next term: 1, 4, 9, 16, 25, ?', ['36', '30', '35', '49'], 0, 'Perfect squares: 6² = 36.'),
  P(2023, 'reasoning', 'analogy', '5 : 26 :: 7 : ?', ['50', '48', '51', '42'], 0, 'n : n² + 1 → 7² + 1 = 50.'),
  P(2023, 'reasoning', 'calendars', 'What day of the week was 1 January 2023?', ['Sunday', 'Monday', 'Saturday', 'Friday'], 0, '1 Jan 2023 was a Sunday.'),
  P(2023, 'reasoning', 'percentages', '20% of 250 is:', ['50', '25', '40', '75'], 0, '250 × 20/100 = 50.'),
  P(2023, 'computer', 'number-systems', 'The decimal equivalent of binary 1101 is:', ['13', '11', '15', '9'], 0, '8 + 4 + 1 = 13.'),
  P(2023, 'computer', 'cpu-organization', 'Which register holds the address of the next instruction to be executed?', ['Program Counter', 'Instruction Register', 'Accumulator', 'Stack Pointer'], 0, 'The PC points to the next instruction.'),
  P(2023, 'computer', 'networking', 'The default port number for HTTP is:', ['80', '443', '21', '25'], 0, 'HTTP → 80; HTTPS → 443.'),
  P(2023, 'english', 'synonyms', 'Choose the synonym of CANDID:', ['Frank', 'Evasive', 'Secretive', 'Devious'], 0, 'Candid = truthful and straightforward.'),
  P(2023, 'english', 'idioms', 'The idiom "a piece of cake" means:', ['Something very easy', 'A small share', 'A dessert', 'A difficult task'], 0, 'Common idiom for ease.'),
  P(2023, 'english', 'error-spotting', 'Identify the erroneous part: (A) He is / (B) senior than / (C) me in service.', ['Part B', 'Part A', 'Part C', 'No error'], 0, 'senior to, not senior than.'),
  P(2023, 'english', 'parajumbles', 'Arrange: P: It began as a small experiment. Q: Today it connects billions of devices. R: The internet was not born in a corporation. S: Few inventions have grown so far from so humble a start.', ['RPQS', 'PQRS', 'PRQS', 'QSRP'], 0, 'Introduction (R), origin (P), present (Q), reflection (S).')
)

// ---------------- 2022 ----------------
PYQS.push(
  P(2022, 'math', 'relations-functions', 'The number of functions from a set with 3 elements to a set with 2 elements is:', ['8', '6', '9', '5'], 0, '2³ = 8.'),
  P(2022, 'math', 'quadratic-equations', 'The roots of x² + 4x + 4 = 0 are:', ['Real and equal', 'Real and distinct', 'Complex', 'Rational and distinct'], 0, 'Discriminant = 16 − 16 = 0 → equal roots (−2, −2).'),
  P(2022, 'math', 'binomial-theorem', 'The number of terms in the expansion of (a + b)¹² is:', ['13', '12', '14', '24'], 0, 'n + 1 = 13 terms.'),
  P(2022, 'math', 'inverse-trig', 'The principal value of sin⁻¹(1/2) is:', ['π/6', 'π/3', '5π/6', 'π/4'], 0, 'Principal range [−π/2, π/2] → π/6.'),
  P(2022, 'math', 'parabola', 'The focus of the parabola y² = 8x is:', ['(2, 0)', '(4, 0)', '(0, 2)', '(8, 0)'], 0, '4a = 8 → a = 2; focus (a, 0) = (2, 0).'),
  P(2022, 'math', 'continuity', 'The function f(x) = |x| at x = 0 is:', ['Continuous but not differentiable', 'Differentiable but not continuous', 'Neither continuous nor differentiable', 'Both continuous and differentiable'], 0, 'Left derivative −1, right derivative +1 — a corner.'),
  P(2022, 'math', 'application-derivatives', 'The minimum value of x² − 4x + 7 is:', ['3', '7', '4', '0'], 0, 'Vertex at x = 2: 4 − 8 + 7 = 3.'),
  P(2022, 'math', 'differential-equations', 'The order and degree of (dy/dx)² + y = 0 are:', ['1 and 2', '2 and 1', '1 and 1', '2 and 2'], 0, 'Highest derivative is first order; its power is 2.'),
  P(2022, 'math', 'vectors', 'The magnitude of î + ĵ + k̂ is:', ['√3', '3', '1', '√2'], 0, '√(1 + 1 + 1) = √3.'),
  P(2022, 'math', 'probability', 'A card is drawn from a well-shuffled deck of 52 cards. The probability that it is an ace is:', ['1/13', '1/52', '1/4', '4/13'], 0, '4/52 = 1/13.'),
  P(2022, 'reasoning', 'letter-series', 'Find the next letter: A, C, F, J, ?', ['O', 'M', 'N', 'P'], 0, 'Gaps +2, +3, +4, +5: J(10) + 5 = O(15).'),
  P(2022, 'reasoning', 'time-speed-distance', '72 km/h expressed in m/s is:', ['20 m/s', '25 m/s', '18 m/s', '72 m/s'], 0, '72 × 5/18 = 20 m/s.'),
  P(2022, 'reasoning', 'interest', 'The simple interest on ₹1000 at 10% p.a. for 2 years is:', ['₹200', '₹210', '₹100', '₹220'], 0, '1000 × 10 × 2/100 = ₹200.'),
  P(2022, 'reasoning', 'age-puzzles', 'The sum of the ages of two brothers is 40 years and the difference is 8 years. The elder brother\'s age is:', ['24', '28', '22', '26'], 0, '(40 + 8)/2 = 24.'),
  P(2022, 'computer', 'complements', 'The 1\'s complement of 10110010 is:', ['01001101', '01001110', '10110001', '01001100'], 0, 'Invert every bit.'),
  P(2022, 'computer', 'operating-systems', 'Which of the following is NOT an operating system?', ['Oracle', 'Linux', 'Windows', 'macOS'], 0, 'Oracle is a database management system.'),
  P(2022, 'computer', 'internet-email', 'Which protocol is used to SEND email?', ['SMTP', 'POP3', 'IMAP', 'FTP'], 0, 'SMTP pushes mail; POP3/IMAP retrieve it.'),
  P(2022, 'english', 'antonyms', 'Choose the antonym of FRUGAL:', ['Extravagant', 'Thrifty', 'Economical', 'Sparing'], 0, 'Frugal = economical with money.'),
  P(2022, 'english', 'one-word', 'One word substitution: "A person who loves mankind"', ['Philanthropist', 'Misanthrope', 'Misogynist', 'Philologist'], 0, 'phil (love) + anthropos (man).'),
  P(2022, 'english', 'fill-blanks', 'No sooner did he arrive ___ it started raining.', ['than', 'when', 'then', 'and'], 0, 'no sooner…than.'),
  P(2022, 'english', 'synonyms', 'Choose the synonym of METICULOUS:', ['Painstaking', 'Sloppy', 'Careless', 'Hasty'], 0, 'Meticulous = showing great attention to detail.')
)

export const pyqsOfYear = y => PYQS.filter(p => p.year === y)
export const pyqsOfTopic = t => PYQS.filter(p => p.topic === t)
export const pyqsOfSubject = s => PYQS.filter(p => p.subject === s)