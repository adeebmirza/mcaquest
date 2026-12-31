import type { RNG, Generator, CuratedBank } from '../types.ts'
// CUET PG SCQP09 — Data Structures & Algorithms.
// Parametric generators + curated theory bank. Plain ESM; imports only ./utils.js.
import { ri, pick, chance, shuffle, mcq, near, frac, fmt, sup, gcd } from './utils.ts'

const LET = 'ABCDEFGHJKLMNP'
const uniqNums = (rng: RNG, n: number, lo: number, hi: number): number[] => {
  const s = new Set<number>()
  let guard = 0
  while (s.size < n && guard++ < 600) s.add(ri(rng, lo, hi))
  return [...s]
}
const letters = (rng: RNG, n: number) => shuffle(rng, LET.split('')).slice(0, n)
const joinA = (a: (string | number)[]) => a.join(', ')
// Pick 3 distinct distractors different from correct; null if impossible.
const cand3 = (correct: string | number, cands: (string | number)[]): string[] | null => {
  const out: string[] = []
  for (const c of cands) {
    const s = String(c)
    if (s !== String(correct) && !out.includes(s)) out.push(s)
  }
  return out.length >= 3 ? out.slice(0, 3) : null
}
// Random binary tree over node indices 0..k-1 (root 0). Each node {l, r} (-1 = none).
type TreeNode = { l: number; r: number }
const randTree = (rng: RNG, k: number): TreeNode[] => {
  const t: TreeNode[] = [{ l: -1, r: -1 }]
  for (let i = 1; i < k; i++) {
    const open = t.map((n, j) => (n.l < 0 || n.r < 0) ? j : -1).filter(j => j >= 0)
    const p = pick(rng, open)
    t.push({ l: -1, r: -1 })
    if (t[p].l < 0 && (t[p].r < 0 || chance(rng, 0.5))) t[p].l = i
    else t[p].r = i
  }
  return t
}
const walkIdx = (t: TreeNode[], i: number, mode: string, lab: string[], out: string[]): void => {
  if (i < 0) return
  if (mode === 'pre') out.push(lab[i])
  walkIdx(t, t[i].l, mode, lab, out)
  if (mode === 'in') out.push(lab[i])
  walkIdx(t, t[i].r, mode, lab, out)
  if (mode === 'post') out.push(lab[i])
}
const levelIdx = (t: TreeNode[], lab: string[]): string[] => {
  const out: string[] = [], q = [0]
  while (q.length) {
    const i = q.shift()!
    out.push(lab[i])
    if (t[i].l >= 0) q.push(t[i].l)
    if (t[i].r >= 0) q.push(t[i].r)
  }
  return out
}
// Expression trees: leaves carry `val` (string or number), internal nodes `op`.
type Expr =
  | { val: string | number; op?: undefined; l?: undefined; r?: undefined }
  | { val?: undefined; op: string; l: Expr; r: Expr }
const buildExpr = (rng: RNG, leaves: (string | number)[], ops: string[]): Expr => {
  let idx = 0
  const rec = (k: number): Expr => {
    if (k === 1) return { val: leaves[idx++] }
    const kl = ri(rng, 1, k - 1)
    return { op: pick(rng, ops), l: rec(kl), r: rec(k - kl) }
  }
  return rec(leaves.length)
}
const exInfix = (e: Expr): string => e.val !== undefined ? String(e.val) : `(${exInfix(e.l)} ${e.op} ${exInfix(e.r)})`
const exPost = (e: Expr): string[] => e.val !== undefined ? [String(e.val)] : [...exPost(e.l), ...exPost(e.r), e.op]
const exPre = (e: Expr): string[] => e.val !== undefined ? [String(e.val)] : [e.op, ...exPre(e.l), ...exPre(e.r)]
const exEval = (e: Expr): number => {
  if (e.val !== undefined) return Number(e.val)
  const a = exEval(e.l), b = exEval(e.r)
  return e.op === '+' ? a + b : e.op === '-' ? a - b : a * b
}
// Simple undirected graphs on vertices 1..n.
const genGraph = (rng: RNG, n: number, p: number, connected: boolean): number[][] => {
  const set = new Set<string>()
  const add = (u: number, v: number) => set.add(u < v ? `${u}-${v}` : `${v}-${u}`)
  if (connected) for (let v = 2; v <= n; v++) add(v, ri(rng, 1, v - 1))
  for (let u = 1; u <= n; u++) for (let v = u + 1; v <= n; v++) if (chance(rng, p)) add(u, v)
  return [...set].map(s => s.split('-').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1])
}
const adjOf = (n: number, edges: number[][]): number[][] => {
  const adj = Array.from({ length: n + 1 }, (): number[] => [])
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u) }
  for (const a of adj) a.sort((x, y) => x - y)
  return adj
}
const bfsOrder = (adj: number[][], s: number): number[] => {
  const seen = new Set([s]), q = [s], out: number[] = []
  while (q.length) {
    const u = q.shift()!; out.push(u)
    for (const v of adj[u]) if (!seen.has(v)) { seen.add(v); q.push(v) }
  }
  return out
}
const dfsOrder = (adj: number[][], s: number): number[] => {
  const seen = new Set<number>(), out: number[] = []
  const go = (u: number): void => { seen.add(u); out.push(u); for (const v of adj[u]) if (!seen.has(v)) go(v) }
  go(s)
  return out
}
const compCount = (n: number, adj: number[][]): number => {
  const seen = new Set<number>(); let c = 0
  for (let s = 1; s <= n; s++) if (!seen.has(s)) { c++; for (const v of bfsOrder(adj, s)) seen.add(v) }
  return c
}
const edgeStr = (edges: number[][]) => edges.map(([u, v]) => `${u}-${v}`).join(', ')
// BST helpers.
interface BstNode { k: number; l: BstNode | null; r: BstNode | null }
const bstBuild = (keys: number[]): BstNode | null => {
  const ins = (node: BstNode | null, k: number): BstNode => {
    if (!node) return { k, l: null, r: null }
    if (k < node.k) node.l = ins(node.l, k); else node.r = ins(node.r, k)
    return node
  }
  let root: BstNode | null = null
  for (const k of keys) root = ins(root, k)
  return root
}
const bstWalk = (node: BstNode | null, mode: string, out: number[] = []): number[] => {
  if (!node) return out
  if (mode === 'pre') out.push(node.k)
  bstWalk(node.l, mode, out)
  if (mode === 'in') out.push(node.k)
  bstWalk(node.r, mode, out)
  if (mode === 'post') out.push(node.k)
  return out
}
const bstHeight = (node: BstNode | null): number => node ? 1 + Math.max(bstHeight(node.l), bstHeight(node.r)) : -1
const bstSearch = (root: BstNode | null, k: number) => {
  let c = 0, n = root
  while (n) { c++; if (k === n.k) return { c, found: true }; n = k < n.k ? n.l : n.r }
  return { c, found: false }
}
const avlMin = (h: number) => {
  if (h === 0) return 1
  let a = 1, b = 2
  for (let i = 2; i <= h; i++) [a, b] = [b, a + b + 1]
  return b
}
const catalan = (n: number) => { let c = 1; for (let i = 0; i < n; i++) c = c * 2 * (2 * i + 1) / (i + 2); return Math.round(c) }
const inversions = (a: number[]) => {
  let c = 0
  for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) c++
  return c
}
const bubblePass = (a: number[], k: number) => {
  const b = [...a]
  for (let p = 0; p < k; p++) for (let i = 0; i < b.length - 1 - p; i++) if (b[i] > b[i + 1]) [b[i], b[i + 1]] = [b[i + 1], b[i]]
  return b
}
const insertionPass = (a: number[], k: number) => {
  const b = [...a]
  for (let p = 1; p <= k; p++) { const x = b[p]; let i = p - 1; while (i >= 0 && b[i] > x) { b[i + 1] = b[i]; i-- } b[i + 1] = x }
  return b
}
const selectionPass = (a: number[], k: number) => {
  const b = [...a]
  for (let p = 0; p < k; p++) { let m = p; for (let i = p + 1; i < b.length; i++) if (b[i] < b[m]) m = i; [b[p], b[m]] = [b[m], b[p]] }
  return b
}
const lomuto = (a: number[]) => {
  const b = [...a], piv = b[b.length - 1]
  let i = 0
  for (let j = 0; j < b.length - 1; j++) if (b[j] < piv) { [b[i], b[j]] = [b[j], b[i]]; i++ }
  ;[b[i], b[b.length - 1]] = [b[b.length - 1], b[i]]
  return { arr: b, pos: i }
}
const bsProbes = (arr: number[], target: number) => {
  let lo = 0, hi = arr.length - 1
  const mids: number[] = []
  while (lo <= hi) {
    const m = (lo + hi) >> 1
    mids.push(m)
    if (arr[m] === target) return { mids, found: true }
    if (arr[m] < target) lo = m + 1; else hi = m - 1
  }
  return { mids, found: false }
}
const rotL = (a: number[], k: number) => { const n = a.length, s = ((k % n) + n) % n; return [...a.slice(s), ...a.slice(0, s)] }

