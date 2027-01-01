import type { Subject, ExamMeta } from '../types.ts'
// JMI MCA 2027 — Jamia Millia Islamia MCA entrance (Paper Code M54; renamed J-CAT from 2026-27).
// Official pattern: 100 MCQs · 100 marks · +1 / −0.25 · 90 minutes · offline OMR · 4 options.
// Classic M54 split (2022–2025): Mathematics 40%, Computer Fundamentals & Awareness 40%,
// Reasoning 10%, English 10%. From 2026-27 the test is J-CAT with ~equal distribution across
// five components (Quantitative Aptitude; Logical Reasoning & English; Computer Fundamentals;
// Mathematics NCERT-X; Mathematics NCERT-XII). Topic ids shared with NIMCET/CUET reuse the same
// generators; jmi-* content lives in gen/jmi.js.

export const JMI_SUBJECTS: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    short: 'Maths',
    icon: '∑',
    color: 'amber',
    questions: 40,
    marks: 1,
    negative: 0.25,
    weight: '40 / 100 marks (M54)',
    blurb: '40 questions of 10+2 mathematics — sets, algebra, trigonometry, coordinate geometry, calculus, vectors, probability, statistics and linear programming. The largest block alongside Computer.',
    chapters: [
      {
        id: 'set-theory', name: 'Sets, Relations & Discrete Maths', topics: [
          { id: 'sets', name: 'Sets, Venn Diagrams & Operations' },
          { id: 'relations-functions', name: 'Relations & Functions' },
          { id: 'discrete-math', name: 'Mathematical Reasoning, Logic & Number Theory' }
        ]
      },
      {
        id: 'algebra', name: 'Algebra', topics: [
          { id: 'complex-numbers', name: 'Complex Numbers & Quadratic Equations' },
          { id: 'quadratic-equations', name: 'Quadratic Equations & Roots' },
          { id: 'sequences-series', name: 'Sequences & Series (AP / GP / HP)' },
          { id: 'permutations-combinations', name: 'Permutations & Combinations' },
          { id: 'binomial-theorem', name: 'Binomial Theorem' },
          { id: 'matrices-determinants', name: 'Matrices & Determinants' },
          { id: 'logarithms', name: 'Logarithms & Indices' }
        ]
      },
      {
        id: 'trigonometry', name: 'Trigonometry', topics: [
          { id: 'trig-ratios', name: 'Trigonometric Ratios & Identities' },
          { id: 'trig-equations', name: 'Trigonometric Equations' },
          { id: 'inverse-trig', name: 'Inverse Trigonometric Functions' },
          { id: 'heights-distances', name: 'Heights & Distances' },
          { id: 'properties-triangle', name: 'Properties of Triangles' }
        ]
      },
      {
        id: 'coordinate-geometry', name: 'Coordinate Geometry', topics: [
          { id: 'straight-lines', name: 'Points & Straight Lines' },
          { id: 'circles', name: 'Circles' },
          { id: 'parabola', name: 'Parabola' },
          { id: 'ellipse', name: 'Ellipse' },
          { id: 'hyperbola', name: 'Hyperbola' }
        ]
      },
      {
        id: 'calculus', name: 'Calculus', topics: [
          { id: 'limits', name: 'Limits' },
          { id: 'continuity', name: 'Continuity & Differentiability' },
          { id: 'differentiation', name: 'Differentiation' },
          { id: 'application-derivatives', name: 'Maxima–Minima, Tangents & Normals' },
          { id: 'indefinite-integration', name: 'Indefinite Integration' },
          { id: 'definite-integration', name: 'Definite Integration & Areas' },
          { id: 'differential-equations', name: 'Differential Equations' }
        ]
      },
      {
        id: 'vectors', name: 'Vectors', topics: [
          { id: 'vectors', name: 'Vector Algebra' }
        ]
      },
      {
        id: 'probability-statistics', name: 'Probability & Statistics', topics: [
          { id: 'probability', name: 'Probability & Bayes Theorem' },
          { id: 'statistics', name: 'Statistics (Mean, Median, Mode, SD)' }
        ]
      },
      {
        id: 'linear-programming', name: 'Linear Programming', topics: [
          { id: 'linear-programming', name: 'LPP — Formulation & Graphical Solution' }
        ]
      }
    ]
  },
  {
    id: 'computer',
    name: 'Computer Fundamentals & Awareness',
    short: 'Computer',
    icon: '⌘',
    color: 'cyan',
    questions: 40,
    marks: 1,
    negative: 0.25,
    weight: '40 / 100 marks (M54)',
    blurb: '40 questions — data representation & digital logic, computer organization, C programming, data structures, operating systems, networking and security. C programming carries heavy weight.',
    chapters: [
      {
        id: 'data-representation', name: 'Data Representation & Digital Logic', topics: [
          { id: 'number-systems', name: 'Number Systems & Base Conversion' },
          { id: 'complements', name: "1's & 2's Complement" },
          { id: 'floating-point', name: 'Floating Point & Computer Codes' },
          { id: 'boolean-algebra', name: 'Boolean Algebra' },
          { id: 'logic-gates', name: 'Logic Gates & Circuits' }
        ]
      },
      {
        id: 'computer-organization', name: 'Computer Organization', topics: [
          { id: 'cpu-organization', name: 'CPU & Computer Architecture' },
          { id: 'memory', name: 'Memory & Storage Units' },
          { id: 'io-devices', name: 'Input / Output Devices' }
        ]
      },
      {
        id: 'programming', name: 'Programming & Data Structures', topics: [
          { id: 'programming-basics', name: 'C Programming & Bit Operations' },
          { id: 'c-programming', name: 'C — Pointers, Arrays, Functions & Files' },
          { id: 'programming-concepts', name: 'Programming Concepts, OOP & Algorithms' },
          { id: 'stacks-queues', name: 'Stacks & Queues' },
          { id: 'arrays-matrices', name: 'Arrays, Strings & Matrices' },
          { id: 'linked-lists', name: 'Linked Lists' },
          { id: 'trees', name: 'Trees & Binary Trees' },
          { id: 'sorting-searching', name: 'Sorting & Searching Algorithms' }
        ]
      },
      {
        id: 'software-networking', name: 'Software, Networking & Security', topics: [
          { id: 'operating-systems', name: 'Operating Systems' },
          { id: 'networking', name: 'Computer Networks' },
          { id: 'internet-email', name: 'Internet, Web & Email' },
          { id: 'security', name: 'Cyber Security & Cryptography' }
        ]
      }
    ]
  },
  {
    id: 'reasoning', name: 'Reasoning & Quantitative Aptitude',
    short: 'Reasoning',
    icon: '◈',
    color: 'violet',
    questions: 10,
    marks: 1,
    negative: 0.25,
    weight: '10 / 100 marks (M54)',
    blurb: '10 questions of series, coding, blood relations, direction sense, syllogisms, puzzles and figure reasoning — plus quantitative aptitude under the 2026 J-CAT pattern.',
    chapters: [
      {
        id: 'verbal-reasoning', name: 'Verbal & Logical Reasoning', topics: [
          { id: 'number-series', name: 'Number Series' },
          { id: 'letter-series', name: 'Letter & Alphabet Series' },
          { id: 'analogy', name: 'Analogy & Odd One Out' },
          { id: 'coding-decoding', name: 'Coding–Decoding' },
          { id: 'blood-relations', name: 'Blood Relations' },
          { id: 'direction-sense', name: 'Distance & Direction Sense' },
          { id: 'dictionary-order', name: 'Dictionary Order & Ranking' }
        ]
      },
      {
        id: 'analytical-reasoning', name: 'Analytical Reasoning', topics: [
          { id: 'seating-arrangement', name: 'Seating Arrangement & Puzzles' },
          { id: 'syllogism', name: 'Syllogism & Logical Deduction' },
          { id: 'statement-assumption', name: 'Statement & Assumption' },
          { id: 'age-puzzles', name: 'Age & Arithmetic Puzzles' },
          { id: 'clocks', name: 'Clocks' },
          { id: 'calendars', name: 'Calendars' }
        ]
      },
      {
        id: 'non-verbal', name: 'Non-Verbal Reasoning', topics: [
          { id: 'figure-patterns', name: 'Figure Series, Mirrors & Rotations' },
          { id: 'counting-figures', name: 'Counting Figures' }
        ]
      },
      {
        id: 'quantitative-aptitude', name: 'Quantitative Aptitude', topics: [
          { id: 'percentages', name: 'Percentages' },
          { id: 'profit-loss', name: 'Profit, Loss & Discount' },
          { id: 'ratio-proportion', name: 'Ratio, Proportion & Averages' },
          { id: 'time-work', name: 'Time & Work' },
          { id: 'time-speed-distance', name: 'Time, Speed & Distance' },
          { id: 'interest', name: 'Simple & Compound Interest' },
          { id: 'number-system-qa', name: 'Number System, LCM & HCF' }
        ]
      }
    ]
  },
  {
    id: 'english',
    name: 'English',
    short: 'English',
    icon: '✎',
    color: 'rose',
    questions: 10,
    marks: 1,
    negative: 0.25,
    weight: '10 / 100 marks (M54)',
    blurb: '10 questions of grammar (tenses, voice, narration), vocabulary, synonyms/antonyms, idioms and comprehension. Fast marks for the prepared.',
    chapters: [
      {
        id: 'vocabulary', name: 'Vocabulary', topics: [
          { id: 'synonyms', name: 'Synonyms' },
          { id: 'antonyms', name: 'Antonyms' },
          { id: 'idioms', name: 'Idioms & Phrases' },
          { id: 'one-word', name: 'One Word Substitution' },
          { id: 'spelling', name: 'Correct Spelling' }
        ]
      },
      {
        id: 'grammar', name: 'Grammar', topics: [
          { id: 'fill-blanks', name: 'Fill in the Blanks (Tenses & Prepositions)' },
          { id: 'error-spotting', name: 'Spotting Errors (Voice & Narration)' },
          { id: 'sentence-improvement', name: 'Sentence Improvement' }
        ]
      },
      {
        id: 'reading', name: 'Reading & Composition', topics: [
          { id: 'comprehension', name: 'Reading Comprehension' },
          { id: 'parajumbles', name: 'Ordering of Sentences' }
        ]
      }
    ]
  }
]

