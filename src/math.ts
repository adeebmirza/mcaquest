// Plain-text math → HTML: stacked fractions, ^ powers, √ radicals.
// Unicode super/subscripts (x², log₃5, cosec⁻¹) already render correctly and pass through.
// Conservative by design: prose slashes (POP3/IMAP, and/or, URLs, km/h) are never touched.

const SUPSUB = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿᵐˣʸⁱ₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜᵣᵤᵥᵢⱼᵃᵇᵉᵏᵒᵖᵗᵘᵛᵀʰʳᵦ'
const GREEK = 'πθϕφαβγδλμσωΔΣΩ'
const TOKEN = `[A-Za-z0-9.′${GREEK}${SUPSUB}]+`
const PAREN = `\\((?:[^()]|\\([^()]*\\))*\\)`
const FN = '(?:sin|cos|tan|cot|sec|cosec|csc|log|ln)'
// Function applications bind as one operand: sin(x), sin x, cos 2α.
const FN_CALL = `${FN}\\s*${PAREN}`
const FN_ARG = `${FN}\\s+${TOKEN}°?`
// Implicit product / function call: n(n+1), sin(2ⁿθ), 2(ax₁+by₁+c).
// Not big-O/Θ/Ω notation, and not integral bounds (₀²(…)) glued to the integrand.
const MUL = `(?![OΘΩo]\\()(?=[A-Za-z0-9${GREEK}])${TOKEN}${PAREN}[${SUPSUB}]*`
const RAD = `√(?:${PAREN}|${TOKEN})`
const OP = `(?:(?:${PAREN}[${SUPSUB}]*)+|${FN_CALL}|${FN_ARG}|${MUL}|${RAD}|${TOKEN})`
const FRAC = new RegExp(`^(${OP})\\s*/\\s*(${OP})`)
// d/dx is an operator: in d/dx(cos x) the (cos x) is its argument, not part of the denominator.
const FRAC_D = new RegExp(`^(${OP})\\s*/\\s*(${TOKEN})`)
const POW = new RegExp(`^\\^(${OP})`)
const SQRT_FN = /^sqrt\s*(\((?:[^()]|\([^()]*\))*\))/
const SQRT_SYM = new RegExp(`^√\\s*((?:${PAREN})|${TOKEN})?`)

// Letters that plausibly name variables; excludes e/o so prose words (the, or, com…) fail.
const VARS = new Set('abcdfghijklmnpqrstuvwxyz'.split(''))
const FN_VAR = /^(sin|cos|tan|cot|sec|cosec|csc|log|ln)[a-z]{1,2}$/
const UNITS_L = new Set(['m', 'km', 'cm', 'mm', 'kg', 'g', 'L', 'mL'])
const UNITS_R = new Set(['s', 'h', 'min', 'sec', 'hr'])
// Prose words that must never become a fraction operand ("22/day", "(good)/mal", "(place)/in").
const PROSE_R = new Set(['day', 'days', 'year', 'years', 'hour', 'hours', 'week', 'weeks', 'month', 'months', 'night', 'morning', 'evening', 'person', 'people', 'man', 'men', 'women', 'woman', 'boy', 'girl', 'student', 'students', 'candidate', 'candidates', 'mal', 'dys', 'in', 'at', 'on', 'of', 'to', 'by', 'or', 'an', 'as', 'is', 'it', 'be', 'do', 'go', 'no', 'so', 'up', 'we', 'he', 'my', 'me'])
const PROSE_L2 = new Set(['in', 'at', 'on', 'of', 'to', 'by', 'or', 'an', 'as', 'is', 'it', 'be', 'do', 'go', 'no', 'so', 'up', 'we', 'he', 'my', 'me'])

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const stripSup = (s: string) => s.replace(new RegExp(`[${SUPSUB}]`, 'g'), '')

function operandOk(op: string): boolean {
  if (op.startsWith('(')) return true
  const bare = stripSup(op)
  if (!bare) return false // orphan super/subscript: ")²/2", "T₍ₙ/₂₎"
  if (/[A-Za-z]+\d/.test(bare)) return false // POP3, IMAP4…
  if (/^\d+(st|nd|rd|th)$/i.test(bare)) return false // ordinals: 1st/2nd, 2nd/3rd
  for (const run of bare.match(/[A-Za-z]+/g) || []) {
    if (run.length === 1) continue
    if (/^(sin|cos|tan|cot|sec|cosec|csc|log|ln)$/i.test(run)) continue
    if (FN_VAR.test(run.toLowerCase())) continue
    if (run.length > 3 || ![...run].every(c => VARS.has(c))) return false
  }
  return true
}

