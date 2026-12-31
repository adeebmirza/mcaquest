import type { RNG, Generator, CuratedBank } from '../types.ts'
// CUET PG MCA (SCQP09) — Operating Systems.
// Parametric generators for cpu-scheduling, synchronization, memory-management,
// file-io-systems; os-basics is curated-only (see CUET_OS_BANK below).
import { ri, pick, chance, shuffle, mcq, fmt, near } from './utils.ts'

const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
const is2dp = (v: number) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-9
const human = (b: number) => {
  if (b % 1073741824 === 0) return `${b / 1073741824} GB`
  if (b % 1048576 === 0) return `${b / 1048576} MB`
  if (b % 1024 === 0) return `${b / 1024} KB`
  return `${b} bytes`
}
const P = (i: number) => `P${i + 1}`
const orderStr = (ord: number[]) => ord.map(P).join(' → ')

// ---------- CPU scheduling simulators ----------
interface Proc { id: number; at: number; bt: number }
interface SchedResult { ct: number[]; tat: number[]; wt: number[]; order: number[] }
const genProcs = (rng: RNG, n: number): Proc[] => Array.from({ length: n }, (_, i) => ({ id: i + 1, at: ri(rng, 0, 9), bt: ri(rng, 1, 12) }))
const procTable = (ps: Proc[]) => ps.map(p => `P${p.id}(arrival ${p.at}, burst ${p.bt})`).join('; ')
const finish = (ps: Proc[], ct: number[], order: number[]): SchedResult => {
  const tat = ct.map((c, i) => c - ps[i].at)
  const wt = tat.map((x, i) => x - ps[i].bt)
  return { ct, tat, wt, order }
}
const fcfs = (ps: Proc[]): SchedResult => {
  const idx = ps.map((_, i) => i).sort((a, b) => ps[a].at - ps[b].at || a - b)
  let t = 0
  const ct: number[] = []
  for (const i of idx) { t = Math.max(t, ps[i].at) + ps[i].bt; ct[i] = t }
  return finish(ps, ct, idx)
}
const nonPre = (ps: Proc[], key: (p: Proc) => number): SchedResult => {
  const n = ps.length, done = Array(n).fill(false), ct: number[] = Array(n), order: number[] = []
  let t = 0
  while (order.length < n) {
    const ready = ps.map((_, i) => i).filter(i => !done[i] && ps[i].at <= t)
    if (!ready.length) { t = Math.min(...ps.filter((_, i) => !done[i]).map(p => p.at)); continue }
    ready.sort((a, b) => key(ps[a]) - key(ps[b]) || ps[a].at - ps[b].at || a - b)
    const i = ready[0]
    t += ps[i].bt; ct[i] = t; done[i] = true; order.push(i)
  }
  return finish(ps, ct, order)
}
const preEmpt = (ps: Proc[], key: (p: Proc, r: number) => number): SchedResult => {
  const n = ps.length, rem = ps.map(p => p.bt), ct = Array(n).fill(0), order: number[] = []
  const started = Array(n).fill(false)
  let t = 0, doneCount = 0
  while (doneCount < n) {
    const ready = ps.map((_, i) => i).filter(i => rem[i] > 0 && ps[i].at <= t)
    if (!ready.length) { t++; continue }
    ready.sort((a, b) => key(ps[a], rem[a]) - key(ps[b], rem[b]) || ps[a].at - ps[b].at || a - b)
    const i = ready[0]
    if (!started[i]) { started[i] = true; order.push(i) }
    rem[i]--; t++
    if (rem[i] === 0) { ct[i] = t; doneCount++ }
  }
  return finish(ps, ct, order)
}
const rrSim = (ps: Proc[], q: number): SchedResult => {
  const n = ps.length, rem = ps.map(p => p.bt), ct = Array(n).fill(0)
  const arrived = Array(n).fill(false), queue: number[] = [], order: number[] = []
  let t = Math.min(...ps.map(p => p.at)), doneCount = 0
  const enqueue = (upto: number, excl: number) => {
    const idx = ps.map((_, i) => i).filter(i => !arrived[i] && ps[i].at <= upto && i !== excl)
      .sort((a, b) => ps[a].at - ps[b].at || a - b)
    for (const i of idx) { arrived[i] = true; queue.push(i) }
  }
  enqueue(t, -1)
  while (doneCount < n) {
    if (!queue.length) { t = Math.min(...ps.filter((_, i) => !arrived[i]).map(p => p.at)); enqueue(t, -1) }
    const i = queue.shift()!
    if (!order.includes(i)) order.push(i)
    const run = Math.min(q, rem[i])
    t += run; rem[i] -= run
    enqueue(t, i)
    if (rem[i] === 0) { ct[i] = t; doneCount++ } else queue.push(i)
  }
  return finish(ps, ct, order)
}

// ---------- CPU SCHEDULING generator ----------
const TIE = 'Ties are broken by earlier arrival, then lower process number.'
const RR_NOTE = ' Processes arriving during a quantum join the ready queue before the preempted process is re-queued.'
const cpuScheduling = (rng: RNG) => {
  const type = ri(rng, 1, 11)
  if (type === 10) {
    const b = pick(rng, [2, 4, 5, 10]), w = ri(rng, 2, 24)
    const r = (w + b) / b
    return mcq(rng, `Under HRRN, a process has waited ${w} ms and has a burst time of ${b} ms. Its response ratio is:`,
      fmt(r), [fmt(w / b), fmt(r + 1), fmt((w + b) / w)],
      `Response ratio = (waiting + burst)/burst = (${w}+${b})/${b} = ${fmt(r)}.`)
  }
  if (type === 11) {
    for (let tries = 0; tries < 40; tries++) {
      const n = ri(rng, 3, 4)
      const ws = Array.from({ length: n }, () => ri(rng, 1, 20))
      const bs = Array.from({ length: n }, () => pick(rng, [2, 4, 5, 10]))
      const ratios = ws.map((w, i) => (w + bs[i]) / bs[i])
      const mx = Math.max(...ratios)
      if (ratios.filter(x => x === mx).length !== 1) continue
      const wi = ratios.indexOf(mx)
      const desc = ws.map((w, i) => `P${i + 1}(wait ${w}, burst ${bs[i]})`).join('; ')
      return mcq(rng, `All these processes are already waiting; no new arrivals occur. Under HRRN, which process runs next? ${desc}`,
        P(wi), ws.map((_, i) => P(i)).filter((_, i) => i !== wi),
        `Ratios (w+b)/b: ${ratios.map((r, i) => `P${i + 1}=${fmt(r)}`).join(', ')}. Highest ratio wins → P${wi + 1}.`, 'Hard')
    }
    return null
  }
  const n = ri(rng, 3, 5)
  let ps = genProcs(rng, n)
  const q = ri(rng, 2, 5)
  const prios = shuffle(rng, [1, 2, 3, 4, 5]).slice(0, n)
  const sim = () => {
    if (type === 1 || type === 2 || type === 8) return fcfs(ps)
    if (type === 3) return nonPre(ps, p => p.bt)
    if (type === 4) return preEmpt(ps, (p, r) => r)
    if (type === 5 || type === 6) return rrSim(ps, q)
    return nonPre(ps, p => prios[p.id - 1])
  }
  if (type <= 7) {
    const wantTAT = type === 2 || type === 6
    let res, avg, guard = 0
    do {
      ps = genProcs(rng, n); res = sim()
      avg = sum(wantTAT ? res.tat : res.wt) / n
    } while (!is2dp(avg) && ++guard < 60)
    if (!is2dp(avg)) return null
    const names: Record<number, string> = {
      1: 'FCFS', 2: 'FCFS', 3: 'non-preemptive SJF', 4: 'preemptive SRTF',
      5: `Round-Robin (quantum ${q} ms)`, 6: `Round-Robin (quantum ${q} ms)`,
      7: 'non-preemptive priority scheduling (smaller number = higher priority)'
    }
    const extra = type === 7 ? ` Priorities: ${ps.map(p => `P${p.id}=${prios[p.id - 1]}`).join(', ')}.` : ''
    const rrNote = type === 5 || type === 6 ? RR_NOTE : ''
    const label = wantTAT ? 'average turnaround time' : 'average waiting time'
    const total = sum(wantTAT ? res.tat : res.wt)
    return mcq(rng, `Processes: ${procTable(ps)}. Using ${names[type]}, the ${label} (in ms) is: ${TIE}${extra}${rrNote}`,
      fmt(avg), [fmt(avg + 1), fmt(avg + 2), fmt(total)],
      `Completion times: ${res.ct.map((c, i) => `P${i + 1}=${c}`).join(', ')}. ${wantTAT ? 'TAT = CT − arrival' : 'WT = TAT − burst'}; sum = ${total}, average = ${total}/${n} = ${fmt(avg)}.`,
      type === 4 || type === 7 ? 'Hard' : 'Medium')
  }
  if (type === 8) {
    const useSjf = chance(rng, 0.5)
    const res = useSjf ? nonPre(ps, p => p.bt) : fcfs(ps)
    const correct = orderStr(res.order)
    const wrongs: string[] = []
    let guard = 0
    while (wrongs.length < 3 && guard++ < 60) {
      const s = orderStr(shuffle(rng, res.order))
      if (s !== correct && !wrongs.includes(s)) wrongs.push(s)
    }
    return mcq(rng, `Processes: ${procTable(ps)}. The Gantt-chart execution order under ${useSjf ? 'non-preemptive SJF' : 'FCFS'} is: ${TIE}`,
      correct, wrongs,
      `Start times: ${res.order.map(i => `P${i + 1}@${res.ct[i] - ps[i].bt}`).join(', ')} → ${correct}.`)
  }
  // type 9: completion time of one process under a random algorithm
  const algos: [string, () => SchedResult, string][] = [
    ['FCFS', () => fcfs(ps), ''],
    ['non-preemptive SJF', () => nonPre(ps, p => p.bt), ''],
    ['preemptive SRTF', () => preEmpt(ps, (p, r) => r), ''],
    [`Round-Robin (quantum ${q} ms)`, () => rrSim(ps, q), RR_NOTE]
  ]
  const [nm, fn, note] = pick(rng, algos)
  const res = fn()
  const i = ri(rng, 0, n - 1)
  return mcq(rng, `Processes: ${procTable(ps)}. Under ${nm}, the completion time of P${i + 1} (in ms) is: ${TIE}${note}`,
    res.ct[i], near(rng, res.ct[i], 5).filter(w => +w > 0),
    `Simulating ${nm}: P${i + 1} finishes at ${res.ct[i]} (TAT ${res.tat[i]}, WT ${res.wt[i]}).`)
}

// ---------- SYNCHRONIZATION helpers ----------
const safeSeq = (need: number[][], alloc: number[][], avail: number[]): number[] | null => {
  const n = need.length
  const work = [...avail], done = Array(n).fill(false), seq: number[] = []
  let progress = true
  while (progress) {
    progress = false
    for (let i = 0; i < n; i++) {
      if (!done[i] && need[i].every((v, j) => v <= work[j])) {
        for (let j = 0; j < 3; j++) work[j] += alloc[i][j]
        done[i] = true; seq.push(i); progress = true
      }
    }
  }
  return seq.length === n ? seq : null
}
const seqValid = (need: number[][], alloc: number[][], avail: number[], seq: number[]): boolean => {
  const work = [...avail]
  for (const i of seq) {
    if (!need[i].every((v, j) => v <= work[j])) return false
    for (let j = 0; j < 3; j++) work[j] += alloc[i][j]
  }
  return true
}

