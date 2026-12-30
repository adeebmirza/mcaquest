export const TEXT = {
  brand: {
    logo: '/intellihelper-logo.png',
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
    fullMock: 'Full Mock Test',
    mockTest: 'Mock Test',
    backToSubjects: 'Back to subjects',
    questions: count => `${count} questions`,
    questionShort: count => `${count} Q`,
    marks: count => `${count} marks`,
    minutes: count => `${count} min`,
    pyqCount: count => `${count} ${count === 1 ? 'PYQ' : 'PYQs'}`,
    topicCount: count => `${count} topics`,
    chapterCount: count => `${count} chapters`,
    chapterTopicCount: (chapters, topics) => `${chapters} chapters · ${topics} topics`,
    questionCapacity: capacity => `${capacity} Qs`,
    highCapacity: '400+',
    positiveMarks: marks => `+${marks}`,
    negativeMarks: marks => `−${marks}`,
    marksPerQuestion: (marks, negative) => `+${marks} / −${negative} per Q`,
    markingScheme: (marks, negative) => `+${marks}/−${negative}`,
    negativeMarking: percentage => `${percentage}% negative marking`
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
    switchTheme: theme => `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`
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
    promptNote: 'One tap — your browser handles the rest.',
    dismissedNote: 'Install was cancelled. You can tap Install again, or follow the manual steps below.',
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
  footer: {
    tagline: '— built for NIMCET, CUET PG & JMI MCA 2027 aspirants.',
    builtBy: 'Built by',
    uiBy: 'UI powered by',
    disclaimer: 'Full PYQ papers: CUET PG verified against NTA official keys; NIMCET and JMI MCA transcribed from published papers with independently worked solutions. Not affiliated with the NITs, NTA or Jamia Millia Islamia.'
  },
  countdown: {
    label: (examName, dateLabel) => `${examName} · ${dateLabel}`,
    units: [
      { key: 'days', label: 'days' },
      { key: 'hours', label: 'hours' },
      { key: 'mins', label: 'mins' },
      { key: 'secs', label: 'secs' }
    ]
  },
  examPattern: {
    headers: ['Section', 'Questions', 'Marks / Q', 'Negative / Q', 'Section total'],
    total: 'Total'
  },
  hub: {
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
      pyqs: years => `PYQs · ${years}`,
      syllabusTopics: 'syllabus topics'
    },
    sectionalScheme: scheme => `${scheme} sectional`,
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
    fullMock: (examName, primary) => `${primary ? '⚡ ' : ''}${examName} Full Mock${primary ? '' : ' →'}`
  },
  home: {
    kicker: (name, fullName) => `${name} · ${fullName}`,
    title: examName => `${examName} Preparation`,
    titleAccent: 'Quest for your rank.',
    subtitle: ({ years, bank, marking, date }) => `${years} years of previous-year questions, a ${bank}+ question bank across every syllabus topic, and full-length mock tests with the ${marking}. Everything you need to walk into ${date} ready.`,
    startFullMock: (questions, duration) => `⚡ Start Full Mock — ${questions} Q / ${duration} min`,
    browsePyqs: years => `Browse ${years}-Year PYQs`,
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
      title: name => `${name} · Practice session`,
      subtitle: 'Real exam pattern with section-wise analysis',
      totalQuestions: 'Total questions',
      answered: 'Answered',
      marked: 'Marked for review',
      questionPosition: (current, total) => `Question ${current} of ${total}`,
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
      pyqs: years => `PYQs · ${years}`,
      syllabusTopics: 'syllabus topics covered',
      marks: 'marks · real exam pattern'
    },
    subjectsTitle: 'Choose your battlefield',
    allSubjects: 'All subjects →',
    patternTitle: 'The real exam pattern',
    patternSummary: (mode, duration, negative) => `${mode} · ${duration} minutes · ${negative}% negative marking`,
    howItWorks: 'How MCAQuest works',
    faqTitle: examShort => `${examShort} 2027 — frequently asked questions`,
    features: [
      {
        tone: 'amber',
        title: '① Drill any topic',
        body: () => 'Open a subject → chapter → topic. Every topic carries a deep practice bank — most generate 400+ unique questions with worked solutions — plus the PYQs actually asked from it.'
      },
      {
        tone: 'violet',
        title: '② Test yourself',
        body: exam => `Timed tests at topic, chapter, subject or full-exam scale. Question palette, mark-for-review, auto-submit and the exact ${exam.shortName} marking scheme.`
      },
      {
        tone: 'cyan',
        title: '③ Study the PYQs',
        body: exam => `${exam.yearsLabel} papers, labelled by year, subject and topic. ${exam.EXAM.pyqNote}`
      },
      {
        tone: 'rose',
        title: '④ Track the climb',
        body: exam => `Every attempt is scored, section-analysed and saved locally. Watch your best mock score climb as ${exam.EXAM.heroDate} approaches.`
      }
    ],
    recentForm: 'Your recent form',
    bestMockPrefix: 'Best full-mock score: ',
    bestMockSuffix: date => ` — ${date}. Keep pushing.`,
    closingTitle: 'The clock is already running.',
    closingSubtitle: (questions, marks, seats) => `${questions} questions. ${marks} marks. ${seats} Start a full mock now and find your baseline.`,
    closingAction: '⚡ Take the Full Mock'
  },
  subjects: {
    title: examName => `${examName} Subjects & Chapters`,
    subtitle: ({ examName, subjects, chapters, topics }) => `The complete ${examName} syllabus — ${subjects} subjects, ${chapters} chapters, ${topics} topics. Open a subject to drill chapters and topics, or jump straight into a timed test.`,
    bankQuestions: count => `${count} questions`
  },
  subject: {
    notFound: 'Subject not found.',
    pageTitle: (subjectName, examShort) => `${examShort} ${subjectName} Practice`,
    testSubject: '⚡ Test this subject',
    testChapter: 'Test chapter',
    best: percentage => `Best: ${percentage}%`
  },
  topic: {
    notFound: 'Topic not found.',
    pageTitle: (topicName, examShort) => `${topicName} — ${examShort} Questions & PYQs`,
    practiceQuestions: capacity => `${capacity} practice questions`,
    workedSolutions: 'worked solutions on every question',
    practiceTest: '⚡ Practice test',
    practiceTab: count => `Practice (${count})`,
    pyqTab: count => `PYQs (${count})`,
    instructions: 'Click an option to lock your answer and reveal the worked solution. Fresh questions every batch.',
    generating: 'Generating…',
    loadMore: '＋ Load 10 more questions',
    noPyqs: years => `No PYQs recorded from this topic in ${years}. Drill the practice bank instead — it covers everything the exam can ask.`,
    actualQuestions: examName => `Actual ${examName} questions from this topic, newest first.`
  },
  syllabus: {
    title: examName => `${examName} Syllabus`,
    subtitle: ({ subjects, topics }) => `The complete official syllabus — ${subjects} subjects, ${topics} topics — mapped one-to-one to practice banks and PYQs. Every topic below is clickable in the `,
    subjectsArea: 'Subjects',
    subtitleEnd: ' area.',
    patternTitle: 'Exam pattern',
    patternSummary: (mode, duration, negative) => `${mode} · ${duration} minutes · ${negative}% negative marking`,
    practiceSubject: subject => `Practice ${subject} →`,
    closingTitle: 'Know the syllabus. Now own it.',
    closingSubtitle: 'Every topic above has a deep practice bank with worked solutions. Start anywhere.',
    closingAction: 'Browse subjects & chapters'
  },
  pyq: {
    title: (examShort, year) => `${examShort} ${year} Question Paper with Solutions`,
    subtitle: ({ questions, years, examName, yearRange }) => `${questions} questions from ${years} ${examName} papers (${yearRange}), each labelled by year, subject and topic. Browse with instant answers, or attempt a year as a timed paper.`,
    defaultPaperNotice: 'transcribed from published archives.',
    fullPaper: year => `Full ${year} paper`,
    fullPaperBody: (count, notice) => ` — all ${count} questions ${notice}`,
    officialPaper: year => `Complete official ${year} paper`,
    officialPaperBody: count => ` — all ${count} questions and answers verified against NTA's official final answer key (zero mismatches).`,
    dropped: (count, byNta = false) => ` ${count} ${count === 1 ? 'question was' : 'questions were'} officially dropped${byNta ? ' by NTA' : ''} (marks to all).`,
    verified: '✓ verified',
    mixedStart: 'Questions tagged ',
    mixedMiddle: (count, year) => ` were checked against published answer keys (${count} in ${year}). The rest are `,
    memoryBased: 'memory-based',
    mixedEnd: ' reconstructions from candidate reports — faithful to what was asked, wording may vary slightly.',
    filterBySubject: 'Filter by subject',
    allSubjects: 'All subjects',
    searchPlaceholder: 'Search questions…',
    searchLabel: 'Search questions',
    shown: count => `${count} shown`,
    attemptTimed: (examName, year) => `⚡ Attempt ${examName} ${year} as timed test`,
    empty: 'No questions match this filter. Try another subject or clear the search.'
  },
  setup: {
    title: 'Test setup',
    topicSubtitle: topic => `${topic.chapter.name} · ${topic.subject.name}`,
    chapterSubtitle: (chapter, topics) => `${chapter.subject.name} · ${topics} topics`,
    subjectTitle: subject => `${subject} Test`,
    subjectSubtitle: chapters => `${chapters} chapters · full subject drill`,
    fullTitle: examName => `${examName} Full Mock Test`,
    fullSubtitle: (questions, duration, marks) => `The real paper — ${questions} questions, ${duration} minutes, ${marks} marks`,
    pyqTitle: (examName, year) => `${examName} ${year} — Previous Year Paper`,
    pyqSubtitle: questions => `Full paper · ${questions} questions · year-specific marking`,
    unknownTarget: 'Unknown test target.',
    pickSubject: 'Pick a subject',
    or: 'or',
    takeFullMock: 'take a full mock.',
    configure: 'Configure your attempt',
    questions: 'Questions',
    available: maximum => `Up to ${maximum} available for this target`,
    fewer: 'Fewer questions',
    more: 'More questions',
    quickPresets: 'Quick presets',
    maximum: count => `Max (${count})`,
    subjectFilter: 'Subject filter',
    subjectSelection: count => `${count} questions in this selection`,
    fullPaperOption: count => `Full paper (${count} Q)`,
    subjectOption: (name, count) => `${name} (${count} Q)`,
    fixedFormat: 'Fixed exam format',
    sectionSummary: sections => sections.map(section => `${section.short} ${section.q}`).join(' · '),
    formatSummary: (questions, marks) => `${questions} Q · ${marks} marks`,
    negativeMarking: 'Negative marking',
    timeLimit: 'Time limit',
    autoSubmit: 'Auto-submits when the clock hits zero',
    whatYouFace: "What you'll face",
    marksPerQuestion: (marks, negative) => `+${marks} / −${negative} per question`,
    paperNotice: (questions, duration) => `${questions} questions · ${duration} minutes. Question palette, mark-for-review and full solution review after submit.`,
    building: 'Building your paper…',
    start: count => `⚡ Start test — ${count} Q`,
    noQuestions: 'No questions match this selection',
    buildFailed: 'Could not build this test — try another target'
  },
  question: {
    optionKeys: ['A', 'B', 'C', 'D', 'E'],
    number: index => `Q${index != null ? index + 1 : ''}`,
    verified: '✓ verified',
    fullPaper: 'full paper',
    memoryBased: 'memory-based',
    dropped: 'dropped · marks to all',
    figureAlt: number => `Question ${number} figure`,
    showAnswer: 'Show answer',
    solution: 'Solution · ',
    droppedLabel: 'Dropped · ',
    droppedExplanation: 'This question was officially dropped by the exam body; full marks were awarded to all candidates. Any option you pick scores here.',
    sourceNote: 'Source note · ',
    notAttempted: 'Not attempted · ',
    correctAnswer: answer => `Correct answer is ${answer}.`
  },
  testTitles: {
    topicFallback: 'Topic Practice',
    chapterFallback: 'Chapter Practice',
    subjectFallback: 'Subject'
  },
  runner: {
    back: 'Back',
    practiceSimulation: 'Practice simulation',
    questions: count => `${count} Questions`,
    minutes: count => `${count} Minutes`,
    timeLeft: 'Time Left',
    submitPaper: 'Submit Paper',
    examSections: 'Exam sections',
    questionArea: 'Question area',
    questionNumber: number => `Question No. ${number}`,
    questionType: 'Question Type: Multiple Choice Question',
    correctAnswer: 'Correct answer',
    incorrectAnswer: 'Incorrect answer',
    previous: 'Previous',
    clearResponse: 'Clear Response',
    markForReview: (marked, hasNext) => `${marked ? 'Unmark' : 'Mark for Review'}${hasNext ? ' & Next' : ''}`,
    saveNext: 'Save & Next',
    questionNavigation: 'Question navigation',
    candidateAvatar: 'PC',
    candidateName: 'Practice Candidate',
    candidateSession: 'MCAQuest · CBT Simulation',
    paletteTitle: 'Question Palette',
    answeredProgress: (answered, total) => `${answered} / ${total} answered`,
    paletteQuestion: (number, status) => `Question ${number}: ${status}`,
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
    subtitle: (attempted, total, marking) => `Attempted ${attempted} of ${total} · ${marking}`,
    realMarking: examName => `real ${examName} negative marking applied`,
    practiceMarking: 'practice mode — no negative marking',
    verdicts: {
      outstanding: 'Outstanding — rank territory.',
      strong: 'Strong attempt. Sharpen the weak sections.',
      base: 'A base to build on. Drill the red topics.',
      early: 'Early days. Consistency beats intensity.'
    },
    maximumMarks: maximum => `of ${maximum} marks`,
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
    filterCount: (label, count) => `${label} (${count})`,
    empty: 'Nothing in this bucket.',
    historyTitle: 'Attempt history',
    clearHistory: 'Clear history',
    confirmClear: 'Click again to confirm clear',
    historyMeta: (date, accuracy) => `${date} · ${accuracy}% accuracy`,
    historyCleared: 'History cleared'
  }
}
