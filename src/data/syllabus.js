// NIMCET 2027 syllabus structure — subjects → chapters → topics.
// Marking: Mathematics +12/−3, Reasoning +6/−1.5, Computer +6/−1.5, English +3/−0.75

export const SUBJECTS = [
  {
    id: 'math',
    name: 'Mathematics',
    short: 'Maths',
    icon: '∑',
    color: 'amber',
    questions: 50,
    marks: 12,
    negative: 3,
    weight: '600 / 1000 marks',
    blurb: 'The rank-decider. 50 questions of 10+2 level mathematics carrying 62.5% of the total score.',
    chapters: [
      {
        id: 'set-theory', name: 'Set Theory & Functions', topics: [
          { id: 'sets', name: 'Sets, Venn Diagrams & Operations' },
          { id: 'relations-functions', name: 'Relations & Functions' }
        ]
      },
      {
        id: 'algebra', name: 'Algebra', topics: [
          { id: 'complex-numbers', name: 'Complex Numbers' },
          { id: 'quadratic-equations', name: 'Quadratic Equations' },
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
          { id: 'definite-integration', name: 'Definite Integration' },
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
          { id: 'probability', name: 'Probability' },
          { id: 'statistics', name: 'Statistics (Mean, Median, Mode, SD)' }
        ]
      }
    ]
  },
  {
    id: 'reasoning',
    name: 'Analytical Ability & Logical Reasoning',
    short: 'Reasoning',
    icon: '◈',
    color: 'violet',
    questions: 40,
    marks: 6,
    negative: 1.5,
    weight: '240 / 1000 marks',
    blurb: '40 questions of puzzles, series, arrangements and quantitative aptitude. Speed + accuracy section.',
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
    id: 'computer',
    name: 'Computer Awareness',
    short: 'Computer',
    icon: '⌘',
    color: 'cyan',
    questions: 20,
    marks: 6,
    negative: 1.5,
    weight: '120 / 1000 marks',
    blurb: '20 questions on data representation, boolean algebra, CPU, memory, OS and networking. High ROI.',
    chapters: [
      {
        id: 'data-representation', name: 'Data Representation & Digital Logic', topics: [
          { id: 'number-systems', name: 'Number Systems & Base Conversion' },
          { id: 'complements', name: "1's & 2's Complement" },
          { id: 'floating-point', name: 'Floating Point & Computer Codes' },
          { id: 'boolean-algebra', name: 'Boolean Algebra' },
          { id: 'logic-gates', name: 'Logic Gates & Truth Tables' }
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
        id: 'software-networking', name: 'Software, Networking & Security', topics: [
          { id: 'operating-systems', name: 'Operating Systems' },
          { id: 'networking', name: 'Computer Networks' },
          { id: 'internet-email', name: 'Internet, Web & Email' },
          { id: 'security', name: 'Cyber Security & Cryptography' },
          { id: 'programming-basics', name: 'C Programming & Bit Operations' }
        ]
      }
    ]
  },
  {
    id: 'english',
    name: 'General English',
    short: 'English',
    icon: '✎',
    color: 'rose',
    questions: 10,
    marks: 4,
    negative: 1,
    weight: '40 / 1000 marks',
    blurb: '10 questions of vocabulary, grammar and comprehension. Fast marks for the prepared.',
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
          { id: 'fill-blanks', name: 'Fill in the Blanks' },
          { id: 'error-spotting', name: 'Spotting Errors' },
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

export const EXAM = {
  name: 'NIMCET 2027',
  fullName: 'NIT MCA Common Entrance Test',
  shortName: 'NIMCET',
  totalQuestions: 120,
  totalMarks: 1000,
  durationMin: 120,
  negativePct: 25,
  // NIMCET is traditionally held in the first half of June
  examDate: '2027-06-08T09:00:00+05:30',
  dateLabel: 'June 8',
  heroDate: 'June 2027',
  conducting: 'NITs (rotating)',
  mode: 'Computer Based Test',
  qUnit: 'questions',
  qUnitShort: 'Q in exam',
  markingLabel: 'real +12/−3 marking scheme',
  negativeRule: 'Real NIMCET rules: −25% of the question\'s marks per wrong answer',
  seatLine: 'One seat at an NIT.',
  patternNote: 'Mathematics alone carries 600 of 1000 marks — it decides your rank. Each wrong answer costs 25% of that question\'s marks. There is no sectional cutoff; the merit list is on total score.',
  pyqNote: 'Full papers for 2022–2026, transcribed from published coaching archives and cross-checked against published answer keys. NIMCET does not officially release question papers.',
  pyqPaperNotice: 'transcribed from published coaching archives and cross-checked against the published answer key. NIMCET does not officially release question papers, so wording follows the reconstruction.',
  sections: [
    { subject: 'math', q: 50, marks: 12, total: 600, neg: 3 },
    { subject: 'reasoning', q: 40, marks: 6, total: 240, neg: 1.5 },
    { subject: 'computer', q: 20, marks: 6, total: 120, neg: 1.5 },
    { subject: 'english', q: 10, marks: 4, total: 40, neg: 1 }
  ]
}

export const PYQ_YEARS = [2026, 2025, 2024, 2023, 2022]

const topicIndex = {}
const chapterIndex = {}
for (const s of SUBJECTS) {
  for (const c of s.chapters) {
    chapterIndex[c.id] = { ...c, subject: s }
    for (const t of c.topics) topicIndex[t.id] = { ...t, chapter: c, subject: s }
  }
}

export const getSubject = id => SUBJECTS.find(s => s.id === id)
export const getTopic = id => topicIndex[id]
export const getChapter = id => chapterIndex[id]
export const allTopics = () => Object.values(topicIndex)
export const topicsOfSubject = sid => allTopics().filter(t => t.subject.id === sid)
export const topicsOfChapter = cid => (chapterIndex[cid]?.topics || []).map(t => topicIndex[t.id])