export const JMI_EXAM: ExamMeta = {
  name: 'JMI MCA 2027',
  fullName: 'Jamia Millia Islamia MCA Entrance · M54 / J-CAT',
  shortName: 'JMI MCA',
  totalQuestions: 100,
  totalMarks: 100,
  durationMin: 90,
  negativePct: 25,
  // JMI M54 is traditionally held in late May / early June (2025: 24 May; 2026: 2 June)
  examDate: '2027-05-30T09:00:00+05:30',
  dateLabel: 'May 2027 (expected)',
  heroDate: 'May 2027',
  conducting: 'Jamia Millia Islamia',
  mode: 'Offline OMR Test',
  qUnit: 'Q in mock',
  qUnitShort: 'Q in exam',
  markingLabel: 'real +1/−0.25 marking scheme',
  negativeRule: 'Real JMI rules: +1 per correct answer, −0.25 per wrong answer',
  seatLine: 'One MCA seat at Jamia Millia Islamia.',
  patternNote: '100 questions for 100 marks in 90 minutes, offline on OMR, with 0.25 marks lost per wrong answer. The M54 papers from 2022 to 2025 split Mathematics 40% and Computer 40%, with Reasoning and English 10% each, and the mock tests and subject weights on this site follow that split. The newer J-CAT (Jamia-Computing Aptitude Test) has been described as having roughly equal weight across five components: Quantitative Aptitude, Logical Reasoning and English, Computer Fundamentals, and Mathematics at NCERT class-X and class-XII level. Check the official JMI admission notice for the pattern that applies to your year.',
  pyqNote: 'Full papers for 2022–2025, transcribed from the scanned entrance papers with every answer independently solved and worked solutions written here. JMI does not publicly archive official answer keys. The 2026 paper is not freely available.',
  pyqPaperNotice: 'transcribed from the scanned entrance paper; every answer independently solved with a worked solution. JMI does not publicly archive official answer keys, so wording follows the paper and answers are best-effort verified.',
  sections: [
    { subject: 'math', q: 40, marks: 1, total: 40, neg: 0.25 },
    { subject: 'computer', q: 40, marks: 1, total: 40, neg: 0.25 },
    { subject: 'reasoning', q: 10, marks: 1, total: 10, neg: 0.25 },
    { subject: 'english', q: 10, marks: 1, total: 10, neg: 0.25 }
  ]
}

export const JMI_PYQ_YEARS: number[] = [2025, 2024, 2023, 2022]