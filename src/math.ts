// Plain-text math → HTML: stacked fractions, ^ powers, √ radicals.
// Unicode super/subscripts (x², log₃5, cosec⁻¹) already render correctly and pass through.
// Conservative by design: prose slashes (POP3/IMAP, and/or, URLs, km/h) are never touched.

const SUPSUB = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿᵐˣʸⁱ₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜᵣᵤᵥ'
const GREEK = 'πθϕφαβγδλμσωΔΣΩ'
const TOKEN = `[A-Za-z0-9.${GREEK}${SUPSUB}]+`
const PAREN = `\\((?:[^()]|\\([^()]*\\))*\\)`
const OP = `(?:${PAREN}|${TOKEN})`
const FRAC = new RegExp(`^(${OP})\\s*/\\s*(${OP})`)
const POW = new RegExp(`^\\^(${OP})`)
const SQRT_FN = /^sqrt\s*(\((?:[^()]|\([^()]*\))*\))/
const SQRT_SYM = new RegExp(`^√\\s*((?:${PAREN})|${TOKEN})?`)

// Letters that plausibly name variables; excludes e/o so prose words (the, or, com…) fail.
const VARS = new Set('abcdfghijklmnpqrstuvwxyz'.split(''))
const FN_VAR = /^(sin|cos|tan|cot|sec|cosec|csc|log|ln)[a-z]{1,2}$/
const UNITS_L = new Set(['m', 'km', 'cm', 'mm', 'kg', 'g', 'L', 'mL'])
const UNITS_R = new Set(['s', 'h', 'min', 'sec', 'hr'])
// Prose words that must never become a fraction operand ("22/day", "(good)/mal").
const PROSE_R = new Set(['day', 'days', 'year', 'years', 'hour', 'hours', 'week', 'weeks', 'month', 'months', 'night', 'morning', 'evening', 'person', 'people', 'man', 'men', 'women', 'woman', 'boy', 'girl', 'student', 'students', 'candidate', 'candidates', 'mal', 'dys'])
const PROSE_L2 = new Set(['in', 'at', 'on', 'of', 'to', 'by', 'or', 'an', 'as', 'is', 'it', 'be', 'do', 'go', 'no', 'so', 'up', 'we', 'he', 'my', 'me'])

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function operandOk(op: string): boolean {
  if (op.startsWith('(')) return true
  const bare = op.replace(new RegExp(`[${SUPSUB}]`, 'g'), '')
  if (/[A-Za-z]+\d/.test(bare)) return false // POP3, IMAP4…
  for (const run of bare.match(/[A-Za-z]+/g) || []) {
    if (run.length === 1) continue
    if (FN_VAR.test(run.toLowerCase())) continue
    if (run.length > 3 || ![...run].every(c => VARS.has(c))) return false
  }
  return true
}

function fractionOk(l: string, r: string, text: string, i: number): boolean {
  const prev = i > 0 ? text[i - 1] : ''
  // A fraction must start at a token boundary. A preceding token character means the
  // scanner is retrying mid-word after a rejected operand ("protein in/80" → "n/80").
  if (prev && (/[A-Za-z0-9.]/.test(prev) || SUPSUB.includes(prev) || GREEK.includes(prev))) return false
  if (!operandOk(l) || !operandOk(r)) return false
  if (UNITS_L.has(l) && UNITS_R.has(r)) return false
  if (PROSE_R.has(r)) return false
  if (PROSE_L2.has(l) && (prev === '' || /\s/.test(prev))) return false
  const single = (s: string) => /^[A-Za-zπθϕ]$/.test(s)
  if (single(l) && single(r)) return true
  const strip = (s: string) => s.replace(new RegExp(`[${SUPSUB}]`, 'g'), '')
  // Multi-letter operands need a digit, parenthesis or super/subscript somewhere as math evidence.
  return /[0-9()]/.test(l + r) || strip(l) !== l || strip(r) !== r || /[πθϕφαβγδλμσωΔΣΩ]/.test(l + r)
}

const stripParens = (s: string) => (s.startsWith('(') && s.endsWith(')') ? s.slice(1, -1) : s)

export function mathHtml(text: string): string {
  let out = ''
  let i = 0
  while (i < text.length) {
    const rest = text.slice(i)

    const sf = rest.match(SQRT_FN)
    if (sf) {
      out += `<span class="msqrt">√<span class="mroot">${mathHtml(stripParens(sf[1]))}</span></span>`
      i += sf[0].length
      continue
    }
    if (rest[0] === '√') {
      const ss = rest.match(SQRT_SYM)!
      if (ss[1]) {
        out += `<span class="msqrt">√<span class="mroot">${mathHtml(stripParens(ss[1]))}</span></span>`
        i += ss[0].length
        continue
      }
    }
    const pw = rest.match(POW)
    if (pw) {
      out += `<sup>${mathHtml(stripParens(pw[1]))}</sup>`
      i += pw[0].length
      continue
    }
    const fr = rest.match(FRAC)
    if (fr && fractionOk(fr[1], fr[2], text, i)) {
      const label = `${fr[1]}/${fr[2]}`
      out += `<span class="mfrac" role="math" aria-label="${esc(label)}"><span class="mnum" aria-hidden="true">${mathHtml(fr[1])}</span><span class="mden" aria-hidden="true">${mathHtml(fr[2])}</span></span>`
      i += fr[0].length
      continue
    }
    out += esc(text[i])
    i++
  }
  return out
}

export const hasMath = (text: string) => mathHtml(text) !== esc(text)

// Apply to text nodes of rendered notes HTML, skipping code, links and diagrams.
export function typesetNotesHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT)
  const targets: Text[] = []
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    if ((node.parentElement as Element).closest('pre, code, a, svg, script, style')) continue
    if (hasMath(node.data)) targets.push(node)
  }
  for (const node of targets) {
    const range = doc.createRange()
    range.selectNode(node)
    node.replaceWith(range.createContextualFragment(mathHtml(node.data)))
  }
  return doc.body.innerHTML
}