// ---------- 1. ARRAYS & MATRICES ----------
const arraysMatrices = (rng: RNG) => {
  const t = ri(rng, 1, 9)
  if (t <= 2) {
    const R = ri(rng, 4, 40), C = ri(rng, 4, 40), w = pick(rng, [1, 2, 4, 8])
    const base = 100 * ri(rng, 10, 90)
    const L1 = pick(rng, [0, 1, -2, 3]), L2 = pick(rng, [0, 1, -3, 2])
    const i = ri(rng, L1, L1 + R - 1), j = ri(rng, L2, L2 + C - 1)
    const row = t === 1
    const off = row ? (i - L1) * C + (j - L2) : (j - L2) * R + (i - L1)
    const oth = row ? (j - L2) * R + (i - L1) : (i - L1) * C + (j - L2)
    const addr = base + off * w
    const wrongs = cand3(addr, [base + oth * w, addr + w, addr - w, base + off * (w + 1)])
    if (!wrongs) return null
    return mcq(rng, `An array A[${L1}..${L1 + R - 1}, ${L2}..${L2 + C - 1}] is stored in ${row ? 'row' : 'column'}-major order with base address ${base} and ${w} byte${w > 1 ? 's' : ''} per element. The address of A[${i}, ${j}] is:`,
      addr, wrongs,
      `${row ? 'Row' : 'Column'}-major: offset = ${row ? `(${i}−(${L1}))×${C} + (${j}−(${L2}))` : `(${j}−(${L2}))×${R} + (${i}−(${L1}))`} = ${off} elements. Address = ${base} + ${off}×${w} = ${addr}.`,
      pick(rng, ['Medium', 'Medium', 'Hard']))
  }
  if (t === 3) {
    const R = ri(rng, 3, 5), C = ri(rng, 3, 5), k = ri(rng, 2, 5)
    const cells = uniqNums(rng, k, 0, R * C - 1)
    const vals = cells.map(() => ri(rng, 1, 9))
    const M = Array.from({ length: R }, () => Array(C).fill(0))
    cells.forEach((c, ix) => { M[Math.floor(c / C)][c % C] = vals[ix] })
    const trip = cells.map((c, ix) => [Math.floor(c / C) + 1, (c % C) + 1, vals[ix]]).sort((a, b) => a[0] - b[0] || a[1] - b[1])
    const fmtT = (h: number[], ts: number[][]) => `(${h.join(',')}) ` + ts.map(x => `(${x.join(',')})`).join(' ')
    const correct = fmtT([R, C, k], trip)
    const trans = trip.map(([r, c, v]) => [c, r, v]).sort((a, b) => a[0] - b[0] || a[1] - b[1])
    const badVal = trip.map((x, ix) => ix === 0 ? [x[0], x[1], x[2] + 1] : x)
    const wrongs = cand3(correct, [fmtT([C, R, k], trans), fmtT([R, C, k + 1], trip), fmtT([R, C, k], badVal)])
    if (!wrongs) return null
    return mcq(rng, `Sparse matrix M (${R}×${C}, 1-based indices) has rows: ${M.map(r => '[' + r.join(' ') + ']').join('; ')}. Its triple representation (header row, columns, non-zeros, then one triple per non-zero in row-major order) is:`,
      correct, wrongs,
      `Header = (${R},${C},${k}). Non-zeros in row-major order: ${trip.map(x => `(${x.join(',')})`).join(' ')}. Transposing would swap each triple's row and column.`, 'Hard')
  }
  if (t === 4) {
    const n = ri(rng, 5, 9), a = uniqNums(rng, n, 10, 99), k = ri(rng, 1, n - 1)
    const correct = joinA(rotL(a, k))
    const wrongs = cand3(correct, [joinA(rotL(a, k + 1)), joinA(rotL(a, k - 1)), joinA(rotL(a, -k)), joinA([...a].reverse())])
    if (!wrongs) return null
    return mcq(rng, `Array [${joinA(a)}] is rotated LEFT by ${k} position${k > 1 ? 's' : ''}. The resulting array is:`,
      correct, wrongs,
      `Left rotation by ${k}: move the first ${k} elements to the end → [${correct}].`, 'Easy')
  }
  if (t === 5) {
    const n = ri(rng, 6, 80), k = ri(rng, 1, n - 1), ans = gcd(n, k)
    return mcq(rng, `The juggling (cyclic-replacement) algorithm rotates an array of n = ${n} elements left by k = ${k} positions. How many disjoint cycles does it process?`,
      ans, near(rng, ans, 4),
      `The juggling algorithm moves elements in gcd(n, k) cycles, each of length n/gcd(n,k). gcd(${n}, ${k}) = ${ans}.`)
  }
  if (t === 6) {
    const n = ri(rng, 6, 60), k = ri(rng, 1, n - 1)
    const ans = Math.floor(k / 2) + Math.floor((n - k) / 2) + Math.floor(n / 2)
    return mcq(rng, `An array of ${n} elements is rotated left by ${k} positions using three reversals: reverse the first ${k}, reverse the remaining ${n - k}, then reverse the whole array. How many element swaps are performed in total?`,
      ans, near(rng, ans, 5),
      `Reversing m elements takes ⌊m/2⌋ swaps: ⌊${k}/2⌋ + ⌊${n - k}/2⌋ + ⌊${n}/2⌋ = ${Math.floor(k / 2)} + ${Math.floor((n - k) / 2)} + ${Math.floor(n / 2)} = ${ans}.`, 'Hard')
  }
  if (t === 7) {
    const n = ri(rng, 4, 14)
    const word = Array.from({ length: n }, () => pick(rng, LET.split(''))).join('')
    const ans = n * (n + 1) / 2
    return mcq(rng, `How many non-empty substrings (contiguous, counted by position) does the string "${word}" of length ${n} have?`,
      ans, [n * (n - 1) / 2, ans + 1, 2 ** n - 1],
      `A substring is fixed by its start and end: n(n+1)/2 = ${n}×${n + 1}/2 = ${ans}. (2ⁿ−1 would count subsequences.)`)
  }
  if (t === 8) {
    const n = ri(rng, 5, 200), ans = Math.floor(n / 2)
    return mcq(rng, `Reversing an array of ${n} elements in place by swapping symmetric pairs requires how many swaps?`,
      ans, near(rng, ans, 6),
      `Swap a[i] with a[n−1−i] for i < n/2 → ⌊${n}/2⌋ = ${ans} swaps${n % 2 ? '; the middle element stays' : ''}.`, 'Easy')
  }
  const l1 = ri(rng, -3, 5), l2 = ri(rng, -4, 4)
  const R = ri(rng, 3, 30), C = ri(rng, 3, 30)
  const ans = R * C
  return mcq(rng, `How many elements does the 2-D array A[${l1}..${l1 + R - 1}, ${l2}..${l2 + C - 1}] contain?`,
    ans, near(rng, ans, 20),
    `Rows = ${l1 + R - 1}−(${l1})+1 = ${R}; columns = ${C}. Total = ${R}×${C} = ${ans}.`, 'Easy')
}
// ---------- 2. STACKS & QUEUES ----------
const stackTrace = (rng: RNG) => {
  const ops: string[] = [], st: number[] = [], pops: number[] = []
  let maxSz = 0
  const len = ri(rng, 8, 14)
  for (let s = 0; s < len; s++) {
    if (st.length === 0 || chance(rng, 0.55)) {
      const v = ri(rng, 1, 99)
      ops.push(`push(${v})`); st.push(v); maxSz = Math.max(maxSz, st.length)
    } else { ops.push('pop()'); pops.push(st.pop()!) }
  }
  return { ops, st, pops, maxSz }
}
const stacksQueues = (rng: RNG) => {
  const t = ri(rng, 1, 9)
  if (t <= 2) {
    const { ops, st, pops, maxSz } = stackTrace(rng)
    if (t === 1) {
      if (pops.length < 2) return null
      const correct = joinA(pops)
      const wrongs = cand3(correct, [joinA([...pops].reverse()), joinA([...pops].sort((a, b) => a - b)), joinA([...st].reverse()), joinA(st)])
      if (!wrongs) return null
      return mcq(rng, `An initially empty stack executes: ${ops.join(', ')}. The sequence of values returned by the pop() operations is:`,
        correct, wrongs, `LIFO trace: ${ops.join(' → ')} yields pops ${correct}.`)
    }
    if (st.length < 2) return null
    const correct = joinA(st)
    const wrongs = cand3(correct, [joinA([...st].reverse()), joinA([...st].sort((a, b) => a - b)), joinA(pops), joinA([...pops].reverse())])
    if (!wrongs) return null
    return mcq(rng, `An initially empty stack executes: ${ops.join(', ')}. The final stack contents (bottom → top) are:`,
      correct, wrongs, `Simulating LIFO leaves [${correct}] with ${st[st.length - 1]} on top; max size reached was ${maxSz}.`)
  }
  if (t === 3) {
    const nL = ri(rng, 3, 4)
    const vals = letters(rng, nL)
    const e = buildExpr(rng, vals, ['+', '-', '*', '/'])
    const post = exPost(e).join(' '), pre = exPre(e).join(' ')
    const infix = exInfix(e)
    const askPost = chance(rng, 0.6)
    const correct = askPost ? post : pre
    const wrongs = cand3(correct, [askPost ? pre : post, exPost(e).reverse().join(' '), exPre(e).reverse().join(' '), infix.replace(/[()]/g, '')])
    if (!wrongs) return null
    return mcq(rng, `The ${askPost ? 'postfix' : 'prefix'} form of the infix expression ${infix} is:`,
      correct, wrongs,
      `Expression tree: operands ${vals.join(',')}; operators applied bottom-up. Postorder → ${post}; preorder → ${pre}.`, 'Hard')
  }
  if (t === 4) {
    const len = ri(rng, 6, 16)
    const s = Array.from({ length: len }, () => chance(rng, 0.5) ? '(' : ')').join('')
    let open = 0, need = 0
    for (const c of s) { if (c === '(') open++; else if (open > 0) open--; else need++ }
    const ans = need + open
    return mcq(rng, `What is the minimum number of parentheses that must be inserted to make "${s}" balanced?`,
      ans, near(rng, ans, 3),
      `Scan left to right: ${need} unmatched ')' need a '(' before them; ${open} unmatched '(' need a ')' after them. Total insertions = ${need} + ${open} = ${ans}.`)
  }
  if (t === 5) {
    const n = ri(rng, 3, 7)
    let s = '', depth = 0, maxD = 0, used = 0
    while (s.length < 2 * n) {
      if (used < n && (depth === 0 || chance(rng, 0.55))) { s += '('; depth++; used++; maxD = Math.max(maxD, depth) }
      else { s += ')'; depth-- }
    }
    return mcq(rng, `The maximum nesting depth of the balanced parenthesis string "${s}" is:`,
      maxD, near(rng, maxD, 3),
      `Push on '(', pop on ')'; the largest stack size during the scan is ${maxD}.`, 'Easy')
  }
  if (t === 6) {
    const m = ri(rng, 5, 9), ops = []
    let front = 0, rear = -1, count = 0
    const len = ri(rng, 7, 12)
    for (let s = 0; s < len; s++) {
      if (count === 0 || (count < m && chance(rng, 0.6))) {
        const v = ri(rng, 10, 99)
        ops.push(`enqueue(${v})`); rear = (rear + 1) % m; count++
      } else { ops.push('dequeue()'); front = (front + 1) % m; count-- }
    }
    const wrongs = [(rear + 1) % m, (rear + m - 1) % m, (rear + 2) % m]
    return mcq(rng, `A circular queue of capacity ${m} uses slots 0..${m - 1} (rear starts at −1, front at 0; enqueue: rear = (rear+1) mod ${m}). After: ${ops.join(', ')}, the rear index is:`,
      rear, wrongs,
      `Simulate with wrap-around: rear ends at ${rear}, front at ${front}, ${count} element(s) stored.`, 'Hard')
  }
  if (t === 7) {
    const vals = uniqNums(rng, ri(rng, 5, 8), 10, 99)
    const ops: string[] = [], del: number[] = [], heap: number[] = []
    let vi = 0
    const len = ri(rng, 7, 11)
    for (let s = 0; s < len; s++) {
      if (heap.length === 0 || (vi < vals.length && chance(rng, 0.55))) {
        ops.push(`insert(${vals[vi]})`); heap.push(vals[vi]); vi++
      } else { ops.push('delete-min()'); del.push(Math.min(...heap)); heap.splice(heap.indexOf(Math.min(...heap)), 1) }
    }
    if (del.length < 2) return null
    const correct = joinA(del)
    const wrongs = cand3(correct, [joinA([...del].reverse()), joinA([...del].sort((a, b) => b - a)), joinA(vals.slice(0, vi)), joinA([...del].sort((a, b) => a - b))])
    if (!wrongs) return null
    return mcq(rng, `A min-priority queue (initially empty) executes: ${ops.join(', ')}. The values returned by delete-min(), in order, are:`,
      correct, wrongs, `Each delete-min removes the smallest key present: ${correct}.`)
  }
  if (t === 8) {
    const dq = [], ops = []
    const len = ri(rng, 7, 12)
    for (let s = 0; s < len; s++) {
      const r = rng()
      if (dq.length === 0 || r < 0.55) {
        const v = ri(rng, 10, 99)
        if (chance(rng, 0.5)) { ops.push(`insertFront(${v})`); dq.unshift(v) }
        else { ops.push(`insertRear(${v})`); dq.push(v) }
      } else if (chance(rng, 0.5)) { ops.push('deleteFront()'); dq.shift() }
      else { ops.push('deleteRear()'); dq.pop() }
    }
    if (dq.length < 2) return null
    const correct = joinA(dq)
    const wrongs = cand3(correct, [joinA([...dq].reverse()), joinA([...dq].sort((a, b) => a - b)), joinA([...dq].sort((a, b) => b - a))])
    if (!wrongs) return null
    return mcq(rng, `An initially empty deque executes: ${ops.join(', ')}. The final contents (front → rear) are:`,
      correct, wrongs, `A deque allows insertion/deletion at both ends; simulating gives [${correct}].`)
  }
  const nL = ri(rng, 3, 4)
  const vals = Array.from({ length: nL }, () => ri(rng, 1, 6))
  const e = buildExpr(rng, vals, ['+', '-', '*'])
  const v = exEval(e)
  if (!Number.isInteger(v) || Math.abs(v) > 999) return null
  const post = exPost(e).join(' ')
  return mcq(rng, `Evaluate the postfix expression: ${post}`,
    v, near(rng, v, 8),
    `Scan with a stack: push operands; on an operator pop two (right operand first), apply, push back. Equivalent infix ${exInfix(e)} = ${v}.`, 'Hard')
}

// ---------- 3. LINKED LISTS ----------
const linkedLists = (rng: RNG) => {
  const t = ri(rng, 1, 8)
  if (t === 1) {
    let list = uniqNums(rng, ri(rng,4, 6), 10, 99)
    const init = [...list]
    const ops = []
    const len = ri(rng, 4, 7)
    for (let s = 0; s < len; s++) {
      const r = rng()
      if (r < 0.3) { const v = ri(rng, 10, 99); ops.push(`insert ${v} at front`); list.unshift(v) }
      else if (r < 0.55) { const v = ri(rng, 10, 99); ops.push(`insert ${v} at end`); list.push(v) }
      else if (r < 0.8 && list.length > 0) { const p = ri(rng, 1, list.length); ops.push(`delete node at position ${p}`); list.splice(p - 1, 1) }
      else if (list.length > 0) { const p = ri(rng, 1, list.length), v = ri(rng, 10, 99); ops.push(`insert ${v} at position ${p}`); list.splice(p - 1, 0, v) }
      else { const v = ri(rng, 10, 99); ops.push(`insert ${v} at front`); list.unshift(v) }
    }
    if (list.length < 2) return null
    const correct = joinA(list)
    const wrongs = cand3(correct, [joinA([...list].reverse()), joinA([...list].sort((a, b) => a - b)), joinA(list.slice(1)), joinA(list.slice(0, -1))])
    if (!wrongs) return null
    return mcq(rng, `A singly linked list starts as [${joinA(init)}] and undergoes: ${ops.join('; ')} (positions are 1-based). The final list (head → tail) is:`,
      correct, wrongs, `Apply each operation in order to [${joinA(init)}]; the final sequence is [${correct}] with ${list.length} nodes.`)
  }
  if (t === 2) {
    const n = ri(rng, 3, 999)
    const kind = pick(rng, ['singly linked (non-circular)', 'doubly linked (non-circular)', 'circular singly linked', 'circular doubly linked'])
    const circular = kind.startsWith('circular'), doubly = kind.includes('doubly')
    if (chance(rng, 0.5)) {
      const ans = circular ? 0 : doubly ? 2 : 1
      return mcq(rng, `A ${kind} list with ${n} nodes contains how many NULL links?`,
        ans, near(rng, ans, 3).map(Number).filter(x => x >= 0).concat([n]).slice(0, 3),
        circular ? 'In a circular list every link points to a node — no NULL links.' : doubly ? 'Only head→prev and tail→next are NULL → 2.' : 'Only the last node\'s next is NULL → 1.', 'Easy')
    }
    const ans = doubly ? 2 * n : n
    return mcq(rng, `A ${kind} list with ${n} nodes has how many pointer fields in total across all nodes?`,
      ans, near(rng, ans, 8),
      `${doubly ? 'Each node has prev and next → 2×' + n + ' = ' + ans : 'Each node has one next → ' + ans}.`)
  }
  if (t === 3) {
    const n = ri(rng, 2, 500)
    return mcq(rng, `The standard iterative reversal of a singly linked list of ${n} nodes uses three pointers (prev, curr, next) and executes curr.next = prev once per loop iteration. How many next-pointer reassignments are performed?`,
      n, near(rng, n, 6),
      `The loop visits every node exactly once, rewiring its next → ${n} reassignments. Time O(n), extra space O(1).`)
  }
  if (t <= 5) {
    const n = ri(rng, 5, 12), mu = ri(rng, 0, n - 1)
    const nxt = (i: number) => i < n ? i + 1 : mu + 1
    let slow = 1, fast = 1, steps = 0
    do { slow = nxt(slow); fast = nxt(nxt(fast)); steps++ } while (slow !== fast && steps < 1000)
    const stem = `A linked list has nodes 1 → 2 → … → ${n}, and node ${n}'s next points back to node ${mu + 1} (cycle of length ${n - mu}). Floyd's algorithm starts slow and fast at node 1; each step slow advances 1 node and fast advances 2.`
    if (t === 4) {
      const wrongs = shuffle(rng, Array.from({ length: n }, (_, i) => i + 1).filter(x => x !== slow)).slice(0, 3)
      return mcq(rng, `${stem} At which node do the pointers first meet?`,
        slow, wrongs,
        `Simulating: they meet after ${steps} steps at node ${slow}. (Meeting point is λ−(μ mod λ) steps into the cycle from its start, λ = ${n - mu}, μ = ${mu}.)`, 'Hard')
    }
    return mcq(rng, `${stem} After how many steps do the pointers first meet?`,
      steps, near(rng, steps, 4),
      `Simulate the two pointers: slow visits ${''}one node per step, fast two; they coincide after ${steps} steps at node ${slow}.`, 'Hard')
  }
  if (t === 6) {
    const n = ri(rng, 5, 12), vals = uniqNums(rng, n, 10, 99)
    let slow = 0, fast = 0
    while (fast < n && fast + 1 < n) { slow++; fast += 2 }
    const ans = vals[slow]
    const wrongs = shuffle(rng, vals.filter(v => v !== ans)).slice(0, 3)
    return mcq(rng, `The list [${joinA(vals)}] is scanned with slow and fast pointers (both at the head; slow moves 1 node, fast moves 2 per step; stop when fast reaches the last node or runs past it). Which value does slow point to at the end? (For even length this returns the second middle.)`,
      ans, wrongs,
      `After ${slow} step(s) slow is at position ${slow + 1} (1-based) → ${ans}. This is the standard middle-element technique.`)
  }
  const a = ri(rng, 3, 60), b = ri(rng, 3, 60)
  if (t === 7) {
    const ans = a + b - 1
    return mcq(rng, `Merging two sorted linked lists of sizes ${a} and ${b} into one sorted list: what is the maximum number of key comparisons?`,
      ans, near(rng, ans, 6),
      `Each comparison outputs one node; the last node needs no comparison → worst case ${a}+${b}−1 = ${ans} (occurs when the lists interleave).`)
  }
  const ans = Math.min(a, b)
  return mcq(rng, `Merging two sorted linked lists of sizes ${a} and ${b}: what is the minimum number of key comparisons (best case)?`,
    ans, near(rng, ans, 5),
    `Best case: all elements of the shorter list precede the longer list's first element → min(${a}, ${b}) = ${ans} comparisons, then attach the rest.`, 'Easy')
}