// ---------- SYNCHRONIZATION generator ----------
const synchronization = (rng: RNG) => {
  const type = ri(rng, 1, 10)
  if (type <= 3) {
    const init = ri(rng, 0, 4)
    const k = ri(rng, 8, 14)
    const ops = Array.from({ length: k }, () => (chance(rng, 0.55) ? 'P' : 'V'))
    let s = init, blocked = 0
    const hist = []
    for (const op of ops) {
      if (op === 'P') { if (s > 0) s--; else blocked++ }
      else { if (blocked > 0) blocked--; else s++ }
      hist.push(`${op}→S=${s},B=${blocked}`)
    }
    const stem = `A counting semaphore S starts at ${init}. Execute the sequence ${ops.join(' ')} where P (wait): if S>0 decrement S, else block the caller; V (signal): wake one blocked process if any, else increment S.`
    const sol = `Trace (S=value, B=blocked): ${hist.join('; ')}.`
    if (type === 1) return mcq(rng, `${stem} The final value of S is:`,
      s, near(rng, s, 3).filter(w => +w >= 0), sol)
    if (type === 2) return mcq(rng, `${stem} The number of processes left blocked at the end is:`,
      blocked, near(rng, blocked, 3).filter(w => +w >= 0), sol)
    return mcq(rng, `${stem} At the end, the semaphore value and blocked-process count are:`,
      `S=${s}, blocked=${blocked}`,
      [`S=${s + 1}, blocked=${blocked}`, `S=${s}, blocked=${blocked + 1}`, `S=${Math.max(0, s - 1)}, blocked=${blocked + 1}`],
      sol, 'Hard')
  }
  if (type <= 7) {
    const n = ri(rng, 3, 5)
    const max: number[][] = [], alloc: number[][] = []
    for (let i = 0; i < n; i++) {
      const mr = [ri(rng, 1, 7), ri(rng, 1, 7), ri(rng, 1, 7)]
      max.push(mr); alloc.push(mr.map(v => ri(rng, 0, v)))
    }
    const avail = [ri(rng, 1, 4), ri(rng, 1, 4), ri(rng, 1, 4)]
    const need = max.map((r, i) => r.map((v, j) => v - alloc[i][j]))
    const mat = (m: number[][], label: string) => `${label}: ${m.map((r, i) => `P${i + 1}(${r.join(',')})`).join('; ')}`
    const stem = `Banker's algorithm, resources (R1,R2,R3). ${mat(max, 'Max')}. ${mat(alloc, 'Allocation')}. Available = (${avail.join(',')}).`
    const needQ = () => {
      const i = ri(rng, 0, n - 1), j = ri(rng, 0, 2)
      return mcq(rng, `${stem} Need[P${i + 1}][R${j + 1}] equals:`,
        need[i][j], near(rng, need[i][j], 3).filter(w => +w >= 0),
        `Need = Max − Allocation = ${max[i][j]} − ${alloc[i][j]} = ${need[i][j]}.`)
    }
    if (type === 4) return needQ()
    if (type === 5) {
      const j = ri(rng, 0, 2)
      const held = sum(alloc.map(r => r[j]))
      return mcq(rng, `${stem} The total number of instances of R${j + 1} in the system is:`,
        held + avail[j], near(rng, held + avail[j], 4),
        `Total = allocated (${held}) + available (${avail[j]}) = ${held + avail[j]}.`)
    }
    if (type === 6) {
      const seq = safeSeq(need, alloc, avail)
      if (seq) {
        const correct = orderStr(seq)
        const wrongs: string[] = []
        let guard = 0
        while (wrongs.length < 3 && guard++ < 80) {
          const perm = shuffle(rng, seq)
          const s = orderStr(perm)
          if (s !== correct && !wrongs.includes(s) && !seqValid(need, alloc, avail, perm)) wrongs.push(s)
        }
        if (wrongs.length === 3) return mcq(rng, `${stem} Which of the following is a safe sequence?`,
          correct, wrongs,
          `Start with Work = Available (${avail.join(',')}); a process may run if its Need ≤ Work, then it releases its allocation. Only ${correct} satisfies this at every step.`, 'Hard')
      }
    }
    const cand = need.map((_, i) => i).filter(i => need[i].every((v, j) => v <= avail[j]))
    if (cand.length === 1) return mcq(rng, `${stem} With no further requests, which process can complete first using only the currently available resources?`,
      P(cand[0]), need.map((_, i) => P(i)).filter((_, i) => i !== cand[0]),
      `Only P${cand[0] + 1} has Need (${need[cand[0]].join(',')}) ≤ Available (${avail.join(',')}).`)
    return needQ()
  }
  if (type === 8) {
    const n = ri(rng, 2, 8), k = ri(rng, 2, 6)
    const ans = n * (k - 1) + 1
    return mcq(rng, `${n} processes each need a maximum of ${k} units of a single reusable resource type. The minimum number of units that guarantees deadlock freedom is:`,
      ans, [n * k, n * (k - 1), ans + 1],
      `Worst case: every process holds k−1 = ${k - 1} units → ${n * (k - 1)} held with all waiting. One extra unit lets some process finish: n(k−1)+1 = ${ans}.`)
  }
  if (type === 9) {
    const n = ri(rng, 2, 6), R = ri(rng, n, n * 5)
    const kmax = Math.floor((R - 1) / n) + 1
    return mcq(rng, `A system has ${R} units of one resource type shared by ${n} processes, each with the same maximum need k. The largest k for which deadlock is guaranteed impossible is:`,
      kmax, [kmax + 1, Math.max(1, kmax - 1), Math.floor(R / n)],
      `Deadlock-free iff R ≥ n(k−1)+1 → k ≤ (${R}−1)/${n} + 1 = ${fmt((R - 1) / n + 1)} → largest integer k = ${kmax}.`, 'Hard')
  }
  // type 10: heterogeneous maximum needs
  const n = ri(rng, 3, 4)
  const needs = Array.from({ length: n }, () => ri(rng, 2, 7))
  const ans = sum(needs.map(x => x - 1)) + 1
  return mcq(rng, `${n} processes share one resource type; their maximum needs are ${needs.join(', ')} units respectively. The minimum total units guaranteeing deadlock freedom is:`,
    ans, [sum(needs), ans - 1, ans + 1],
    `Worst case: each holds (max−1): ${needs.map(x => x - 1).join('+')} = ${ans - 1}. One more unit completes some process: ${ans - 1}+1 = ${ans}.`, 'Hard')
}

// ---------- MEMORY MANAGEMENT helpers ----------
const fifoFaults = (ref: number[], f: number) => {
  const frames: number[] = []
  let faults = 0
  for (const p of ref) {
    if (!frames.includes(p)) {
      faults++
      if (frames.length === f) frames.shift()
      frames.push(p)
    }
  }
  return faults
}
const lruFaults = (ref: number[], f: number) => {
  const last = new Map()
  let faults = 0
  for (let t = 0; t < ref.length; t++) {
    const p = ref[t]
    if (!last.has(p)) {
      faults++
      if (last.size === f) {
        let vic = null
        for (const [key, v] of last) if (vic === null || v < last.get(vic)) vic = key
        last.delete(vic)
      }
    }
    last.set(p, t)
  }
  return faults
}
const optFaults = (ref: number[], f: number) => {
  const frames = new Set<number>()
  let faults = 0
  for (let t = 0; t < ref.length; t++) {
    const p = ref[t]
    if (!frames.has(p)) {
      faults++
      if (frames.size === f) {
        let vic = null, far = -1
        for (const q of frames) {
          const nx = ref.indexOf(q, t + 1)
          const d = nx === -1 ? Infinity : nx
          if (d > far) { far = d; vic = q }
        }
        frames.delete(vic!)
      }
      frames.add(p)
    }
  }
  return faults
}

// ---------- MEMORY MANAGEMENT generator ----------
const memoryManagement = (rng: RNG) => {
  const type = ri(rng, 1, 9)
  if (type === 1) {
    const sizes = shuffle(rng, [32, 48, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384, 448, 512]).slice(0, ri(rng, 4, 6))
    const req = pick(rng, [16, 32, 48, 64, 96, 128, 160, 200])
    if (req > Math.max(...sizes)) return null
    const algo = pick(rng, ['first-fit', 'best-fit', 'worst-fit'])
    const fitting = sizes.filter(s => s >= req)
    const hole = algo === 'first-fit' ? sizes.find(s => s >= req)! : algo === 'best-fit' ? Math.min(...fitting) : Math.max(...sizes)
    const correct = `${hole} KB hole, leftover ${hole - req} KB`
    const wrongs = fitting.filter(s => s !== hole).map(s => `${s} KB hole, leftover ${s - req} KB`)
    wrongs.push(`${hole} KB hole, leftover ${req} KB`, `${hole + 16} KB hole, leftover ${hole + 16 - req} KB`, `${hole + 32} KB hole, leftover ${hole + 32 - req} KB`)
    const rule = algo === 'first-fit' ? 'scan from the lowest address and take the first hole that fits'
      : algo === 'best-fit' ? 'take the smallest hole that fits' : 'take the largest hole overall'
    return mcq(rng, `Free holes in address order: ${sizes.join(', ')} KB. A ${req} KB request arrives. Under ${algo}, which hole is allocated and what fragment remains?`,
      correct, wrongs,
      `${algo}: ${rule} → ${hole} KB hole; leftover = ${hole} − ${req} = ${hole - req} KB.`)
  }
  if (type === 2 || type === 3) {
    const k = pick(rng, [10, 11, 12, 13]), psize = 2 ** k
    const addr = ri(rng, 0, 65535)
    const pg = Math.floor(addr / psize), off = addr % psize
    if (type === 2) return mcq(rng, `With a page size of ${human(psize)}, the logical address ${addr} (bytes) maps to:`,
      `page ${pg}, offset ${off}`,
      [`page ${pg + 1}, offset ${off}`, `page ${pg}, offset ${psize - off}`, `page ${off}, offset ${pg}`],
      `page = ⌊${addr}/${psize}⌋ = ${pg}; offset = ${addr} mod ${psize} = ${off}.`)
    const frame = ri(rng, 2, 63)
    const phys = frame * psize + off
    return mcq(rng, `Page size ${human(psize)}. Logical address ${addr} lies in page ${pg}, which is mapped to frame ${frame}. The physical address is:`,
      phys, near(rng, phys, 8),
      `offset = ${addr} mod ${psize} = ${off}; physical = frame×page size + offset = ${frame}×${psize} + ${off} = ${phys}.`)
  }
  if (type === 4) {
    const m = pick(rng, [16, 18, 20, 22, 24]), k = pick(rng, [10, 11, 12])
    const pte = pick(rng, [2, 4, 8])
    const entries = 2 ** (m - k)
    if (chance(rng, 0.5)) return mcq(rng, `A system has a ${m}-bit logical address space and ${human(2 ** k)} pages. How many entries does a single-level page table need?`,
      entries, [2 ** (m - k + 1), 2 ** (m - k - 1), entries * pte],
      `Pages = 2^${m}/2^${k} = 2^${m - k} = ${entries}; one entry per page.`)
    return mcq(rng, `${m}-bit logical address, ${human(2 ** k)} pages, ${pte}-byte page-table entries. The single-level page table size is:`,
      human(entries * pte), [human(entries * pte * 2), human(entries * pte / 2), human(entries)],
      `Entries = 2^${m - k} = ${entries}; size = ${entries}×${pte} bytes = ${human(entries * pte)}.`)
  }
  if (type === 5) {
    const t = pick(rng, [10, 20, 25, 30]), m = pick(rng, [60, 80, 100, 120, 140, 160, 200])
    const h = pick(rng, [0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 0.95])
    const eat = h * (t + m) + (1 - h) * (t + 2 * m)
    return mcq(rng, `TLB search takes ${t} ns, a memory access ${m} ns, and the TLB hit ratio is ${h}. On a TLB miss the page table is read from memory (one extra access); assume no page faults and that the TLB is searched before every access. The effective access time is:`,
      `${fmt(eat)} ns`, [`${fmt(eat + m)} ns`, `${fmt(t + m)} ns`, `${fmt(eat + (1 - h) * m)} ns`],
      `EAT = h(t+m) + (1−h)(t+2m) = ${h}×${t + m} + ${fmt(1 - h)}×${t + 2 * m} = ${fmt(eat)} ns.`, 'Hard')
  }
  if (type === 6 || type === 7) {
    let ref, frames
    if (type === 7) {
      const map = shuffle(rng, [1, 2, 3, 4, 5])
      ref = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5].map(x => map[x - 1])
      frames = pick(rng, [3, 4])
      const f3 = fifoFaults(ref, 3), f4 = fifoFaults(ref, 4)
      const faults = frames === 3 ? f3 : f4
      const other = frames === 3 ? f4 : f3
      return mcq(rng, `Reference string ${ref.join(', ')} with ${frames} frames under FIFO replacement (frames initially empty). The number of page faults is:`,
        faults, [faults + 1, faults - 1, other],
        `FIFO trace: ${faults} faults with ${frames} frames, but ${other} with ${frames === 3 ? 4 : 3} frames — more frames causing more faults is Belady's anomaly.`, 'Hard')
    }
    const len = ri(rng, 8, 14), np = ri(rng, 5, 7)
    ref = Array.from({ length: len }, () => ri(rng, 1, np))
    frames = ri(rng, 3, 4)
    const algo = pick(rng, ['FIFO', 'LRU', 'OPT'])
    const fn = algo === 'FIFO' ? fifoFaults : algo === 'LRU' ? lruFaults : optFaults
    const faults = fn(ref, frames)
    const askHits = chance(rng, 0.3)
    const val = askHits ? len - faults : faults
    return mcq(rng, `Reference string ${ref.join(', ')}; ${frames} frames; ${algo} replacement (frames initially empty). The number of page ${askHits ? 'hits' : 'faults'} is:`,
      val, [val + 1, Math.max(0, val - 1), askHits ? faults : len - faults],
      `${algo} simulation: ${faults} faults and ${len - faults} hits over ${len} references.`, algo === 'OPT' ? 'Hard' : 'Medium')
  }
  if (type === 8) {
    const segs = Array.from({ length: 3 }, () => ({ base: ri(rng, 1, 40) * 1000, limit: pick(rng, [200, 400, 600, 800, 1000]) }))
    const s = ri(rng, 0, 2)
    const valid = chance(rng, 0.75)
    const off = valid ? ri(rng, 0, segs[s].limit - 1) : segs[s].limit + ri(rng, 1, 300)
    const table = segs.map((g, i) => `seg${i}(base ${g.base}, limit ${g.limit})`).join('; ')
    if (valid) return mcq(rng, `Segment table: ${table}. The logical address (segment ${s}, offset ${off}) translates to the physical address:`,
      segs[s].base + off, near(rng, segs[s].base + off, 6),
      `offset ${off} < limit ${segs[s].limit} → physical = base + offset = ${segs[s].base} + ${off} = ${segs[s].base + off}.`)
    return mcq(rng, `Segment table: ${table}. Referencing (segment ${s}, offset ${off}) results in:`,
      'A trap (invalid-address error)',
      ['Normal translation to base + offset', 'A page fault handled by the OS', 'Silent wrap-around to offset 0'],
      `offset ${off} ≥ limit ${segs[s].limit} → the reference is invalid and the hardware traps to the OS.`)
  }
  // type 9: internal fragmentation in the last page
  const psize = pick(rng, [512, 1024, 2048, 4096])
  const pages = ri(rng, 3, 20)
  const rem = ri(rng, 1, psize - 1)
  const size = pages * psize + rem
  const frag = psize - rem
  return mcq(rng, `A process of ${size} bytes is paged with ${psize}-byte pages. The internal fragmentation (wasted bytes) in its last page is:`,
    `${frag} bytes`, [`${rem} bytes`, `${psize} bytes`, `${frag + 1} bytes`],
    `${size} = ${pages}×${psize} + ${rem}; the last page holds ${rem} bytes, wasting ${psize} − ${rem} = ${frag} bytes.`)
}

