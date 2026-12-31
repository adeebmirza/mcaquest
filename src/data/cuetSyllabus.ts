import type { Subject, ExamMeta } from '../types.ts'
// CUET PG 2027 — MCA (SCQP09: Computer Science and Information Technology).
// Official NTA syllabus: three groups — Mathematics, Computer, Thinking & Decision Making.
// Pattern: 75 MCQs · 300 marks · +4/−1 · 90 minutes · CBT · no sections, no English.
// Topic ids shared with NIMCET reuse the same generators; cuet-* content lives in gen/cuet*.js.

export const CUET_SUBJECTS: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    short: 'Maths',
    icon: '∑',
    color: 'amber',
    questions: 30,
    marks: 4,
    negative: 1,
    weight: '≈120 / 300 marks',
    blurb: 'Roughly 30 questions: set theory & counting, algebra, coordinate geometry, calculus, probability and statistics. No trigonometry or differential equations — narrower but deeper than NIMCET.',
    chapters: [
      {
        id: 'set-theory', name: 'Set Theory & Counting', topics: [
          { id: 'sets', name: 'Sets, Venn Diagrams & Cardinality' },
          { id: 'permutations-combinations', name: 'Elementary Counting, Permutations & Combinations' }
        ]
      },
      {
        id: 'algebra', name: 'Algebra', topics: [
          { id: 'algebraic-identities', name: 'Expansions, Factorization & Identities' },
          { id: 'linear-equations', name: 'Simultaneous Linear & Quadratic Equations' },
          { id: 'quadratic-equations', name: 'Quadratic Equations & Roots' },
          { id: 'sequences-series', name: 'AP, GP & HP' },
          { id: 'logarithms', name: 'Indices & Logarithms' },
          { id: 'binomial-theorem', name: 'Binomial Expansions' },
          { id: 'matrices-determinants', name: 'Matrices & Determinants' }
        ]
      },
      {
        id: 'coordinate-geometry', name: 'Coordinate Geometry', topics: [
          { id: 'straight-lines', name: 'Points, Straight Lines & Pair of Lines' },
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
          { id: 'application-derivatives', name: 'Tangents, Normals & Maxima–Minima' },
          { id: 'indefinite-integration', name: 'Integration (Parts, Substitution, Partial Fractions)' },
          { id: 'definite-integration', name: 'Definite Integrals & Areas' }
        ]
      },
      {
        id: 'probability-statistics', name: 'Probability & Statistics', topics: [
          { id: 'probability', name: 'Probability & Events' },
          { id: 'statistics', name: 'Averages, Central Tendency & Dispersion' }
        ]
      }
    ]
  },
  {
    id: 'computer',
    name: 'Computer Science',
    short: 'Computer',
    icon: '⌘',
    color: 'cyan',
    questions: 33,
    marks: 4,
    negative: 1,
    weight: '≈132 / 300 marks',
    blurb: 'The heaviest block — roughly 33 questions across data structures & algorithms, operating systems and digital fundamentals. This is where CUET PG is won.',
    chapters: [
      {
        id: 'data-structures', name: 'Data Structures & Algorithms', topics: [
          { id: 'arrays-matrices', name: 'Arrays, Sparse Matrices & Strings' },
          { id: 'stacks-queues', name: 'Stacks, Queues & Priority Queues' },
          { id: 'linked-lists', name: 'Linked Lists' },
          { id: 'trees', name: 'Trees & Binary Trees' },
          { id: 'advanced-trees', name: 'BST, AVL & B / B+ Trees' },
          { id: 'graphs', name: 'Graphs, BFS & DFS' },
          { id: 'sorting-searching', name: 'Sorting & Searching Algorithms' },
          { id: 'hashing-recursion', name: 'Hashing, Recursion & Parameter Passing' }
        ]
      },
      {
        id: 'operating-systems', name: 'Operating Systems', topics: [
          { id: 'os-basics', name: 'OS Functions, Processes & Threads' },
          { id: 'cpu-scheduling', name: 'CPU Scheduling Algorithms' },
          { id: 'synchronization', name: 'Concurrency, Deadlock & Banker\'s Algorithm' },
          { id: 'memory-management', name: 'Memory Management, Paging & Virtual Memory' },
          { id: 'file-io-systems', name: 'File Systems, I/O & UNIX / Windows' }
        ]
      },
      {
        id: 'digital-fundamentals', name: 'Digital Fundamentals', topics: [
          { id: 'number-systems', name: 'Number Systems & Base Conversion' },
          { id: 'complements', name: "1's & 2's Complement" },
          { id: 'floating-point', name: 'Fixed & Floating Point Representation' },
          { id: 'computer-arithmetic', name: 'Computer Arithmetic & Error-Detection Codes' },
          { id: 'boolean-algebra', name: 'Boolean Algebra' },
          { id: 'logic-gates', name: 'Logic Gates & Truth Tables' },
          { id: 'kmaps', name: 'K-Maps & Combinational Circuits' },
          { id: 'flip-flops', name: 'Flip-Flops & Sequential Circuits' },
          { id: 'registers-counters', name: 'Registers, Counters, Decoders & Multiplexers' },
          { id: 'memory', name: 'Memory Unit & Storage' }
        ]
      }
    ]
  },
  {
    id: 'reasoning',
    name: 'Thinking & Decision Making',
    short: 'Reasoning',
    icon: '◈',
    color: 'violet',
    questions: 12,
    marks: 4,
    negative: 1,
    weight: '≈48 / 300 marks',
    blurb: 'Roughly 12 questions: patterns & series, figures and diagrams, verbal reasoning, syllogisms and logical deduction. Creative thinking under time pressure.',
    chapters: [
      {
        id: 'patterns-series', name: 'Patterns, Series & Relationships', topics: [
          { id: 'number-series', name: 'Numerical Series & Patterns' },
          { id: 'letter-series', name: 'Letter & Alphabet Series' },
          { id: 'analogy', name: 'Analogy & Odd One Out' },
          { id: 'coding-decoding', name: 'Coding–Decoding' },
          { id: 'dictionary-order', name: 'Dictionary Order & Ranking' },
          { id: 'blood-relations', name: 'Unfamiliar Relationships' }
        ]
      },
      {
        id: 'figures-diagrams', name: 'Figures & Geometrical Thinking', topics: [
          { id: 'figure-patterns', name: 'Figure Series, Mirrors & Rotations' },
          { id: 'counting-figures', name: 'Counting Figures & Geometrical Designs' }
        ]
      },
      {
        id: 'logical-reasoning', name: 'Logic & Deduction', topics: [
          { id: 'syllogism', name: 'Syllogisms & Logical Deduction' },
          { id: 'statement-assumption', name: 'Statement & Assumption' },
          { id: 'seating-arrangement', name: 'Arrangement Puzzles' },
          { id: 'age-puzzles', name: 'Age & Arithmetic Puzzles' }
        ]
      }
    ]
  }
]