// ---------- 4. TREES ----------
const trees = (rng: RNG) => {
  const t = ri(rng, 1, 9)
  if (t === 1) {
    const n2 = ri(rng, 2, 300)
    return mcq(rng, `A binary tree has ${n2} nodes with exactly two children. How many leaf nodes does it have?`,
      n2 + 1, near(rng, n2 + 1, 6),
      `In any binary tree n0 = n2 + 1 (leaves = two-child nodes + 1) → ${n2} + 1 = ${n2 + 1}.`, 'Easy')
  }
  if (t === 2) {
    const n0 = ri(rng, 2, 150), n1 = ri(rng, 0, 120)
    const n = 2 * n0 - 1 + n1
    return mcq(rng, `A binary tree has ${n} nodes in total, of which ${n0} are leaves. How many nodes have exactly one child?`,
      n1, near(rng, n1, 6),
      `n2 = n0 − 1 = ${n0 - 1}; n1 = n − n0 − n2 = ${n} − ${n0} − ${n0 - 1} = ${n1}.`)
  }
  if (t === 3) {
    const L = ri(rng, 3, 12), ans = 2 ** L - 1
    return mcq(rng, `What is the maximum number of nodes in a binary tree with ${L} levels (root at level 1)?`,
      ans, near(rng, ans, Math.max(4, Math.floor(ans / 6))),
      `Level k holds at most 2^(k−1) nodes; total = 2^${L} − 1 = ${ans} (a perfect tree).`, 'Easy')
  }
  if (t === 4) {
    const n = ri(rng, 5, 4000)
    let L = 1
    while (2 ** L - 1 < n) L++
    return mcq(rng, `What is the minimum possible number of levels in a binary tree with ${n} nodes (root at level 1)?`,
      L, near(rng, L, 2),
      `L levels hold at most 2^L − 1 nodes. 2^${L - 1} − 1 = ${2 ** (L - 1) - 1} < ${n} ≤ ${2 ** L - 1} = 2^${L} − 1 → minimum ${L} levels.`)
  }
  if (t === 5) {
    const k = ri(rng, 5, 7), tr = randTree(rng, k), lab = letters(rng, k)
    const desc = []
    for (let i = 0; i < k; i++) {
      const parts = []
      if (tr[i].l >= 0) parts.push(`left ${lab[tr[i].l]}`)
      if (tr[i].r >= 0) parts.push(`right ${lab[tr[i].r]}`)
      if (parts.length) desc.push(`${lab[i]}: ${parts.join(', ')}`)
    }
    const modes: Record<string, string> = { in: 'inorder', pre: 'preorder', post: 'postorder', level: 'level-order' }
    const mode = pick(rng, ['in', 'pre', 'post', 'level'])
    const get = (m: string): string[] => { if (m === 'level') return levelIdx(tr, lab); const out: string[] = []; walkIdx(tr, 0, m, lab, out); return out }
    const correct = get(mode).join(' ')
    const wrongs = cand3(correct, ['in', 'pre', 'post', 'level'].filter(m => m !== mode).map(m => get(m).join(' ')).concat([get(mode).reverse().join(' ')]))
    if (!wrongs) return null
    return mcq(rng, `A binary tree has root ${lab[0]}. Children — ${desc.join('; ')}. Its ${modes[mode]} traversal is:`,
      correct, wrongs,
      `${modes[mode]}: ${mode === 'in' ? 'left, root, right' : mode === 'pre' ? 'root, left, right' : mode === 'post' ? 'left, right, root' : 'BFS level by level, left to right'} → ${correct}.`, 'Hard')
  }
  if (t === 6) {
    const k = ri(rng, 2, 9), L = 2 ** k
    return mcq(rng, `A perfect (full and complete) binary tree has ${L} leaves. How many nodes does it have in total?`,
      2 * L - 1, near(rng, 2 * L - 1, Math.max(4, L)),
      `A perfect tree with L leaves has L − 1 internal nodes → total 2L − 1 = ${2 * L - 1}.`)
  }
  if (t === 7) {
    const n = ri(rng, 3, 9), ans = catalan(n)
    return mcq(rng, `How many structurally distinct (unlabeled) binary trees can be formed with ${n} nodes?`,
      ans, [catalan(n - 1), catalan(n + 1), 2 ** n],
      `Catalan number C(${n}) = (1/(${n}+1))·C(2${n}, ${n}) = ${ans}. This also counts BSTs on ${n} distinct keys.`, 'Hard')
  }
  if (t === 8) {
    const n = ri(rng, 5, 2000)
    let h = 0
    while (2 ** (h + 1) - 1 < n) h++
    return mcq(rng, `What is the minimum possible height of a binary tree with ${n} nodes, where height = number of edges on the longest root-to-leaf path (single node has height 0)?`,
      h, near(rng, h, 2),
      `Height h holds at most 2^(h+1) − 1 nodes: 2^${h} − 1 = ${2 ** h - 1} < ${n} ≤ ${2 ** (h + 1) - 1} → minimum height ${h} = ⌊log₂ ${n}⌋.`)
  }
  const k = ri(rng, 2, 16), ans = 2 ** (k - 1)
  return mcq(rng, `What is the maximum number of nodes at level ${k} of a binary tree (root at level 1)?`,
    ans, near(rng, ans, Math.max(3, Math.floor(ans / 4))),
    `Level k holds at most 2^(k−1) = 2^${k - 1} = ${ans} nodes.`, 'Easy')
}
// ---------- 5. ADVANCED TREES ----------
const advancedTrees = (rng: RNG) => {
  const t = ri(rng, 1, 8)
  if (t <= 2) {
    const keys = uniqNums(rng, ri(rng,5, 8), 10, 99)
    const root = bstBuild(keys)
    if (t === 1) {
      const pre = bstWalk(root, 'pre'), ino = bstWalk(root, 'in'), post = bstWalk(root, 'post')
      const correct = joinA(pre)
      const wrongs = cand3(correct, [joinA(ino), joinA(keys), joinA(post), joinA([...pre].reverse())])
      if (!wrongs) return null
      return mcq(rng, `Keys ${joinA(keys)} are inserted, in this order, into an initially empty BST. The preorder traversal of the resulting tree is:`,
        correct, wrongs,
        `First key ${keys[0]} becomes the root; smaller keys go left, larger right. Preorder (root, left, right) → ${correct}. Inorder is always sorted: ${joinA(ino)}.`, 'Hard')
    }
    const target = chance(rng, 0.7) ? pick(rng, keys) : ri(rng, 10, 99)
    const { c, found } = bstSearch(root, target)
    return mcq(rng, `Keys ${joinA(keys)} are inserted, in this order, into an initially empty BST. How many key comparisons does a search for ${target} perform (one comparison per node visited, ${found ? 'including the node where it is found' : 'ending at a null link'})?`,
      c, near(rng, c, 3),
      `Search path visits ${c} node(s)${found ? ` and finds ${target} at depth ${c - 1}` : `; ${target} is absent`}. Each visited node costs one comparison.`)
  }
  if (t === 3) {
    const [a, b, c] = uniqNums(rng, 3, 10, 99).sort((x, y) => x - y)
    const cases = [
      { seq: [c, b, a], name: 'LL', fix: 'single right rotation' },
      { seq: [a, b, c], name: 'RR', fix: 'single left rotation' },
      { seq: [c, a, b], name: 'LR', fix: 'left rotation on the left child, then right rotation on the unbalanced node' },
      { seq: [a, c, b], name: 'RL', fix: 'right rotation on the right child, then left rotation on the unbalanced node' }
    ]
    const cs = pick(rng, cases)
    const correct = `${cs.name} — ${cs.fix}`
    const wrongs = cases.filter(x => x !== cs).map(x => `${x.name} — ${x.fix}`)
    return mcq(rng, `Keys ${joinA(cs.seq)} are inserted, in this order, into an initially empty AVL tree. Which imbalance case arises at the first unbalanced node, and which rotation repairs it?`,
      correct, wrongs,
      `Inserting ${joinA(cs.seq)} makes the root's ${cs.name[0] === 'L' ? 'left' : 'right'} subtree heavier by 2; the heavy path goes ${cs.name[0] === 'L' ? 'left' : 'right'} then ${cs.name[1] === 'L' ? 'left' : 'right'} → ${cs.name} case: ${cs.fix}. After rotation ${b} is the subtree root.`, 'Hard')
  }
  if (t === 4) {
    const h = ri(rng, 2, 14)
    if (chance(rng, 0.6)) {
      const ans = avlMin(h)
      return mcq(rng, `What is the minimum number of nodes in an AVL tree of height ${h} (height = edges on longest root-to-leaf path; a single node has height 0)?`,
        ans, near(rng, ans, Math.max(3, Math.floor(ans / 5))),
        `N(h) = N(h−1) + N(h−2) + 1 with N(0)=1, N(1)=2 → N(${h}) = ${ans}.`, 'Hard')
    }
    const ans = 2 ** (h + 1) - 1
    return mcq(rng, `What is the maximum number of nodes in an AVL tree of height ${h} (single node has height 0)?`,
      ans, near(rng, ans, Math.max(4, Math.floor(ans / 6))),
      `A perfect tree is AVL-valid: 2^(h+1) − 1 = 2^${h + 1} − 1 = ${ans}.`, 'Easy')
  }
  if (t <= 6) {
    const m = ri(rng, 3, 64)
    const half = Math.ceil(m / 2)
    const isBPlus = t === 6
    const what = pick(rng, ['maxkeys', 'minkeys', 'minchild', 'maxchild'])
    const ans = what === 'maxkeys' ? m - 1 : what === 'minkeys' ? half - 1 : what === 'minchild' ? half : m
    const label = what === 'maxkeys' ? 'maximum number of keys in a node' : what === 'minkeys' ? 'minimum number of keys in a non-root node' : what === 'minchild' ? 'minimum number of children of a non-root internal node' : 'maximum number of children of a node'
    const wrongs = cand3(ans, [m, m - 2, half, Math.floor(m / 2) - 1, m + 1, half + 1])
    if (!wrongs) return null
    return mcq(rng, `In a ${isBPlus ? 'B+' : 'B'}-tree of order ${m} (order = maximum number of children of a node), what is the ${label}?`,
      ans, wrongs,
      `Order m: at most m children and m−1 keys per node; every non-root node keeps at least ⌈m/2⌉ = ${half} children, i.e. ⌈m/2⌉−1 = ${half - 1} keys. Answer: ${ans}.`,
      what === 'maxkeys' || what === 'maxchild' ? 'Easy' : 'Medium')
  }
  if (t === 7) {
    const keys = uniqNums(rng, ri(rng,5, 9), 10, 99)
    const h = bstHeight(bstBuild(keys))
    return mcq(rng, `Keys ${joinA(keys)} are inserted, in this order, into an initially empty BST. What is the height of the resulting tree (edges on the longest root-to-leaf path)?`,
      h, near(rng, h, 2),
      `Build the BST: ${keys[0]} is the root; the deepest leaf sits ${h} edge(s) below it. A balanced tree on ${keys.length} keys would have height ${Math.floor(Math.log2(keys.length))}.`)
  }
  const [a, b, c] = uniqNums(rng, 3, 10, 99).sort((x, y) => x - y)
  const seq = pick(rng, [[c, b, a], [a, b, c], [c, a, b], [a, c, b]])
  return mcq(rng, `Keys ${joinA(seq)} are inserted, in this order, into an initially empty AVL tree, triggering one rebalancing rotation. After the rotation, which key is the root of the tree?`,
    b, [a, c, 'No rotation is needed'],
    `All four 3-key imbalance cases (LL/RR/LR/RL) rotate the median key to the root: ${b}, with ${a} and ${c} as its children.`)
}
// ---------- 6. GRAPHS ----------
const graphs = (rng: RNG) => {
  const t = ri(rng, 1, 9)
  if (t <= 2) {
    const n = ri(rng, 5, 7)
    const edges = genGraph(rng, n, 0.25, true)
    const adj = adjOf(n, edges)
    const s = ri(rng, 1, n)
    const bfs = bfsOrder(adj, s), dfs = dfsOrder(adj, s)
    const wantBfs = t === 1
    const correct = joinA(wantBfs ? bfs : dfs)
    const wrongs = cand3(correct, [joinA(wantBfs ? dfs : bfs), joinA([...(wantBfs ? bfs : dfs)].reverse()), joinA([...(wantBfs ? dfs : bfs)].reverse()), joinA(bfsOrder(adj, s === n ? 1 : s + 1))])
    if (!wrongs) return null
    return mcq(rng, `An undirected graph on vertices 1..${n} has edges: ${edgeStr(edges)}. Starting from vertex ${s}, visiting neighbours in ascending order, the ${wantBfs ? 'BFS' : 'DFS'} traversal order is:`,
      correct, wrongs,
      `${wantBfs ? 'BFS uses a queue: visit a vertex, then enqueue its unvisited neighbours in ascending order' : 'DFS uses a stack/recursion: go deep along the smallest unvisited neighbour first'} → ${correct}.`, 'Hard')
  }
  if (t === 3) {
    const n = ri(rng, 5, 9)
    const edges = genGraph(rng, n, 0.3, false)
    const adj = adjOf(n, edges)
    const degs = Array.from({ length: n }, (_, i) => adj[i + 1].length)
    return mcq(rng, `An undirected graph has ${n} vertices with degree sequence (${degs.join(', ')}). How many edges does it have?`,
      edges.length, near(rng, edges.length, 4),
      `Handshaking lemma: Σdeg = 2|E|. Σ = ${degs.reduce((a, b) => a + b, 0)} → |E| = ${edges.length}.`, 'Easy')
  }
  if (t === 4) {
    const n = ri(rng, 4, 150)
    const dir = chance(rng, 0.4)
    const ans = dir ? n * (n - 1) : n * (n - 1) / 2
    return mcq(rng, `What is the maximum number of edges in a simple ${dir ? 'directed' : 'undirected'} graph with ${n} vertices (no self-loops, no parallel edges)?`,
      ans, near(rng, ans, Math.max(5, Math.floor(ans / 8))),
      `${dir ? 'Each ordered pair (u,v), u≠v, can be an arc' : 'Each unordered pair can be one edge'}: ${n}×${n - 1}${dir ? '' : '/2'} = ${ans}.`, 'Easy')
  }
  if (t === 5) {
    const n = ri(rng, 4, 60)
    const maxE = n * (n - 1) / 2
    const E = ri(rng, Math.min(3, maxE), maxE)
    const dir = chance(rng, 0.4)
    const ones = dir ? E : 2 * E
    const askZeros = chance(rng, 0.5)
    const ans = askZeros ? n * n - ones : ones
    return mcq(rng, `A simple ${dir ? 'directed' : 'undirected'} graph with ${n} vertices and ${E} edges is stored as an ${n}×${n} adjacency matrix (1 = edge present). How many ${askZeros ? '0' : '1'} entries does the matrix contain?`,
      ans, near(rng, ans, Math.max(4, Math.floor(n / 2))),
      `Matrix has ${n}² = ${n * n} entries. Each ${dir ? 'arc' : 'edge'} contributes ${dir ? 1 : 2} one(s) → ${ones} ones and ${n * n - ones} zeros.`)
  }
  if (t === 6) {
    const c = ri(rng, 2, 4)
    let n = 0
    const edges = []
    for (let g = 0; g < c; g++) {
      const sz = ri(rng, 2, 4), base = n
      for (let v = 2; v <= sz; v++) edges.push([base + v, base + ri(rng, 1, v - 1)])
      for (let u = 1; u <= sz; u++) for (let v = u + 1; v <= sz; v++) if (chance(rng, 0.25)) edges.push([base + u, base + v])
      n += sz
    }
    const uniq = [...new Set(edges.map(([u, v]) => u < v ? `${u}-${v}` : `${v}-${u}`))].map(s => s.split('-').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1])
    const wrongs = [c + 1, c + 2, n, c - 1].filter(x => x > 0 && x !== c).slice(0, 3)
    return mcq(rng, `An undirected graph on vertices 1..${n} has edges: ${edgeStr(uniq)}. How many connected components does it have?`,
      c, wrongs,
      `Reachability from each unvisited vertex groups the vertices into ${c} components; no edge joins different groups.`)
  }
  if (t === 7) {
    const n = ri(rng, 5, 8)
    const edges = genGraph(rng, n, 0.3, false)
    const c = compCount(n, adjOf(n, edges))
    const ans = edges.length - n + c
    return mcq(rng, `An undirected graph on vertices 1..${n} has edges: ${edgeStr(edges)}. What is the minimum number of edges that must be deleted so that the remaining graph has no cycle?`,
      ans, near(rng, ans, 3),
      `Cycle rank = E − V + components = ${edges.length} − ${n} + ${c} = ${ans}. A spanning forest keeps exactly ${n - c} edges.`)
  }
  if (t === 8) {
    const n = ri(rng, 4, 6)
    const perm = shuffle(rng, Array.from({ length: n }, (_, i) => i + 1))
    const edges: number[][] = []
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (chance(rng, 0.45)) edges.push([perm[i], perm[j]])
    if (edges.length < 3) return null
    const indeg = Array(n + 1).fill(0)
    for (const [, v] of edges) indeg[v]++
    const avail: number[] = []
    for (let v = 1; v <= n; v++) if (indeg[v] === 0) avail.push(v)
    const order: number[] = []
    while (avail.length) {
      avail.sort((a, b) => a - b)
      const u = avail.shift()!; order.push(u)
      for (const [a, b] of edges) if (a === u && --indeg[b] === 0) avail.push(b)
    }
    const pos = (p: number[]) => { const m: Record<number, number> = {}; p.forEach((v, i) => { m[v] = i }); return m }
    const valid = (p: number[]) => { const m = pos(p); return edges.every(([u, v]) => m[u] < m[v]) }
    const wrongs: string[] = []
    let guard = 0
    while (wrongs.length < 3 && guard++ < 80) {
      const p = shuffle(rng, Array.from({ length: n }, (_, i) => i + 1))
      const s = joinA(p)
      if (!valid(p) && s !== joinA(order) && !wrongs.includes(s)) wrongs.push(s)
    }
    if (wrongs.length < 3) return null
    return mcq(rng, `A DAG on vertices 1..${n} has directed edges: ${edges.map(([u, v]) => `${u}→${v}`).join(', ')}. Which of the following is a valid topological ordering?`,
      joinA(order), wrongs,
      `Kahn's algorithm (always take the smallest in-degree-0 vertex) gives ${joinA(order)}; every edge u→v has u before v.`, 'Hard')
  }
  const n = ri(rng, 4, 60)
  if (chance(rng, 0.5)) {
    return mcq(rng, `In the complete graph K${sup(String(n))} (${n} vertices), what is the degree of every vertex?`,
      n - 1, near(rng, n - 1, 5),
      `Each vertex joins all other ${n} − 1 vertices → degree ${n - 1}; total edges = ${n * (n - 1) / 2}.`, 'Easy')
  }
  const ans = n * (n - 1) / 2 - (n - 1)
  return mcq(rng, `How many edges must be removed from the complete graph K${sup(String(n))} to leave a spanning tree?`,
    ans, near(rng, ans, Math.max(5, Math.floor(ans / 8))),
    `K${sup(String(n))} has ${n * (n - 1) / 2} edges; a spanning tree keeps ${n} − 1 = ${n - 1}. Remove ${n * (n - 1) / 2} − ${n - 1} = ${ans}.`)
}