// ---------- FILE & I/O helpers ----------
const diskMoves = (head: number, req: number[], algo: string, dir: string, maxCyl: number) => {
  const path = [head]
  if (algo === 'FCFS') path.push(...req)
  else if (algo === 'SSTF') {
    let cur = head
    const rem = [...req]
    while (rem.length) {
      rem.sort((a, b) => Math.abs(a - cur) - Math.abs(b - cur) || a - b)
      cur = rem.shift()!
      path.push(cur)
    }
  } else {
    const up = req.filter(x => x >= head).sort((a, b) => a - b)
    const down = req.filter(x => x < head).sort((a, b) => b - a)
    if (algo === 'SCAN') {
      if (dir === 'up') path.push(...up, maxCyl, ...down)
      else path.push(...down, 0, ...up)
    } else if (algo === 'LOOK') {
      if (dir === 'up') path.push(...up, ...down)
      else path.push(...down, ...up)
    } else { // C-SCAN: one-direction service, end-to-end jump counted
      if (dir === 'up') path.push(...up, maxCyl, 0, ...down.slice().reverse())
      else path.push(...down, 0, maxCyl, ...up.slice().reverse())
    }
  }
  let total = 0
  for (let i = 1; i < path.length; i++) total += Math.abs(path[i] - path[i - 1])
  return { total, path }
}

// ---------- FILE & I/O SYSTEMS generator ----------
const fileIO = (rng: RNG) => {
  const type = ri(rng, 1, 7)
  if (type === 1 || type === 2) {
    const head = ri(rng, 20, 179)
    const cnt = ri(rng, 6, 9)
    const set = new Set([head])
    while (set.size < cnt + 1) set.add(ri(rng, 0, 199))
    set.delete(head)
    const req = [...set]
    if (!req.some(x => x > head) || !req.some(x => x < head)) return null
    const algo = type === 2 ? 'SSTF' : pick(rng, ['FCFS', 'SSTF', 'SCAN', 'LOOK', 'C-SCAN'])
    const dir = pick(rng, ['up', 'down'])
    const r = diskMoves(head, req, algo, dir, 199)
    const dirTxt = algo === 'FCFS' || algo === 'SSTF' ? '' : ` The head initially moves toward ${dir === 'up' ? 'larger' : 'smaller'} cylinder numbers.`
    const conv = algo === 'SCAN' ? ' SCAN travels to the end of the disk (0 or 199) before reversing.'
      : algo === 'LOOK' ? ' LOOK reverses at the last request in each direction and never visits the ends unless requested.'
        : algo === 'C-SCAN' ? ' C-SCAN services requests in one direction only; on reaching the end it jumps to the other end (the jump counts as head movement) and continues in the same direction.' : ''
    if (type === 2) {
      const correct = r.path.slice(1).join(' → ')
      const wrongs: string[] = []
      const cand = [req.join(' → '), diskMoves(head, req, 'SCAN', dir, 199).path.slice(1).join(' → ')]
      let guard = 0
      while (cand.length < 8 && guard++ < 20) cand.push(shuffle(rng, req).join(' → '))
      for (const s of cand) if (s !== correct && !wrongs.includes(s) && wrongs.length < 3) wrongs.push(s)
      return mcq(rng, `Disk requests in arrival order: ${req.join(', ')}; head at cylinder ${head}; cylinders 0–199. The SSTF service order (ties resolved toward the smaller cylinder) is:`,
        correct, wrongs,
        `SSTF always serves the nearest pending request: ${correct}. Total movement ${r.total} cylinders.`)
    }
    const others = ['FCFS', 'SSTF', 'SCAN', 'LOOK', 'C-SCAN'].filter(a => a !== algo)
      .map(a => diskMoves(head, req, a, dir, 199).total)
    const wrongs = [...new Set(others)].filter(v => v !== r.total).slice(0, 3)
    return mcq(rng, `Disk requests in arrival order: ${req.join(', ')}; head at cylinder ${head}; cylinders 0–199.${dirTxt}${conv} Total head movement under ${algo} (in cylinders) is:`,
      r.total, wrongs,
      `Path: ${r.path.join(' → ')}; summing |moves| gives ${r.total} cylinders.`, algo === 'FCFS' ? 'Easy' : 'Medium')
  }
  if (type === 3) {
    const seek = ri(rng, 3, 15)
    const rpm = pick(rng, [3000, 6000, 10000, 15000])
    const rot = 60000 / rpm
    const spt = pick(rng, [100, 200, 500])
    const k = ri(rng, 1, spt / 2)
    const transfer = k / spt * rot
    const total = seek + rot / 2 + transfer
    if (!is2dp(transfer) || !is2dp(total)) return null
    return mcq(rng, `A disk rotates at ${rpm} RPM with ${spt} sectors per track. Average seek time is ${seek} ms and average rotational latency is half a revolution. Reading ${k} sectors takes a fraction of a revolution proportional to ${k}/${spt}. The total average access time is:`,
      `${fmt(total)} ms`, [`${fmt(total + rot / 2)} ms`, `${fmt(seek + transfer)} ms`, `${fmt(total + 1)} ms`],
      `Revolution = 60000/${rpm} = ${fmt(rot)} ms; latency = ${fmt(rot / 2)} ms; transfer = (${k}/${spt})×${fmt(rot)} = ${fmt(transfer)} ms; total = ${seek} + ${fmt(rot / 2)} + ${fmt(transfer)} = ${fmt(total)} ms.`, 'Hard')
  }
  if (type === 4) {
    const B = pick(rng, [1024, 2048, 4096]), ptr = 4
    const n = B / ptr, d = pick(rng, [10, 12, 13])
    const variant = ri(rng, 1, 3)
    const stem = `A UNIX inode has ${d} direct pointers plus one single-indirect, one double-indirect and one triple-indirect pointer. Block size ${human(B)}, pointer size ${ptr} bytes.`
    if (variant === 1) return mcq(rng, `${stem} The maximum file size using only direct and single-indirect blocks is:`,
      human((d + n) * B), [human(d * B), human((d + n + 1) * B), human(n * B)],
      `Pointers per indirect block = ${B}/${ptr} = ${n}; blocks = ${d} + ${n} = ${d + n}; size = ${d + n}×${B} = ${human((d + n) * B)}.`)
    if (variant === 2) return mcq(rng, `${stem} How many data blocks can the double-indirect pointer address?`,
      n * n, [n, 2 * n, n * n + n],
      `Single indirect addresses ${n} blocks; double indirect = ${n}×${n} = ${n * n} blocks.`)
    return mcq(rng, `${stem} The maximum file size using direct, single-indirect and double-indirect blocks (no triple) is:`,
      human((d + n + n * n) * B), [human((d + n) * B), human((d + 2 * n + n * n) * B), human(n * n * B)],
      `Blocks = ${d} + ${n} + ${n}² = ${d + n + n * n}; size = ${d + n + n * n}×${B} = ${human((d + n + n * n) * B)}.`, 'Hard')
  }
  if (type === 5) {
    const heads = pick(rng, [2, 4, 8]), tracks = pick(rng, [1024, 2048, 4096]), spt = pick(rng, [64, 128, 256])
    const cap = heads * tracks * spt * 512
    return mcq(rng, `A disk pack has ${heads} recording surfaces, ${tracks} tracks per surface, ${spt} sectors per track and 512 bytes per sector. Its total capacity is:`,
      human(cap), [human(cap / 2), human(cap * 2), human(cap / 8)],
      `Capacity = surfaces×tracks×sectors×bytes = ${heads}×${tracks}×${spt}×512 = ${cap} bytes = ${human(cap)}.`)
  }
  if (type === 6) {
    const B = pick(rng, [512, 1024, 2048]), ptr = 4
    if (chance(rng, 0.5)) {
      const payload = B - ptr
      const blocks = ri(rng, 5, 40), extra = ri(rng, 0, payload - 1)
      const F = blocks * payload + extra
      const need = blocks + (extra > 0 ? 1 : 0)
      return mcq(rng, `Linked file allocation with ${B}-byte blocks; every block spends ${ptr} bytes on the next-block pointer. How many blocks does a ${F}-byte file need?`,
        need, [blocks + 1, Math.ceil(F / B), need + 1],
        `Usable payload per block = ${B} − ${ptr} = ${payload} bytes; ⌈${F}/${payload}⌉ = ${need} blocks.`)
    }
    const n = B / ptr
    return mcq(rng, `Indexed allocation with ${B}-byte blocks and ${ptr}-byte block pointers; each file has exactly one index block. The maximum file size is:`,
      human(n * B), [human(B), human(n * B + B), human((n + 1) * B)],
      `The index block holds ${B}/${ptr} = ${n} pointers → ${n} data blocks → ${n}×${B} = ${human(n * B)}.`)
  }
  // type 7: average rotational latency
  const rpm = pick(rng, [3000, 4500, 6000, 7200, 10000, 15000])
  const lat = 30000 / rpm
  if (!is2dp(lat)) return null
  return mcq(rng, `A disk spins at ${rpm} RPM. Its average rotational latency is:`,
    `${fmt(lat)} ms`, [`${fmt(60000 / rpm)} ms`, `${fmt(lat + 1)} ms`, `${fmt(lat / 2)} ms`],
    `One revolution = 60000/${rpm} = ${fmt(60000 / rpm)} ms; average latency = half a revolution = ${fmt(lat)} ms.`)
}