export const CUET_EXAM: ExamMeta = {
  name: 'CUET PG 2027',
  fullName: 'Common University Entrance Test (PG) · SCQP09 — MCA',
  shortName: 'CUET PG',
  totalQuestions: 75,
  totalMarks: 300,
  durationMin: 90,
  negativePct: 25,
  // CUET PG is held in March; exact 2027 date not yet announced
  examDate: '2027-03-15T09:00:00+05:30',
  dateLabel: 'March 2027 (expected)',
  heroDate: 'March 2027',
  conducting: 'NTA',
  mode: 'Computer Based Test',
  qUnit: 'Q in mock',
  qUnitShort: 'Q in mock · approx.',
  markingLabel: 'real +4/−1 marking scheme',
  negativeRule: 'Real CUET PG rules: +4 per correct answer, −1 per wrong answer',
  seatLine: 'One MCA seat at a top university.',
  patternNote: 'All 75 questions are domain-specific and compulsory — no General Paper, no English, no sectional timing. Computer Science carries the largest share (≈45%), then Mathematics (≈40%) and Thinking & Decision Making (≈15%). Every wrong answer costs 1 mark; merit is on the total score.',
  pyqNote: 'Complete official papers for 2024–2026, verified against NTA\'s official final answer keys. NTA publishes keys but not official solutions; the worked solutions here are independent.',
  pyqDuration: { 2024: 105 },
  sections: [
    { subject: 'math', q: 30, marks: 4, total: 120, neg: 1 },
    { subject: 'computer', q: 33, marks: 4, total: 132, neg: 1 },
    { subject: 'reasoning', q: 12, marks: 4, total: 48, neg: 1 }
  ]
}

export const CUET_PYQ_YEARS: number[] = [2026, 2025, 2024]