function fractionOk(l: string, r: string, text: string, i: number): boolean {
  const prev = i > 0 ? text[i - 1] : ''
  // A fraction must start at a token boundary. A preceding token character means the
  // scanner is retrying mid-word after a rejected operand ("protein in/80" → "n/80").
  if (prev && (/[A-Za-z0-9.′]/.test(prev) || GREEK.includes(prev))) return false
  // Integral bounds (∫₀²) precede a parenthesized integrand fraction; mid-token retries never start with '('.
  if (prev && SUPSUB.includes(prev) && !l.startsWith('(')) return false
  if (prev === '/') return false // chained slashes are lists (C/C′/0/1), not stacked fractions
  if (!operandOk(l) || !operandOk(r)) return false
  // Bare function names are prose enumerations (sin/cos 2π, sec⁻¹/cosec⁻¹) — unless the
  // other side is parenthesized, which is real shorthand: sinⁿ/(sinⁿ+cosⁿ).
  const bareFn = (s: string) => /^(sin|cos|tan|cot|sec|cosec|csc|log|ln)$/i.test(stripSup(s))
  if ((bareFn(l) && !r.startsWith('(')) || (bareFn(r) && !l.startsWith('('))) return false
  if (UNITS_L.has(stripSup(l)) && UNITS_R.has(stripSup(r))) return false
  if (PROSE_R.has(r)) return false
  // Rates (₹60/kg) have quantity numerators; "1/m" is a reciprocal slope, not a rate.
  if (/^(?:\d{2,}|\d+\.\d+)$/.test(l) && UNITS_L.has(stripSup(r))) return false
  // "at/(a−t)" is the product a·t over (a−t); a parenthesized denominator is never prose.
  if (PROSE_L2.has(l) && !r.startsWith('(') && (prev === '' || /\s/.test(prev))) return false
  const single = (s: string) => /^[a-zπθϕ]$/.test(s)
  const upper = (s: string) => /^[A-Z]$/.test(s)
  if (single(l) && single(r)) return true
  // Mixed-case pairs are variables over constants (C/x, H/d, x/T); both-uppercase stays prose (I/O, A/B).
  if ((single(l) && upper(r)) || (upper(l) && single(r))) return true
  const deriv = (s: string) => /^d[a-zA-Z]?$/.test(s)
  if ((deriv(l) && (deriv(r) || single(r))) || (deriv(r) && single(l))) return true
  // A function applied to an argument is math evidence by itself (sin x/x, 1/cos θ).
  const fnApp = (s: string) => /^(sin|cos|tan|cot|sec|cosec|csc|log|ln)[\s(]/.test(s)
  // "sin 5π/6" means sin(5π/6): a constant-argument function is not a numerator over a plain token.
  const fnArg = l.match(/^(?:sin|cos|tan|cot|sec|cosec|csc|log|ln)\s+(.+)$/)
  if (fnArg && !/[a-zA-Zαβγδθϕλμσω]/.test(fnArg[1]) && !fnApp(r) && !r.startsWith('(')) return false
  if (fnApp(l) || fnApp(r)) return true
  // Multi-letter operands need a digit, parenthesis or super/subscript somewhere as math evidence.
  return /[0-9()]/.test(l + r) || stripSup(l) !== l || stripSup(r) !== r || /[πθϕφαβγδλμσωΔΣΩ]/.test(l + r)
}

const stripParens = (s: string) => (s.startsWith('(') && s.endsWith(')') ? s.slice(1, -1) : s)

export function mathHtml(text: string): string {
  let out = ''
  let i = 0
  while (i < text.length) {
    const rest = text.slice(i)

    // Fractions first so √- and product-numerators bind into the fraction (√3/(cos 10°)).
    let fr = rest.match(FRAC)
    if (fr && /^d[ⁿ²³]*$/.test(fr[1]) && /^[A-Za-z0-9]/.test(fr[2]) && fr[2].includes('(')) fr = rest.match(FRAC_D)
    // n/2(2a+(n−1)d) is (n/2)·(…): a numeric denominator does not absorb the product.
    if (fr && /^\d/.test(fr[2]) && fr[2].includes('(')) fr = rest.match(FRAC_D)
    if (fr) {
      // Sentence punctuation must not glue to the denominator ("tan φ = b/a.").
      const right = fr[2].replace(/\.+$/, '')
      if (right && fractionOk(fr[1], right, text, i)) {
        const label = `${fr[1]}/${right}`
        out += `<span class="mfrac" role="math" aria-label="${esc(label)}"><span class="mnum" aria-hidden="true">${mathHtml(fr[1])}</span><span class="mden" aria-hidden="true">${mathHtml(right)}</span></span>`
        i += fr[0].length - (fr[2].length - right.length)
        continue
      }
    }
    const sf = rest.match(SQRT_FN)
    if (sf) {
      out += `<span class="msqrt">√<span class="mroot">${mathHtml(stripParens(sf[1]))}</span></span>`
      i += sf[0].length
      continue
    }
    if (rest[0] === '√') {
      const ss = rest.match(SQRT_SYM)!
      const operand = ss[1]?.replace(/\.+$/, '')
      if (operand) {
        out += `<span class="msqrt">√<span class="mroot">${mathHtml(stripParens(operand))}</span></span>`
        i += ss[0].length - (ss[1].length - operand.length)
        continue
      }
    }
    const pw = rest.match(POW)
    if (pw) {
      const operand = pw[1].replace(/\.+$/, '')
      if (operand) {
        out += `<sup>${mathHtml(stripParens(operand))}</sup>`
        i += pw[0].length - (pw[1].length - operand.length)
        continue
      }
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