export const CUET_OS_GENS: Record<string, Generator> = {
  'cpu-scheduling': cpuScheduling,
  'synchronization': synchronization,
  'memory-management': memoryManagement,
  'file-io-systems': fileIO
}

// Curated rows: [question, correct, wrong1, wrong2, wrong3, solution]
export const CUET_OS_BANK: CuratedBank = {
  'os-basics': [
    ['The primary purpose of an operating system is to:', 'Manage hardware resources and provide a convenient interface to users', 'Compile application programs into machine code', 'Design database schemas', 'Increase the clock speed of the CPU', 'The OS is a resource manager (CPU, memory, I/O) and an extended machine offering services to applications.'],
    ['Which of the following is NOT a function of the operating system?', 'Translating high-level source code to machine code', 'Process management', 'Memory management', 'File system management', 'Compilation is done by compilers/language translators, not the OS.'],
    ['In a batch operating system, jobs are:', 'Grouped into batches and executed without user interaction', 'Executed with continuous user interaction', 'Always run in parallel on many CPUs', 'Scheduled by shortest job first only', 'Similar jobs are batched together; the user does not interact with a running batch job.'],
    ['The main advantage of multiprogramming is:', 'Higher CPU utilization by keeping several jobs in memory', 'Guaranteed real-time response', 'Zero context-switch overhead', 'Elimination of the need for an OS', 'When one job waits for I/O, the CPU switches to another job, keeping the CPU busy.'],
    ['Time-sharing systems primarily aim to minimize:', 'Response time for interactive users', 'Total batch turnaround time', 'Disk seek time', 'Compiler execution time', 'The CPU switches rapidly among users so each gets quick interactive response.'],
    ['A hard real-time system is one where:', 'Missing a deadline is a total system failure', 'Deadlines are desirable but occasionally missable', 'Jobs run only at night', 'Users share the CPU by time slices', 'Hard real-time guarantees critical tasks complete within rigid deadlines (e.g., airbag control).'],
    ['Which is an example of a soft real-time system?', 'Multimedia streaming where occasional deadline misses degrade quality but are tolerable', 'Anti-lock braking control', 'Nuclear reactor shutdown control', 'A batch payroll system', 'Soft real-time gives critical tasks priority but tolerates occasional missed deadlines.'],
    ['A distributed operating system makes multiple autonomous computers appear to users as:', 'A single coherent system', 'Independent machines that must be managed separately', 'One CPU with many cores only', 'A batch queue', 'Distribution transparency: users see one system though resources span many machines.'],
    ['A program becomes a process when it is:', 'Loaded into memory and begins execution', 'Written in a high-level language', 'Stored on disk as an executable file', 'Compiled successfully', 'A program is a passive entity on disk; a process is an active executing instance.'],
    ['Which statement about threads is TRUE?', 'Threads of one process share its code, data and open files', 'Each thread has its own separate address space', 'Threads cannot run concurrently', 'A process must contain exactly one thread', 'Threads share the process address space but each has its own stack, registers and program counter.'],
    ['Which item is NOT stored in the Process Control Block (PCB)?', 'The user-level source code of the program', 'Process state', 'Program counter and CPU registers', 'CPU-scheduling information', 'The PCB holds state, PC, registers, scheduling info, memory-management info, accounting and I/O status — not source code.'],
    ['The PCB is also known as the:', 'Task Control Block', 'File Control Block', 'Job Entry Subsystem', 'Translation Lookaside Buffer', 'Different texts call the per-process kernel data structure PCB or TCB.'],
    ['Which is a valid process-state transition?', 'Running → Waiting when the process requests I/O', 'Waiting → Running directly', 'Ready → Waiting without running', 'Terminated → Running', 'A running process blocks on I/O (Running→Waiting); it must return to Ready before running again.'],
    ['A process moves from Running to Ready when:', 'Its time slice expires or a higher-priority process preempts it', 'It requests I/O', 'Its I/O completes', 'It terminates', 'Preemption/interrupt moves Running→Ready; I/O request moves Running→Waiting.'],
    ['When a process\'s I/O operation completes, the process moves from:', 'Waiting to Ready', 'Waiting to Running', 'Ready to Running', 'Running to Terminated', 'I/O completion makes the process eligible again: Waiting→Ready; the scheduler later dispatches it.'],
    ['The transition Ready → Running is performed by the:', 'Dispatcher (short-term scheduler)', 'Compiler', 'Linker', 'Spooler', 'The dispatcher gives CPU control to the process chosen by the short-term scheduler.'],
    ['A context switch is:', 'Saving the state of the current process and loading the saved state of another', 'Switching from user mode to kernel mode only', 'Moving a process from disk to memory', 'Changing the page size', 'Context-switch time is pure overhead; the system does no useful user work while switching.'],
    ['Privileged instructions can execute in:', 'Kernel mode only', 'User mode only', 'Both modes equally', 'Neither mode', 'Dual-mode operation protects the OS: privileged instructions (I/O, halt, mode-set) run only in kernel mode.'],
    ['A system call is:', 'The programmatic interface through which a user program requests OS services', 'A call to any library function', 'A hardware interrupt from a device', 'A jump within the same program', 'System calls (fork, read, write…) trap into the kernel to request protected services.'],
    ['On success, fork() returns to the CHILD process:', '0', 'The child\'s own PID', 'The parent\'s PID', '−1', 'fork returns 0 in the child, the child\'s PID in the parent, and −1 on failure.'],
    ['On success, fork() returns to the PARENT process:', 'The PID of the newly created child', '0', 'The parent\'s own PID', '1', 'The parent receives the child\'s PID so it can track/wait for the child.'],
    ['Immediately after a successful fork(), the child has:', 'A duplicate copy of the parent\'s address space', 'A completely empty address space', 'The parent\'s PID as its own PID', 'No file descriptors', 'The child is a copy of the parent (modern systems use copy-on-write); open file descriptors are inherited.'],
    ['The exec() family of system calls:', 'Replaces the current process image with a new program', 'Creates a new child process', 'Waits for a child to terminate', 'Duplicates the calling process', 'exec overlays the address space with a new program; the PID stays the same.'],
    ['After a successful exec(), the process\'s PID:', 'Remains unchanged', 'Becomes 0', 'Is newly allocated', 'Becomes the parent\'s PID', 'exec replaces the program image but keeps the same process (PID, open files unless marked close-on-exec).'],
    ['The wait() system call makes the parent:', 'Block until one of its children terminates', 'Terminate immediately', 'Create a second child', 'Restart the child', 'wait suspends the parent until a child exits and returns the terminated child\'s PID.'],
    ['A zombie process is one that:', 'Has terminated but whose entry remains in the process table until the parent calls wait', 'Is waiting for I/O', 'Runs forever without yielding', 'Has been swapped out to disk', 'The exit status must be retained for the parent; once reaped via wait, the entry disappears.'],
    ['An orphan process is one whose:', 'Parent has terminated; it is adopted by init (PID 1)', 'Child has terminated', 'PCB has been deleted', 'Time slice expired', 'init periodically reaps orphans so they do not remain zombies.'],
    ['How many total processes exist after TWO consecutive successful fork() calls in one program (no exec/exit)?', '4', '2', '3', '8', 'Each fork doubles the count: 1→2→4 (one original + three children).'],
    ['Which IPC mechanism is the fastest for large data exchange between processes on one machine?', 'Shared memory', 'Pipes', 'Message passing', 'Sockets over loopback', 'After setup, shared-memory access needs no kernel intervention per transfer; pipes/messages copy via the kernel.'],
    ['A pipe in UNIX provides:', 'A unidirectional byte stream between related processes', 'Bidirectional random-access shared files', 'A network-only communication channel', 'Shared physical memory pages', 'Classic pipes are half-duplex producer–consumer byte streams (typically parent↔child).'],
    ['Message passing is especially useful when:', 'Processes reside on different machines with no shared memory', 'Processes share the same address space', 'Maximum bandwidth on one machine is required', 'Only threads communicate', 'Messages travel via the OS/network without requiring shared physical memory.'],
    ['Concurrency means:', 'Multiple tasks make progress in overlapping time periods, possibly on one CPU', 'Multiple tasks literally execute at the same instant on different cores', 'Tasks run strictly one after another', 'Only I/O tasks overlap', 'Parallelism is simultaneous execution (needs multiple cores); concurrency is logical overlap, achievable by interleaving.'],
    ['Spooling (Simultaneous Peripheral Operations On-Line) is typically used for:', 'Queuing jobs for a slow exclusive device like a printer', 'Encrypting files', 'Compiling programs', 'Allocating CPU registers', 'Spooling buffers output to disk so processes need not wait for the slow device.'],
    ['Buffering primarily addresses:', 'Speed mismatch between producer and consumer of a data stream', 'Deadlock between processes', 'CPU scheduling fairness', 'File permission checks', 'A buffer smooths rate differences (e.g., fast CPU vs slow disk) and adapts transfer sizes.'],
    ['The UNIX permission mode 755 corresponds to:', 'rwxr-xr-x', 'rwxrwxrwx', 'rw-r--r--', 'r-xr-xr-x', '7=rwx (owner), 5=r-x (group), 5=r-x (others).'],
    ['In UNIX numeric permissions, the digit 6 represents:', 'rw- (read + write)', 'rwx', 'r-x', '-wx', 'r=4, w=2, x=1; 6 = 4+2 = read and write, no execute.'],
    ['chmod 644 file sets permissions to:', 'rw-r--r--', 'rwxr--r--', 'rw-rw-r--', 'r--r--r--', '6=rw- owner; 4=r-- group; 4=r-- others.'],
    ['A UNIX inode stores:', 'File metadata and block pointers, but NOT the file name', 'The file name and directory path', 'Only the file\'s data blocks', 'The user\'s password', 'Names live in directory entries mapping name→inode number; the inode holds size, permissions, timestamps, block addresses.'],
    ['The shell in UNIX is:', 'A command interpreter that provides the user interface to the kernel', 'The core of the operating system', 'A hardware device driver', 'The file system itself', 'The shell (sh, bash, csh…) reads commands and invokes system calls/programs; it is not part of the kernel.'],
    ['In a microkernel architecture:', 'Only essential functions run in kernel space; other services run as user processes', 'All OS services run in kernel space', 'There is no kernel at all', 'Every device driver must be compiled into the kernel', 'Microkernels keep IPC, basic scheduling and memory handling in the kernel; file systems/drivers run in user space.'],
    ['A monolithic kernel is characterized by:', 'All OS services running together in kernel address space', 'Services split across user-space servers', 'No system-call interface', 'Running only on distributed systems', 'Monolithic kernels (traditional UNIX/Linux) bundle scheduling, memory, file systems and drivers in one kernel image.'],
    ['MS-DOS is best described as a:', 'Single-user, single-tasking operating system', 'Multi-user time-sharing system', 'Hard real-time distributed OS', 'Multi-threaded network OS', 'DOS runs one foreground program at a time for one user, with no memory protection between programs.'],
    ['Which OS is designed from the start for multi-user, multi-tasking operation with strong protection?', 'UNIX', 'MS-DOS', 'CP/M', 'Early Windows 3.1', 'UNIX provides per-user accounts, process isolation, preemptive multitasking and permissions.'],
    ['The degree of multiprogramming is:', 'The number of processes kept in memory at once', 'The number of CPUs in the system', 'The number of threads per process', 'The clock frequency', 'The long-term scheduler controls how many processes reside in memory, i.e., the degree of multiprogramming.'],
    ['The long-term (job) scheduler:', 'Selects jobs from the pool and loads them into memory, controlling the degree of multiprogramming', 'Switches the CPU among ready processes every few ms', 'Swaps processes out to disk', 'Handles page faults', 'It runs infrequently and decides which jobs enter the ready queue.'],
    ['The medium-term scheduler is responsible for:', 'Swapping processes out of memory and back in', 'Choosing the next job from the job pool', 'Dispatching the CPU every quantum', 'Translating logical addresses', 'Medium-term scheduling reduces the degree of multiprogramming by swapping, then reintroduces processes later.'],
    ['Dispatch latency is:', 'The time taken by the dispatcher to stop one process and start another', 'The total turnaround time', 'The I/O waiting time', 'The time to compile a program', 'It is context-switch overhead plus the switch to user mode and jump to the right location.'],
    ['An I/O-bound process typically:', 'Has many short CPU bursts and spends most time waiting for I/O', 'Has one long CPU burst', 'Never blocks', 'Uses no memory', 'I/O-bound processes alternate brief computation with frequent I/O; CPU-bound ones compute for long stretches.'],
    ['User-level threads are:', 'Managed by a thread library in user space without kernel awareness', 'Scheduled directly by the kernel', 'Always slower to create than processes', 'Identical to kernel threads', 'The kernel sees only the process; the library multiplexes user threads, so creation/switching is cheap.'],
    ['Which is NOT shared among threads of the same process?', 'Stack and registers', 'Code section', 'Data section', 'Open files', 'Each thread needs its own stack, register set and program counter; code, data and files are shared.'],
    ['A trap (exception) differs from a hardware interrupt in that a trap is:', 'Synchronous, caused by the executing instruction (e.g., divide by zero or a system call)', 'Asynchronous, caused by a device', 'Always fatal to the process', 'Generated only by the timer', 'Traps arise from instruction execution; interrupts arrive asynchronously from devices.'],
    ['The mode bit value 0 conventionally indicates:', 'Kernel mode', 'User mode', 'Interrupt disabled', 'A zombie process', 'In the classic convention 0 = kernel (monitor) mode, 1 = user mode.'],
    ['Which of these is a system call rather than a library function?', 'fork()', 'printf()', 'strlen()', 'malloc()', 'printf/strlen/malloc are C library routines (malloc may invoke brk/mmap internally); fork is a direct OS interface.'],
    ['Parameters can be passed to the OS during a system call via:', 'Registers, a memory block/table whose address is in a register, or the stack', 'Only CPU registers', 'Only the stack', 'Only global variables', 'All three methods are used; block/stack passing handles more parameters than registers allow.'],
    ['The bootstrap program that loads the OS kernel at power-on is typically stored in:', 'ROM/firmware', 'The swap partition', 'A user directory', 'The page table', 'Firmware (BIOS/UEFI boot code) initializes hardware and loads the bootloader, which loads the kernel.'],
    ['Which part of the OS must remain resident in main memory at all times?', 'The kernel', 'The shell', 'The compiler', 'User applications', 'The kernel handles interrupts and system calls continuously, so it stays in memory; other components can be transient.'],
    ['In a network operating system, each machine:', 'Runs its own OS and users are aware of the separate machines', 'Appears as part of one transparent single system', 'Has no local storage', 'Must use the same CPU architecture', 'Unlike a distributed OS, a NOS offers file sharing/remote login but machines remain visibly autonomous.'],
    ['Symmetric multiprocessing (SMP) means:', 'All processors are peers and any can run any task including OS functions', 'One master processor controls all slaves', 'Only I/O runs on secondary processors', 'Processors never share memory', 'SMP has no master–slave hierarchy; each CPU self-schedules from the ready queue.'],
    ['Clustered systems differ from SMP mainly because clusters:', 'Combine two or more independent computers (nodes) sharing storage via a network', 'Share one memory bus tightly', 'Use a single CPU', 'Cannot provide high availability', 'Clusters couple whole machines (often via SAN) for high availability and scalable performance.'],
    ['Graceful degradation in a multiprocessor system means:', 'The system continues functioning (slower) when some hardware fails', 'Performance improves when hardware fails', 'All processes are killed on any failure', 'The OS switches to batch mode', 'Failure of one component reduces capability proportionally rather than halting the whole system.'],
    ['fork() followed by exec() in the child is the standard UNIX pattern for:', 'Launching a new program while keeping the parent running', 'Terminating the parent', 'Creating a thread', 'Sharing memory between processes', 'fork duplicates the process; exec then overlays the child with the desired new program.'],
    ['The wait() system call, on success, returns:', 'The PID of the terminated child whose status was collected', '0', 'The parent\'s PID', 'The child\'s exit code directly as its return value', 'wait returns the reaped child\'s PID; the exit status is written through the status pointer argument.'],
    ['Which event causes a switch from user mode to kernel mode?', 'A system call, interrupt or trap', 'An ordinary arithmetic instruction', 'A local variable assignment', 'A function call within the program', 'Only events requiring OS intervention (syscalls, interrupts, exceptions) enter kernel mode.'],
    ['Multiprogramming and multiprocessing differ in that multiprocessing:', 'Uses two or more CPUs to execute processes truly simultaneously', 'Keeps several programs in memory on one CPU', 'Is another name for batching', 'Requires no OS', 'Multiprogramming interleaves on one CPU; multiprocessing adds hardware parallelism.'],
    ['The main drawback of a pure batch system is:', 'No interaction between user and running job; long turnaround for debugging', 'Excessive context switches', 'Too much user interaction', 'Inability to use printers', 'Users submit jobs and wait for output; they cannot intervene while the job runs.'],
    ['An embedded operating system is designed to:', 'Perform a dedicated function within a larger device, often with resource constraints', 'Serve thousands of interactive users', 'Maximize throughput on mainframes', 'Replace the BIOS', 'Embedded OSes (e.g., in cars, appliances) are tailored, compact and often real-time.'],
    ['POSIX is:', 'A standard API specification for portable UNIX-like operating systems', 'A CPU architecture', 'A file system format', 'A scheduling algorithm', 'POSIX defines system-call/API interfaces (e.g., pthreads, fork semantics) so programs port across UNIX-like systems.'],
    ['Which scheduler runs most frequently?', 'Short-term (CPU) scheduler', 'Long-term scheduler', 'Medium-term scheduler', 'Job scheduler', 'The short-term scheduler selects a ready process on every dispatch — potentially every few milliseconds.'],
    ['In UNIX, a file\'s name is stored in:', 'The directory entry that maps the name to an inode number', 'The inode itself', 'The superblock only', 'The file\'s first data block', 'Directories are name→inode maps; this is why hard links (several names, one inode) are possible.'],
    ['A process in the Ready state is:', 'Waiting only for the CPU to be assigned', 'Waiting for an I/O event', 'Currently executing', 'Finished execution', 'Ready processes have everything they need except the processor.'],
    ['Which is TRUE about the kernel?', 'It is the core program of the OS with complete control over the system', 'It is an optional user application', 'It runs only during boot', 'It cannot access hardware directly', 'The kernel manages memory, processes, devices and files, running in privileged mode for the system\'s lifetime.'],
    ['Hybrid kernels (e.g., Windows NT, macOS XNU) combine:', 'Monolithic performance with microkernel-style modularity', 'Batch and spooling', 'Two CPUs in one chip', 'FAT and NTFS', 'Hybrids keep most services in kernel space for speed but structure them modularly, with some user-space subsystems.'],
    ['The concurrent execution of threads on multiple cores at the same instant is called:', 'Parallelism', 'Concurrency only', 'Spooling', 'Pipelining', 'Parallelism = literal simultaneous execution; concurrency = overlapping progress, which may be interleaved on one core.'],
    ['A process image typically does NOT include:', 'The PCB of a different process', 'Code (text) section', 'Stack', 'Heap', 'A process image = text + data + heap + stack (+ shared regions); its own PCB describes it but other processes\' PCBs are separate.'],
    ['Which transition is IMPOSSIBLE in the standard five-state process model?', 'Waiting → Running', 'Running → Ready', 'Ready → Running', 'Running → Waiting', 'A blocked process must first become Ready (I/O done) and then be dispatched; it cannot jump straight to Running.'],
    ['The chief benefit of multithreading within a process is:', 'Responsiveness and cheap resource sharing among concurrent tasks', 'Complete memory isolation between threads', 'Elimination of all synchronization needs', 'Larger address space', 'Threads share memory/files, creation and switching are cheaper than processes, and UI work can continue during blocking calls.'],
    ['Dual-mode (user/kernel) operation primarily provides:', 'Protection of the OS and critical resources from errant user programs', 'Faster arithmetic', 'More address space', 'Automatic garbage collection', 'Privileged operations and protected memory are accessible only in kernel mode, isolating faults.'],
    ['Spooling differs from ordinary buffering because spooling:', 'Overlaps I/O of one job with computation of others using a disk queue for an exclusive device', 'Uses only CPU registers', 'Is used solely for keyboards', 'Requires no disk', 'A spool (e.g., print queue) lets many processes "use" a non-sharable device concurrently by queuing their output.'],
    ['Which OS type gives the shortest guaranteed response to external events?', 'Real-time OS', 'Batch OS', 'Time-sharing OS', 'Network OS', 'Real-time systems are designed around deadline guarantees; time-sharing optimizes average response, not guarantees.'],
    ['init (PID 1) in UNIX is:', 'The first user-space process, ancestor of all others, which reaps orphans', 'A hardware interrupt handler', 'The kernel scheduler itself', 'A shell script that must never exit', 'The kernel starts init at boot; it launches system services and adopts orphaned processes.'],
    ['A system call differs from a normal function call because it:', 'Transitions to kernel mode and runs protected OS code', 'Is always faster', 'Cannot take arguments', 'Never returns', 'The trap switches privilege level so the OS can safely perform the requested service on the caller\'s behalf.'],
    ['Which memory region of a process grows dynamically toward higher addresses for malloc/new allocations?', 'Heap', 'Stack', 'Text segment', 'PCB', 'The heap is the dynamically allocated region; the stack typically grows in the opposite direction.'],
    ['In the five-state model, a process is in the Terminated state when it:', 'Has finished execution and its resources are being reclaimed', 'Is waiting for I/O', 'Is ready but not dispatched', 'Has just been created', 'Terminated processes have completed (or been killed); the OS frees their resources.'],
    ['Which statement about programs and processes is correct?', 'One program can give rise to many processes (e.g., several users running the same editor)', 'Each program can have at most one process ever', 'A process is stored permanently on disk', 'Programs contain PCBs', 'A program is passive code; each execution instance is a distinct process with its own state.'],
    ['The file permission number for rwxr-x--- is:', '750', '755', '770', '650', 'rwx=7, r-x=5, ---=0 → 750.'],
    ['Which component translates every logical address to a physical address at run time?', 'Memory Management Unit (MMU)', 'Arithmetic Logic Unit', 'DMA controller', 'Shell', 'The MMU hardware performs run-time address translation (e.g., via base/limit or page tables).'],
    ['Asymmetric multiprocessing is characterized by:', 'A master processor assigning work to slave processors', 'All processors being peers', 'Having no shared memory', 'Using only one processor', 'In master–slave SMP variants, one CPU runs the OS and distributes tasks to the others.'],
    ['Which is an example of a distributed system advantage?', 'Resource sharing and reliability through replication across nodes', 'Zero communication cost', 'No need for any network', 'Simpler security than a single machine', 'Distributed systems share resources, scale incrementally and survive node failures, at the cost of communication complexity.'],
    ['The New state in the process lifecycle means:', 'The process is being created (admitted) but is not yet ready to run', 'The process is executing its first instruction', 'The process is blocked on I/O', 'The process has exited', 'New→Ready occurs once the OS admits the process and sets up its PCB and resources.'],
    ['Which call would a shell typically use to run a command in the foreground?', 'fork(), exec() in the child, and wait() in the parent', 'exec() directly without fork', 'wait() alone', 'fork() twice with no exec', 'fork creates the child, exec loads the command, and wait makes the shell pause until it finishes (foreground).']
  ],
  'cpu-scheduling': [
    ['FCFS scheduling is:', 'Non-preemptive; processes run in arrival order', 'Preemptive with a time quantum', 'Based on burst-time prediction', 'Priority-based with aging', 'Once the CPU is given to a process under FCFS, it keeps it until termination or I/O block.'],
    ['The convoy effect is associated with:', 'FCFS, where short processes wait behind one long CPU-bound process', 'Round-Robin with a small quantum', 'SRTF', 'HRRN', 'One big process holds the CPU while many short ones queue, hurting average waiting time and utilization.'],
    ['Which algorithm provably gives the minimum average waiting time for a given set of processes (non-preemptive, known bursts)?', 'SJF', 'FCFS', 'Round-Robin', 'Priority without aging', 'SJF is optimal: moving a short job before a long one reduces waiting more than it increases the long job\'s wait.'],
    ['The main practical difficulty with SJF is:', 'Knowing the length of the next CPU burst in advance', 'It is preemptive by definition', 'It cannot handle I/O', 'It always starves short jobs', 'Burst lengths must be predicted (e.g., exponential averaging of past bursts).'],
    ['SRTF is:', 'The preemptive version of SJF, choosing the smallest remaining time', 'Non-preemptive SJF', 'FCFS with priorities', 'Round-Robin with variable quantum', 'A newly arrived shorter-remaining job preempts the running process under SRTF.'],
    ['Starvation in priority scheduling is solved by:', 'Aging — gradually raising the priority of long-waiting processes', 'Increasing the quantum', 'Using FCFS instead of priorities for everyone', 'Disabling preemption permanently', 'Aging guarantees every process eventually reaches high enough priority to run.'],
    ['Round-Robin scheduling is designed primarily for:', 'Time-sharing systems needing fair, responsive CPU sharing', 'Batch systems maximizing throughput', 'Hard real-time deadline guarantees', 'Minimizing disk seeks', 'Each process gets a fixed quantum cyclically, giving bounded response times.'],
    ['If the RR time quantum is very large (larger than every CPU burst), RR degenerates to:', 'FCFS', 'SJF', 'SRTF', 'Priority scheduling', 'No process is ever preempted mid-burst, so execution follows arrival/queue order like FCFS.'],
    ['If the RR time quantum is extremely small, the problem is:', 'Excessive context-switch overhead relative to useful work', 'Starvation of short jobs', 'Convoy effect', 'Unbounded waiting for the longest job', 'The CPU spends most of its time switching; the quantum should be large compared with switch time.'],
    ['A common RR design rule is that the quantum should be:', 'Large enough that ~80% of CPU bursts are shorter than the quantum', 'Smaller than the context-switch time', 'Equal to the longest burst', 'Exactly 1 ms always', 'Most jobs then finish within one quantum, keeping switch overhead low while preserving responsiveness.'],
    ['Turnaround time of a process equals:', 'Completion time − arrival time', 'Burst time only', 'Waiting time − burst time', 'First dispatch time − arrival time', 'TAT spans the whole stay in the system: waiting + execution (and I/O if counted).'],
    ['Waiting time of a process equals:', 'Turnaround time − burst time', 'Completion time − arrival time', 'Arrival time − burst time', 'Response time + burst time', 'WT is the time spent in the ready queue: TAT minus the service (burst) time.'],
    ['Response time in scheduling is:', 'Time from submission/arrival until the FIRST response (first dispatch)', 'Time until final completion', 'Total time in the ready queue', 'Burst time divided by quantum', 'Interactive systems care about first response; RR bounds it, FCFS does not.'],
    ['Throughput as a scheduling criterion means:', 'Number of processes completed per unit time', 'Fraction of time the CPU is busy', 'Average waiting time', 'Time to first response', 'Throughput measures completed work rate; utilization measures busyness.'],
    ['Which set lists only NON-preemptive algorithms?', 'FCFS and non-preemptive SJF', 'SRTF and RR', 'RR and preemptive priority', 'SRTF and FCFS', 'FCFS and plain SJF run a burst to completion/block; SRTF, RR and preemptive priority can interrupt.'],
    ['Which algorithm can preempt a running process?', 'SRTF', 'FCFS', 'Non-preemptive SJF', 'Non-preemptive priority', 'SRTF preempts when a new arrival has a shorter remaining burst than the current process.'],
    ['HRRN selects the process with the highest:', '(Waiting time + burst time) / burst time', 'Burst time / waiting time', 'Waiting time × burst time', 'Priority number', 'The response ratio favors short jobs but grows with waiting, so long jobs are never starved.'],
    ['HRRN avoids starvation because:', 'A long-waiting process\'s response ratio keeps increasing until it wins', 'It always picks the shortest job', 'It uses a fixed quantum', 'It ignores waiting time', 'Ratio = (w+b)/b grows without bound as w grows, guaranteeing eventual service (built-in aging).'],
    ['In multilevel queue scheduling:', 'Processes are permanently assigned to queues (e.g., foreground/background) with fixed priority between queues', 'Processes freely migrate between queues every quantum', 'All queues share one RR quantum', 'Queues are ordered by burst length only', 'Each queue may use its own algorithm; scheduling between queues is usually fixed-priority preemptive.'],
    ['Multilevel feedback queues differ from multilevel queues by:', 'Allowing processes to move between queues based on behavior (aging, CPU usage)', 'Using only FCFS', 'Forbidding preemption', 'Having a single queue', 'Feedback queues adapt: CPU-hogs sink to lower queues, waiting jobs can be promoted — the most general scheduler.'],
    ['The Gantt chart is used to:', 'Visualize the schedule: which process runs on the CPU over time', 'Plot page faults', 'Show memory holes', 'Track disk head movement', 'Bars show start/finish times, from which waiting and turnaround times are computed.'],
    ['CPU utilization as a criterion means:', 'Keeping the CPU as busy as possible (percentage of busy time)', 'Completing the most processes', 'Minimizing response time', 'Maximizing the quantum', 'Utilization = busy time / total time; multiprogramming raises it by overlapping I/O waits.'],
    ['Priority scheduling can be based on:', 'Internal factors (time limits, memory needs) or external factors (user importance, payment)', 'Only burst length', 'Only arrival time', 'Only process size on disk', 'Priorities may be computed internally by the OS or set externally by administrators/users.'],
    ['In non-preemptive priority scheduling, when the CPU frees up, the scheduler picks:', 'The highest-priority process among those that have arrived', 'The process with the shortest burst', 'The earliest arrival regardless of priority', 'A random ready process', 'Priority orders the ready queue; ties are commonly broken by FCFS.'],
    ['Which criterion does an interactive time-sharing system prioritize most?', 'Response time', 'Throughput', 'CPU utilization', 'Turnaround time of batch jobs', 'Users need quick first responses; batch systems instead optimize turnaround/throughput.'],
    ['The dispatcher differs from the scheduler in that the dispatcher:', 'Actually performs the context switch and hands the CPU to the chosen process', 'Chooses which process should run next', 'Predicts burst lengths', 'Sets priorities', 'Scheduler = decision maker; dispatcher = mechanism that enacts the decision (dispatch latency).'],
    ['Exponential averaging is used in scheduling to:', 'Predict the next CPU burst from previous bursts', 'Compute page-table size', 'Age priorities', 'Choose the RR quantum automatically', 'τ(n+1) = α·t(n) + (1−α)·τ(n) blends the latest burst with the historical estimate for SJF/SRTF.'],
    ['For RR with n ready processes and quantum q, each process waits at most:', '(n−1)·q before its next turn', 'n·q + burst time', 'q/n', 'n/q', 'In one cycle every other process runs at most q, so the gap between turns is bounded by (n−1)q.'],
    ['Which scheduling algorithm may cause starvation of long jobs?', 'SJF/SRTF when short jobs keep arriving', 'FCFS', 'RR', 'HRRN', 'A steady stream of short jobs can indefinitely postpone long ones; FCFS/RR/HRRN guarantee eventual service.'],
    ['In preemptive priority scheduling, a newly arrived higher-priority process:', 'Immediately takes the CPU from the running lower-priority process', 'Waits until the current burst finishes', 'Is placed at the tail of the ready queue', 'Runs only after aging', 'Preemption means the scheduler re-evaluates on arrival and switches if the newcomer outranks the runner.']
  ],
  'synchronization': [
    ['A race condition occurs when:', 'The outcome depends on the uncontrolled order/timing of concurrent accesses to shared data', 'Two processes deadlock', 'A process waits for I/O', 'The CPU switches modes', 'Concurrent read-modify-write without synchronization makes results timing-dependent.'],
    ['The critical-section problem requires mutual exclusion, progress, and:', 'Bounded waiting', 'Maximum throughput', 'Priority inversion', 'Preemption', 'Bounded waiting caps how many times others may enter before a waiting process gets its turn.'],
    ['The progress requirement states that:', 'If no process is in its critical section, only processes not in their remainder sections decide who enters next, and the choice cannot be postponed indefinitely', 'Every process must enter within one quantum', 'Processes must enter in arrival order', 'At most one process may ever be ready', 'Idle critical sections must be filled promptly by contenders; unrelated processes cannot block entry.'],
    ['Mutual exclusion means:', 'At most one process executes in its critical section at a time', 'All processes enter together', 'No process ever waits', 'Processes alternate strictly', 'If one process is in the CS, no other may enter until it leaves.'],
    ['Peterson\'s solution synchronizes:', 'Two processes using shared flag[] and turn variables', 'Any number of processes with one semaphore', 'Only kernel threads', 'Producer and consumer with a buffer', 'Each sets its flag and yields turn; entry requires the other\'s flag down OR turn favoring you.'],
    ['Peterson\'s solution satisfies:', 'Mutual exclusion, progress and bounded waiting', 'Mutual exclusion only', 'Progress only', 'None of the requirements', 'Classically it meets all three critical-section requirements for two processes.'],
    ['A semaphore is:', 'An integer accessed only via atomic wait (P) and signal (V) operations', 'A hardware register', 'A scheduling queue', 'A type of lock-free buffer', 'P decrements/blocks when non-positive; V increments/wakes a waiter — both indivisible.'],
    ['A counting semaphore differs from a binary semaphore in that it:', 'Can range over any non-negative integer, controlling access to multiple resource instances', 'Only takes values 0 and 1', 'Cannot block processes', 'Is always owned by one thread', 'Binary semaphores act like locks (0/1); counting semaphores track N available units.'],
    ['The key difference between a mutex and a binary semaphore is:', 'A mutex has ownership — only the locking thread may unlock it', 'A mutex can count above 1', 'A binary semaphore cannot block', 'They are identical in every respect', 'Semaphores may be signaled by any thread (signaling use); mutexes enforce lock/unlock by the same owner.'],
    ['A spinlock is characterized by:', 'Busy waiting — the thread loops testing the lock instead of sleeping', 'Blocking the thread in a wait queue', 'Being usable only in user mode', 'Never needing atomic instructions', 'Spinning wastes CPU but avoids context-switch cost; good for very short waits on multiprocessors.'],
    ['The test-and-set instruction helps synchronization because it:', 'Atomically reads a memory location and sets it to true in one indivisible step', 'Tests two locks at once', 'Sets the CPU clock', 'Disables all interrupts permanently', 'Hardware atomicity lets software build mutual-exclusion locks without race windows.'],
    ['A monitor is:', 'A high-level construct allowing only one process to be active inside it at a time, with condition variables', 'A hardware cache', 'A type of semaphore with value 2', 'A scheduling algorithm', 'Monitors encapsulate shared data + procedures; the compiler/runtime enforces mutual exclusion.'],
    ['Condition variables within monitors support:', 'wait (block until signaled) and signal (wake one waiter)', 'P and V on integers', 'Direct CPU dispatch', 'File locking', 'A process waiting on a condition releases the monitor so others can enter and eventually signal.'],
    ['In the bounded-buffer producer–consumer solution, the semaphores are initialized as:', 'mutex=1, empty=n (buffer size), full=0', 'mutex=0, empty=0, full=n', 'mutex=1, empty=0, full=n', 'mutex=n, empty=1, full=1', 'Initially the buffer is empty: n empty slots, 0 full slots, and the mutex is free.'],
    ['In producer–consumer, the producer must wait on:', 'empty (and then mutex) before inserting an item', 'full before inserting', 'mutex only', 'No semaphore at all', 'empty counts free slots; waiting on it blocks the producer when the buffer is full.'],
    ['Which is NOT one of the four necessary conditions for deadlock?', 'Preemption', 'Mutual exclusion', 'Hold and wait', 'Circular wait', 'The four are mutual exclusion, hold-and-wait, NO preemption, and circular wait.'],
    ['Deadlock prevention by attacking hold-and-wait requires a process to:', 'Request all needed resources at once, or hold none while requesting', 'Release resources randomly', 'Wait in a circular chain', 'Never request resources', 'All-or-nothing allocation (or release-before-request) breaks the hold-and-wait condition.'],
    ['Circular wait is prevented by:', 'Imposing a total ordering on resource types and requesting in increasing order', 'Allowing preemption of the CPU', 'Using bigger buffers', 'Aging', 'Ordered acquisition makes a cycle impossible: a holder of a high-numbered resource cannot wait for a lower one.'],
    ['Deadlock avoidance (e.g., Banker\'s algorithm) requires:', 'Advance knowledge of each process\'s maximum resource claims', 'No knowledge at all', 'Detecting cycles after they form', 'Killing processes randomly', 'With Max declared, the OS grants requests only when the resulting state stays safe.'],
    ['A safe state is one where:', 'There exists a sequence in which every process can obtain its max needs and finish', 'No process ever waits', 'All resources are free', 'A cycle exists in the graph', 'Safe ⇒ no deadlock possible; unsafe does NOT mean deadlocked, only that deadlock could occur.'],
    ['In a resource-allocation graph with single-instance resources, a cycle implies:', 'Deadlock', 'Merely contention', 'Starvation only', 'Nothing', 'With one instance per type, a cycle is necessary AND sufficient for deadlock.'],
    ['With multiple instances per resource type, a cycle in the RAG means:', 'Deadlock is possible but not certain', 'Deadlock is certain', 'The state is safe', 'No process is waiting', 'A cycle is necessary but not sufficient; processes outside the cycle may release needed instances.'],
    ['The dining-philosophers problem illustrates:', 'Deadlock/starvation when each of 5 philosophers picks up the left chopstick simultaneously', 'Page replacement', 'CPU convoy effect', 'Disk arm scheduling', 'All hold one chopstick and wait for the right — circular wait; fixes include limiting to 4 diners or odd/even ordering.'],
    ['Which is a valid solution to dining philosophers?', 'Allow at most four philosophers at the table, or make odd philosophers pick right-first', 'Give each philosopher one chopstick', 'Let everyone grab the left first', 'Remove all chopsticks', 'At most 4 diners guarantees someone can get two chopsticks; asymmetric ordering breaks circular wait.'],
    ['Starvation differs from deadlock in that a starved process:', 'Could proceed in principle but is indefinitely bypassed by the scheduler/policy', 'Is part of a circular wait', 'Holds no resources ever', 'Has terminated', 'Deadlock = a closed group blocks itself; starvation = an open-ended policy failure (fixable by aging).'],
    ['Livelock occurs when processes:', 'Keep changing state in response to each other without making progress', 'Are blocked forever on a semaphore', 'Terminate together', 'Run with no synchronization', 'Unlike deadlock, livelocked processes are active (e.g., two people politely stepping aside repeatedly) but never advance.'],
    ['Deadlock detection-and-recovery typically uses:', 'A wait-for graph / detection algorithm plus recovery by termination or rollback', 'Aging priorities', 'Banker\'s safety check before every grant', 'Larger time quanta', 'Detection lets deadlock happen, finds cycles, then recovers (kill processes or preempt resources).'],
    ['The Banker\'s algorithm Need matrix is computed as:', 'Max − Allocation', 'Allocation − Max', 'Available + Allocation', 'Max + Available', 'Need[i][j] is how many more units of Rj process i may still request.'],
    ['In the Banker\'s algorithm, when a process finishes it:', 'Returns all its allocated resources to Available', 'Keeps its resources forever', 'Doubles Available', 'Resets Max to zero', 'Work = Work + Allocation[i]; this release is what lets later processes in the safe sequence proceed.'],
    ['A semaphore initialized to 1 used for mutual exclusion is called a:', 'Binary semaphore (lock)', 'Counting semaphore with range 0..n', 'Barrier', 'Condition variable', 'Value 1 = unlocked; P acquires (→0), V releases (→1); contenders block at 0.'],
    ['Priority inversion is handled by:', 'Priority inheritance — the low-priority lock holder temporarily inherits the waiter\'s high priority', 'Aging all processes equally', 'Disabling interrupts', 'Increasing the quantum', 'Inheritance lets the holder finish and release the lock quickly so the high-priority waiter can run.'],
    ['The atomicity of P and V operations is essential because:', 'Two concurrent P/V operations could otherwise interleave and corrupt the semaphore value', 'They are slow operations', 'They always block', 'They run in user mode', 'Without indivisibility, two processes could both see S=1 and both enter — breaking mutual exclusion.']
  ],
  'memory-management': [
    ['A logical (virtual) address is:', 'The address generated by the CPU, translated to a physical address by the MMU', 'The address on the memory bus', 'Always equal to the physical address', 'Stored permanently in the PCB', 'Programs see logical addresses; the MMU maps them to physical locations at run time.'],
    ['Address binding at execution time requires:', 'Hardware support (MMU) so the process can be moved during execution', 'No hardware at all', 'Recompilation for each move', 'Fixed partitions only', 'Compile/load-time binding fixes addresses early; execution-time binding uses base/page registers to relocate dynamically.'],
    ['Dynamic loading means:', 'A routine is loaded into memory only when it is first called', 'All routines load at start', 'Routines are linked at compile time', 'The OS loads every library twice', 'Unused routines never load, improving memory utilization — useful for large, rarely used code paths.'],
    ['Dynamic linking defers linking of library routines until:', 'Run time, with a stub that locates/loads the shared library routine', 'Compile time', 'Boot time', 'Swap time', 'Shared libraries (e.g., .so/.dll) are linked on first use and can be shared across processes.'],
    ['Swapping is:', 'Temporarily moving a process out of main memory to backing store and back later', 'Exchanging two CPU registers', 'Copying pages between frames', 'Linking two programs', 'The medium-term scheduler swaps processes to relieve memory pressure.'],
    ['Internal fragmentation is:', 'Wasted space INSIDE an allocated partition/page (allocation larger than request)', 'Free space scattered between allocations', 'Fragmentation of the disk only', 'Unused page-table entries', 'Fixed partitions and paging leave unused bytes within the last allocated unit.'],
    ['External fragmentation is:', 'Enough total free memory exists, but it is split into non-contiguous holes', 'Wasted bytes inside the last page', 'A page-table overflow', 'TLB misses', 'Variable-partition schemes scatter free holes; a large request may fail despite sufficient total free space.'],
    ['Compaction addresses external fragmentation by:', 'Shuffling memory contents to place all free memory in one large block', 'Shrinking page size', 'Increasing the TLB', 'Killing processes', 'Compaction needs execution-time (dynamic) relocation so processes can be moved.'],
    ['Among first-fit, best-fit and worst-fit, generally the fastest is:', 'First-fit', 'Best-fit', 'Worst-fit', 'All are equally fast', 'First-fit stops at the first adequate hole; best/worst typically search the whole list.'],
    ['Best-fit allocation chooses:', 'The smallest hole that is big enough', 'The first hole big enough', 'The largest hole', 'A random hole', 'Best-fit minimizes the leftover fragment but may leave many tiny unusable slivers.'],
    ['Worst-fit allocation chooses:', 'The largest available hole', 'The smallest adequate hole', 'The first adequate hole', 'The hole nearest the CPU', 'The idea is that the leftover from the biggest hole stays large enough to be useful.'],
    ['Paging eliminates:', 'External fragmentation', 'Internal fragmentation', 'All fragmentation of every kind', 'Page-table overhead', 'Any free frame fits any page, so no external fragmentation; the last page may waste space internally.'],
    ['In paging, internal fragmentation occurs:', 'In the last page of a process, on average half a page per process', 'In every frame equally', 'Only in the page table', 'Never', 'If a process needs 5.25 pages, the sixth frame is only 25% used — 75% of one page wasted.'],
    ['Page sizes are always powers of two because:', 'The logical address then splits into page number and offset with no division hardware', 'Disks require it', 'It reduces page faults', 'The TLB demands it', 'High-order bits = page number, low-order bits = offset; translation becomes concatenation.'],
    ['A page table is:', 'A per-process structure mapping page numbers to frame numbers', 'Shared by all processes identically', 'Stored only on disk', 'A list of free holes', 'Each process has its own logical→physical mapping; the PTBR points to its table.'],
    ['The TLB is:', 'A small, fast associative cache of recent page-table entries', 'A disk buffer', 'The page table itself', 'A register holding the page size', 'On a TLB hit the frame number is available immediately, skipping the memory-resident page-table access.'],
    ['With a single-level page table in memory and no TLB, each data access requires:', 'Two memory accesses (page table, then data)', 'One memory access', 'Three memory accesses', 'Zero memory accesses', 'First fetch the frame number from the page table, then access the actual data.'],
    ['Multilevel paging is used to:', 'Avoid allocating one huge contiguous page table by paging the page table itself', 'Increase page size', 'Eliminate page faults', 'Replace the TLB', 'Only the needed portions of the page table must reside in memory; outer levels index inner tables.'],
    ['An inverted page table has:', 'One entry per physical frame, indexed by (pid, page number)', 'One entry per logical page of each process', 'No entries at all', 'One entry per TLB miss', 'It tracks which process/page owns each frame, saving memory for large address spaces (search via hashing).'],
    ['Segmentation differs from paging because segments are:', 'Variable-sized, user-visible logical units (code, stack, arrays)', 'Fixed-size physical units', 'Always 4 KB', 'Invisible to the programmer', 'Paging divides memory mechanically; segmentation follows the program\'s logical structure and suffers external fragmentation.'],
    ['A segmentation address (segment, offset) is valid only if:', 'offset < segment limit', 'offset > segment limit', 'segment number is even', 'offset equals the base', 'The hardware checks offset against the limit; otherwise it traps (protection error).'],
    ['Virtual memory allows:', 'Execution of processes whose logical address space exceeds physical memory', 'Faster CPU clocks', 'Elimination of the page table', 'Programs to run without any RAM', 'Only the needed parts must be resident; the rest stay on disk until referenced.'],
    ['Demand paging loads a page:', 'Only when it is referenced (lazy paging)', 'All at process start', 'In strict sequential order', 'Only at termination', 'A reference to a non-resident page causes a page fault; the OS then fetches it.'],
    ['A page fault is handled by:', 'Trapping to the OS, locating the page on disk, loading it into a free frame, updating the table and restarting the instruction', 'Killing the process immediately', 'Ignoring the reference', 'Rebooting', 'The faulting instruction is restarted after the page becomes resident; this is transparent to the program.'],
    ['Locality of reference means:', 'Programs tend to access a relatively small set of pages intensively over short periods', 'All pages are accessed uniformly', 'Only sequential access occurs', 'Disk pages are cached forever', 'Temporal + spatial locality is why demand paging and caching work well.'],
    ['Thrashing is:', 'Excessive paging — a process spends more time swapping pages than executing', 'High CPU utilization with few faults', 'A deadlock over memory', 'TLB overflow', 'Too few frames for the working set cause continuous faults; CPU utilization collapses.'],
    ['The working-set model helps prevent thrashing by:', 'Keeping each process\'s recently used pages (its working set) resident, suspending processes if frames are insufficient', 'Always using FIFO', 'Fixing the page size at 4 KB', 'Disabling virtual memory', 'If the sum of working sets exceeds available frames, the OS swaps a process out rather than letting all thrash.'],
    ['Belady\'s anomaly is the phenomenon where:', 'FIFO page faults can INCREASE when more frames are added', 'LRU always beats OPT', 'Fewer frames reduce faults', 'The TLB grows with frames', 'FIFO is not a stack algorithm; e.g., 1,2,3,4,1,2,5,1,2,3,4,5 gives 9 faults with 3 frames but 10 with 4.'],
    ['Which replacement algorithms never exhibit Belady\'s anomaly?', 'LRU and OPT (stack algorithms)', 'FIFO and Clock', 'FIFO only', 'All algorithms', 'Stack algorithms keep the n-frame resident set a subset of the (n+1)-frame set, so faults cannot increase.'],
    ['OPT (optimal) page replacement:', 'Evicts the page whose next use is farthest in the future; used as a benchmark', 'Is implementable in real systems', 'Evicts the oldest loaded page', 'Evicts randomly', 'Future references are unknown in practice, so OPT serves as the lower-bound comparison for real algorithms.'],
    ['LRU replacement evicts:', 'The page unused for the longest time', 'The page loaded first', 'The page used most often', 'The page with the smallest number', 'LRU approximates OPT using the recent past as a predictor of the near future.'],
    ['The dirty (modify) bit on a page table entry:', 'Indicates the page was written, so it must be written back before replacement', 'Marks the page invalid', 'Counts page faults', 'Disables caching', 'Clean pages need no disk write on eviction, halving replacement I/O when possible.'],
    ['Copy-on-write after fork() means:', 'Parent and child initially share pages; a page is duplicated only when either writes it', 'The child copies all pages immediately', 'Writes are forbidden in the child', 'Pages are copied on every read', 'COW makes fork cheap; shared pages are marked read-only and copied on the first write fault.'],
    ['The buddy system allocates memory in:', 'Power-of-two sized blocks, splitting and coalescing buddies', 'Arbitrary byte sizes only', 'Fixed 4 KB pages only', 'Segments of user-chosen size', 'A free block is split into two buddies until the request fits; adjacent free buddies merge on release.']
  ],
  'file-io-systems': [
    ['Which is NOT a standard file attribute?', 'The process ID of the last reader', 'Name', 'Size', 'Creation/modification timestamps', 'Files carry name, identifier, type, location, size, protection and timestamps — not per-reader PIDs.'],
    ['The open() system call:', 'Loads file metadata into the open-file table and returns a handle/descriptor for subsequent operations', 'Copies the whole file into RAM', 'Creates a new process', 'Formats the disk', 'open avoids repeated directory searches; read/write then use the descriptor.'],
    ['Sequential access means:', 'Records are processed in order, one after another (read_next/write_next)', 'Any record can be read directly by number', 'Only the last record is accessible', 'Access is random by byte offset only', 'Tape-like model: information is consumed in order; rewind/reset returns to the start.'],
    ['Direct (relative) access allows:', 'Reading/writing any numbered record or byte offset without traversing earlier ones', 'Only in-order access', 'Access only through an index file', 'No seeking at all', 'Disk-like model: the file is a sequence of blocks/records addressable in any order.'],
    ['A single-level directory\'s main problem is:', 'All files must have unique names across all users', 'Files cannot be deleted', 'It needs an inode per byte', 'It supports only sequential access', 'One flat namespace causes naming collisions and makes grouping/management hard in multi-user systems.'],
    ['A two-level directory solves the naming problem by:', 'Giving each user their own directory (UFD) under a master directory (MFD)', 'Using longer file names', 'Hashing all names to numbers', 'Forbidding duplicate users', 'User A and user B can both have "test.txt" in separate UFDs.'],
    ['Acyclic-graph directories allow:', 'Shared files/subdirectories via links, with no cycles', 'Cycles in the directory structure', 'Only one directory ever', 'No file sharing', 'Hard links/symbolic links let several paths reach one file; reference counts or dangling-link handling is needed.'],
    ['An absolute path:', 'Starts at the root directory and names every component to the file', 'Starts at the current working directory', 'Contains no slashes', 'Is always shorter than a relative path', 'e.g., /home/user/a.txt is absolute; a.txt or ../a.txt are relative to the cwd.'],
    ['Mounting a file system means:', 'Attaching it at a mount point within the existing directory tree so its files become accessible', 'Deleting its superblock', 'Copying it into RAM permanently', 'Renaming its root', 'The OS grafts the device\'s file system onto a directory (mount point) of the current namespace.'],
    ['Contiguous file allocation suffers from:', 'External fragmentation and difficulty growing files', 'Slow sequential access', 'Inability to support direct access', 'Pointer overhead in every block', 'Files need consecutive blocks; growth may require relocation, and free space fragments — but sequential/direct access is fast.'],
    ['Linked file allocation:', 'Stores a next-block pointer in each block; no external fragmentation but poor direct access', 'Uses one index block per file', 'Requires contiguous blocks', 'Supports O(1) random access', 'To reach block i you must traverse i−1 pointers; pointers also consume space and risk chain corruption.'],
    ['FAT (File Allocation Table) is:', 'A linked-allocation variant where all next-block pointers are cached in a table at the volume start', 'A UNIX inode scheme', 'A disk-scheduling algorithm', 'A RAID level', 'The table can be cached in memory, making random access much better than plain linked allocation.'],
    ['Indexed allocation:', 'Collects all block pointers for a file into one index block, supporting direct access without external fragmentation', 'Chains blocks with embedded pointers', 'Requires contiguous blocks', 'Cannot handle large files at all', 'The index block maps logical block i → physical block; large files need chained/multilevel indexes (inodes).'],
    ['The UNIX inode scheme is:', 'A multilevel indexed allocation with direct, single-, double- and triple-indirect pointers', 'Pure contiguous allocation', 'A FAT variant', 'Linked allocation with no index', 'Small files use direct pointers; larger files add indirect levels, keeping the inode compact.'],
    ['A bit vector (bitmap) for free-space management:', 'Uses one bit per block: e.g., 1 = free, 0 = allocated', 'Stores file names', 'Is a linked list of holes', 'Counts open files', 'Simple to scan for contiguous runs; the bitmap itself needs memory/disk space proportional to disk size.'],
    ['Programmed I/O (polling) is characterized by:', 'The CPU busy-waits, repeatedly checking the device status until ready', 'The device interrupts the CPU when done', 'A DMA controller moves the data', 'No CPU involvement at all', 'Polling wastes CPU cycles; it is simple and fine for very fast devices.'],
    ['Interrupt-driven I/O improves on polling because:', 'The CPU can do other work and is interrupted only when the device needs service', 'It never uses the CPU', 'It removes device drivers', 'It transfers whole blocks without any interrupts', 'Each transfer unit (e.g., byte) still costs an interrupt, so it is inefficient for bulk data — DMA solves that.'],
    ['DMA (Direct Memory Access) transfers data:', 'Between device and memory without per-byte CPU involvement, interrupting only at block completion', 'Byte-by-byte through CPU registers', 'Only between two CPUs', 'Through the TLB', 'The DMA controller takes over the bus (cycle stealing) for the block; one interrupt signals completion.'],
    ['Cycle stealing in DMA means:', 'The DMA controller briefly takes bus cycles from the CPU during transfers', 'The CPU steals device registers', 'Disks steal memory frames', 'Interrupts are disabled forever', 'The CPU is only paused for the stolen cycles, not for the whole transfer.'],
    ['Caching differs from buffering in that a cache:', 'Holds a COPY of data that also exists elsewhere, to speed future accesses', 'Is the only copy of the data', 'Always writes to disk immediately', 'Is used only for printers', 'A buffer may hold the sole copy in transit between producer/consumer; a cache duplicates slower-store data.'],
    ['RAID 0 provides:', 'Striping for performance with NO redundancy', 'Mirroring', 'Distributed parity', 'Hot spares only', 'Data is split across disks; any single disk failure loses the whole array.'],
    ['RAID 1 is:', 'Disk mirroring — a full copy of data on a second disk', 'Striping without parity', 'Striping with distributed parity', 'Striping with double parity', 'Mirroring tolerates one disk failure per mirrored pair at the cost of 2× capacity.'],
    ['RAID 5 uses:', 'Block-level striping with distributed parity; survives one disk failure', 'Mirroring only', 'No parity at all', 'A dedicated single parity disk (RAID 4 style)', 'Parity blocks rotate across all disks, avoiding a parity-disk bottleneck; lost data is rebuilt from parity.'],
    ['Which file system is the traditional Windows default?', 'NTFS', 'ext4', 'FAT12', 'UFS', 'NTFS supports journaling, permissions, large files/volumes; ext4 is the Linux default.'],
    ['ext4 is:', 'A journaling file system commonly used as the Linux default', 'A Windows-only file system', 'A network protocol', 'A disk-scheduling policy', 'Journaling records pending changes so crashes leave the file system consistent; ext4 adds extents and delayed allocation.'],
    ['FAT32\'s maximum single-file size is:', '4 GB minus 1 byte', '2 GB', '16 GB', 'Unlimited', 'The 32-bit file-size field caps files at 2³²−1 bytes — a key reason large media uses NTFS/exFAT/ext4.'],
    ['Low-level (physical) formatting:', 'Divides the disk surface into tracks and sectors with headers/trailers (ECC)', 'Creates the file-system root directory', 'Installs the OS', 'Builds the inode table', 'Logical formatting then writes file-system structures (superblock, free-space maps, root directory).'],
    ['Seek time is:', 'The time to move the disk arm to the requested cylinder', 'The time for the sector to rotate under the head', 'The time to transfer the data', 'The controller queue delay', 'Access time = seek + rotational latency + transfer; seeks dominate, hence disk scheduling.'],
    ['Rotational latency is:', 'The wait for the desired sector to rotate under the head (average = half a revolution)', 'The arm movement time', 'The bus transfer time', 'The interrupt handling time', 'At R RPM a revolution takes 60000/R ms; on average the sector is half a turn away.'],
    ['A journaling file system protects against:', 'Inconsistency after crashes by logging metadata/data changes before applying them', 'Disk head crashes physically', 'Virus infection', 'Slow reads', 'On reboot the journal is replayed or discarded, restoring a consistent state without full fsck scans.'],
    ['Blocking I/O means the calling process:', 'Waits (is suspended) until the I/O completes', 'Returns immediately with a status to poll later', 'Never issues system calls', 'Runs at higher priority', 'Non-blocking/async I/O returns immediately; completion is signaled later (callbacks, events).'],
    ['Kernel I/O subsystem services include all EXCEPT:', 'Compiling user programs', 'I/O scheduling', 'Buffering and caching', 'Spooling and error handling', 'The kernel orders requests, smooths speed gaps, caches data, queues device output and reports errors — compilation is a user-space tool.']
  ]
}