// ---------- 7. SORTING & SEARCHING ----------
const sortingSearching = (rng: RNG) => {
  const t = ri(rng, 1, 9)
  if (t <= 3) {
    const n = ri(rng, 5, 8), a = uniqNums(rng, n, 10, 99), k = ri(rng, 1, n - 1)
    const alg = t === 1 ? 'bubble' : t === 2 ? 'insertion' : 'selection'
    const state = (arr: number[], p: number) => alg === 'bubble' ? bubblePass(arr, p) : alg === 'insertion' ? insertionPass(arr, p) : selectionPass(arr, p)
    const correct = joinA(state(a, k))
    const others = ['bubble', 'insertion', 'selection'].filter(x => x !== alg)
    const st2 = (g: string, arr: number[], p: number) => g === 'bubble' ? bubblePass(arr, p) : g === 'insertion' ? insertionPass(arr, p) : selectionPass(arr, p)
    const wrongs = cand3(correct, [joinA(st2(others[0], a, k)), joinA(st2(others[1], a, k)), joinA(state(a, Math.max(1, k - 1))), joinA(state(a, Math.min(n - 1, k + 1)))])
    if (!wrongs) return null
    const desc = alg === 'bubble' ? 'each pass swaps adjacent out-of-order pairs left to right, bubbling the largest unplaced element to the end' : alg === 'insertion' ? 'pass k inserts element k+1 into the sorted prefix' : 'pass k selects the k-th smallest and swaps it into position k'
    return mcq(rng, `Array [${joinA(a)}] is sorted ascending by ${alg} sort. What is the array after exactly ${k} complete pass${k > 1 ? 'es' : ''}? (${desc})`,
      correct, wrongs,
      `Simulating ${k} pass(es) of ${alg} sort: [${joinA(a)}] → [${correct}].`, 'Hard')
  }
  if (t === 4) {
    const n = ri(rng, 5, 10), a = uniqNums(rng, n, 10, 99)
    const inv = inversions(a)
    const alg = chance(rng, 0.5) ? 'bubble' : 'insertion'
    return mcq(rng, `How many ${alg === 'bubble' ? 'swaps' : 'shifts (element moves)'} does ${alg} sort perform on [${joinA(a)}]?`,
      inv, near(rng, inv, 4),
      `${alg === 'bubble' ? 'Bubble sort swaps exactly one inversion per swap' : 'Insertion sort shifts once per inversion'}; the array has ${inv} inversions (pairs i<j with a[i]>a[j]).`)
  }
  if (t === 5) {
    const n = ri(rng, 5, 8), a = uniqNums(rng, n, 10, 99)
    const { arr, pos } = lomuto(a)
    if (chance(rng, 0.5)) {
      const correct = joinA(arr)
      const wrongs = cand3(correct, [joinA(a), joinA([...a].sort((x, y) => x - y)), joinA([...arr].reverse()), joinA(rotL(arr, 1))])
      if (!wrongs) return null
      return mcq(rng, `One Lomuto partition of [${joinA(a)}] uses the LAST element (${a[n - 1]}) as pivot: scan j left to right, swapping elements < pivot to the front region, then place the pivot. The array after the partition is:`,
        correct, wrongs,
        `Elements < ${a[n - 1]} move left of it, larger ones right; pivot lands at index ${pos} → [${correct}].`, 'Hard')
    }
    const wrongs = cand3(pos, [pos + 1, pos - 1, pos + 2, n - 1 - pos].filter(x => x >= 0 && x < n))
    if (!wrongs) return null
    return mcq(rng, `One Lomuto partition of [${joinA(a)}] uses the LAST element (${a[n - 1]}) as pivot. At which 0-based index does the pivot end up?`,
      pos, wrongs,
      `Exactly ${pos} element(s) are smaller than ${a[n - 1]}, so the pivot is placed at index ${pos}.`)
  }
  if (t <= 7) {
    const n = ri(rng, 6, 15)
    const vals = uniqNums(rng, n, 5, 200).sort((x, y) => x - y)
    const present = chance(rng, 0.7)
    let target
    if (present) target = pick(rng, vals)
    else { let guard = 0; do { target = ri(rng, vals[0], vals[n - 1]) } while (vals.includes(target) && guard++ < 60); if (vals.includes(target)) return null }
    const { mids, found } = bsProbes(vals, target)
    if (t === 6) {
      return mcq(rng, `Binary search (mid = ⌊(lo+hi)/2⌋, one probe per mid examined) looks for ${target} in the sorted array [${joinA(vals)}]. How many probes are made?`,
        mids.length, near(rng, mids.length, 3),
        `Mid indices examined: ${mids.join(', ')} (values ${mids.map(i => vals[i]).join(', ')}) → ${mids.length} probes; ${found ? 'target found' : 'target absent'}.`)
    }
    const correct = joinA(mids.map(i => vals[i]))
    const wrongs = cand3(correct, [joinA([...mids.map(i => vals[i])].reverse()), joinA(mids), joinA(vals.slice(0, mids.length)), joinA(mids.map(i => vals[n - 1 - i]))])
    if (!wrongs) return null
    return mcq(rng, `Binary search (mid = ⌊(lo+hi)/2⌋) looks for ${target} in [${joinA(vals)}]. The sequence of array values examined at the mid positions is:`,
      correct, wrongs,
      `lo/hi shrink around ${target}: mids ${mids.join(', ')} → values ${correct}.`)
  }
  if (t === 8) {
    const n = ri(rng, 16, 100000)
    const ans = Math.floor(Math.log2(n)) + 1
    return mcq(rng, `What is the maximum number of probes binary search makes on a sorted array of ${n} elements (successful or unsuccessful)?`,
      ans, near(rng, ans, 2),
      `Each probe halves the range: worst case ⌊log₂ ${n}⌋ + 1 = ${ans}.`)
  }
  const r = ri(rng, 1, 3)
  if (r === 1) {
    const V = ri(rng, 100, 99999), b = pick(rng, [2, 8, 10, 16])
    const d = V.toString(b).length
    return mcq(rng, `LSD radix sort processes numbers up to ${V} using base ${b}. How many passes (one per digit) are required?`,
      d, near(rng, d, 2),
      `${V} in base ${b} is ${V.toString(b).toUpperCase()} → ${d} digits → ${d} stable counting-sort passes.`)
  }
  if (r === 2) {
    const k = ri(rng, 5, 200), n = ri(rng, 10, 500)
    return mcq(rng, `Counting sort sorts ${n} integers known to lie in 0..${k}. What is the size of the auxiliary count array, and hence the extra space (in counts)?`,
      k + 1, near(rng, k + 1, 6),
      `One counter per possible value 0..${k} → ${k} + 1 = ${k + 1}. Time O(n + k) = O(${n} + ${k}).`, 'Easy')
  }
  const n = ri(rng, 5, 9), a = uniqNums(rng, n, 10, 99)
  const b = [...a]
  let passes = 0
  for (let p = 0; p < n - 1; p++) {
    let swapped = false
    for (let i = 0; i < n - 1 - p; i++) if (b[i] > b[i + 1]) { [b[i], b[i + 1]] = [b[i + 1], b[i]]; swapped = true }
    passes++
    if (!swapped) break
  }
  return mcq(rng, `Bubble sort with an early-exit "no swap" flag sorts [${joinA(a)}] ascending. How many passes does it execute?`,
    passes, near(rng, passes, 2),
    `Simulate: after pass ${passes} no swap occurs (array sorted), so the flag stops it there. Final: [${joinA(b)}].`)
}
// ---------- 8. HASHING & RECURSION ----------
const probeInsert = (m: number, keys: number[], mode: string, R: number) => {
  const table = Array(m).fill(null)
  const slotOf: Record<number, number> = {}
  let collisions = 0
  for (const k of keys) {
    const h1 = k % m
    const h2 = R ? R - (k % R) : 1
    let placed = false
    for (let i = 0; i < m; i++) {
      const idx = mode === 'linear' ? (h1 + i) % m : mode === 'quad' ? (h1 + i * i) % m : (h1 + i * h2) % m
      if (table[idx] === null) { table[idx] = k; slotOf[k] = idx; collisions += i; placed = true; break }
    }
    if (!placed) return null
  }
  return { table, slotOf, collisions }
}
const hashingRecursion = (rng: RNG) => {
  const t = ri(rng, 1, 10)
  if (t <= 3) {
    const mode = t === 1 ? 'linear' : t === 2 ? 'quad' : 'double'
    const m = mode === 'linear' ? ri(rng, 7, 19) : mode === 'quad' ? pick(rng, [7, 11, 19, 23]) : pick(rng, [11, 13, 17, 19, 23])
    const R = mode === 'double' ? pick(rng, [3, 5, 7]) : 0
    const keys = uniqNums(rng, ri(rng,4, Math.min(6, Math.floor(m / 2))), 10, 199)
    const res = probeInsert(m, keys, mode, R)
    if (!res) return null
    const key = pick(rng, keys)
    const ans = res.slotOf[key]
    const wrongs = shuffle(rng, Array.from({ length: m }, (_, i) => i).filter(i => i !== ans)).slice(0, 3)
    const desc = mode === 'linear' ? 'linear probing: try (h(k)+i) mod m' : mode === 'quad' ? 'quadratic probing: try (h(k)+i²) mod m' : `double hashing: try (h1(k)+i·h2(k)) mod m with h2(k) = ${R} − (k mod ${R})`
    return mcq(rng, `Keys ${joinA(keys)} are inserted in order into a hash table of size ${m} using h(k) = k mod ${m} and ${desc}. At which slot does key ${key} finally reside?`,
      ans, wrongs,
      `h(${key}) = ${key % m}${ans !== key % m ? ` is occupied, so probing continues to slot ${ans}` : ' is free'}. Total collisions during all insertions: ${res.collisions}.`, 'Hard')
  }
  if (t === 4) {
    const n = ri(rng, 3, 40), m = n + ri(rng, 1, 30)
    return mcq(rng, `A hash table with ${m} slots stores ${n} keys. What is its load factor α?`,
      frac(n, m), [frac(n + 1, m), frac(n, m + 1), frac(2 * n, m)],
      `α = keys/slots = ${n}/${m} = ${frac(n, m)}.`, 'Easy')
  }
  if (t === 5) {
    const m = ri(rng, 4, 10), keys = uniqNums(rng, ri(rng,5, 12), 10, 200)
    const buckets = new Set(keys.map(k => k % m))
    if (chance(rng, 0.5)) {
      const ans = keys.length - buckets.size
      return mcq(rng, `Keys ${joinA(keys)} are hashed into ${m} buckets by separate chaining with h(k) = k mod ${m}. How many collisions occur during insertion (a collision = key lands in an already-occupied bucket)?`,
        ans, near(rng, ans, 3),
        `${buckets.size} distinct bucket(s) are used; ${keys.length} − ${buckets.size} = ${ans} keys collide.`)
    }
    const n = keys.length
    return mcq(rng, `A chaining hash table has ${m} buckets and ${n} keys, uniformly distributed. Using the standard approximation, the average number of probes for a SUCCESSFUL search is 1 + α/2. Its value is:`,
      frac(2 * m + n, 2 * m), [frac(n, m), frac(m + n, m), frac(2 * m + n + 1, 2 * m)],
      `α = ${n}/${m}; 1 + α/2 = 1 + ${n}/${2 * m} = ${frac(2 * m + n, 2 * m)}. (Unsuccessful search ≈ α.)`, 'Hard')
  }
  if (t === 6) {
    if (chance(rng, 0.5)) {
      const n = ri(rng, 3, 16), ans = 2 ** n - 1
      return mcq(rng, `What is the minimum number of moves needed to solve the Tower of Hanoi with ${n} disks?`,
        ans, near(rng, ans, Math.max(4, Math.floor(ans / 6))),
        `T(n) = 2T(n−1) + 1, T(1) = 1 → T(n) = 2ⁿ − 1 = 2^${n} − 1 = ${ans}.`, 'Easy')
    }
    const n = ri(rng, 3, 9), total = 2 ** n - 1, k = ri(rng, 1, total)
    let tz = 0, x = k
    while (x % 2 === 0) { tz++; x /= 2 }
    const ans = tz + 1
    const wrongs = [ans + 1, ans - 1, ans + 2, n].filter(v => v >= 1 && v <= n && v !== ans)
    return mcq(rng, `In the optimal Tower of Hanoi solution with ${n} disks (disks numbered 1 = smallest to ${n} = largest), which disk is moved on move number ${k} (of ${total})?`,
      ans, wrongs,
      `Move k moves disk = (position of lowest set bit of k) + 1. ${k} = ${k.toString(2)}₂ → lowest set bit at position ${tz} → disk ${ans}.`, 'Hard')
  }
  if (t === 7) {
    const r = ri(rng, 1, 3)
    if (r === 1) {
      const n = ri(rng, 4, 14)
      let f0 = 1, f1 = 1
      for (let i = 2; i <= n; i++) [f0, f1] = [f1, f0 + f1]
      const ans = 2 * f1 - 1
      return mcq(rng, `Naive recursion fib(n): if n ≤ 1 return n, else return fib(n−1) + fib(n−2). How many total calls to fib are made when evaluating fib(${n}) (counting the initial call)?`,
        ans, near(rng, ans, Math.max(5, Math.floor(ans / 5))),
        `Calls T(n) = 1 + T(n−1) + T(n−2), T(0)=T(1)=1 → T(n) = 2·F(n+1) − 1 = 2×${f1} − 1 = ${ans}. Exponential — memoization fixes it.`, 'Hard')
    }
    if (r === 2) {
      const n = ri(rng, 3, 60)
      return mcq(rng, `fact(n): if n ≤ 1 return 1, else return n × fact(n−1). How many calls to fact occur when evaluating fact(${n})?`,
        n, near(rng, n, 5),
        `Calls are fact(${n}), fact(${n - 1}), …, fact(1) → ${n} calls; the base case stops the recursion.`)
    }
    let a = ri(rng, 20, 999), b = ri(rng, 20, 999)
    const a0 = a, b0 = b
    let steps = 0
    const trace = []
    while (b) { trace.push(`${a} mod ${b} = ${a % b}`); [a, b] = [b, a % b]; steps++ }
    return mcq(rng, `Euclid's algorithm gcd(a, b): while b ≠ 0, replace (a, b) with (b, a mod b). How many mod operations are performed for gcd(${a0}, ${b0})?`,
      steps, near(rng, steps, 3),
      `Trace: ${trace.join('; ')} → ${steps} mod operations; gcd = ${a}.`)
  }
  if (t === 8) {
    const a = ri(rng, 2, 49), b = ri(rng, 2, 49)
    if (a === b) return null
    const byRef = chance(rng, 0.5)
    const swap = chance(rng, 0.5)
    if (swap) {
      const correct = byRef ? `${b}, ${a}` : `${a}, ${b}`
      return mcq(rng, `Pseudocode — f(x, y): t = x; x = y; y = t. Main: a = ${a}; b = ${b}; f(a, b); print(a, b). If parameters are passed by ${byRef ? 'REFERENCE' : 'VALUE'}, the output is:`,
        correct, [byRef ? `${a}, ${b}` : `${b}, ${a}`, `${a}, ${a}`, `${b}, ${b}`],
        byRef ? 'By reference x, y alias a, b — the swap inside f swaps the originals.' : 'By value x, y are copies; swapping them leaves a, b unchanged.', 'Easy')
    }
    const d = ri(rng, 1, 9)
    const correct = byRef ? a + d : a
    return mcq(rng, `Pseudocode — f(x): x = x + ${d}. Main: a = ${a}; f(a); print(a). If x is passed by ${byRef ? 'REFERENCE' : 'VALUE'}, the output is:`,
      correct, [byRef ? a : a + d, a + 2 * d, a - d],
      byRef ? `By reference x aliases a → a becomes ${a} + ${d} = ${a + d}.` : `By value only the copy changes; a stays ${a}.`)
  }
  if (t === 9) {
    const n = ri(rng, 3, 300)
    return mcq(rng, `fact(n): if n == 1 return 1, else return n × fact(n−1). What is the maximum number of fact activation records (stack frames) alive at once while evaluating fact(${n})?`,
      n, near(rng, n, 6),
      `Frames fact(${n}) … fact(1) are all pending multiplication when the base case runs → depth ${n}.`)
  }
  const n = ri(rng, 3, 200)
  return mcq(rng, `sum(n): if n == 0 return 0, else return n + sum(n−1). How many stack frames of sum exist at the deepest point of evaluating sum(${n})?`,
    n + 1, near(rng, n + 1, 6),
    `Calls sum(${n}), sum(${n - 1}), …, sum(0) → ${n} + 1 = ${n + 1} frames; recursion depth is O(n).`)
}

