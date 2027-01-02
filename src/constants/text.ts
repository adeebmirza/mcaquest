import type { ChapterWithSubject, ExamBundle, TopicWithContext } from '../types.ts'
import { ADMISSIONS_TEXT } from './admissions.ts'

export const TEXT = {
  admissions: ADMISSIONS_TEXT,
  brand: {
    logo: '/brand-mark-96.webp',
    logoAlt: 'IntelliHelper',
    name: 'MCA',
    accent: 'Quest',
    full: 'MCAQuest'
  },
  icons: {
    bolt: '⚡',
    sun: '☀︎',
    moon: '☾',
    menu: '☰',
    close: '✕',
    check: '✓',
    info: 'ℹ',
    star: '★',
    empty: '∅',
    inbox: '📭',
    search: '🔍',
    timer: '⏱',
    back: '←',
    forward: '→',
    caret: '▶',
    refresh: '↻',
    plus: '＋',
    minus: '−'
  },
  common: {
    home: 'Home',
    subjects: 'Subjects',
    pyqs: 'PYQs',
    syllabus: 'Syllabus',
    admissions: 'Admissions',
    notes: 'Notes',
    fullMock: 'Full Mock Test',
    mockTest: 'Mock Test',
    backToSubjects: 'Back to subjects',
    questions: (count: number) => `${count} questions`,
    questionShort: (count: number) => `${count} Q`,
    marks: (count: number) => `${count} marks`,
    minutes: (count: number) => `${count} min`,
    pyqCount: (count: number) => `${count} ${count === 1 ? 'PYQ' : 'PYQs'}`,
    topicCount: (count: number) => `${count} topics`,
    chapterCount: (count: number) => `${count} chapters`,
    chapterTopicCount: (chapters: number, topics: number) => `${chapters} chapters · ${topics} topics`,
    questionCapacity: (capacity: string) => `${capacity} Qs`,
    highCapacity: '400+',
    positiveMarks: (marks: number) => `+${marks}`,
    negativeMarks: (marks: number) => `−${marks}`,
    marksPerQuestion: (marks: number, negative: number) => `+${marks} / −${negative} per Q`,
    markingScheme: (marks: number, negative: number) => `+${marks}/−${negative}`,
    negativeMarking: (percentage: number) => `${percentage}% negative marking`
  },
  navigation: {
    menu: 'Menu',
    closeMenu: 'Close menu',
    chooseExam: 'Choose exam',
    fullMock: '⚡ Full Mock Test',
    mockTab: 'Mock',
    back: 'Back',
    main: 'Main navigation',
    primary: 'Primary navigation',
    switchTheme: (theme: string) => `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`
  },
  install: {
    navLabel: 'Install app',
    navTitle: 'Install MCAQuest as an app',
    footerLink: 'Install the app',
    title: 'Install MCAQuest',
    subtitle: 'A real app on your device — full screen, offline-ready, one tap away. Free, no app store needed.',
    perks: [
      { icon: 'bolt', label: 'Instant launch', hint: 'Home screen & dock' },
      { icon: 'offline', label: 'Works offline', hint: 'PYQs & topics cached' },
      { icon: 'expand', label: 'Full screen', hint: 'No browser bars' }
    ],
    installNow: 'Install app',
    installing: 'Opening installer…',
    promptNote: 'One tap — your browser handles the rest.',
    dismissedNote: 'Install was cancelled. You can tap Install again, or follow the manual steps below.',
    unavailableNote: 'The one-tap installer isn’t available right now — follow the manual steps below instead.',
    thisDevice: 'On this device',
    otherPlatforms: 'Other platforms',
    done: 'Done',
    close: 'Close install dialog',
    platforms: {
      ios: {
        label: 'iPhone / iPad · Safari',
        steps: [
          { icon: 'share', text: 'Tap the Share button in Safari’s toolbar' },
          { icon: 'plus', text: 'Scroll down and choose “Add to Home Screen”' },
          { icon: 'install', text: 'Tap “Add” — MCAQuest appears on your home screen' }
        ]
      },
      iosOther: {
        label: 'iPhone / iPad',
        steps: [
          { icon: 'compass', text: 'Open this page in Safari (iOS installs from Safari)' },
          { icon: 'share', text: 'Tap the Share button in the toolbar' },
          { icon: 'plus', text: 'Choose “Add to Home Screen”, then tap “Add”' }
        ]
      },
      androidChrome: {
        label: 'Android · Chrome',
        steps: [
          { icon: 'dots', text: 'Tap the ⋮ menu at the top-right of Chrome' },
          { icon: 'install', text: 'Tap “Install app” (or “Add to Home screen”)' },
          { icon: 'plus', text: 'Confirm “Install” — it lands in your app drawer' }
        ]
      },
      androidSamsung: {
        label: 'Android · Samsung Internet',
        steps: [
          { icon: 'menu', text: 'Open the browser menu (☰ at the bottom)' },
          { icon: 'plus', text: 'Tap “Add page to” → “Home screen”' },
          { icon: 'install', text: 'Tap “Add” to finish' }
        ]
      },
      androidFirefox: {
        label: 'Android · Firefox',
        steps: [
          { icon: 'dots', text: 'Tap the ⋮ menu in Firefox' },
          { icon: 'install', text: 'Tap “Install” / “Add app to Home screen”' }
        ]
      },
      macSafari: {
        label: 'macOS · Safari',
        steps: [
          { icon: 'menu', text: 'With MCAQuest open, click “File” in the menu bar' },
          { icon: 'plus', text: 'Click “Add to Dock…”' },
          { icon: 'install', text: 'Click “Add” — MCAQuest opens from your Dock like any Mac app' }
        ]
      },
      macBrowser: {
        label: 'macOS · Chrome / Edge',
        steps: [
          { icon: 'install', text: 'Click the install icon at the right end of the address bar' },
          { icon: 'dots', text: 'Or open the ⋮ / … menu → “Install MCAQuest…”' },
          { icon: 'plus', text: 'Confirm — it opens in its own window and joins Launchpad' }
        ]
      },
      desktopBrowser: {
        label: 'Windows / Linux · Chrome / Edge',
        steps: [
          { icon: 'install', text: 'Click the install icon at the right end of the address bar' },
          { icon: 'dots', text: 'Or open the ⋮ / … menu → “Install MCAQuest…” (Edge: Apps → “Install this site as an app”)' },
          { icon: 'plus', text: 'Confirm — it gets its own window, taskbar / launcher entry' }
        ]
      },
      desktopFirefox: {
        label: 'Desktop · Firefox',
        steps: [
          { icon: 'compass', text: 'Firefox doesn’t install web apps — open MCAQuest in Chrome, Edge or Brave' },
          { icon: 'install', text: 'Click the install icon in the address bar and confirm' }
        ]
      }
    },
    otherGroups: [
      { label: 'Android', keys: ['androidChrome'] },
      { label: 'iPhone / iPad', keys: ['ios'] },
      { label: 'macOS', keys: ['macSafari', 'macBrowser'] },
      { label: 'Windows', keys: ['desktopBrowser'] },
      { label: 'Linux / Ubuntu', keys: ['desktopBrowser'] }
    ]
  },
  notFound: {
    missing: { title: 'Page not found', body: 'This link does not match any page on MCAQuest. Pick an exam and keep practising.' },
    'no-test': { title: 'No test in progress', body: 'There is no saved test to resume on this device. Start a new mock or topic test instead.' },
    'no-result': { title: 'No result to show', body: 'Results appear here after you submit a test on this device. Start a mock test to see your score and solutions.' },
    fullMock: 'Take a full mock',
    practice: 'Browse topics',
    home: 'All exams'
  },
  footer: {
    tagline: '— built for NIMCET, CUET PG & JMI MCA 2027 aspirants.',
    builtBy: 'Built by',
    contact: 'Contact',
    reportIssue: 'Report an issue',
    uiBy: 'UI powered by',
    disclaimer: 'Full PYQ papers: CUET PG verified against NTA official keys; NIMCET and JMI MCA transcribed from published papers with independently worked solutions. Not affiliated with the NITs, NTA or Jamia Millia Islamia.'
  },
  countdown: {
    label: (examName: string, dateLabel: string) => `${examName} · ${dateLabel}`,
    units: [
      { key: 'days', label: 'days' },
      { key: 'hours', label: 'hours' },
      { key: 'mins', label: 'mins' },
      { key: 'secs', label: 'secs' }
    ]
  },
  examPattern: {
    headers: ['Section', 'Questions', 'Marks / Q', 'Negative / Q', 'Section total', 'Share'],
    total: 'Total'
  },
  hub: {
    metaDescription: 'Prepare for NIMCET, CUET PG MCA and Jamia MCA 2027 with free mocks, solved PYQs and study notes. Compare colleges, past cutoffs and published fees.',
    highlights: ['Free forever', 'No login needed', 'Works on any device'],
    highlightsLabel: 'Why students use MCAQuest',
    pickExam: 'Pick your exam',
    quickMock: 'Start a NIMCET mock',
    kicker: 'NIMCET · CUET PG · JMI MCA — entrances 2027',
    title: 'MCA Entrance Exam Prep 2027.',
    titleAccent: 'Three entrances. One quest.',
    subtitle: 'Deep practice banks with worked solutions, timed mocks at every scale, and previous-year papers labelled by year, subject and topic — for NIMCET, CUET PG (MCA) and JMI MCA. Pick your battlefield.',
    cards: [
      {
        id: 'nimcet',
        hue: 'amber',
        mark: '∑',
        tag: 'The NIT gateway',
        blurb: 'Mathematics decides the rank here — 600 of 1000 marks. Four timed sections, five years of PYQs, and the real +12/−3 scheme.',
        date: 'June 2027 · NITs'
      },
      {
        id: 'cuet',
        hue: 'cyan',
        mark: '⌘',
        tag: 'The university gateway',
        blurb: "NTA's entrance for BHU, JNU, DU and more. Computer science carries the most weight — deep OS, data structures and digital logic.",
        date: 'March 2027 · NTA'
      },
      {
        id: 'jmi',
        hue: 'green',
        mark: '✦',
        tag: 'The Jamia gateway',
        blurb: "Jamia Millia Islamia's own M54 / J-CAT test. Mathematics and Computer share the bulk — C programming, digital logic and calculus, with light negative marking.",
        date: 'May 2027 · JMI'
      }
    ],
    enter: 'Begin the quest →',
    stats: {
      practiceQuestions: 'practice questions',
      pyqs: (years: string) => `PYQs · ${years}`,
      syllabusTopics: 'syllabus topics'
    },
    sectionalScheme: (scheme: string) => `${scheme} sectional`,
    systemTitle: 'One system, every exam',
    features: [
      {
        tone: 'amber',
        title: '① Drill any topic',
        body: 'Subject → chapter → topic, mapped one-to-one to the official syllabus of each exam. Most topics generate 400+ unique questions with worked solutions.'
      },
      {
        tone: 'violet',
        title: '② Test yourself',
        body: "Timed tests at topic, chapter, subject or full-exam scale — question palette, mark-for-review, auto-submit and each exam's exact marking scheme."
      },
      {
        tone: 'cyan',
        title: '③ Study the PYQs',
        body: "Full NIMCET 2022–2026, CUET PG 2024–2026 and JMI MCA 2022–2025 papers, labelled by year, subject and topic. CUET PG answers are verified against NTA's official keys; NIMCET and JMI papers are transcribed with independently worked solutions."
      },
      {
        tone: 'rose',
        title: '④ Track the climb',
        body: 'Every attempt is scored, section-analysed and saved locally — separately for each exam. Watch your best mock score climb as 2027 approaches.'
      }
    ],
    closingTitle: 'Preparing for more than one? Even better.',
    closingSubtitle: 'The syllabi overlap heavily — drill once, score across exams. Your progress for each exam is kept separately on this device.',
    fullMock: (examName: string, primary: boolean) => `${primary ? '⚡ ' : ''}${examName} Full Mock${primary ? '' : ' →'}`
  },
  home: {
    kicker: (name: string, fullName: string) => `${name} · ${fullName}`,
    title: (examName: string) => `${examName} Preparation`,
    titleAccent: 'Quest for your rank.',
    subtitle: ({ years, bank, marking, date }: { years: number; bank: string; marking: string; date: string }) => `${years} years of previous-year questions, a ${bank}+ question bank across every syllabus topic, and full-length mock tests with the ${marking}. Everything you need to walk into ${date} ready.`,
    startFullMock: (questions: number, duration: number) => `⚡ Start Full Mock — ${questions} Q / ${duration} min`,
    browsePyqs: (years: number) => `Browse ${years}-Year PYQs`,
    preview: {
      windowTitle: 'Mock test workspace',
      autosave: 'Answer autosave on',
      workspace: 'Workspace',
      overview: 'Overview',
      mockTests: 'Mock tests',
      previousPapers: 'Previous papers',
      topicPractice: 'Topic practice',
      progress: 'Your progress',
      analytics: 'Analytics',
      history: 'Attempt history',
      eyebrow: 'Full-length mock',
      title: (name: string) => `${name} · Practice session`,
      subtitle: 'Real exam pattern with section-wise analysis',
      totalQuestions: 'Total questions',
      answered: 'Answered',
      marked: 'Marked for review',
      questionPosition: (current: number, total: number) => `Question ${current} of ${total}`,
      sample: {
        answered: 47,
        marked: 8,
        current: 48,
        subject: 'Mathematics',
        question: 'What is the value of log₂ 32?',
        options: ['4', '5', '6', '8'],
        selected: 1,
        optionKeys: ['A', 'B', 'C', 'D'],
        saved: '✓ Answer saved',
        next: 'Next question →'
      }
    },
    stats: {
      practiceQuestions: 'practice questions',
      pyqs: (years: string) => `PYQs · ${years}`,
      syllabusTopics: 'syllabus topics covered',
      marks: 'marks · real exam pattern'
    },
    subjectsTitle: 'Choose your battlefield',
    allSubjects: 'All subjects →',
    patternTitle: 'The real exam pattern',
    patternSummary: (mode: string, duration: number, negative: number) => `${mode} · ${duration} minutes · ${negative}% negative marking`,
    howItWorks: 'How MCAQuest works',
    faqTitle: (examShort: string) => `${examShort} 2027 — frequently asked questions`,
    features: [
      {
        tone: 'amber',
        title: '① Drill any topic',
        body: () => 'Open a subject → chapter → topic. Every topic carries a deep practice bank — most generate 400+ unique questions with worked solutions — plus the PYQs actually asked from it.'
      },
      {
        tone: 'violet',
        title: '② Test yourself',
        body: (exam: ExamBundle) => `Timed tests at topic, chapter, subject or full-exam scale. Question palette, mark-for-review, auto-submit and the exact ${exam.shortName} marking scheme.`
      },
      {
        tone: 'cyan',
        title: '③ Study the PYQs',
        body: (exam: ExamBundle) => `${exam.yearsLabel} papers, labelled by year, subject and topic. ${exam.EXAM.pyqNote}`
      },
      {
        tone: 'rose',
        title: '④ Track the climb',
        body: (exam: ExamBundle) => `Every attempt is scored, section-analysed and saved locally. Watch your best mock score climb as ${exam.EXAM.heroDate} approaches.`
      }
    ],
    recentForm: 'Your recent form',
    bestMockPrefix: 'Best full-mock score: ',
    bestMockSuffix: (date: string) => ` — ${date}. Keep pushing.`,
    closingTitle: 'The clock is already running.',
    closingSubtitle: (questions: number, marks: number, seats: string) => `${questions} questions. ${marks} marks. ${seats} Start a full mock now and find your baseline.`,
    closingAction: '⚡ Take the Full Mock'
  },
  subjects: {
    title: (examName: string) => `${examName} Subjects & Chapters`,
    subtitle: ({ examName, subjects, chapters, topics }: { examName: string; subjects: number; chapters: number; topics: number }) => `The complete ${examName} syllabus — ${subjects} subjects, ${chapters} chapters, ${topics} topics. Open a subject to drill chapters and topics, or jump straight into a timed test.`,
    bankQuestions: (count: string | number) => `${count} questions`
  },
  subject: {
    notFound: 'Subject not found.',
    pageTitle: (subjectName: string, examShort: string) => `${examShort} ${subjectName} Practice`,
    testSubject: '⚡ Test this subject',
    testChapter: 'Test chapter',
    best: (percentage: number) => `Best: ${percentage}%`
  },
  notes: {
    loading: 'Loading notes…',
    failed: 'Could not load the notes. Refresh the page to try again.',
    notFound: 'Notes for this topic are not available yet.',
    toc: 'On this page',
    allNotes: '📒 All notes',
    readBadge: 'Read notes',
    comingSoon: 'Notes coming soon',
    formatChip: 'Theory · Tricks · Solved examples · FAQs',
    practiceCta: '⚡ Practice this topic',
    pageTitle: (topicName: string, examShort: string) => `${topicName} — ${examShort} Notes`,
    subtitle: (chapter: string, subject: string) => `Complete study notes for ${chapter} (${subject}): full theory, shortcut tricks, worked examples and PYQ-pattern FAQs.`,
    coverageChip: (exams: string) => `Covers ${exams}`,
    pyqPatterns: (count: number) => `${count} PYQ patterns covered`,
    indexTitle: (examShort: string) => `${examShort} Study Notes — Topic-wise Theory & Tricks`,
    indexSub: (examName: string) => `Complete topic-wise notes for ${examName}: theory, formulas, shortcut tricks, solved examples and FAQs built from actual previous-year questions. Read first, then drill the practice bank.`,
    topicCount: (count: number) => `${count} topic${count === 1 ? '' : 's'} with notes`,
    notesTab: '📒 Notes',
    pyqPreviewTitle: (exam: string, year: number, n: number) => `${exam} ${year} · Q${n}`,
    pyqPreviewAnswer: 'Answer',
    pyqViewPaper: 'View in full paper ↗',
    pyqPracticeTopic: '⚡ Practice this topic',
    pyqClose: 'Close question preview',
    readingMode: '⛶ Reading mode',
    exitReading: '✕ Exit reading mode',
    downloadPdf: '⬇ Download PDF',
    pdfPreparing: 'Preparing PDF…',
    pdfFailed: 'PDF export failed — please try again.',
    notesHint: 'Read the complete notes first — every trick and example here maps to the questions you will face in Practice and PYQs.',
    openFull: 'Open full notes page ↗',
    subjectCta: '📒 Study notes'
  },
  topic: {
    notFound: 'Topic not found.',
    pageTitle: (topicName: string, examShort: string) => `${topicName} — ${examShort} Questions & PYQs`,
    practiceQuestions: (capacity: string) => `${capacity} practice questions`,
    workedSolutions: 'worked solutions on every question',
    practiceTest: '⚡ Practice test',
    practiceTab: (count: number) => `Practice (${count})`,
    pyqTab: (count: number) => `PYQs (${count})`,
    instructions: 'Click an option to lock your answer and reveal the worked solution. Fresh questions every batch.',
    generating: 'Generating…',
    loadMore: '＋ Load 10 more questions',
    noPyqs: (years: string) => `No PYQs recorded from this topic in ${years}. Drill the practice bank instead — it covers everything the exam can ask.`,
    actualQuestions: (examName: string) => `Actual ${examName} questions from this topic, newest first.`
  },
  syllabus: {
    title: (examName: string) => `${examName} Syllabus`,
    subtitle: ({ subjects, topics }: { subjects: number; topics: number }) => `The complete official syllabus — ${subjects} subjects, ${topics} topics — mapped one-to-one to practice banks and PYQs. Every topic below is clickable in the `,
    subjectsArea: 'Subjects',
    subtitleEnd: ' area.',
    patternTitle: 'Exam pattern',
    patternSummary: (mode: string, duration: number, negative: number) => `${mode} · ${duration} minutes · ${negative}% negative marking`,
    practiceSubject: (subject: string) => `Practice ${subject} →`,
    weightTitle: 'Where the marks come from',
    weightNote: ({ years, count }: { years: string; count: number }) => `The percentages below show each chapter's and topic's share of total exam marks, measured across the ${count} questions in our ${years} past-paper archive. Exam bodies don't publish official chapter-wise weightage, so treat these as study-priority proxies. Bars are scaled to the heaviest chapter; 0% means the area hasn't appeared in the archived papers yet.`,
    shareOfExam: (pct: string) => `${pct} of exam`,
    distCaption: (subject: string, years: string) => `Chapter share of ${subject} marks · ${years} papers`,
    weightTooltip: (name: string, pct: string, years: string) => `${name} — ${pct} of total exam marks across ${years} papers`,
    qPerPaper: (n: string) => `≈${n} Q/paper`,
    pyqCount: (n: number) => `${n} PYQ${n === 1 ? '' : 's'}`,
    notAsked: (years: string) => `Not asked in ${years} papers — still in the official syllabus.`,
    closingTitle: 'Know the syllabus. Now own it.',
    closingSubtitle: 'Every topic above has a deep practice bank with worked solutions. Start anywhere.',
    closingAction: 'Browse subjects & chapters'
  },
  pyq: {
    title: (examShort: string, year: number) => `${examShort} ${year} Question Paper with Solutions`,
    subtitle: ({ questions, years, examName, yearRange }: { questions: number; years: number; examName: string; yearRange: string }) => `${questions} questions from ${years} ${examName} papers (${yearRange}), each labelled by year, subject and topic. Browse with instant answers, or attempt a year as a timed paper.`,
    defaultPaperNotice: 'transcribed from published archives.',
    fullPaper: (year: number) => `Full ${year} paper`,
    fullPaperBody: (count: number, notice: string) => ` — all ${count} questions ${notice}`,
    officialPaper: (year: number) => `Complete official ${year} paper`,
    officialPaperBody: (count: number) => ` — all ${count} questions and answers verified against NTA's official final answer key (zero mismatches).`,
    dropped: (count: number, byNta = false) => ` ${count} ${count === 1 ? 'question was' : 'questions were'} officially dropped${byNta ? ' by NTA' : ''} (marks to all).`,
    verified: '✓ verified',
    mixedStart: 'Questions tagged ',
    mixedMiddle: (count: number, year: number) => ` were checked against published answer keys (${count} in ${year}). The rest are `,
    memoryBased: 'memory-based',
    mixedEnd: ' reconstructions from candidate reports — faithful to what was asked, wording may vary slightly.',
    filterBySubject: 'Filter by subject',
    allSubjects: 'All subjects',
    searchPlaceholder: 'Search questions…',
    searchLabel: 'Search questions',
    shown: (count: number) => `${count} shown`,
    attemptTimed: (examName: string, year: number) => `⚡ Attempt ${examName} ${year} as timed test`,
    empty: 'No questions match this filter. Try another subject or clear the search.'
  },
  setup: {
    title: 'Test setup',
    topicSubtitle: (topic: TopicWithContext) => `${topic.chapter.name} · ${topic.subject.name}`,
    chapterSubtitle: (chapter: ChapterWithSubject, topics: number) => `${chapter.subject.name} · ${topics} topics`,
    subjectTitle: (subject: string) => `${subject} Test`,
    subjectSubtitle: (chapters: number) => `${chapters} chapters · full subject drill`,
    fullTitle: (examName: string) => `${examName} Full Mock Test`,
    fullSubtitle: (questions: number, duration: number, marks: number) => `The real paper — ${questions} questions, ${duration} minutes, ${marks} marks`,
    pyqTitle: (examName: string, year: number) => `${examName} ${year} — Previous Year Paper`,
    pyqSubtitle: (questions: number) => `Full paper · ${questions} questions · year-specific marking`,
    unknownTarget: 'Unknown test target.',
    pickSubject: 'Pick a subject',
    or: 'or',
    takeFullMock: 'take a full mock.',
    configure: 'Configure your attempt',
    questions: 'Questions',
    available: (maximum: number) => `Up to ${maximum} questions per test (the exam length). The topic bank itself is larger, and every retake draws a fresh set.`,
    fewer: 'Fewer questions',
    more: 'More questions',
    quickPresets: 'Quick presets',
    maximum: (count: number) => `Max (${count})`,
    subjectFilter: 'Subject filter',
    subjectSelection: (count: number) => `${count} questions in this selection`,
    fullPaperOption: (count: number) => `Full paper (${count} Q)`,
    subjectOption: (name: string, count: number) => `${name} (${count} Q)`,
    fixedFormat: 'Fixed exam format',
    sectionSummary: (sections: { short: string; q: number }[]) => sections.map((section: { short: string; q: number }) => `${section.short} ${section.q}`).join(' · '),
    formatSummary: (questions: number, marks: number) => `${questions} Q · ${marks} marks`,
    negativeMarking: 'Negative marking',
    timeLimit: 'Time limit',
    autoSubmit: 'Auto-submits when the clock hits zero',
    whatYouFace: "What you'll face",
    marksPerQuestion: (marks: number, negative: number) => `+${marks} / −${negative} per question`,
    paperNotice: (questions: number, duration: number) => `${questions} questions · ${duration} minutes. Question palette, mark-for-review and full solution review after submit.`,
    building: 'Building your paper…',
    start: (count: number) => `⚡ Start test — ${count} Q`,
    noQuestions: 'No questions match this selection',
    buildFailed: 'Could not build this test — try another target'
  },
  question: {
    optionKeys: ['A', 'B', 'C', 'D', 'E'],
    number: (index: number) => `Q${index != null ? index + 1 : ''}`,
    verified: '✓ verified',
    fullPaper: 'full paper',
    memoryBased: 'memory-based',
    dropped: 'dropped · marks to all',
    figureAlt: (number: number) => `Question ${number} figure`,
    showAnswer: 'Show answer',
    reportError: 'Report an error',
    solution: 'Solution · ',
    droppedLabel: 'Dropped · ',
    droppedExplanation: 'This question was officially dropped by the exam body; full marks were awarded to all candidates. Any option you pick scores here.',
    sourceNote: 'Source note · ',
    notAttempted: 'Not attempted · ',
    correctAnswer: (answer: string) => `Correct answer is ${answer}.`
  },
  testTitles: {
    topicFallback: 'Topic Practice',
    chapterFallback: 'Chapter Practice',
    subjectFallback: 'Subject'
  },
  runner: {
    back: 'Back',
    practiceSimulation: 'Practice simulation',
    questions: (count: number) => `${count} Questions`,
    minutes: (count: number) => `${count} Minutes`,
    timeLeft: 'Time Left',
    submitPaper: 'Submit Paper',
    examSections: 'Exam sections',
    questionArea: 'Question area',
    questionNumber: (number: number) => `Question No. ${number}`,
    questionType: 'Question Type: Multiple Choice Question',
    correctAnswer: 'Correct answer',
    incorrectAnswer: 'Incorrect answer',
    previous: 'Previous',
    clearResponse: 'Clear Response',
    markForReview: (marked: boolean, hasNext: boolean) => `${marked ? 'Unmark' : 'Mark for Review'}${hasNext ? ' & Next' : ''}`,
    saveNext: 'Save & Next',
    questionNavigation: 'Question navigation',
    candidateAvatar: 'PC',
    candidateName: 'Practice Candidate',
    candidateSession: 'MCAQuest · CBT Simulation',
    paletteTitle: 'Question Palette',
    answeredProgress: (answered: number, total: number) => `${answered} / ${total} answered`,
    paletteQuestion: (number: number, status: string) => `Question ${number}: ${status}`,
    paletteStatuses: {
      answered: 'Answered',
      'not-answered': 'Not Answered',
      'not-visited': 'Not Visited',
      marked: 'Marked for Review',
      'answered-marked': 'Answered & Marked for Review'
    },
    paletteNote: 'Answered & marked responses are included in evaluation.',
    submitTitle: 'Submit this paper?',
    submitDescription: "Once submitted you'll see your score, section analysis and every worked solution. The timer keeps running until you confirm.",
    marked: 'Marked',
    unattempted: 'Unattempted',
    keepSolving: 'Keep solving',
    submit: 'Submit',
    autoSubmitted: 'Time up — paper auto-submitted',
    attemptSaved: 'Attempt saved'
  },
  results: {
    breadcrumb: 'Results',
    subtitle: (attempted: number, total: number, marking: string) => `Attempted ${attempted} of ${total} · ${marking}`,
    realMarking: (examName: string) => `real ${examName} negative marking applied`,
    practiceMarking: 'practice mode — no negative marking',
    verdicts: {
      outstanding: 'Outstanding — rank territory.',
      strong: 'Strong attempt. Sharpen the weak sections.',
      base: 'A base to build on. Drill the red topics.',
      early: 'Early days. Consistency beats intensity.'
    },
    maximumMarks: (maximum: number) => `of ${maximum} marks`,
    correct: 'Correct',
    wrong: 'Wrong',
    skipped: 'Skipped',
    accuracy: 'Accuracy',
    retake: '↻ Retake with fresh questions',
    drillAnother: 'Drill another topic',
    fullMock: '⚡ Full mock',
    sectionAnalysis: 'Section analysis',
    legend: {
      correct: 'correct',
      wrong: 'wrong',
      skipped: 'skipped'
    },
    reviewTitle: 'Solution review',
    reviewSubtitle: 'Every question, locked with the correct answer and worked solution',
    filters: {
      all: 'All',
      correct: 'Correct',
      wrong: 'Wrong',
      skipped: 'Skipped'
    },
    filterCount: (label: string, count: number) => `${label} (${count})`,
    empty: 'Nothing in this bucket.',
    historyTitle: 'Attempt history',
    clearHistory: 'Clear history',
    confirmClear: 'Click again to confirm clear',
    historyMeta: (date: string, accuracy: number) => `${date} · ${accuracy}% accuracy`,
    historyCleared: 'History cleared'
  }
}
