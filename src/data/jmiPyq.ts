import type { PyqQuestion } from '../types.ts'
// JMI MCA (Paper Code M54) Previous Year Questions — FULL papers 2022–2025 (100 questions each, 400 total).
// Provenance (src='paper'): transcribed from the scanned JMI entrance papers (Sets A/D); every answer
// independently solved and worked solutions written here. JMI does not publicly archive official answer
// keys, so answers are best-effort verified. The 2026 paper (J-CAT) is not freely available and is omitted.
// answer is 0-indexed into options; printed option order preserved. A few syllogisms carry 5 options.
// Items with a printed defect or an unreproducible scanned figure carry a 'flag' source note.

export const JMI_PYQS: PyqQuestion[] = [
 {
  "id": "2022-1",
  "year": 2022,
  "n": 1,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "The instructions for starting the computer are housed in ____",
  "options": [
   "RAM",
   "CD-ROM",
   "ROM chip",
   "None of these"
  ],
  "answer": 2,
  "sol": "The bootstrap loader / BIOS that starts the computer is stored in a non-volatile ROM chip.",
  "src": "paper"
 },
 {
  "id": "2022-2",
  "year": 2022,
  "n": 2,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "____ is the process of dividing the disk into tracks and sectors.",
  "options": [
   "Tracking",
   "Crashing",
   "Allotting",
   "Formatting"
  ],
  "answer": 3,
  "sol": "Formatting prepares a disk by organising it into tracks and sectors.",
  "src": "paper"
 },
 {
  "id": "2022-3",
  "year": 2022,
  "n": 3,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "In MICR, C stands for ....",
  "options": [
   "Computer",
   "Color",
   "Code",
   "Character"
  ],
  "answer": 3,
  "sol": "MICR = Magnetic Ink Character Recognition; C stands for Character.",
  "src": "paper"
 },
 {
  "id": "2022-4",
  "year": 2022,
  "n": 4,
  "subject": "computer",
  "topic": "networking",
  "q": "The terms Goodput, Throughput and Maximum throughput are most closely associated with which among the following in computers?",
  "options": [
   "Response Time",
   "Bit Rate",
   "Command Line Interface",
   "Random memory"
  ],
  "answer": 1,
  "sol": "Goodput, throughput and maximum throughput all describe data transfer rate, i.e. bit rate.",
  "src": "paper"
 },
 {
  "id": "2022-5",
  "year": 2022,
  "n": 5,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What will be the output of the following statement?  printf(3+\"goodbye\");",
  "options": [
   "goodbye",
   "bye",
   "odbye",
   "dbye"
  ],
  "answer": 3,
  "sol": "3+\"goodbye\" advances the string pointer past 'goo', so printf prints \"dbye\".",
  "src": "paper"
 },
 {
  "id": "2022-6",
  "year": 2022,
  "n": 6,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What will be the output of the following statements?  int i = 1, j; j = i- - -2; printf(\"%d\", j);",
  "options": [
   "-2",
   "-1",
   "-3",
   "0"
  ],
  "answer": 1,
  "sol": "With spaces the minuses are unary: i - (-(-2)) = i - 2 = 1 - 2 = -1.",
  "src": "paper"
 },
 {
  "id": "2022-7",
  "year": 2022,
  "n": 7,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What will be the output of the following statements?  int i = 1, j; j = - -i-2; printf(\"%d\", j);",
  "options": [
   "-2",
   "-1",
   "-3",
   "0"
  ],
  "answer": 1,
  "sol": "The spaced double minus is unary: -(-i) - 2 = i - 2 = 1 - 2 = -1 (not the -- decrement operator).",
  "src": "paper"
 },
 {
  "id": "2022-8",
  "year": 2022,
  "n": 8,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is the output of the following C program?  int main(){ char grade[] = {'A','B','C'}; printf(\"GRADE=%c, \", *grade); printf(\"GRADE=%d\", grade); return 0; }",
  "options": [
   "GRADE=some address of array, GRADE=A",
   "GRADE=A, GRADE=some address of array",
   "GRADE=A, GRADE=A",
   "Syntax error"
  ],
  "answer": 1,
  "sol": "*grade is 'A' (printed with %c); grade alone decays to the array's address, printed as a number with %d.",
  "src": "paper"
 },
 {
  "id": "2022-9",
  "year": 2022,
  "n": 9,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is the output of the following C program?  int main(){ int a[3] = {10,12,14}; a[1]=20; int i=0; while(i<3){ printf(\"%d \", a[i]); i++; } return 0; }",
  "options": [
   "20 12 14",
   "10 12 20",
   "10 20 14",
   "Run-time error"
  ],
  "answer": 2,
  "sol": "a[1] is overwritten with 20, so the array is {10,20,14} and is printed as 10 20 14.",
  "src": "paper"
 },
 {
  "id": "2022-10",
  "year": 2022,
  "n": 10,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which of the following is not a reserved keyword in C language?",
  "options": [
   "auto",
   "main",
   "case",
   "register"
  ],
  "answer": 1,
  "sol": "'main' is an ordinary identifier (a function name), not a reserved keyword; auto, case and register are keywords.",
  "src": "paper"
 },
 {
  "id": "2022-11",
  "year": 2022,
  "n": 11,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "The number of groups that can be made from 5 different green balls, 4 different blue balls and 3 different red balls, if at least 1 green and 1 blue ball is to be included, is",
  "options": [
   "3700",
   "3720",
   "4340",
   "3600"
  ],
  "answer": 1,
  "sol": "Green: 2^5 - 1 = 31, Blue: 2^4 - 1 = 15, Red: 2^3 = 8 (any). Total = 31 x 15 x 8 = 3720.",
  "src": "paper"
 },
 {
  "id": "2022-12",
  "year": 2022,
  "n": 12,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "In a unique hockey series between India & Pakistan, they decide to play on till a team wins 5 matches. The number of ways in which the series can be won if no match ends in a draw is",
  "options": [
   "126",
   "252",
   "225",
   "200"
  ],
  "answer": 1,
  "sol": "A win comes on the 5th success with 0-4 prior losses: C(4,4)+C(5,4)+C(6,4)+C(7,4)+C(8,4)=126 per team; x2 = 252.",
  "src": "paper"
 },
 {
  "id": "2022-13",
  "year": 2022,
  "n": 13,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "20 persons are sitting in a particular arrangement around a circular table. 3 persons are to be selected. The number of ways of selection of 3 persons such that no 2 were sitting adjacent to each other is",
  "options": [
   "600",
   "900",
   "800",
   "700"
  ],
  "answer": 2,
  "sol": "Non-consecutive selection on a circle: n/(n-k) x C(n-k,k) = 20/17 x C(17,3) = 20/17 x 680 = 800.",
  "src": "paper"
 },
 {
  "id": "2022-14",
  "year": 2022,
  "n": 14,
  "subject": "math",
  "topic": "probability",
  "q": "If A and B are two independent events in a sample space, then P(A̅/B̅) equals",
  "options": [
   "1 - P(A/B)",
   "1 - P(A̅/B)",
   "1 - P(B̅)",
   "1 - P(A)"
  ],
  "answer": 3,
  "sol": "For independent events A̅ and B̅ are independent too, so P(A̅/B̅) = P(A̅) = 1 - P(A).",
  "src": "paper"
 },
 {
  "id": "2022-15",
  "year": 2022,
  "n": 15,
  "subject": "math",
  "topic": "probability",
  "q": "100 identical coins, each with probability p of showing heads, are tossed. If 0<p<1 and the probability of showing heads on 50 coins equals that of heads showing on 51 coins, then the value of p is",
  "options": [
   "1/2",
   "49/101",
   "51/101",
   "52/101"
  ],
  "answer": 2,
  "sol": "C(100,50)p^50 q^50 = C(100,51)p^51 q^49 gives p/q = 51/50, so p = 51/101.",
  "src": "paper"
 },
 {
  "id": "2022-16",
  "year": 2022,
  "n": 16,
  "subject": "math",
  "topic": "discrete-math",
  "q": "At any time, the total number of people on the earth who shake hands an odd number of times is",
  "options": [
   "Odd",
   "Even",
   "Can't say",
   "Less information provided"
  ],
  "answer": 1,
  "sol": "By the handshaking lemma the number of vertices (people) of odd degree is always even.",
  "src": "paper"
 },
 {
  "id": "2022-17",
  "year": 2022,
  "n": 17,
  "subject": "math",
  "topic": "probability",
  "q": "Let 2 fair six-faced dice A and B be thrown simultaneously. If E₁ is the event that die A shows up 4, E₂ the event that die B shows up 2 and E₃ the event that the sum of the two numbers on the dice is odd, then which statement is false?",
  "options": [
   "E₁ and E₂ are independent",
   "E₂ and E₃ are independent",
   "E₁ and E₃ are independent",
   "E₁, E₂ and E₃ are independent"
  ],
  "answer": 3,
  "sol": "Pairwise they are independent, but A=4 and B=2 give an even sum, so P(E₁∩E₂∩E₃)=0 ≠ P(E₁)P(E₂)P(E₃); the joint independence claim is false.",
  "src": "paper"
 },
 {
  "id": "2022-18",
  "year": 2022,
  "n": 18,
  "subject": "math",
  "topic": "sequences-series",
  "q": "The sum of 3 numbers in A.P. is -3, and their product is 8. Then the sum of squares of the numbers is",
  "options": [
   "9",
   "10",
   "21",
   "12"
  ],
  "answer": 2,
  "sol": "Middle term a=-1; product -1(1-d²)=8 gives d²=9, numbers -4,-1,2, sum of squares 16+1+4 = 21.",
  "src": "paper"
 },
 {
  "id": "2022-19",
  "year": 2022,
  "n": 19,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If x, 2x+2, 3x+3 are in G.P., then the 4th term is",
  "options": [
   "27",
   "-27",
   "13.5",
   "-13.5"
  ],
  "answer": 3,
  "sol": "(2x+2)² = x(3x+3) gives x=-4 (x=-1 is rejected); terms -4,-6,-9 with ratio 3/2, so the 4th term is -9 x 3/2 = -13.5.",
  "src": "paper"
 },
 {
  "id": "2022-20",
  "year": 2022,
  "n": 20,
  "subject": "math",
  "topic": "sequences-series",
  "q": "In a sequence of 21 terms, the first 11 terms are in A.P. with common difference 2 and the last 11 terms are in G.P. with common ratio 2. If the middle term of the A.P. is equal to the middle term of the G.P., then the middle term of the entire sequence is",
  "options": [
   "-10/31",
   "10/31",
   "32/31",
   "-31/32"
  ],
  "answer": 0,
  "sol": "AP middle (6th) = a+10; GP first term (11th) = a+20, GP middle = 32(a+20). Equating gives a=-630/31, so the 11th term a+20 = -10/31.",
  "src": "paper"
 },
 {
  "id": "2022-21",
  "year": 2022,
  "n": 21,
  "subject": "math",
  "topic": "logarithms",
  "q": "If 1, log₉(3^(1-x) + 2) and log₃(4·3^x − 1) are in A.P., then x equals",
  "options": [
   "log₄3",
   "1 − log₃4",
   "1 − log₄3",
   "log₃4"
  ],
  "answer": 1,
  "sol": "2·(½)log₃(3^(1-x)+2) = 1 + log₃(4·3^x−1) leads to 12t²−5t−3=0 with t=3^x=3/4, so x = 1 − log₃4.",
  "src": "paper"
 },
 {
  "id": "2022-22",
  "year": 2022,
  "n": 22,
  "subject": "math",
  "topic": "discrete-math",
  "q": "\"Ram secures 100 marks in maths, then he will get a smartphone.\" The converse of this statement is",
  "options": [
   "If Ram will get a smartphone, then he does not secure 100 marks in maths.",
   "If Ram will not get a smartphone, then he secures 100 marks in maths.",
   "If Ram will get a smartphone, then he secures 100 marks in maths.",
   "Ram gets both the smartphone and the marks."
  ],
  "answer": 2,
  "sol": "The converse of p→q is q→p: 'If Ram gets a smartphone, then he secures 100 marks in maths.'",
  "src": "paper"
 },
 {
  "id": "2022-23",
  "year": 2022,
  "n": 23,
  "subject": "math",
  "topic": "discrete-math",
  "q": "Negation of q ∨ ∼(p ∧ r) is",
  "options": [
   "∼q ∧ ∼(p ∧ r)",
   "∼q ∧ (p ∧ r)",
   "∼q ∨ (p ∧ r)",
   "∼q ∨ ∼(p ∧ r)"
  ],
  "answer": 1,
  "sol": "∼(q ∨ ∼(p∧r)) = ∼q ∧ (p∧r) by De Morgan's law and double negation.",
  "src": "paper"
 },
 {
  "id": "2022-24",
  "year": 2022,
  "n": 24,
  "subject": "math",
  "topic": "statistics",
  "q": "The median of a set of 9 distinct observations is 20.5. If each of the largest 4 observations of the set is increased by 2, then the median of the new set is",
  "options": [
   "Is increased by 2",
   "Is decreased by 2",
   "Is two times the original median",
   "Remains same as that of the original set"
  ],
  "answer": 3,
  "sol": "The median is the 5th value; changing only the top 4 observations leaves it unchanged.",
  "src": "paper"
 },
 {
  "id": "2022-25",
  "year": 2022,
  "n": 25,
  "subject": "math",
  "topic": "statistics",
  "q": "The variance of the first 50 even natural numbers is",
  "options": [
   "699",
   "833",
   "833/4",
   "437/4"
  ],
  "answer": 1,
  "sol": "Variance of 2k (k=1..50) = 4·Var(1..50) = 4·(50²−1)/12 = 4·2499/12 = 833.",
  "src": "paper"
 },
 {
  "id": "2022-26",
  "year": 2022,
  "n": 26,
  "subject": "math",
  "topic": "discrete-math",
  "q": "(p ∧ ∼q) ∧ (∼p ∧ q) is",
  "options": [
   "A tautology",
   "Neither tautology nor a contradiction",
   "A contradiction",
   "Contradiction and tautology"
  ],
  "answer": 2,
  "sol": "It contains both p and ∼p, so it is always false — a contradiction.",
  "src": "paper"
 },
 {
  "id": "2022-27",
  "year": 2022,
  "n": 27,
  "subject": "math",
  "topic": "statistics",
  "q": "Marks obtained by 4 students are 25, 35, 45, 55. The average deviation from the mean is",
  "options": [
   "10",
   "9",
   "7",
   "8"
  ],
  "answer": 0,
  "sol": "Mean = 40; absolute deviations 15,5,5,15 average to 40/4 = 10.",
  "src": "paper"
 },
 {
  "id": "2022-28",
  "year": 2022,
  "n": 28,
  "subject": "math",
  "topic": "statistics",
  "q": "The numbers 3, 5, 7, 4 have frequencies x, x+4, x−3, x+8. If their arithmetic mean is 4, the value of x is",
  "options": [
   "7/4",
   "5/3",
   "2/3",
   "5/2"
  ],
  "answer": 1,
  "sol": "Σfv/Σf = (19x+31)/(4x+9) = 4 gives 19x+31 = 16x+36, so x = 5/3.",
  "src": "paper"
 },
 {
  "id": "2022-29",
  "year": 2022,
  "n": 29,
  "subject": "math",
  "topic": "statistics",
  "q": "For two datasets, each of size 5, the variances are 4 and 5 and the corresponding means are 2 and 4 respectively. The variance of the combined dataset is",
  "options": [
   "5/2",
   "6",
   "11/2",
   "13/2"
  ],
  "answer": 2,
  "sol": "Combined mean = 3; variance = [5(4+1) + 5(5+1)]/10 = 55/10 = 11/2.",
  "src": "paper"
 },
 {
  "id": "2022-30",
  "year": 2022,
  "n": 30,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If the determinants |x 3 6; 3 6 x; 6 x 3| = |2 x 7; x 7 2; 7 2 x| = |4 5 x; 5 x 4; x 4 5| = 0, then x is equal to",
  "options": [
   "0",
   "3",
   "-9",
   "None of these"
  ],
  "answer": 2,
  "sol": "Each matrix has constant row sums (x+9), so (x+9) is a factor of every determinant; all vanish when x = -9.",
  "src": "paper"
 },
 {
  "id": "2022-31",
  "year": 2022,
  "n": 31,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If A, B, C are angles of a triangle, then the value of the determinant |sin 2A  sin C  sin B; sin C  sin 2B  sin A; sin B  sin A  sin 2C| is",
  "options": [
   "0",
   "π",
   "2π",
   "None of these"
  ],
  "answer": 0,
  "sol": "Using A+B+C=π the rows become linearly dependent, so the determinant evaluates to 0.",
  "src": "paper"
 },
 {
  "id": "2022-32",
  "year": 2022,
  "n": 32,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If |a p x; b q y; c r z| = 16, then the value of |p+x  a+x  a+p; q+y  b+y  b+q; r+z  c+z  c+r| is",
  "options": [
   "4",
   "8",
   "16",
   "32"
  ],
  "answer": 3,
  "sol": "A determinant whose columns are the pairwise sums of the original columns equals 2x the original: 2 x 16 = 32.",
  "src": "paper",
  "flag": "target determinant read from a faint scan — verify against the official key."
 },
 {
  "id": "2022-33",
  "year": 2022,
  "n": 33,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If the determinants |x 3 6; 3 6 x; 6 x 3| = |2 x 7; x 7 2; 7 2 x| = |4 5 x; 5 x 4; x 4 5| = 0, then x is equal to",
  "options": [
   "0",
   "3",
   "-9",
   "None of the above"
  ],
  "answer": 2,
  "sol": "Constant row sums (x+9) make (x+9) a factor of each determinant, so all are zero when x = -9.",
  "src": "paper",
  "flag": "appears as a near-duplicate of Q30 in the source paper."
 },
 {
  "id": "2022-34",
  "year": 2022,
  "n": 34,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "Evaluate the integral ∫₋₂² (2x³ + 2|x| + 1)/(x² + |x| + 1) dx",
  "options": [
   "3 logₑ7",
   "logₑ6",
   "2 logₑ7",
   "logₑ7"
  ],
  "answer": 2,
  "sol": "The 2x³ term is odd and integrates to 0; the even part gives 2∫₀²(2x+1)/(x²+x+1)dx = 2[ln(x²+x+1)]₀² = 2 ln 7.",
  "src": "paper"
 },
 {
  "id": "2022-35",
  "year": 2022,
  "n": 35,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "Evaluate the integral ∫₋π/2^π/2 log((2 − sin x)/(2 + sin x)) dx",
  "options": [
   "1",
   "0",
   "-1",
   "2"
  ],
  "answer": 1,
  "sol": "The integrand is odd (f(-x) = -f(x)), so the integral over the symmetric interval is 0.",
  "src": "paper"
 },
 {
  "id": "2022-36",
  "year": 2022,
  "n": 36,
  "subject": "math",
  "topic": "differential-equations",
  "q": "Solve the differential equation x(dy/dx) + 1 = 0; y(-1)=0.",
  "options": [
   "y = log|x|",
   "y = -2 log|x|",
   "y = log|2x|",
   "y = -log|x|"
  ],
  "answer": 3,
  "sol": "dy = -dx/x gives y = -ln|x| + C; y(-1)=0 forces C=0, so y = -log|x|.",
  "src": "paper"
 },
 {
  "id": "2022-37",
  "year": 2022,
  "n": 37,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If the matrix product AB is zero, then",
  "options": [
   "It is not necessary that either A=0 or B=0",
   "A=0 or B=0",
   "A=0 and B=0",
   "None of these"
  ],
  "answer": 0,
  "sol": "Two non-zero matrices can multiply to the zero matrix, so AB=0 does not force A=0 or B=0.",
  "src": "paper"
 },
 {
  "id": "2022-38",
  "year": 2022,
  "n": 38,
  "subject": "math",
  "topic": "continuity",
  "q": "Which statement is false?",
  "options": [
   "If f(x) is continuous at x=a, then |f(x)| is also continuous at x=a",
   "If f(x) is continuous at x=a, then 1/f(x) is also continuous at x=a",
   "If |f(x)| is continuous at x=a, then f(x) is also continuous at x=a",
   "None of these"
  ],
  "answer": 2,
  "sol": "|f| continuous does not imply f continuous (e.g. f = +1 / -1 about a point has |f|=1 continuous but f discontinuous).",
  "src": "paper"
 },
 {
  "id": "2022-39",
  "year": 2022,
  "n": 39,
  "subject": "math",
  "topic": "continuity",
  "q": "The function f is defined by f(x)=x if x is rational and f(x)=-x if x is irrational. Then",
  "options": [
   "f(x) is continuous at every x, except x=0",
   "f(x) is discontinuous at every x, except x=0",
   "f(x) is continuous everywhere",
   "f(x) is discontinuous everywhere"
  ],
  "answer": 1,
  "sol": "x and -x agree only at 0, so the function is continuous only at x=0 and discontinuous elsewhere.",
  "src": "paper"
 },
 {
  "id": "2022-40",
  "year": 2022,
  "n": 40,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The relation R = {(1,1),(2,2),(3,3),(1,2),(2,3),(1,3)} on the set A={1,2,3} is",
  "options": [
   "Neither symmetric nor transitive",
   "Reflexive but not transitive",
   "Reflexive but not symmetric",
   "Symmetric and transitive"
  ],
  "answer": 2,
  "sol": "All (a,a) present (reflexive) and it is transitive, but (1,2) ∈ R while (2,1) ∉ R, so not symmetric.",
  "src": "paper"
 },
 {
  "id": "2022-41",
  "year": 2022,
  "n": 41,
  "subject": "math",
  "topic": "relations-functions",
  "q": "For real numbers x and y, define xRy iff x − y + √2 is an irrational number. Then the relation R is",
  "options": [
   "reflexive",
   "symmetric",
   "transitive",
   "None of these"
  ],
  "answer": 0,
  "sol": "xRx: x − x + √2 = √2 is irrational, so R is reflexive (it is neither symmetric nor transitive).",
  "src": "paper"
 },
 {
  "id": "2022-42",
  "year": 2022,
  "n": 42,
  "subject": "math",
  "topic": "relations-functions",
  "q": "If f(x) = ax³ + bx² + cx − 5, where a, b, c are real constants, and f(−7)=7, then the range of f(7) + 17 cos x is",
  "options": [
   "[-34, 0]",
   "[0, 34]",
   "[-34, 34]",
   "None of these"
  ],
  "answer": 0,
  "sol": "Treating g(x)=f(x)+5 as odd, g(-7)=12 = -g(7), so f(7) = -17; then f(7)+17cos x lies in [-34, 0].",
  "src": "paper",
  "flag": "the even bx² term appears to be a scan artifact of an odd-symmetric polynomial."
 },
 {
  "id": "2022-43",
  "year": 2022,
  "n": 43,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The domain of √(|x−2|−1) + √(3−|x−2|) is",
  "options": [
   "[-1,1] ∪ [5,∞)",
   "[-1,5]",
   "[1,3]",
   "[-1,1] ∪ [3,5]"
  ],
  "answer": 3,
  "sol": "|x-2| ≥ 1 gives x≤1 or x≥3; |x-2| ≤ 3 gives -1≤x≤5; intersection is [-1,1] ∪ [3,5].",
  "src": "paper"
 },
 {
  "id": "2022-44",
  "year": 2022,
  "n": 44,
  "subject": "math",
  "topic": "complex-numbers",
  "q": "If z is any complex number satisfying |z − 3 − 2i| ≤ 2, then the minimum value of |2z − 6 + 5i| is",
  "options": [
   "6",
   "5",
   "0",
   "7"
  ],
  "answer": 1,
  "sol": "|2z-6+5i| = 2|z-(3-2.5i)|; the disk centre (3,2) is 4.5 from (3,-2.5), so min |..| = 4.5-2 = 2.5, giving 2x2.5 = 5.",
  "src": "paper"
 },
 {
  "id": "2022-45",
  "year": 2022,
  "n": 45,
  "subject": "math",
  "topic": "complex-numbers",
  "q": "arg z + arg z̄  (z ≠ 0) is",
  "options": [
   "π",
   "π/2",
   "0",
   "None of these"
  ],
  "answer": 2,
  "sol": "arg z̄ = -arg z, so their sum is 0.",
  "src": "paper"
 },
 {
  "id": "2022-46",
  "year": 2022,
  "n": 46,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "The value of b for which the equations x² + bx − 1 = 0 and x² + x + b = 0 have one root in common is",
  "options": [
   "√2",
   "-√2",
   "i√5",
   "-i√3"
  ],
  "answer": 3,
  "sol": "The common-root condition reduces to b(b²+3)=0; among the options the value is b = -i√3 (b²=-3).",
  "src": "paper"
 },
 {
  "id": "2022-47",
  "year": 2022,
  "n": 47,
  "subject": "math",
  "topic": "binomial-theorem",
  "q": "The coefficient of y in the expansion of (y + c/y)⁵ is",
  "options": [
   "20c",
   "10c²",
   "10c",
   "20c²"
  ],
  "answer": 1,
  "sol": "General term C(5,k)c^k y^(5-2k); power of y is 1 when k=2, giving C(5,2)c² = 10c².",
  "src": "paper"
 },
 {
  "id": "2022-48",
  "year": 2022,
  "n": 48,
  "subject": "math",
  "topic": "binomial-theorem",
  "q": "In the expansion of (1 + x)⁵⁰ the sum of the coefficients of the odd powers of x is",
  "options": [
   "2⁵⁰",
   "0",
   "2⁴⁹",
   "2⁵¹"
  ],
  "answer": 2,
  "sol": "Sum of all coefficients is 2⁵⁰ and odd- and even-power coefficients are equal, so each is 2⁴⁹.",
  "src": "paper"
 },
 {
  "id": "2022-49",
  "year": 2022,
  "n": 49,
  "subject": "math",
  "topic": "relations-functions",
  "q": "If R is the largest equivalence relation on a set A and S is any relation on A, then",
  "options": [
   "R ⊂ S",
   "S ⊂ R",
   "R = S",
   "None of these"
  ],
  "answer": 1,
  "sol": "The largest equivalence relation is A×A, which contains every relation S, so S ⊆ R.",
  "src": "paper"
 },
 {
  "id": "2022-50",
  "year": 2022,
  "n": 50,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "The number of 4-digit numbers that can be formed with the digits 0,1,2,3,4,5,6,7 (repetition allowed) so that each number contains the digit 1 exactly once is",
  "options": [
   "1225",
   "1252",
   "1522",
   "480"
  ],
  "answer": 0,
  "sol": "1 in the leading place: 7³=343; 1 in any of the other 3 places (leading from 6 non-zero, others from 7): 6·7²=294 each. Total 343 + 3·294 = 1225.",
  "src": "paper"
 },
 {
  "id": "2022-51",
  "year": 2022,
  "n": 51,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Prototype of a function means",
  "options": [
   "Name of function",
   "Output of function",
   "Declaration of function",
   "Input of function"
  ],
  "answer": 2,
  "sol": "A function prototype is its declaration: return type, name and parameter types.",
  "src": "paper"
 },
 {
  "id": "2022-52",
  "year": 2022,
  "n": 52,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Far pointer can access",
  "options": [
   "Single memory location",
   "First and last memory location",
   "All memory location",
   "No memory location"
  ],
  "answer": 2,
  "sol": "A far pointer carries both segment and offset, so it can address all memory locations.",
  "src": "paper"
 },
 {
  "id": "2022-53",
  "year": 2022,
  "n": 53,
  "subject": "computer",
  "topic": "c-programming",
  "q": "A pointer that is pointing to NOTHING is called",
  "options": [
   "Dangling pointer",
   "Null pointer",
   "Far pointer",
   "Void pointer"
  ],
  "answer": 1,
  "sol": "A pointer holding NULL points to nothing and is called a null pointer.",
  "src": "paper"
 },
 {
  "id": "2022-54",
  "year": 2022,
  "n": 54,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is the similarity between a structure, union and enumeration?",
  "options": [
   "All of them let you define new structures",
   "All of them let you define new values",
   "All of them let you define new data types",
   "All of them let you define new pointers"
  ],
  "answer": 2,
  "sol": "struct, union and enum each let the programmer define a new user-defined data type.",
  "src": "paper"
 },
 {
  "id": "2022-55",
  "year": 2022,
  "n": 55,
  "subject": "computer",
  "topic": "c-programming",
  "q": "How will you free the allocated memory?",
  "options": [
   "remove(var);",
   "free(var);",
   "delete(var);",
   "dalloc(var);"
  ],
  "answer": 1,
  "sol": "Memory allocated with malloc/calloc is released using free().",
  "src": "paper"
 },
 {
  "id": "2022-56",
  "year": 2022,
  "n": 56,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following describes the characteristics of SRAM?",
  "options": [
   "Based on combination of transistor and capacitor",
   "Less consumption of power",
   "More clear and more consumption of power",
   "Cheap but slow"
  ],
  "answer": 2,
  "sol": "SRAM uses flip-flops (no capacitor), is faster and consumes more power; the transistor+capacitor / cheap-and-slow options describe DRAM.",
  "src": "paper"
 },
 {
  "id": "2022-57",
  "year": 2022,
  "n": 57,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "The primary memory (also called main memory) of a personal computer consists of",
  "options": [
   "RAM only",
   "ROM only",
   "both RAM and ROM",
   "Cache memory"
  ],
  "answer": 2,
  "sol": "Main memory comprises both RAM (read/write) and ROM (read-only).",
  "src": "paper"
 },
 {
  "id": "2022-58",
  "year": 2022,
  "n": 58,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following has the fastest speed in the computer memory hierarchy?",
  "options": [
   "Cache",
   "Register in CPU",
   "Main memory",
   "Disk cache"
  ],
  "answer": 1,
  "sol": "CPU registers sit at the top of the memory hierarchy and are the fastest.",
  "src": "paper"
 },
 {
  "id": "2022-59",
  "year": 2022,
  "n": 59,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "In which type of memory, once the program or data is written, it cannot be changed?",
  "options": [
   "EPROM",
   "PROM",
   "EEPROM",
   "None of these"
  ],
  "answer": 1,
  "sol": "PROM is one-time programmable; EPROM and EEPROM can be erased and rewritten.",
  "src": "paper"
 },
 {
  "id": "2022-60",
  "year": 2022,
  "n": 60,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "In which type of ROM can data be erased by ultraviolet light and then reprogrammed by the user or manufacturer?",
  "options": [
   "PROM",
   "EPROM",
   "EEPROM",
   "Both a and b"
  ],
  "answer": 1,
  "sol": "EPROM is erased by exposure to ultraviolet light and then reprogrammed.",
  "src": "paper"
 },
 {
  "id": "2022-61",
  "year": 2022,
  "n": 61,
  "subject": "computer",
  "topic": "number-systems",
  "q": "To which numbering system can the binary number 1011011111000101 be easily converted?",
  "options": [
   "Decimal system",
   "Gray",
   "Octal system",
   "Hexadecimal system"
  ],
  "answer": 3,
  "sol": "Binary groups of 4 bits map directly to hexadecimal digits, making hex conversion easiest.",
  "src": "paper"
 },
 {
  "id": "2022-62",
  "year": 2022,
  "n": 62,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which bitwise operator is suitable for turning off a particular bit in a number?",
  "options": [
   "&& operator",
   "|| operator",
   "& operator",
   "! operator"
  ],
  "answer": 2,
  "sol": "AND-ing with a mask that has 0 in the target position (and 1 elsewhere) clears that bit, so the & operator is used.",
  "src": "paper"
 },
 {
  "id": "2022-63",
  "year": 2022,
  "n": 63,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Convert (231)₄ into (____)₃",
  "options": [
   "1102",
   "1201",
   "1100",
   "1200"
  ],
  "answer": 3,
  "sol": "(231)₄ = 2·16+3·4+1 = 45; 45 = 1·27+2·9+0+0 = (1200)₃.",
  "src": "paper"
 },
 {
  "id": "2022-64",
  "year": 2022,
  "n": 64,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Convert (1278)₁₂ into (____)₄",
  "options": [
   "200330",
   "220330",
   "12302",
   "200300"
  ],
  "answer": 0,
  "sol": "(1278)₁₂ = 1728+288+84+8 = 2108; 2108 = 2·1024+3·16+3·4 = (200330)₄.",
  "src": "paper"
 },
 {
  "id": "2022-65",
  "year": 2022,
  "n": 65,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Convert (110100)₂ into (____)₁₆",
  "options": [
   "CD",
   "43",
   "34",
   "D"
  ],
  "answer": 2,
  "sol": "Group as 0011 0100 = 3 and 4, so the hexadecimal value is 34.",
  "src": "paper"
 },
 {
  "id": "2022-66",
  "year": 2022,
  "n": 66,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Simplify the following Boolean expression for three variables.  F = A'B'C + A'B'C' + ABC' + A'B'C' + ABC + AB'C'",
  "options": [
   "A'B + AB'",
   "AB' + B' + A'B",
   "AB' + A' + A'B",
   "A' + B' + A'B"
  ],
  "answer": 3,
  "sol": "The terms reduce to A' + B'; options (B), (C) and (D) are algebraically equivalent to A'+B'.",
  "src": "paper",
  "flag": "the SOP terms are faint in the scan and three options coincide — verify against the official key."
 },
 {
  "id": "2022-67",
  "year": 2022,
  "n": 67,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "The universal gate is ....",
  "options": [
   "NAND gate",
   "OR gate",
   "AND gate",
   "None of the above"
  ],
  "answer": 0,
  "sol": "NAND (and NOR) are universal gates; among the options NAND is the universal gate.",
  "src": "paper"
 },
 {
  "id": "2022-68",
  "year": 2022,
  "n": 68,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "The inputs of a NAND gate are connected together. The resulting circuit is ....",
  "options": [
   "OR gate",
   "AND gate",
   "NOT gate",
   "None of the above"
  ],
  "answer": 2,
  "sol": "A NAND with both inputs tied to the same signal outputs its complement, i.e. a NOT gate.",
  "src": "paper"
 },
 {
  "id": "2022-69",
  "year": 2022,
  "n": 69,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Exclusive-OR (XOR) logic gates can be constructed from .... logic gates.",
  "options": [
   "OR gates only",
   "AND gates and NOT gates",
   "AND gates, OR gates, and NOT gates",
   "OR gates and NOT gates"
  ],
  "answer": 2,
  "sol": "XOR = A'B + AB' needs AND, OR and NOT gates to build.",
  "src": "paper"
 },
 {
  "id": "2022-70",
  "year": 2022,
  "n": 70,
  "subject": "computer",
  "topic": "logic-gates",
  "q": ".... truth table entries are necessary for a four-input circuit.",
  "options": [
   "16",
   "4",
   "8",
   "12"
  ],
  "answer": 0,
  "sol": "Four inputs produce 2⁴ = 16 possible combinations, hence 16 truth-table rows.",
  "src": "paper"
 },
 {
  "id": "2022-71",
  "year": 2022,
  "n": 71,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Minimize the following 3-variable function:  F(A,B,C) = Σ(0, 1, 6, 7)",
  "options": [
   "A'B' + AB",
   "A'B + AB'",
   "AB",
   "AB' + AB"
  ],
  "answer": 0,
  "sol": "Minterms 0,1 give A'B' and 6,7 give AB, so F = A'B' + AB.",
  "src": "paper"
 },
 {
  "id": "2022-72",
  "year": 2022,
  "n": 72,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "When some unidentified/unknown person or firm sends you mail in a trustworthy/lucrative way asking for sensitive bank and online-payment information, this is a case of ____?",
  "options": [
   "Spam",
   "Hacking",
   "Phishing",
   "Vishing"
  ],
  "answer": 2,
  "sol": "Fraudulent emails that lure users into revealing sensitive financial details are phishing.",
  "src": "paper"
 },
 {
  "id": "2022-73",
  "year": 2022,
  "n": 73,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which memory card format is most widely used in smartphones?",
  "options": [
   "Compact Flash",
   "Secure Digital",
   "SmartMedia",
   "Memory Stick"
  ],
  "answer": 1,
  "sol": "Smartphones use Secure Digital (microSD) cards almost universally.",
  "src": "paper"
 },
 {
  "id": "2022-74",
  "year": 2022,
  "n": 74,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is a popular VoIP application?",
  "options": [
   "Google chat",
   "Skype",
   "iPhone",
   "WiFi"
  ],
  "answer": 1,
  "sol": "Skype is a widely used Voice-over-IP application.",
  "src": "paper"
 },
 {
  "id": "2022-75",
  "year": 2022,
  "n": 75,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Computer language used for Internet is",
  "options": [
   "HTML",
   "Python",
   "Java",
   "R"
  ],
  "answer": 0,
  "sol": "HTML is the markup language used to build web pages on the Internet.",
  "src": "paper"
 },
 {
  "id": "2022-76",
  "year": 2022,
  "n": 76,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Convert the following number to decimal: (1032.2)₄",
  "options": [
   "78",
   "78.5",
   "79",
   "68.5"
  ],
  "answer": 1,
  "sol": "1·64 + 0·16 + 3·4 + 2·1 + 2·(1/4) = 64+12+2+0.5 = 78.5.",
  "src": "paper"
 },
 {
  "id": "2022-77",
  "year": 2022,
  "n": 77,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "____ controls the way in which the computer system functions and provides a means by which users can interact with the computer.",
  "options": [
   "Platform",
   "Application software",
   "Operating system",
   "Motherboard"
  ],
  "answer": 2,
  "sol": "The operating system manages system functioning and provides the user interface.",
  "src": "paper"
 },
 {
  "id": "2022-78",
  "year": 2022,
  "n": 78,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Python was conceived in the late ____ by Guido van Rossum.",
  "options": [
   "1960s",
   "1970s",
   "1980s",
   "1990s"
  ],
  "answer": 2,
  "sol": "Python was conceived in the late 1980s by Guido van Rossum (first released in 1991).",
  "src": "paper"
 },
 {
  "id": "2022-79",
  "year": 2022,
  "n": 79,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following memories must be refreshed many times per second?",
  "options": [
   "EPROM",
   "ROM",
   "Static RAM",
   "Dynamic RAM"
  ],
  "answer": 3,
  "sol": "Dynamic RAM stores bits on capacitors that leak charge, so it must be refreshed continuously.",
  "src": "paper"
 },
 {
  "id": "2022-80",
  "year": 2022,
  "n": 80,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "A USB-type storage device is",
  "options": [
   "Secondary",
   "Auxiliary",
   "Tertiary",
   "Primary"
  ],
  "answer": 0,
  "sol": "A USB flash drive is non-volatile external storage, i.e. secondary storage.",
  "src": "paper"
 },
 {
  "id": "2022-81",
  "year": 2022,
  "n": 81,
  "subject": "english",
  "topic": "synonyms",
  "q": "Choose the best word: Climate change is one of the most ____ contested environmental debates of our time.",
  "options": [
   "hot",
   "heated",
   "hotly",
   "hoting"
  ],
  "answer": 2,
  "sol": "An adverb is needed to modify 'contested': 'hotly contested'.",
  "src": "paper"
 },
 {
  "id": "2022-82",
  "year": 2022,
  "n": 82,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Choose the best words: Gulf Stream ocean current ____ disrupted? ____ way, Antarctica is a crucial element in this debate.",
  "options": [
   "be, either",
   "was, neither",
   "is, either",
   "are, neither"
  ],
  "answer": 2,
  "sol": "Singular subject takes 'is disrupted', and the idiom 'either way' fits the second blank.",
  "src": "paper"
 },
 {
  "id": "2022-83",
  "year": 2022,
  "n": 83,
  "subject": "english",
  "topic": "synonyms",
  "q": "Identify the word which means the same as HEAVING UP.",
  "options": [
   "hiding",
   "running away",
   "climbing",
   "raising"
  ],
  "answer": 3,
  "sol": "To heave up is to lift or raise something up.",
  "src": "paper"
 },
 {
  "id": "2022-84",
  "year": 2022,
  "n": 84,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "\"Science is actually doing less than nothing.\" Here the word ACTUALLY is a",
  "options": [
   "noun",
   "Verb",
   "adjective",
   "adverb"
  ],
  "answer": 3,
  "sol": "'Actually' modifies the verb phrase 'is doing', so it is an adverb.",
  "src": "paper"
 },
 {
  "id": "2022-85",
  "year": 2022,
  "n": 85,
  "subject": "english",
  "topic": "synonyms",
  "q": "Noun form of INTELLECTUAL is",
  "options": [
   "Intellectually",
   "Intellect",
   "Intelligence",
   "Intelligent"
  ],
  "answer": 1,
  "sol": "The noun derived from 'intellectual' is 'intellect'.",
  "src": "paper"
 },
 {
  "id": "2022-86",
  "year": 2022,
  "n": 86,
  "subject": "english",
  "topic": "synonyms",
  "q": "The verb form of PRESSURE is",
  "options": [
   "Pressuring",
   "Pressuringly",
   "Press",
   "Pressing"
  ],
  "answer": 2,
  "sol": "'Press' is the verb related to the noun 'pressure'.",
  "src": "paper"
 },
 {
  "id": "2022-87",
  "year": 2022,
  "n": 87,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Supply the correct tense form: I certainly ____ (help) my colleague if I had been there.",
  "options": [
   "will help",
   "helped",
   "would have helped",
   "should have helped"
  ],
  "answer": 2,
  "sol": "A past unreal condition (if I had been there) takes 'would have helped'.",
  "src": "paper"
 },
 {
  "id": "2022-88",
  "year": 2022,
  "n": 88,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Supply the correct tense form: He always ____ (try) to prove that the earth revolves round the sun.",
  "options": [
   "tried",
   "tries",
   "was trying",
   "is trying"
  ],
  "answer": 1,
  "sol": "'always' with a general truth takes the simple present: 'tries'.",
  "src": "paper"
 },
 {
  "id": "2022-89",
  "year": 2022,
  "n": 89,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Supply the correct tense form: The train had left before I ____ (reach) the station.",
  "options": [
   "reach",
   "was reaching",
   "reached",
   "reaches"
  ],
  "answer": 2,
  "sol": "With the past perfect 'had left', the later action after 'before' takes the simple past 'reached'.",
  "src": "paper"
 },
 {
  "id": "2022-90",
  "year": 2022,
  "n": 90,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Supply the correct tense form: Syam told Sita that she ____ (play) tennis.",
  "options": [
   "was playing",
   "had been playing",
   "is playing",
   "will play"
  ],
  "answer": 0,
  "sol": "In reported speech after a past reporting verb, present continuous shifts to 'was playing'.",
  "src": "paper"
 },
 {
  "id": "2022-91",
  "year": 2022,
  "n": 91,
  "subject": "reasoning",
  "topic": "counting-figures",
  "q": "How many triangles are there in this figure? (an L-shaped figure: a wide top rectangle and a square hanging below its right portion, each region crossed by diagonals)",
  "options": [
   "19",
   "21",
   "24",
   "25"
  ],
  "answer": 2,
  "sol": "Counting the small, medium and composite triangles across the two cross-hatched regions gives 24.",
  "src": "paper",
  "flag": "figure-counting from a low-quality scan — verify against the official key."
 },
 {
  "id": "2022-92",
  "year": 2022,
  "n": 92,
  "subject": "reasoning",
  "topic": "direction-sense",
  "q": "I am facing South. I turn right and walk 20 m. Then I turn right again and walk 10 m. Then I turn left and walk 10 m and then turning right walk 20 m. Then I turn right again and walk 60 m. In which direction am I from the starting point?",
  "options": [
   "North",
   "North-west",
   "East",
   "North-east"
  ],
  "answer": 3,
  "sol": "Tracing the moves ends at (+30 east, +30 north) relative to the start, i.e. to the North-east.",
  "src": "paper"
 },
 {
  "id": "2022-93",
  "year": 2022,
  "n": 93,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Identify the wrong term in this series: 31, 29, 31, 30, 28, 30, 29, 27, 26",
  "options": [
   "29",
   "28",
   "27",
   "26"
  ],
  "answer": 3,
  "sol": "The pattern of steps repeats (-2, +2, -1); applying it after 27 gives 29, so the final term 26 is wrong.",
  "src": "paper"
 },
 {
  "id": "2022-94",
  "year": 2022,
  "n": 94,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If D = 23, H = 19, decode 8767.",
  "options": [
   "IGFH",
   "STUR",
   "STUT",
   "ZYXW"
  ],
  "answer": 2,
  "sol": "Code = 27 − letter position (A=26 ... Z=1); 8,7,6,7 give positions 19,20,21,20 = S,T,U,T = STUT.",
  "src": "paper"
 },
 {
  "id": "2022-95",
  "year": 2022,
  "n": 95,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If BEAT is written as GIDV, then SOUP may be written as",
  "options": [
   "YSXR",
   "ZSYS",
   "XSXR",
   "ZYXW"
  ],
  "answer": 2,
  "sol": "The shifts are +5, +4, +3, +2; applied to SOUP they give X, S, X, R = XSXR.",
  "src": "paper"
 },
 {
  "id": "2022-96",
  "year": 2022,
  "n": 96,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If 213 = 419, 322 = 924, 415 = 16125; then 215 = ?",
  "options": [
   "425",
   "1625",
   "4125",
   "2541"
  ],
  "answer": 2,
  "sol": "Square the first and last digits, keep the middle: 2→4, 1, 5→25 gives 4125.",
  "src": "paper"
 },
 {
  "id": "2022-97",
  "year": 2022,
  "n": 97,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "If A+B means B is the brother of A; A×B means B is the husband of A; A−B means A is the mother of B; A%B means A is the father of B — which expression shows that Q is the grandmother of T?",
  "options": [
   "Q − P + R % T",
   "P × Q % R − T",
   "P × Q % R + T",
   "P + Q % R − T"
  ],
  "answer": 0,
  "sol": "Q−P (Q mother of P), P+R (R brother of P, so Q's child), R%T (R father of T); thus Q is T's grandmother.",
  "src": "paper"
 },
 {
  "id": "2022-98",
  "year": 2022,
  "n": 98,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "ARUN : CTWP :: RITA : ?",
  "options": [
   "TKCV",
   "IMOP",
   "TKVC",
   "TVCK"
  ],
  "answer": 2,
  "sol": "Each letter shifts +2: R→T, I→K, T→V, A→C, giving TKVC.",
  "src": "paper"
 },
 {
  "id": "2022-99",
  "year": 2022,
  "n": 99,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "THIN : MCFM :: PRTV : ?",
  "options": [
   "IMQU",
   "INQU",
   "INRV",
   "IMRV"
  ],
  "answer": 0,
  "sol": "The shifts are -7, -5, -3, -1; applied to PRTV they give I, M, Q, U = IMQU.",
  "src": "paper"
 },
 {
  "id": "2022-100",
  "year": 2022,
  "n": 100,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If 'HEALTH' is written as 'GSKZDG', then how will 'NORTH' be written in that code?",
  "options": [
   "OPSEU",
   "GSQNM",
   "FRPML",
   "IUSPO"
  ],
  "answer": 1,
  "sol": "Reverse the word and shift each letter back by 1: NORTH → HTRON → GSQNM.",
  "src": "paper"
 },
 {
  "id": "2023-1",
  "year": 2023,
  "n": 1,
  "subject": "math",
  "topic": "sets",
  "q": "How many elements does the set P({φ, a, {a}, {{a}}}) have; where a & b are distinct elements and P denotes power set?",
  "options": [
   "2",
   "4",
   "16",
   "None of these"
  ],
  "answer": 2,
  "sol": "The base set has 4 elements (φ, a, {a}, {{a}}), so its power set has 2⁴ = 16 elements.",
  "src": "paper"
 },
 {
  "id": "2023-2",
  "year": 2023,
  "n": 2,
  "subject": "math",
  "topic": "sets",
  "q": "What is the cardinality of these sets in the order of their serial number? (i) {a}  (ii) {{a}}  (iii) {a, {a}}  (iv) {a, {a}, {a, {a}}}",
  "options": [
   "1, 1, 3, 2",
   "1, 1, 2, 3",
   "1, 2, 2, 3",
   "1, 2, 3, 4"
  ],
  "answer": 1,
  "sol": "{a} and {{a}} each have one element; {a, {a}} has two; {a, {a}, {a,{a}}} has three: 1, 1, 2, 3.",
  "src": "paper"
 },
 {
  "id": "2023-3",
  "year": 2023,
  "n": 3,
  "subject": "math",
  "topic": "sets",
  "q": "Suppose that Aᵢ = {1, 2, 3, ....., i} for i = 1, 2, 3, ..... then find ∪ᵢ₌₁^∞ Aᵢ = ? Here Z is set of integers.",
  "options": [
   "Z+",
   "Z",
   "{1}",
   "None of these"
  ],
  "answer": 0,
  "sol": "Every positive integer n appears in Aₙ, so the union is the set of all positive integers Z⁺.",
  "src": "paper"
 },
 {
  "id": "2023-4",
  "year": 2023,
  "n": 4,
  "subject": "math",
  "topic": "sets",
  "q": "Find ∪ᵢ₌₁^∞ Aᵢ and ∩ᵢ₌₁^∞ Aᵢ for every positive integer i where Aᵢ = {−i, i}. Here Z denotes set of integers.",
  "options": [
   "Z − {0}, φ",
   "Z, {−1, 0, 1}",
   "Z, φ",
   "None of these"
  ],
  "answer": 0,
  "sol": "The union collects every non-zero integer (Z − {0}); no element lies in all the Aᵢ, so the intersection is empty.",
  "src": "paper"
 },
 {
  "id": "2023-5",
  "year": 2023,
  "n": 5,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Which of the following relations are functions? (i) {(1,(a,b)), (2,(b,c)), (3,(c,a)), (4,(a,b))}  (ii) {(1,(a,b)), (2,(b,a)), (3,(c,a)), (1,(a,c))}  (iii) {(1,(a,b)), (2,(a,b)), (3,(a,b))}  (iv) {(1,(a,b)), (2,(b,c)), (1,(c,a))}",
  "options": [
   "i, iii",
   "i, ii, iii",
   "i, iv",
   "i, ii, iii, iv"
  ],
  "answer": 0,
  "sol": "A function needs a unique image for each first element. (ii) and (iv) repeat the first element 1 with different images; (i) and (iii) do not.",
  "src": "paper"
 },
 {
  "id": "2023-6",
  "year": 2023,
  "n": 6,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "There is a direct flight from Trichy to New Delhi and 2 direct trains. There are 6 trains from Trichy to Chennai and 4 trains from Chennai to Delhi. Also, there are 2 trains from Trichy to Mumbai and 8 flights from Mumbai to New Delhi. In how many ways can a person travel from Trichy to New Delhi?",
  "options": [
   "42",
   "40",
   "43",
   "41"
  ],
  "answer": 2,
  "sol": "Direct: 1 + 2 = 3; via Chennai: 6 × 4 = 24; via Mumbai: 2 × 8 = 16. Total 3 + 24 + 16 = 43.",
  "src": "paper"
 },
 {
  "id": "2023-7",
  "year": 2023,
  "n": 7,
  "subject": "math",
  "topic": "discrete-math",
  "q": "If P, Q, R have truth values T, T, and F, then the truth values of (P → (Q → R)) → ((P → Q) → (P → R)) and P → Q∨R are",
  "options": [
   "F, F",
   "T, T",
   "F, T",
   "T, F"
  ],
  "answer": 1,
  "sol": "Q→R is F, so P→(Q→R) is F and the first implication is vacuously T. Q∨R is T, so P→(Q∨R) is T. Both are T.",
  "src": "paper"
 },
 {
  "id": "2023-8",
  "year": 2023,
  "n": 8,
  "subject": "math",
  "topic": "sets",
  "q": "(A∩B′)∪(A∩B)∪(A′∩B′) is equal to",
  "options": [
   "A∪B",
   "A′∪B′",
   "A′∩B′",
   "A∪B′"
  ],
  "answer": 3,
  "sol": "(A∩B′)∪(A∩B) = A; then A∪(A′∩B′) = (A∪A′)∩(A∪B′) = A∪B′.",
  "src": "paper"
 },
 {
  "id": "2023-9",
  "year": 2023,
  "n": 9,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The greatest-integer (floor) function f : R → Z, f(x) = [x], is",
  "options": [
   "one-to-one and onto",
   "onto but not one-to-one",
   "one-to-one but not onto",
   "neither one-to-one nor onto"
  ],
  "answer": 1,
  "sol": "Every integer n is attained (f(n) = n) so it is onto Z, but f(1.2) = f(1.5) = 1 shows it is not one-to-one.",
  "src": "paper"
 },
 {
  "id": "2023-10",
  "year": 2023,
  "n": 10,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The domain of the function f(x) = √(x−3) + √(x−4) is",
  "options": [
   "x ≥ 3",
   "x ≤ 3",
   "3 ≤ x ≤ 4",
   "4 ≤ x < ∞"
  ],
  "answer": 3,
  "sol": "Both radicands must be non-negative: x ≥ 3 and x ≥ 4, so x ≥ 4.",
  "src": "paper"
 },
 {
  "id": "2023-11",
  "year": 2023,
  "n": 11,
  "subject": "math",
  "topic": "sets",
  "q": "In a college, 30 students take both Mathematics and Chemistry. These 30 are 10% of the Mathematics enrolment and 12% of the Chemistry enrolment. How many students take at least one of the two subjects?",
  "options": [
   "550",
   "300",
   "250",
   "520"
  ],
  "answer": 3,
  "sol": "Maths = 30/0.10 = 300, Chemistry = 30/0.12 = 250; |M∪C| = 300 + 250 − 30 = 520.",
  "src": "paper"
 },
 {
  "id": "2023-12",
  "year": 2023,
  "n": 12,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "1/sin 10° − √3/cos 10° =",
  "options": [
   "0",
   "4",
   "1",
   "2"
  ],
  "answer": 1,
  "sol": "Combine: (cos10° − √3 sin10°)/(sin10°cos10°) = 2cos70° / (½ sin20°) = 2sin20°/(½ sin20°) = 4.",
  "src": "paper"
 },
 {
  "id": "2023-13",
  "year": 2023,
  "n": 13,
  "subject": "math",
  "topic": "trig-ratios",
  "q": "The value of sin(π/16) sin(3π/16) sin(5π/16) sin(7π/16) is",
  "options": [
   "√2/16",
   "√2/32",
   "√2/8",
   "√2/64"
  ],
  "answer": 0,
  "sol": "Pair the factors: sin(π/16)cos(π/16) = ½sin(π/8) and sin(3π/16)cos(3π/16) = ½sin(3π/8); their product is ¼·sin(π/8)cos(π/8) = ⅛sin(π/4) = √2/16.",
  "src": "paper"
 },
 {
  "id": "2023-14",
  "year": 2023,
  "n": 14,
  "subject": "math",
  "topic": "complex-numbers",
  "q": "Number of unimodular complex numbers which satisfy the locus arg((z−1)/(z+i)) = π/2 is",
  "options": [
   "0",
   "1",
   "2",
   "3"
  ],
  "answer": 0,
  "sol": "The locus is an arc of the circle through 1 and −i; that circle meets |z| = 1 only at z = 1 and z = −i, both excluded (they make the argument undefined). Hence no unimodular solution.",
  "src": "paper"
 },
 {
  "id": "2023-15",
  "year": 2023,
  "n": 15,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "If α, β are the roots of 2x² + 6x + a = 0 and α/β + β/α < 2, then the range of values of 'a' is",
  "options": [
   "a > 9/2",
   "a < 9/2",
   "a < 0 or a > 9/2",
   "0 < a < 9/2"
  ],
  "answer": 2,
  "sol": "α/β + β/α = (9 − a)/(a/2) = 18/a − 2 < 2 ⇒ 18/a < 4, which holds for all a < 0 and for a > 9/2.",
  "src": "paper"
 },
 {
  "id": "2023-16",
  "year": 2023,
  "n": 16,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "If the letters of the word MAHES are arranged in dictionary order, the last letter of the 86ᵗʰ word is",
  "options": [
   "A",
   "H",
   "S",
   "E"
  ],
  "answer": 3,
  "sol": "Blocks of 24: words 73-96 start with M; 86 is the 14th, landing in the MH block (13-18) at position 2: MHAES, MHASE. The 86th word is MHASE, ending in E.",
  "src": "paper"
 },
 {
  "id": "2023-17",
  "year": 2023,
  "n": 17,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "A person writes letters to 6 friends and addresses the corresponding envelopes. Let 'x' be the number of ways so that at least 2 of the letters are in wrong envelopes and 'y' the number of ways so that all letters are in wrong envelopes. Then x − y = ?",
  "options": [
   "719",
   "265",
   "454",
   "None of these"
  ],
  "answer": 2,
  "sol": "x = 6! − 1 = 719 (only the identity has fewer than 2 wrong); y = D₆ = 265 derangements; x − y = 454.",
  "src": "paper"
 },
 {
  "id": "2023-18",
  "year": 2023,
  "n": 18,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "A triangle is divided by its medial triangle into 3 corner triangles and 1 central triangle. In how many ways can the diagram be colored if each smaller triangle is painted red, blue, or green and no two adjacent regions have the same color?",
  "options": [
   "20",
   "24",
   "18",
   "27"
  ],
  "answer": 1,
  "sol": "The central triangle (3 choices) is adjacent to all three corner triangles, each of which then has 2 choices: 3 × 2³ = 24.",
  "src": "paper"
 },
 {
  "id": "2023-19",
  "year": 2023,
  "n": 19,
  "subject": "math",
  "topic": "discrete-math",
  "q": "The tens digit of 1! + 2! + 3! + ..... + 49! is",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "answer": 0,
  "sol": "From 10! onward every term ends in 00. The sum 1!+...+9! = 409113, so the tens digit is 1.",
  "src": "paper"
 },
 {
  "id": "2023-20",
  "year": 2023,
  "n": 20,
  "subject": "math",
  "topic": "binomial-theorem",
  "q": "The middle term in the expansion of ((1 + 1/x²)(1 + x²))ⁿ is",
  "options": [
   "ⁿC(n/2)",
   "²ⁿCₙ",
   "²ⁿCₙ x²ⁿ",
   "None of these"
  ],
  "answer": 1,
  "sol": "The product equals (1+x²)²ⁿ/x²ⁿ; the middle term of (1+x²)²ⁿ is ²ⁿCₙ x²ⁿ, and dividing by x²ⁿ leaves ²ⁿCₙ.",
  "src": "paper"
 },
 {
  "id": "2023-21",
  "year": 2023,
  "n": 21,
  "subject": "math",
  "topic": "sequences-series",
  "q": "2²/2! + 2⁴/4! + 2⁶/6! + 2⁸/8! + ..... =",
  "options": [
   "(e²−1)/2e",
   "(e²+1)/2e²",
   "(e²−1)²/2e²",
   "(e²+1)²/2e²"
  ],
  "answer": 2,
  "sol": "The sum is cosh 2 − 1 = (e² + e⁻² − 2)/2 = (e − e⁻¹)²/2 = (e²−1)²/(2e²).",
  "src": "paper"
 },
 {
  "id": "2023-22",
  "year": 2023,
  "n": 22,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If 'a' is the arithmetic mean of 'b' and 'c', and G₁ and G₂ are the two geometric means between them, then G₁³ + G₂³ is equal to",
  "options": [
   "abc",
   "4abc",
   "2abc",
   "abc/2"
  ],
  "answer": 2,
  "sol": "With b, G₁, G₂, c in GP: G₁³ + G₂³ = b²c + bc² = bc(b + c) = bc·2a = 2abc.",
  "src": "paper"
 },
 {
  "id": "2023-23",
  "year": 2023,
  "n": 23,
  "subject": "math",
  "topic": "limits",
  "q": "For x ∈ R, lim(x→∞) ((x−3)/(x+2))ˣ =",
  "options": [
   "e",
   "e⁻¹",
   "e⁵",
   "e⁻⁵"
  ],
  "answer": 3,
  "sol": "((x−3)/(x+2))ˣ = (1 − 5/(x+2))ˣ → e⁻⁵ as x → ∞.",
  "src": "paper"
 },
 {
  "id": "2023-24",
  "year": 2023,
  "n": 24,
  "subject": "math",
  "topic": "discrete-math",
  "q": "The contrapositive of p → (~q → ~r) is",
  "options": [
   "(~q ∧ r) → ~p",
   "(q → r) → ~p",
   "(q ∨ ~r) → ~p",
   "None of these"
  ],
  "answer": 0,
  "sol": "Contrapositive of p → X is ~X → ~p; here ~(~q → ~r) = ~q ∧ r, giving (~q ∧ r) → ~p.",
  "src": "paper"
 },
 {
  "id": "2023-25",
  "year": 2023,
  "n": 25,
  "subject": "math",
  "topic": "statistics",
  "q": "The mean of 100 observations is 50 and their standard deviation is 5. The sum of squares of all the observations is",
  "options": [
   "50,000",
   "250,000",
   "252,500",
   "255,000"
  ],
  "answer": 2,
  "sol": "Σx² = n(σ² + mean²) = 100(25 + 2500) = 252,500.",
  "src": "paper"
 },
 {
  "id": "2023-26",
  "year": 2023,
  "n": 26,
  "subject": "math",
  "topic": "probability",
  "q": "A card is drawn from a well-shuffled pack of 52 cards. The odds against the card being a spade or an ace are",
  "options": [
   "9 : 4",
   "4 : 9",
   "13 : 4",
   "4 : 13"
  ],
  "answer": 0,
  "sol": "P(spade or ace) = 16/52 = 4/13, so odds against are 9 : 4.",
  "src": "paper"
 },
 {
  "id": "2023-27",
  "year": 2023,
  "n": 27,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If Z is an idempotent matrix, then (I + Z)ⁿ =",
  "options": [
   "I + 2ⁿZ",
   "I + (2ⁿ − 1)Z",
   "I − (2ⁿ − 1)Z",
   "None of these"
  ],
  "answer": 1,
  "sol": "Z² = Z makes every power Zᵏ = Z, so binomially (I+Z)ⁿ = I + (ⁿC₁ + ⁿC₂ + ... + ⁿCₙ)Z = I + (2ⁿ − 1)Z.",
  "src": "paper"
 },
 {
  "id": "2023-28",
  "year": 2023,
  "n": 28,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If A² − A = 3I then A⁻¹ is",
  "options": [
   "A − I",
   "(1/3)(A − I)",
   "A + I",
   "(1/3)(A + I)"
  ],
  "answer": 1,
  "sol": "A(A − I) = 3I, so A⁻¹ = (A − I)/3.",
  "src": "paper"
 },
 {
  "id": "2023-29",
  "year": 2023,
  "n": 29,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "The system of linear equations a+2b+3c=7, 2a+4b+c=12, 3a+6b+4c=20",
  "options": [
   "has a unique solution",
   "has no solution",
   "has infinite number of solutions",
   "has two solutions"
  ],
  "answer": 1,
  "sol": "Adding the first two equations gives 3a+6b+4c = 19, contradicting the third (= 20); the system is inconsistent.",
  "src": "paper"
 },
 {
  "id": "2023-30",
  "year": 2023,
  "n": 30,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "The rank of the diagonal matrix diag(a, 0, 0; 0, b, 0; 0, 0, c) is 2 if",
  "options": [
   "abc ≠ 0",
   "a ≠ 0 and bc = 0",
   "ab ≠ 0 and c = 0",
   "a, b, c all non-zero"
  ],
  "answer": 2,
  "sol": "A diagonal matrix's rank equals the number of non-zero diagonal entries; rank 2 needs exactly two non-zero entries, e.g. ab ≠ 0 with c = 0.",
  "src": "paper"
 },
 {
  "id": "2023-31",
  "year": 2023,
  "n": 31,
  "subject": "math",
  "topic": "differential-equations",
  "q": "The solution of dx/dy = (x log x + eʸ)/(1 + log x) with y(1) = 0 is",
  "options": [
   "xˣ = e^(y eʸ)",
   "x = e^(y eʸ)",
   "xˣ = y eʸ",
   "None of these"
  ],
  "answer": 0,
  "sol": "Try xˣ = e^(y eʸ), i.e. x log x = y eʸ; differentiating gives (1 + log x)dx/dy = eʸ(1 + y), which matches the equation, and x = 1 at y = 0 satisfies the initial condition.",
  "src": "paper"
 },
 {
  "id": "2023-32",
  "year": 2023,
  "n": 32,
  "subject": "math",
  "topic": "differential-equations",
  "q": "The general solution of differential equation (tan⁻¹y − x)dy = (1 + y²)dx is",
  "options": [
   "x = (tan⁻¹y + 1) + Ce^(−tan⁻¹y)",
   "x = (tan⁻¹y − 1) + Ce^(−tan⁻¹y)",
   "x = (tan⁻¹x − 1) + Ce^(−tan⁻¹x)",
   "x = (tan⁻¹x + 1) + Ce^(−tan⁻¹x)"
  ],
  "answer": 1,
  "sol": "dx/dy + x/(1+y²) = tan⁻¹y/(1+y²) is linear with IF e^(tan⁻¹y); integrating ∫t eᵗ dt = (t−1)eᵗ gives x = (tan⁻¹y − 1) + Ce^(−tan⁻¹y).",
  "src": "paper"
 },
 {
  "id": "2023-33",
  "year": 2023,
  "n": 33,
  "subject": "math",
  "topic": "probability",
  "q": "A pair of fair dice is thrown independently 3 times. The probability of getting a score of exactly 9 twice is",
  "options": [
   "8/729",
   "8/9",
   "1/729",
   "8/243"
  ],
  "answer": 3,
  "sol": "P(9) = 4/36 = 1/9; exactly twice in 3 throws: C(3,2)(1/9)²(8/9) = 8/243.",
  "src": "paper"
 },
 {
  "id": "2023-34",
  "year": 2023,
  "n": 34,
  "subject": "math",
  "topic": "linear-programming",
  "q": "Every gram of wheat provides 0.1 g of proteins and 0.25 g of carbohydrates; rice provides 0.05 g and 0.5 g respectively. Minimum daily requirements are 50 g protein and 200 g carbohydrates. In what quantities (g) should wheat and rice be mixed in the daily diet to meet the requirement at minimum cost?",
  "options": [
   "300, 400",
   "200, 400",
   "400, 300",
   "400, 200"
  ],
  "answer": 3,
  "sol": "Wheat 400, rice 200 satisfies both constraints with equality: protein 0.1·400 + 0.05·200 = 50, carbs 0.25·400 + 0.5·200 = 200.",
  "src": "paper"
 },
 {
  "id": "2023-35",
  "year": 2023,
  "n": 35,
  "subject": "math",
  "topic": "linear-programming",
  "q": "The corner point at which Z = 7x + y is minimum, subject to 5x + y ≥ 5, x + y ≥ 3, x ≥ 0, y ≥ 0, is",
  "options": [
   "(0, 5)",
   "(1/2, 5/2)",
   "(3, 0)",
   "(0, 3)"
  ],
  "answer": 0,
  "sol": "Z at the corner points: (0,5) → 5, (1/2,5/2) → 6, (3,0) → 21; minimum at (0, 5).",
  "src": "paper"
 },
 {
  "id": "2023-36",
  "year": 2023,
  "n": 36,
  "subject": "math",
  "topic": "differentiation",
  "q": "The points of inflection of f(x) = 3x⁴ − 4x³ are",
  "options": [
   "x = 0 only",
   "x = 0, x = 2/3",
   "x = 2/3 only",
   "None of these"
  ],
  "answer": 1,
  "sol": "f''(x) = 36x² − 24x = 12x(3x − 2) changes sign at both x = 0 and x = 2/3.",
  "src": "paper"
 },
 {
  "id": "2023-37",
  "year": 2023,
  "n": 37,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "∫₀^1000 e^(x−[x]) dx is ([x] is the greatest integer function)",
  "options": [
   "e^1000 − 1",
   "(e^1000 − 1)/(e − 1)",
   "1000(e − 1)",
   "(e − 1)/1000"
  ],
  "answer": 2,
  "sol": "x − [x] is periodic with period 1, so the integral is 1000·∫₀¹ eˣ dx = 1000(e − 1).",
  "src": "paper"
 },
 {
  "id": "2023-38",
  "year": 2023,
  "n": 38,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "Let the equation of a curve passing through (0, 1) be given by y = ∫x² e^(x³) dx. If the equation of the curve is written in the form x = f(y), then f(y) is",
  "options": [
   "∛(logₑ(3y − 2))",
   "√(logₑ(3y − 2))",
   "∛(logₑ(2 − 3y))",
   "None of these"
  ],
  "answer": 0,
  "sol": "y = e^(x³)/3 + C with C = 2/3 from (0,1); solving, x³ = logₑ(3y − 2), so x = ∛(logₑ(3y − 2)).",
  "src": "paper"
 },
 {
  "id": "2023-39",
  "year": 2023,
  "n": 39,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "∫₀^π x sin⁴x cos⁴x dx =",
  "options": [
   "3π/256",
   "3π²/128",
   "3π²/256",
   "3π/128"
  ],
  "answer": 2,
  "sol": "By the King property the integral equals (π/2)∫₀^π sin⁴x cos⁴x dx = (π/2)·(1/16)∫₀^π sin⁴2x dx = (π/2)(3π/128)·... = 3π²/256.",
  "src": "paper"
 },
 {
  "id": "2023-40",
  "year": 2023,
  "n": 40,
  "subject": "math",
  "topic": "binomial-theorem",
  "q": "If 49ⁿ + 16n + λ is divisible by 64 for all n ∈ N, then the least negative integral value of λ is",
  "options": [
   "−2",
   "−1",
   "−3",
   "−4"
  ],
  "answer": 1,
  "sol": "49ⁿ + 16n = (1+48)ⁿ + 16n ≡ 1 + 64n (mod 64), so λ ≡ −1 (mod 64); the least negative value is −1 (n=1: 49+16−1 = 64).",
  "src": "paper"
 },
 {
  "id": "2023-41",
  "year": 2023,
  "n": 41,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Disk Defragmenter is a kind of:",
  "options": [
   "Application software",
   "System software",
   "Firmware",
   "Utility program"
  ],
  "answer": 3,
  "sol": "Disk Defragmenter is a utility program that reorganizes fragmented files on disk.",
  "src": "paper"
 },
 {
  "id": "2023-42",
  "year": 2023,
  "n": 42,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Convert the following decimal number to base 3: (106)₁₀ = (?)₃",
  "options": [
   "10221",
   "10212",
   "12201",
   "None of these"
  ],
  "answer": 0,
  "sol": "106 = 81 + 0·27 + 2·9 + 2·3 + 1 = (10221)₃.",
  "src": "paper"
 },
 {
  "id": "2023-43",
  "year": 2023,
  "n": 43,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is an encoding scheme created for Indian scripts?",
  "options": [
   "Unicode",
   "ISCII",
   "ESCII",
   "ASCII"
  ],
  "answer": 1,
  "sol": "ISCII (Indian Script Code for Information Interchange) was developed for Indian-language scripts.",
  "src": "paper"
 },
 {
  "id": "2023-44",
  "year": 2023,
  "n": 44,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Convert (100.25)₁₀ = (?)₁₆",
  "options": [
   "64.6",
   "46.4",
   "64.4",
   "None of these"
  ],
  "answer": 2,
  "sol": "100 = (64)₁₆ and 0.25 = 4/16 = (0.4)₁₆, so the answer is 64.4.",
  "src": "paper"
 },
 {
  "id": "2023-45",
  "year": 2023,
  "n": 45,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Consider the following C declarations & statements. Which statement is erroneous?  float f1=9.9; float f2=66; const float *ptrF1; float * const ptrF2=&f2; ptrF1=&f1; ptrF1++; ptrF2++;",
  "options": [
   "ptrF1=&f1;",
   "ptrF1++;",
   "ptrF2++;",
   "None of these"
  ],
  "answer": 2,
  "sol": "ptrF2 is a const pointer (float * const), so it cannot be re-pointed or incremented; ptrF1 is a pointer to const float and may itself change.",
  "src": "paper"
 },
 {
  "id": "2023-46",
  "year": 2023,
  "n": 46,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is printed by:  char ch = 130; printf(\"%d\", ch);",
  "options": [
   "-126",
   "130",
   "2",
   "Compilation error"
  ],
  "answer": 0,
  "sol": "On a signed 8-bit char, 130 wraps to 130 − 256 = −126.",
  "src": "paper"
 },
 {
  "id": "2023-47",
  "year": 2023,
  "n": 47,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What will be output of the following statements?  int n1=3, n2=6, a;  printf(\"(n1 ^ n2) + (a ^ a) =%d\", (n1 ^ n2) + (a ^ a));",
  "options": [
   "(n1 ^ n2) + (a ^ a) =-6",
   "Compilation error",
   "run-time error",
   "(n1 ^ n2) + (a ^ a) =5"
  ],
  "answer": 3,
  "sol": "3 XOR 6 = 5 and a XOR a = 0 for any value (even uninitialized), so 5 is printed.",
  "src": "paper"
 },
 {
  "id": "2023-48",
  "year": 2023,
  "n": 48,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is the output of the following C code segment?  int i; for(i=0; i<=2; i++) { switch(i) { case 1: printf(\"%2d\", i); case 2: printf(\"%2d\", i); continue; default: printf(\"%2d\", i); } }",
  "options": [
   "0 1 2 0",
   "0 1 1 2",
   "0 1 1 1 2",
   "Compile-time error"
  ],
  "answer": 1,
  "sol": "i=0 hits default (prints 0); i=1 matches case 1 and falls through to case 2 (prints 1 1); i=2 prints 2. Output: 0 1 1 2.",
  "src": "paper"
 },
 {
  "id": "2023-49",
  "year": 2023,
  "n": 49,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is the output?  char ch='A'; int x=97; int y=sizeof(++x); printf(\"x is %d \", x); while(ch<='F'){ switch(ch){ case 'A': case 'B': case 'C': case 'D': ch++; break; case 'E': case 'F': ch++; } putchar(ch); }",
  "options": [
   "x is 97 ABCDEF",
   "x is 98 BCDEFG",
   "x is 97 BCDEFG",
   "Run-time error"
  ],
  "answer": 2,
  "sol": "sizeof does not evaluate its operand, so x stays 97; each loop iteration increments ch once and prints it, giving BCDEFG.",
  "src": "paper"
 },
 {
  "id": "2023-50",
  "year": 2023,
  "n": 50,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is the output of e(3) for the recursive function:  void e(int x){ if(x>0){ e(--x); printf(\"%2d\", x); e(--x); } }",
  "options": [
   "0 1 2 0",
   "0 2 2 0",
   "Compile-time error",
   "Run-time error"
  ],
  "answer": 0,
  "sol": "Tracing the recursion: e(3) prints 0 (innermost), then 1, then 2, then the second call e(1) prints 0 — output 0 1 2 0.",
  "src": "paper"
 },
 {
  "id": "2023-51",
  "year": 2023,
  "n": 51,
  "subject": "computer",
  "topic": "c-programming",
  "q": "How will scanf(\"%i%c\", &i, &c); assign values to the variables i & c when the input given by user is:  29 w",
  "options": [
   "i = 29  c = ' '",
   "i = 29  c = 'w'",
   "i = 29  c = garbage value",
   "Syntax error"
  ],
  "answer": 0,
  "sol": "%i reads 29 and %c reads the very next character, which is the space before 'w'.",
  "src": "paper"
 },
 {
  "id": "2023-52",
  "year": 2023,
  "n": 52,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Minimum & Maximum range of values for 'float' data type in C is:",
  "options": [
   "Unlimited",
   "1.17×10⁻³⁸ to 3.4×10³⁸",
   "10⁻³⁷ to 10³⁸",
   "10⁻³⁸ to 10³⁸"
  ],
  "answer": 1,
  "sol": "IEEE-754 single precision spans about 1.17549×10⁻³⁸ (smallest normalized) to 3.40282×10³⁸.",
  "src": "paper"
 },
 {
  "id": "2023-53",
  "year": 2023,
  "n": 53,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which out of these is not valid for C language?",
  "options": [
   "The value of external/global variable is unaffected by any manipulation of local variable",
   "Local variable takes precedence over global variable",
   "Global variable takes precedence over local variable",
   "None of these"
  ],
  "answer": 2,
  "sol": "Inside a block the local variable shadows the global; the global never takes precedence over a local of the same name.",
  "src": "paper"
 },
 {
  "id": "2023-54",
  "year": 2023,
  "n": 54,
  "subject": "computer",
  "topic": "programming-concepts",
  "q": "C language grew out of which two earlier languages?",
  "options": [
   "ALGOL and FORTRAN",
   "BCPL and B",
   "PASCAL and B",
   "BASIC and BCPL"
  ],
  "answer": 1,
  "sol": "Dennis Ritchie developed C from Ken Thompson's B, itself derived from BCPL.",
  "src": "paper"
 },
 {
  "id": "2023-55",
  "year": 2023,
  "n": 55,
  "subject": "computer",
  "topic": "number-systems",
  "q": "The binary multiplication (1101)₂ × (1011)₂ =",
  "options": [
   "10001111",
   "10011111",
   "11001111",
   "10001011"
  ],
  "answer": 0,
  "sol": "13 × 11 = 143 = (10001111)₂.",
  "src": "paper"
 },
 {
  "id": "2023-56",
  "year": 2023,
  "n": 56,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Subtract (2761)₈ from (6357)₈",
  "options": [
   "(3076)₈",
   "(3576)₈",
   "(2376)₈",
   "(3376)₈"
  ],
  "answer": 3,
  "sol": "6357₈ − 2761₈ = 3311₁₀ − 1521₁₀ = 1790₁₀ = (3376)₈.",
  "src": "paper"
 },
 {
  "id": "2023-57",
  "year": 2023,
  "n": 57,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which out of these is not a correct pairing?",
  "options": [
   "BCD - 7 bit",
   "EBCDIC - 8 bit",
   "ASCII - 8 bit",
   "None of these"
  ],
  "answer": 0,
  "sol": "BCD codes a decimal digit in 4 bits (6 bits in older character BCD), never 7; EBCDIC is 8-bit.",
  "src": "paper"
 },
 {
  "id": "2023-58",
  "year": 2023,
  "n": 58,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which out of these does not support VoIP?",
  "options": [
   "WhatsApp",
   "FaceTime",
   "IMO",
   "None of these"
  ],
  "answer": 3,
  "sol": "WhatsApp, FaceTime and IMO all support voice-over-IP calling, so none of them is the odd one out.",
  "src": "paper"
 },
 {
  "id": "2023-59",
  "year": 2023,
  "n": 59,
  "subject": "computer",
  "topic": "number-systems",
  "q": "By using ................. addition or subtraction of signed numbers are performed.",
  "options": [
   "1s complement",
   "2s complement",
   "direct addition/subtraction",
   "None of these"
  ],
  "answer": 1,
  "sol": "Computers represent signed integers in 2's complement so the same adder handles addition and subtraction.",
  "src": "paper"
 },
 {
  "id": "2023-60",
  "year": 2023,
  "n": 60,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which statement out of these is not correct about multiprocessor systems?",
  "options": [
   "They provide fault tolerance and high speed",
   "Tightly coupled multiprocessors are much more energy-efficient than loosely coupled clusters",
   "Loosely coupled systems (clusters) communicate via high-speed interconnects",
   "None of these"
  ],
  "answer": 1,
  "sol": "Tightly coupled shared-memory systems are not inherently more energy-efficient than clusters; the blanket efficiency claim is the incorrect statement.",
  "src": "paper"
 },
 {
  "id": "2023-61",
  "year": 2023,
  "n": 61,
  "subject": "computer",
  "topic": "operating-systems",
  "q": "Which file system format is not supported for SD cards in Android devices?",
  "options": [
   "FAT32",
   "NTFS",
   "exFAT",
   "None of these"
  ],
  "answer": 1,
  "sol": "Android natively supports FAT32 and exFAT for SD cards but not NTFS.",
  "src": "paper"
 },
 {
  "id": "2023-62",
  "year": 2023,
  "n": 62,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is not a type of ROM?",
  "options": [
   "Masked ROM",
   "EEPROM",
   "Flash BIOS",
   "Flash drive"
  ],
  "answer": 3,
  "sol": "A flash (pen) drive is a secondary storage device, not a category of read-only memory.",
  "src": "paper"
 },
 {
  "id": "2023-63",
  "year": 2023,
  "n": 63,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Select the next to smallest memory size from the given options:",
  "options": [
   "petabyte",
   "exabyte",
   "yottabyte",
   "zettabyte"
  ],
  "answer": 1,
  "sol": "Ascending: petabyte < exabyte < zettabyte < yottabyte; the next-to-smallest is exabyte.",
  "src": "paper"
 },
 {
  "id": "2023-64",
  "year": 2023,
  "n": 64,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "When you simplify algebraically the expression (A+B'+C+E')(A+B'+D'+E)(B'+C'+D'+E') to a minimum sum of products, how many terms do you get?",
  "options": [
   "7",
   "4",
   "5",
   "6"
  ],
  "answer": 2,
  "sol": "Multiplying out and absorbing gives B' + AC' + AE' + D'E' + CD' (the AD' term is redundant) — 5 terms.",
  "src": "paper"
 },
 {
  "id": "2023-65",
  "year": 2023,
  "n": 65,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "The simplified form of the expression A'CD'E + A'B'D' + ABCE + ABD is:",
  "options": [
   "A'B'D'+ABD+BCD'E",
   "A'B'D'+ABD+ACD'E",
   "A'B'D'+ABD+BAD'E",
   "None of these"
  ],
  "answer": 0,
  "sol": "BCD'E covers ABCE at D=0 (D=1 is covered by ABD) and A'CD'E at B=1 (B=0 is covered by A'B'D'), giving A'B'D' + ABD + BCD'E; ACD'E would wrongly add the case A=1,B=0.",
  "src": "paper"
 },
 {
  "id": "2023-66",
  "year": 2023,
  "n": 66,
  "subject": "computer",
  "topic": "programming-concepts",
  "q": "Which of the following is a fifth-generation language?",
  "options": [
   "ASP",
   "JavaScript",
   "SQL",
   "None of these"
  ],
  "answer": 3,
  "sol": "5GLs are constraint/logic languages like Prolog; ASP and JavaScript are scripting and SQL is 4GL.",
  "src": "paper"
 },
 {
  "id": "2023-67",
  "year": 2023,
  "n": 67,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is the output of:  printf(\"\\nhello\" + 3);",
  "options": [
   "hello",
   "llo",
   "lo",
   "Compilation error"
  ],
  "answer": 1,
  "sol": "Adding 3 to the string pointer skips '\\n', 'h' and 'e', so \"llo\" is printed.",
  "src": "paper"
 },
 {
  "id": "2023-68",
  "year": 2023,
  "n": 68,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is the output?  int count(unsigned int x){ int b; for(b=0; x!=0; x>>=1) if(x & 01) b++; return b; }  int main(){ unsigned int a=3; printf(\"%d\", count(a)); return 0; }",
  "options": [
   "2",
   "3",
   "4",
   "None of these"
  ],
  "answer": 0,
  "sol": "The function counts set bits; 3 = binary 11 has 2 set bits.",
  "src": "paper"
 },
 {
  "id": "2023-69",
  "year": 2023,
  "n": 69,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is the data type of the expression  expr1 ? expr2 : expr3  if expr1 is of type float and expr2 is of type int?",
  "options": [
   "int (type balances expr2 and expr3; expr1 is irrelevant)",
   "float",
   "double",
   "None of these"
  ],
  "answer": 0,
  "sol": "The conditional expression's type comes from the usual arithmetic conversion of expr2 and expr3; the type of the condition expr1 plays no role.",
  "src": "paper"
 },
 {
  "id": "2023-70",
  "year": 2023,
  "n": 70,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which of the following operators has the highest precedence in C?",
  "options": [
   ",",
   "<",
   "?:",
   "[ ]"
  ],
  "answer": 3,
  "sol": "The array-subscript operator [ ] is a postfix operator at the top of C's precedence table; the comma operator is at the bottom.",
  "src": "paper"
 },
 {
  "id": "2023-71",
  "year": 2023,
  "n": 71,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which of the following operators associates left-to-right?",
  "options": [
   "!",
   "unary ++",
   "comma (,)",
   "?:"
  ],
  "answer": 2,
  "sol": "The comma operator associates left to right; unary and conditional operators associate right to left.",
  "src": "paper"
 },
 {
  "id": "2023-72",
  "year": 2023,
  "n": 72,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Consider the code:  if (n > 0)  for (i = 0; i < 3; i++)  if (array[i] > 0) { printf(\"%d\\n\", array[i]); }  else printf(\"\\n n is negative\\n\");  Here, 'else' is paired with which 'if'?",
  "options": [
   "first",
   "second",
   "both",
   "None of these"
  ],
  "answer": 1,
  "sol": "An else binds to the nearest preceding if in the same block — the inner if inside the for loop, not the outer one.",
  "src": "paper"
 },
 {
  "id": "2023-73",
  "year": 2023,
  "n": 73,
  "subject": "computer",
  "topic": "c-programming",
  "q": "For the declaration int main(int argc, char *argv[]) in a C program 'copy.C', what is the value of argc when run as:  copy file1 file2 file3",
  "options": [
   "3",
   "4",
   "2",
   "None of these"
  ],
  "answer": 1,
  "sol": "argc counts the program name plus the three arguments: 4.",
  "src": "paper"
 },
 {
  "id": "2023-74",
  "year": 2023,
  "n": 74,
  "subject": "computer",
  "topic": "c-programming",
  "q": "To open a pre-existing binary file for both reading and writing (without truncating it), the fopen mode is:",
  "options": [
   "\"ab\"",
   "\"r+b\"",
   "\"w+b\"",
   "None of these"
  ],
  "answer": 1,
  "sol": "\"r+b\" opens an existing binary file for update; \"w+b\" would truncate it.",
  "src": "paper"
 },
 {
  "id": "2023-75",
  "year": 2023,
  "n": 75,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which expression decrements the pointer p before fetching the character p points to?",
  "options": [
   "*p--",
   "--*p",
   "*--p",
   "None of these"
  ],
  "answer": 2,
  "sol": "*--p first decrements the pointer and then dereferences it; *p-- dereferences first, --*p decrements the pointed-to value.",
  "src": "paper"
 },
 {
  "id": "2023-76",
  "year": 2023,
  "n": 76,
  "subject": "computer",
  "topic": "c-programming",
  "q": "How many times will this statement execute:  for( ; *s == *t && *t != '\\0' ; s++, t++) ;  if both character pointers 's' and 't' point to the same string \"abc\"?",
  "options": [
   "4",
   "3",
   "Run-time error",
   "None of these"
  ],
  "answer": 1,
  "sol": "The body executes for 'a', 'b' and 'c'; at the terminator *t != '\\0' fails, so 3 iterations.",
  "src": "paper"
 },
 {
  "id": "2023-77",
  "year": 2023,
  "n": 77,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which out of these statements is not true?",
  "options": [
   "The continue statement applies only to loops, not to switch",
   "The break statement provides an early exit from for, while, do, and switch",
   "The continue statement causes the next iteration of the enclosing for, while, or do loop to begin",
   "None of these"
  ],
  "answer": 3,
  "sol": "All three statements about break and continue are true, so 'None of these' is the answer.",
  "src": "paper"
 },
 {
  "id": "2023-78",
  "year": 2023,
  "n": 78,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which of the following keywords was NOT newly added in the C99 standard?",
  "options": [
   "_Bool",
   "inline",
   "register",
   "restrict"
  ],
  "answer": 2,
  "sol": "register has been in C since the original K&R/ANSI C; _Bool, inline and restrict arrived with C99.",
  "src": "paper"
 },
 {
  "id": "2023-79",
  "year": 2023,
  "n": 79,
  "subject": "computer",
  "topic": "programming-concepts",
  "q": "Which of the following is not a valid C standard version?",
  "options": [
   "C07 (2007)",
   "C89/C90",
   "C99",
   "C11"
  ],
  "answer": 0,
  "sol": "The published standards are C89/C90, C99, C11 (and later C17/C23); there is no 2007 'C07' standard.",
  "src": "paper"
 },
 {
  "id": "2023-80",
  "year": 2023,
  "n": 80,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "The term 'Semantic Web' (Web 3.0) was coined by:",
  "options": [
   "Tim Berners-Lee",
   "Vint Cerf",
   "Steve Jobs",
   "Dennis Ritchie"
  ],
  "answer": 0,
  "sol": "Tim Berners-Lee, inventor of the World Wide Web, coined the term Semantic Web.",
  "src": "paper"
 },
 {
  "id": "2023-81",
  "year": 2023,
  "n": 81,
  "subject": "english",
  "topic": "synonyms",
  "q": "Choose the one which best expresses the meaning of the italicized part: His speech was full of affectation.",
  "options": [
   "boasting",
   "pretence",
   "pedantry",
   "euphemism"
  ],
  "answer": 1,
  "sol": "Affectation means artificial behaviour designed to impress — pretence.",
  "src": "paper"
 },
 {
  "id": "2023-82",
  "year": 2023,
  "n": 82,
  "subject": "english",
  "topic": "synonyms",
  "q": "Choose the one which best expresses the meaning of the italicized part: Reading of poetry is not congenial to her taste.",
  "options": [
   "suited",
   "possible",
   "effective",
   "proper"
  ],
  "answer": 0,
  "sol": "Congenial means agreeable or suited to one's taste.",
  "src": "paper"
 },
 {
  "id": "2023-83",
  "year": 2023,
  "n": 83,
  "subject": "english",
  "topic": "synonyms",
  "q": "Select the phrase which means most nearly the same as: \"general act of forgiveness on a national occasion\"",
  "options": [
   "benediction",
   "emancipation",
   "investiture",
   "amnesty"
  ],
  "answer": 3,
  "sol": "An amnesty is an official general pardon, typically granted on national occasions.",
  "src": "paper"
 },
 {
  "id": "2023-84",
  "year": 2023,
  "n": 84,
  "subject": "english",
  "topic": "synonyms",
  "q": "Pick the antonym of 'vacillating'",
  "options": [
   "wavering",
   "hesitant",
   "fickle",
   "resolute"
  ],
  "answer": 3,
  "sol": "Vacillating means indecisive; its opposite is resolute (firm, determined).",
  "src": "paper"
 },
 {
  "id": "2023-85",
  "year": 2023,
  "n": 85,
  "subject": "english",
  "topic": "synonyms",
  "q": "Pick the synonym of 'patronage'",
  "options": [
   "criticism",
   "support",
   "opposition",
   "neglect"
  ],
  "answer": 1,
  "sol": "Patronage means backing or support given by a patron.",
  "src": "paper"
 },
 {
  "id": "2023-86",
  "year": 2023,
  "n": 86,
  "subject": "english",
  "topic": "idioms",
  "q": "The idiom 'to stick to one's guns' means:",
  "options": [
   "to maintain one's own stand or opinion",
   "to fight bravely",
   "to carry weapons",
   "to threaten someone"
  ],
  "answer": 0,
  "sol": "To stick to one's guns is to hold firm to one's position despite opposition.",
  "src": "paper"
 },
 {
  "id": "2023-87",
  "year": 2023,
  "n": 87,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Supply the correct tense form: Did you think you ............... (see) me somewhere before?",
  "options": [
   "have seen",
   "saw",
   "had seen",
   "would see"
  ],
  "answer": 2,
  "sol": "The seeing precedes the past-tense thinking, so the past perfect 'had seen' is required.",
  "src": "paper"
 },
 {
  "id": "2023-88",
  "year": 2023,
  "n": 88,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Supply the correct words: Having placed .................. proposals before you, I now .................. your decision.",
  "options": [
   "alternate, waited for",
   "different, wait to",
   "alternative, await",
   "many, am waiting"
  ],
  "answer": 2,
  "sol": "'Alternative proposals' is idiomatic, and the present simple 'await' (no preposition) completes it correctly.",
  "src": "paper"
 },
 {
  "id": "2023-89",
  "year": 2023,
  "n": 89,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Choose the correct preposition: He was of a charitable disposition, but did not like a number of his relatives trying to live ................. him without trying to earn their living.",
  "options": [
   "off",
   "through",
   "with",
   "near"
  ],
  "answer": 0,
  "sol": "To 'live off' someone is to depend on them for one's living.",
  "src": "paper"
 },
 {
  "id": "2023-90",
  "year": 2023,
  "n": 90,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Select the sentence which best expresses \"A stone struck me on the head\" in Passive voice.",
  "options": [
   "I was struck by a stone on the head.",
   "I was struck on the head by a stone.",
   "My head was struck by a stone.",
   "I had been struck by a stone on the head."
  ],
  "answer": 1,
  "sol": "The passive keeps the adverbial next to the verb phrase it modifies: 'I was struck on the head by a stone.'",
  "src": "paper"
 },
 {
  "id": "2023-91",
  "year": 2023,
  "n": 91,
  "subject": "reasoning",
  "topic": "letter-series",
  "q": "In the 3×3 letter grid the rows are (Z, ?, S), (R, O, ?), (?, G, C). Each column decreases by 8 alphabet positions. The three missing letters (row-wise) are:",
  "options": [
   "WJK",
   "KWT",
   "WKJ",
   "JKW"
  ],
  "answer": 2,
  "sol": "Columns step down by 8: Z(26)-R(18)-J(10), W(23)-O(15)-G(7), S(19)-K(11)-C(3); the missing letters are W, K, J.",
  "src": "paper"
 },
 {
  "id": "2023-92",
  "year": 2023,
  "n": 92,
  "subject": "reasoning",
  "topic": "age-puzzles",
  "q": "In the number grid (72, 24, 6), (96, 16, 12), (108, ?, 18), find the missing number.",
  "options": [
   "12",
   "16",
   "18",
   "20"
  ],
  "answer": 0,
  "sol": "In each row, (col2 × col3) = 2 × col1: 24×6 = 144 = 2×72 and 16×12 = 192 = 2×96, so ? × 18 = 216 gives 12.",
  "src": "paper"
 },
 {
  "id": "2023-93",
  "year": 2023,
  "n": 93,
  "subject": "reasoning",
  "topic": "dictionary-order",
  "q": "In a row of men, Manoj is 30ᵗʰ from the right and Kiran is 20ᵗʰ from the left. When they interchange their position, Manoj becomes 35ᵗʰ from the right. What is the total number of men in the row?",
  "options": [
   "45",
   "44",
   "54",
   "34"
  ],
  "answer": 2,
  "sol": "After the swap Manoj occupies Kiran's place: 20ᵗʰ from left and 35ᵗʰ from right, so total = 20 + 35 − 1 = 54.",
  "src": "paper"
 },
 {
  "id": "2023-94",
  "year": 2023,
  "n": 94,
  "subject": "reasoning",
  "topic": "calendars",
  "q": "If John celebrated his victory day on Tuesday, 5ᵗʰ January 1965, when will he celebrate his next victory day on the same day (Tuesday)?",
  "options": [
   "5ᵗʰ January 1970",
   "5ᵗʰ January 1971",
   "5ᵗʰ January 1973",
   "5ᵗʰ January 1974"
  ],
  "answer": 1,
  "sol": "5 Jan advances one weekday per year, two after a leap year: 1966 Wed, 1967 Thu, 1968 Fri, 1969 Sun, 1970 Mon, 1971 Tue.",
  "src": "paper"
 },
 {
  "id": "2023-95",
  "year": 2023,
  "n": 95,
  "subject": "reasoning",
  "topic": "direction-sense",
  "q": "A child went 90 m east to look for his father, then turned right and went 20 m. After this he turned right and after going 30 m he reached his uncle's house. His father was not there. From here he went 100 m to his north and met his father. How far did he meet his father from the starting point?",
  "options": [
   "80 m",
   "100 m",
   "140 m",
   "260 m"
  ],
  "answer": 1,
  "sol": "Net displacement: east 90 − 30 = 60 m, north 100 − 20 = 80 m; distance = √(60² + 80²) = 100 m.",
  "src": "paper"
 },
 {
  "id": "2023-96",
  "year": 2023,
  "n": 96,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "Sunil is the son of Kesav. Simran, Kesav's sister, has a son Maruti and a daughter Sita. Prem is the maternal uncle of Maruti. How is Sunil related to Maruti?",
  "options": [
   "Uncle",
   "Brother",
   "Nephew",
   "Cousin"
  ],
  "answer": 3,
  "sol": "Sunil's father Kesav and Maruti's mother Simran are siblings, so Sunil and Maruti are cousins.",
  "src": "paper"
 },
 {
  "id": "2023-97",
  "year": 2023,
  "n": 97,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "[Figure matrix] Select a suitable figure from the four alternatives that would complete the 3×3 figure matrix. In each row, the third figure contains only the elements common to the first two figures.",
  "options": [
   "Answer figure (1)",
   "Answer figure (2)",
   "Answer figure (3)",
   "Answer figure (4)"
  ],
  "answer": 0,
  "sol": "Row 3's first two figures share only the small hook curve, so the answer is the bare curve, figure (1).",
  "src": "paper",
  "flag": "Figure-based question read from a low-quality scan -- verify against the official key."
 },
 {
  "id": "2023-98",
  "year": 2023,
  "n": 98,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "[Cube folding] A net (x) with two white squares, one black square and one grey square is folded into a cube along the marked lines. Which of the answer cubes (a), (b), (c), (d) can result?",
  "options": [
   "a, c, d",
   "b, c, d",
   "a, b, c",
   "None of these"
  ],
  "answer": 2,
  "sol": "Views combining white-white, white-grey and black-grey faces are constructible, but an all-black cube view (d) is impossible with only one black face.",
  "src": "paper",
  "flag": "Figure-based question read from a low-quality scan -- verify against the official key."
 },
 {
  "id": "2023-99",
  "year": 2023,
  "n": 99,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Find the missing terms of this series:  b, a, a, b, ?, a, b, a, ?, b, b, a, ?, ?",
  "options": [
   "bbaa",
   "aaaa",
   "abab",
   "baba"
  ],
  "answer": 3,
  "sol": "The series repeats the block 'baabba': filling positions 5, 9, 13, 14 with b, a, b, a completes it.",
  "src": "paper"
 },
 {
  "id": "2023-100",
  "year": 2023,
  "n": 100,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Complete the series:  Z, L, X, J, V, H, T, F, ...., .....",
  "options": [
   "D, R",
   "R, D",
   "D, D",
   "R, R"
  ],
  "answer": 1,
  "sol": "Two interleaved chains each step back two letters: Z, X, V, T, R and L, J, H, F, D — giving R, D.",
  "src": "paper"
 },
 {
  "id": "2024-1",
  "year": 2024,
  "n": 1,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Let A = {1, 2, 3} and consider the relation R = {(1, 1), (2, 2), (3, 3), (1, 2), (2, 3), (1, 3)}. Then R is",
  "options": [
   "reflexive but not symmetric",
   "reflexive but not transitive",
   "symmetric and transitive",
   "neither symmetric, nor transitive"
  ],
  "answer": 0,
  "sol": "All (a,a) pairs are present (reflexive) and every required composition is present (transitive), but (1,2) ∈ R while (2,1) ∉ R, so R is not symmetric.",
  "src": "paper"
 },
 {
  "id": "2024-2",
  "year": 2024,
  "n": 2,
  "subject": "math",
  "topic": "relations-functions",
  "q": "If a relation R on the set {1, 2, 3} is defined by R = {(1, 2)}, then R is",
  "options": [
   "reflexive",
   "transitive",
   "symmetric",
   "None of these"
  ],
  "answer": 1,
  "sol": "With a single pair there is no chain to violate transitivity, so R is vacuously transitive; it is neither reflexive nor symmetric.",
  "src": "paper"
 },
 {
  "id": "2024-3",
  "year": 2024,
  "n": 3,
  "subject": "math",
  "topic": "relations-functions",
  "q": "A = {1, 2, 3}. Which of the following functions f : A → A does not have an inverse function?",
  "options": [
   "{(1, 1), (2, 2), (3, 3)}",
   "{(1, 2), (2, 1), (3, 1)}",
   "{(1, 3), (3, 2), (2, 1)}",
   "{(1, 2), (2, 3), (3, 1)}"
  ],
  "answer": 1,
  "sol": "In option B both 2 and 3 map to 1, so the function is not one-one and has no inverse; the other three are bijections.",
  "src": "paper"
 },
 {
  "id": "2024-4",
  "year": 2024,
  "n": 4,
  "subject": "math",
  "topic": "relations-functions",
  "q": "The maximum number of equivalence relations on the set A = {1, 2, 3} are",
  "options": [
   "1",
   "2",
   "3",
   "5"
  ],
  "answer": 3,
  "sol": "Equivalence relations correspond to partitions of the set; a 3-element set has Bell number B(3) = 5 partitions.",
  "src": "paper"
 },
 {
  "id": "2024-5",
  "year": 2024,
  "n": 5,
  "subject": "math",
  "topic": "relations-functions",
  "q": "If f : R → R such that f(x) = 3x then what type of a function is f?",
  "options": [
   "one-one onto",
   "many one onto",
   "one-one into",
   "many-one into"
  ],
  "answer": 0,
  "sol": "f(x) = 3x is strictly increasing (one-one) and every real y is reached by x = y/3 (onto).",
  "src": "paper"
 },
 {
  "id": "2024-6",
  "year": 2024,
  "n": 6,
  "subject": "math",
  "topic": "relations-functions",
  "q": "A relation R in a set A is called ________, if (a₁, a₂) ∈ R implies (a₂, a₁) ∈ R, for all a₁, a₂ ∈ A.",
  "options": [
   "symmetric",
   "transitive",
   "equivalence",
   "non-symmetric"
  ],
  "answer": 0,
  "sol": "This is the definition of a symmetric relation.",
  "src": "paper"
 },
 {
  "id": "2024-7",
  "year": 2024,
  "n": 7,
  "subject": "math",
  "topic": "relations-functions",
  "q": "Let f : R → R be defined by f(x) = 1/x ∀ x ∈ R. Then f is",
  "options": [
   "one-one",
   "onto",
   "bijective",
   "not defined"
  ],
  "answer": 3,
  "sol": "1/x is not defined at x = 0, so f is not defined on all of R.",
  "src": "paper"
 },
 {
  "id": "2024-8",
  "year": 2024,
  "n": 8,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "If x² + ax + b = 0 and x² + bx + a = 0 (a ≠ b) have exactly 1 common root then what is the value of (a + b)?",
  "options": [
   "1",
   "0",
   "-1",
   "3"
  ],
  "answer": 2,
  "sol": "Subtracting the equations gives (a − b)x + (b − a) = 0, so x = 1 is the common root; substituting, 1 + a + b = 0, hence a + b = −1.",
  "src": "paper"
 },
 {
  "id": "2024-9",
  "year": 2024,
  "n": 9,
  "subject": "math",
  "topic": "binomial-theorem",
  "q": "The coefficient of the middle term in the expansion of (2 + 3x)⁴ is:",
  "options": [
   "5!",
   "6",
   "216",
   "8!"
  ],
  "answer": 2,
  "sol": "The middle (3rd) term is ⁴C₂·2²·(3x)² = 6·4·9x² = 216x², so the coefficient is 216.",
  "src": "paper"
 },
 {
  "id": "2024-10",
  "year": 2024,
  "n": 10,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "Simplified form of cos⁻¹(4x³ − 3x)",
  "options": [
   "3 sin⁻¹x",
   "3 cos⁻¹x",
   "π − 3 sin⁻¹x",
   "None of the above"
  ],
  "answer": 1,
  "sol": "Put x = cos θ; then 4x³ − 3x = cos 3θ, so cos⁻¹(4x³ − 3x) = 3θ = 3 cos⁻¹x.",
  "src": "paper"
 },
 {
  "id": "2024-11",
  "year": 2024,
  "n": 11,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "tan⁻¹(1/2) + tan⁻¹(1/3) =",
  "options": [
   "π/4",
   "π/2",
   "π/3",
   "π"
  ],
  "answer": 0,
  "sol": "tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹((1/2 + 1/3)/(1 − 1/6)) = tan⁻¹(1) = π/4.",
  "src": "paper"
 },
 {
  "id": "2024-12",
  "year": 2024,
  "n": 12,
  "subject": "math",
  "topic": "inverse-trig",
  "q": "sin(tan⁻¹ x), where |x| < 1, is equal to:",
  "options": [
   "x/√(1 − x²)",
   "1/√(1 − x²)",
   "1/√(1 + x²)",
   "x/√(1 + x²)"
  ],
  "answer": 3,
  "sol": "If θ = tan⁻¹x, draw a right triangle with opposite x and adjacent 1; sin θ = x/√(1 + x²).",
  "src": "paper"
 },
 {
  "id": "2024-13",
  "year": 2024,
  "n": 13,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If A is a square matrix such that A² = A, then (I − A)³ + A is equal to",
  "options": [
   "I",
   "0",
   "I − A",
   "I + A"
  ],
  "answer": 0,
  "sol": "With A² = A (so A³ = A), (I − A)³ = I − 3A + 3A² − A³ = I − A; adding A gives I.",
  "src": "paper"
 },
 {
  "id": "2024-14",
  "year": 2024,
  "n": 14,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "A square matrix A = [aᵢⱼ]ₙₓₙ is called a lower triangular matrix if aᵢⱼ = 0 for",
  "options": [
   "i = j",
   "i > j",
   "i < j",
   "None of these"
  ],
  "answer": 2,
  "sol": "A lower triangular matrix has zeros above the diagonal, i.e. aᵢⱼ = 0 whenever i < j.",
  "src": "paper"
 },
 {
  "id": "2024-15",
  "year": 2024,
  "n": 15,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "A matrix A = [aᵢⱼ]ₘₓₙ is said to be symmetric if",
  "options": [
   "aᵢⱼ = 0",
   "aᵢⱼ = aⱼᵢ",
   "aᵢⱼ = -aⱼᵢ",
   "aᵢⱼ = 1"
  ],
  "answer": 1,
  "sol": "Symmetric means the matrix equals its transpose: aᵢⱼ = aⱼᵢ.",
  "src": "paper"
 },
 {
  "id": "2024-16",
  "year": 2024,
  "n": 16,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "Let A be a non-singular matrix of the order 2 × 2 then |A⁻¹| =",
  "options": [
   "|A|",
   "1/|A|",
   "0",
   "1"
  ],
  "answer": 1,
  "sol": "|A⁻¹| = 1/|A| since |A||A⁻¹| = |AA⁻¹| = |I| = 1.",
  "src": "paper"
 },
 {
  "id": "2024-17",
  "year": 2024,
  "n": 17,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If A and B are symmetric matrices of the same order, then (AB − BA) is a",
  "options": [
   "Null matrix",
   "Symmetric matrix",
   "Skew symmetric matrix",
   "None of the above"
  ],
  "answer": 2,
  "sol": "(AB − BA)ᵀ = BᵀAᵀ − AᵀBᵀ = BA − AB = −(AB − BA), so it is skew-symmetric.",
  "src": "paper"
 },
 {
  "id": "2024-18",
  "year": 2024,
  "n": 18,
  "subject": "math",
  "topic": "limits",
  "q": "What is the value of lim x→0 (x·tanx / cotx)?",
  "options": [
   "0",
   "1",
   "2",
   "12"
  ],
  "answer": 0,
  "sol": "x·tan x / cot x = x·tan²x; as x → 0 each factor tends to 0, so the limit is 0.",
  "src": "paper"
 },
 {
  "id": "2024-19",
  "year": 2024,
  "n": 19,
  "subject": "math",
  "topic": "differentiation",
  "q": "If sec((x−y)/(x+y)) = a then dy/dx is",
  "options": [
   "−y/x",
   "x/y",
   "−x/y",
   "y/x"
  ],
  "answer": 3,
  "sol": "sec((x−y)/(x+y)) = a forces (x−y)/(x+y) to be a constant, so y = kx for some constant k, giving dy/dx = k = y/x.",
  "src": "paper"
 },
 {
  "id": "2024-20",
  "year": 2024,
  "n": 20,
  "subject": "math",
  "topic": "differentiation",
  "q": "If xʸ · yˣ = 16, then dy/dx at (2, 2) is",
  "options": [
   "0",
   "1",
   "-1",
   "None of these"
  ],
  "answer": 2,
  "sol": "Taking logs, y ln x + x ln y = ln 16; differentiating and substituting x = y = 2 gives dy/dx = −(ln 2 + 1)/(1 + ln 2) = −1.",
  "src": "paper"
 },
 {
  "id": "2024-21",
  "year": 2024,
  "n": 21,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "The function f(x) = x + cos x is",
  "options": [
   "always increasing",
   "always decreasing",
   "increasing for certain range of x",
   "None of these"
  ],
  "answer": 0,
  "sol": "f'(x) = 1 − sin x ≥ 0 for all x, so the function is always increasing.",
  "src": "paper"
 },
 {
  "id": "2024-22",
  "year": 2024,
  "n": 22,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "∫ x² sin x³ dx =",
  "options": [
   "1/3 cos x³ + c",
   "−1/3 cos x + c",
   "−1/3 cos x³ + c",
   "1/2 sin x³ + c"
  ],
  "answer": 2,
  "sol": "With u = x³, du = 3x² dx, the integral becomes (1/3)∫ sin u du = −(1/3)cos x³ + c.",
  "src": "paper"
 },
 {
  "id": "2024-23",
  "year": 2024,
  "n": 23,
  "subject": "math",
  "topic": "linear-programming",
  "q": "Objective function of a linear programming problem is",
  "options": [
   "a constraint",
   "function to be optimized",
   "A relation between the variables",
   "None of these"
  ],
  "answer": 1,
  "sol": "The objective function is the linear function that has to be maximized or minimized.",
  "src": "paper"
 },
 {
  "id": "2024-24",
  "year": 2024,
  "n": 24,
  "subject": "math",
  "topic": "complex-numbers",
  "q": "If |z₁| = 4, |z₂| = 3, then what is the value of |z₁ + z₂ + 3 + 4i|?",
  "options": [
   "Less than 2",
   "Less than 5",
   "Less than 7",
   "Less than 12"
  ],
  "answer": 3,
  "sol": "By the triangle inequality |z₁ + z₂ + 3 + 4i| ≤ |z₁| + |z₂| + |3 + 4i| = 4 + 3 + 5 = 12.",
  "src": "paper"
 },
 {
  "id": "2024-25",
  "year": 2024,
  "n": 25,
  "subject": "math",
  "topic": "linear-programming",
  "q": "Region represented by x ≥ 0, y ≥ 0 is:",
  "options": [
   "first quadrant",
   "second quadrant",
   "third quadrant",
   "fourth quadrant"
  ],
  "answer": 0,
  "sol": "Non-negative x and y describe the first quadrant.",
  "src": "paper"
 },
 {
  "id": "2024-26",
  "year": 2024,
  "n": 26,
  "subject": "math",
  "topic": "probability",
  "q": "An urn contains 10 black and 5 white balls. Two balls are drawn from the urn one after the other without replacement. What is the probability that both drawn balls are black?",
  "options": [
   "3/7",
   "7/3",
   "1/7",
   "1/3"
  ],
  "answer": 0,
  "sol": "P = (10/15)·(9/14) = 90/210 = 3/7.",
  "src": "paper"
 },
 {
  "id": "2024-27",
  "year": 2024,
  "n": 27,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "The absolute maximum value of y = x³ − 3x + 2 in 0 ≤ x ≤ 2 is",
  "options": [
   "0",
   "2",
   "4",
   "6"
  ],
  "answer": 2,
  "sol": "y' = 3x² − 3 = 0 at x = 1; comparing y(0) = 2, y(1) = 0, y(2) = 4, the maximum is 4.",
  "src": "paper"
 },
 {
  "id": "2024-28",
  "year": 2024,
  "n": 28,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "∫₀^π sin²x dx =",
  "options": [
   "π/2",
   "π/4",
   "2π",
   "4π"
  ],
  "answer": 0,
  "sol": "∫₀^π sin²x dx = ∫₀^π (1 − cos 2x)/2 dx = π/2.",
  "src": "paper"
 },
 {
  "id": "2024-29",
  "year": 2024,
  "n": 29,
  "subject": "math",
  "topic": "probability",
  "q": "If P(A) = 0.4, P(B) = 0.7 and P(B|A) = 0.6 then P(A∪B) is equal to",
  "options": [
   "0.24",
   "0.3",
   "0.48",
   "0.86"
  ],
  "answer": 3,
  "sol": "P(A∩B) = P(A)·P(B|A) = 0.24, so P(A∪B) = 0.4 + 0.7 − 0.24 = 0.86.",
  "src": "paper"
 },
 {
  "id": "2024-30",
  "year": 2024,
  "n": 30,
  "subject": "math",
  "topic": "indefinite-integration",
  "q": "The area bounded by the curves y² = 4x and y = x is equal to",
  "options": [
   "1/3",
   "8/3",
   "35/6",
   "None of these"
  ],
  "answer": 1,
  "sol": "The curves meet at x = 0 and x = 4; area = ∫₀⁴ (2√x − x) dx = 32/3 − 8 = 8/3.",
  "src": "paper"
 },
 {
  "id": "2024-31",
  "year": 2024,
  "n": 31,
  "subject": "math",
  "topic": "differential-equations",
  "q": "What is the order of differential equation y'' + 5y' + 6 = 0?",
  "options": [
   "0",
   "1",
   "2",
   "3"
  ],
  "answer": 2,
  "sol": "The highest-order derivative present is y'', so the order is 2.",
  "src": "paper"
 },
 {
  "id": "2024-32",
  "year": 2024,
  "n": 32,
  "subject": "math",
  "topic": "application-derivatives",
  "q": "The side of an equilateral triangle is increasing at the rate of 2 cm/s. The rate at which area increases when the side is 10 cm will be",
  "options": [
   "10 cm²/s",
   "10/3 cm²/s",
   "√3 cm²/s",
   "10√3 cm²/s"
  ],
  "answer": 3,
  "sol": "A = (√3/4)s², so dA/dt = (√3/2)·s·ds/dt = (√3/2)·10·2 = 10√3 cm²/s.",
  "src": "paper"
 },
 {
  "id": "2024-33",
  "year": 2024,
  "n": 33,
  "subject": "math",
  "topic": "vectors",
  "q": "The scalar product of 5i + j − 3k and 3i − 4j + 7k is:",
  "options": [
   "15",
   "-15",
   "10",
   "-10"
  ],
  "answer": 3,
  "sol": "(5)(3) + (1)(−4) + (−3)(7) = 15 − 4 − 21 = −10.",
  "src": "paper"
 },
 {
  "id": "2024-34",
  "year": 2024,
  "n": 34,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If aₙ = 4n + 6, find 15ᵗʰ term of the sequence.",
  "options": [
   "6",
   "10",
   "60",
   "66"
  ],
  "answer": 3,
  "sol": "a₁₅ = 4(15) + 6 = 66.",
  "src": "paper"
 },
 {
  "id": "2024-35",
  "year": 2024,
  "n": 35,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If A.M. of two numbers is 15/2 and their G.M. is 6, then find the two numbers.",
  "options": [
   "6 and 8",
   "12 and 3",
   "24 and 6",
   "27 and 3"
  ],
  "answer": 1,
  "sol": "a + b = 15 and ab = 36 give the quadratic x² − 15x + 36 = 0, i.e. x = 12 or 3.",
  "src": "paper"
 },
 {
  "id": "2024-36",
  "year": 2024,
  "n": 36,
  "subject": "math",
  "topic": "discrete-math",
  "q": "The compound statement with 'And' is false if ________ of its component statements are ________.",
  "options": [
   "all, true",
   "any, true",
   "any, false",
   "None of the above"
  ],
  "answer": 2,
  "sol": "A conjunction is false as soon as any one of its components is false.",
  "src": "paper"
 },
 {
  "id": "2024-37",
  "year": 2024,
  "n": 37,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "If ⁿP₃ = 4 · ⁿP₂. Find n.",
  "options": [
   "3",
   "2",
   "6",
   "5"
  ],
  "answer": 2,
  "sol": "n(n−1)(n−2) = 4·n(n−1) gives n − 2 = 4, so n = 6.",
  "src": "paper"
 },
 {
  "id": "2024-38",
  "year": 2024,
  "n": 38,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "ⁿPᵣ = ⁿCᵣ * ______",
  "options": [
   "r!",
   "1/r!",
   "n!",
   "1/n!"
  ],
  "answer": 0,
  "sol": "Each combination of r objects can be arranged in r! ways: ⁿPᵣ = ⁿCᵣ · r!.",
  "src": "paper"
 },
 {
  "id": "2024-39",
  "year": 2024,
  "n": 39,
  "subject": "math",
  "topic": "statistics",
  "q": "Find the variance of the observation values taken in the lab: 4.2, 4.3, 4, 4.1",
  "options": [
   "0.27",
   "0.28",
   "0.3",
   "0.31"
  ],
  "answer": 2,
  "sol": "",
  "src": "paper",
  "flag": "As printed the variance of 4.2, 4.3, 4, 4.1 is 0.0125, which matches no option (their range is 0.3); the data or options appear misprinted. C (0.3) is the most plausible intended key -- verify against an official key."
 },
 {
  "id": "2024-40",
  "year": 2024,
  "n": 40,
  "subject": "math",
  "topic": "statistics",
  "q": "If the coefficient of variation is 100 and the mean of the data is 25, then find the standard deviation.",
  "options": [
   "5",
   "10",
   "15",
   "25"
  ],
  "answer": 3,
  "sol": "CV = (σ/mean)·100 = 100 means σ = mean = 25.",
  "src": "paper"
 },
 {
  "id": "2024-41",
  "year": 2024,
  "n": 41,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "One Gigabyte is approximately equal to",
  "options": [
   "1,000,000 bytes",
   "1,000,000,000 bytes",
   "1,000,000,000,000 bytes",
   "None of these"
  ],
  "answer": 1,
  "sol": "1 GB ≈ 10⁹ = 1,000,000,000 bytes.",
  "src": "paper"
 },
 {
  "id": "2024-42",
  "year": 2024,
  "n": 42,
  "subject": "computer",
  "topic": "security",
  "q": "In Computer world, Trojan Horse refers to",
  "options": [
   "Virus",
   "Malware",
   "Worm",
   "Spyware"
  ],
  "answer": 1,
  "sol": "A Trojan horse is malware disguised as legitimate software; unlike viruses and worms it does not self-replicate.",
  "src": "paper"
 },
 {
  "id": "2024-43",
  "year": 2024,
  "n": 43,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Computer resolution measures?",
  "options": [
   "Size of screen",
   "Shape of screen",
   "Number of pixels",
   "Number of colours it support"
  ],
  "answer": 2,
  "sol": "Resolution is the count of pixels displayed (e.g. 1920 × 1080).",
  "src": "paper"
 },
 {
  "id": "2024-44",
  "year": 2024,
  "n": 44,
  "subject": "computer",
  "topic": "operating-systems",
  "q": "A collection of program that controls how your computer system runs and processes information is called",
  "options": [
   "Operating System",
   "Computer",
   "Office",
   "Compiler"
  ],
  "answer": 0,
  "sol": "The operating system manages and controls the computer's operation.",
  "src": "paper"
 },
 {
  "id": "2024-45",
  "year": 2024,
  "n": 45,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "________ is the application of the investigation and analysis techniques to gather and preserve evidence from a particular computing device in a way that is suitable for presentation in a court of law.",
  "options": [
   "Robotics",
   "Animation",
   "Simulation",
   "Computer Forensics"
  ],
  "answer": 3,
  "sol": "Computer (digital) forensics gathers and preserves digital evidence for legal proceedings.",
  "src": "paper"
 },
 {
  "id": "2024-46",
  "year": 2024,
  "n": 46,
  "subject": "computer",
  "topic": "networking",
  "q": "What is the full form of W3C?",
  "options": [
   "World Wide Web Consortium",
   "World Wide Web Company",
   "World Wide Web Center",
   "World Wide Web Command"
  ],
  "answer": 0,
  "sol": "W3C = World Wide Web Consortium, the web standards body.",
  "src": "paper"
 },
 {
  "id": "2024-47",
  "year": 2024,
  "n": 47,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "One nibble is equal to how many bits?",
  "options": [
   "4 bits",
   "8 bits",
   "12 bits",
   "16 bits"
  ],
  "answer": 0,
  "sol": "A nibble is 4 bits (half a byte).",
  "src": "paper"
 },
 {
  "id": "2024-48",
  "year": 2024,
  "n": 48,
  "subject": "computer",
  "topic": "security",
  "q": "Which of the following is an anti-virus software?",
  "options": [
   "Dreamweaver",
   "McAfee",
   "Flash",
   "Oracle"
  ],
  "answer": 1,
  "sol": "McAfee is antivirus software; Dreamweaver is a web editor, Flash a multimedia platform, Oracle a database.",
  "src": "paper"
 },
 {
  "id": "2024-49",
  "year": 2024,
  "n": 49,
  "subject": "computer",
  "topic": "security",
  "q": "What is the term used for verification of a login name and password in computer terminology?",
  "options": [
   "Configuration",
   "Authentication",
   "Accessibility",
   "Logging"
  ],
  "answer": 1,
  "sol": "Verifying credentials is called authentication.",
  "src": "paper"
 },
 {
  "id": "2024-50",
  "year": 2024,
  "n": 50,
  "subject": "computer",
  "topic": "networking",
  "q": "A technique used by codes to convert an analog signal into a digital bit stream is known as",
  "options": [
   "Pulse code modulation",
   "Pulse stretcher",
   "Query processing",
   "Queue management"
  ],
  "answer": 0,
  "sol": "Pulse Code Modulation (PCM) digitizes analog signals.",
  "src": "paper"
 },
 {
  "id": "2024-51",
  "year": 2024,
  "n": 51,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "What is e-commerce?",
  "options": [
   "Buying and selling computer products",
   "Buying and selling products and services not found in stores",
   "Buying and selling international goods",
   "Buying and selling products and services over the Internet"
  ],
  "answer": 3,
  "sol": "E-commerce is trading products and services over the Internet.",
  "src": "paper"
 },
 {
  "id": "2024-52",
  "year": 2024,
  "n": 52,
  "subject": "computer",
  "topic": "networking",
  "q": "In networking terminology UTP means",
  "options": [
   "Ubiquitous Teflon Port",
   "Unshielded Twisted Pair",
   "Uniformly Terminating Port",
   "Unshielded T-connector Port"
  ],
  "answer": 1,
  "sol": "UTP = Unshielded Twisted Pair cabling.",
  "src": "paper"
 },
 {
  "id": "2024-53",
  "year": 2024,
  "n": 53,
  "subject": "computer",
  "topic": "networking",
  "q": "What is a Firewall in Computer Network?",
  "options": [
   "The physical boundary of Network",
   "An operating System of Computer Network",
   "A system designed to prevent unauthorized access",
   "A web browsing Software"
  ],
  "answer": 2,
  "sol": "A firewall is a security system that prevents unauthorized access to or from a network.",
  "src": "paper"
 },
 {
  "id": "2024-54",
  "year": 2024,
  "n": 54,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is the numerical computing software for scientists and mathematicians?",
  "options": [
   "EDGE",
   "Excel",
   "MATLAB",
   "Ada"
  ],
  "answer": 2,
  "sol": "MATLAB is the standard numerical-computing environment for scientists and engineers.",
  "src": "paper"
 },
 {
  "id": "2024-55",
  "year": 2024,
  "n": 55,
  "subject": "computer",
  "topic": "networking",
  "q": "A wireless technology built in electronic gadgets used for exchanging data over short distances is?",
  "options": [
   "Bluetooth",
   "Wifi",
   "Modem",
   "USB"
  ],
  "answer": 0,
  "sol": "Bluetooth is designed for short-range wireless data exchange between devices.",
  "src": "paper"
 },
 {
  "id": "2024-56",
  "year": 2024,
  "n": 56,
  "subject": "computer",
  "topic": "networking",
  "q": "Full form of URL is?",
  "options": [
   "Uniform Resource Locator",
   "Uniform Resource Link",
   "Uniform Registered Link",
   "Unified Resource Link"
  ],
  "answer": 0,
  "sol": "URL = Uniform Resource Locator.",
  "src": "paper"
 },
 {
  "id": "2024-57",
  "year": 2024,
  "n": 57,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Who is also known as Father of Computer?",
  "options": [
   "Vint Cerf",
   "Tim Berner Lee",
   "Charles Babbage",
   "Steve Jobs"
  ],
  "answer": 2,
  "sol": "Charles Babbage, designer of the Analytical Engine, is called the father of the computer.",
  "src": "paper"
 },
 {
  "id": "2024-58",
  "year": 2024,
  "n": 58,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "An electronic path, that sends signals from one part of computer to another is?",
  "options": [
   "Logic Gate",
   "Bus",
   "Modem",
   "Serial Port"
  ],
  "answer": 1,
  "sol": "A bus carries signals between components of a computer.",
  "src": "paper"
 },
 {
  "id": "2024-59",
  "year": 2024,
  "n": 59,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "A device used for video games, flight simulators, training simulators and for controlling industrial robots:",
  "options": [
   "Mouse",
   "Light pen",
   "Joystick",
   "Keyboard"
  ],
  "answer": 2,
  "sol": "A joystick is the standard input device for games and simulators.",
  "src": "paper"
 },
 {
  "id": "2024-60",
  "year": 2024,
  "n": 60,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "What is used to make computer chips?",
  "options": [
   "Copper",
   "Steel",
   "Silicon",
   "Iron"
  ],
  "answer": 2,
  "sol": "Chips are fabricated on silicon wafers.",
  "src": "paper"
 },
 {
  "id": "2024-61",
  "year": 2024,
  "n": 61,
  "subject": "computer",
  "topic": "internet-email",
  "q": "Which Technology company has launched a new initiative called 'Startup School'?",
  "options": [
   "Microsoft",
   "Google",
   "Amazon",
   "Apple"
  ],
  "answer": 1,
  "sol": "Google launched the 'Startup School' initiative to mentor early-stage startups.",
  "src": "paper"
 },
 {
  "id": "2024-62",
  "year": 2024,
  "n": 62,
  "subject": "computer",
  "topic": "operating-systems",
  "q": "Mac operating system is developed by which company",
  "options": [
   "Microsoft",
   "IBM",
   "Samsung",
   "Apple"
  ],
  "answer": 3,
  "sol": "macOS is developed by Apple.",
  "src": "paper"
 },
 {
  "id": "2024-63",
  "year": 2024,
  "n": 63,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which term is related to database?",
  "options": [
   "PHP",
   "Oracle",
   "Java",
   "Assembly"
  ],
  "answer": 1,
  "sol": "Oracle is a database management system; the others are programming languages.",
  "src": "paper"
 },
 {
  "id": "2024-64",
  "year": 2024,
  "n": 64,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Total number of function keys on a computer keyboard is",
  "options": [
   "10",
   "12",
   "14",
   "8"
  ],
  "answer": 1,
  "sol": "Standard keyboards have 12 function keys, F1-F12.",
  "src": "paper"
 },
 {
  "id": "2024-65",
  "year": 2024,
  "n": 65,
  "subject": "computer",
  "topic": "number-systems",
  "q": "The octal equivalent of the binary number (0010010100)₂ is ________",
  "options": [
   "422",
   "242",
   "224",
   "226"
  ],
  "answer": 2,
  "sol": "Grouping from the right in threes: 0 010 010 100 → 0224, i.e. (224)₈ (decimal 148).",
  "src": "paper"
 },
 {
  "id": "2024-66",
  "year": 2024,
  "n": 66,
  "subject": "computer",
  "topic": "number-systems",
  "q": "The 10's complement of 455 is ________",
  "options": [
   "543",
   "544",
   "545",
   "546"
  ],
  "answer": 2,
  "sol": "10's complement = 1000 − 455 = 545.",
  "src": "paper"
 },
 {
  "id": "2024-67",
  "year": 2024,
  "n": 67,
  "subject": "computer",
  "topic": "number-systems",
  "q": "The 2's complement of 5 is ________",
  "options": [
   "1011",
   "0101",
   "1010",
   "0011"
  ],
  "answer": 0,
  "sol": "5 = 0101; 1's complement 1010, plus 1 gives 1011.",
  "src": "paper"
 },
 {
  "id": "2024-68",
  "year": 2024,
  "n": 68,
  "subject": "computer",
  "topic": "number-systems",
  "q": "The decimal equivalent of (0.101)₂ will be ________",
  "options": [
   "0.5",
   "0.625",
   "0.25",
   "0.875"
  ],
  "answer": 1,
  "sol": "0.101₂ = 1/2 + 1/8 = 0.625.",
  "src": "paper"
 },
 {
  "id": "2024-69",
  "year": 2024,
  "n": 69,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "Which of the following is false?",
  "options": [
   "x+y = y+x",
   "x.y = y.x",
   "x.x' = 1",
   "x+x' = 1"
  ],
  "answer": 2,
  "sol": "By the complement law x·x' = 0 (not 1); x + x' = 1 is true.",
  "src": "paper"
 },
 {
  "id": "2024-70",
  "year": 2024,
  "n": 70,
  "subject": "computer",
  "topic": "boolean-algebra",
  "q": "The Boolean expression A+BC is the reduced form of ________",
  "options": [
   "AB+BC",
   "(A+B)(A+C)",
   "(A+C)B",
   "(A+B)C"
  ],
  "answer": 1,
  "sol": "By the distributive law of Boolean algebra, (A+B)(A+C) = A + BC.",
  "src": "paper"
 },
 {
  "id": "2024-71",
  "year": 2024,
  "n": 71,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "The expression of an XOR gate is ________",
  "options": [
   "A'B + AB'",
   "AB + A'B'",
   "A + A.B",
   "A' + B'"
  ],
  "answer": 0,
  "sol": "XOR is true when inputs differ: A⊕B = A'B + AB'.",
  "src": "paper"
 },
 {
  "id": "2024-72",
  "year": 2024,
  "n": 72,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "If M denotes the number of memory locations and N denotes the word size, then an expression that denotes the storage capacity is ________",
  "options": [
   "M*N",
   "M+N",
   "2M+N",
   "2M-N"
  ],
  "answer": 0,
  "sol": "Capacity = number of locations × bits per location = M × N.",
  "src": "paper"
 },
 {
  "id": "2024-73",
  "year": 2024,
  "n": 73,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "What is the high speed memory between the main memory and the CPU called?",
  "options": [
   "Register Memory",
   "Cache Memory",
   "Storage Memory",
   "Virtual Memory"
  ],
  "answer": 1,
  "sol": "Cache memory sits between the CPU and main memory to speed up access.",
  "src": "paper"
 },
 {
  "id": "2024-74",
  "year": 2024,
  "n": 74,
  "subject": "computer",
  "topic": "programming-concepts",
  "q": "Which of the following error can a compiler check?",
  "options": [
   "Syntax Error",
   "Logical Error",
   "Both Logical and Syntax Error",
   "Compiler cannot check errors"
  ],
  "answer": 0,
  "sol": "A compiler detects syntax errors; logical errors surface only at run time.",
  "src": "paper"
 },
 {
  "id": "2024-75",
  "year": 2024,
  "n": 75,
  "subject": "computer",
  "topic": "programming-concepts",
  "q": "Which feature of OOP indicates code reusability?",
  "options": [
   "Abstraction",
   "Polymorphism",
   "Encapsulation",
   "Inheritance"
  ],
  "answer": 3,
  "sol": "Inheritance lets a class reuse the code of its parent class.",
  "src": "paper"
 },
 {
  "id": "2024-76",
  "year": 2024,
  "n": 76,
  "subject": "computer",
  "topic": "networking",
  "q": "Internet works on ________",
  "options": [
   "packet switching",
   "circuit switching",
   "both packet switching and circuit switching",
   "data switching"
  ],
  "answer": 0,
  "sol": "The Internet is a packet-switched network -- data is split into packets routed independently.",
  "src": "paper"
 },
 {
  "id": "2024-77",
  "year": 2024,
  "n": 77,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What will be values for a and c after execution of the following code if a is 10, b is 5, and c is 10?  if ((a > b) && (a <= c)) { a = a + 1; } else { c = c + 1; }",
  "options": [
   "a = 10, c = 10",
   "a = 10, c = 11",
   "a = 11, c = 10",
   "a = 11, c = 11"
  ],
  "answer": 2,
  "sol": "Both conditions hold (10 > 5 and 10 ≤ 10), so a becomes 11 and c stays 10.",
  "src": "paper"
 },
 {
  "id": "2024-78",
  "year": 2024,
  "n": 78,
  "subject": "computer",
  "topic": "stacks-queues",
  "q": "Which of the following statement is correct about the array?",
  "options": [
   "In the array, users can allocate the memory at the run time",
   "In the array, users can only allocate the memory at the compile time",
   "The array is a primitive and non-linear data structure that only stores a similar data type",
   "All of these"
  ],
  "answer": 1,
  "sol": "A static array's size is fixed at compile time; arrays are linear (not non-linear) structures, so C and hence D are wrong.",
  "src": "paper"
 },
 {
  "id": "2024-79",
  "year": 2024,
  "n": 79,
  "subject": "computer",
  "topic": "c-programming",
  "q": "What is meant by 'a' in the following C file operation?  fp = fopen(\"Random.txt\", \"a\");",
  "options": [
   "Attach",
   "Append",
   "Apprehend",
   "Add"
  ],
  "answer": 1,
  "sol": "Mode \"a\" opens the file for appending -- new data is written at the end.",
  "src": "paper"
 },
 {
  "id": "2024-80",
  "year": 2024,
  "n": 80,
  "subject": "computer",
  "topic": "c-programming",
  "q": "The size of a union is determined by the size of the ________",
  "options": [
   "First member in the union",
   "Last member in the union",
   "Largest member in the union",
   "Sum of the sizes of all the members"
  ],
  "answer": 2,
  "sol": "All union members share storage, so the union is as large as its largest member.",
  "src": "paper"
 },
 {
  "id": "2024-81",
  "year": 2024,
  "n": 81,
  "subject": "english",
  "topic": "synonyms",
  "q": "Choose the one word for: To take secretly in small quantities",
  "options": [
   "Robbery",
   "Theft",
   "Defalcation",
   "Pilferage"
  ],
  "answer": 3,
  "sol": "Pilferage is stealing things of little value in small quantities.",
  "src": "paper"
 },
 {
  "id": "2024-82",
  "year": 2024,
  "n": 82,
  "subject": "english",
  "topic": "synonyms",
  "q": "Choose the one word for: A disease that spreads by contact",
  "options": [
   "Incurable",
   "Infectious",
   "Contagious",
   "Fatal"
  ],
  "answer": 2,
  "sol": "Contagious diseases spread by direct contact; infectious ones spread through air, water etc.",
  "src": "paper"
 },
 {
  "id": "2024-83",
  "year": 2024,
  "n": 83,
  "subject": "english",
  "topic": "synonyms",
  "q": "Choose the one word for: An emolument over and above fixed income or salary",
  "options": [
   "Honorarium",
   "Sinecure",
   "Perquisite",
   "Prerogative"
  ],
  "answer": 2,
  "sol": "A perquisite (perk) is a benefit over and above one's regular salary.",
  "src": "paper"
 },
 {
  "id": "2024-84",
  "year": 2024,
  "n": 84,
  "subject": "english",
  "topic": "spelling",
  "q": "Find the correctly spelt word:",
  "options": [
   "parapharnelia",
   "parsimonious",
   "peccadilo",
   "peadiatrics"
  ],
  "answer": 1,
  "sol": "'Parsimonious' is correct; the others should be paraphernalia, peccadillo, paediatrics.",
  "src": "paper"
 },
 {
  "id": "2024-85",
  "year": 2024,
  "n": 85,
  "subject": "english",
  "topic": "spelling",
  "q": "Find the correctly spelt word:",
  "options": [
   "measureble",
   "managable",
   "marriageable",
   "manoevrable"
  ],
  "answer": 2,
  "sol": "'Marriageable' is correct; the others should be measurable, manageable, manoeuvrable.",
  "src": "paper"
 },
 {
  "id": "2024-86",
  "year": 2024,
  "n": 86,
  "subject": "english",
  "topic": "synonyms",
  "q": "Choose the word that best expresses the meaning of: DEFER",
  "options": [
   "Differ",
   "Defy",
   "Postpone",
   "Indifferent"
  ],
  "answer": 2,
  "sol": "To defer is to postpone.",
  "src": "paper"
 },
 {
  "id": "2024-87",
  "year": 2024,
  "n": 87,
  "subject": "english",
  "topic": "synonyms",
  "q": "Choose the word that best expresses the meaning of: FOSTERING",
  "options": [
   "Nurturing",
   "Safeguarding",
   "Guiding",
   "Caring"
  ],
  "answer": 0,
  "sol": "Fostering means nurturing -- promoting growth or development.",
  "src": "paper"
 },
 {
  "id": "2024-88",
  "year": 2024,
  "n": 88,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Fill in the blank with the most suitable choice: Many countries have sent medicine for ________ of the latest fighting.",
  "options": [
   "injured",
   "wounded",
   "victims",
   "culprits"
  ],
  "answer": 2,
  "sol": "'Victims of the latest fighting' is the idiomatic completion.",
  "src": "paper"
 },
 {
  "id": "2024-89",
  "year": 2024,
  "n": 89,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Fill in the blank with the most suitable choice: A light breeze ________ the forest fire and made it more dangerous.",
  "options": [
   "extinguished",
   "lit",
   "fanned",
   "blew"
  ],
  "answer": 2,
  "sol": "A breeze 'fans' a fire -- makes it burn more strongly.",
  "src": "paper"
 },
 {
  "id": "2024-90",
  "year": 2024,
  "n": 90,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Fill in the blank with the most suitable choice: As he got older his belief in these principles did not ________",
  "options": [
   "wither",
   "shake",
   "waver",
   "dither"
  ],
  "answer": 2,
  "sol": "Beliefs 'waver' -- the idiomatic collocation is 'belief did not waver'.",
  "src": "paper"
 },
 {
  "id": "2024-91",
  "year": 2024,
  "n": 91,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Arrange the words given below in a meaningful sequence: 1. Word  2. Paragraph  3. Sentence  4. Letters  5. Phrase",
  "options": [
   "3, 1, 2, 4, 5",
   "1, 2, 4, 3, 5",
   "5, 4, 3, 2, 1",
   "4, 1, 5, 3, 2"
  ],
  "answer": 3,
  "sol": "Letters → Word → Phrase → Sentence → Paragraph, i.e. 4, 1, 5, 3, 2.",
  "src": "paper"
 },
 {
  "id": "2024-92",
  "year": 2024,
  "n": 92,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "In the series 2, 6, 18, 54, ...... what will be the 8ᵗʰ term?",
  "options": [
   "4370",
   "4374",
   "7443",
   "7434"
  ],
  "answer": 1,
  "sol": "Geometric series with ratio 3: 8th term = 2·3⁷ = 4374.",
  "src": "paper"
 },
 {
  "id": "2024-93",
  "year": 2024,
  "n": 93,
  "subject": "reasoning",
  "topic": "number-series",
  "q": "Look closely at the letter pattern and choose the series from the options given that will correctly fill the blank at the end of the series: FAG, GAF, HAI, IAH, ______",
  "options": [
   "JAK",
   "HAL",
   "HAK",
   "JAI"
  ],
  "answer": 0,
  "sol": "Pairs reverse each other (FAG/GAF, HAI/IAH); the next pair starts JAK (then KAJ).",
  "src": "paper"
 },
 {
  "id": "2024-94",
  "year": 2024,
  "n": 94,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "If LONDON is coded as MPOEPO. What code is needed for DELHI?",
  "options": [
   "DEHLI",
   "EFIMJ",
   "HLDEI",
   "EFMIJ"
  ],
  "answer": 3,
  "sol": "Each letter moves one step forward: D→E, E→F, L→M, H→I, I→J gives EFMIJ; option B (EFIMJ) transposes the middle letters.",
  "src": "paper"
 },
 {
  "id": "2024-95",
  "year": 2024,
  "n": 95,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Which word does NOT belong with the others?",
  "options": [
   "Lungs",
   "Cancer",
   "Pancreas",
   "Heart"
  ],
  "answer": 1,
  "sol": "Lungs, pancreas and heart are body organs; cancer is a disease.",
  "src": "paper"
 },
 {
  "id": "2024-96",
  "year": 2024,
  "n": 96,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Which word does NOT belong with the others?",
  "options": [
   "Ghee",
   "Milk",
   "Butter",
   "Curd"
  ],
  "answer": 1,
  "sol": "Ghee, butter and curd are products made from milk; milk is the source.",
  "src": "paper"
 },
 {
  "id": "2024-97",
  "year": 2024,
  "n": 97,
  "subject": "reasoning",
  "topic": "analogy",
  "q": "Play is to actor as concert is to",
  "options": [
   "symphony",
   "musician",
   "piano",
   "percussion"
  ],
  "answer": 1,
  "sol": "An actor performs in a play; a musician performs in a concert.",
  "src": "paper"
 },
 {
  "id": "2024-98",
  "year": 2024,
  "n": 98,
  "subject": "reasoning",
  "topic": "direction-sense",
  "q": "A man walks 5 km toward south and then turns to the right. After walking 3 km he turns to the left and walks 5 km. Now in which direction is he from the starting place?",
  "options": [
   "West",
   "South",
   "North-East",
   "South-West"
  ],
  "answer": 3,
  "sol": "He ends 10 km south and 3 km west of the start -- to the south-west.",
  "src": "paper"
 },
 {
  "id": "2024-99",
  "year": 2024,
  "n": 99,
  "subject": "reasoning",
  "topic": "counting-figures",
  "q": "Find the number of triangles in the figure: a trapezium whose two top corners are joined to the base by vertical lines, forming a central rectangle flanked by two right triangles; both diagonals of the central rectangle are drawn.",
  "options": [
   "8",
   "10",
   "12",
   "14"
  ],
  "answer": 2,
  "sol": "4 small triangles at the centre crossing, the 2 flanking triangles, 4 half-rectangle triangles, and 2 larger slant-plus-diagonal triangles give 12.",
  "src": "paper",
  "flag": "Figure-based question; the scan shows possible extra pen-drawn lines, so this is a best-effort read of the printed figure -- verify against the official key."
 },
 {
  "id": "2024-100",
  "year": 2024,
  "n": 100,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "A and B are brothers. C and D are sisters. A's son is D's brother. How is B related to C?",
  "options": [
   "Father",
   "Brother",
   "Uncle",
   "Grandfather"
  ],
  "answer": 2,
  "sol": "A's son is D's brother, so C and D are A's daughters; B, being A's brother, is C's uncle.",
  "src": "paper"
 },
 {
  "id": "2025-1",
  "year": 2025,
  "n": 1,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which of the following is NOT a valid C language function prototype?",
  "options": [
   "int sum(int a, int b);",
   "void display();",
   "int calculate();",
   "void main();"
  ],
  "answer": 3,
  "sol": "The C standard requires main to return int; 'void main();' is non-standard, while the other three are well-formed prototypes.",
  "src": "paper"
 },
 {
  "id": "2025-2",
  "year": 2025,
  "n": 2,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is the smallest memory unit?",
  "options": [
   "Bit",
   "Byte",
   "Word",
   "Nibble"
  ],
  "answer": 0,
  "sol": "A bit (binary digit) is the smallest unit; nibble = 4 bits, byte = 8 bits.",
  "src": "paper"
 },
 {
  "id": "2025-3",
  "year": 2025,
  "n": 3,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Which of the following logic gates produces true only when one input is true and the other is false?",
  "options": [
   "XOR",
   "AND",
   "OR",
   "NAND"
  ],
  "answer": 0,
  "sol": "XOR outputs 1 only when its inputs differ.",
  "src": "paper"
 },
 {
  "id": "2025-4",
  "year": 2025,
  "n": 4,
  "subject": "computer",
  "topic": "c-programming",
  "q": "In C programming, which function is used to open a file for reading?",
  "options": [
   "open()",
   "read()",
   "fopen()",
   "fileopen()"
  ],
  "answer": 2,
  "sol": "fopen(\"file\",\"r\") opens a file in read mode in standard C.",
  "src": "paper"
 },
 {
  "id": "2025-5",
  "year": 2025,
  "n": 5,
  "subject": "computer",
  "topic": "stacks-queues",
  "q": "Which of the following is true about a stack data structure?",
  "options": [
   "It follows First In, First Out (FIFO) order",
   "It follows Last In, First Out (LIFO) order",
   "It is a linear data structure",
   "It is a type of queue"
  ],
  "answer": 1,
  "sol": "A stack is LIFO -- the last element pushed is the first popped.",
  "src": "paper"
 },
 {
  "id": "2025-6",
  "year": 2025,
  "n": 6,
  "subject": "computer",
  "topic": "networking",
  "q": "What does the acronym HTTP stand for?",
  "options": [
   "HyperText Transfer Protocol",
   "HyperText Transport Protocol",
   "HyperText Transition Protocol",
   "HyperText Technical Protocol"
  ],
  "answer": 0,
  "sol": "HTTP = HyperText Transfer Protocol.",
  "src": "paper"
 },
 {
  "id": "2025-7",
  "year": 2025,
  "n": 7,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "What is the full form of CPU?",
  "options": [
   "Central Processing Unit",
   "Central Program Unit",
   "Central Processor Unit",
   "Computer Processing Unit"
  ],
  "answer": 0,
  "sol": "CPU = Central Processing Unit.",
  "src": "paper"
 },
 {
  "id": "2025-8",
  "year": 2025,
  "n": 8,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which of the following is a correct form of a function declaration in C?",
  "options": [
   "functionName(int a, int b);",
   "int functionName(int a, int b)",
   "function(int a, int b)",
   "int function(int a, int b);"
  ],
  "answer": 3,
  "sol": "A declaration needs a return type and a terminating semicolon: 'int function(int a, int b);'. Option B lacks the semicolon; A and C lack the return type.",
  "src": "paper"
 },
 {
  "id": "2025-9",
  "year": 2025,
  "n": 9,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is an example of a secondary storage device?",
  "options": [
   "RAM",
   "Cache",
   "SSD",
   "Register"
  ],
  "answer": 2,
  "sol": "An SSD is non-volatile secondary storage; RAM, cache and registers are primary/volatile.",
  "src": "paper"
 },
 {
  "id": "2025-10",
  "year": 2025,
  "n": 10,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which function is used to find the length of a string in C?",
  "options": [
   "length()",
   "size()",
   "strlen()",
   "strsize()"
  ],
  "answer": 2,
  "sol": "strlen() from <string.h> returns the length of a null-terminated string.",
  "src": "paper"
 },
 {
  "id": "2025-11",
  "year": 2025,
  "n": 11,
  "subject": "reasoning",
  "topic": "blood-relations",
  "q": "M has a son Q and a daughter R. He has no other children. E is mother of P and daughter-in-law of M. How is P related to M?",
  "options": [
   "P is son-in-law of M",
   "P is grandchild of M",
   "P is grandfather of M",
   "P is daughter-in-law of M"
  ],
  "answer": 1,
  "sol": "E (daughter-in-law of M) must be Q's wife; E's child P is therefore M's grandchild.",
  "src": "paper"
 },
 {
  "id": "2025-12",
  "year": 2025,
  "n": 12,
  "subject": "reasoning",
  "topic": "coding-decoding",
  "q": "In a certain code language, \"STUBBORN\" is written as \"VUTAAOSP\". How is \"SHIPPING\" written in that code language?",
  "options": [
   "TIJOOHPJ",
   "TIJNNOJH",
   "JITOOHOJ",
   "QFOLLSLO"
  ],
  "answer": 2,
  "sol": "Letters are paired off from the ends and shifted (the same SSC CGL 2017 item); per the published official key, SHIPPING is coded JITOOHOJ.",
  "src": "paper"
 },
 {
  "id": "2025-13",
  "year": 2025,
  "n": 13,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Statements: Some kangaroos are chimpanzees. No chimpanzee is Dinosaur. Conclusions: I. All kangaroos are chimpanzees. II. Some dinosaurs are kangaroos.",
  "options": [
   "Only conclusion I is correct",
   "Only conclusion II is correct",
   "Either I or II is correct",
   "Neither I nor II is correct",
   "Both I and II are correct"
  ],
  "answer": 3,
  "sol": "'Some kangaroos are chimpanzees' does not give 'all'; and no positive link between dinosaurs and kangaroos follows. Neither conclusion holds.",
  "src": "paper"
 },
 {
  "id": "2025-14",
  "year": 2025,
  "n": 14,
  "subject": "reasoning",
  "topic": "syllogism",
  "q": "Statements: All lovers are singers. All film directors are lovers. Conclusions: I. All film directors are singers. II. Some lovers are film directors.",
  "options": [
   "Only conclusion I is correct",
   "Only conclusion II is correct",
   "Either I or II is correct",
   "Neither I nor II is correct",
   "Both I and II are correct"
  ],
  "answer": 4,
  "sol": "Film directors ⊂ lovers ⊂ singers gives I; 'All film directors are lovers' converts to 'Some lovers are film directors', giving II.",
  "src": "paper"
 },
 {
  "id": "2025-15",
  "year": 2025,
  "n": 15,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "[Figure series] Select a figure from the Answer Figures which will continue the series of the five Problem Figures. The problem figures show the symbols +, −, ○, △, □, ● arranged in three rows; with each step the symbols shift upward -- the top row grows leftward (+ ; + ; − + ; △ − + ; △ − +) while □ and ● remain below. The next figure should show □ △ − + on top, ○ in the middle and ● at the bottom.",
  "options": [
   "Answer figure (a)",
   "Answer figure (b)",
   "Answer figure (c)",
   "Answer figure (d)",
   "Answer figure (e)"
  ],
  "answer": 2,
  "sol": "Following the upward drift of symbols, answer figure (c) continues the series.",
  "src": "paper",
  "flag": "Figure-based question; the scanned figures are too small to reproduce, so this answer is a best-effort read -- verify against the official key."
 },
 {
  "id": "2025-16",
  "year": 2025,
  "n": 16,
  "subject": "reasoning",
  "topic": "figure-patterns",
  "q": "[Figure series] Select a figure from the Answer Figures which will continue the series of the five Problem Figures. The problem figures show a closed shape whose number of sides increases step by step (triangle, square, pentagon, hexagon, circle-like polygon) while the internal line pattern grows denser.",
  "options": [
   "Answer figure (a)",
   "Answer figure (b)",
   "Answer figure (c)",
   "Answer figure (d)",
   "Answer figure (e)"
  ],
  "answer": 4,
  "sol": "The series continues with the densest many-sided figure, answer figure (e).",
  "src": "paper",
  "flag": "Figure-based question; the scanned figures are too small to reproduce, so this answer is a best-effort read -- verify against the official key."
 },
 {
  "id": "2025-17",
  "year": 2025,
  "n": 17,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Assuming all numbers are in 2's complement representation, which of the following numbers is divisible by 11111011?",
  "options": [
   "11100111",
   "11100100",
   "11010111",
   "11011011"
  ],
  "answer": 0,
  "sol": "11111011 is −5 in 8-bit 2's complement. 11100111 = −25, which is divisible by −5; the others (−28, −41, −37) are not.",
  "src": "paper"
 },
 {
  "id": "2025-18",
  "year": 2025,
  "n": 18,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Zero has two representations in: (a) Sign magnitude (b) 1's complement (c) 2's complement (d) None of the above",
  "options": [
   "Only a",
   "a and b",
   "a and c",
   "a, b and c"
  ],
  "answer": 1,
  "sol": "Sign-magnitude and 1's complement both have +0 and −0; 2's complement has a single zero.",
  "src": "paper"
 },
 {
  "id": "2025-19",
  "year": 2025,
  "n": 19,
  "subject": "math",
  "topic": "discrete-math",
  "q": "Let R be a relation on the set of ordered pairs of positive integers such that ((p, q), (r, s)) ∈ R if and only if p − s = q − r. Which one of the following is true about R?",
  "options": [
   "Both reflexive and symmetric",
   "Reflexive but not symmetric",
   "Not reflexive but symmetric",
   "Neither reflexive nor symmetric"
  ],
  "answer": 2,
  "sol": "(p,q)R(p,q) needs p−q = q−p, true only when p = q, so R is not reflexive. p−s = q−r ⇔ p+r = q+s ⇔ r−q = s−p, so R is symmetric. (GATE 2019 item.)",
  "src": "paper"
 },
 {
  "id": "2025-20",
  "year": 2025,
  "n": 20,
  "subject": "math",
  "topic": "discrete-math",
  "q": "S1: There exist infinite sets A, B, C such that A ∩ (B ∪ C) is finite. S2: There exist two irrational numbers x and y such that (x + y) is rational. Which of the following is true about S1 and S2?",
  "options": [
   "Only S1 is correct",
   "Only S2 is correct",
   "Both S1 and S2 are correct",
   "None of S1 and S2 is correct"
  ],
  "answer": 2,
  "sol": "Take A disjoint from B∪C (intersection empty = finite) for S1; x = √2, y = 1−√2 gives a rational sum for S2. (GATE 2001 item.)",
  "src": "paper"
 },
 {
  "id": "2025-21",
  "year": 2025,
  "n": 21,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Which sentence is in the Active Voice?",
  "options": [
   "The cake was baked by Mary.",
   "John painted the fence yesterday.",
   "The book was read by her last night.",
   "The letter will be written by him tomorrow."
  ],
  "answer": 1,
  "sol": "'John painted the fence yesterday' has the subject performing the action -- active voice.",
  "src": "paper"
 },
 {
  "id": "2025-22",
  "year": 2025,
  "n": 22,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Identify the correct form of the verb in the sentence: \"She ___ to the concert last night.\"",
  "options": [
   "gone",
   "went",
   "go",
   "goes"
  ],
  "answer": 1,
  "sol": "'Last night' requires the simple past: went.",
  "src": "paper"
 },
 {
  "id": "2025-23",
  "year": 2025,
  "n": 23,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Which sentence is a compound sentence?",
  "options": [
   "I like to swim, and I enjoy playing tennis.",
   "After the rain stopped, we went outside.",
   "She sang beautifully, but her voice cracked at the end.",
   "He worked hard, yet he failed to achieve his goal."
  ],
  "answer": 0,
  "sol": "Two independent clauses joined by 'and' make a compound sentence.",
  "src": "paper",
  "flag": "Options A, C and D are all technically compound; A is the cleanest textbook example -- verify against the official key."
 },
 {
  "id": "2025-24",
  "year": 2025,
  "n": 24,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Choose the correct preposition to complete the sentence: \"He is afraid ___ spiders.\"",
  "options": [
   "for",
   "of",
   "in",
   "with"
  ],
  "answer": 1,
  "sol": "The idiom is 'afraid of'.",
  "src": "paper"
 },
 {
  "id": "2025-25",
  "year": 2025,
  "n": 25,
  "subject": "english",
  "topic": "synonyms",
  "q": "Identify the synonym of \"happy\":",
  "options": [
   "sad",
   "cheerful",
   "angry",
   "serious"
  ],
  "answer": 1,
  "sol": "Cheerful is a synonym of happy.",
  "src": "paper"
 },
 {
  "id": "2025-26",
  "year": 2025,
  "n": 26,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Which sentence is in the Past Perfect tense?",
  "options": [
   "She will have finished her work by then.",
   "They had already left when I arrived.",
   "He is writing an email to his friend.",
   "The sun rises in the east."
  ],
  "answer": 1,
  "sol": "'Had already left' is past perfect (had + past participle).",
  "src": "paper"
 },
 {
  "id": "2025-27",
  "year": 2025,
  "n": 27,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Choose the correct conjunction to join these sentences: \"She wanted to go out ___ it was raining heavily.\"",
  "options": [
   "and",
   "so",
   "but",
   "because"
  ],
  "answer": 2,
  "sol": "The contrast between wanting to go out and heavy rain needs 'but'.",
  "src": "paper"
 },
 {
  "id": "2025-28",
  "year": 2025,
  "n": 28,
  "subject": "english",
  "topic": "synonyms",
  "q": "Identify the correct homonym pair:",
  "options": [
   "accept, except",
   "their, there",
   "to, too",
   "brake, break"
  ],
  "answer": 1,
  "sol": "'Their/there' sound identical with different meanings -- a homonym (homophone) pair; accept/except differ in pronunciation.",
  "src": "paper",
  "flag": "Options B, C and D are all valid homophone pairs, so the item is defective -- verify against the official key."
 },
 {
  "id": "2025-29",
  "year": 2025,
  "n": 29,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Which sentence is in the Present Perfect Continuous tense?",
  "options": [
   "They have lived in that house for five years.",
   "She has been waiting for the bus since morning.",
   "He will have completed his assignment by tomorrow.",
   "We went to the beach last weekend."
  ],
  "answer": 1,
  "sol": "'Has been waiting' is present perfect continuous (has/have + been + -ing).",
  "src": "paper"
 },
 {
  "id": "2025-30",
  "year": 2025,
  "n": 30,
  "subject": "english",
  "topic": "fill-blanks",
  "q": "Identify the correct punctuation: \"I have a dog,cat,bird and fish.\"",
  "options": [
   "I have a dog, cat, bird, and fish.",
   "I have a dog, cat bird, and fish.",
   "I have a dog, cat bird and fish.",
   "I have a dog cat bird and fish."
  ],
  "answer": 0,
  "sol": "Items in a list are separated by commas: 'I have a dog, cat, bird, and fish.'",
  "src": "paper"
 },
 {
  "id": "2025-31",
  "year": 2025,
  "n": 31,
  "subject": "math",
  "topic": "sets",
  "q": "What is the number of subsets of a set containing 5 elements?",
  "options": [
   "5",
   "10",
   "25",
   "32"
  ],
  "answer": 3,
  "sol": "A set with n elements has 2^n subsets; 2^5 = 32.",
  "src": "paper"
 },
 {
  "id": "2025-32",
  "year": 2025,
  "n": 32,
  "subject": "math",
  "topic": "sets",
  "q": "If A = {1, 2, 3} and B = {4, 5}, what is the number of elements in A × B?",
  "options": [
   "3",
   "5",
   "6",
   "10"
  ],
  "answer": 2,
  "sol": "|A × B| = |A| × |B| = 3 × 2 = 6.",
  "src": "paper"
 },
 {
  "id": "2025-33",
  "year": 2025,
  "n": 33,
  "subject": "math",
  "topic": "relations-functions",
  "q": "If f(x) = x² + 3x − 4, find f(−1).",
  "options": [
   "−2",
   "−6",
   "0",
   "2"
  ],
  "answer": 1,
  "sol": "f(−1) = 1 − 3 − 4 = −6.",
  "src": "paper"
 },
 {
  "id": "2025-34",
  "year": 2025,
  "n": 34,
  "subject": "math",
  "topic": "complex-numbers",
  "q": "The square root of −9 is:",
  "options": [
   "3",
   "−3",
   "3i",
   "−3i"
  ],
  "answer": 2,
  "sol": "√(−9) = 3i (principal value).",
  "src": "paper"
 },
 {
  "id": "2025-35",
  "year": 2025,
  "n": 35,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "The fundamental theorem of algebra states that:",
  "options": [
   "Every polynomial equation has a real solution",
   "Every polynomial equation has at most one root",
   "Every polynomial equation has at least one complex root",
   "Every polynomial equation has infinite roots"
  ],
  "answer": 2,
  "sol": "Every non-constant polynomial has at least one complex root.",
  "src": "paper"
 },
 {
  "id": "2025-36",
  "year": 2025,
  "n": 36,
  "subject": "math",
  "topic": "binomial-theorem",
  "q": "The general term in the expansion of (x + y)ⁿ is:",
  "options": [
   "ⁿCᵣ xⁿ⁻ʳ yʳ",
   "ⁿCᵣ xʳ yⁿ⁻ʳ",
   "ⁿCᵣ xⁿ⁻ʳ⁺¹ yʳ",
   "None of these"
  ],
  "answer": 0,
  "sol": "T(r+1) = ⁿCᵣ x^(n−r) y^r is the standard general term.",
  "src": "paper"
 },
 {
  "id": "2025-37",
  "year": 2025,
  "n": 37,
  "subject": "math",
  "topic": "permutations-combinations",
  "q": "How many ways can 4 books be arranged on a shelf?",
  "options": [
   "4",
   "24",
   "16",
   "12"
  ],
  "answer": 1,
  "sol": "4! = 24 arrangements.",
  "src": "paper"
 },
 {
  "id": "2025-38",
  "year": 2025,
  "n": 38,
  "subject": "math",
  "topic": "probability",
  "q": "If two fair dice are rolled, what is the probability of getting a sum of 7?",
  "options": [
   "1/6",
   "1/12",
   "1/36",
   "1/4"
  ],
  "answer": 0,
  "sol": "6 favourable outcomes out of 36 = 1/6.",
  "src": "paper"
 },
 {
  "id": "2025-39",
  "year": 2025,
  "n": 39,
  "subject": "math",
  "topic": "sequences-series",
  "q": "The sum of the first n natural numbers is given by:",
  "options": [
   "n(n + 1)/2",
   "n²",
   "n(n − 1)/2",
   "(n + 1)n/2 × 2"
  ],
  "answer": 0,
  "sol": "1 + 2 + ... + n = n(n+1)/2.",
  "src": "paper"
 },
 {
  "id": "2025-40",
  "year": 2025,
  "n": 40,
  "subject": "math",
  "topic": "sequences-series",
  "q": "If the 5th term of an arithmetic progression is 20 and the common difference is 3, what is the first term?",
  "options": [
   "5",
   "8",
   "10",
   "7"
  ],
  "answer": 1,
  "sol": "a + 4d = 20 ⇒ a = 20 − 12 = 8.",
  "src": "paper"
 },
 {
  "id": "2025-41",
  "year": 2025,
  "n": 41,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "The determinant of the identity matrix of order 3 is:",
  "options": [
   "0",
   "1",
   "3",
   "−1"
  ],
  "answer": 1,
  "sol": "det(I) = 1 for any order.",
  "src": "paper"
 },
 {
  "id": "2025-42",
  "year": 2025,
  "n": 42,
  "subject": "math",
  "topic": "differentiation",
  "q": "The function f(x) = |x| is:",
  "options": [
   "Differentiable everywhere",
   "Continuous but not differentiable at x = 0",
   "Discontinuous",
   "None of these"
  ],
  "answer": 1,
  "sol": "|x| is continuous everywhere but has a corner at x = 0.",
  "src": "paper"
 },
 {
  "id": "2025-43",
  "year": 2025,
  "n": 43,
  "subject": "math",
  "topic": "differentiation",
  "q": "The area under a curve between two points is given by:",
  "options": [
   "Integration",
   "Differentiation",
   "Summation",
   "None of these"
  ],
  "answer": 0,
  "sol": "The definite integral gives the area under a curve.",
  "src": "paper"
 },
 {
  "id": "2025-44",
  "year": 2025,
  "n": 44,
  "subject": "math",
  "topic": "differential-equations",
  "q": "The order of the differential equation d²y/dx² + 3dy/dx = 5 is:",
  "options": [
   "1",
   "2",
   "3",
   "0"
  ],
  "answer": 1,
  "sol": "The highest derivative is d²y/dx², so the order is 2.",
  "src": "paper"
 },
 {
  "id": "2025-45",
  "year": 2025,
  "n": 45,
  "subject": "math",
  "topic": "differential-equations",
  "q": "The degree of the differential equation (d²y/dx²)³ + dy/dx = 0 is:",
  "options": [
   "3",
   "1",
   "2",
   "0"
  ],
  "answer": 0,
  "sol": "The highest-order derivative is raised to the power 3, so the degree is 3.",
  "src": "paper"
 },
 {
  "id": "2025-46",
  "year": 2025,
  "n": 46,
  "subject": "math",
  "topic": "probability",
  "q": "If A and B are independent events, then P(A ∩ B) is:",
  "options": [
   "P(A) + P(B)",
   "P(A) − P(B)",
   "P(A) × P(B)",
   "None of these"
  ],
  "answer": 2,
  "sol": "Independence means P(A ∩ B) = P(A)P(B).",
  "src": "paper"
 },
 {
  "id": "2025-47",
  "year": 2025,
  "n": 47,
  "subject": "math",
  "topic": "probability",
  "q": "The probability of getting at least one head when tossing two fair coins is:",
  "options": [
   "1/2",
   "3/4",
   "1/4",
   "1/3"
  ],
  "answer": 1,
  "sol": "1 − P(no head) = 1 − 1/4 = 3/4.",
  "src": "paper"
 },
 {
  "id": "2025-48",
  "year": 2025,
  "n": 48,
  "subject": "math",
  "topic": "probability",
  "q": "A random variable X follows a binomial distribution with parameters n = 5 and p = 0.3. The expected value of X is:",
  "options": [
   "1.5",
   "2.5",
   "3.0",
   "4.5"
  ],
  "answer": 0,
  "sol": "E[X] = np = 5 × 0.3 = 1.5.",
  "src": "paper"
 },
 {
  "id": "2025-49",
  "year": 2025,
  "n": 49,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If A and B are two square matrices of the same order, then (A + B)² equals:",
  "options": [
   "A² + B²",
   "A² + 2AB + B²",
   "A² + AB + B²",
   "None of these"
  ],
  "answer": 3,
  "sol": "(A+B)² = A² + AB + BA + B², and AB ≠ BA in general, so none of the listed forms is correct.",
  "src": "paper"
 },
 {
  "id": "2025-50",
  "year": 2025,
  "n": 50,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "The inverse of a matrix exists if and only if its determinant is:",
  "options": [
   "0",
   "1",
   "Non-zero",
   "None of these"
  ],
  "answer": 2,
  "sol": "A square matrix is invertible iff det ≠ 0.",
  "src": "paper"
 },
 {
  "id": "2025-51",
  "year": 2025,
  "n": 51,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "The determinant of a diagonal matrix is:",
  "options": [
   "The product of its diagonal elements",
   "The sum of its diagonal elements",
   "Always 1",
   "Always 0"
  ],
  "answer": 0,
  "sol": "det(diag(d₁,...,dₙ)) = d₁d₂…dₙ.",
  "src": "paper"
 },
 {
  "id": "2025-52",
  "year": 2025,
  "n": 52,
  "subject": "math",
  "topic": "differentiation",
  "q": "lim(x→0) (sin x)/x is:",
  "options": [
   "0",
   "1",
   "∞",
   "Does not exist"
  ],
  "answer": 1,
  "sol": "The standard limit: lim(x→0) sin x / x = 1.",
  "src": "paper"
 },
 {
  "id": "2025-53",
  "year": 2025,
  "n": 53,
  "subject": "math",
  "topic": "differentiation",
  "q": "A function is continuous at x = a if:",
  "options": [
   "f(a) is defined",
   "lim (x→a) f(x) exists",
   "lim (x→a) f(x) = f(a)",
   "All of the above"
  ],
  "answer": 3,
  "sol": "Continuity at a requires all three conditions together.",
  "src": "paper"
 },
 {
  "id": "2025-54",
  "year": 2025,
  "n": 54,
  "subject": "math",
  "topic": "differentiation",
  "q": "The derivative of eˣ is:",
  "options": [
   "eˣ",
   "xeˣ⁻¹",
   "log x",
   "None of these"
  ],
  "answer": 0,
  "sol": "d/dx(eˣ) = eˣ.",
  "src": "paper"
 },
 {
  "id": "2025-55",
  "year": 2025,
  "n": 55,
  "subject": "math",
  "topic": "differentiation",
  "q": "The second derivative of x³ is:",
  "options": [
   "6x",
   "3x²",
   "x²",
   "None of these"
  ],
  "answer": 0,
  "sol": "d²/dx²(x³) = d/dx(3x²) = 6x.",
  "src": "paper"
 },
 {
  "id": "2025-56",
  "year": 2025,
  "n": 56,
  "subject": "math",
  "topic": "differentiation",
  "q": "If a function f(x) is increasing, then its derivative must be:",
  "options": [
   "Positive",
   "Negative",
   "Zero",
   "None of these"
  ],
  "answer": 0,
  "sol": "An increasing function has a positive (non-negative) derivative; 'positive' is the intended answer.",
  "src": "paper"
 },
 {
  "id": "2025-57",
  "year": 2025,
  "n": 57,
  "subject": "math",
  "topic": "differentiation",
  "q": "∫ eˣ dx = ?",
  "options": [
   "eˣ + C",
   "xeˣ",
   "ln x",
   "None of these"
  ],
  "answer": 0,
  "sol": "∫ eˣ dx = eˣ + C.",
  "src": "paper"
 },
 {
  "id": "2025-58",
  "year": 2025,
  "n": 58,
  "subject": "math",
  "topic": "differentiation",
  "q": "The integral of 1/x with respect to x is:",
  "options": [
   "x ln x",
   "ln |x| + C",
   "eˣ",
   "None of these"
  ],
  "answer": 1,
  "sol": "∫ dx/x = ln|x| + C.",
  "src": "paper"
 },
 {
  "id": "2025-59",
  "year": 2025,
  "n": 59,
  "subject": "math",
  "topic": "differentiation",
  "q": "The definite integral of x² from 0 to 2 is:",
  "options": [
   "8/3",
   "4",
   "6",
   "None of these"
  ],
  "answer": 0,
  "sol": "[x³/3] from 0 to 2 = 8/3.",
  "src": "paper"
 },
 {
  "id": "2025-60",
  "year": 2025,
  "n": 60,
  "subject": "math",
  "topic": "differentiation",
  "q": "The area under the curve y = x² from x = 0 to x = 1 is:",
  "options": [
   "1/3",
   "1/2",
   "1",
   "2/3"
  ],
  "answer": 0,
  "sol": "∫₀¹ x² dx = 1/3.",
  "src": "paper"
 },
 {
  "id": "2025-61",
  "year": 2025,
  "n": 61,
  "subject": "math",
  "topic": "differential-equations",
  "q": "The solution of dy/dx = x is:",
  "options": [
   "x²/2 + C",
   "x³/3 + C",
   "eˣ + C",
   "None of these"
  ],
  "answer": 0,
  "sol": "Integrating both sides: y = x²/2 + C.",
  "src": "paper"
 },
 {
  "id": "2025-62",
  "year": 2025,
  "n": 62,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "The sum of the roots of the quadratic equation ax² + bx + c = 0 is:",
  "options": [
   "−b/a",
   "b/a",
   "c/a",
   "None of these"
  ],
  "answer": 0,
  "sol": "Sum of roots = −b/a.",
  "src": "paper"
 },
 {
  "id": "2025-63",
  "year": 2025,
  "n": 63,
  "subject": "math",
  "topic": "quadratic-equations",
  "q": "The roots of the equation x² − 4x + 4 = 0 are:",
  "options": [
   "2, 2",
   "−2, 2",
   "4, −4",
   "None of these"
  ],
  "answer": 0,
  "sol": "(x − 2)² = 0 gives the repeated root x = 2.",
  "src": "paper"
 },
 {
  "id": "2025-64",
  "year": 2025,
  "n": 64,
  "subject": "math",
  "topic": "logarithms",
  "q": "If log a = 2 and log b = 3, then log(ab) is:",
  "options": [
   "5",
   "6",
   "1",
   "None of these"
  ],
  "answer": 0,
  "sol": "log(ab) = log a + log b = 2 + 3 = 5.",
  "src": "paper"
 },
 {
  "id": "2025-65",
  "year": 2025,
  "n": 65,
  "subject": "math",
  "topic": "differentiation",
  "q": "The derivative of xˣ is:",
  "options": [
   "xˣ (1 + ln x)",
   "xˣ (1 − ln x)",
   "x·xˣ⁻¹",
   "None of these"
  ],
  "answer": 0,
  "sol": "y = xˣ ⇒ ln y = x ln x ⇒ y' = xˣ(1 + ln x).",
  "src": "paper"
 },
 {
  "id": "2025-66",
  "year": 2025,
  "n": 66,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "If A is an invertible matrix, then A⁻¹ × A equals:",
  "options": [
   "I",
   "A",
   "A²",
   "0"
  ],
  "answer": 0,
  "sol": "By definition A⁻¹A = I (identity matrix).",
  "src": "paper"
 },
 {
  "id": "2025-67",
  "year": 2025,
  "n": 67,
  "subject": "math",
  "topic": "differentiation",
  "q": "The function f(x) = x³ − 3x is:",
  "options": [
   "Increasing everywhere",
   "Decreasing everywhere",
   "Increasing in some intervals, decreasing in others",
   "None of these"
  ],
  "answer": 2,
  "sol": "f'(x) = 3x² − 3 changes sign at x = ±1, so f increases, then decreases, then increases.",
  "src": "paper"
 },
 {
  "id": "2025-68",
  "year": 2025,
  "n": 68,
  "subject": "math",
  "topic": "differentiation",
  "q": "The integral of cos x dx is:",
  "options": [
   "sin x + C",
   "−sin x + C",
   "eˣ + C",
   "None of these"
  ],
  "answer": 0,
  "sol": "∫ cos x dx = sin x + C.",
  "src": "paper"
 },
 {
  "id": "2025-69",
  "year": 2025,
  "n": 69,
  "subject": "math",
  "topic": "matrices-determinants",
  "q": "The determinant of a singular matrix is:",
  "options": [
   "0",
   "1",
   "−1",
   "None of these"
  ],
  "answer": 0,
  "sol": "Singular means non-invertible, i.e. determinant = 0.",
  "src": "paper"
 },
 {
  "id": "2025-70",
  "year": 2025,
  "n": 70,
  "subject": "math",
  "topic": "sets",
  "q": "Order of the power set P(A) of a set A of order n is equal to:",
  "options": [
   "n",
   "2n",
   "2ⁿ",
   "n²"
  ],
  "answer": 2,
  "sol": "|P(A)| = 2ⁿ.",
  "src": "paper",
  "flag": "In the printed paper options b and c both appear as '2n' (the superscript was lost in print); the intended answer is 2ⁿ -- verify against the official key."
 },
 {
  "id": "2025-71",
  "year": 2025,
  "n": 71,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is NOT a characteristic of the von Neumann architecture?",
  "options": [
   "Stored program concept",
   "Use of binary arithmetic",
   "Parallel processing",
   "Sequential execution"
  ],
  "answer": 2,
  "sol": "Von Neumann machines execute instructions sequentially from a stored program; parallel processing is not a characteristic.",
  "src": "paper"
 },
 {
  "id": "2025-72",
  "year": 2025,
  "n": 72,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "The fetch-execute cycle in a CPU consists of:",
  "options": [
   "Fetching instruction, decoding, executing",
   "Fetching data, processing data, storing data",
   "Decoding, storing, and retrieving",
   "Fetching, executing, and saving"
  ],
  "answer": 0,
  "sol": "The instruction cycle is fetch → decode → execute.",
  "src": "paper"
 },
 {
  "id": "2025-73",
  "year": 2025,
  "n": 73,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is a non-volatile memory?",
  "options": [
   "RAM",
   "Cache",
   "ROM",
   "Registers"
  ],
  "answer": 2,
  "sol": "ROM retains its contents without power; RAM, cache and registers are volatile.",
  "src": "paper"
 },
 {
  "id": "2025-74",
  "year": 2025,
  "n": 74,
  "subject": "computer",
  "topic": "number-systems",
  "q": "The binary representation of the decimal number 25 is:",
  "options": [
   "11000",
   "11001",
   "11010",
   "11011"
  ],
  "answer": 1,
  "sol": "25 = 16 + 8 + 1 = 11001₂.",
  "src": "paper"
 },
 {
  "id": "2025-75",
  "year": 2025,
  "n": 75,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "The ASCII code for the character 'A' is:",
  "options": [
   "65",
   "97",
   "48",
   "32"
  ],
  "answer": 0,
  "sol": "'A' = 65 (97 is 'a', 48 is '0', 32 is space).",
  "src": "paper"
 },
 {
  "id": "2025-76",
  "year": 2025,
  "n": 76,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Which logic gate outputs true only if both inputs are true?",
  "options": [
   "OR",
   "AND",
   "XOR",
   "NOR"
  ],
  "answer": 1,
  "sol": "AND outputs 1 only when both inputs are 1.",
  "src": "paper"
 },
 {
  "id": "2025-77",
  "year": 2025,
  "n": 77,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "What is the purpose of a multiplexer?",
  "options": [
   "Convert binary to decimal",
   "Select one input from multiple inputs",
   "Store multiple values",
   "Perform arithmetic operations"
  ],
  "answer": 1,
  "sol": "A multiplexer routes one of several inputs to a single output line.",
  "src": "paper"
 },
 {
  "id": "2025-78",
  "year": 2025,
  "n": 78,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "In computer memory hierarchy, which memory type is the fastest?",
  "options": [
   "Hard disk",
   "RAM",
   "Cache",
   "SSD"
  ],
  "answer": 2,
  "sol": "Among the options, cache is fastest (registers are faster still but not listed).",
  "src": "paper"
 },
 {
  "id": "2025-79",
  "year": 2025,
  "n": 79,
  "subject": "computer",
  "topic": "programming-concepts",
  "q": "Which of the following programming languages is considered a low-level language?",
  "options": [
   "Python",
   "Assembly",
   "C++",
   "Java"
  ],
  "answer": 1,
  "sol": "Assembly language maps directly to machine instructions.",
  "src": "paper"
 },
 {
  "id": "2025-80",
  "year": 2025,
  "n": 80,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following is NOT a system software?",
  "options": [
   "Operating System",
   "Compiler",
   "MS Word",
   "Linker"
  ],
  "answer": 2,
  "sol": "MS Word is application software; the others are system software.",
  "src": "paper"
 },
 {
  "id": "2025-81",
  "year": 2025,
  "n": 81,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Which of the following number systems is base-8?",
  "options": [
   "Decimal",
   "Binary",
   "Octal",
   "Hexadecimal"
  ],
  "answer": 2,
  "sol": "Octal uses digits 0-7 (base 8).",
  "src": "paper"
 },
 {
  "id": "2025-82",
  "year": 2025,
  "n": 82,
  "subject": "computer",
  "topic": "number-systems",
  "q": "What is the decimal equivalent of the binary number 1010?",
  "options": [
   "8",
   "9",
   "10",
   "11"
  ],
  "answer": 2,
  "sol": "1010₂ = 8 + 2 = 10.",
  "src": "paper"
 },
 {
  "id": "2025-83",
  "year": 2025,
  "n": 83,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "What type of software is an interpreter?",
  "options": [
   "System software",
   "Application software",
   "Utility software",
   "Middleware"
  ],
  "answer": 0,
  "sol": "An interpreter (like a compiler) is a language processor -- system software.",
  "src": "paper"
 },
 {
  "id": "2025-84",
  "year": 2025,
  "n": 84,
  "subject": "computer",
  "topic": "c-programming",
  "q": "In C programming, which operator has the highest precedence?",
  "options": [
   "+",
   "*",
   "/",
   "()"
  ],
  "answer": 3,
  "sol": "Parentheses () bind tightest in C's precedence table.",
  "src": "paper"
 },
 {
  "id": "2025-85",
  "year": 2025,
  "n": 85,
  "subject": "computer",
  "topic": "operating-systems",
  "q": "What is the primary function of an operating system?",
  "options": [
   "Manage hardware and software resources",
   "Compile programs",
   "Provide internet connectivity",
   "Translate high-level code"
  ],
  "answer": 0,
  "sol": "The OS manages the computer's hardware and software resources.",
  "src": "paper"
 },
 {
  "id": "2025-86",
  "year": 2025,
  "n": 86,
  "subject": "computer",
  "topic": "sorting-searching",
  "q": "What is the time complexity of binary search in a sorted array?",
  "options": [
   "O(n)",
   "O(log n)",
   "O(n log n)",
   "O(1)"
  ],
  "answer": 1,
  "sol": "Binary search halves the search space each step: O(log n).",
  "src": "paper"
 },
 {
  "id": "2025-87",
  "year": 2025,
  "n": 87,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "In which memory type does the data remain intact even after the power is switched off?",
  "options": [
   "RAM",
   "Cache",
   "ROM",
   "Registers"
  ],
  "answer": 2,
  "sol": "ROM is non-volatile; the others lose data on power-off.",
  "src": "paper"
 },
 {
  "id": "2025-88",
  "year": 2025,
  "n": 88,
  "subject": "computer",
  "topic": "logic-gates",
  "q": "Which logic gate is used to perform the NOT operation on an input?",
  "options": [
   "AND",
   "OR",
   "NOT",
   "XOR"
  ],
  "answer": 2,
  "sol": "The NOT gate (inverter) performs logical negation.",
  "src": "paper"
 },
 {
  "id": "2025-89",
  "year": 2025,
  "n": 89,
  "subject": "computer",
  "topic": "programming-concepts",
  "q": "Which of the following is true about machine language?",
  "options": [
   "It is a high-level programming language",
   "It is machine-dependent",
   "It uses English keywords",
   "It requires compilers to be executed"
  ],
  "answer": 1,
  "sol": "Machine language is specific to a processor's instruction set -- machine-dependent.",
  "src": "paper"
 },
 {
  "id": "2025-90",
  "year": 2025,
  "n": 90,
  "subject": "computer",
  "topic": "c-programming",
  "q": "The C programming language uses which of the following data types to store real numbers?",
  "options": [
   "int",
   "float",
   "char",
   "double"
  ],
  "answer": 1,
  "sol": "float stores real (floating-point) numbers; double also does, but float is the intended basic answer per the single-choice key.",
  "src": "paper"
 },
 {
  "id": "2025-91",
  "year": 2025,
  "n": 91,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "What is the full form of BIOS?",
  "options": [
   "Binary Input Operating System",
   "Basic Integrated Operating System",
   "Basic Input Output System",
   "Binary Input Output System"
  ],
  "answer": 2,
  "sol": "BIOS = Basic Input Output System.",
  "src": "paper"
 },
 {
  "id": "2025-92",
  "year": 2025,
  "n": 92,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "Which of the following represents a character in the ASCII encoding scheme?",
  "options": [
   "01000001",
   "00110011",
   "11001010",
   "10101010"
  ],
  "answer": 0,
  "sol": "01000001 = 65 = 'A', the classic ASCII character; standard ASCII is 7-bit, so codes above 127 (options c, d) are not ASCII.",
  "src": "paper"
 },
 {
  "id": "2025-93",
  "year": 2025,
  "n": 93,
  "subject": "computer",
  "topic": "programming-concepts",
  "q": "What is the primary difference between the compiler and the interpreter?",
  "options": [
   "A compiler translates the entire program at once, while an interpreter translates one line at a time",
   "A compiler translates one line at a time, while an interpreter translates the entire program at once",
   "A compiler and an interpreter function in the same way",
   "A compiler works only for low-level languages"
  ],
  "answer": 0,
  "sol": "Compilers translate whole programs; interpreters execute line by line.",
  "src": "paper"
 },
 {
  "id": "2025-94",
  "year": 2025,
  "n": 94,
  "subject": "computer",
  "topic": "number-systems",
  "q": "What is the base number in OCTAL numbering system?",
  "options": [
   "0",
   "2",
   "8",
   "10"
  ],
  "answer": 2,
  "sol": "Octal is base 8.",
  "src": "paper"
 },
 {
  "id": "2025-95",
  "year": 2025,
  "n": 95,
  "subject": "computer",
  "topic": "number-systems",
  "q": "Which of the following number systems uses base 16?",
  "options": [
   "Decimal",
   "Binary",
   "Hexadecimal",
   "Octal"
  ],
  "answer": 2,
  "sol": "Hexadecimal uses 16 symbols (0-9, A-F).",
  "src": "paper"
 },
 {
  "id": "2025-96",
  "year": 2025,
  "n": 96,
  "subject": "computer",
  "topic": "sorting-searching",
  "q": "What is the time complexity of a linear search in an unsorted array?",
  "options": [
   "O(1)",
   "O(n)",
   "O(log n)",
   "O(n log n)"
  ],
  "answer": 1,
  "sol": "Linear search may scan every element: O(n).",
  "src": "paper"
 },
 {
  "id": "2025-97",
  "year": 2025,
  "n": 97,
  "subject": "computer",
  "topic": "c-programming",
  "q": "Which of the following is NOT a valid operator in C?",
  "options": [
   "+",
   "&",
   "#",
   "%"
  ],
  "answer": 2,
  "sol": "# is a preprocessor symbol, not an operator; +, & and % are C operators.",
  "src": "paper"
 },
 {
  "id": "2025-98",
  "year": 2025,
  "n": 98,
  "subject": "computer",
  "topic": "cpu-organization",
  "q": "What is the main function of the Control Unit (CU) of the CPU?",
  "options": [
   "Perform arithmetic operations",
   "Manage memory access",
   "Fetch instructions and control the execution of instructions",
   "Perform input-output operations"
  ],
  "answer": 2,
  "sol": "The CU directs instruction fetch/decode and coordinates execution; the ALU does arithmetic.",
  "src": "paper"
 },
 {
  "id": "2025-99",
  "year": 2025,
  "n": 99,
  "subject": "computer",
  "topic": "c-programming",
  "q": "The operator \"&&\" in C represents:",
  "options": [
   "Bitwise AND",
   "Logical AND",
   "Bitwise OR",
   "Logical OR"
  ],
  "answer": 1,
  "sol": "&& is logical AND; & is bitwise AND.",
  "src": "paper"
 },
 {
  "id": "2025-100",
  "year": 2025,
  "n": 100,
  "subject": "computer",
  "topic": "networking",
  "q": "What does the acronym URL stand for?",
  "options": [
   "Uniform Resource Locator",
   "Uniform Resource Link",
   "Universal Resource Locator",
   "Universal Resource Link"
  ],
  "answer": 0,
  "sol": "URL = Uniform Resource Locator.",
  "src": "paper"
 }
]

export const pyqsOfYear = (y: number) => JMI_PYQS.filter(p => p.year === y)
export const pyqsOfTopic = (t: string) => JMI_PYQS.filter(p => p.topic === t)
export const pyqsOfSubject = (s: string) => JMI_PYQS.filter(p => p.subject === s)