export const CUET_DS_GENS: Record<string, Generator> = {
  'arrays-matrices': arraysMatrices,
  'stacks-queues': stacksQueues,
  'linked-lists': linkedLists,
  'trees': trees,
  'advanced-trees': advancedTrees,
  'graphs': graphs,
  'sorting-searching': sortingSearching,
  'hashing-recursion': hashingRecursion
}
// Curated theory rows: [question, correct, wrong1, wrong2, wrong3, solution]
export const CUET_DS_BANK: CuratedBank = {
  'arrays-matrices': [
    ['Which data structure stores all its elements in contiguous memory locations?', 'Array', 'Linked list', 'Binary search tree', 'Hash table with chaining', 'An array occupies one contiguous block; lists/trees scatter nodes across memory.'],
    ['Accessing A[i] of an array by index takes:', 'O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'Address = base + i×size is computed directly — constant time.'],
    ['Inserting an element at the beginning of an array of n elements takes:', 'O(n)', 'O(1)', 'O(log n)', 'O(n²)', 'All n existing elements must shift one position right.'],
    ['In row-major order, consecutive elements of a ___ are stored contiguously:', 'Row', 'Column', 'Diagonal', 'Anti-diagonal', 'Row-major lays out row 0, then row 1, etc. C uses row-major.'],
    ['The lower bound of an array index in C is:', '0', '1', '-1', 'Compiler-dependent', 'C arrays are always 0-based; languages like Pascal allow custom bounds.'],
    ['A sparse matrix is one in which:', 'Most elements are zero', 'Most elements are non-zero', 'All elements are equal', 'The matrix is singular', 'Sparse storage (triples/linked) keeps only non-zeros to save space.'],
    ['The triple representation of a sparse matrix stores, for each non-zero:', '(row, column, value)', '(value, row only)', '(column, value only)', '(row, column only)', 'Plus a header triple (rows, columns, count-of-non-zeros).'],
    ['Transposing a sparse matrix stored as triples requires:', 'Swapping row and column of every triple (and re-sorting)', 'Negating every value', 'Doubling the values', 'Deleting the header', 'A[i,j] becomes A[j,i]; the header swaps its row/column counts too.'],
    ['The main advantage of a linked list over an array is:', 'Dynamic size and O(1) insertion/deletion given a pointer', 'O(1) random access', 'Better cache locality', 'Less memory per element', 'Arrays win on random access and locality; lists win on flexible size and splicing.'],
    ['Binary search on an array requires the array to be:', 'Sorted', 'Of odd length', 'Stored column-major', 'Free of duplicates', 'Binary search discards half the range using order; duplicates are allowed.'],
    ['Computing a row-major 2-D array element address needs the base address, element size and:', 'Number of columns', 'Number of rows', 'Determinant', 'Trace', 'addr = base + ((i−l1)×NCOLS + (j−l2))×w. Column-major needs the row count instead.'],
    ['In C, a string is:', 'A char array terminated by the null character \'\\0\'', 'A linked list of chars', 'A built-in primitive type', 'An array of integers', 'C has no string type; library functions rely on the \'\\0\' sentinel.'],
    ['strlen("HELLO") in C returns:', '5', '6', '4', 'Undefined', 'strlen counts characters before \'\\0\'; sizeof would give 6 including the terminator.'],
    ['The reversal algorithm for left-rotating an array by k uses how many reversals?', '3', '1', '2', 'k', 'Reverse first k, reverse remaining n−k, then reverse the whole array.'],
    ['Naive multiplication of two n×n matrices takes:', 'O(n³)', 'O(n²)', 'O(n log n)', 'O(2ⁿ)', 'Three nested loops of size n; Strassen improves it to about O(n^2.81).'],
    ['A symmetric n×n matrix can be stored using only:', 'n(n+1)/2 elements', 'n² elements', 'n elements', '2n elements', 'Store one triangle plus the diagonal: n(n+1)/2; the other triangle mirrors it.'],
    ['The number of non-zero elements in a tridiagonal n×n matrix is:', '3n − 2', '3n', 'n²', '2n − 1', 'Main diagonal n, plus two off-diagonals of n−1 each: n + 2(n−1) = 3n−2.'],
    ['An upper triangular n×n matrix has at most how many non-zero entries?', 'n(n+1)/2', 'n(n−1)/2', 'n²', 'n', 'Non-zeros lie on or above the diagonal: n+(n−1)+…+1 = n(n+1)/2.'],
    ['In C, accessing an array index beyond its bounds:', 'Is undefined behaviour (no automatic check)', 'Throws an exception', 'Returns 0', 'Wraps around to index 0', 'C performs no bounds checking; out-of-range access is undefined behaviour.'],
    ['A 2-D array is physically stored in memory as:', 'A linear (1-D) sequence of elements', 'A true rectangular grid', 'A linked structure', 'A hash table', 'Memory is one-dimensional; row/column-major are just mapping conventions.'],
    ['Which structure gives the fastest random access by position?', 'Array', 'Singly linked list', 'Doubly linked list', 'Circular linked list', 'Arrays compute the address arithmetically; lists must walk node by node.'],
    ['Deleting the first element of an array of n elements costs:', 'O(n)', 'O(1)', 'O(log n)', 'O(n²)', 'Every remaining element shifts left by one.'],
    ['The number of elements in A[l1..u1, l2..u2] is:', '(u1−l1+1)(u2−l2+1)', '(u1−l1)(u2−l2)', 'u1×u2', 'l1×l2 + u1×u2', 'Count inclusive bounds on each axis and multiply.'],
    ['A diagonal matrix of order n has how many possibly non-zero elements?', 'n', 'n²', 'n(n+1)/2', '2n', 'Only the main diagonal entries can be non-zero.'],
    ['Which operation is cheapest on a sorted array?', 'Binary search', 'Insertion in the middle', 'Deletion from the front', 'Concatenation', 'Search is O(log n); insert/delete still shift O(n) elements.'],
    ['Arrays are best suited when:', 'The size is known and frequent random access is needed', 'Frequent insertions at the front are needed', 'The size changes wildly', 'Memory is fragmented', 'Fixed size + index arithmetic make arrays ideal for lookup-heavy workloads.'],
    ['The juggling algorithm for array rotation moves each element:', 'Exactly once, in gcd(n,k) cycles', 'k times', 'n times', 'Twice per cycle', 'Each of the gcd(n,k) cycles shifts n/gcd elements one step; total n moves.'],
    ['Storing only the lower triangle of a symmetric matrix saves approximately:', 'Half the memory', 'One quarter of the memory', 'No memory', 'All but n elements', 'n(n+1)/2 ≈ n²/2 entries instead of n².'],
  ],
  'stacks-queues': [
    ['A stack follows which discipline?', 'LIFO', 'FIFO', 'Priority order', 'Random order', 'Last-In-First-Out: the most recently pushed item pops first.'],
    ['A queue follows which discipline?', 'FIFO', 'LIFO', 'Sorted order', 'Random order', 'First-In-First-Out: insert at rear, remove from front.'],
    ['Push and pop on a stack take:', 'O(1)', 'O(n)', 'O(log n)', 'O(n²)', 'Both act only on the top element.'],
    ['Popping from an empty stack is called:', 'Underflow', 'Overflow', 'Deadlock', 'Starvation', 'Overflow is pushing onto a full stack; underflow is popping an empty one.'],
    ['Which is NOT a typical application of a stack?', 'Round-robin CPU scheduling', 'Function call management', 'Expression evaluation', 'Undo mechanisms', 'Round-robin scheduling uses a queue; the others are LIFO uses.'],
    ['Converting infix to postfix uses which data structure?', 'Stack', 'Queue', 'Heap', 'Graph', 'Operators are held on a stack according to precedence and associativity.'],
    ['Evaluating a postfix expression uses:', 'One stack', 'Two queues', 'A priority queue', 'A linked list only', 'Push operands; on an operator pop two, compute, push the result.'],
    ['Prefix notation is also called:', 'Polish notation', 'Reverse Polish notation', 'Infix notation', 'Postfix notation', 'Prefix = Polish (operator first); postfix = Reverse Polish.'],
    ['Which is a queue application?', 'Printer spooling', 'Recursion', 'Parenthesis matching', 'Undo/redo', 'Jobs wait FIFO for the printer; the others are stack applications.'],
    ['BFS uses a ___ and DFS uses a ___.', 'queue, stack', 'stack, queue', 'heap, queue', 'queue, heap', 'BFS explores level by level (FIFO); DFS goes deep (LIFO/recursion).'],
    ['A circular queue is used to:', 'Reuse freed slots at the front of the array', 'Sort elements', 'Allow priority deletion', 'Store elements in sorted order', 'Wrap-around indices avoid the false-full condition of a linear queue.'],
    ['In a circular queue of size m that sacrifices one slot, the FULL condition is:', '(rear + 1) mod m == front', 'rear == front', 'rear == m', 'front == 0', 'rear == front means empty; one slot is kept unused to distinguish full.'],
    ['A deque allows:', 'Insertion and deletion at both ends', 'Insertion at one end only', 'Deletion from the middle', 'Only priority deletion', 'Double-ended queue: insertFront/insertRear/deleteFront/deleteRear.'],
    ['An input-restricted deque allows:', 'Insertion at one end, deletion at both ends', 'Insertion at both ends, deletion at one end', 'No deletion', 'Only random access', 'Input-restricted = one input end; output-restricted = one output end.'],
    ['A priority queue is most efficiently implemented with:', 'A heap', 'An unsorted array', 'A stack', 'A hash table', 'Heap gives O(log n) insert and delete-min/max.'],
    ['A queue can be implemented using:', 'Two stacks', 'One stack', 'One queue', 'Two heaps', 'One stack for enqueue, one for dequeue; transfer when the out-stack empties.'],
    ['The minimum number of queues needed to implement a stack is:', '2', '1', '3', '4', 'Two queues make push or pop costly by shuttling elements to expose the newest.'],
    ['The peek/top operation on a stack:', 'Returns the top element without removing it', 'Removes the top element', 'Returns the bottom element', 'Empties the stack', 'Peek only inspects; pop removes.'],
    ['The undo feature in editors is typically implemented with:', 'A stack', 'A queue', 'A tree', 'A graph', 'Most recent action is undone first — LIFO.'],
    ['Reversing a word can be done by:', 'Pushing all letters then popping them', 'Enqueuing then dequeuing', 'A single traversal of a queue', 'Heap sort', 'Stack LIFO reverses; queue FIFO preserves order.'],
    ['The postfix form of a + b * c is:', 'a b c * +', 'a b + c *', 'a b c + *', '+ a * b c', '* binds tighter: b c * first, then a … +.'],
    ['The postfix form of (a + b) * (c + d) is:', 'a b + c d + *', 'a b c d + * +', 'a b + c + d *', '* + a b + c d', 'Parentheses force both sums first, then the product.'],
    ['Tower of Hanoi is naturally solved using:', 'Recursion (implicit stack)', 'A queue', 'A priority queue', 'Hashing', 'Move n−1 disks twice around the largest disk — a recursive LIFO structure.'],
    ['In a linear (non-circular) array queue, repeated enqueue/dequeue can cause:', 'False overflow (rear hits the end while front slots are free)', 'Underflow only', 'Sorting of elements', 'Duplicate keys', 'Drift wastes front space; circular queues or shifting fix it.'],
    ['Which structure checks balanced parentheses?', 'Stack', 'Queue', 'Deque only', 'Priority queue', 'Push openers; each closer must match the most recent opener — LIFO.'],
    ['Function call management at run time uses:', 'The call stack', 'A queue', 'A heap (data structure)', 'A hash table', 'Activation records are pushed on call and popped on return.'],
    ['delete-min on a min-heap of n elements takes:', 'O(log n)', 'O(1)', 'O(n)', 'O(n log n)', 'Remove root, move last leaf up, sift down along height log n.'],
    ['A stack cannot directly perform which operation efficiently?', 'Deleting the bottom element', 'Deleting the top element', 'Inserting at the top', 'Reading the top element', 'Only the top is accessible; reaching the bottom needs O(n) pops.'],
  ],
  'linked-lists': [
    ['A singly linked list node contains:', 'Data and one next pointer', 'Data and two pointers', 'Only data', 'Data and a parent pointer', 'One link per node chains to the successor.'],
    ['A doubly linked list node contains:', 'Data, prev and next pointers', 'Data and one pointer', 'Two data fields', 'A key and a hash', 'Two links allow traversal in both directions.'],
    ['In a non-circular singly linked list, the last node\'s next field holds:', 'NULL', 'The head address', 'Its own address', 'A random value', 'NULL marks the end of the list.'],
    ['The head pointer of a linked list stores:', 'The address of the first node', 'The address of the last node', 'The number of nodes', 'The middle node', 'All traversal starts from head.'],
    ['Inserting a node at the front of a singly linked list takes:', 'O(1)', 'O(n)', 'O(log n)', 'O(n²)', 'New node\'s next = head; head = new node — two pointer writes.'],
    ['Accessing the k-th element of a singly linked list takes:', 'O(k)', 'O(1)', 'O(log k)', 'O(n²)', 'No random access: walk k−1 links from the head.'],
    ['Deleting a node given only a pointer to it (not the tail) in a singly list can be done by:', 'Copying the next node\'s data into it and deleting the next node', 'Traversing from head (only way)', 'Setting its data to NULL', 'It is impossible in all cases', 'The copy trick is O(1); it fails only for the tail, which needs the predecessor.'],
    ['In a circular singly linked list, the last node points to:', 'The first node', 'NULL', 'Itself always', 'The middle node', 'No NULL exists; following links from any node visits the whole list.'],
    ['Floyd\'s cycle-detection algorithm uses:', 'Two pointers moving at different speeds', 'A hash set of visited nodes', 'Sorting the list', 'Reversing the list', 'Slow moves 1, fast moves 2; they meet iff a cycle exists. O(1) space.'],
    ['After slow and fast pointers meet in Floyd\'s algorithm, the cycle start is found by:', 'Resetting one pointer to head and advancing both one step at a time', 'Restarting both at the meeting point', 'Reversing the cycle', 'Counting nodes twice', 'Head and meeting point are equidistant from the cycle entry; they meet there.'],
    ['The middle of a linked list in one pass is found using:', 'Slow (1 step) and fast (2 steps) pointers', 'Two slow pointers', 'Binary search', 'A hash table', 'When fast reaches the end, slow is at the middle.'],
    ['Iterative reversal of a singly linked list uses:', 'O(n) time and O(1) extra space', 'O(n) time and O(n) space', 'O(n²) time', 'O(log n) time', 'Three pointers (prev, curr, next) rewire links in one pass.'],
    ['Merging two sorted linked lists of sizes a and b takes:', 'O(a + b)', 'O(a × b)', 'O(log(a+b))', 'O(a + b) comparisons always exactly', 'One pass splices nodes; worst-case comparisons are a+b−1, not always exact.'],
    ['Merge sort on a linked list is attractive because:', 'It needs no random access and no auxiliary array', 'It is in-place with O(1) space', 'It is faster than O(n log n)', 'It is stable only on arrays', 'Splitting via slow/fast and merging by splicing suit lists; O(n log n) time.'],
    ['Compared to linked lists, arrays have:', 'Better cache locality', 'Cheaper front insertion', 'Dynamic size', 'O(1) splicing', 'Contiguous layout is prefetch-friendly; lists chase scattered pointers.'],
    ['A pointer to freed memory that is still used is called:', 'A dangling pointer', 'A null pointer', 'A smart pointer', 'A wild pointer only', 'Freeing without nullifying leaves a dangling reference.'],
    ['Losing the only pointer to an allocated node causes:', 'A memory leak', 'A segmentation fault', 'Stack overflow', 'A dangling pointer', 'The memory stays allocated but unreachable.'],
    ['A header (sentinel) node in a linked list simplifies:', 'Insertions and deletions at boundaries', 'Random access', 'Sorting', 'Hashing', 'Empty list and first-node cases become uniform.'],
    ['A skip list provides expected search time:', 'O(log n)', 'O(1)', 'O(n)', 'O(n log n)', 'Multiple forward-pointer levels act like express lanes.'],
    ['An XOR linked list is:', 'A memory-efficient doubly linked list storing prev⊕next', 'A list of XOR gates', 'A circular list', 'A hashed list', 'One field stores the XOR of neighbour addresses; traversal keeps the previous address.'],
    ['Polynomial addition is conveniently implemented with:', 'Linked lists of (coefficient, exponent) terms', 'Stacks', 'Queues', 'Adjacency matrices', 'Terms merge in order; lists grow dynamically.'],
    ['The Josephus problem is naturally modelled with:', 'A circular linked list', 'A stack', 'A binary tree', 'A hash table', 'Counting around a circle and deleting every k-th node.'],
    ['Stacks and queues can be implemented using:', 'Linked lists', 'Only arrays', 'Only trees', 'Only hash tables', 'List ends give O(1) push/pop and enqueue/dequeue.'],
    ['Deleting the node AFTER a given node p in a singly list takes:', 'O(1)', 'O(n)', 'O(log n)', 'O(n²)', 'p.next = p.next.next; free the removed node.'],
    ['In a doubly linked list, deleting a node given a pointer to it takes:', 'O(1)', 'O(n)', 'O(log n)', 'O(n²)', 'prev and next are directly available to bypass the node.'],
    ['A circular doubly linked list with n nodes has how many NULL pointers?', '0', '1', '2', 'n', 'Every prev/next points to a real node; no NULL anywhere.'],
    ['Dynamic node allocation in C uses:', 'malloc/calloc', 'printf', 'sizeof only', 'typedef', 'Heap allocation at run time; free releases it.'],
    ['Which list allows traversal in both directions from any node?', 'Circular doubly linked list', 'Singly linked list', 'Circular singly linked list', 'Stack', 'prev/next links plus circularity give full bidirectional reach.'],
  ],
  'trees': [
    ['In any non-empty binary tree, the number of leaves n0 and two-child nodes n2 satisfy:', 'n0 = n2 + 1', 'n0 = n2', 'n0 = 2·n2', 'n2 = n0 + 1', 'Count edges: n−1 = n1 + 2n2 and n = n0+n1+n2 ⇒ n0 = n2+1.'],
    ['The maximum number of nodes at level k (root at level 1) of a binary tree is:', '2^(k−1)', '2^k', 'k²', '2k − 1', 'Each level doubles: 1, 2, 4, …, 2^(k−1).'],
    ['A perfect binary tree with L levels has how many nodes?', '2^L − 1', '2^L', 'L²', '2L − 1', 'Sum of 1+2+…+2^(L−1) = 2^L − 1.'],
    ['A full binary tree is one where every node has:', '0 or 2 children', 'Exactly 2 children', 'At most 1 child', '1 or 2 children', 'Full (proper) binary tree: no node has exactly one child.'],
    ['A complete binary tree has all levels filled except possibly the last, which is filled:', 'From left to right', 'From right to left', 'In the middle', 'Randomly', 'Left-packed last level; heaps use this shape.'],
    ['Every perfect binary tree is:', 'Both full and complete', 'Full but not complete', 'Complete but not full', 'Neither', 'Perfect = all internal nodes have 2 children and all leaves at the same level.'],
    ['Inorder traversal visits nodes in the order:', 'Left, root, right', 'Root, left, right', 'Left, right, root', 'Root, right, left', 'Inorder = left subtree, node, right subtree.'],
    ['Preorder traversal visits nodes in the order:', 'Root, left, right', 'Left, root, right', 'Left, right, root', 'Right, root, left', 'Preorder processes the node before its subtrees.'],
    ['Postorder traversal visits nodes in the order:', 'Left, right, root', 'Root, left, right', 'Left, root, right', 'Root, right, left', 'Children before parent — used to delete trees and emit postfix.'],
    ['Level-order traversal uses which data structure?', 'Queue', 'Stack', 'Heap', 'Hash table', 'BFS: enqueue children as each node is visited.'],
    ['The postorder traversal of an expression tree yields:', 'Postfix form', 'Prefix form', 'Infix form', 'Sorted operands', 'Operands then operator, recursively.'],
    ['A binary tree is uniquely determined by:', 'Inorder + preorder', 'Preorder + postorder', 'Preorder alone', 'Postorder alone', 'Inorder splits left/right around the preorder root; pre+post alone is ambiguous.'],
    ['Inorder + postorder traversals:', 'Uniquely determine a binary tree', 'Never determine a tree', 'Determine only full trees', 'Are always identical', 'Postorder\'s last element is the root; inorder splits the subtrees.'],
    ['In a threaded binary tree, NULL pointers are replaced by:', 'Threads to inorder predecessor/successor', 'Random links', 'Parent pointers only', 'Leaf duplicates', 'Threads enable traversal without a stack or recursion.'],
    ['A right-threaded binary tree\'s threads point to:', 'The inorder successor', 'The inorder predecessor', 'The parent', 'The root', 'Right NULL → next node in inorder; left NULL → predecessor in left-threaded trees.'],
    ['Threaded binary trees allow inorder traversal without:', 'A stack or recursion', 'Any pointers', 'Leaf nodes', 'A root', 'Threads give the next node directly.'],
    ['A forest is converted to a binary tree by:', 'Linking siblings and attaching roots to a new root (left-child, right-sibling)', 'Sorting all nodes', 'Merging all leaves', 'Deleting roots', 'Left-child/right-sibling representation encodes any forest as a binary tree.'],
    ['A tree with n nodes has how many edges?', 'n − 1', 'n', 'n + 1', '2n', 'Every node except the root contributes exactly one incoming edge.'],
    ['A tree is a graph that is:', 'Connected and acyclic', 'Connected with cycles', 'Disconnected and acyclic', 'Complete', 'Any two of connected/acyclic/E=n−1 imply the third.'],
    ['The height of a single-node tree (height = edges) is:', '0', '1', '-1', 'Undefined', 'No edges on the root-to-leaf path.'],
    ['A skewed binary tree of n nodes has height:', 'n − 1', 'log₂ n', 'n/2', '0', 'Every node has one child — a chain; search degrades to O(n).'],
    ['A binary tree differs from a BST because a binary tree:', 'Has no ordering constraint on keys', 'Cannot have leaves', 'Always has 2 children per node', 'Must be complete', 'BST adds left < node < right; any shape is a binary tree.'],
    ['The maximum number of nodes in a binary tree of height h (edges, single node h=0) is:', '2^(h+1) − 1', '2^h − 1', '2h + 1', 'h²', 'h+1 levels, each full: 2^(h+1) − 1.'],
    ['The minimum height (edges) of a binary tree with n nodes is:', '⌊log₂ n⌋', 'n − 1', '⌈n/2⌉', 'log₂ n + 1', 'Pack nodes into a perfect-ish tree: height h holds up to 2^(h+1)−1 nodes.'],
    ['A full binary tree with I internal nodes has how many leaves?', 'I + 1', 'I', '2I', 'I − 1', 'n0 = n2 + 1; internal nodes of a full tree all have 2 children.'],
    ['A binary heap is always a:', 'Complete binary tree', 'Perfect binary tree', 'Full binary tree', 'BST', 'Heap shape property: complete; order property: parent ≤/≥ children.'],
    ['The inorder traversal of a min-heap is:', 'Not necessarily sorted', 'Always sorted ascending', 'Always sorted descending', 'Always level-order', 'Heap order is only parent-vs-child, not left-vs-right.'],
    ['The number of distinct binary tree shapes with 3 nodes is:', '5', '3', '6', '8', 'Catalan C(3) = 5.'],
    ['Which traversal of a BST gives sorted order?', 'Inorder', 'Preorder', 'Postorder', 'Level-order', 'Left < root < right makes inorder ascending.'],
    ['The number of edges on the longest root-to-leaf path is the tree\'s:', 'Height', 'Width', 'Degree', 'Diameter', 'Diameter is the longest path between ANY two nodes.'],
  ],
  'advanced-trees': [
    ['The BST property is:', 'left subtree keys < node key < right subtree keys', 'parent ≤ both children', 'all leaves at the same level', 'keys stored only in leaves', 'The ordering must hold for entire subtrees, not just immediate children.'],
    ['The inorder traversal of a BST is always:', 'Sorted ascending', 'Sorted descending', 'In insertion order', 'Random', 'Left < node < right yields ascending order.'],
    ['BST search costs:', 'O(log n) average, O(n) worst', 'O(1) always', 'O(n) always', 'O(n log n)', 'A skewed BST (sorted insertion) degenerates to a chain.'],
    ['Deleting a leaf from a BST:', 'Removes it directly', 'Requires a rotation', 'Requires rebuilding the tree', 'Is impossible', 'Just detach it from its parent.'],
    ['Deleting a BST node with two children replaces it with its:', 'Inorder successor (or predecessor)', 'Parent', 'Left child', 'Deepest leaf', 'Successor = leftmost node of the right subtree; it has at most one child.'],
    ['The inorder successor of a BST node with a right subtree is:', 'The leftmost node of its right subtree', 'Its right child always', 'Its parent', 'The rightmost node of its left subtree', 'Smallest key larger than the node.'],
    ['An AVL tree requires every node\'s balance factor to be in:', '{−1, 0, +1}', '{0}', '{−2, …, +2}', '{0, 1}', 'BF = height(left) − height(right); |BF| ≤ 1 everywhere.'],
    ['Balance factor of an AVL node is defined as:', 'height(left subtree) − height(right subtree)', 'number of left children', 'height(right) − height(left) + 1', 'number of nodes', 'Standard convention; sign decides rotation direction.'],
    ['An LL imbalance in an AVL tree is fixed by:', 'A single right rotation', 'A single left rotation', 'A left-right double rotation', 'A right-left double rotation', 'Left-heavy along a left-left path: rotate right at the unbalanced node.'],
    ['An RR imbalance in an AVL tree is fixed by:', 'A single left rotation', 'A single right rotation', 'A right-left double rotation', 'A left-right double rotation', 'Right-heavy along a right-right path: rotate left.'],
    ['An LR imbalance is fixed by:', 'Left rotation on the left child, then right rotation on the node', 'Right rotation only', 'Left rotation only', 'Two right rotations', 'Straighten the zig-zag, then rotate.'],
    ['An RL imbalance is fixed by:', 'Right rotation on the right child, then left rotation on the node', 'Left rotation only', 'Right rotation only', 'Two left rotations', 'Mirror of LR.'],
    ['AVL search, insert and delete all take:', 'O(log n)', 'O(n)', 'O(1)', 'O(n log n)', 'Height is kept O(log n) by rotations (at most 2 per insert).'],
    ['Minimum nodes in an AVL tree of height h follow:', 'N(h) = N(h−1) + N(h−2) + 1, N(0)=1, N(1)=2', 'N(h) = 2^h', 'N(h) = 2h + 1', 'N(h) = h²', 'Fibonacci-like growth ⇒ height ≈ 1.44 log₂ n.'],
    ['In a red-black tree, which is NOT a property?', 'All leaves have different black-heights', 'Root is black', 'No two consecutive red nodes', 'Every root-to-leaf path has equal black nodes', 'Equal black-height on all paths is exactly the balancing rule.'],
    ['A red-black tree with n internal nodes has height at most:', '2 log₂(n + 1)', 'log₂ n', 'n', '1.44 log₂ n', 'Black-height ≥ h/2 gives the 2 log bound; AVL is tighter (≈1.44 log).'],
    ['A splay tree moves each accessed node to:', 'The root, via rotations', 'A leaf', 'The leftmost position', 'A hash bucket', 'Self-adjusting; amortized O(log n), good for locality.'],
    ['A B-tree of order m has at most:', 'm children and m − 1 keys per node', 'm keys and m children', 'm − 1 children', '2m keys', 'Keys separate child ranges: k keys ⇒ k+1 children.'],
    ['A non-root node of a B-tree of order m has at least:', '⌈m/2⌉ children', 'm/2 − 1 children', '1 child', '2 children always', 'Half-full rule keeps the tree shallow; root may have as few as 2.'],
    ['In a B-tree, all leaves appear:', 'At the same level', 'At random levels', 'Only on the left', 'Only in the root', 'Perfect height balance is the B-tree invariant.'],
    ['In a B+ tree, actual data records (or pointers to them) appear:', 'Only in leaves', 'In every node', 'Only in the root', 'Only in internal nodes', 'Internal nodes hold separator keys for routing only.'],
    ['B+ tree leaves are:', 'Linked in a sequential list', 'Unconnected', 'Stored as a heap', 'Hashed', 'Leaf chaining enables fast range scans.'],
    ['Databases prefer B+ trees over B-trees for indexing because:', 'Higher fanout and linked leaves make range queries efficient', 'They use less code', 'They are unbalanced', 'They store no keys', 'Internal nodes without records hold more keys ⇒ shorter tree; leaves scan sequentially.'],
    ['A B* tree differs from a B-tree by:', 'Redistributing to siblings before splitting, keeping nodes ~2/3 full', 'Allowing 1 child per node', 'Storing data in the root only', 'Being unbalanced', 'B* delays splits via sibling sharing; B/B+ split at half full.'],
    ['When a B-tree node overflows on insertion:', 'It splits and the middle key moves up', 'The tree is rebuilt', 'The key is discarded', 'A rotation is done', 'Split propagates upward; the tree grows only at the root.'],
    ['A B-tree increases in height when:', 'The root splits', 'Any leaf splits', 'A key is deleted', 'A search fails', 'Root split creates a new root — the only height-growth event.'],
    ['A trie supports prefix search in time:', 'O(length of key)', 'O(n)', 'O(log n)', 'O(n log n)', 'Walk one level per character, independent of the number of keys.'],
    ['A 2-3 tree is a B-tree of order:', '3', '2', '4', '5', 'Nodes have 2 or 3 children (1 or 2 keys).'],
    ['Unlike a BST, a binary heap guarantees:', 'Parent–child ordering only, not left–right ordering', 'Sorted inorder', 'O(log n) search for any key', 'Balanced by rotations', 'Heap search is O(n); only the min/max is O(1).'],
    ['AVL trees guarantee worst-case search of:', 'O(log n)', 'O(n)', 'O(1)', 'O(log log n)', 'Strict height balance, unlike plain BSTs which can skew.'],
  ],
  'graphs': [
    ['The sum of degrees of all vertices of an undirected graph equals:', '2|E|', '|E|', '|V|', '|V| + |E|', 'Handshaking lemma: each edge contributes 2 to the degree sum.'],
    ['The maximum edges in a simple undirected graph with n vertices is:', 'n(n−1)/2', 'n(n−1)', 'n²', '2n', 'One edge per unordered pair.'],
    ['The maximum edges in a simple directed graph with n vertices (no self-loops) is:', 'n(n−1)', 'n(n−1)/2', 'n²', 'n', 'One arc per ordered pair.'],
    ['The adjacency matrix of an undirected graph is always:', 'Symmetric', 'Skew-symmetric', 'Diagonal', 'Upper triangular', 'Edge (u,v) sets both [u][v] and [v][u].'],
    ['An adjacency matrix for n vertices uses space:', 'O(n²)', 'O(n)', 'O(n + E)', 'O(E)', 'Fixed n×n grid regardless of edge count.'],
    ['An adjacency list uses space:', 'O(V + E)', 'O(V²)', 'O(E²)', 'O(V log E)', 'One list per vertex plus one entry per edge (twice for undirected).'],
    ['Adjacency matrices are preferable for:', 'Dense graphs and O(1) edge-existence queries', 'Sparse graphs', 'Saving memory', 'Fast neighbour iteration', 'Lists beat matrices on sparse graphs and neighbour scans.'],
    ['BFS on an unweighted graph computes:', 'Shortest paths (fewest edges) from the source', 'Longest paths', 'Minimum spanning trees', 'Topological orders', 'Level-by-level expansion reaches each vertex at its minimum distance.'],
    ['DFS is implemented using:', 'A stack (or recursion)', 'A queue', 'A heap', 'A hash table', 'LIFO explores as deep as possible before backtracking.'],
    ['BFS/DFS with adjacency lists run in:', 'O(V + E)', 'O(V²)', 'O(E log V)', 'O(V·E)', 'Each vertex and edge is processed a constant number of times.'],
    ['A connected undirected graph with n vertices has at least:', 'n − 1 edges', 'n edges', 'n(n−1)/2 edges', '2n edges', 'A tree is the minimally connected graph.'],
    ['For an undirected graph, any two of {connected, acyclic, E = V−1} imply:', 'The third', 'Nothing', 'Completeness', 'Bipartiteness', 'These are equivalent characterisations of a tree.'],
    ['A cycle in an undirected graph is detected by DFS when:', 'An edge reaches a visited vertex that is not the parent', 'Any visited vertex is revisited', 'A vertex has degree 2', 'BFS finishes', 'Parent revisits are normal; other back edges close a cycle.'],
    ['Union-Find detects undirected cycles by checking:', 'Whether an edge joins two vertices already in the same set', 'Vertex degrees', 'Matrix symmetry', 'Path lengths', 'Same-set endpoints mean an alternative path already exists.'],
    ['A directed graph has a cycle iff DFS finds:', 'A back edge to a vertex on the current recursion stack', 'Any cross edge', 'A forward edge', 'A vertex of in-degree 0', 'Gray-to-gray edges are cycles; cross/forward edges are not.'],
    ['A DAG is:', 'A directed graph with no directed cycles', 'Any undirected graph', 'A complete graph', 'A graph with no edges', 'Directed acyclic graph — prerequisite for topological sorting.'],
    ['Topological ordering exists only for:', 'DAGs', 'All directed graphs', 'Undirected graphs', 'Complete graphs', 'A cycle makes "u before v" impossible for its vertices.'],
    ['Topological order can be obtained from DFS by:', 'Reversing the finishing-time order', 'Taking discovery order', 'Sorting by degree', 'BFS order', 'Vertices finish after all their descendants.'],
    ['Kahn\'s algorithm repeatedly removes vertices with:', 'In-degree 0', 'Out-degree 0', 'Maximum degree', 'Minimum label', 'If vertices remain but none has in-degree 0, a cycle exists.'],
    ['In K_n, every vertex has degree:', 'n − 1', 'n', 'n/2', '2', 'Adjacent to every other vertex.'],
    ['A graph is bipartite iff it contains:', 'No odd-length cycle', 'No cycle', 'No even cycle', 'A Hamiltonian cycle', '2-colouring fails exactly on odd cycles.'],
    ['Every tree is:', 'Bipartite', 'Complete', 'Cyclic', 'Non-planar', 'Trees have no cycles at all, hence no odd cycles.'],
    ['A connected graph has an Euler path (not circuit) iff it has exactly:', '2 odd-degree vertices', '0 odd-degree vertices', '1 odd-degree vertex', 'n odd-degree vertices', 'Start at one odd vertex, end at the other.'],
    ['A connected graph has an Euler circuit iff:', 'Every vertex has even degree', 'Exactly 2 vertices have odd degree', 'It is complete', 'It is a tree', 'Enter and leave each vertex equally often.'],
    ['The Hamiltonian cycle problem is:', 'NP-complete', 'In P via BFS', 'Solvable by Dijkstra', 'Always possible in connected graphs', 'Visiting every vertex exactly once has no known polynomial algorithm.'],
    ['Dijkstra\'s algorithm fails with:', 'Negative edge weights', 'Zero weights', 'Dense graphs', 'Directed graphs', 'Greedy settling is invalid once a negative edge can shorten a settled path.'],
    ['Bellman-Ford handles:', 'Negative weights and detects negative cycles', 'Only positive weights', 'Only DAGs', 'Only undirected graphs', 'V−1 relaxation rounds; one more round exposes negative cycles.'],
    ['Floyd-Warshall computes all-pairs shortest paths in:', 'O(V³)', 'O(V²)', 'O(V·E)', 'O(E log V)', 'Triple loop over intermediate vertices; dynamic programming.'],
    ['Kruskal\'s MST algorithm processes:', 'Edges in increasing weight, skipping cycle-forming ones', 'Vertices by degree', 'Edges in decreasing weight', 'Random edges', 'Union-Find rejects edges inside the same component.'],
    ['The number of labelled trees on n vertices (Cayley) is:', 'n^(n−2)', '2^n', 'n!', 'n(n−1)/2', 'Cayley\'s formula; e.g. n=4 gives 16 trees.'],
    ['A self-loop at a vertex in an undirected graph adds ___ to its degree:', '2', '1', '0', '3', 'Both ends of the loop touch the same vertex.'],
    ['An isolated vertex has degree:', '0', '1', '-1', 'Undefined', 'No incident edges.'],
  ],
  'sorting-searching': [
    ['Bubble sort\'s best-case time (with a no-swap flag) is:', 'O(n)', 'O(n²)', 'O(n log n)', 'O(1)', 'One clean pass over already-sorted data detects no swaps and stops.'],
    ['Which of these sorts is stable?', 'Merge sort', 'Quicksort', 'Heapsort', 'Selection sort (standard)', 'Stable = equal keys keep their relative order; merge preserves it.'],
    ['Selection sort performs at most how many swaps on n elements?', 'n − 1', 'n(n−1)/2', 'n log n', 'n²', 'One swap per pass; this is its advantage over bubble sort.'],
    ['Selection sort\'s comparison count is:', 'Θ(n²) in all cases', 'O(n) best case', 'O(n log n) average', 'O(n) worst case', 'It always scans the unsorted suffix: (n−1)+(n−2)+…+1 comparisons.'],
    ['Insertion sort is the best choice for:', 'Small or nearly-sorted arrays', 'Large random arrays', 'External sorting', 'Linked-list reversal', 'O(n + inversions); nearly sorted ⇒ almost linear.'],
    ['Merge sort\'s worst-case time and extra space are:', 'O(n log n) time, O(n) space (arrays)', 'O(n²) time, O(1) space', 'O(n log n) time, O(1) space', 'O(n) time, O(n) space', 'Always splits in half; merging arrays needs a buffer.'],
    ['Quicksort\'s worst case O(n²) occurs when:', 'Partitions are maximally unbalanced (e.g., sorted input with first/last pivot)', 'Input is random', 'All elements are equal with 3-way partition', 'Pivot is the median', 'Median pivots give the O(n log n) best case.'],
    ['Quicksort\'s average time and stability:', 'O(n log n), not stable', 'O(n log n), stable', 'O(n²), stable', 'O(n), not stable', 'Partitioning swaps distant equal elements, breaking stability.'],
    ['Heapsort guarantees:', 'O(n log n) worst case, in-place, not stable', 'O(n log n) and stable', 'O(n²) worst case', 'O(n) average', 'Heapify + n extract-max operations; sifts break stability.'],
    ['Counting sort runs in:', 'O(n + k) for keys in 0..k', 'O(n log n)', 'O(n²)', 'O(k log n)', 'Non-comparison: count occurrences, then prefix-sum positions.'],
    ['Radix sort (LSD) is:', 'Stable, non-comparison, O(d(n+k))', 'Unstable comparison sort', 'O(n²)', 'In-place with O(1) space', 'd digit passes of stable counting sort; stability is essential.'],
    ['Any comparison-based sort requires worst-case:', 'Ω(n log n) comparisons', 'Ω(n)', 'Ω(n²)', 'Ω(log n)', 'Decision tree must have ≥ n! leaves ⇒ height ≥ log₂(n!) = Ω(n log n).'],
    ['The decision tree of a comparison sort on n items has at least:', 'n! leaves', 'n leaves', '2n leaves', 'n² leaves', 'One leaf per possible input permutation.'],
    ['Binary search requires:', 'Sorted data with random access', 'Only sorted data', 'A hash table', 'A balanced BST', 'On a linked list, reaching the middle costs O(n), ruining O(log n).'],
    ['Binary search on a sorted linked list of n nodes takes:', 'O(n)', 'O(log n)', 'O(1)', 'O(n log n)', 'Each midpoint access walks the list; total linear.'],
    ['Linear search works on:', 'Any array, sorted or not', 'Only sorted arrays', 'Only linked structures', 'Only hash tables', 'It checks every element; no ordering assumption.'],
    ['Which sort gives O(n log n) worst case AND stability?', 'Merge sort', 'Quicksort', 'Heapsort', 'Selection sort', 'Merge is the standard stable n log n choice.'],
    ['The number of swaps bubble sort performs equals:', 'The number of inversions', 'n − 1', 'n log n', 'The number of passes', 'Each adjacent swap removes exactly one inversion.'],
    ['The ideal quicksort pivot is:', 'The median of the current range', 'The first element always', 'The maximum', 'A random leaf of the recursion', 'Median splits evenly ⇒ depth log n.'],
    ['Randomized quicksort avoids:', 'Consistently bad pivots on adversarial/sorted inputs', 'All O(n²) cases with certainty', 'Recursion', 'Partitioning', 'Expected O(n log n) regardless of input order.'],
    ['Building a binary heap from n elements takes:', 'O(n)', 'O(n log n)', 'O(log n)', 'O(n²)', 'Bottom-up heapify: most nodes sift only a little.'],
    ['External sorting of huge files typically uses:', 'Multiway merge sort', 'Quicksort', 'Bubble sort', 'Selection sort', 'Sort runs in memory, then merge them with few disk passes.'],
    ['Bucket sort performs best when input is:', 'Uniformly distributed over a range', 'Already sorted descending', 'All identical with no buckets', 'Adversarially clustered', 'Even spread gives O(1) per bucket; clustering degrades it.'],
    ['Shell sort is a generalization of:', 'Insertion sort using gap sequences', 'Merge sort', 'Heap sort', 'Counting sort', 'Gapped insertions move elements far, then finish with gap 1.'],
    ['A stable sort preserves:', 'The relative order of equal keys', 'The first element', 'Memory usage', 'The pivot', 'Definition of stability.'],
    ['Merge sort is preferred over quicksort for:', 'Linked lists', 'Arrays needing in-place sort', 'Nearly-sorted tiny arrays', 'Integer keys in a small range', 'Lists merge by splicing with O(1) extra space and no random access.'],
    ['Worst-case number of passes of bubble sort on n elements is:', 'n − 1', 'n', 'log n', '1', 'Smallest element at the far right moves left one position per pass.'],
    ['Maximum probes of binary search on n sorted elements is:', '⌊log₂ n⌋ + 1', 'n/2', 'log₂ n − 1', '2 log n', 'Range halves each probe until empty.'],
    ['Which sort is NOT comparison-based?', 'Counting sort', 'Merge sort', 'Heap sort', 'Quick sort', 'It uses key values as array indices, beating the n log n bound.'],
    ['Insertion sort\'s number of shifts equals:', 'The number of inversions', 'n', 'n log n', 'The number of passes', 'Each shift moves an element past one inverted partner.'],
  ],
  'hashing-recursion': [
    ['A hash function maps:', 'A key to a table index', 'An index to a key', 'A value to a sorted position', 'A pointer to NULL', 'h(k) computes the bucket/slot for key k.'],
    ['A collision occurs when:', 'Two distinct keys hash to the same slot', 'A key is negative', 'The table is empty', 'Two slots hold equal values', 'Resolved by chaining or open addressing.'],
    ['The load factor of a hash table is:', 'number of keys / number of slots', 'slots / keys', 'keys × slots', 'collisions / keys', 'α measures fullness; it drives probe costs and rehashing.'],
    ['Linear probing suffers from:', 'Primary clustering', 'Secondary clustering only', 'No clustering', 'Memory leaks', 'Occupied runs grow and merge, lengthening probe sequences.'],
    ['Quadratic probing suffers from:', 'Secondary clustering', 'Primary clustering', 'No clustering at all', 'Stack overflow', 'Keys with the same home slot follow the same probe sequence.'],
    ['In double hashing, the second hash h2(k) must be:', 'Non-zero (and coprime with table size for full coverage)', 'Always 1', 'Equal to h1(k)', 'Zero for primes', 'h2 = 0 would loop on one slot; coprime step visits all slots.'],
    ['Separate chaining stores colliding keys:', 'In a linked list (or similar) per bucket', 'In the next free slot', 'In a second table', 'They are discarded', 'Each bucket heads its own container.'],
    ['With chaining and load factor α, average probes for a successful search ≈:', '1 + α/2', 'α', '1/(1−α)', 'α²', 'Scan half the bucket on average, plus the bucket access.'],
    ['With chaining, expected keys examined in an unsuccessful search ≈:', 'α', '1 + α/2', '1/(1−α)²', '1', 'The whole bucket of α expected keys must be checked.'],
    ['Open addressing differs from chaining because:', 'All keys live inside the table array; α ≤ 1', 'It uses linked lists', 'It allows α > 1', 'It never collides', 'No external structures; the table can fill up completely.'],
    ['For linear probing, unsuccessful search cost ≈:', '(1 + 1/(1−α)²)/2', '1 + α/2', 'α', 'log n', 'Knuth\'s analysis; cost explodes as α → 1.'],
    ['A good hash function should:', 'Distribute keys uniformly and compute fast', 'Always return 0', 'Sort the keys', 'Depend on insertion order', 'Uniformity minimizes collisions.'],
    ['For the division method h(k) = k mod m, m is best chosen as:', 'A prime not near a power of 2', 'A power of 2', 'An even number', '1000', 'Powers of 2 keep only low bits; primes mix all bits.'],
    ['The mid-square hash method:', 'Squares the key and extracts middle digits', 'Takes k mod 2', 'XORs all bits', 'Sorts digits', 'Middle bits depend on most of the key.'],
    ['Rehashing is triggered when:', 'The load factor exceeds a threshold', 'A search fails', 'A key is deleted', 'The table is empty', 'Grow the table and re-insert to keep probes short.'],
    ['Every recursive function must have:', 'A base case that stops recursion', 'A loop', 'A global variable', 'Two recursive calls', 'Without a base case, calls never terminate (stack overflow).'],
    ['Each recursive call creates:', 'An activation record on the call stack', 'A heap node only', 'A queue entry', 'A hash bucket', 'Holds parameters, locals and return address.'],
    ['Tail recursion can be optimized into:', 'A loop with O(1) stack space', 'A tree', 'A hash table', 'Parallel threads', 'No pending work after the call ⇒ reuse the frame.'],
    ['Naive recursive Fibonacci is exponential because:', 'It recomputes overlapping subproblems', 'It uses too much stack', 'Addition is slow', 'It has no base case', 'fib(n−1) and fib(n−2) share work; memoization makes it O(n).'],
    ['Tower of Hanoi\'s recurrence is:', 'T(n) = 2T(n−1) + 1', 'T(n) = T(n−1) + 1', 'T(n) = 2T(n−1)', 'T(n) = T(n/2) + 1', 'Move n−1 aside, move the largest, move n−1 back ⇒ 2ⁿ−1 moves.'],
    ['Euclid\'s algorithm is based on:', 'gcd(a, b) = gcd(b, a mod b)', 'gcd(a,b) = a×b', 'gcd(a,b) = a−b always', 'gcd(a,b) = a+b', 'Repeated remainder shrinks the pair quickly (O(log min(a,b))).'],
    ['In call by value:', 'The function receives a copy; the original is unchanged', 'The original is modified', 'A pointer is passed', 'Globals are used', 'Parameter assignment affects only the local copy.'],
    ['In call by reference:', 'The parameter aliases the caller\'s variable', 'A copy is made', 'The variable is constant', 'Only arrays work', 'Assignments inside the function change the original.'],
    ['Recursion vs iteration: recursion typically costs:', 'Extra stack memory per pending call', 'No memory', 'Less time always', 'No base case', 'Each frame consumes stack; deep recursion can overflow it.'],
    ['Indirect recursion means:', 'f calls g which calls f', 'f calls itself directly', 'A loop', 'Two base cases', 'Mutual recursion through other functions.'],
    ['Memoization is:', 'Caching recursive results top-down', 'Bottom-up tabulation only', 'Hashing keys to slots', 'Sorting before searching', 'Store each subproblem\'s answer to avoid recomputation.'],
    ['Deep recursion without a proper base case causes:', 'Stack overflow', 'Queue underflow', 'Hash collision', 'Deadlock', 'Frames exhaust the call stack.'],
    ['Recursive binary search has depth:', 'O(log n)', 'O(n)', 'O(1)', 'O(n log n)', 'Each call halves the search range.'],
    ['The recursion-tree method is used to:', 'Solve recurrences by summing work per level', 'Hash keys', 'Sort arrays', 'Detect cycles', 'Visualize T(n) = aT(n/b) + f(n) level by level.'],
    ['Which problem does NOT naturally need recursion?', 'Iterating an array to sum it', 'Tower of Hanoi', 'Tree traversals', 'Divide-and-conquer sorts', 'A simple loop suffices; the others have recursive structure.'],
  ],
}