import type { PyqQuestion } from '../types.ts'
// CUET PG MCA (SCQP09) Previous Year Questions — FULL official papers 2024–2026 (75 each, 225 total).
// Provenance (src='verified'): transcribed from the official NTA paper; every answer checked against
// NTA's official final answer key with zero mismatches. NTA publishes keys but not official solutions;
// the worked solutions here are independent. answer is 0-indexed; printed option order preserved.
// 2024 Q17/46/49 were officially dropped by NTA (dropped:true — marks to all). 2024 duration was 105 min.
// Figure questions carry img (the original question image).

export const CUET_PYQS: PyqQuestion[] = [
 {
  "id": "2024-1",
  "year": 2024,
  "n": 1,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "What is the 10th term of the following series?\n7,14,28,.............",
  "options": [
   "3076",
   "3584",
   "56",
   "6144"
  ],
  "answer": 1,
  "sol": "The series is a G.P. with a = 7, r = 2, so the 10th term = ar⁹ = 7 × 2⁹ = 7 × 512 = 3584.",
  "src": "verified",
  "qid": "6801917431"
 },
 {
  "id": "2024-2",
  "year": 2024,
  "n": 2,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "What is the missing term?\n5,17,37,65,__,145",
  "options": [
   "100",
   "101",
   "102",
   "99"
  ],
  "answer": 1,
  "sol": "Differences are 12, 20, 28, … increasing by 8, so the next difference is 36 and the missing term = 65 + 36 = 101; check: 101 + 44 = 145. (Terms are (2n)² + 1.)",
  "src": "verified",
  "qid": "6801917432"
 },
 {
  "id": "2024-3",
  "year": 2024,
  "n": 3,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "Amit was counting down from 34. Punit was counting upwards the numbers starting from 2 and he was calling out only the even numbers. What common number will they call out at the same time if they were calling out at the same speed?",
  "options": [
   "22",
   "23",
   "24",
   "They will not call out the same number."
  ],
  "answer": 3,
  "sol": "At the kth call Amit says 35 − k (34, 33, …) while Punit says 2k (2, 4, …); equality needs 35 − k = 2k → k = 35/3, not an integer, so they never call out the same number.",
  "src": "verified",
  "qid": "6801917433"
 },
 {
  "id": "2024-4",
  "year": 2024,
  "n": 4,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "In a class, 4/5 of the students are boys and rest are girls. If 2/5 of the boys and 1/4 of the girls are absent, what part of the total number of students is present?",
  "options": [
   "37/100",
   "63/100",
   "53/100",
   "47/100"
  ],
  "answer": 1,
  "sol": "Absent boys = (2/5)(4/5) = 8/25 and absent girls = (1/4)(1/5) = 1/20, so total absent = 32/100 + 5/100 = 37/100; present = 1 − 37/100 = 63/100.",
  "src": "verified",
  "qid": "6801917434"
 },
 {
  "id": "2024-5",
  "year": 2024,
  "n": 5,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Statements: Some pens are books.\nAll Schools are Books.\nSome Colleges are Schools.\nConsider the following conclusions based on above statements.\n(A). Some Colleges are pens.\n(B). Some Pens are Schools.\n(C). Some Colleges are Books.\nChoose the correct conclusions from the options given below:",
  "options": [
   "(A), and (B)",
   "(A), (B), (C)",
   "(C) only.",
   "(B), and (C) only."
  ],
  "answer": 2,
  "sol": "Some Colleges are Schools and all Schools are Books forces some Colleges are Books, so (C) follows; pens need not overlap schools or colleges, so (A) and (B) do not follow. Hence (C) only.",
  "src": "verified",
  "qid": "6801917435"
 },
 {
  "id": "2024-6",
  "year": 2024,
  "n": 6,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "There is a certain relation between two given words on left side of :: and one word is given on the right side of :: while another word is missing. Select the missing word which have same relation as the word pairs on the left side of :: symbol.\nCurrent : Circuit :: Earth: ?",
  "options": [
   "Solar System",
   "Orbit",
   "Planet",
   "Moon"
  ],
  "answer": 1,
  "sol": "Current flows along a circuit just as the Earth moves along its orbit; the relation is 'entity : path followed', so Earth : Orbit.",
  "src": "verified",
  "qid": "6801917436"
 },
 {
  "id": "2024-7",
  "year": 2024,
  "n": 7,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "Select a suitable figure from the given options that would complete the figure matrix?",
  "options": [
   "(A)",
   "(B)",
   "(C)",
   "(D)"
  ],
  "answer": 2,
  "sol": "In each row the line-and-arrow elements follow a fixed orientation/rotation sequence; the bottom-right cell must continue that pattern, which is exactly the figure in option (C).",
  "src": "verified",
  "qid": "6801917437",
  "img": "/pyq/cuet/2024/7.png"
 },
 {
  "id": "2024-8",
  "year": 2024,
  "n": 8,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Four students are sitting on a bench to be photographed. Kamal is to the left of Amrita. Dipak is to the right of Amrita. Ankit is between Amrita and Dipak. Identify students sitting in corner's of the bench?",
  "options": [
   "Kamal, Ankit",
   "Kamal, Dipak",
   "Dipak, Amrita",
   "Amrita, Ankit"
  ],
  "answer": 1,
  "sol": "Kamal is left of Amrita, and Ankit sits between Amrita and Dipak, giving the order Kamal, Amrita, Ankit, Dipak; the corner seats are Kamal and Dipak.",
  "src": "verified",
  "qid": "6801917438"
 },
 {
  "id": "2024-9",
  "year": 2024,
  "n": 9,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "K is the son of A's mother's sister. Q is daughter of D, who is the father of G and grandfather of A. P is the daughter of H who is grandmother of K. D is husband of H and G is husband of L. How is P related to Q?",
  "options": [
   "Sister",
   "Mother",
   "Daughter",
   "Cousin"
  ],
  "answer": 0,
  "sol": "P is a daughter of H and Q is a daughter of D, where D is H's husband, so P and Q are daughters of the same couple; hence P is Q's sister.",
  "src": "verified",
  "qid": "6801917439"
 },
 {
  "id": "2024-10",
  "year": 2024,
  "n": 10,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "It has been established that\n(A). Aryabhatta was\n(B). Although a great mathematician\n(C). Weak in science\n(D). Right from his school days\nWhat will be the sequence to make a correct statement from the above options",
  "options": [
   "(A), (B), (C), (D).",
   "(B), (A), (C), (D).",
   "(B), (A), (D), (C).",
   "(C), (B), (D), (A)."
  ],
  "answer": 1,
  "sol": "Joining (B)(A)(C)(D) reads 'Although a great mathematician, Aryabhatta was weak in science right from his school days', the only grammatically correct arrangement.",
  "src": "verified",
  "qid": "6801917440"
 },
 {
  "id": "2024-11",
  "year": 2024,
  "n": 11,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "One day, Amit left home and cycled 15 km southwards, turned right and cycled 7 km and turned right and cycled 10 km and turned left and cycled 5 km. How many kilometres will he have to cycle to reach his home?",
  "options": [
   "17 km",
   "12 km",
   "13 km",
   "37 km"
  ],
  "answer": 2,
  "sol": "From home: 15 km south, right → 7 km west, right → 10 km north, left → 5 km west leaves him 5 km south and 12 km west of home; distance = √(5² + 12²) = √169 = 13 km.",
  "src": "verified",
  "qid": "6801917441"
 },
 {
  "id": "2024-12",
  "year": 2024,
  "n": 12,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Choose the missing character?\n4 | 5 | 6\n4 | ? | 15\n4 | 13 | 28",
  "options": [
   "5",
   "7",
   "9",
   "8"
  ],
  "answer": 2,
  "sol": "Each entry equals the entry above it plus the entry to its left: 4+5 = 9, 6+9 = 15, 9+4 = 13, 15+13 = 28; hence the missing character is 9.",
  "src": "verified",
  "qid": "6801917442"
 },
 {
  "id": "2024-13",
  "year": 2024,
  "n": 13,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Choose the odd one out.\n(A). August    (B). October    (C). November    (D). March",
  "options": [
   "August",
   "October",
   "November",
   "March"
  ],
  "answer": 2,
  "sol": "August, October and March have 31 days, while November has only 30, so November is the odd one out.",
  "src": "verified",
  "qid": "6801917443"
 },
 {
  "id": "2024-14",
  "year": 2024,
  "n": 14,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "In a certain code if SCOTLAND is written as 12345678, LOAN is written as 1435, LOTS is written as 8124, DAN is written as 537 and SON is written as 458, then what will be the code for 'C'?",
  "options": [
   "4",
   "5",
   "6",
   "8"
  ],
  "answer": 2,
  "sol": "The letters L, O, A, N, T, S, D in LOAN, LOTS, DAN and SON use the digits {1,2,3,4,5,7,8}; the only digit of 1–8 left unused is 6, which must be the code for C.",
  "src": "verified",
  "qid": "6801917444"
 },
 {
  "id": "2024-15",
  "year": 2024,
  "n": 15,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If P means '+', A means '×' B means '−' and J means '÷', then 14J2P3A6B7=?",
  "options": [
   "28",
   "18",
   "4",
   "35"
  ],
  "answer": 1,
  "sol": "Substituting the symbols: 14 ÷ 2 + 3 × 6 − 7 = 7 + 18 − 7 = 18.",
  "src": "verified",
  "qid": "6801917445"
 },
 {
  "id": "2024-16",
  "year": 2024,
  "n": 16,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "Which of the following statements are TRUE?\n(A). If each element in a row is a constant multiplier of corresponding element of another row of a determinant, then the value of the determinant is always non-zero.\n(B). If each element on one side of the principal diagonal of a determinant is zero, than the value of the determinant is the product of the diagonal elements.\n(C). The value of determinant of skew symmetric matrix of odd order is always non-zero.\n(D). If A is a non-singular matrix of order three, then |adj A| = |A|²\nChoose the correct answer from the options given below:",
  "options": [
   "(B) and (D) only.",
   "(A) and (B) only.",
   "(A),(B) and (C) only.",
   "(A), (C) and (D) only."
  ],
  "answer": 0,
  "sol": "(A) is false — proportional rows make the determinant 0; (C) is false — a skew-symmetric determinant of odd order is 0. (B) is true (triangular determinant = product of diagonal entries) and (D) is true since |adj A| = |A|ⁿ⁻¹ = |A|² for order 3.",
  "src": "verified",
  "qid": "6801917446"
 },
 {
  "id": "2024-17",
  "year": 2024,
  "n": 17,
  "subject": "math",
  "topic": "statistics",
  "q": "The mean of 5 data is 5.2 and their variance is 27.296. If three of the data are 1,3 and 6 then other two data are",
  "options": [
   "12 and 4",
   "9 and 7",
   "10 and 6",
   "11 and 5"
  ],
  "answer": 0,
  "sol": "Officially dropped by NTA — full marks awarded to all candidates. The printed data are inconsistent: mean 5.2 forces the two unknowns to sum to 16, but variance 27.296 forces their squares to sum to 225.68, impossible for the integer options.",
  "src": "verified",
  "dropped": true
 },
 {
  "id": "2024-18",
  "year": 2024,
  "n": 18,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "Let α > 2 is an integer. If there are only 10 positive integers satisfying the inequality (x − α)(x − 2α)(x − α²) < 0 then the value (/s) of α is:",
  "options": [
   "3 and 4",
   "3",
   "-3",
   "4"
  ],
  "answer": 3,
  "sol": "For α > 2 the roots order as α < 2α < α², and the product is negative for x < α or 2α < x < α²; positive integer solutions number (α−1) + (α²−2α−1) = α²−α−2 = 10 → α²−α−12 = 0 → α = 4 (rejecting −3 since α > 2).",
  "src": "verified",
  "qid": "6801917448"
 },
 {
  "id": "2024-19",
  "year": 2024,
  "n": 19,
  "subject": "math",
  "topic": "linear-equations",
  "q": "Consider the system of linear equations as 2x + 2y + z = 1, 4x + ky + 2z = 2 and kx + 4y + z = 1 then choose the correct statement(/s) from below\n(A). The system of equations has a unique solution if k ≠ 4 and k ≠ 2\n(B). The system of equations is inconsistent for every real number k\n(C). The system of equations have infinite number of solutions if k = 4\n(D). The system of equations have infinite number of solutions if k = 2\nChoose the correct answer from the options given below:",
  "options": [
   "(A), (B) and (D) only.",
   "(A), (B) and (C) only.",
   "(A), (C) and (D) only.",
   "(C) and (D) only."
  ],
  "answer": 2,
  "sol": "Δ = −(k−2)(k−4), so the solution is unique for k ≠ 2, 4 (A true, B false). At k = 4 the second equation is twice the first, and at k = 2 the system reduces to y = 0, 2x + z = 1; both cases give infinitely many solutions, so (C) and (D) are true.",
  "src": "verified",
  "qid": "6801917449"
 },
 {
  "id": "2024-20",
  "year": 2024,
  "n": 20,
  "subject": "math",
  "topic": "statistics",
  "q": "Which of the following are true\n(A). Ogive graph is used to measure the median of the collection of datas\n(B). Two events A and B are such that P(A)=1/2 and P(B)=7/12 and P(not A or not B)=1/4 then A and B are independent events.\n(C). Relation for mean, mode and median is given by Mode = 3 Median - 2 Mean\n(D). The number of two-digits even number formed from digits 1,2,3,4,5 is 10\nChoose the correct answer from the options given below:",
  "options": [
   "(A) and (B) only.",
   "(A), (C) and (D) only.",
   "(C) and (D) only.",
   "(B) and (C) only."
  ],
  "answer": 1,
  "sol": "(A) true: the ogive (cumulative frequency curve) locates the median. (C) true: Mode = 3 Median − 2 Mean. (D) true: units digit 2 or 4 (2 ways) × tens digit (5 ways) = 10. (B) false: P(A∩B) = 1 − 1/4 = 3/4 exceeds P(A) = 1/2, impossible.",
  "src": "verified",
  "qid": "6801917450"
 },
 {
  "id": "2024-21",
  "year": 2024,
  "n": 21,
  "subject": "math",
  "topic": "straight-lines",
  "q": "There are 15 points in a plane such that 5 points are collinear and no three of the remaining points are collinear then total number of straight lines formed are :",
  "options": [
   "105",
   "95",
   "96",
   "106"
  ],
  "answer": 2,
  "sol": "Lines = C(15,2) − C(5,2) + 1 = 105 − 10 + 1 = 96, since the 5 collinear points yield one line instead of 10.",
  "src": "verified",
  "qid": "6801917451"
 },
 {
  "id": "2024-22",
  "year": 2024,
  "n": 22,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "Which of the following statements are NOT TRUE?\n(A). If A and B are symmetric matrices, then AB-BA is a skew symmetric matrix.\n(B). Multiplying a determinant by k means multiply elements of only one column by k.\n(C). If A²-A+I = 0, then A⁻¹ is equal to A+I.\n(D). If A and B are invertible matrices of same order, then (A+B)⁻¹ = B⁻¹ + A⁻¹.\nChoose the correct answer from the options given below:",
  "options": [
   "(A), (B) and (D) only.",
   "(B), (C) and (D) only.",
   "(C) and (D) only.",
   "(A) and (C) only."
  ],
  "answer": 2,
  "sol": "(C) is not true: A² − A + I = 0 gives A⁻¹ = I − A, not A + I. (D) is not true: (A+B)⁻¹ ≠ A⁻¹ + B⁻¹ in general. (A) and (B) are standard true properties, so the answer is (C) and (D) only.",
  "src": "verified",
  "qid": "6801917452"
 },
 {
  "id": "2024-23",
  "year": 2024,
  "n": 23,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "If the roots of the equation x² + 4x + α² − 3α = 0 are real then the value of α is(/are)",
  "options": [
   "α ∈ (−∞,−1) ∪ (4, ∞)",
   "α ∈ (−∞,−1] ∪ [4, ∞)",
   "α ∈ [−2,4]",
   "α ∈ [−1,4]"
  ],
  "answer": 3,
  "sol": "Real roots need D ≥ 0: 16 − 4(α² − 3α) ≥ 0 → α² − 3α − 4 ≤ 0 → (α−4)(α+1) ≤ 0 → α ∈ [−1, 4].",
  "src": "verified",
  "qid": "6801917453"
 },
 {
  "id": "2024-24",
  "year": 2024,
  "n": 24,
  "subject": "math",
  "topic": "linear-equations",
  "q": "The value of x satisfies the inequality |x − 1| + |x − 2| ≥ 4 if",
  "options": [
   "x ∈ (−∞, −1/2] ∪ [7/2, ∞)",
   "x ∈ (−∞, −1/2) ∪ (7/2, ∞)",
   "x ∈ [−1/2, 7/2]",
   "x ∈ (−1/2, 7/2)"
  ],
  "answer": 0,
  "sol": "For x ≤ 1: (1−x)+(2−x) = 3−2x ≥ 4 → x ≤ −1/2; for x ≥ 2: 2x−3 ≥ 4 → x ≥ 7/2; on [1,2] the sum is 1 < 4. Hence x ∈ (−∞, −1/2] ∪ [7/2, ∞).",
  "src": "verified",
  "qid": "6801917454"
 },
 {
  "id": "2024-25",
  "year": 2024,
  "n": 25,
  "subject": "math",
  "topic": "straight-lines",
  "q": "If x₁, x₂, x₃ as well as y₁, y₂, y₃ are in G.P. with the same common ratio, then the points (x₁, y₁), (x₂, y₂) and (x₃, y₃)",
  "options": [
   "Lie on a straight line.",
   "Lie on an ellipse.",
   "Lie on a circle.",
   "Are vertices of a triangle."
  ],
  "answer": 0,
  "sol": "With common ratio r the points are (x₁, y₁), (rx₁, ry₁), (r²x₁, r²y₁), all satisfying y = (y₁/x₁)x, so they lie on a straight line through the origin.",
  "src": "verified",
  "qid": "6801917455"
 },
 {
  "id": "2024-26",
  "year": 2024,
  "n": 26,
  "subject": "math",
  "topic": "sets",
  "q": "There are 200 students in a school out which 120 students play football, 50 students play cricket and 30 students play both football and cricket. The number of students who play one game only is:",
  "options": [
   "110",
   "140",
   "200",
   "170"
  ],
  "answer": 0,
  "sol": "Only football = 120 − 30 = 90, only cricket = 50 − 30 = 20, so exactly one game = 90 + 20 = 110.",
  "src": "verified",
  "qid": "6801917456"
 },
 {
  "id": "2024-27",
  "year": 2024,
  "n": 27,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "If all permutation of the letters of the word 'AGAIN' are arranged in the order as in a dictionary then 49th word is :",
  "options": [
   "INGAA",
   "INAAG",
   "NAAGI",
   "GNAAI"
  ],
  "answer": 2,
  "sol": "Dictionary blocks: A-first 4! = 24 words (ranks 1–24), G-first 4!/2! = 12 (25–36), I-first 12 (37–48), N-first 12 (49–60); the 49th word is the first N-word, N followed by A, A, G, I in order = NAAGI.",
  "src": "verified",
  "qid": "6801917457"
 },
 {
  "id": "2024-28",
  "year": 2024,
  "n": 28,
  "subject": "math",
  "topic": "straight-lines",
  "q": "Which of the following statements are TRUE?\n(A). A equation ax² + bx + c = 0 has real and distinct roots if b² − 4ac ≥ 0 and a ≠ 0\n(B). The unit digit in 49¹⁸ is 1\n(C). If two lines make complementry angles with the axis of x then the product of their slopes is 1.\n(D). The line bx − ay = 0 meet the hyperabola x²/a² − y²/b² = 1.\nChoose the correct answer from the options given below:",
  "options": [
   "(A) and (D) only.",
   "(B) and (C) only.",
   "(A), (B) and (C) only.",
   "(A), (B) and (D) only."
  ],
  "answer": 1,
  "sol": "(B) true: 49¹⁸ has unit digit of 9^even = 1. (C) true: tan θ × tan(90°−θ) = tan θ cot θ = 1. (A) false: distinct real roots need b²−4ac > 0, not ≥ 0. (D) false: bx − ay = 0 is an asymptote, which never meets the hyperbola.",
  "src": "verified",
  "qid": "6801917458"
 },
 {
  "id": "2024-29",
  "year": 2024,
  "n": 29,
  "subject": "math",
  "topic": "straight-lines",
  "q": "A equation of a conic is ax² + 2hxy + by² + 2gx + 2fy + c = 0, where a, b, c, f, g and h are contants\nThen which of the following statement are true?\n(A). The given conic is circle if a = 0 and b = 0\n(B). The given conic is circle if a = b ≠ 0 and h = 0.\n(C). The given conic is circle if a = b ≠ 0 and h ≠ 0\n(D). The given conic represents a pair of real and distincts straight lines if f = g = c = 0 and h² − ab > 0\nChoose the correct answer from the options given below:",
  "options": [
   "(B) only.",
   "(B) and (D) only.",
   "(A), (B), (C) and (D).",
   "(D) only."
  ],
  "answer": 1,
  "sol": "(B) true: a = b ≠ 0 with h = 0 is the circle condition. (D) true: with f = g = c = 0 the equation ax² + 2hxy + by² = 0 gives real distinct lines when h² − ab > 0. (A) and (C) fail the circle conditions.",
  "src": "verified",
  "qid": "6801917459"
 },
 {
  "id": "2024-30",
  "year": 2024,
  "n": 30,
  "subject": "math",
  "topic": "straight-lines",
  "q": "A line passes through a point (2,3) such that sum of its intercepts on the axes is 12 then equation of line(/s) is(/are) given by\n(A). 3x + y = 9\n(B). x + 3y = 9\n(C). x + 2y = 8\n(D). 5x + 7y = 35\nChoose the correct answer from the options given below:",
  "options": [
   "(A) only",
   "(A), (B) and (C) only.",
   "(A), and (C) only",
   "(B), (C) and (D) only."
  ],
  "answer": 2,
  "sol": "With intercepts a and 12−a through (2,3): 2/a + 3/(12−a) = 1 → a² − 11a + 24 = 0 → a = 3 or 8, giving 3x + y = 9 and x + 2y = 8, i.e. (A) and (C) only.",
  "src": "verified",
  "qid": "6801917460"
 },
 {
  "id": "2024-31",
  "year": 2024,
  "n": 31,
  "subject": "math",
  "topic": "ellipse",
  "q": "Match List-I with List-II\nLIST I | LIST II\nA. Eccentricity of the conic x² − 4x + 4y + 4y² = 12 is | I. 10/3\nB. Latus rectum of conic 5x² + 9y² = 45 is | II. 1\nC. The straight line x + y = a touches the curve y = x − x² then value of a is | III. 2\nD. Eccentricity of conic 3x² − y² = 4 is | IV. √3/2\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (I), (B) - (II), (C) - (IV), (D) - (III)",
   "(A) - (II), (B) - (I), (C) - (III), (D) - (IV)",
   "(A) - (IV), (B) - (I), (C) - (II), (D) - (III)",
   "(A) - (IV), (B) - (II), (C) - (I), (D) - (III)"
  ],
  "answer": 2,
  "sol": "A: (x−2)² + 4(y+½)² = 17 → e = √(1−¼) = √3/2 (IV). B: x²/9 + y²/5 = 1 → latus rectum = 2b²/a = 10/3 (I). C: x + y = a tangent to y = x − x² gives x² − 2x + a = 0 with 4 − 4a = 0 → a = 1 (II). D: x²/(4/3) − y²/4 = 1 → e = √(1+3) = 2 (III).",
  "src": "verified",
  "qid": "6801917461"
 },
 {
  "id": "2024-32",
  "year": 2024,
  "n": 32,
  "subject": "math",
  "topic": "parabola",
  "q": "An equilateral triangle is inscribed in a parabola y² = 8x whose one vertex is at the vertex of the parabola then the length of the side of the triangle is:",
  "options": [
   "8√3 units",
   "16√3 units",
   "4√3 units",
   "√3/2 units"
  ],
  "answer": 1,
  "sol": "The other vertices are (x, ±y) with y/x = tan 30° = 1/√3, so x = √3y; substituting in y² = 8x gives y² = 8√3y → y = 8√3, and the side = 2y = 16√3 units.",
  "src": "verified",
  "qid": "6801917462"
 },
 {
  "id": "2024-33",
  "year": 2024,
  "n": 33,
  "subject": "math",
  "topic": "circles",
  "q": "The equation of a circle that passes through the points (3,0) and (0,-2) and its centre lies on a line 2x + 3y = 3 then equation of the circle is given by",
  "options": [
   "x² + y² + 2x + 16 y + 72 = 0",
   "10x² + 10y² − 6x − 16 y − 72 = 0",
   "5x² + 5y² + 6x + 16 y + 72 = 0",
   "10x² + 10y² + 6x + 16 y − 72 = 0"
  ],
  "answer": 1,
  "sol": "Substituting (3,0) and (0,−2) in x²+y²+2gx+2fy+c = 0 with centre (−g,−f) on 2x+3y = 3 gives g = −3/10, f = −4/5, c = −36/5; multiplying by 10: 10x² + 10y² − 6x − 16y − 72 = 0.",
  "src": "verified",
  "qid": "6801917463"
 },
 {
  "id": "2024-34",
  "year": 2024,
  "n": 34,
  "subject": "math",
  "topic": "straight-lines",
  "q": "If the vertices of a triangle are (1,2), (2,5) and (4,3) then the area of the triangle is :",
  "options": [
   "3 Sq.units",
   "4 Sq.units",
   "6 Sq.units",
   "8 Sq.units"
  ],
  "answer": 1,
  "sol": "Area = ½|1(5−3) + 2(3−2) + 4(2−5)| = ½|2 + 2 − 12| = ½ × 8 = 4 sq. units.",
  "src": "verified",
  "qid": "6801917464"
 },
 {
  "id": "2024-35",
  "year": 2024,
  "n": 35,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "If the parametric equation of a curve is given by x = eᵗ cos t and y = eᵗ sin t then the tangent to the curve at the point t = π/4 makes the angle with the axis of x is",
  "options": [
   "0",
   "π/4",
   "π/3",
   "π/2"
  ],
  "answer": 3,
  "sol": "dy/dx = eᵗ(sin t + cos t) / eᵗ(cos t − sin t); at t = π/4 the denominator cos t − sin t = 0, so the tangent is vertical and makes angle π/2 with the x-axis.",
  "src": "verified",
  "qid": "6801917465"
 },
 {
  "id": "2024-36",
  "year": 2024,
  "n": 36,
  "subject": "math",
  "topic": "continuity",
  "q": "Match List-I with List-II\nLIST I (Function) | LIST II (Range)\nA. y = 1/(2 − sin3x) | I. [1, 7/3]\nB. y = (x² + x + 2)/(x² + x + 1), x∈R | II. [π/2, π) ∪ (π, 3π/2]\nC. y = sinx − cosx | III. [1/3, 1]\nD. y = cot⁻¹(−x) − tan⁻¹x + sec⁻¹x | IV. [−√2, √2]\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (III), (B) - (I), (C) - (IV), (D) - (II)",
   "(A) - (III), (B) - (II), (C) - (IV), (D) - (I)",
   "(A) - (II), (B) - (III), (C) - (I), (D) - (IV)",
   "(A) - (II), (B) - (III), (C) - (IV), (D) - (I)"
  ],
  "answer": 0,
  "sol": "A: 2 − sin3x ∈ [1,3] → y ∈ [1/3, 1] (III). B: y = 1 + 1/(x²+x+1) with x²+x+1 ≥ 3/4 → y up to 7/3 (I). C: sin x − cos x = √2 sin(x−π/4) ∈ [−√2, √2] (IV). D: cot⁻¹(−x) − tan⁻¹x = π/2 and sec⁻¹x covers [0, π] except π/2, giving [π/2, π) ∪ (π, 3π/2] (II).",
  "src": "verified",
  "qid": "6801917466"
 },
 {
  "id": "2024-37",
  "year": 2024,
  "n": 37,
  "subject": "math",
  "topic": "continuity",
  "q": "A function f(x) is defined as f(x) = { (1 − cos4x)/x² ; x < 0 ; a ; x = 0 ; √x/(√(16 + √x) − 4) ; x > 0 }\nif the function f(x) is continuous at x = 0, then the value of a is :",
  "options": [
   "4",
   "6",
   "8",
   "10"
  ],
  "answer": 2,
  "sol": "Left limit: (1−cos4x)/x² = 2(sin2x/x)² → 2×4 = 8. Right limit: rationalising √x/(√(16+√x)−4) gives √(16+√x)+4 → 8. Continuity at 0 forces a = 8.",
  "src": "verified",
  "qid": "6801917467"
 },
 {
  "id": "2024-38",
  "year": 2024,
  "n": 38,
  "subject": "math",
  "topic": "definite-integration",
  "q": "If f(a + b − x) = f(x) then ∫ₐᵇ x f(x) dx is equal to",
  "options": [
   "(b + a)/2 ∫ₐᵇ f(x) dx",
   "(b − a)/2 ∫ₐᵇ f(x) dx",
   "(a + b)/2 ∫ₐᵇ f(a + x) dx",
   "(a + b)/2 ∫ₐᵇ x f(x) dx"
  ],
  "answer": 0,
  "sol": "Using ∫ₐᵇ g(x)dx = ∫ₐᵇ g(a+b−x)dx: I = ∫ₐᵇ (a+b−x)f(a+b−x)dx = ∫ₐᵇ (a+b−x)f(x)dx; adding the two forms, 2I = (a+b)∫ₐᵇ f(x)dx, so I = (a+b)/2 ∫ₐᵇ f(x)dx.",
  "src": "verified",
  "qid": "6801917468"
 },
 {
  "id": "2024-39",
  "year": 2024,
  "n": 39,
  "subject": "math",
  "topic": "limits",
  "q": "lim (x→0) √(1 − cos 2x) / x =",
  "options": [
   "0",
   "1",
   "√2",
   "1/2"
  ],
  "answer": 2,
  "sol": "1 − cos 2x = 2sin²x, so √(1−cos2x)/x = √2 (sin x/x) → √2 × 1 = √2.",
  "src": "verified",
  "qid": "6801917469",
  "flag": "Strictly √(2sin²x) = √2|sin x|, so only the right-hand limit equals √2; the official key takes √2."
 },
 {
  "id": "2024-40",
  "year": 2024,
  "n": 40,
  "subject": "math",
  "topic": "limits",
  "q": "Match List-I with List-II\nFor f to be continuous, f(0) is given by\nLIST I Function f(x) | LIST II f(0)\nA. f(x) = log(1 + 4x)/x | I. 1/4\nB. f(x) = (log(4 + x) − log4)/x | II. 1\nC. f(x) = x/sin x | III. 4\nD. f(x) = (1 − Cos³x)/(x Sin2x) | IV. 3/4\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (I), (B) - (III), (C) - (IV), (D) - (II)",
   "(A) - (I), (B) - (III), (C) - (II), (D) - (IV)",
   "(A) - (III), (B) - (I), (C) - (II), (D) - (IV)",
   "(A) - (III), (B) - (I), (C) - (IV), (D) - (II)"
  ],
  "answer": 2,
  "sol": "A: log(1+4x)/x → 4 (III). B: (log(4+x)−log4)/x = log(1+x/4)/x → 1/4 (I). C: x/sin x → 1 (II). D: (1−cos³x)/(x sin2x) ≈ (x²/2)(3)/(2x²) = 3/4 (IV).",
  "src": "verified",
  "qid": "6801917470"
 },
 {
  "id": "2024-41",
  "year": 2024,
  "n": 41,
  "subject": "math",
  "topic": "continuity",
  "q": "The function f(x) = [x]ⁿ, integer n ≥ 2 (where [y] is the greatest integer less than or equal to y), is discontinuous at all points of",
  "options": [
   "real numbers",
   "all non-integer real numbers",
   "only at zero",
   "integers"
  ],
  "answer": 3,
  "sol": "[x] jumps by 1 at every integer, so [x]ⁿ (n ≥ 2) is discontinuous exactly at the integers; between consecutive integers it is constant, hence continuous.",
  "src": "verified",
  "qid": "6801917471"
 },
 {
  "id": "2024-42",
  "year": 2024,
  "n": 42,
  "subject": "math",
  "topic": "algebraic-identities",
  "q": "If x² + 1/x² = 2 then the value of x²⁵⁶ + 1/x²⁵⁶ is",
  "options": [
   "1",
   "0",
   "-2",
   "2"
  ],
  "answer": 3,
  "sol": "x² + 1/x² = 2 → (x − 1/x)² = 0 → x = 1/x → x² = 1, hence x²⁵⁶ + 1/x²⁵⁶ = 1 + 1 = 2.",
  "src": "verified",
  "qid": "6801917472"
 },
 {
  "id": "2024-43",
  "year": 2024,
  "n": 43,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "∫ (x⁵ − x)^(1/5) / x⁶ dx is equal to (where C is an arbitrary constant)",
  "options": [
   "(1 − 1/x⁴)^(4/5) + C",
   "(x⁴ − 1/x⁴)^(6/5) + C",
   "(5/24)(1 − 1/x⁴)^(6/5) + C",
   "(5/24)(x⁴ − 1/x⁴)^(6/5) + C"
  ],
  "answer": 2,
  "sol": "(x⁵−x)^(1/5)/x⁶ = (1−x⁻⁴)^(1/5)/x⁵; put u = 1−x⁻⁴, du = 4x⁻⁵dx → (1/4)∫u^(1/5)du = (1/4)(5/6)u^(6/5) + C = (5/24)(1−1/x⁴)^(6/5) + C.",
  "src": "verified",
  "qid": "6801917473"
 },
 {
  "id": "2024-44",
  "year": 2024,
  "n": 44,
  "subject": "math",
  "topic": "definite-integration",
  "q": "Match List-I with List-II\nLIST I | LIST II\nA. ∫₀^(π/2) sin⁴x/(sin⁴x + cos⁴x) dx | I. 0\nB. ∫_(π/6)^(π/3) 1/(1 + √tanx) dx | II. 1\nC. ∫₀¹ x eˣ dx | III. π/12\nD. ∫₋₁¹ x¹⁰⁹ cos⁸⁸x dx | IV. π/4\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (IV), (B) - (III), (C) - (I), (D) - (II)",
   "(A) - (IV), (B) - (III), (C) - (II), (D) - (I)",
   "(A) - (III), (B) - (IV), (C) - (II), (D) - (I)",
   "(A) - (III), (B) - (IV), (C) - (I), (D) - (II)"
  ],
  "answer": 1,
  "sol": "A: by the King property the sin⁴ and cos⁴ integrals are equal, so 2I = π/2 → π/4 (IV). B: limits sum to π/2, so 2I = π/3 − π/6 → π/12 (III). C: [xeˣ − eˣ]₀¹ = 0 − (−1) = 1 (II). D: x¹⁰⁹cos⁸⁸x is odd on [−1,1] → 0 (I).",
  "src": "verified",
  "qid": "6801917474"
 },
 {
  "id": "2024-45",
  "year": 2024,
  "n": 45,
  "subject": "math",
  "topic": "definite-integration",
  "q": "The area of the region bounded by the curve y² = 4x and x² = 4y is :",
  "options": [
   "16/3 Sq.units",
   "23/6 Sq.units",
   "13/3 Sq.units",
   "28/5 Sq.units"
  ],
  "answer": 0,
  "sol": "The curves meet at (0,0) and (4,4); area = ∫₀⁴ (2√x − x²/4) dx = [4x^(3/2)/3 − x³/12]₀⁴ = 32/3 − 16/3 = 16/3 sq. units.",
  "src": "verified",
  "qid": "6801917475"
 },
 {
  "id": "2024-46",
  "year": 2024,
  "n": 46,
  "subject": "computer",
  "topic": "memory-management",
  "q": "In a computer if the page fault service time is 10 ms and average memory access time is 30 ns. If one page fault is generated for every 106 memory accesses. What is the effective access time for the memory?",
  "options": [
   "21 ns approximate",
   "25 ns approximate",
   "30 ns approximate",
   "40 ns approximate"
  ],
  "answer": 0,
  "sol": "Officially dropped by NTA — full marks awarded to all candidates. The printed rate '106' (10⁶) gives EAT ≈ 30 ns + 10⁻⁶ × 10 ms ≈ 30 + 10 = 40 ns, conflicting with the keyed 21 ns.",
  "src": "verified",
  "dropped": true
 },
 {
  "id": "2024-47",
  "year": 2024,
  "n": 47,
  "subject": "computer",
  "topic": "memory-management",
  "q": "Consider a system with 1K pages and 512 frames and each page is of size 2KB. How many bits are required to represent the virtual address space memory",
  "options": [
   "20 bits.",
   "21 bits.",
   "11 bits.",
   "16 bits."
  ],
  "answer": 1,
  "sol": "Virtual address space = 1K pages × 2KB = 2¹⁰ × 2¹¹ = 2²¹ bytes, so 21 bits are needed (10 page-number bits + 11 offset bits).",
  "src": "verified",
  "qid": "6801917477"
 },
 {
  "id": "2024-48",
  "year": 2024,
  "n": 48,
  "subject": "computer",
  "topic": "synchronization",
  "q": "An operating system contains 4 user processes each requiring 5 units of resource R. The minimum number of required units of R such that no deadlock will ever occur is",
  "options": [
   "20",
   "4",
   "17",
   "15"
  ],
  "answer": 2,
  "sol": "Worst case each of the 4 processes holds 5−1 = 4 units; 4×4 = 16 units can deadlock, so one extra unit guarantees some process finishes: minimum = 4×(5−1)+1 = 17.",
  "src": "verified",
  "qid": "6801917478"
 },
 {
  "id": "2024-49",
  "year": 2024,
  "n": 49,
  "subject": "computer",
  "topic": "synchronization",
  "q": "The current allocation and maximum requirement of different types of resources for four processes are given below:\nProcess | Max R1 R2 R3 | Allocation R1 R2 R3 | Available R1 R2 R3\nP1 | 8 6 4 | 1 2 1 | 4 4 5\nP2 | 4 3 3 | 3 1 1 |\nP1 | 10 1 3 | 4 1 3 |\nP4 | 3 3 3 | 3 2 2 |\nConsider the following four statements.\n(A). P2-->P4-->P1-->P3 is a safe sequence.\n(B). P4-->P2-->P1-->P3 is a safe sequence.\n(C). P4-->P2-->P3-->P1 is a safe sequence.\n(D). P1-->P4-->P2-->P3 is a safe sequence.\nIdentify correct statements from the given options.",
  "options": [
   "(A), (B) and (D) only.",
   "(A), (B) and (C) only.",
   "(B), (C) and (D) only.",
   "(A), (B), (C), (D)"
  ],
  "answer": 0,
  "sol": "Officially dropped by NTA — full marks awarded to all candidates. With Available (4,4,5), sequence (C) P4→P2→P3→P1 is also safe, so no single option listing only (A), (B), (D) is correct.",
  "src": "verified",
  "dropped": true
 },
 {
  "id": "2024-50",
  "year": 2024,
  "n": 50,
  "subject": "computer",
  "topic": "synchronization",
  "q": "We can say that a schedule is conflict serializable?",
  "options": [
   "If a schedule T can be transformed into a serial schedule U by a series of swaps of conflicting operations.",
   "If a schedule T can be transformed into a serial schedule U by a series of swaps of nonconflicting operations.",
   "If a schedule T can be transformed into a nonserial schedule U by a series of swaps of conflicting operations.",
   "If a schedule T can be transformed into a nonserial schedule U by a series of swaps of nonconflicting operations."
  ],
  "answer": 1,
  "sol": "Swapping nonconflicting operations preserves the order of every conflicting pair; if such swaps transform schedule T into a serial schedule U, T is conflict serializable.",
  "src": "verified",
  "qid": "6801917480"
 },
 {
  "id": "2024-51",
  "year": 2024,
  "n": 51,
  "subject": "computer",
  "topic": "memory-management",
  "q": "On a system using simple segmentation, following is the segment table:\nSegment | Limit | Base\n0 | 500 | 1000\n1 | 200 | 2000\n2 | 300 | 2500\n3 | 100 | 1700\nWhat is the physical address for the logical address 2, 212?",
  "options": [
   "2712",
   "512",
   "2212",
   "2800"
  ],
  "answer": 0,
  "sol": "Offset 212 < limit 300 of segment 2, so the address is valid: physical address = base + offset = 2500 + 212 = 2712.",
  "src": "verified",
  "qid": "6801917481"
 },
 {
  "id": "2024-52",
  "year": 2024,
  "n": 52,
  "subject": "computer",
  "topic": "os-basics",
  "q": "How many child processes will be created by following fork( ) system call?\nfork();\nfork();\nfork();\nfork();",
  "options": [
   "4",
   "16",
   "15",
   "3"
  ],
  "answer": 2,
  "sol": "Four consecutive fork() calls double the process count each time: 2⁴ = 16 total processes, of which 16 − 1 = 15 are newly created children.",
  "src": "verified",
  "qid": "6801917482"
 },
 {
  "id": "2024-53",
  "year": 2024,
  "n": 53,
  "subject": "computer",
  "topic": "synchronization",
  "q": "Match List-I with List-II\nLIST I | LIST II\nA. Critical Region | I. Circular wait\nB. Working Set | II. Condition variable\nC. Deadlock | III. Principle of locality\nD. Wait/signal | IV. Mutual exclusion\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (IV), (B) - (III), (C) - (I), (D) - (II)",
   "(A) - (IV), (B) - (III), (C) - (II), (D) - (I)",
   "(A) - (III), (B) - (IV), (C) - (II), (D) - (I)",
   "(A) - (III), (B) - (IV), (C) - (I), (D) - (II)"
  ],
  "answer": 0,
  "sol": "A critical region enforces mutual exclusion (IV); the working set model relies on the principle of locality (III); circular wait is a deadlock condition (I); wait/signal operate on condition variables (II).",
  "src": "verified",
  "qid": "6801917483"
 },
 {
  "id": "2024-54",
  "year": 2024,
  "n": 54,
  "subject": "computer",
  "topic": "memory-management",
  "q": "How does the number of page frames affect the number of page faults for a given memory access pattern in FIFO page replacement algorithm?",
  "options": [
   "Increasing the number of page frames always decreases the number of page faults.",
   "Increasing the number of page frames may increase or decrease the number of page faults depending on the memory access pattern.",
   "Increasing the number of page frames always increases the number of page faults.",
   "Increasing the number of page frames has no effect on the number of page faults."
  ],
  "answer": 1,
  "sol": "FIFO suffers Belady's anomaly: for some reference strings more frames cause more page faults, so increasing frames may increase or decrease faults depending on the access pattern.",
  "src": "verified",
  "qid": "6801917484"
 },
 {
  "id": "2024-55",
  "year": 2024,
  "n": 55,
  "subject": "computer",
  "topic": "memory-management",
  "q": "Decreasing the RAM of a computer typically leads to which of the following outcomes?",
  "options": [
   "Virtual memory increases.",
   "Page faults increases.",
   "Page faults decreases.",
   "Segmentation faults occur."
  ],
  "answer": 1,
  "sol": "Less RAM means fewer page frames, so more referenced pages are absent from memory and page faults increase.",
  "src": "verified",
  "qid": "6801917485"
 },
 {
  "id": "2024-56",
  "year": 2024,
  "n": 56,
  "subject": "computer",
  "topic": "stacks-queues",
  "q": "What are the ways to implement a priority Queue?\n(A). Arrays\n(B). Fibonacci tree\n(C). Heap Data Structure\n(D). Linked list\nChoose the correct answer from the options given below:",
  "options": [
   "(A), (B) and (D) only.",
   "(B), (C) and (D) only.",
   "(A), (B) (C) and (D)",
   "(A), (C) and (D) only."
  ],
  "answer": 3,
  "sol": "A priority queue can be implemented with arrays, heaps or linked lists; a 'Fibonacci tree' is not a priority-queue structure (the standard variant is the Fibonacci heap), so (A), (C) and (D) only.",
  "src": "verified",
  "qid": "6801917486"
 },
 {
  "id": "2024-57",
  "year": 2024,
  "n": 57,
  "subject": "computer",
  "topic": "linked-lists",
  "q": "Each node is having a successor node in __________.",
  "options": [
   "Singly linked list",
   "Singly Circular Linked list",
   "Doubly Linked list",
   "Not Possible in any linked list"
  ],
  "answer": 1,
  "sol": "In a singly circular linked list the last node links back to the first, so every node has a successor; in ordinary singly/doubly linked lists the last node's next pointer is NULL.",
  "src": "verified",
  "qid": "6801917487"
 },
 {
  "id": "2024-58",
  "year": 2024,
  "n": 58,
  "subject": "computer",
  "topic": "advanced-trees",
  "q": "Consider implementation of a database. Among the following options, choose the most appropriate data structure for this.",
  "options": [
   "B+ tree",
   "Linked list",
   "Queue",
   "Stack"
  ],
  "answer": 0,
  "sol": "Databases need fast ordered search, insertion and range queries on disk; the B+ tree keeps keys in balanced disk-sized nodes with linked leaves, making it the standard database index structure.",
  "src": "verified",
  "qid": "6801917488"
 },
 {
  "id": "2024-59",
  "year": 2024,
  "n": 59,
  "subject": "computer",
  "topic": "linked-lists",
  "q": "If we want to find last node of a singly linked list then the correct coding is",
  "options": [
   "if (temp→link ! = NULL) temp = temp→link",
   "if (temp→data = =Num) temp = temp→link",
   "While (temp→link ! = NULL) temp = temp→link",
   "While (temp→link ! = data) temp = temp→link"
  ],
  "answer": 2,
  "sol": "Traverse until the next pointer is NULL: while (temp→link != NULL) temp = temp→link; a single if would advance only one node, not reach the last node.",
  "src": "verified",
  "qid": "6801917489"
 },
 {
  "id": "2024-60",
  "year": 2024,
  "n": 60,
  "subject": "computer",
  "topic": "advanced-trees",
  "q": "Consider a completely skewed (left / right) binary search tree with n elements. What is the worst case time complexity of searching an element in this tree?",
  "options": [
   "O(n)",
   "O(1)",
   "O(log n)",
   "O(nlogn)"
  ],
  "answer": 0,
  "sol": "A completely skewed BST degenerates into a chain of height n, so a search may visit all n nodes: worst-case O(n).",
  "src": "verified",
  "qid": "6801917490"
 },
 {
  "id": "2024-61",
  "year": 2024,
  "n": 61,
  "subject": "computer",
  "topic": "stacks-queues",
  "q": "Which of the follwoing is not an application of Stack?",
  "options": [
   "Tower of Hanoi",
   "Recursion",
   "Voter polling station",
   "Parantheses Matching"
  ],
  "answer": 2,
  "sol": "Tower of Hanoi, recursion and parentheses matching all use LIFO stacks; a voter polling station serves people first-come-first-served, i.e. a queue, not a stack.",
  "src": "verified",
  "qid": "6801917491"
 },
 {
  "id": "2024-62",
  "year": 2024,
  "n": 62,
  "subject": "computer",
  "topic": "trees",
  "q": "Consider the follwoing tree. This is a / an __________.\nTree: root node 105 with left child 165 and right child 125 (only these three nodes).",
  "options": [
   "AVL Search Tree",
   "Binary Tree",
   "Binary Search Tree",
   "Fibonacci Tree"
  ],
  "answer": 1,
  "sol": "Left child 165 > root 105 violates the BST ordering property, so it is neither a binary search tree nor an AVL search tree; it is simply a binary tree.",
  "src": "verified",
  "qid": "6801917492"
 },
 {
  "id": "2024-63",
  "year": 2024,
  "n": 63,
  "subject": "computer",
  "topic": "sorting-searching",
  "q": "The following integers are needed to be sorted in ascending order using bubble sort.\n5,8,22,18,1\nFollowing are the results of various passes during the sorting process.\n(A). 5,1,8,18,22\n(B). 1,5,8,18,22\n(C). 5,8,18,1,22\n(D). 5,8,1,18,22\nChoose the correct sequence of passes.",
  "options": [
   "(C), (D), (B), (A).",
   "(C), (D), (A), (B).",
   "(D), (C), (A), (B).",
   "(D), (C), (B), (A)."
  ],
  "answer": 1,
  "sol": "Bubble sort passes on 5,8,22,18,1: pass 1 → 5,8,18,1,22 (C); pass 2 → 5,8,1,18,22 (D); pass 3 → 5,1,8,18,22 (A); pass 4 → 1,5,8,18,22 (B). Sequence: (C), (D), (A), (B).",
  "src": "verified",
  "qid": "6801917493"
 },
 {
  "id": "2024-64",
  "year": 2024,
  "n": 64,
  "subject": "computer",
  "topic": "graphs",
  "q": "Match List-I with List-II\nLIST I Algorithms | LIST II Complexity\nA. Bellman - Ford algorithm (with adjacency list representation) | I. O(|V|²)\nB. Dijkstra Algorithm | II. O((V+E)log V)\nC. Prim's Algorithm | III. O(nm)\nD. Topological sorting (with adjacency list representation) | IV. O(n+m)\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (III), (B) - (I), (C) - (II), (D) - (IV)",
   "(A) - (II), (B) - (IV), (C) - (III), (D) - (I)",
   "(A) - (III), (B) - (IV), (C) - (I), (D) - (II)",
   "(A) - (II), (B) - (I), (C) - (III), (D) - (IV)"
  ],
  "answer": 0,
  "sol": "Bellman–Ford relaxes all m edges n−1 times → O(nm) (III); simple array-based Dijkstra scans vertices → O(|V|²) (I); heap-based Prim → O((V+E)log V) (II); topological sort with adjacency list → O(n+m) (IV).",
  "src": "verified",
  "qid": "6801917494"
 },
 {
  "id": "2024-65",
  "year": 2024,
  "n": 65,
  "subject": "computer",
  "topic": "sorting-searching",
  "q": "Arrange the following in the increasing order of their asymptotic complexities.\n(A) Insertion sort (best case)\n(B) Bubble sort (worst case)\n(C) Binary Search ( worst case)\n(D) Merge sort (worst case)",
  "options": [
   "(A), (C), (B), (D)",
   "(D), (A), (C), (B).",
   "(A), (B), (C), (D)",
   "(C), (A), (D), (B)."
  ],
  "answer": 3,
  "sol": "Binary search worst O(log n) < insertion sort best O(n) < merge sort worst O(n log n) < bubble sort worst O(n²), i.e. (C), (A), (D), (B).",
  "src": "verified",
  "qid": "6801917495"
 },
 {
  "id": "2024-66",
  "year": 2024,
  "n": 66,
  "subject": "computer",
  "topic": "memory",
  "q": "Consider the following statements\n(A). RAM is a combinational circuit\n(B). RAM is sequential circuit\n(C). PLA is a combinational circuit\n(D). PLA is a sequential circuit\nWhich of the above statements are true",
  "options": [
   "(A) and (D) only.",
   "(B) and (C) only.",
   "(B) and (D) only.",
   "(A) and (C) only."
  ],
  "answer": 1,
  "sol": "RAM stores state in memory elements, so it is sequential; a PLA is a fixed AND–OR array whose outputs depend only on current inputs, i.e. combinational. Hence (B) and (C) only.",
  "src": "verified",
  "qid": "6801917496"
 },
 {
  "id": "2024-67",
  "year": 2024,
  "n": 67,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Given √((224))ᵣ = (13)ᵣ where r is the radix. The value of r is ______",
  "options": [
   "10",
   "8",
   "5",
   "6"
  ],
  "answer": 2,
  "sol": "(224)ᵣ = 2r² + 2r + 4 and (13)ᵣ = r + 3; squaring: 2r² + 2r + 4 = r² + 6r + 9 → r² − 4r − 5 = 0 → (r−5)(r+1) = 0 → r = 5 (radix must be positive).",
  "src": "verified",
  "qid": "6801917497"
 },
 {
  "id": "2024-68",
  "year": 2024,
  "n": 68,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Let A' represents complement of A. Which of the following boolean expressions is/are true?\n(A). A +AB =A\n(B). (A+B)'= A'B'\n(C). (A')'=A\n(D). (AB)' = A' + B'\nChoose the correct answer from the options given below:",
  "options": [
   "(A), (B) and (D) only.",
   "(A) and (D) only.",
   "(A), (B), (C) and (D)",
   "(B) and (D) only."
  ],
  "answer": 2,
  "sol": "All four are standard identities: A + AB = A (absorption), (A+B)' = A'B' and (AB)' = A'+B' (De Morgan's laws), (A')' = A (involution), so (A), (B), (C) and (D) are all true.",
  "src": "verified",
  "qid": "6801917498"
 },
 {
  "id": "2024-69",
  "year": 2024,
  "n": 69,
  "subject": "computer",
  "topic": "complements",
  "q": "The range of integers that can be represented by a 2's complement number system is _______. where is n is number of bits in number.",
  "options": [
   "−2ⁿ⁻¹ to 2ⁿ⁻¹ −1",
   "−(2ⁿ⁻¹ − 1) to (2ⁿ⁻¹ − 1)",
   "−2ⁿ⁻¹ to 2ⁿ⁻¹",
   "−(2ⁿ⁻¹ + 1) to (2ⁿ⁻¹ − 1)"
  ],
  "answer": 0,
  "sol": "With n bits, 2's complement gives the leading bit weight −2ⁿ⁻¹, yielding the asymmetric range −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1 (e.g. n = 8: −128 to 127).",
  "src": "verified",
  "qid": "6801917499"
 },
 {
  "id": "2024-70",
  "year": 2024,
  "n": 70,
  "subject": "computer",
  "topic": "memory",
  "q": "Arrange the following in increasing order of their per unit cost.\n(A). DRAM.\n(B). Magnetic disk.\n(C). Optical disk.\n(D). SRAM.\n(E). Magnetic tape.\nChoose the correct answer from the options given below:",
  "options": [
   "(E), (C), (B), (A), (D).",
   "(E), (C), (B), (D), (A).",
   "(C), (B), (E), (D), (A).",
   "(C), (B), (D), (E), (A)."
  ],
  "answer": 0,
  "sol": "Per-unit cost rises up the memory hierarchy: magnetic tape < optical disk < magnetic disk < DRAM < SRAM, i.e. (E), (C), (B), (A), (D).",
  "src": "verified",
  "qid": "6801917500"
 },
 {
  "id": "2024-71",
  "year": 2024,
  "n": 71,
  "subject": "computer",
  "topic": "kmaps",
  "q": "The function represented by the k-map given below is\nk-map\nC\\AB | 00 | 01 | 11 | 10\n0 | 0 | 1 | 1 | 1\n1 | 0 | 0 | 1 | 0",
  "options": [
   "BC+ AB+ AC'",
   "BC' + AB + AC'",
   "(B⊕C)'",
   "A.BC"
  ],
  "answer": 1,
  "sol": "The 1s group as: AB (column 11 in both rows), BC' (columns 01 and 11 of row C=0), AC' (columns 11 and 10 of row C=0); hence F = BC' + AB + AC'.",
  "src": "verified",
  "qid": "6801917501"
 },
 {
  "id": "2024-72",
  "year": 2024,
  "n": 72,
  "subject": "computer",
  "topic": "computer-arithmetic",
  "q": "A logic circuit, that can add two 1-bit numbers and produce output for sum and carry but cannot handle carry input, is called _________",
  "options": [
   "Half adder",
   "Full adder",
   "Multiplexer",
   "Encoder"
  ],
  "answer": 0,
  "sol": "A half adder adds two 1-bit inputs giving Sum = A⊕B and Carry = AB with no carry-in input; a full adder additionally accepts a carry-in.",
  "src": "verified",
  "qid": "6801917502"
 },
 {
  "id": "2024-73",
  "year": 2024,
  "n": 73,
  "subject": "computer",
  "topic": "memory",
  "q": "The idea of cache memory is based on the which of the following?",
  "options": [
   "Principle of locality of reference.",
   "Based on the fact that large portion of a program is referenced relatively frequently.",
   "Principle of 10-90 rule",
   "Non volatile storage"
  ],
  "answer": 0,
  "sol": "Cache works on the principle of locality of reference: recently used data and nearby addresses are likely to be reused soon, so a small fast memory captures most accesses.",
  "src": "verified",
  "qid": "6801917503"
 },
 {
  "id": "2024-74",
  "year": 2024,
  "n": 74,
  "subject": "computer",
  "topic": "memory",
  "q": "Match List-I with List-II\nLIST I | LIST II\nA. Flash memory | I. Oldest and Slowest\nB. PMOS | II. Used in large scale integration(LSI)\nC. NMOS | III. Least power consumption.\nD. CMOS | IV. Non volatile RAM which is powered continuously\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (I), (B) - (IV), (C) - (III), (D) - (II)",
   "(A) - (I), (B) - (IV), (C) - (II), (D) - (III)",
   "(A) - (IV), (B) - (I), (C) - (III), (D) - (II)",
   "(A) - (IV), (B) - (I), (C) - (II), (D) - (III)"
  ],
  "answer": 3,
  "sol": "Flash is non-volatile memory retaining data without power (IV); PMOS is the oldest and slowest MOS family (I); NMOS enabled large scale integration (II); CMOS has the least power consumption (III).",
  "src": "verified",
  "qid": "6801917504"
 },
 {
  "id": "2024-75",
  "year": 2024,
  "n": 75,
  "subject": "computer",
  "topic": "flip-flops",
  "q": "Match List-I with List-II\nLIST I | LIST II\nA. Asynchronous | I. A pulse that cause a logic device to be activated or change state\nB. Trigger | II. The operation is not executed in step with the clock\nC. J-K Flip-flop | III. Flip flop that atleast set , reset, toggle and hold modes of operation.\nD. D flip flop | IV. Flip flop with atleast set and reset modes of operations\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (I), (B) - (II), (C) - (III), (D) - (IV)",
   "(A) - (II), (B) - (I), (C) - (III), (D) - (IV)",
   "(A) - (III), (B) - (IV), (C) - (II), (D) - (I)",
   "(A) - (I), (B) - (II), (C) - (IV), (D) - (III)"
  ],
  "answer": 1,
  "sol": "Asynchronous operation is not in step with the clock (II); a trigger is a pulse that activates or changes a device's state (I); the J-K flip-flop offers set, reset, toggle and hold (III); the D flip-flop offers set and reset (IV).",
  "src": "verified",
  "qid": "6801917505"
 },
 {
  "id": "2025-1",
  "year": 2025,
  "n": 1,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "One term in the given number series is wrong. Find out the wrong term.\n3, 10, 27, 4, 16, 64, 5, 25, 125",
  "options": [
   "3",
   "10",
   "4",
   "27"
  ],
  "answer": 1,
  "sol": "Triplets follow n, n², n³: (3,9,27), (4,16,64), (5,25,125); 10 should be 3² = 9, so 10 is the wrong term.",
  "src": "verified",
  "qid": "1780701592"
 },
 {
  "id": "2025-2",
  "year": 2025,
  "n": 2,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "Find the next two terms of the series :\nA, C, F, J, ?, ?\n(A). O\n(B). U\n(C). R\n(D). V\nChoose the correct answer from the options given below:",
  "options": [
   "(A) and (B) respectively",
   "(B) and (A) respectively",
   "(C) and (D) respectively",
   "(D) and (C) respectively"
  ],
  "answer": 0,
  "sol": "Gaps grow +2, +3, +4, +5, +6: J(10)+5 = O(15), O(15)+6 = U(21); the next terms are O and U, i.e. (A) and (B) respectively.",
  "src": "verified",
  "qid": "1780701593"
 },
 {
  "id": "2025-3",
  "year": 2025,
  "n": 3,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Door is related to bang in the same way as chain is related to",
  "options": [
   "Thunder",
   "Clinch",
   "Tinkle",
   "Clank"
  ],
  "answer": 3,
  "sol": "A door shuts with a bang; similarly a chain makes a metallic clank — the sound characteristically produced by the object.",
  "src": "verified",
  "qid": "1780701594"
 },
 {
  "id": "2025-4",
  "year": 2025,
  "n": 4,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "In a certain code, VISHWANATHAN is written as NAAWTHHSANIV. How is KARUNAKARANA written in that code?",
  "options": [
   "KAANRAURNAAK",
   "AKNUARRANKA",
   "NKKRANKRAUK",
   "RURNKAAUNAK"
  ],
  "answer": 0,
  "sol": "Split into pairs VI|SH|WA|NA|TH|AN; the code reorders them as pair4, pair3-reversed, pair5, pair2-reversed, pair6, pair1-reversed: NA·AW·TH·HS·AN·IV. For KA|RU|NA|KA|RA|NA this gives KA·AN·RA·UR·NA·AK = KAANRAURNAAK.",
  "src": "verified",
  "qid": "1780701595"
 },
 {
  "id": "2025-5",
  "year": 2025,
  "n": 5,
  "subject": "reasoning",
  "topic": "counting-figures",
  "q": "Find the number of triangles in the given figure.",
  "options": [
   "36",
   "44",
   "48",
   "46"
  ],
  "answer": 2,
  "sol": "Each diagonal with one horizontal and one vertical grid line forms a right triangle: 5×4 = 20 per diagonal, 40 for both. Both diagonals with a single grid line give 4 horizontal + 4 vertical = 8 more; total 40 + 8 = 48.",
  "src": "verified",
  "qid": "1780701596",
  "img": "/pyq/cuet/2025/5.webp"
 },
 {
  "id": "2025-6",
  "year": 2025,
  "n": 6,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Identify the missing number (?) from the following figure.\n72 | 24 | 6\n96 | 16 | 12\n108 | ? | 18",
  "options": [
   "12",
   "16",
   "18",
   "20"
  ],
  "answer": 0,
  "sol": "In each row, first = (second × third) ÷ 2: 24×6÷2 = 72 and 16×12÷2 = 96; so ? = 108×2÷18 = 12.",
  "src": "verified",
  "qid": "1780701597"
 },
 {
  "id": "2025-7",
  "year": 2025,
  "n": 7,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "Introducing a man to her husband, a women said, \"His brother's father is the only son of my grandfather.\" How is the women related to this man?",
  "options": [
   "Mother",
   "Aunt",
   "Sister",
   "Daughter"
  ],
  "answer": 2,
  "sol": "The only son of her grandfather is her father; 'his brother's father' is the man's father. The man and woman share the same father, so she is his sister.",
  "src": "verified",
  "qid": "1780701598"
 },
 {
  "id": "2025-8",
  "year": 2025,
  "n": 8,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Find missing word (?) which is similar to the given words.\nSitar : Guitar : Tanpura : ?",
  "options": [
   "Trumpet",
   "Violin",
   "Harmonium",
   "Mridanga"
  ],
  "answer": 1,
  "sol": "Sitar, guitar and tanpura are all string instruments; among the options only the violin is also a string instrument.",
  "src": "verified",
  "qid": "1780701599"
 },
 {
  "id": "2025-9",
  "year": 2025,
  "n": 9,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "Match List-I with List-II\nList-I (Letter number series) | List-II (Missing term)\n(A) D4, F6, H8, J10, ? | (I) U121\n(B) 2B, 4C, 8E, 14H, ? | (II) 11I\n(C) 3F, 6G, ?, 18L, 27P | (III) 22L\n(D) W144, ?, S100, Q81, O64 | (IV) L12\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (III), (B) - (IV), (C) - (I), (D) - (II)",
   "(A) - (III), (B) - (IV), (C) - (II), (D) - (I)",
   "(A) - (IV), (B) - (III), (C) - (I), (D) - (II)",
   "(A) - (IV), (B) - (III), (C) - (II), (D) - (I)"
  ],
  "answer": 3,
  "sol": "(A) letters +2, numbers +2 → L12 (IV); (B) numbers +2,+4,+6 → 22 and letters +1,+2,+3,+4 → L, i.e. 22L (III); (C) numbers +3,+5,+7,+9 → 11 and letters +1,+2 → I, i.e. 11I (II); (D) squares 12² = 121 with letters −2 → U121 (I).",
  "src": "verified",
  "qid": "1780701600"
 },
 {
  "id": "2025-10",
  "year": 2025,
  "n": 10,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Choose the missing term (?) of the following series.\n2, 7, 27, 107, 427, ?",
  "options": [
   "1262",
   "1707",
   "4027",
   "4407"
  ],
  "answer": 1,
  "sol": "Each term is previous ×4 − 1: 2→7→27→107→427, so next = 427×4 − 1 = 1707.",
  "src": "verified",
  "qid": "1780701601"
 },
 {
  "id": "2025-11",
  "year": 2025,
  "n": 11,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "In an examination, a student scores 4 marks for every correct answer and loses 1 mark for every wrong answer. If she/he attempts all 60 questions and secures 130 marks, the number of questions she/he attempts wrongly, are?",
  "options": [
   "38",
   "22",
   "21",
   "37"
  ],
  "answer": 1,
  "sol": "Let w be wrong answers: 4(60−w) − w = 130 ⇒ 240 − 5w = 130 ⇒ w = 22.",
  "src": "verified",
  "qid": "1780701602"
 },
 {
  "id": "2025-12",
  "year": 2025,
  "n": 12,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "In the following question, there is a certain relationship between two given words on one side of '::' and one word is given on another side of '::' while another word is to be found from the given options, having the same relation with this word as the words of the given pair bear. Choose the correct option to replace the '?'.\nMilk : Emulsion :: Butter : ?",
  "options": [
   "Aerosol",
   "Suspension",
   "Sol",
   "Gel"
  ],
  "answer": 3,
  "sol": "Milk is an emulsion (liquid dispersed in liquid); butter is a gel (liquid dispersed in a solid), so Butter : Gel.",
  "src": "verified",
  "qid": "1780701603"
 },
 {
  "id": "2025-13",
  "year": 2025,
  "n": 13,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Consider the following four words, out of which three are alike in some manner and one is different.\n(A). Arrow\n(B). Missile\n(C). Sword\n(D). Bullet\nChoose the combination that has alike words.",
  "options": [
   "(A), (B) and (D) only",
   "(B), (C) and (D) only",
   "(A), (B) and (C) only",
   "(A), (C) and (D) only"
  ],
  "answer": 0,
  "sol": "Arrow, missile and bullet are all projectiles launched at a target; a sword is a hand-held weapon, so (A), (B) and (D) are alike.",
  "src": "verified",
  "qid": "1780701604"
 },
 {
  "id": "2025-14",
  "year": 2025,
  "n": 14,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "Consider the following alphabet series:\nA B C D E F G H I J K L M N O P Q R S T U V W X Y Z\nIf the second half of the given alphabet series is written in reverse order, which letter will be seventh to the right of the twelfth letter from the left end?",
  "options": [
   "R",
   "S",
   "U",
   "T"
  ],
  "answer": 2,
  "sol": "The series becomes A…M followed by Z,Y,X,W,V,U,T,S,R,Q,P,O,N; the 12th letter from the left is L, and the 7th to its right is the 19th letter overall = U.",
  "src": "verified",
  "qid": "1780701605"
 },
 {
  "id": "2025-15",
  "year": 2025,
  "n": 15,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "Which figure comes next in the given series below.\nThe series shows four squares labelled A, B, C, D, each containing a 0 and a 1 at corners:\nA: 0 at top-right, 1 at bottom-left\nB: 0 at top-left, 1 at bottom-left\nC: 0 at top-left, 1 at bottom-right\nD: 0 at bottom-left, 1 at bottom-right",
  "options": [
   "Square with 1 at top-right and 0 at bottom-left",
   "Square with 0 at top-left and 1 at bottom-right",
   "Square with 1 at bottom-left and 0 at bottom-right",
   "Square with 1 at top-right and 0 at bottom-right"
  ],
  "answer": 0,
  "sol": "Each digit moves one corner anticlockwise every two frames: 0 goes TR→TL→BL (so stays BL next), 1 goes BL→BR→TR; the next square has 1 at top-right and 0 at bottom-left.",
  "src": "verified",
  "qid": "1780701606",
  "img": "/pyq/cuet/2025/15.webp"
 },
 {
  "id": "2025-16",
  "year": 2025,
  "n": 16,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "If 1/9! + 1/10! = x/11!, then the value of x is:",
  "options": [
   "121",
   "120",
   "12",
   "24"
  ],
  "answer": 0,
  "sol": "1/9! + 1/10! = 10/10! + 1/10! = 11/10! = (11×11)/11! = 121/11!, so x = 121.",
  "src": "verified",
  "qid": "1780701607"
 },
 {
  "id": "2025-17",
  "year": 2025,
  "n": 17,
  "subject": "math",
  "topic": "sets",
  "q": "Match List-I with List-II\nList-I | List-II\n(A) If X and Y are two sets such that n(X) = 17, n(Y) = 23, n(X ∪ Y) = 38, then n(X ∩ Y) is | (I) 20\n(B) If n(X) = 28, n(Y) = 32, n(X ∩ Y) = 10, then n(X ∪ Y) is | (II) 10\n(C) If n(X) = 10, then n(7X) is | (III) 50\n(D) If n(Y) = 20, then n(Y/2) is | (IV) 2\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (IV), (B) - (III), (C) - (II), (D) - (I)",
   "(A) - (IV), (B) - (III), (C) - (I), (D) - (II)",
   "(A) - (IV), (B) - (I), (C) - (II), (D) - (III)",
   "(A) - (IV), (B) - (II), (C) - (I), (D) - (III)"
  ],
  "answer": 0,
  "sol": "(A) n(X∩Y) = 17+23−38 = 2 (IV); (B) n(X∪Y) = 28+32−10 = 50 (III); scaling every element leaves the count unchanged, so n(7X) = 10 (II) and n(Y/2) = 20 (I).",
  "src": "verified",
  "qid": "1780701608"
 },
 {
  "id": "2025-18",
  "year": 2025,
  "n": 18,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "Out of 5 consonants and 4 vowels, how many words of 3 consonants and 3 vowels can be made?",
  "options": [
   "40",
   "80",
   "20",
   "240"
  ],
  "answer": 0,
  "sol": "Select 3 of the 5 consonants and 3 of the 4 vowels: ⁵C₃ × ⁴C₃ = 10 × 4 = 40.",
  "src": "verified",
  "qid": "1780701609"
 },
 {
  "id": "2025-19",
  "year": 2025,
  "n": 19,
  "subject": "math",
  "topic": "sets",
  "q": "From the given sets, which is an infinite set:",
  "options": [
   "{x: x ∈ N and (x − 1)(x − 2) = 0}",
   "{x: x ∈ N and x is prime number and less than 199}",
   "{x: x ∈ N and x⁵ − 1 = 0}",
   "{x: x ∈ N and x is odd}"
  ],
  "answer": 3,
  "sol": "{x ∈ N : x is odd} = {1,3,5,…} never ends; the others are finite: {1,2}, the primes below 199, and {1}.",
  "src": "verified",
  "qid": "1780701610"
 },
 {
  "id": "2025-20",
  "year": 2025,
  "n": 20,
  "subject": "math",
  "topic": "probability",
  "q": "A fair coin is tossed three times. Let A be the event of getting exactly two heads and B be the event of getting at most two tails, then P(A ∪ B) is:",
  "options": [
   "1/2",
   "3/8",
   "1/8",
   "7/8"
  ],
  "answer": 3,
  "sol": "P(A) = 3/8 (HHT, HTH, THH) and P(B) = 1 − P(TTT) = 7/8; exactly two heads means one tail, so A ⊆ B and P(A∪B) = P(B) = 7/8.",
  "src": "verified",
  "qid": "1780701611"
 },
 {
  "id": "2025-21",
  "year": 2025,
  "n": 21,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "Match List-I with List-II\nList-I | List-II\n(A) If |λ−1  0; 0  λ−1| (2×2 determinant, rows: λ−1, 0 and 0, λ−1), then λ is | (I) 0\n(B) If Δ = |1  2; 2  4| (2×2 determinant, rows: 1, 2 and 2, 4), then Δ is | (II) 1\n(C) If A = [1  0; 0  1/2] (2×2 matrix, rows: 1, 0 and 0, 1/2), then |A⁻¹| is | (III) −2\n(D) If [a+1  1; 1  2] = [−1  1; 1  2] (2×2 matrices, rows: a+1, 1 and 1, 2 equals −1, 1 and 1, 2), then a is | (IV) 2\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (II), (B) - (I), (C) - (IV), (D) - (III)",
   "(A) - (II), (B) - (I), (C) - (III), (D) - (IV)",
   "(A) - (II), (B) - (III), (C) - (I), (D) - (IV)",
   "(A) - (II), (B) - (IV), (C) - (I), (D) - (III)"
  ],
  "answer": 0,
  "sol": "(A) (λ−1)² = 0 ⇒ λ = 1 (II); (B) Δ = 1×4 − 2×2 = 0 (I); (C) |A⁻¹| = 1/|A| = 1/(1/2) = 2 (IV); (D) a+1 = −1 ⇒ a = −2 (III).",
  "src": "verified",
  "qid": "1780701612"
 },
 {
  "id": "2025-22",
  "year": 2025,
  "n": 22,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If a, b and c are in Geometric Progression and a^(1/x) = b^(1/y) = c^(1/z) then, x, y, z are in ______.",
  "options": [
   "Arithmetic Progression",
   "Geometric Progression",
   "2/y = 1/x + 1/z",
   "x = y + z"
  ],
  "answer": 0,
  "sol": "Let a^(1/x) = b^(1/y) = c^(1/z) = k, so a = kˣ, b = kʸ, c = kᶻ; b² = ac gives k²ʸ = k^(x+z) ⇒ 2y = x+z, so x, y, z are in Arithmetic Progression.",
  "src": "verified",
  "qid": "1780701613"
 },
 {
  "id": "2025-23",
  "year": 2025,
  "n": 23,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "If (x − 1) is a factor of 2x² − 5x + k = 0, then the value of k is:",
  "options": [
   "2",
   "5",
   "3",
   "4"
  ],
  "answer": 2,
  "sol": "If (x−1) is a factor, x = 1 satisfies the equation: 2(1) − 5(1) + k = 0 ⇒ k = 3.",
  "src": "verified",
  "qid": "1780701614"
 },
 {
  "id": "2025-24",
  "year": 2025,
  "n": 24,
  "subject": "math",
  "topic": "algebraic-identities",
  "q": "If x = (2 + √3)^(1/3) + (2 + √3)^(−1/3) and x³ − 3x + k = 0, then the value of k is:",
  "options": [
   "−4",
   "4",
   "√3",
   "2√3"
  ],
  "answer": 0,
  "sol": "With t = (2+√3)^(1/3), 1/t = (2−√3)^(1/3) since (2+√3)(2−√3) = 1; x³ = t³ + 1/t³ + 3x = 4 + 3x ⇒ x³ − 3x − 4 = 0, so k = −4.",
  "src": "verified",
  "qid": "1780701615"
 },
 {
  "id": "2025-25",
  "year": 2025,
  "n": 25,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If |1  1  1; bc  ca  ab; a(b+c)  b(c+a)  c(a+b)| = k (3×3 determinant with rows: 1, 1, 1; bc, ca, ab; a(b+c), b(c+a), c(a+b)), then the value of k is:",
  "options": [
   "ab + bc + ca",
   "(ab + bc + ca)²",
   "2(ab + bc + ca)",
   "0"
  ],
  "answer": 3,
  "sol": "a(b+c) = (ab+bc+ca) − bc, and similarly for the other entries, so Row3 = (ab+bc+ca)·Row1 − Row2; the rows are linearly dependent and the determinant is 0.",
  "src": "verified",
  "qid": "1780701616"
 },
 {
  "id": "2025-26",
  "year": 2025,
  "n": 26,
  "subject": "math",
  "topic": "ellipse",
  "q": "The length of major axis and coordinate of vertices for the ellipse 3x² + 2y² = 6 respectively are:",
  "options": [
   "2√2, (0, ±√3)",
   "2√3, (0, ±√3)",
   "2√2, (±√3, 0)",
   "2√3, (±√3, 0)"
  ],
  "answer": 1,
  "sol": "Divide by 6: x²/2 + y²/3 = 1; the larger denominator 3 lies under y², so the major axis is vertical with length 2√3 and vertices (0, ±√3).",
  "src": "verified",
  "qid": "1780701617"
 },
 {
  "id": "2025-27",
  "year": 2025,
  "n": 27,
  "subject": "math",
  "topic": "circles",
  "q": "The center and radius for the circle x² + y² + 6x − 4y + 4 = 0 respectively are:",
  "options": [
   "(2, 3) and 3",
   "(3, 2) and 8",
   "(2, −3) and 3",
   "(−3, 2) and 3"
  ],
  "answer": 3,
  "sol": "Complete squares: (x+3)² + (y−2)² = 9 + 4 − 4 = 9, so centre (−3, 2) and radius 3.",
  "src": "verified",
  "qid": "1780701618"
 },
 {
  "id": "2025-28",
  "year": 2025,
  "n": 28,
  "subject": "math",
  "topic": "straight-lines",
  "q": "If the line through (3, y) and (2, 7) is parallel to the line through (−1, 4) and (0, 6), then the value of y is:",
  "options": [
   "−7",
   "9",
   "7",
   "2"
  ],
  "answer": 1,
  "sol": "Slope of (−1,4)-(0,6) is (6−4)/(0+1) = 2; parallel lines have equal slopes: (7−y)/(2−3) = 2 ⇒ 7−y = −2 ⇒ y = 9.",
  "src": "verified",
  "qid": "1780701619"
 },
 {
  "id": "2025-29",
  "year": 2025,
  "n": 29,
  "subject": "math",
  "topic": "straight-lines",
  "q": "The points (K, 2 − 2K), (−K + 1, 2K) and (−4 − K, 6 − 2K) are collinear if:\n(A) K = 1/2\n(B) K = −1/2\n(C) K = 3/2\n(D) K = −1\n(E) K = 1\nChoose the correct answer from the options given below:",
  "options": [
   "(A) and (D) only",
   "(A) and (E) only",
   "(B) and (D) only",
   "(D) only"
  ],
  "answer": 0,
  "sol": "Collinearity ⇒ (1−2K)·4 − (4K−2)(−4−2K) = 0 ⇒ 8K² + 4K − 4 = 0 ⇒ (2K−1)(K+1) = 0 ⇒ K = 1/2 or K = −1, i.e. (A) and (D) only.",
  "src": "verified",
  "qid": "1780701620"
 },
 {
  "id": "2025-30",
  "year": 2025,
  "n": 30,
  "subject": "math",
  "topic": "parabola",
  "q": "If x² = −16y is an equation of parabola then:\n(A) directrix is y = 4\n(B) directrix is x = 4\n(C) co-ordinates of focus are (0, −4)\n(D) co-ordinates of focus are (−4, −0)\n(E) length of latusrectum = 16\nChoose the correct answer from the options given below:",
  "options": [
   "(A) and (E) only",
   "(B), (C) and (E) only",
   "(A), (C) and (E) only",
   "(B), (D) and (E) only"
  ],
  "answer": 2,
  "sol": "x² = −4ay with 4a = 16, a = 4, opens downward: focus (0,−4), directrix y = 4, latus rectum 4a = 16 — statements (A), (C) and (E) only.",
  "src": "verified",
  "qid": "1780701621"
 },
 {
  "id": "2025-31",
  "year": 2025,
  "n": 31,
  "subject": "math",
  "topic": "limits",
  "q": "The value of lim(x→∞) (1 + 2/(3x))ˣ is:",
  "options": [
   "e",
   "e²",
   "e^(2/3)",
   "e^(1/3)"
  ],
  "answer": 2,
  "sol": "lim(x→∞) (1 + 2/(3x))ˣ = e^(lim x·(2/(3x))) = e^(2/3).",
  "src": "verified",
  "qid": "1780701622"
 },
 {
  "id": "2025-32",
  "year": 2025,
  "n": 32,
  "subject": "math",
  "topic": "continuity",
  "q": "If f(x) = { x sin(1/x), x ≠ 0; 0, x = 0 }, then f(x) is",
  "options": [
   "continuous for all x ∈ ℝ",
   "continuous at 0, 1 only",
   "not continuous at 1",
   "not continuous at 0"
  ],
  "answer": 0,
  "sol": "|x sin(1/x)| ≤ |x| → 0 as x → 0, which equals f(0); elsewhere x sin(1/x) is a product/composition of continuous functions, so f is continuous for all x ∈ ℝ.",
  "src": "verified",
  "qid": "1780701623"
 },
 {
  "id": "2025-33",
  "year": 2025,
  "n": 33,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "∫ (2x + 1)/(x² + x + 2) dx is",
  "options": [
   "log(2x + 1) + c, where c is an arbitrary constant",
   "log((2x + 1)/(x² + x + 2)) + c, where c is an arbitrary constant",
   "log(x² + x + 2) + c, where c is an arbitrary constant",
   "log(1/2) + c, where c is an arbitrary constant"
  ],
  "answer": 2,
  "sol": "d/dx(x² + x + 2) = 2x + 1, so the integrand is f′/f and ∫(2x+1)/(x²+x+2) dx = log(x² + x + 2) + c.",
  "src": "verified",
  "qid": "1780701624"
 },
 {
  "id": "2025-34",
  "year": 2025,
  "n": 34,
  "subject": "math",
  "topic": "probability",
  "q": "Bag A contains 3 Red and 4 Black balls while Bag B contains 5 Red and 6 Black balls. One ball is drawn at random from one of the bags and is found to be red. Then, the probability that it was drawn from Bag B is",
  "options": [
   "35/68",
   "7/38",
   "14/37",
   "34/43"
  ],
  "answer": 0,
  "sol": "By Bayes: P(B|red) = (½×5/11)/(½×3/7 + ½×5/11) = (5/11)/((33+35)/77) = (5/11)×(77/68) = 35/68.",
  "src": "verified",
  "qid": "1780701625"
 },
 {
  "id": "2025-35",
  "year": 2025,
  "n": 35,
  "subject": "math",
  "topic": "limits",
  "q": "Match List-I with List-II\nList-I | List-II\n(A) lim(x→0) (1 + 2x)^(1/x) | (I) e⁶\n(B) lim(x→∞) (1 + 1/x)ˣ | (II) e²\n(C) lim(x→0) (1 + 5x)^(1/x) | (III) e\n(D) lim(x→∞) (1 + 3/x)^(2x) | (IV) e⁵\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (IV), (B) - (I), (C) - (III), (D) - (II)",
   "(A) - (I), (B) - (IV), (C) - (III), (D) - (II)",
   "(A) - (II), (B) - (III), (C) - (IV), (D) - (I)",
   "(A) - (III), (B) - (II), (C) - (I), (D) - (IV)"
  ],
  "answer": 2,
  "sol": "Standard limit (1+kt)^(1/t) → e^k: (A) → e² (II); (B) → e (III); (C) → e⁵ (IV); (D) (1+3/x)^(2x) → e^(3×2) = e⁶ (I).",
  "src": "verified",
  "qid": "1780701626"
 },
 {
  "id": "2025-36",
  "year": 2025,
  "n": 36,
  "subject": "computer",
  "topic": "cpu-scheduling",
  "q": "Which of the following scheduler/schedulers is/are also called CPU scheduler ?\n(A). Short Term Scheduler\n(B). Long Term Scheduler\n(C). Medium Term Scheduler\n(D). Asymmetric Scheduler\nChoose the correct answer from the options given below:",
  "options": [
   "(A), (B) and (D) only",
   "(A), (B) and (C) only",
   "(A), (B), (C) and (D)",
   "(A) only"
  ],
  "answer": 3,
  "sol": "The short-term scheduler selects which ready process runs next on the CPU, so it alone is called the CPU scheduler; long-term admits jobs and medium-term swaps processes.",
  "src": "verified",
  "qid": "1780701627"
 },
 {
  "id": "2025-37",
  "year": 2025,
  "n": 37,
  "subject": "computer",
  "topic": "synchronization",
  "q": "A situation where two or more processes are blocked, waiting for resources held by each other is called:",
  "options": [
   "Pooling",
   "Deadlock",
   "Thrashing",
   "Paging"
  ],
  "answer": 1,
  "sol": "Processes blocked in a cycle, each waiting for a resource held by another, is precisely a deadlock.",
  "src": "verified",
  "qid": "1780701628"
 },
 {
  "id": "2025-38",
  "year": 2025,
  "n": 38,
  "subject": "computer",
  "topic": "memory-management",
  "q": "External fragmentation occurs ________.",
  "options": [
   "When enough total memory space exists to satisfy a request, but it is not contiguous, storage is fragmented into a large number of small holes.",
   "When enough total memory space exists to satisfy a request, which is contiguous, storage is fragmented into a large number of small holes.",
   "When memory is empty.",
   "Always."
  ],
  "answer": 0,
  "sol": "External fragmentation means enough total free memory exists for a request but it is scattered in many small non-contiguous holes, so no single contiguous block can satisfy it.",
  "src": "verified",
  "qid": "1780701629"
 },
 {
  "id": "2025-39",
  "year": 2025,
  "n": 39,
  "subject": "computer",
  "topic": "file-io-systems",
  "q": "Which disk scheduling algorithm looks for the track closest to the current head position?",
  "options": [
   "LOOK",
   "SSTF",
   "FCFS",
   "SCAN"
  ],
  "answer": 1,
  "sol": "SSTF (Shortest Seek Time First) always services the pending request on the track closest to the current head position.",
  "src": "verified",
  "qid": "1780701630"
 },
 {
  "id": "2025-40",
  "year": 2025,
  "n": 40,
  "subject": "computer",
  "topic": "cpu-scheduling",
  "q": "Which CPU scheduling algorithm prefers the process with the shortest burst time?",
  "options": [
   "FCFS",
   "SJF",
   "Round Robin",
   "Priority Scheduling"
  ],
  "answer": 1,
  "sol": "SJF (Shortest Job First) selects the process with the smallest next CPU burst time.",
  "src": "verified",
  "qid": "1780701631"
 },
 {
  "id": "2025-41",
  "year": 2025,
  "n": 41,
  "subject": "computer",
  "topic": "synchronization",
  "q": "'The Dining Philosopher' problem can be solved by :",
  "options": [
   "Use of semaphores",
   "Use of overlays",
   "Mutual exclusion",
   "Bounded waiting"
  ],
  "answer": 0,
  "sol": "The dining philosophers problem is classically solved using semaphores (one per chopstick, with a limiting mechanism) to coordinate safe pickup and avoid deadlock.",
  "src": "verified",
  "qid": "1780701632"
 },
 {
  "id": "2025-42",
  "year": 2025,
  "n": 42,
  "subject": "computer",
  "topic": "synchronization",
  "q": "Complete the following statement by choosing the correct option.\nFor a deadlock to occur, the four conditions namely Mutual Exclusion, Hold and wait, No preemption, circular wait__________.",
  "options": [
   "May or may not hold",
   "The circular wait does not implies hold and wait condition",
   "Are completely independent",
   "Must hold simultaneously"
  ],
  "answer": 3,
  "sol": "Deadlock arises only when all four Coffman conditions — mutual exclusion, hold and wait, no preemption and circular wait — hold simultaneously.",
  "src": "verified",
  "qid": "1780701633"
 },
 {
  "id": "2025-43",
  "year": 2025,
  "n": 43,
  "subject": "computer",
  "topic": "synchronization",
  "q": "Which of the following is a way to recover from the deadlock which has already occurred?",
  "options": [
   "Process termination",
   "Non preemption of resources",
   "Banker's algorithm",
   "Circular wait"
  ],
  "answer": 0,
  "sol": "After a deadlock has occurred, recovery is by process termination (abort all deadlocked processes or one at a time) or resource preemption; Banker's algorithm is avoidance, not recovery.",
  "src": "verified",
  "qid": "1780701634"
 },
 {
  "id": "2025-44",
  "year": 2025,
  "n": 44,
  "subject": "computer",
  "topic": "memory-management",
  "q": "Details of a paging system for memory management are as follows:\nLogical address space : 32 KB\nPage Size: 4 KB\nPhysical Memory size : 64 KB\nThe number of pages in the logical address space and number of page frames in physical memory, respectively, are:",
  "options": [
   "4,16",
   "4,12",
   "8,16",
   "3,16"
  ],
  "answer": 2,
  "sol": "Pages = logical space ÷ page size = 32 KB ÷ 4 KB = 8; frames = physical memory ÷ page size = 64 KB ÷ 4 KB = 16.",
  "src": "verified",
  "qid": "1780701635"
 },
 {
  "id": "2025-45",
  "year": 2025,
  "n": 45,
  "subject": "computer",
  "topic": "memory-management",
  "q": "Consider a page reference string as : 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2. Assume that there are 3-page frames available.\nCalculate the total number of page faults for the above reference string if LRU policy is used for page replacement.",
  "options": [
   "10",
   "8",
   "9",
   "11"
  ],
  "answer": 2,
  "sol": "LRU with 3 frames faults on 7,0,1,2; then 3 evicts 1, 4 evicts 2, 2 evicts 3, 3 evicts 0, 0 evicts 4; references 0,0 (early) and 3,2 (late) hit — 9 faults in total.",
  "src": "verified",
  "qid": "1780701636"
 },
 {
  "id": "2025-46",
  "year": 2025,
  "n": 46,
  "subject": "computer",
  "topic": "cpu-scheduling",
  "q": "Match List-I with List-II\n\nList-I (CPU Scheduling Algorithm) | List-II (Feature)\n(A). FCFS | (I). FCFS + preemption\n(B). Round Robin | (II). Allows the processes to move between queues\n(C). Multi level queue scheduling | (III). Often long average waiting time\n(D). Multi-level Feedback Queue | (IV). Permanent assignment of processes to one specific queue\n\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (I), (B) - (II), (C) - (III), (D) - (IV)",
   "(A) - (III), (B) - (I), (C) - (IV), (D) - (II)",
   "(A) - (I), (B) - (II), (C) - (IV), (D) - (III)",
   "(A) - (III), (B) - (IV), (C) - (I), (D) - (II)"
  ],
  "answer": 1,
  "sol": "FCFS often gives long average waiting time (III); Round Robin is FCFS + preemption via time quantum (I); multilevel queue permanently assigns processes to one queue (IV); multilevel feedback queue lets processes move between queues (II).",
  "src": "verified",
  "qid": "1780701637"
 },
 {
  "id": "2025-47",
  "year": 2025,
  "n": 47,
  "subject": "computer",
  "topic": "file-io-systems",
  "q": "Match List-I with List-II\n\nList-I | List-II\n(A). Seek Time | (I). Total number of bytes transferred, divided by the total time between the first request for service and the completion of the last transfer\n(B). Access Time | (II). Time taken for the disk to rotate the desired sector to the disk head\n(C). Rotational Latency | (III). Seek Time + Rotational Latency\n(D). Disk Bandwidth | (IV). Time taken for the disk arm to move the heads to the cylinder containing the desired sector\n\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (I), (B) - (II), (C) - (III), (D) - (IV)",
   "(A) - (I), (B) - (III), (C) - (II), (D) - (IV)",
   "(A) - (I), (B) - (II), (C) - (IV), (D) - (III)",
   "(A) - (IV), (B) - (III), (C) - (II), (D) - (I)"
  ],
  "answer": 3,
  "sol": "Seek time moves the arm to the desired cylinder (IV); access time = seek time + rotational latency (III); rotational latency is the wait for the sector to reach the head (II); disk bandwidth = bytes transferred ÷ total service time (I).",
  "src": "verified",
  "qid": "1780701638"
 },
 {
  "id": "2025-48",
  "year": 2025,
  "n": 48,
  "subject": "computer",
  "topic": "synchronization",
  "q": "Consider a typical process Pᵢ in the critical section. Arrange the following statements of code to make a valid general structure.\n(A). Critical section\n(B). Remainder section\n(C). Entry section\n(D). Exit section\nChoose the correct answer from the options given below:",
  "options": [
   "(C), (B), (A), (D)",
   "(C), (A), (B), (D)",
   "(C), (A), (D), (B)",
   "(C), (B), (D), (A)"
  ],
  "answer": 2,
  "sol": "The general structure is entry section → critical section → exit section → remainder section: (C), (A), (D), (B).",
  "src": "verified",
  "qid": "1780701639"
 },
 {
  "id": "2025-49",
  "year": 2025,
  "n": 49,
  "subject": "computer",
  "topic": "os-basics",
  "q": "Arrange the following layers of MS DOS operating system starting from inner most to outer most.\n(A). ROM BIOS Device drivers\n(B). Resident System Program\n(C). MS DOS Device Drivers\n(D). Application Program\nChoose the correct answer from the options given below:",
  "options": [
   "(A), (C), (B), (D)",
   "(D), (B), (C), (A)",
   "(B), (A), (D), (C)",
   "(C), (B), (D), (A)"
  ],
  "answer": 0,
  "sol": "From innermost: ROM BIOS device drivers, then MS-DOS device drivers, then the resident system program (kernel), with application programs outermost: (A), (C), (B), (D).",
  "src": "verified",
  "qid": "1780701640"
 },
 {
  "id": "2025-50",
  "year": 2025,
  "n": 50,
  "subject": "computer",
  "topic": "graphs",
  "q": "Which of the following is not an application of DFS?",
  "options": [
   "Topological Sort",
   "Determining Strongly Connected Components in a graph",
   "Finding minimum distance to a node in an unweighted graph optimally",
   "Solving Maze Problem"
  ],
  "answer": 2,
  "sol": "Shortest paths in an unweighted graph require BFS, which explores in order of distance; DFS can reach a node along a longer path, so that is not an application of DFS.",
  "src": "verified",
  "qid": "1780701641"
 },
 {
  "id": "2025-51",
  "year": 2025,
  "n": 51,
  "subject": "computer",
  "topic": "graphs",
  "q": "Match List-I with List-II\n\nList-I (Algorithm/ Application) | List-II (Data Structure Used)\n(A). BFS | (I). Stack\n(B). DFS | (II). B Trees\n(C). Heap sort | (III). Priority Queue\n(D). Storage on secondary storages devices | (IV). Queue\n\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (IV), (B) - (I), (C) - (III), (D) - (II)",
   "(A) - (I), (B) - (III), (C) - (II), (D) - (IV)",
   "(A) - (I), (B) - (II), (C) - (IV), (D) - (III)",
   "(A) - (III), (B) - (IV), (C) - (I), (D) - (II)"
  ],
  "answer": 0,
  "sol": "BFS uses a queue (IV), DFS a stack (I), heap sort a heap acting as priority queue (III), and secondary-storage file indexing uses B-trees (II).",
  "src": "verified",
  "qid": "1780701642"
 },
 {
  "id": "2025-52",
  "year": 2025,
  "n": 52,
  "subject": "computer",
  "topic": "advanced-trees",
  "q": "In a binary search tree, the worst case time complexity of inserting and deleting a key is :",
  "options": [
   "O(lg n) for insertion and O(lg n) for deletion",
   "O(n) for insertion and O(lg n) for deletion",
   "O(n) for insertion and O(n) for deletion",
   "O(lg n) for insertion and O(n) for deletion"
  ],
  "answer": 2,
  "sol": "A skewed BST degenerates into a chain of height n, so both insertion and deletion take O(n) in the worst case.",
  "src": "verified",
  "qid": "1780701643"
 },
 {
  "id": "2025-53",
  "year": 2025,
  "n": 53,
  "subject": "computer",
  "topic": "hashing-recursion",
  "q": "Match List-I with List-II\n\nList-I (Algorithm) | List-II (Recurrence relation)\n(A). Binary Search | (I). T(n) = T(n/2) + c (where c is a constant)\n(B). Merge Sort | (II). T(n) = 2T(n/2) + Θ(n)\n(C). Quick sort (worst case partitioning) | (III). T(n) = T(n-1) + Θ(n)\n(D). Linear Search | (IV). T(n) = T(n-1) + c (where c is a constant)\n\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (I), (B) - (II), (C) - (III), (D) - (IV)",
   "(A) - (I), (B) - (III), (C) - (II), (D) - (IV)",
   "(A) - (I), (B) - (II), (C) - (IV), (D) - (III)",
   "(A) - (III), (B) - (IV), (C) - (I), (D) - (II)"
  ],
  "answer": 0,
  "sol": "Binary search recurses on one half: T(n/2)+c (I); merge sort on two halves plus Θ(n) merge: 2T(n/2)+Θ(n) (II); worst-case quicksort partitions 1 : n−1: T(n−1)+Θ(n) (III); linear search drops one element per step: T(n−1)+c (IV).",
  "src": "verified",
  "qid": "1780701644"
 },
 {
  "id": "2025-54",
  "year": 2025,
  "n": 54,
  "subject": "computer",
  "topic": "sorting-searching",
  "q": "Arrange the following time complexities in increasing order.\n(A). Bubble sort (worst case)\n(B). Deleting head node in singly linked list\n(C). Binary search\n(D). Worst case of merge sort\nChoose the correct answer from the options given below:",
  "options": [
   "(A), (B), (C), (D)",
   "(B), (C), (D), (A)",
   "(B), (A), (D), (C)",
   "(C), (B), (D), (A)"
  ],
  "answer": 1,
  "sol": "Deleting the head of a singly linked list is O(1) < binary search O(log n) < merge sort worst O(n log n) < bubble sort worst O(n²): (B), (C), (D), (A).",
  "src": "verified",
  "qid": "1780701645"
 },
 {
  "id": "2025-55",
  "year": 2025,
  "n": 55,
  "subject": "computer",
  "topic": "graphs",
  "q": "Which of the following statements are TRUE, where |E| represents the number of edges.\n(A). In case of a directed graph, the sum of lengths of all the adjacency list is |E|\n(B). For an undirected graph, the sum of the lengths of all the adjacency list is 2|E|\n(C). For a dense graph, adjacency matrix representation is preferable\n(D). The memory requirement of the adjacency matrix of a graph is dependent on the number of edges\nChoose the correct answer from the options given below:",
  "options": [
   "(A), (B) and (D) only",
   "(A), (B) and (C) only",
   "(A), (B), (C) and (D)",
   "(B), (C) and (D) only"
  ],
  "answer": 1,
  "sol": "Each directed edge appears in one adjacency list (Σ = |E|) and each undirected edge in two (Σ = 2|E|); adjacency matrices suit dense graphs; but matrix memory is Θ(|V|²), independent of |E|, so (D) is false — (A), (B), (C) only.",
  "src": "verified",
  "qid": "1780701646"
 },
 {
  "id": "2025-56",
  "year": 2025,
  "n": 56,
  "subject": "computer",
  "topic": "hashing-recursion",
  "q": "In __________ the search time is independent of the number of elements n.",
  "options": [
   "Binary Search",
   "Hashing",
   "Linear Search",
   "Jump search"
  ],
  "answer": 1,
  "sol": "Hashing computes the slot address directly from the key, giving O(1) average search time independent of n; binary, linear and jump search all depend on n.",
  "src": "verified",
  "qid": "1780701647"
 },
 {
  "id": "2025-57",
  "year": 2025,
  "n": 57,
  "subject": "computer",
  "topic": "graphs",
  "q": "Consider the task of finding the shortest path in an unweighted graph by using BFS and DFS.\nWhich of the following statements are true?\n(A). BFS always finds the shortest path.\n(B). DFS always finds the shortest path.\n(C). DFS does not guarantee finding the shortest path.\n(D). BFS does not guarantee finding the shortest path.\nChoose the correct answer from the options given below:",
  "options": [
   "(B) and (D) only",
   "(A) and (C) only",
   "(A) and (B) only",
   "(C) and (D) only"
  ],
  "answer": 1,
  "sol": "BFS explores vertices in increasing distance from the source, so it always finds shortest paths in unweighted graphs; DFS offers no such guarantee — (A) and (C) only.",
  "src": "verified",
  "qid": "1780701648"
 },
 {
  "id": "2025-58",
  "year": 2025,
  "n": 58,
  "subject": "computer",
  "topic": "advanced-trees",
  "q": "In case of Binary search tree which of the following procedure's running time is distinct among all",
  "options": [
   "TREE-SUCCESSOR (finds successor of the given node)",
   "TREE-MAXIMUM (finds the node with maximum value)",
   "INORDER- WALK (prints all elements of a tree in inorder manner)",
   "TREE-MINIMUM (finds the node with minimum value)"
  ],
  "answer": 2,
  "sol": "TREE-SUCCESSOR, TREE-MINIMUM and TREE-MAXIMUM each follow a single root-leaf path in O(h), but INORDER-WALK visits every node, taking Θ(n) — the distinct one.",
  "src": "verified",
  "qid": "1780701649"
 },
 {
  "id": "2025-59",
  "year": 2025,
  "n": 59,
  "subject": "computer",
  "topic": "hashing-recursion",
  "q": "All the elements that hash to the same slot are placed into the same linked list in :",
  "options": [
   "Universal hashing",
   "Linear Probing",
   "Quadratic probing",
   "Chaining"
  ],
  "answer": 3,
  "sol": "In chaining, each slot of the hash table holds a linked list of all elements that hash to that slot.",
  "src": "verified",
  "qid": "1780701650"
 },
 {
  "id": "2025-60",
  "year": 2025,
  "n": 60,
  "subject": "computer",
  "topic": "sorting-searching",
  "q": "The Quicksort and randomized Quicksort procedures differ in :",
  "options": [
   "Selection of Pivot element",
   "Worst case time complexity",
   "Best case time Complexity",
   "Final Output"
  ],
  "answer": 0,
  "sol": "Randomized quicksort chooses the pivot randomly instead of a fixed element; partitioning, final sorted output and the asymptotic best/worst bounds are otherwise identical.",
  "src": "verified",
  "qid": "1780701651"
 },
 {
  "id": "2025-61",
  "year": 2025,
  "n": 61,
  "subject": "computer",
  "topic": "linked-lists",
  "q": "The statements of pseudocode for searching the first element with key k in the linked list L are given below. Arrange them in the correct order.\n(A) while (x!=NIL and x.key != k)\n(B) x=L.head\n(C) x=x.next\n(D) return x\nChoose the correct answer from the options given below:",
  "options": [
   "(B), (A), (C), (D)",
   "(A), (B), (C), (D)",
   "(C), (B), (A), (D)",
   "(B), (C), (A), (D)"
  ],
  "answer": 0,
  "sol": "Initialize x = L.head (B), loop while x ≠ NIL and x.key ≠ k (A), advance x = x.next inside the loop (C), then return x (D): (B), (A), (C), (D).",
  "src": "verified",
  "qid": "1780701652"
 },
 {
  "id": "2025-62",
  "year": 2025,
  "n": 62,
  "subject": "computer",
  "topic": "trees",
  "q": "Given the index i of a node in a heap, we can not compute :",
  "options": [
   "Parent (i)",
   "Heap size",
   "Left (i)",
   "Right (i)"
  ],
  "answer": 1,
  "sol": "From index i one computes Parent(i) = ⌊i/2⌋, Left(i) = 2i and Right(i) = 2i+1, but the heap size is a separately stored attribute, not derivable from i.",
  "src": "verified",
  "qid": "1780701653"
 },
 {
  "id": "2025-63",
  "year": 2025,
  "n": 63,
  "subject": "computer",
  "topic": "kmaps",
  "q": "Consider the following Karnaugh Map (K-map). Minimal Function generated by this Karnaugh map is?\n\nK-map: columns PQ = 00, 01, 11, 10; rows RS = 00, 01, 11, 10.\nRS=00: 1, 1, (blank), 1\nRS=01: X, (blank), (blank), (blank)\nRS=11: X, (blank), (blank), (blank)\nRS=10: 1, 1, (blank), X\n(Blank cells are empty; X denotes don't-care.)",
  "options": [
   "Q'S+P'Q",
   "Q'S'+P'S'",
   "P'Q'+P'S'+Q'S'",
   "PQ+Q'S'+P'S'"
  ],
  "answer": 1,
  "sol": "Using the don't-cares, the 1s form two quads: Q'S' (PQ = 00,01 with RS = 00,10) and P'S' (PQ = 00,10 with RS = 00,10, using X at PQ=10, RS=10); F = Q'S' + P'S'.",
  "src": "verified",
  "qid": "1780701654"
 },
 {
  "id": "2025-64",
  "year": 2025,
  "n": 64,
  "subject": "computer",
  "topic": "memory",
  "q": "Consider the following type of memories.\n(A). Hard Disk Drive (HDD)\n(B). Cache Memory\n(C). Random Access Memory (RAM)\n(D). Registers\nArrange the above memories according to their access speed (from fastest to slowest)",
  "options": [
   "(D), (C), (B), (A)",
   "(A), (C), (B), (D)",
   "(B), (D), (C), (A)",
   "(D), (B), (C), (A)"
  ],
  "answer": 3,
  "sol": "Access speed decreases down the hierarchy: registers (inside CPU) > cache (SRAM) > RAM (DRAM) > hard disk: (D), (B), (C), (A).",
  "src": "verified",
  "qid": "1780701655"
 },
 {
  "id": "2025-65",
  "year": 2025,
  "n": 65,
  "subject": "computer",
  "topic": "complements",
  "q": "Perform the arithmetic addition of the two decimal numbers given in List-I using the signed-complement system. Match the corresponding output of List-I with binary number representation given in List-II.\n\nList-I | List-II\n(A) +6, +13 | (I) 00000111\n(B) -6, +13 | (II) 00010011\n(C) +6, -13 | (III) 11101101\n(D) -6, -13 | (IV) 11111101\n\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (II), (B) - (I), (C) - (III), (D) - (IV)",
   "(A) - (II), (B) - (I), (C) - (IV), (D) - (III)",
   "(A) - (I), (B) - (II), (C) - (IV), (D) - (III)",
   "(A) - (III), (B) - (IV), (C) - (I), (D) - (II)"
  ],
  "answer": 1,
  "sol": "8-bit 2's complement: +6+13 = 19 = 00010011 (II); −6+13 = 7 = 00000111 (I); −6−13 = −19 = 11101101 (III); +6−13 = −7 = 11111001, keyed to (IV) 11111101 (apparent one-bit misprint), giving (A)-(II), (B)-(I), (C)-(IV), (D)-(III).",
  "src": "verified",
  "qid": "1780701656",
  "flag": "List-II (IV) 11111101 = −3, but +6−13 = −7 = 11111001; likely a print error in the option."
 },
 {
  "id": "2025-66",
  "year": 2025,
  "n": 66,
  "subject": "computer",
  "topic": "registers-counters",
  "q": "Arrange the following steps in the correct order to understand the functioning of a 3 to 8 line decoder.\n(A). The encoder enable input is set to 1.\n(B). The decoder activates one of its 8 output lines based on the input code.\n(C). The input binary code is applied to the decoder.\n(D). The decoder converts the 3-bit binary input into 8 possible outputs.\nChoose the correct answer from the options given below:",
  "options": [
   "(A), (B), (C), (D)",
   "(A), (D), (C), (B)",
   "(A), (C), (D), (B)",
   "(A), (B), (D), (C)"
  ],
  "answer": 2,
  "sol": "First enable the decoder (A), apply the 3-bit input code (C), the decoder maps it to 8 possible outputs (D), and exactly one output line is activated (B): (A), (C), (D), (B).",
  "src": "verified",
  "qid": "1780701657"
 },
 {
  "id": "2025-67",
  "year": 2025,
  "n": 67,
  "subject": "computer",
  "topic": "computer-arithmetic",
  "q": "What should be the minimum hamming distance d_min to guarantee correction of upto p errors in a given block code.",
  "options": [
   "2p",
   "2p+1",
   "2p-1",
   "2^(p-2)"
  ],
  "answer": 1,
  "sol": "To correct up to p errors, a received word with ≤ p bit flips must remain closer to the transmitted codeword than to any other, requiring d_min ≥ 2p+1.",
  "src": "verified",
  "qid": "1780701658"
 },
 {
  "id": "2025-68",
  "year": 2025,
  "n": 68,
  "subject": "computer",
  "topic": "flip-flops",
  "q": "Consider the following statements.\n(A). Combinational logic circuits do not have memory, while sequential logic circuits have memory elements.\n(B). Sequential logic circuits depend only on the current inputs, while combinational logic circuits depend on both current and past inputs.\n(C). Flip-flops and latches are examples of combinational logic circuits.\n(D). Multiplexer is an example of combinational logic circuit.\nChoose the correct statement/statements from the options given below:",
  "options": [
   "(A) and (D) only",
   "(A), (B) and (D) only",
   "(A), (B), (C) and (D)",
   "(B), (C) and (D) only"
  ],
  "answer": 0,
  "sol": "(A) is true: sequential circuits have memory, combinational do not; (D) is true: a multiplexer's output depends only on current inputs. (B) reverses the definitions and (C) is false since flip-flops/latches are sequential — (A) and (D) only.",
  "src": "verified",
  "qid": "1780701659"
 },
 {
  "id": "2025-69",
  "year": 2025,
  "n": 69,
  "subject": "computer",
  "topic": "flip-flops",
  "q": "Match List-I with List-II\n\nList-I (J K Flip Flop inputs) | List-II (Next State)\n(A). 0 0 | (I). Toggle\n(B). 0 1 | (II). Set\n(C). 1 0 | (III). Reset\n(D). 1 1 | (IV). No Change\n\nChoose the correct answer from the options given below:",
  "options": [
   "(A) - (I), (B) - (II), (C) - (III), (D) - (IV)",
   "(A) - (IV), (B) - (III), (C) - (II), (D) - (I)",
   "(A) - (IV), (B) - (III), (C) - (I), (D) - (II)",
   "(A) - (I), (B) - (II), (C) - (IV), (D) - (III)"
  ],
  "answer": 1,
  "sol": "JK inputs: 00 → no change (IV), 01 → reset Q=0 (III), 10 → set Q=1 (II), 11 → toggle (I).",
  "src": "verified",
  "qid": "1780701660"
 },
 {
  "id": "2025-70",
  "year": 2025,
  "n": 70,
  "subject": "computer",
  "topic": "floating-point",
  "q": "What is the result of the following operation defined by IEEE754.\n(NaN == NaN)",
  "options": [
   "false",
   "true",
   "error",
   "1"
  ],
  "answer": 0,
  "sol": "IEEE 754 defines NaN as unordered with everything, including itself, so every comparison involving NaN — even NaN == NaN — evaluates to false.",
  "src": "verified",
  "qid": "1780701661"
 },
 {
  "id": "2025-71",
  "year": 2025,
  "n": 71,
  "subject": "computer",
  "topic": "floating-point",
  "q": "Which of the following statement is true about IEEE754 representation of +0 and -0?",
  "options": [
   "have the same sign bit, but different mantissa bits.",
   "differ only in the sign bit; their exponent and mantissa bits are identical.",
   "have the same representation because they are mathematically equivalent.",
   "differ in both their exponent and mantissa bits."
  ],
  "answer": 1,
  "sol": "+0 and −0 both have all-zero exponent and all-zero mantissa fields; only the sign bit differs (0 for +0, 1 for −0).",
  "src": "verified",
  "qid": "1780701662"
 },
 {
  "id": "2025-72",
  "year": 2025,
  "n": 72,
  "subject": "computer",
  "topic": "registers-counters",
  "q": "Minimum number of 2:1 Multiplexers required to design a 16:1 Multiplexer is?",
  "options": [
   "12",
   "14",
   "15",
   "16"
  ],
  "answer": 2,
  "sol": "Build a tree of 2:1 muxes: 8 in the first level, then 4, 2, 1 — total 8+4+2+1 = 15 (an n:1 mux needs n−1 2:1 muxes).",
  "src": "verified",
  "qid": "1780701663"
 },
 {
  "id": "2025-73",
  "year": 2025,
  "n": 73,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "What should be the output of the following boolean expression after simplifying it to a minimum number of variables?\na'b'+ab+a'b",
  "options": [
   "a+b'",
   "a'+b",
   "a'+b'",
   "a+b"
  ],
  "answer": 1,
  "sol": "a'b' + a'b = a'(b'+b) = a'; then a' + ab = (a'+a)(a'+b) = a' + b.",
  "src": "verified",
  "qid": "1780701664"
 },
 {
  "id": "2025-74",
  "year": 2025,
  "n": 74,
  "subject": "computer",
  "topic": "memory",
  "q": "To provide a memory capacity of 32K X 16 how many address lines and data lines are required?",
  "options": [
   "address lines=14, data lines=16",
   "address lines=15, data lines=16",
   "address lines=14, data lines=4",
   "address lines=15, data lines=4"
  ],
  "answer": 1,
  "sol": "32K = 2¹⁵ locations need 15 address lines; each location stores 16 bits, so 16 data lines.",
  "src": "verified",
  "qid": "1780701665"
 },
 {
  "id": "2025-75",
  "year": 2025,
  "n": 75,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "The following circuit generates the same output as?",
  "options": [
   "XOR GATE",
   "XNOR GATE",
   "NAND GATE",
   "NOR GATE"
  ],
  "answer": 1,
  "sol": "The circuit outputs X = A'B' + AB, which is 1 exactly when A and B are equal — the XNOR function.",
  "src": "verified",
  "qid": "1780701666",
  "img": "/pyq/cuet/2025/75.webp"
 },
 {
  "id": "2026-1",
  "year": 2026,
  "n": 1,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "A number series is given below with one term missing. Choose the correct alternative that will continue the same pattern and replace the question mark in the given series :\n240, __?__, 120, 40, 10, 2",
  "options": [
   "180",
   "240",
   "420",
   "480"
  ],
  "answer": 1,
  "sol": "Successive terms are obtained by dividing by 1, 2, 3, 4, 5: 240 ÷ 1 = 240, 240 ÷ 2 = 120, 120 ÷ 3 = 40, 40 ÷ 4 = 10, 10 ÷ 5 = 2. Hence the missing second term is 240.",
  "src": "verified",
  "qid": "43244927278"
 },
 {
  "id": "2026-2",
  "year": 2026,
  "n": 2,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Choose the odd one from the following :",
  "options": [
   "Write",
   "Read",
   "Knowledge",
   "Learn"
  ],
  "answer": 2,
  "sol": "Write, Read and Learn are verbs denoting actions, whereas Knowledge is a noun (the thing acquired). So Knowledge is the odd one out.",
  "src": "verified",
  "qid": "43244927279"
 },
 {
  "id": "2026-3",
  "year": 2026,
  "n": 3,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Choose the odd one from the following :",
  "options": [
   "Crow",
   "Pigeon",
   "Parrot",
   "Butterfly"
  ],
  "answer": 3,
  "sol": "Crow, Pigeon and Parrot are birds, while Butterfly is an insect. Hence Butterfly does not belong to the group.",
  "src": "verified",
  "qid": "43244927280"
 },
 {
  "id": "2026-4",
  "year": 2026,
  "n": 4,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "In the questions given below, two statements are given followed by two conclusions numbered I and II. You have to take the given statements to be true even if they seem to be at variance from commonly known facts. Read the conclusion and then decide which of the given conclusions logically follows from the two given statement, disregarding commonly known facts :\nStatement : All windows are doors. No door is wall.\nConclusions : I. No window is wall\nII. No wall is door",
  "options": [
   "Only conclusion I follows.",
   "Only conclusion II follows.",
   "Neither conclusion I nor II follows.",
   "Both conclusion I and II follow."
  ],
  "answer": 3,
  "sol": "All windows are doors and no door is wall ⇒ no window is wall, so I follows. \"No door is wall\" converts simply to \"No wall is door\", so II also follows. Both conclusions follow.",
  "src": "verified",
  "qid": "43244927281"
 },
 {
  "id": "2026-5",
  "year": 2026,
  "n": 5,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "In the following question, various terms of an alphabet series are given with one term missing as shown by (?). Choose the missing terms out of the given alternatives.\nM, N, O, L, R, I, V, ?",
  "options": [
   "A",
   "E",
   "F",
   "H"
  ],
  "answer": 1,
  "sol": "Two alternating series: M(13), O(15), R(18), V(22) go +2, +3, +4; N(14), L(12), I(9), ? go −2, −3, −4, so ? = 9 − 4 = 5 = E.",
  "src": "verified",
  "qid": "43244927282"
 },
 {
  "id": "2026-6",
  "year": 2026,
  "n": 6,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "Select a figure from amongst the four alternatives, which when placed in the blank space of fig (?) would complete the pattern.",
  "options": [
   "Square tile divided by a horizontal line near the top and a vertical line near the right, with a diagonal running from bottom-left corner up to the intersection of the horizontal and vertical lines.",
   "Square tile divided by a horizontal line near the top and a vertical line near the right, with a diagonal running from the left end of the horizontal line down to the bottom of the vertical line.",
   "Square tile with a horizontal line near the top and a diagonal from the top-left area to the bottom-right corner, plus a short line from the top-right corner to the diagonal.",
   "Square tile divided by a horizontal line near the top and a vertical line near the right, with two crossing diagonals (an X) in the lower-left region."
  ],
  "answer": 1,
  "sol": "The diagonals of the surrounding tiles must continue unbroken into the missing top-right tile. Only option B keeps the horizontal line near the top and the vertical line near the right with its diagonal joining the left end of the horizontal line to the foot of the vertical line, so all line ends meet the neighbouring tiles.",
  "src": "verified",
  "qid": "43244927283",
  "img": "/pyq/cuet/2026/6.webp"
 },
 {
  "id": "2026-7",
  "year": 2026,
  "n": 7,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "Select a figure from amongst the four alternatives which when placed in the blank space of fig (?) would complete the pattern.",
  "options": [
   "Square divided into four quadrants; top-right quadrant has a diagonal from its top-left to bottom-right, bottom-left quadrant has a diagonal from its top-left to bottom-right.",
   "Square divided into four quadrants; top-left quadrant has a diagonal from bottom-left to top-right, top-right quadrant has a diagonal from top-left to bottom-right, bottom-left quadrant has a diagonal from top-left to bottom-right.",
   "Square with a small diamond (rotated square) inscribed touching the midpoints of the sides, plus diagonals in the left and bottom regions.",
   "Square divided into four quadrants with an X (both diagonals) in the top-right quadrant, an X in the bottom-left quadrant, and a small diagonal tick near the centre."
  ],
  "answer": 1,
  "sol": "Matching the line ends of the three printed quadrants, the missing bottom-right tile needs a bottom-left→top-right diagonal in its top-left quadrant and top-left→bottom-right diagonals in its top-right and bottom-left quadrants. That is exactly the arrangement in option B, which mirrors the diagonally opposite tile.",
  "src": "verified",
  "qid": "43244927284",
  "img": "/pyq/cuet/2026/7.webp"
 },
 {
  "id": "2026-8",
  "year": 2026,
  "n": 8,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Cub is related to Tiger in the same way as Fawn is related to __________.",
  "options": [
   "Monkey",
   "Stag",
   "Ass",
   "Sheep"
  ],
  "answer": 1,
  "sol": "A cub is the young one of a tiger; similarly a fawn is the young one of a stag (deer). Hence Stag.",
  "src": "verified",
  "qid": "43244927285"
 },
 {
  "id": "2026-9",
  "year": 2026,
  "n": 9,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : Leaves of Plants are green.\nReason (R) : Plants contain Chromoplast, the green pigment\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
  "options": [
   "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
   "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
   "(A) is correct but (R) is not correct",
   "(A) is not correct but (R) is correct"
  ],
  "answer": 2,
  "sol": "Leaves are green due to chlorophyll; chromoplasts carry yellow/orange/red pigments, not green. So (A) is correct but (R) is incorrect.",
  "src": "verified",
  "qid": "43244927286"
 },
 {
  "id": "2026-10",
  "year": 2026,
  "n": 10,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : Copper is used to make electrical wires.\nReason (R) : Copper has a very low electrical resistance.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
  "options": [
   "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
   "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
   "(A) is correct but (R) is not correct",
   "(A) is not correct but (R) is correct"
  ],
  "answer": 0,
  "sol": "Copper has very low resistivity, i.e. very low resistance, which is precisely why it is chosen for electrical wires. Both (A) and (R) are correct and (R) is the correct explanation of (A).",
  "src": "verified",
  "qid": "43244927287"
 },
 {
  "id": "2026-11",
  "year": 2026,
  "n": 11,
  "subject": "reasoning",
  "topic": "statement-assumption",
  "q": "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : When lightning strikes, the sound is heard a little after the flash is seen.\nReason (R) : The Velocity of light is greater than that of the sound.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
  "options": [
   "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
   "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
   "(A) is correct but (R) is not correct",
   "(A) is not correct but (R) is correct"
  ],
  "answer": 0,
  "sol": "Light travels at about 3 × 10⁸ m/s while sound at about 340 m/s, so the flash is seen almost instantly but the thunder arrives later. Both (A) and (R) are correct and (R) correctly explains (A).",
  "src": "verified",
  "qid": "43244927288"
 },
 {
  "id": "2026-12",
  "year": 2026,
  "n": 12,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Match List - I with List - II.\nList - I\nA. 4, 7, 12, 19, 28, ?\nB. 28, 33, 31, 36, ?, 39\nC. 125, 80, 45, 20, ?\nD. 1, 3, 4, 8, 15, 27, ?\nList - II\nI. 5\nII. 39\nIII. 50\nIV. 34\nChoose the correct answer from the options given below :",
  "options": [
   "A-I, B-II, C-III, D-IV",
   "A-II, B-IV, C-I, D-III",
   "A-IV, B-III, C-II, D-I",
   "A-III, B-I, C-II, D-IV"
  ],
  "answer": 1,
  "sol": "A: differences 3, 5, 7, 9, 11 ⇒ 28 + 11 = 39 (II). B: +5, −2 alternately ⇒ 36 − 2 = 34 (IV). C: differences −45, −35, −25, −15 ⇒ 20 − 15 = 5 (I). D: each term is the sum of the previous three ⇒ 8 + 15 + 27 = 50 (III). Hence A-II, B-IV, C-I, D-III.",
  "src": "verified",
  "qid": "43244927289"
 },
 {
  "id": "2026-13",
  "year": 2026,
  "n": 13,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Match List - I with List - II.\nList - I\nA. Taxonomy\nB. Pedology\nC. Man\nD. Nation\nList - II\nI. Biography\nII. History\nIII. Soils\nIV. Classification\nChoose the correct answer from the options given below :",
  "options": [
   "A-III, B-IV, C-II, D-I",
   "A-I, B-II, C-III, D-IV",
   "A-II, B-III, C-I, D-IV",
   "A-IV, B-III, C-I, D-II"
  ],
  "answer": 3,
  "sol": "Taxonomy is the science of classification (IV), Pedology is the study of soils (III), a Man is the subject of a Biography (I) and a Nation of History (II). So A-IV, B-III, C-I, D-II.",
  "src": "verified",
  "qid": "43244927290"
 },
 {
  "id": "2026-14",
  "year": 2026,
  "n": 14,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Match List - I with List - II.\nList - I\nA. 4 : 17 :: 7 : ?\nB. 720 : 840 :: 60 : ?\nC. 225 : 256 :: 289 : ?\nD. 21 : 3 :: 574 : ?\nList - II\nI. 70\nII. 82\nIII. 324\nIV. 50\nChoose the correct answer from the options given below :",
  "options": [
   "A-IV, B-I, C-III, D-II",
   "A-I, B-II, C-III, D-IV",
   "A-I, B-IV, C-II, D-III",
   "A-IV, B-III, C-II, D-I"
  ],
  "answer": 0,
  "sol": "A: n² + 1 ⇒ 7² + 1 = 50 (IV). B: 840/720 = 7/6 ⇒ 60 × 7/6 = 70 (I). C: consecutive squares 15², 16², 17², 18² = 324 (III). D: divide by 7 ⇒ 574/7 = 82 (II). Hence A-IV, B-I, C-III, D-II.",
  "src": "verified",
  "qid": "43244927291"
 },
 {
  "id": "2026-15",
  "year": 2026,
  "n": 15,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Which of the following relationship are correct ?\nA. Chocolate : Sugar :: Building : Cement\nB. Sound : Feeble :: Colour : Faded\nC. Dubious : Indisputable :: Painful : Tormenting\nD. Calligraphy :: Writing :: Chapter : Stanza\nE. Restaurant : Menu :: Library : Catalogue\nChoose the correct answer from the options given below :",
  "options": [
   "A, B and C",
   "B, C, D only",
   "C and D only",
   "A, B and E only"
  ],
  "answer": 3,
  "sol": "A (sugar is an ingredient of chocolate, cement of a building), B (feeble sound, faded colour) and E (menu lists a restaurant’s offerings, catalogue a library’s) are valid relations. C pairs antonyms (dubious/indisputable) with synonyms (painful/tormenting) and D pairs a style of writing with unrelated chapter/stanza, so both fail. Answer: A, B and E only.",
  "src": "verified",
  "qid": "43244927292"
 },
 {
  "id": "2026-16",
  "year": 2026,
  "n": 16,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "Identify the letters which have their mirror images identical to the letter itself are :\nA. J\nB. K\nC. A\nD. H\nChoose the correct answer from the options given below :",
  "options": [
   "C and D only",
   "A and D only",
   "A and C only",
   "B and D only"
  ],
  "answer": 0,
  "sol": "A and H are symmetric about a vertical axis, so their mirror images look identical to the letters themselves; J and K are not symmetric. Hence C and D only.",
  "src": "verified",
  "qid": "43244927293"
 },
 {
  "id": "2026-17",
  "year": 2026,
  "n": 17,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Choose the sets of numbers from the four alternative sets, that is similar to the given set :\nGiven set : (3, 18, 36)\nA. (5, 25, 50)\nB. (2, 10, 16)\nC. (4, 24, 48)\nD. (5, 30, 60)\nChoose the correct answer from the options given below :",
  "options": [
   "A and B only",
   "B and C only",
   "C and D only",
   "C and A only"
  ],
  "answer": 2,
  "sol": "The given set (3, 18, 36) follows (n, 6n, 12n). C (4, 24, 48) and D (5, 30, 60) satisfy it, while A (5, 25, 50) and B (2, 10, 16) do not. So C and D only.",
  "src": "verified",
  "qid": "43244927294"
 },
 {
  "id": "2026-18",
  "year": 2026,
  "n": 18,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "Arrange the following games in decreasing order, on the basis of the players in their playing term.\nA. Basketball\nB. Table Tennis\nC. Lawn Tennis Double\nD. Cricket\nChoose the correct answer from the options given below :",
  "options": [
   "B, C, A, D",
   "A, B, C, D",
   "D, A, B, C",
   "D, A, C, B"
  ],
  "answer": 3,
  "sol": "Players in a playing team: Cricket 11, Basketball 5, Lawn Tennis doubles 4 (2 per side), Table Tennis singles 2. Decreasing order is D, A, C, B.",
  "src": "verified",
  "qid": "43244927295"
 },
 {
  "id": "2026-19",
  "year": 2026,
  "n": 19,
  "subject": "reasoning",
  "topic": "seating-arrangement",
  "q": "Which of the following is the correct sequence of books from top to bottom books based on the given statements ?\nConsider the following statement :\nA. There are seven books, one each on Psychology, Hindi, English, Sociology, Economics, Education and Accountancy lying on a table one above the other.\nB. Sociology is on top of all books\nC. Accountancy is immediately below education which is immediately below Sociology\nD. Economics is immediately above Psychology but not in the middle\nE. Hindi is immediately below Psychology.\nChoose the correct answer from the options given below :",
  "options": [
   "Hindi, Psychology, Sociology, English, Education Accountancy, English",
   "Sociology, Education, Accountancy, English, Economics, Psychology, Hindi",
   "English, Economics, Education, Hindi, Psychology, Sociology, Accountancy",
   "Sociology, English, Accountancy, Education, Economics, Psychology, Hindi"
  ],
  "answer": 1,
  "sol": "Sociology is 1st, Education immediately below it (2nd) and Accountancy immediately below Education (3rd). Economics–Psychology–Hindi must be consecutive with Economics not in the middle (4th), so they take 5th, 6th, 7th and English takes 4th: Sociology, Education, Accountancy, English, Economics, Psychology, Hindi.",
  "src": "verified",
  "qid": "43244927296"
 },
 {
  "id": "2026-20",
  "year": 2026,
  "n": 20,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "In a certain code, CONDEMN is written as CNODMEN. TEACHER will be written as (T _ _ C E _ _) Fill in the blanks by identifying the correct sequence.\nA. H\nB. A\nC. E\nD. R\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C, D",
   "B, C, A, D",
   "D, C, A, B",
   "C, D, B, A"
  ],
  "answer": 1,
  "sol": "CONDEMN → CNODMEN swaps positions 2↔3 and 5↔6, keeping 1, 4, 7 fixed. Applying this to TEACHER gives T A E C E H R, so the blanks at positions 2, 3, 6, 7 are A, E, H, R = labels B, C, A, D.",
  "src": "verified",
  "qid": "43244927297"
 },
 {
  "id": "2026-21",
  "year": 2026,
  "n": 21,
  "subject": "math",
  "topic": "sets",
  "q": "In a university, out of 100 students 15 offered Mathematics only; 12 offered statistics only; 8 offered Physics only; 40 offered Physics and Mathematics; 20 offered Physics and Statistics; 10 offered Mathematics and Statistics; 65 offered Physics. What is the number of students who did not offer any of the three subjects ?",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 0,
  "sol": "Physics only = 65 − 40 − 20 + x = 8 ⇒ x = 3 study all three. Then P∩M only = 37, P∩S only = 17, M∩S only = 7, so the union = 15 + 12 + 8 + 37 + 17 + 7 + 3 = 99. Students offering none = 100 − 99 = 1.",
  "src": "verified",
  "qid": "43244927298"
 },
 {
  "id": "2026-22",
  "year": 2026,
  "n": 22,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If a matrix is both symmetric and skew symmetric, then",
  "options": [
   "A is a diagonal matrix",
   "A is a zero matrix",
   "A is a scaler matrix",
   "A is a square matrix"
  ],
  "answer": 1,
  "sol": "Symmetric gives Aᵀ = A and skew-symmetric gives Aᵀ = −A, so A = −A ⇒ 2A = 0 ⇒ every entry is zero. Hence A is a zero matrix.",
  "src": "verified",
  "qid": "43244927299"
 },
 {
  "id": "2026-23",
  "year": 2026,
  "n": 23,
  "subject": "math",
  "topic": "definite-integration",
  "q": "The value of ∫₀^(π/2) sin²x / (1 + sinx cosx) dx is :",
  "options": [
   "π/(3√3)",
   "π/(2√2)",
   "π/9",
   "π/√3"
  ],
  "answer": 0,
  "sol": "Replacing x by π/2 − x gives I = ∫₀^(π/2) cos²x/(1 + sinx cosx) dx, so 2I = ∫₀^(π/2) dx/(1 + sinx cosx). With u = tan x this becomes ∫₀^∞ du/(u² + u + 1) = (2/√3)[tan⁻¹((2u+1)/√3)]₀^∞ = (2/√3)(π/2 − π/6) = 2π/(3√3), hence I = π/(3√3).",
  "src": "verified",
  "qid": "43244927300"
 },
 {
  "id": "2026-24",
  "year": 2026,
  "n": 24,
  "subject": "math",
  "topic": "hyperbola",
  "q": "If the foci of a hyperbola coincide with the foci of the ellipse x²/25 + y²/9 = 1, then the equation of the hyperbola having its eccentricity 2 is :",
  "options": [
   "x²/4 − y²/12 = 1",
   "x²/16 − y²/12 = 1",
   "x²/12 − y²/4 = 1",
   "x²/2 − y²/9 = 1"
  ],
  "answer": 0,
  "sol": "For the ellipse a² = 25, b² = 9 ⇒ c = √(25 − 9) = 4, foci (±4, 0). The hyperbola has ae = 4 with e = 2 ⇒ a = 2, and b² = a²(e² − 1) = 4 × 3 = 12. Equation: x²/4 − y²/12 = 1.",
  "src": "verified",
  "qid": "43244927301"
 },
 {
  "id": "2026-25",
  "year": 2026,
  "n": 25,
  "subject": "math",
  "topic": "straight-lines",
  "q": "Let the equation of the pair of lines, y = px and y = qx can be written as (y − px)(y − qx) = 0. Then, the equation of the pair of the angle bisectors of the lines x² − 4xy − 5y² = 0 is :",
  "options": [
   "x² − 3xy + y² = 0",
   "x² + 4xy − y² = 0",
   "x² + 3xy − y² = 0",
   "x² − 3xy − y² = 0"
  ],
  "answer": 2,
  "sol": "For ax² + 2hxy + by² = 0 the bisectors are (x² − y²)/(a − b) = xy/h. Here a = 1, h = −2, b = −5: (x² − y²)/6 = xy/(−2) ⇒ x² − y² = −3xy ⇒ x² + 3xy − y² = 0.",
  "src": "verified",
  "qid": "43244927302"
 },
 {
  "id": "2026-26",
  "year": 2026,
  "n": 26,
  "subject": "math",
  "topic": "definite-integration",
  "q": "The area of the region {(x, y) : x² ≤ y ≤ x} is given by :",
  "options": [
   "1/6 sq. units",
   "1/3 sq. units",
   "1/2 sq. units",
   "2/3 sq. units"
  ],
  "answer": 0,
  "sol": "x² = x at x = 0 and 1, and x ≥ x² on [0, 1]. Area = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6 sq. units.",
  "src": "verified",
  "qid": "43244927303"
 },
 {
  "id": "2026-27",
  "year": 2026,
  "n": 27,
  "subject": "math",
  "topic": "statistics",
  "q": "Let the mean and variance of 12 observation be 9/2 and 4, respectively. Later on, it was observed that two observations were considered as 9 and 10 instead of 7 and 14 respectively. If the correct variance is m/n, where m and n are coprime, then m + n is equal to :",
  "options": [
   "316",
   "315",
   "314",
   "317"
  ],
  "answer": 3,
  "sol": "Σx = 12 × 9/2 = 54 and Σx² = 12(4 + (9/2)²) = 291. Replacing 9, 10 by 7, 14: Σx = 54 − 19 + 21 = 56 and Σx² = 291 − 181 + 245 = 355. Correct variance = 355/12 − (56/12)² = 355/12 − 196/9 = 281/36, so m + n = 281 + 36 = 317.",
  "src": "verified",
  "qid": "43244927304"
 },
 {
  "id": "2026-28",
  "year": 2026,
  "n": 28,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "If the curves x = y² and xy = k cut at right angles. Then the value of k is :",
  "options": [
   "1/(2√2)",
   "2",
   "4",
   "1/8"
  ],
  "answer": 0,
  "sol": "x = y² gives dy/dx = 1/(2y); xy = k gives dy/dx = −y/x. Cutting at right angles: (1/(2y))(−y/x) = −1 ⇒ x = 1/2, then y² = 1/2 ⇒ y = 1/√2 and k = xy = 1/(2√2).",
  "src": "verified",
  "qid": "43244927305"
 },
 {
  "id": "2026-29",
  "year": 2026,
  "n": 29,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nLet f be a function defined by f(x) = { (tan x)/x , x ≠ 0 ; 1 , x = 0 }\nAssertion (A) : x = 0 is point of minima of f.\nReason (R) : f′(0) = 0\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
  "options": [
   "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
   "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
   "(A) is correct but (R) is not correct",
   "(A) is not correct but (R) is correct"
  ],
  "answer": 1,
  "sol": "tan x/x = 1 + x²/3 + 2x⁴/15 + … > 1 = f(0) for small x ≠ 0, so x = 0 is a point of minima; f being even also gives f′(0) = 0. Both statements are true, but f′(0) = 0 by itself does not establish a minimum, so (R) is not the correct explanation of (A).",
  "src": "verified",
  "qid": "43244927306"
 },
 {
  "id": "2026-30",
  "year": 2026,
  "n": 30,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nLet A and B be two symmetric matrices of order 3.\nAssertion (A) : A (BA) and (AB)A are symmetric matrices.\nReason (R) : AB is symmetric matrix, if matrix multiplication of A with B is commutative.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
  "options": [
   "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
   "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
   "(A) is correct but (R) is not correct",
   "(A) is not correct but (R) is correct"
  ],
  "answer": 1,
  "sol": "A(BA) = ABA = (AB)A and (ABA)ᵀ = AᵀBᵀAᵀ = ABA, so both are symmetric for any symmetric A, B — (A) is true. (R) is also true (AB is symmetric iff AB = BA), but commutativity is not needed here, so (R) does not explain (A).",
  "src": "verified",
  "qid": "43244927307"
 },
 {
  "id": "2026-31",
  "year": 2026,
  "n": 31,
  "subject": "math",
  "topic": "sequences-series",
  "q": "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : The sequence 1/3, −1/2, 3/4, −9/8, _ _ _ is an AP.\nReason (R) : The constant sequence is the only sequence which is both an A.P. as well as G.P.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
  "options": [
   "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
   "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
   "(A) is correct but (R) is not correct",
   "(A) is not correct but (R) is correct"
  ],
  "answer": 3,
  "sol": "The ratios (−1/2)/(1/3) = (3/4)/(−1/2) = (−9/8)/(3/4) = −3/2 are constant, so the sequence is a GP, not an AP — (A) is false. A non-zero constant sequence is both an AP (d = 0) and a GP (r = 1) and is the only such sequence, so (R) is true.",
  "src": "verified",
  "qid": "43244927308"
 },
 {
  "id": "2026-32",
  "year": 2026,
  "n": 32,
  "subject": "math",
  "topic": "parabola",
  "q": "Arrange the following parabolas in increasing order of the length of their latus - rectum.\nA. y² = 8x\nB. 4x² + y = 0\nC. y² − 4y − 3x + 1 = 0\nD. y² − 4y + 4x = 0\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C, D",
   "B, C, A, D",
   "C, B, A, D",
   "B, C, D, A"
  ],
  "answer": 3,
  "sol": "Latus rectum = |4a|: A y² = 8x → 8; B x² = −y/4 → 1/4; C (y−2)² = 3(x+1) → 3; D (y−2)² = −4(x−1) → 4. Increasing order: B (1/4) < C (3) < D (4) < A (8).",
  "src": "verified",
  "qid": "43244927309"
 },
 {
  "id": "2026-33",
  "year": 2026,
  "n": 33,
  "subject": "math",
  "topic": "statistics",
  "q": "Arrange the following steps in sequence to find the variance of individual observations.\nA. Compute the mean X̄ of the given observation x, x₂, . . ., kₙ.\nB. Square the deviations obtained and obtain the sum Σᵢ₌₁ⁿ (xᵢ − X̄)²\nC. Divide the sum Σᵢ₌₁ⁿ (xᵢ − X̄)² by n.\nD. Take the deviations of the observations from mean i.e. xᵢ − X̄, i = 1, 2, . . ., n.\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C, D",
   "A, D, B, C",
   "A, C, B, D",
   "B, C, D, A"
  ],
  "answer": 1,
  "sol": "Variance is computed by first finding the mean X̄ (A), then the deviations xᵢ − X̄ (D), then squaring and summing them (B), and finally dividing the sum by n (C). Sequence: A, D, B, C.",
  "src": "verified",
  "qid": "43244927310"
 },
 {
  "id": "2026-34",
  "year": 2026,
  "n": 34,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "Arrange the following determinants in decreasing order.\nA. |1 3 5; 2 6 10; 31 11 38| (3×3 determinant, rows: 1 3 5 / 2 6 10 / 31 11 38)\nB. |67 19 21; 39 13 14; 81 24 26| (3×3 determinant, rows: 67 19 21 / 39 13 14 / 81 24 26)\nC. |1 −3 2; 4 −1 2; 3 5 2| (3×3 determinant, rows: 1 −3 2 / 4 −1 2 / 3 5 2)\nD. |1 4 9; 4 9 16; 9 16 25| (3×3 determinant, rows: 1 4 9 / 4 9 16 / 9 16 25)\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C, D",
   "B, A, D, C",
   "C, D, A, B",
   "C, A, D, B"
  ],
  "answer": 3,
  "sol": "A has R₂ = 2R₁ ⇒ 0. B = 67(338−336) − 19(1014−1134) + 21(936−1053) = 134 + 2280 − 2457 = −43. C = 2(23 − 14 + 11) = 40. D = (225−256) − 4(100−144) + 9(64−81) = −31 + 176 − 153 = −8. Decreasing: C(40) > A(0) > D(−8) > B(−43).",
  "src": "verified",
  "qid": "43244927311"
 },
 {
  "id": "2026-35",
  "year": 2026,
  "n": 35,
  "subject": "math",
  "topic": "limits",
  "q": "Which of the following statement are false about lim(y→0) [√(1 + √(1 + y⁴)) − √2] / y⁴ ?\nA. Limit exists and equals 1/(4√2)\nB. Limit does not exist\nC. Limit exists and equals 1/(2√2)\nD. Limits exists and equal 1/(2√2(√2 + 1))\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C only",
   "A, B, D only",
   "B, C, D only",
   "A, C, D only"
  ],
  "answer": 2,
  "sol": "√(1+y⁴) ≈ 1 + y⁴/2, so √(1+√(1+y⁴)) ≈ √(2 + y⁴/2) ≈ √2(1 + y⁴/8); the numerator ≈ (√2/8)y⁴ and the limit = √2/8 = 1/(4√2). Thus statement A is true while B, C and D are false.",
  "src": "verified",
  "qid": "43244927312"
 },
 {
  "id": "2026-36",
  "year": 2026,
  "n": 36,
  "subject": "math",
  "topic": "circles",
  "q": "Which of the following statement are false about two circles whose equations are given below ?\nx² + y² − 10x − 10y + 41 = 0 and\nx² + y² − 22x − 10y + 137 = 0\nA. Circles have same centre\nB. Circles have no meeting point\nC. Circles have only one meeting point\nD. Circles have two meeting points\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C only",
   "B, C, D only",
   "A, B, D only",
   "A, C, D only"
  ],
  "answer": 2,
  "sol": "Centres are (5, 5) and (11, 5) with radii √(25+25−41) = 3 and √(121+25−137) = 3. Distance between centres = 6 = r₁ + r₂, so the circles touch externally at exactly one point: only C is true, and A, B, D are false.",
  "src": "verified",
  "qid": "43244927313"
 },
 {
  "id": "2026-37",
  "year": 2026,
  "n": 37,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "Let S and T be symmetric matrices of the same order, which of the following statements are true ?\nA. S + T is a symmetric matrix\nB. ST − TS is a skew symmetric matrix\nC. ST + TS is a symmetric matrix\nD. ST − TS is a symmetric matrix\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C only",
   "A, B, D only",
   "B, C, D only",
   "A, C, D only"
  ],
  "answer": 0,
  "sol": "(S+T)ᵀ = S+T (A true); (ST−TS)ᵀ = TS − ST = −(ST−TS), so it is skew-symmetric (B true, D false); (ST+TS)ᵀ = TS + ST = ST+TS (C true). Hence A, B, C only.",
  "src": "verified",
  "qid": "43244927314"
 },
 {
  "id": "2026-38",
  "year": 2026,
  "n": 38,
  "subject": "math",
  "topic": "sequences-series",
  "q": "Match List - I with List - II.\nList - I\nA. (√2 + 1) + 1 + (√2 − 1) + . . . ∞\nB. 1/2 + 1/3² + 1/2³ + 1/3⁴ + 1/2⁵ + 1/3⁶ + . . . ∞\nC. 6^(1/2) × 6^(1/4) × 6^(1/8) . . . ∞\nD. 8 + 4√2 + 4 + . . . ∞\nList - II\nI. 19/24\nII. 6\nIII. 8(2 + √2)\nIV. (4 + 3√2)/2\nChoose the correct answer from the options given below :",
  "options": [
   "A-I, B-II, C-III, D-IV",
   "A-IV, B-I, C-II, D-III",
   "A-IV, B-I, C-III, D-II",
   "A-I, B-IV, C-III, D-II"
  ],
  "answer": 1,
  "sol": "A: GP with a = √2+1, r = √2−1 ⇒ S = (√2+1)/(2−√2) = (4+3√2)/2 (IV). B: (1/2)/(1−1/4) + (1/9)/(1−1/9) = 2/3 + 1/8 = 19/24 (I). C: 6^(1/2+1/4+1/8+…) = 6¹ = 6 (II). D: a = 8, r = 1/√2 ⇒ 8/(1−1/√2) = 8(2+√2) (III).",
  "src": "verified",
  "qid": "43244927315"
 },
 {
  "id": "2026-39",
  "year": 2026,
  "n": 39,
  "subject": "math",
  "topic": "probability",
  "q": "Match List - I with List - II.\nList - I (Description of the Event) | List - II (Set theoretic Notation)\nA. Neither A nor B | I. (A∩B̄) ∪ (Ā∩B)\nB. At least one of A, B or C | II. Ā∩B̄\nC. Exactly one of A and B | III. A∪B∪C\nD. All three of A, B and C | IV. A∩B∩C\nChoose the correct answer from the options given below :",
  "options": [
   "A-I, B-II, C-III, D-IV",
   "A-II, B-III, C-I, D-IV",
   "A-II, B-I, C-IV, D-III",
   "A-II, B-IV, C-I, D-III"
  ],
  "answer": 1,
  "sol": "Neither A nor B = Ā∩B̄ (II); at least one of A, B, C = A∪B∪C (III); exactly one of A and B = (A∩B̄)∪(Ā∩B) (I); all three = A∩B∩C (IV). Hence A-II, B-III, C-I, D-IV.",
  "src": "verified",
  "qid": "43244927316"
 },
 {
  "id": "2026-40",
  "year": 2026,
  "n": 40,
  "subject": "math",
  "topic": "differentiation",
  "q": "Match List - I with List - II.\nList - I | List - II\nA. d/dx(cos⁻¹x) | I. −1/(1+x²)\nB. d/dx(cot⁻¹x) | II. 1/(|x|√(x²−1))\nC. d/dx(cosec⁻¹x) | III. −1/√(1−x²)\nD. d/dx(sec⁻¹x) | IV. −1/(|x|√(x²−1))\nChoose the correct answer from the options given below :",
  "options": [
   "A-I, B-II, C-III, D-IV",
   "A-II, B-III, C-IV, D-I",
   "A-III, B-IV, C-I, D-II",
   "A-III, B-I, C-IV, D-II"
  ],
  "answer": 3,
  "sol": "d/dx(cos⁻¹x) = −1/√(1−x²) (III); d/dx(cot⁻¹x) = −1/(1+x²) (I); d/dx(cosec⁻¹x) = −1/(|x|√(x²−1)) (IV); d/dx(sec⁻¹x) = 1/(|x|√(x²−1)) (II). So A-III, B-I, C-IV, D-II.",
  "src": "verified",
  "qid": "43244927317"
 },
 {
  "id": "2026-41",
  "year": 2026,
  "n": 41,
  "subject": "computer",
  "topic": "os-basics",
  "q": "The occurrence of an event is usually signaled by an interrupt from software by executing a special operation, which is called as ________.",
  "options": [
   "System call",
   "Bootstrap Program",
   "Service Routine",
   "Interrupt - Vector"
  ],
  "answer": 0,
  "sol": "A program requests an OS service by executing a special instruction that raises a software interrupt (trap); this mechanism is the system call.",
  "src": "verified",
  "qid": "43244927318"
 },
 {
  "id": "2026-42",
  "year": 2026,
  "n": 42,
  "subject": "computer",
  "topic": "os-basics",
  "q": "The target thread periodically checks whether it should terminate, allowing it an opportunity to terminate itself in an orderly fashion. This is know as :",
  "options": [
   "Synchronous Cancellation",
   "Asynchronous Cancellation",
   "Default Cancellation",
   "Deferred Cancellation"
  ],
  "answer": 3,
  "sol": "In deferred cancellation the target thread periodically checks whether it should terminate and then exits in an orderly fashion; asynchronous cancellation terminates it immediately.",
  "src": "verified",
  "qid": "43244927319"
 },
 {
  "id": "2026-43",
  "year": 2026,
  "n": 43,
  "subject": "computer",
  "topic": "os-basics",
  "q": "Cooperating process require an Interprocess communication mechanism. This works on which of the following fundamental models ?\nA. Shared Memory\nB. Cascading Termination\nC. Message Passing\nD. Cooperating\nChoose the correct answer from the options given below :",
  "options": [
   "C and D only",
   "A and C only",
   "A and D only",
   "B and D only"
  ],
  "answer": 1,
  "sol": "The two fundamental IPC models are shared memory (A) and message passing (C). Cascading termination and cooperating processes are not IPC models, so A and C only.",
  "src": "verified",
  "qid": "43244927320"
 },
 {
  "id": "2026-44",
  "year": 2026,
  "n": 44,
  "subject": "computer",
  "topic": "cpu-scheduling",
  "q": "Match List - I with List - II.\nList - I (Scheduling) | List - II (Description)\nA. First-Come, First Served Scheduling | I. CPU is allocated to the process with the highest priority\nB. Shortest-Job-First Scheduling | II. The Process that requests the CPU first is allocated the CPU first.\nC. Priority Scheduling | III. The algorithm associates with each process the length of the next CPU burst\nD. Round - Robin Scheduling | IV. A pre-emption is added to Switch between process\nChoose the correct answer from the options given below :",
  "options": [
   "A-III, B-II, C-IV, D-I",
   "A-II, B-III, C-IV, D-I",
   "A-II, B-III, C-I, D-IV",
   "A-III, B-II, C-I, D-IV"
  ],
  "answer": 2,
  "sol": "FCFS allocates the CPU to the process that requests it first (II); SJF uses the length of the next CPU burst (III); priority scheduling picks the highest-priority process (I); round robin adds preemption through a time quantum (IV). Hence A-II, B-III, C-I, D-IV.",
  "src": "verified",
  "qid": "43244927321"
 },
 {
  "id": "2026-45",
  "year": 2026,
  "n": 45,
  "subject": "computer",
  "topic": "synchronization",
  "q": "Which of the following requirement must be satisfied to solve a critical section problem ?\nA. Mutual Exclusion\nB. Race Condition\nC. Progress\nD. Bounded waiting\nChoose the correct answer from the options given below :",
  "options": [
   "A, B and D only",
   "A, C and D only",
   "B, C and D only",
   "A, B and C only"
  ],
  "answer": 1,
  "sol": "A solution to the critical-section problem must satisfy mutual exclusion, progress and bounded waiting. A race condition is the defect to be prevented, not a requirement, so A, C and D only.",
  "src": "verified",
  "qid": "43244927322"
 },
 {
  "id": "2026-46",
  "year": 2026,
  "n": 46,
  "subject": "computer",
  "topic": "synchronization",
  "q": "Which state occurs when two or more processes are waiting indefinitely for an event that can be caused only by one of the waiting processes.",
  "options": [
   "Deadlock state",
   "Synchronisation state",
   "Resource allocation state",
   "Preemption state"
  ],
  "answer": 0,
  "sol": "When each process in a set waits indefinitely for an event that only another waiting process in the set can cause, the processes are deadlocked — the deadlock state.",
  "src": "verified",
  "qid": "43244927323"
 },
 {
  "id": "2026-47",
  "year": 2026,
  "n": 47,
  "subject": "computer",
  "topic": "memory-management",
  "q": "________ is a memory management scheme that permits the physical address space of a process to be non contiguous.",
  "options": [
   "Dynamic loading",
   "Address binding",
   "Paging",
   "Partitioning"
  ],
  "answer": 2,
  "sol": "Paging divides the logical address space into fixed-size pages that may be placed in any free frames, so a process’s physical address space need not be contiguous.",
  "src": "verified",
  "qid": "43244927324"
 },
 {
  "id": "2026-48",
  "year": 2026,
  "n": 48,
  "subject": "computer",
  "topic": "memory-management",
  "q": "Sequence the following to compute the effective access time needed to service a page fault.\nA. Receive an interrupt from the disk I/o subsystem\nB. Trap the operating system and save the user registers and process state\nC. Determine that the interrupt was a page fault\nD. Correct the page table and other tables to show that the desired page is now in memory\nE. Restore the user registers, process state and new page table, and then resume the interrupted instruction\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C, D and E",
   "B, C, D, E and A",
   "A, D, B, C and E",
   "B, C, A, D and E"
  ],
  "answer": 3,
  "sol": "First trap to the OS and save registers/process state (B), determine that the interrupt was a page fault (C), issue the disk read and later receive the disk I/O interrupt (A), correct the page table (D), then restore state and resume the instruction (E): B, C, A, D, E.",
  "src": "verified",
  "qid": "43244927325"
 },
 {
  "id": "2026-49",
  "year": 2026,
  "n": 49,
  "subject": "computer",
  "topic": "synchronization",
  "q": "Arrange the following semaphore operations in the correct sequence for the producer process in the Bounded - Buffer Problem using semaphores empty, full, and mutex.\nA. Signal (full) → indicating that the new item has been produced and added to the buffer\nB. Wait (empty) → Checks if there is space in the buffer to add new item\nC. Product an item and store it in the buffer\nD. Wait (mutex) → centers the critical section to insert the item safely\nE. Signal (mutex) → Leaves the critical section after inserting the item\nChoose the correct answer from the options given below :",
  "options": [
   "A, E, C, B, D",
   "C, B, A, D, E",
   "D, E, A, C, B",
   "B, D, C, E, A"
  ],
  "answer": 3,
  "sol": "The producer does wait(empty) for a free slot (B), wait(mutex) to enter the critical section (D), produces and inserts the item (C), signal(mutex) to leave (E), then signal(full) to announce the new item (A): B, D, C, E, A.",
  "src": "verified",
  "qid": "43244927326"
 },
 {
  "id": "2026-50",
  "year": 2026,
  "n": 50,
  "subject": "computer",
  "topic": "file-io-systems",
  "q": "Match List - I with List - II.\nList - I (Registers) | List - II (Description)\nA. Context Register | I. Read by the Host to get input\nB. Status Register | II. Written by the host to sent output\nC. Data - in Register | III. Contain bits that can be read by the host\nD. Data - out Register | IV. Can be written by the host to start a command\nChoose the correct answer from the options given below :",
  "options": [
   "A-I, B-II, C-III, D-IV",
   "A-IV, B-III, C-I, D-II",
   "A-III, B-IV, C-II, D-I",
   "A-I, B-II, C-IV, D-III"
  ],
  "answer": 1,
  "sol": "The context (command) register is written by the host to start a command (IV); the status register contains bits read by the host (III); data-in is read by the host to get input (I); data-out is written by the host to send output (II). Hence A-IV, B-III, C-I, D-II.",
  "src": "verified",
  "qid": "43244927327"
 },
 {
  "id": "2026-51",
  "year": 2026,
  "n": 51,
  "subject": "computer",
  "topic": "synchronization",
  "q": "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : Deadlocks occur in a multi programming environment when each thread in a set is waiting for an event that can be caused only by another thread in the same set.\nReason (R) : A thread must always request a resource before using it and release it after using it. If requested resources are not available the thread enters a waiting state until the resources becomes free.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
  "options": [
   "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
   "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
   "(A) is correct but (R) is not correct",
   "(A) is not correct but (R) is correct"
  ],
  "answer": 1,
  "sol": "Both statements are true: deadlock is mutual waiting inside a set of threads, and a thread requests a resource before use, releases it after use and waits if it is unavailable. But that request–wait protocol alone does not explain deadlock (all four necessary conditions must hold together), so (R) is not the correct explanation of (A).",
  "src": "verified",
  "qid": "43244927328"
 },
 {
  "id": "2026-52",
  "year": 2026,
  "n": 52,
  "subject": "computer",
  "topic": "stacks-queues",
  "q": "Which of the following is NOT an application of stack ?",
  "options": [
   "Towers of Hanoi",
   "Evaluation of Postfix expression",
   "Recursion",
   "Priority Queue"
  ],
  "answer": 3,
  "sol": "Towers of Hanoi, postfix evaluation and recursion all rely on LIFO stacks. A priority queue serves elements by priority (typically a heap), not by LIFO order, so it is not a stack application.",
  "src": "verified",
  "qid": "43244927329"
 },
 {
  "id": "2026-53",
  "year": 2026,
  "n": 53,
  "subject": "computer",
  "topic": "graphs",
  "q": "In a ________ search, we begin search at a starting node, and when we come across a dead end then we backtrack.",
  "options": [
   "Breadth first",
   "Connected",
   "Depth first",
   "Bubble"
  ],
  "answer": 2,
  "sol": "Depth-first search goes as deep as possible from the start node along each branch and backtracks when it reaches a dead end; BFS instead explores level by level.",
  "src": "verified",
  "qid": "43244927330"
 },
 {
  "id": "2026-54",
  "year": 2026,
  "n": 54,
  "subject": "computer",
  "topic": "trees",
  "q": "A tree used to represent arithmetic expressions is called ________ tree.",
  "options": [
   "Threaded",
   "Game",
   "Red-Black",
   "Expression"
  ],
  "answer": 3,
  "sol": "An expression tree represents an arithmetic expression with operators at internal nodes and operands at the leaves; its inorder traversal gives the infix expression.",
  "src": "verified",
  "qid": "43244927331"
 },
 {
  "id": "2026-55",
  "year": 2026,
  "n": 55,
  "subject": "computer",
  "topic": "linked-lists",
  "q": "In a ________ linked list, the last node's link field points to the first node of the list.",
  "options": [
   "Circular",
   "Linear",
   "Sequential",
   "Indexed"
  ],
  "answer": 0,
  "sol": "In a circular linked list the last node’s link field points back to the first node instead of NULL, so traversal can continue round the list.",
  "src": "verified",
  "qid": "43244927332"
 },
 {
  "id": "2026-56",
  "year": 2026,
  "n": 56,
  "subject": "computer",
  "topic": "sorting-searching",
  "q": "Arrange the following time complexities in increasing order :\nA. Linear search worst case\nB. Quick sort expected running time\nC. Binary search best case\nD. Bubble sort worst case\nChoose the correct answer from the options given below :",
  "options": [
   "A, C, B, D",
   "C, D, B, A",
   "C, A, B, D",
   "A, B, C, D"
  ],
  "answer": 2,
  "sol": "Binary search best case O(1) (C) < linear search worst case O(n) (A) < quick sort expected O(n log n) (B) < bubble sort worst case O(n²) (D). Increasing order: C, A, B, D.",
  "src": "verified",
  "qid": "43244927333"
 },
 {
  "id": "2026-57",
  "year": 2026,
  "n": 57,
  "subject": "computer",
  "topic": "graphs",
  "q": "Match List - I with List - II.\nList - I | List - II\nA. Minimum Spanning Tree | I. Height balanced\nB. Topological Sort | II. Stack\nC. Recursion | III. Kruskal's Algorithm\nD. AVL Trees | IV. DFS\nChoose the correct answer from the options given below :",
  "options": [
   "A-I, B-II, C-III, D-IV",
   "A-IV, B-III, C-II, D-I",
   "A-II, B-I, C-III, D-IV",
   "A-III, B-IV, C-II, D-I"
  ],
  "answer": 3,
  "sol": "Minimum spanning tree is built by Kruskal’s algorithm (III); topological sort uses DFS finishing times (IV); recursion is implemented with a stack (II); AVL trees are height-balanced (I). Hence A-III, B-IV, C-II, D-I.",
  "src": "verified",
  "qid": "43244927334"
 },
 {
  "id": "2026-58",
  "year": 2026,
  "n": 58,
  "subject": "computer",
  "topic": "graphs",
  "q": "Match List - I with List - II.\nList - I | List - II\nA. Breadth first search | I. Shortest paths\nB. Sparse Graph | II. Adjacency list representation\nC. Collision Resolution | III. Open addressing\nD. Linked list | IV. Self referential structures\nChoose the correct answer from the options given below :",
  "options": [
   "A-I, B-II, C-III, D-IV",
   "A-I, B-II, C-IV, D-III",
   "A-II, B-I, C-III, D-IV",
   "A-IV, B-III, C-II, D-I"
  ],
  "answer": 0,
  "sol": "BFS yields shortest paths in an unweighted graph (I); a sparse graph is best stored as adjacency lists (II); collisions are resolved by open addressing (III); a linked-list node is a self-referential structure (IV). Hence A-I, B-II, C-III, D-IV.",
  "src": "verified",
  "qid": "43244927335"
 },
 {
  "id": "2026-59",
  "year": 2026,
  "n": 59,
  "subject": "computer",
  "topic": "linked-lists",
  "q": "Consider a procedure LIST -SEARCH (L, K) finds the first elements with key K in list L by simple linear search, returning a pointer to its element. Arrange the following according to correct order of the execution.\nA. x = L.head\nB. While x ≠ NIL and x.key ≠ K\nC. return x\nD. x = x.next\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, D, C",
   "B, C, D, A",
   "A, D, B, C",
   "A, B, C, D"
  ],
  "answer": 0,
  "sol": "LIST-SEARCH sets x = L.head (A), loops while x ≠ NIL and x.key ≠ K (B) advancing x = x.next (D), and finally returns x (C). Order: A, B, D, C.",
  "src": "verified",
  "qid": "43244927336"
 },
 {
  "id": "2026-60",
  "year": 2026,
  "n": 60,
  "subject": "computer",
  "topic": "stacks-queues",
  "q": "Which of the following algorithms have same order of complexity ?\nA. Deletion from Queue\nB. Worst case Search in Binary Search tree\nC. Insertion in Stack\nD. Quick Sort worst Case\nChoose the correct answer from the options given below :",
  "options": [
   "C and D only",
   "A and C only",
   "A and B only",
   "B and C only"
  ],
  "answer": 1,
  "sol": "Deletion from a queue and insertion (push) into a stack are both O(1). Worst-case BST search is O(n) and quick sort’s worst case is O(n²), so only A and C share the same order.",
  "src": "verified",
  "qid": "43244927337"
 },
 {
  "id": "2026-61",
  "year": 2026,
  "n": 61,
  "subject": "computer",
  "topic": "graphs",
  "q": "Which of the following statements are correct ?\nA. In a directed graph, the sum of lengths of all the adjacency list is |E|.\nB. The adjacency matrix requires θ(V²) memory.\nC. In an undirected graph, the sum of lengths of all the adjacency list is |E|.\nD. The memory requirement of adjacency list is dependent on the number of edges in the graph.\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C only",
   "B, C, D only",
   "A, B, D only",
   "A, C, D only"
  ],
  "answer": 2,
  "sol": "In a directed graph each edge appears in exactly one adjacency list, so the sum of lengths is |E| (A true); in an undirected graph each edge appears twice, giving 2|E| (C false). An adjacency matrix needs Θ(V²) space (B true) while adjacency lists need Θ(V+E), i.e. depend on the number of edges (D true). Hence A, B, D only.",
  "src": "verified",
  "qid": "43244927338"
 },
 {
  "id": "2026-62",
  "year": 2026,
  "n": 62,
  "subject": "computer",
  "topic": "advanced-trees",
  "q": "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : The binary search tree property allows to print out all the keys in a binary search tree in a sorted order by a simple recursive algorithm called an inorder tree walk.\nReason (R) : The inorder tree walk algorithm prints the key of the root of subtree between printing the values in its left subtree and printing those in its right subtree.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
  "options": [
   "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
   "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
   "(A) is correct but (R) is not correct",
   "(A) is not correct but (R) is correct"
  ],
  "answer": 0,
  "sol": "An inorder walk prints the left subtree, then the root key, then the right subtree; combined with the BST property (left keys < root < right keys) this outputs all keys in sorted order. Both statements are correct and (R) is the correct explanation of (A).",
  "src": "verified",
  "qid": "43244927339"
 },
 {
  "id": "2026-63",
  "year": 2026,
  "n": 63,
  "subject": "computer",
  "topic": "arrays-matrices",
  "q": "The length or the number of data elements of the array can be obtained from the index set by which of the following formula ?",
  "options": [
   "Lower Bound − Upperbound − 1",
   "Upperbound − Lowerbound + 1",
   "Lowerbound − Upperbound + 1",
   "Upperbound + Lowerbound − 1"
  ],
  "answer": 1,
  "sol": "The number of elements equals Upper bound − Lower bound + 1; e.g. indices 1 to 10 give 10 − 1 + 1 = 10 elements.",
  "src": "verified",
  "qid": "43244927340"
 },
 {
  "id": "2026-64",
  "year": 2026,
  "n": 64,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "A half adder has :",
  "options": [
   "One input and two outputs",
   "Two inputs and two outputs",
   "Three inputs and one output",
   "Two inputs and one output"
  ],
  "answer": 1,
  "sol": "A half adder adds two bits A and B and gives two outputs: Sum = A ⊕ B and Carry = A·B. So it has two inputs and two outputs.",
  "src": "verified",
  "qid": "43244927341"
 },
 {
  "id": "2026-65",
  "year": 2026,
  "n": 65,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Which of the following is a Universal logic gate ?",
  "options": [
   "AND",
   "OR",
   "NAND",
   "XOR"
  ],
  "answer": 2,
  "sol": "NAND is a universal gate: NOT, AND and OR can all be realised using NAND gates alone (NOR is the other universal gate).",
  "src": "verified",
  "qid": "43244927342"
 },
 {
  "id": "2026-66",
  "year": 2026,
  "n": 66,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "The complement of (A+B) with an overbar over the entire (A+B) is :",
  "options": [
   "A̅ + B̅",
   "A̅ · B̅",
   "A + B",
   "A · B̅"
  ],
  "answer": 2,
  "sol": "The expression already carries a bar over the whole (A+B); complementing it again gives a double complement, and ((A+B)′)′ = A+B by the involution law. Hence the result is A + B.",
  "src": "verified",
  "qid": "43244927343",
  "flag": "stem wording is ambiguous: a single complement of (A+B) would be A̅·B̅ (De Morgan); the keyed A+B follows from complementing the already-barred expression."
 },
 {
  "id": "2026-67",
  "year": 2026,
  "n": 67,
  "subject": "computer",
  "topic": "flip-flops",
  "q": "A JK flip flop behaves as a T flip flop when :",
  "options": [
   "J = 0, K = 1",
   "J = 1, K = 0",
   "J = 1, K = 1",
   "J = 0, K = 0"
  ],
  "answer": 2,
  "sol": "With J = K = 1 the JK flip-flop toggles on every clock pulse (Qₙ₊₁ = Q̄ₙ), which is exactly the behaviour of a T flip-flop with T = 1.",
  "src": "verified",
  "qid": "43244927344"
 },
 {
  "id": "2026-68",
  "year": 2026,
  "n": 68,
  "subject": "computer",
  "topic": "registers-counters",
  "q": "The fundamental function of a register in digital circuits is to :",
  "options": [
   "Perform Arithmetic operations",
   "Store Binary information",
   "Compare two numbers",
   "Encode input signals"
  ],
  "answer": 1,
  "sol": "A register is a group of flip-flops sharing a clock, used to store n bits of binary information (with optional load/shift); arithmetic and comparison are done by other units.",
  "src": "verified",
  "qid": "43244927345"
 },
 {
  "id": "2026-69",
  "year": 2026,
  "n": 69,
  "subject": "computer",
  "topic": "flip-flops",
  "q": "Given below are two statements : one is labelled as Assertion (A) and the other is labelled as Reason (R).\nAssertion (A) : flop flops are used in counters and registers.\nReason (R) : flip flops are combinational circuits that store data temporarily.\nIn the light of the above statements, choose the most appropriate answer from the options given below :",
  "options": [
   "Both (A) and (R) are correct and (R) is the correct explanation of (A)",
   "Both (A) and (R) are correct but (R) is not the correct explanation of (A)",
   "(A) is correct but (R) is not correct",
   "(A) is not correct but (R) is correct"
  ],
  "answer": 2,
  "sol": "Flip-flops store one bit and are indeed the building blocks of counters and registers, so (A) is correct. But they are sequential (clocked, state-holding) elements, not combinational circuits, so (R) is incorrect.",
  "src": "verified",
  "qid": "43244927346"
 },
 {
  "id": "2026-70",
  "year": 2026,
  "n": 70,
  "subject": "computer",
  "topic": "registers-counters",
  "q": "Match List - I with List - II.\nList - I | List - II\nA. Decoder | I. Selects one input out of many\nB. Multiplexer | II. Converts binary input into 2ⁿ outputs\nC. Encoder | III. Converts 2ⁿ inputs into binary code\nD. Demultiplexer | IV. Routes one input to several outputs\nChoose the correct answer from the options given below :",
  "options": [
   "A-I, B-II, C-III, D-IV",
   "A-II, B-I, C-III, D-IV",
   "A-III, B-II, C-IV, D-I",
   "A-IV, B-III, C-II, D-I"
  ],
  "answer": 1,
  "sol": "A decoder converts n binary inputs into 2ⁿ outputs (II); a multiplexer selects one input out of many (I); an encoder converts 2ⁿ inputs into a binary code (III); a demultiplexer routes one input to one of several outputs (IV). Hence A-II, B-I, C-III, D-IV.",
  "src": "verified",
  "qid": "43244927347"
 },
 {
  "id": "2026-71",
  "year": 2026,
  "n": 71,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Match List - I with List - II.\nList - I | List - II\nA. AND | I. output 1 only if both inputs are 1\nB. OR | II. output 1 if any input is 1\nC. NAND | III. output 0 only if both inputs are 1\nD. NOR | IV. output 1 only if both inputs are 0\nChoose the correct answer from the options given below :",
  "options": [
   "A-IV, B-III, C-II, D-I",
   "A-I, B-II, C-III, D-IV",
   "A-I, B-III, C-IV, D-II",
   "A-II, B-I, C-IV, D-III"
  ],
  "answer": 1,
  "sol": "AND gives 1 only when both inputs are 1 (I); OR gives 1 if any input is 1 (II); NAND gives 0 only when both inputs are 1 (III); NOR gives 1 only when both inputs are 0 (IV). Hence A-I, B-II, C-III, D-IV.",
  "src": "verified",
  "qid": "43244927348"
 },
 {
  "id": "2026-72",
  "year": 2026,
  "n": 72,
  "subject": "computer",
  "topic": "kmaps",
  "q": "Which of the following are Combinational Circuit ?\nA. Half adder\nB. SR flip-flop\nC. Full adder\nD. D flip-flop\nChoose the correct answer from the options given below :",
  "options": [
   "A and C only",
   "B and D only",
   "B, C, D only",
   "A, B, C, D"
  ],
  "answer": 0,
  "sol": "Half adder and full adder outputs depend only on the present inputs, so they are combinational. SR and D flip-flops hold state and are clocked, hence sequential. So A and C only.",
  "src": "verified",
  "qid": "43244927349"
 },
 {
  "id": "2026-73",
  "year": 2026,
  "n": 73,
  "subject": "computer",
  "topic": "kmaps",
  "q": "Which of the following are characteristics of a Combinational Circuit ?\nA. Output depends only on present input\nB. Output depends only on past input\nC. It has no memory element\nD. It uses flip flops to store data\nChoose the correct answer from the options given below :",
  "options": [
   "A and B only",
   "A and C only",
   "B and D only",
   "C and D only"
  ],
  "answer": 1,
  "sol": "In a combinational circuit the output depends only on the present inputs (A) and there is no memory element (C). Dependence on past inputs and the use of flip-flops describe sequential circuits, so B and D are wrong.",
  "src": "verified",
  "qid": "43244927350"
 },
 {
  "id": "2026-74",
  "year": 2026,
  "n": 74,
  "subject": "computer",
  "topic": "kmaps",
  "q": "Arrange the following steps of K-Map simplification in the correct order.\nA. Write the minimized SOP/POS expression\nB. Plot the truth table outputs (1ₛ and 0ₛ) on the K Map\nC. Identify the prime implicants and essential prime implicants\nD. Draw groups (loops) of adjacent 1ₛ (or 0ₛ) that are powers of 2\nChoose the correct answer from the options given below :",
  "options": [
   "A, B, C, D",
   "B, C, A, D",
   "C, A, B, D",
   "B, D, C, A"
  ],
  "answer": 3,
  "sol": "First plot the truth-table 1s/0s on the K-map (B), then loop adjacent cells in groups of size 2ᵏ (D), identify the prime and essential prime implicants (C), and finally write the minimized SOP/POS expression (A): B, D, C, A.",
  "src": "verified",
  "qid": "43244927351"
 },
 {
  "id": "2026-75",
  "year": 2026,
  "n": 75,
  "subject": "computer",
  "topic": "memory",
  "q": "Arrange the following steps for retrieving data from the memory unit.\nA. The Memory Address Register (MAR) sends the address to memory chips\nB. The address is placed on the address bus\nC. The control unit sends a signal\nD. The data is retrieved and placed in to the Memory Data Register (MDR)\nChoose the correct answer from the options given below :",
  "options": [
   "D, C, B, A",
   "A, B, C, D",
   "A, C, D, B",
   "B, D, A, C"
  ],
  "answer": 1,
  "sol": "The MAR supplies the address to the memory chips (A), the address is placed on the address bus (B), the control unit issues the read signal (C), and the word read out is placed in the MDR (D): A, B, C, D.",
  "src": "verified",
  "qid": "43244927352"
 }
]
