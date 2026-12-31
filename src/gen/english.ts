import { SYNONYMS, ANTONYMS, IDIOMS, ONE_WORD, SPELLING, FILL_BLANKS, ERROR_SPOTTING, SENTENCE_IMPROVEMENT, PASSAGES, PARAJUMBLES } from '../data/englishBank.ts'
import { mulberry32, shuffle, mcq } from './utils.ts'
import type { GeneratedQuestion, RNG } from '../types.ts'

const mk = (rng: RNG, q: string, correct: string, wrongs: string[], sol: string, extra: Partial<GeneratedQuestion> = {}): GeneratedQuestion => ({ ...mcq(rng, q, correct, wrongs, sol), ...extra })

export function buildEnglish(seed = 7): Record<string, GeneratedQuestion[]> {
  const rng = mulberry32(seed)
  const bank: Record<string, GeneratedQuestion[]> = {}

  bank['synonyms'] = SYNONYMS.flatMap(([w, a, wr, gloss]) => [
    mk(rng, `Choose the word closest in meaning to ${w.toUpperCase()}.`, a, wr, `${w} means "${gloss}" — ${a.toLowerCase()}.`),
    mk(rng, `Which word means "${gloss}"?`, w, wr, `${w} means "${gloss}".`)
  ])

  bank['antonyms'] = ANTONYMS.flatMap(([w, a, wr, gloss], i) => {
    const otherAnswers = [...new Set(ANTONYMS.filter((_, j) => j !== i).map(r => r[1]))]
    const revWrongs = shuffle(rng, otherAnswers).filter(x => x !== w).slice(0, 3)
    return [
      mk(rng, `Choose the word opposite in meaning to ${w.toUpperCase()}.`, a, wr, `${w} means "${gloss}"; its opposite is ${a.toLowerCase()}.`),
      mk(rng, `Choose the word opposite in meaning to ${a.toUpperCase()}.`, w, revWrongs, `${a} is the opposite of ${w} ("${gloss}").`)
    ]
  })

  bank['idioms'] = IDIOMS.map(([id, mean, wr]) =>
    mk(rng, `What does the idiom "${id}" mean?`, mean, wr, `"${id}" means: ${mean.toLowerCase()}.`))

  bank['one-word'] = ONE_WORD.map(([ph, w, wr, gloss]) =>
    mk(rng, `One word substitution: "${ph}"`, w, wr, gloss || `${w} is the standard one-word substitution.`))

  bank['spelling'] = SPELLING.map(([w, wr, note]) =>
    mk(rng, 'Which of the following words is correctly spelled?', w, wr, `Correct: ${w} (${note}).`))

  bank['fill-blanks'] = FILL_BLANKS.map(([q, a, wr, sol]) => mk(rng, `Fill in the blank: ${q}`, a, wr, sol))

  bank['error-spotting'] = ERROR_SPOTTING.map(([a, b, c, label, sol]) =>
    mk(rng, `Identify the part containing an error:\n(A) ${a}\n(B) ${b}\n(C) ${c}\n(D) No error`,
      `Part ${label}`, ['Part A', 'Part B', 'Part C', 'No error'].filter(x => x !== `Part ${label}`), sol))

  bank['sentence-improvement'] = SENTENCE_IMPROVEMENT.map(([s, a, wr, sol]) =>
    mk(rng, `Choose the best replacement for the flawed part of the sentence:\n"${s}"`, a, wr.filter(x => x !== a), sol))

  bank['comprehension'] = PASSAGES.flatMap(p =>
    p.qs.map(([q, a, wr, sol]) =>
      mk(rng, q, a, wr, sol, { passage: { id: p.id, title: p.title, text: p.text } })))

  bank['parajumbles'] = PARAJUMBLES.map(([p, q, r, s, order, wrongs, sol]) =>
    mk(rng, `Arrange the sentences into a coherent paragraph:\nP: ${p}\nQ: ${q}\nR: ${r}\nS: ${s}`,
      order, wrongs, sol, { difficulty: 'Hard' }))

  return bank
}