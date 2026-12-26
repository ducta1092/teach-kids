// Luyện phần chung 4 điểm – HSG Tỉnh KHTN 9 (Sở GD&ĐT Hà Tĩnh, SGK Kết nối tri thức)
// Offline-first interactive practice, 20-minute timed exams, and full Phần C answer key & explanations.
(function khtnCommon() {
 'use strict'
 const DATA = window.KHTN9_COMMON
 if (!DATA) return
 const { meta, figures, units, exams } = DATA
 const STORAGE_KEY = meta.courseKey || 'vuontoan.khtn9.common.2026.v1'
 const DOWNLOAD_NAME = meta.downloadName || 'luyen-phan-chung-4-diem-HSG-KHTN-9.html'
 const canExport = !!window.vuontoanCanExport
 const LETTERS = ['A', 'B', 'C', 'D']
 const SUBKEYS = ['a', 'b', 'c', 'd']

 const $ = (s, r = document) => r.querySelector(s)
 const app = $('#app')
 const popup = $('#popup')
 const notice = $('#notice')

 // Icons matching Vườn Toán design system
 const iconSet = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  book: 'M12 6C9 4 6 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
  award: 'M7 14 5 22l7-3 7 3-2-8M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6q-1.5.8-1.5 2M12 17h.01',
  check: 'm4 13 5 5L20 6',
  close: 'M6 6l12 12M6 18 18 6',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 2 8',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  play: 'M7 4.8q0-2 2-1l12 7.2q1.5 1 0 2l-12 7.2q-2 1-2-1Z',
  sheet: 'M5 3h14v18H5z M9 9h6M9 14h6',
  list: 'M8 6h12M8 12h12M8 18h12M3 6h.4M3 12h.4M3 18h.4',
 }
 function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="${name === 'play' ? 'currentColor' : 'none'}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconSet[name]}"/></svg>`
 }

 // KaTeX formula formatter (delimiters \( ... \))
 const mathCache = new Map()
 function renderTex(tex) {
  const key = tex.trim()
  if (mathCache.has(key)) return mathCache.get(key)
  try {
   const rendered = window.katex.renderToString(key, {
    displayMode: false,
    output: 'htmlAndMathml',
    trust: false,
    throwOnError: true,
    strict: 'error',
    maxExpand: 150,
    maxSize: 6,
   })
   const shorter = key.replace(/\\(?:displaystyle|left|right|mathrm|cdot|widehat|frac|dfrac|text|to)|[ {}^_]/g, '').length <= 18
   const html = '<span class="tex' + (shorter ? ' together' : '') + '">' + rendered + '</span>'
   if (mathCache.size >= 1200) mathCache.delete(mathCache.keys().next().value)
   mathCache.set(key, html)
   return html
  } catch {
   return esc(tex)
  }
 }
 function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
 }
 function fmt(text) {
  const s = String(text == null ? '' : text)
  let out = ''
  let pos = 0
  while (pos < s.length) {
   const start = s.indexOf('\\(', pos)
   if (start === -1) { out += esc(s.slice(pos)); break }
   const end = s.indexOf('\\)', start + 2)
   if (end === -1) { out += esc(s.slice(pos)); break }
   out += esc(s.slice(pos, start))
   out += renderTex(s.slice(start + 2, end))
   pos = end + 2
  }
  return out
 }
 function fmtFig(figKey) {
  if (!figKey || !figures[figKey]) return ''
  const raw = figures[figKey]
  if (raw.trim().startsWith('<table')) {
   return `<div class="lab-table">${raw}</div>`
  }
  return `<button type="button" class="diagram" data-act="zoom" data-fig="${esc(figKey)}" aria-label="Phóng to hình minh họa">${raw}<span>Chạm để phóng to</span></button>`
 }
 function fmtPts(n) {
  return Number(n).toFixed(2).replace('.', ',')
 }
 function fmtTime(sec) {
  const s = Math.max(0, Math.round(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0')
 }
 function fmtDate(ts) {
  const d = new Date(ts)
  return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
 }

 // Persistent local state (100% compatible with index.html readProgress())
 // Item index i: 0..12 = Ô 1..13, 13..17 = Đề 1..5 (total = 18)
 let state = { drafts: {}, history: [], instant: true }
 let canStore = true
 function restore() {
  try {
   const raw = localStorage.getItem(STORAGE_KEY)
   if (raw) {
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object') {
     state = {
      drafts: parsed.drafts || {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
      instant: parsed.instant !== false,
     }
    }
   }
  } catch { canStore = false }
  $('#storageNote').textContent = canStore
   ? 'Bài làm và tiến độ chỉ lưu trên trình duyệt của em.'
   : 'Trình duyệt đang chặn bộ nhớ cục bộ; bài làm không lưu sau khi đóng trang.'
 }
 function save() {
  if (!canStore) return
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch { canStore = false }
 }

 // Current UI state
 let view = 'home'       // 'home' | 'unit' | 'exam' | 'review' | 'answers' | 'history'
 let homeTab = 'a'       // 'a' | 'b' | 'm'
 let subjectFilter = 'all' // 'all' | 'vatli' | 'hoahoc' | 'sinhhoc' | 'tonghop'
 let currentKind = null  // 'unit' | 'exam'
 let currentIdx = 0      // unit 0..12 or exam 0..4
 let currentQ = 0        // active question index
 let retrySubset = null  // optional array of question indices for "Làm lại câu sai"
 let reviewed = null     // active review record
 let mistakeOnly = false
 let answerScope = 'o1'  // 'summary' | 'all' | 'all-a' | 'all-b' | 'o1'..'o13' | 'de1'..'de5'
 let answerQuery = ''
 let startTime = 0
 let lastNoticeTimer = null

 function toast(msg) {
  notice.textContent = msg
  notice.classList.add('show')
  clearTimeout(lastNoticeTimer)
  lastNoticeTimer = setTimeout(() => notice.classList.remove('show'), 2600)
 }
 function setNavActive(id) {
  document.querySelectorAll('header nav button').forEach((b) => b.classList.toggle('active', b.id === id))
 }
 function modal(title, bodyHTML, actionsHTML, zoom = false) {
  popup.className = zoom ? 'zoom' : ''
  popup.innerHTML = `<div class="between" style="margin-bottom:10px"><h2 id="modal-title" style="margin:0">${esc(title)}</h2><button class="icon-btn" data-act="close" aria-label="Đóng">${icon('close')}</button></div><div>${bodyHTML}</div>${actionsHTML ? `<div class="modal-actions">${actionsHTML}</div>` : ''}`
  if (!popup.open) popup.showModal()
 }
 function btn(act, label, primary = false, extra = '') {
  return `<button class="btn ${primary ? 'primary' : 'outline'}" data-act="${act}" ${extra}>${label}</button>`
 }

 // Helpers for draft indexing (0..12 = units, 13..17 = exams)
 function itemKey(kind, idx) {
  return String(kind === 'unit' ? idx : 13 + idx)
 }
 function getDraft(kind, idx) {
  const k = itemKey(kind, idx)
  if (!state.drafts[k]) {
   const len = kind === 'unit'
    ? (units[idx].type === 'tf' ? units[idx].questions.length * 4 : units[idx].questions.length)
    : 16 // 12 MC + 4 TF
   state.drafts[k] = { answers: Array(len).fill(''), elapsed: 0, q: 0 }
  }
  return state.drafts[k]
 }
 function hasDraftProgress(kind, idx) {
  const d = state.drafts[itemKey(kind, idx)]
  return !!(d && Array.isArray(d.answers) && d.answers.some((a) => a !== ''))
 }
 function pauseTimer() {
  if ((view === 'unit' || view === 'exam') && startTime && !retrySubset) {
   const d = getDraft(currentKind, currentIdx)
   d.elapsed = (d.elapsed || 0) + Math.floor((Date.now() - startTime) / 1000)
   startTime = Date.now()
   save()
  }
 }
 function currentElapsed() {
  if (retrySubset) return Math.floor((Date.now() - startTime) / 1000)
  const d = getDraft(currentKind, currentIdx)
  return (d.elapsed || 0) + (startTime ? Math.floor((Date.now() - startTime) / 1000) : 0)
 }
 function tick() {
  if (view !== 'unit' && view !== 'exam') return
  const el = $('#clock')
  if (!el) return
  const sec = currentElapsed()
  if (view === 'exam') {
   const limit = exams[currentIdx].time * 60
   const rem = limit - sec
   if (rem >= 0) {
    el.textContent = fmtTime(rem)
    el.classList.toggle('warn', rem <= 180)
   } else {
    el.textContent = '+' + fmtTime(-rem)
    el.classList.add('warn')
   }
  } else {
   el.textContent = fmtTime(sec)
   el.classList.remove('warn')
  }
 }

 // Best history stats for a unit or exam
 function statsFor(kind, idx) {
  const targetI = kind === 'unit' ? idx : 13 + idx
  const runs = state.history.filter((r) => r.i === targetI)
  if (!runs.length) return null
  const first = runs[runs.length - 1]
  const best = runs.reduce((a, b) => (b.score > a.score ? b : a), runs[0])
  return { count: runs.length, first, best, latest: runs[0] }
 }

 // ===================== VIEW: HOME =====================
 function renderHome(updateHash = true) {
  pauseTimer()
  retrySubset = null
  view = 'home'
  setNavActive('nav-home')
  if (updateHash && location.hash) history.replaceState(null, '', location.pathname + location.search)

  const unitsPassed = units.filter((_, i) => {
   const st = statsFor('unit', i)
   return st && st.best.pct >= 80
  }).length
  const examsDone = exams.filter((_, i) => !!statsFor('exam', i)).length
  const bestExam = state.history.filter((r) => r.kind === 'exam').reduce((m, r) => Math.max(m, r.score), 0)
  const totalGraded = state.history.reduce((s, r) => s + (r.totalItems || 0), 0)

  const heroArt = $('#landscape').innerHTML
  app.innerHTML = `
  <section class="lab-hero common-hero">
   <div style="max-width:580px">
    <span class="lab-tag">LỚP 9 · HSG TỈNH HÀ TĨNH · PHẦN CHUNG 4 ĐIỂM</span>
    <h1>Luyện phần chung KHTN 9</h1>
    <p>13 ô bám ma trận (187 câu TN + 92 ý Đúng/Sai) · 5 đề hoàn chỉnh 20 phút · Đáp án &amp; giải thích kỹ từng câu</p>
    <div class="hero-actions">
     <button class="btn primary" data-act="open-unit" data-i="0">${icon('play')} Bắt đầu luyện Ô 1</button>
     <button class="btn outline" data-act="home-tab" data-tab="b">${icon('clock')} 5 đề 20 phút</button>
     <button class="btn outline" data-act="answers">${icon('book')} Xem phần Đáp án</button>
    </div>
   </div>
   ${heroArt}
  </section>

  <section class="progress-summary" aria-label="Tiến độ luyện tập">
   <div class="prog-box"><strong>${unitsPassed} / 13</strong><span>Ô đạt chuẩn ≥ 80%</span></div>
   <div class="prog-box"><strong>${examsDone} / 5</strong><span>Đề phần chung đã làm</span></div>
   <div class="prog-box"><strong>${examsDone ? fmtPts(bestExam) + ' / 4,00' : '—'}</strong><span>Điểm đề cao nhất</span></div>
   <div class="prog-box"><strong>${totalGraded}</strong><span>Lượt câu / ý đã chấm</span></div>
  </section>

  <div class="home-tabs">
   <div class="tab-group" role="tablist">
    <button class="tab-btn ${homeTab === 'a' ? 'active' : ''}" data-act="home-tab" data-tab="a" role="tab">Phần A · 13 Ô ma trận</button>
    <button class="tab-btn ${homeTab === 'b' ? 'active' : ''}" data-act="home-tab" data-tab="b" role="tab">Phần B · 5 Đề hoàn chỉnh</button>
    <button class="tab-btn ${homeTab === 'm' ? 'active' : ''}" data-act="home-tab" data-tab="m" role="tab">Ma trận &amp; SGK</button>
   </div>
  </div>
  <div id="home-panel"></div>`

  renderHomePanel()
 }

 function renderHomePanel() {
  const panel = $('#home-panel')
  if (!panel) return
  if (homeTab === 'a') {
   const filters = [
    ['all', 'Tất cả (13 ô)'],
    ['vatli', 'Vật lí (Ô 1–4)'],
    ['hoahoc', 'Hóa học (Ô 5–8)'],
    ['sinhhoc', 'Sinh học (Ô 9–12)'],
    ['tonghop', 'Tổng hợp Đúng/Sai (Ô 13)'],
   ]
   const list = units.filter((u) => subjectFilter === 'all' || u.group === subjectFilter)
   panel.innerHTML = `
   <div class="filter-pills">
    ${filters.map(([id, label]) => `<button class="pill-btn ${subjectFilter === id ? 'active' : ''}" data-act="filter-subj" data-subj="${id}">${label}</button>`).join('')}
   </div>
   <div class="unit-deck">
    ${list.map((u) => {
     const idx = u.num - 1
     const st = statsFor('unit', idx)
     const drafting = hasDraftProgress('unit', idx)
     const countTxt = u.type === 'tf' ? `${u.questions.length} câu · ${u.questions.length * 4} ý Đ/S` : `${u.questions.length} câu trắc nghiệm`
     let foot = `<span class="stat-new">Chưa làm</span>`
     if (drafting) foot = `<span class="stat-draft">Đang làm dở…</span>`
     else if (st) {
      const cls = st.best.pct >= 80 ? 'stat-pass' : 'stat-retry'
      const tag = st.best.pct >= 80 ? 'Đạt ≥ 80%' : 'Cần ôn lại'
      foot = `<span class="${cls}">${st.best.score}/${st.best.maxScore} (${st.best.pct}%) · ${tag}</span>`
     }
     return `<article class="unit-card" data-act="open-unit" data-i="${idx}" tabindex="0" role="button">
      <div class="card-top">
       <span class="unit-num"><span class="num-pill">${u.num}</span> Ô ${u.num}</span>
       <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end">
        <span class="subj-chip subj-${u.group}">${esc(u.subject)}</span>
        <span class="lvl-badge lvl-${u.level}">${esc(u.levelLabel)}</span>
       </div>
      </div>
      <h3>${esc(u.title)}</h3>
      <div class="card-meta">${esc(u.sgk)}<br>${countTxt} · ${esc(u.points)} trong đề</div>
      <div class="card-foot">${foot}<span style="color:var(--green)">Luyện →</span></div>
     </article>`
    }).join('')}
   </div>`
  } else if (homeTab === 'b') {
   panel.innerHTML = `
   <p class="lab-note" style="margin:0 0 14px">Mỗi đề gồm <b>13 câu (4,0 điểm)</b>, làm trong <b>20 phút</b>: Câu 1–12 trắc nghiệm (0,25đ/câu), Câu 13 Đúng/Sai 4 ý (0,25đ/ý). Trong mỗi đề có đúng 2,0 điểm mức Biết (Câu 1, 3, 5, 8, 9, 11 và 2 ý Câu 13) và 2,0 điểm mức Hiểu (Câu 2, 4, 6, 7, 10, 12 và 2 ý Câu 13).</p>
   <div class="exam-deck">
    ${exams.map((ex, idx) => {
     const st = statsFor('exam', idx)
     const drafting = hasDraftProgress('exam', idx)
     let foot = `<span class="stat-new">Chưa làm · 20 phút</span>`
     if (drafting) foot = `<span class="stat-draft">Đang làm dở…</span>`
     else if (st) {
      const cls = st.best.score >= 3.25 ? 'stat-pass' : 'stat-retry'
      foot = `<span class="${cls}">Cao nhất: ${fmtPts(st.best.score)} / 4,00 đ (${st.count} lần)</span>`
     }
     return `<article class="exam-card" data-act="open-exam" data-i="${idx}" tabindex="0" role="button">
      <div class="card-top">
       <span class="unit-num"><span class="num-pill">Đ${ex.num}</span> ${esc(ex.title)}</span>
       <span class="lvl-badge lvl-BH">4,0 điểm</span>
      </div>
      <div class="card-meta">12 câu trắc nghiệm + Câu 13 Đúng/Sai (4 ý)<br>Thời gian làm bài: ${ex.time} phút · Chấm tự động + phân tích Biết/Hiểu</div>
      <div class="card-foot">${foot}<span style="color:var(--green)">Làm đề →</span></div>
     </article>`
    }).join('')}
   </div>`
  } else {
   renderMatrixTab(panel)
  }
 }

 function renderMatrixTab(panel) {
  const matrixRows = meta.matrix.map((d) => {
   const header = `<tr class="domain-row"><td colspan="6">${esc(d.domain)}</td></tr>`
   const rows = d.rows.map((r) => `<tr>
    <td>${fmt(r.topic)}</td>
    <td class="num">${esc(r.bietPts)}</td>
    <td class="num">${r.bietUnit ? `<button class="jump-unit" data-act="open-unit" data-i="${r.bietUnit - 1}">Ô ${r.bietUnit}</button>` : '—'}</td>
    <td class="num">${esc(r.hieuPts)}</td>
    <td class="num">${r.hieuUnit ? `<button class="jump-unit" data-act="open-unit" data-i="${r.hieuUnit - 1}">Ô ${r.hieuUnit}</button>` : '—'}</td>
    <td class="num"><b>${esc(r.total)}</b></td>
   </tr>`).join('')
   return header + rows
  }).join('')

  // Live 13-unit tracking table (page 1 bottom table)
  const trackCols = units.map((u, idx) => {
   const st = statsFor('unit', idx)
   const tot = u.type === 'tf' ? `${u.questions.length * 4} ý` : `${u.questions.length}`
   const r1 = st ? `${st.first.score}/${st.first.maxScore}` : '—'
   const rBest = st ? `${st.best.score}/${st.best.maxScore}` : '—'
   return { num: u.num, lvl: u.level === 'BH' ? 'B, H' : u.level, tot, r1, rBest, pass: st && st.best.pct >= 80 }
  })

  const currRows = meta.curriculumMap.map((g) => {
   return `<tr class="domain-row"><td colspan="2">${esc(g.lesson)}</td></tr>` +
    g.items.map((it) => `<tr><td>${fmt(it.req)}</td><td style="white-space:nowrap;font-weight:750;color:#12598a">${esc(it.ref)}</td></tr>`).join('')
  }).join('')

  const q13Rows = meta.q13Topics.map((g) => {
   return `<tr class="domain-row"><td colspan="2">${esc(g.grade)}</td></tr>` +
    g.items.map((it) => `<tr><td>${esc(it.topic)}</td><td style="font-weight:750;color:#5a339c">${esc(it.ref)}</td></tr>`).join('')
  }).join('')

  panel.innerHTML = `
  <section class="matrix-card">
   <h2>Ma trận phần chung 4 điểm (Sở GD&amp;ĐT Hà Tĩnh)</h2>
   <p>${esc(meta.subtitle)}</p>
   <div class="matrix-wrap">
    <table class="matrix-table">
     <thead>
      <tr>
       <th rowspan="2">Nội dung</th>
       <th colspan="2" class="num">Biết (2,0 điểm)</th>
       <th colspan="2" class="num">Hiểu (2,0 điểm)</th>
       <th rowspan="2" class="num">Tổng</th>
      </tr>
      <tr><th class="num">Điểm</th><th class="num">Luyện ở</th><th class="num">Điểm</th><th class="num">Luyện ở</th></tr>
     </thead>
     <tbody>
      ${matrixRows}
      <tr class="total-row"><td colspan="1">Tổng cộng</td><td colspan="2" class="num">2,00 điểm</td><td colspan="2" class="num">2,00 điểm</td><td class="num">4,00 điểm</td></tr>
     </tbody>
    </table>
   </div>
   <div style="display:grid;gap:8px;margin-top:12px">
    ${meta.levelNotes.map((n) => `<p style="margin:0"><span class="lvl-badge ${n.tone === 'biet' ? 'lvl-B' : 'lvl-H'}" style="margin-right:6px">${esc(n.badge)}</span>${esc(n.text)}</p>`).join('')}
    <p style="margin:4px 0 0"><b>Lưu ý giới hạn nội dung:</b> ${esc(meta.scopeNote)}</p>
   </div>
   <h3 style="margin:16px 0 6px;color:#123f51">Cách dùng tài liệu hiệu quả (3 bước)</h3>
   <div class="usage-steps">
    ${meta.usageSteps.map((s, i) => `<div class="usage-step"><b>${i + 1}</b>${esc(s)}</div>`).join('')}
   </div>
   <h3 style="margin:16px 0 6px;color:#123f51">Bảng theo dõi kết quả 13 ô (tự động cập nhật)</h3>
   <div class="matrix-wrap">
    <table class="matrix-table">
     <thead>
      <tr><th>Ô luyện</th>${trackCols.map((c) => `<th class="num"><button class="jump-unit" data-act="open-unit" data-i="${c.num - 1}">${c.num}</button></th>`).join('')}</tr>
     </thead>
     <tbody>
      <tr><td><b>Mức</b></td>${trackCols.map((c) => `<td class="num">${c.lvl}</td>`).join('')}</tr>
      <tr><td><b>Số câu</b></td>${trackCols.map((c) => `<td class="num">${c.tot}</td>`).join('')}</tr>
      <tr><td><b>Lần 1</b></td>${trackCols.map((c) => `<td class="num">${c.r1}</td>`).join('')}</tr>
      <tr><td><b>Cao nhất</b></td>${trackCols.map((c) => `<td class="num" style="font-weight:850;color:${c.pass ? '#087960' : '#4a6470'}">${c.rBest}</td>`).join('')}</tr>
     </tbody>
    </table>
   </div>
  </section>

  <section class="matrix-card">
   <h2>Bảng đối chiếu với yêu cầu cần đạt SGK Kết nối tri thức (Câu 1–12)</h2>
   <div class="matrix-wrap">
    <table class="matrix-table">
     <thead><tr><th>Yêu cầu cần đạt</th><th>Câu luyện ở Phần A</th></tr></thead>
     <tbody>${currRows}</tbody>
    </table>
   </div>
  </section>

  <section class="matrix-card">
   <h2>Bảng chủ đề Câu 13 (Đúng/Sai – Kiến thức tổng hợp KHTN)</h2>
   <p>Ma trận chỉ ghi “Kiến thức tổng hợp KHTN”, trọng tâm lớp 8 và lớp 9 cùng kiến thức nền lớp 6–7. Số chỉ câu ở Ô 13; “Đề” chỉ Câu 13 của đề tương ứng ở Phần B.</p>
   <div class="matrix-wrap">
    <table class="matrix-table">
     <thead><tr><th>Chủ đề</th><th>Câu luyện</th></tr></thead>
     <tbody>${q13Rows}</tbody>
    </table>
   </div>
  </section>`
 }

 // ===================== VIEW: UNIT PRACTICE (Ô 1–13) =====================
 function openUnit(idx, subset = null, updateHash = true) {
  pauseTimer()
  view = 'unit'
  currentKind = 'unit'
  currentIdx = idx
  retrySubset = Array.isArray(subset) && subset.length ? subset.slice() : null
  const u = units[idx]
  const d = retrySubset
   ? { answers: Array(u.type === 'tf' ? u.questions.length * 4 : u.questions.length).fill(''), elapsed: 0, q: 0 }
   : getDraft('unit', idx)
  if (retrySubset) state._retryDraft = d
  currentQ = retrySubset ? 0 : Math.min(d.q || 0, u.questions.length - 1)
  startTime = Date.now()
  setNavActive('nav-home')
  if (updateHash) history.replaceState(null, '', '#o-' + u.num)
  renderUnitQuestion()
 }

 function activeDraft() {
  return retrySubset ? state._retryDraft : getDraft(currentKind, currentIdx)
 }

 function renderUnitQuestion() {
  const u = units[currentIdx]
  const d = activeDraft()
  const qIndices = retrySubset || u.questions.map((_, i) => i)
  const realIdx = qIndices[currentQ]
  const q = u.questions[realIdx]
  if (!retrySubset) { d.q = currentQ; save() }

  const isTF = u.type === 'tf'
  const totalQ = qIndices.length
  const answeredCount = isTF
   ? qIndices.reduce((acc, qi) => acc + [0, 1, 2, 3].filter((k) => d.answers[qi * 4 + k] !== '').length, 0)
   : qIndices.filter((qi) => d.answers[qi] !== '').length
  const totalUnitItems = isTF ? totalQ * 4 : totalQ

  const stepsHTML = qIndices.map((qi, pos) => {
   let cls = pos === currentQ ? 'on' : ''
   if (pos !== currentQ) {
    if (isTF) {
     const vals = [0, 1, 2, 3].map((k) => d.answers[qi * 4 + k])
     const allDone = vals.every((v) => v !== '')
     if (allDone) {
      if (state.instant) {
       const allRight = u.questions[qi].items.every((it, k) => vals[k] === (it.answer ? 'Đ' : 'S'))
       cls = allRight ? 'ok' : 'bad'
      } else cls = 'done'
     }
    } else if (d.answers[qi] !== '') {
     if (state.instant) cls = Number(d.answers[qi]) === u.questions[qi].correct ? 'ok' : 'bad'
     else cls = 'done'
    }
   }
   return `<button class="${cls}" data-act="jump-q" data-i="${pos}">C${u.questions[qi].n}</button>`
  }).join('')

  let questionBody = ''
  if (!isTF) {
   const chosen = d.answers[realIdx]
   const showNow = state.instant && chosen !== ''
   const isRight = showNow && Number(chosen) === q.correct
   questionBody = `
   <div class="question">
    <div class="qhead">
     <span>Câu ${q.n} / ${u.questions.length}</span>
     <span><span class="lvl-badge lvl-${u.level}">${esc(u.levelLabel)}</span></span>
    </div>
    <h2>${fmt(q.p)}</h2>
    ${fmtFig(q.fig)}
    <div class="choices long">
     ${q.options.map((opt, oi) => {
      const isPicked = chosen !== '' && Number(chosen) === oi
      let cCls = 'choice'
      if (isPicked) cCls += ' picked'
      if (showNow) {
       if (oi === q.correct) cCls += ' is-correct'
       else if (isPicked) cCls += ' is-wrong'
      }
      return `<button class="${cCls}" aria-pressed="${isPicked ? 'true' : 'false'}" data-act="pick-mc" data-i="${oi}"><span class="letter">${LETTERS[oi]}</span><span>${fmt(opt)}</span></button>`
     }).join('')}
    </div>
    ${showNow ? `<div class="instant-fb ${isRight ? '' : 'wrong'}">
     <strong class="fb-head">${isRight ? '✓ Chính xác!' : `✗ Chưa đúng — Đáp án đúng là ${LETTERS[q.correct]}`}</strong>
     <div>${fmt(q.why)}</div>
    </div>` : ''}
   </div>`
  } else {
   questionBody = `
   <div class="question">
    <div class="qhead">
     <span>Câu ${q.n} / ${u.questions.length} (4 ý Đúng/Sai)</span>
     <span><span class="lvl-badge lvl-BH">2 ý Biết · 2 ý Hiểu</span></span>
    </div>
    <h2>${fmt(q.p)}</h2>
    <div class="tfblock" style="max-width:740px;margin:0 auto">
     ${q.items.map((it, k) => {
      const slot = realIdx * 4 + k
      const val = d.answers[slot]
      const showNow = state.instant && val !== ''
      const rightVal = it.answer ? 'Đ' : 'S'
      const isRight = showNow && val === rightVal
      return `<div class="tfrow-wrap">
       <div class="tfrow-top">
        <div class="tfrow-text"><b>${it.key})</b> <span class="tf-lvl tf-lvl-${it.level}">[${it.level}]</span> ${fmt(it.text)}</div>
        <div class="tfbuttons">
         <button type="button" class="${val === 'Đ' ? 'picked' : ''}" aria-pressed="${val === 'Đ' ? 'true' : 'false'}" data-act="pick-tf" data-k="${k}" data-v="Đ">Đúng</button>
         <button type="button" class="${val === 'S' ? 'picked' : ''}" aria-pressed="${val === 'S' ? 'true' : 'false'}" data-act="pick-tf" data-k="${k}" data-v="S">Sai</button>
        </div>
       </div>
       ${showNow ? `<div class="tf-item-fb ${isRight ? '' : 'wrong'}">
        <b>${isRight ? '✓ Chính xác' : `✗ Chưa đúng (Đáp án: ${it.answer ? 'Đúng' : 'Sai'})`}:</b> ${fmt(it.why)}
       </div>` : ''}
      </div>`
     }).join('')}
    </div>
   </div>`
  }

  app.innerHTML = `
  <div class="task-top">
   <div>
    <button class="btn outline" data-act="home">← Danh sách</button>
   </div>
   <div style="text-align:center;flex:1">
    <strong style="font-size:1.12rem;color:#123f51">Ô ${u.num}: ${esc(u.title)}${retrySubset ? ' (Làm lại câu sai)' : ''}</strong>
    <div style="font-size:.86rem;color:#4f6c78">${esc(u.sgk)} · ${esc(u.levelLabel)}</div>
   </div>
   <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
    <span id="clock" title="Thời gian luyện">${icon('clock')} ${fmtTime(currentElapsed())}</span>
    <button class="btn outline" data-act="print-paper">${icon('sheet')} In ô</button>
    <button class="btn primary" data-act="submit-unit">Nộp bài</button>
   </div>
  </div>

  <details class="remember-box">
   <summary><span>📌 Khung “Cần nhớ” — Ô ${u.num}: ${esc(u.title)}</span><small>${esc(u.sgk)} · Chạm để mở/đóng</small></summary>
   <ul class="remember-list">${u.notes.map((n) => `<li>${fmt(n)}</li>`).join('')}</ul>
  </details>

  <div class="practice-bar">
   <label class="toggle-label"><input type="checkbox" id="instant-toggle" ${state.instant ? 'checked' : ''}> Chấm ngay từng câu (hiện đáp án &amp; giải thích tức thì)</label>
   <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
    <span style="color:#456470;font-weight:750">Đã làm: <b>${answeredCount}/${totalUnitItems}</b> ${isTF ? 'ý' : 'câu'}</span>
    <button class="jump-unit" data-act="open-ak" data-scope="o${u.num}">Đáp án Ô ${u.num}</button>
   </div>
  </div>

  <div class="common-steps">${stepsHTML}</div>
  ${questionBody}
  <div class="between move" style="max-width:740px;margin:18px auto 0">
   <button class="btn outline" data-act="prev-q" ${currentQ === 0 ? 'disabled' : ''}>← Câu trước</button>
   <span style="color:#526d79;font-weight:780">Câu ${currentQ + 1} / ${totalQ}</span>
   ${currentQ < totalQ - 1
    ? `<button class="btn primary" data-act="next-q">Câu tiếp →</button>`
    : `<button class="btn primary" data-act="submit-unit">Chấm &amp; Xem tổng kết →</button>`}
  </div>`
  window.scrollTo({ top: 0, behavior: 'instant' })
 }

 // ===================== VIEW: TIMED EXAM (Đề 1–5, 20 phút, 4,0 điểm) =====================
 function openExam(idx, updateHash = true) {
  pauseTimer()
  retrySubset = null
  view = 'exam'
  currentKind = 'exam'
  currentIdx = idx
  const ex = exams[idx]
  const d = getDraft('exam', idx)
  currentQ = Math.min(d.q || 0, 12)
  startTime = Date.now()
  setNavActive('nav-home')
  if (updateHash) history.replaceState(null, '', '#de-' + ex.num)
  renderExamQuestion()
 }

 function renderExamQuestion() {
  const ex = exams[currentIdx]
  const d = getDraft('exam', currentIdx)
  d.q = currentQ
  save()

  const doneMC = d.answers.slice(0, 12).filter((v) => v !== '').length
  const doneTF = d.answers.slice(12, 16).filter((v) => v !== '').length
  const stepsHTML = Array.from({ length: 13 }, (_, pos) => {
   const isDone = pos < 12 ? d.answers[pos] !== '' : d.answers.slice(12, 16).every((v) => v !== '')
   const cls = pos === currentQ ? 'on' : (isDone ? 'done' : '')
   return `<button class="${cls}" data-act="jump-q" data-i="${pos}">${pos < 12 ? 'C' + (pos + 1) : 'C13 (Đ/S)'}</button>`
  }).join('')

  let body = ''
  if (currentQ < 12) {
   const q = ex.mc[currentQ]
   const chosen = d.answers[currentQ]
   body = `<div class="question">
    <div class="qhead">
     <span>Câu ${q.n} / 13 · Trắc nghiệm (0,25 điểm)</span>
     <span><span class="lvl-badge lvl-${q.level}">${q.level === 'B' ? 'BIẾT' : 'HIỂU'}</span> · ${esc(q.topic)}</span>
    </div>
    <h2>${fmt(q.p)}</h2>
    ${fmtFig(q.fig)}
    <div class="choices long">
     ${q.options.map((opt, oi) => `<button class="choice ${chosen !== '' && Number(chosen) === oi ? 'picked' : ''}" aria-pressed="${chosen !== '' && Number(chosen) === oi ? 'true' : 'false'}" data-act="pick-mc" data-i="${oi}"><span class="letter">${LETTERS[oi]}</span><span>${fmt(opt)}</span></button>`).join('')}
    </div>
   </div>`
  } else {
   const tf = ex.tf
   body = `<div class="question">
    <div class="qhead">
     <span>Câu 13 / 13 · Đúng/Sai (4 ý × 0,25 = 1,00 điểm)</span>
     <span><span class="lvl-badge lvl-BH">2 ý Biết · 2 ý Hiểu</span></span>
    </div>
    <h2>${fmt(tf.p)}</h2>
    <div class="tfblock" style="max-width:740px;margin:0 auto">
     ${tf.items.map((it, k) => {
      const val = d.answers[12 + k]
      return `<div class="tfrow-wrap">
       <div class="tfrow-top">
        <div class="tfrow-text"><b>${it.key})</b> ${fmt(it.text)}</div>
        <div class="tfbuttons">
         <button type="button" class="${val === 'Đ' ? 'picked' : ''}" aria-pressed="${val === 'Đ' ? 'true' : 'false'}" data-act="pick-tf" data-k="${k}" data-v="Đ">Đúng</button>
         <button type="button" class="${val === 'S' ? 'picked' : ''}" aria-pressed="${val === 'S' ? 'true' : 'false'}" data-act="pick-tf" data-k="${k}" data-v="S">Sai</button>
        </div>
       </div>
      </div>`
     }).join('')}
    </div>
   </div>`
  }

  const limit = ex.time * 60
  const rem = limit - currentElapsed()
  const clockStr = rem >= 0 ? fmtTime(rem) : '+' + fmtTime(-rem)

  app.innerHTML = `
  <div class="task-top">
   <div><button class="btn outline" data-act="home">← Danh sách</button></div>
   <div style="text-align:center;flex:1">
    <strong style="font-size:1.12rem;color:#123f51">${esc(ex.title)}</strong>
    <div style="font-size:.86rem;color:#4f6c78">Đã làm: ${doneMC}/12 câu TN · ${doneTF}/4 ý Câu 13 · Thang 4,0 điểm</div>
   </div>
   <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
    <span id="clock" class="${rem <= 180 ? 'warn' : ''}" title="Thời gian còn lại (20 phút)">${icon('clock')} ${clockStr}</span>
    <button class="btn outline" data-act="print-paper">${icon('sheet')} In đề</button>
    <button class="btn primary" data-act="submit-exam">Nộp bài</button>
   </div>
  </div>
  <div class="common-steps">${stepsHTML}</div>
  ${body}
  <div class="between move" style="max-width:740px;margin:18px auto 0">
   <button class="btn outline" data-act="prev-q" ${currentQ === 0 ? 'disabled' : ''}>← Câu trước</button>
   <span style="color:#526d79;font-weight:780">Câu ${currentQ + 1} / 13</span>
   ${currentQ < 12
    ? `<button class="btn primary" data-act="next-q">Câu tiếp →</button>`
    : `<button class="btn primary" data-act="submit-exam">Nộp bài &amp; Chấm điểm →</button>`}
  </div>`
  window.scrollTo({ top: 0, behavior: 'instant' })
 }

 // ===================== SUBMISSION & GRADING =====================
 function confirmSubmit(kind) {
  const d = activeDraft()
  let missingCount = 0
  let firstMissingQ = -1
  if (kind === 'unit') {
   const u = units[currentIdx]
   const qIndices = retrySubset || u.questions.map((_, i) => i)
   if (u.type === 'tf') {
    qIndices.forEach((qi, pos) => {
     const m = [0, 1, 2, 3].filter((k) => d.answers[qi * 4 + k] === '').length
     missingCount += m
     if (m > 0 && firstMissingQ === -1) firstMissingQ = pos
    })
   } else {
    qIndices.forEach((qi, pos) => {
     if (d.answers[qi] === '') {
      missingCount++
      if (firstMissingQ === -1) firstMissingQ = pos
     }
    })
   }
  } else {
   for (let i = 0; i < 12; i++) {
    if (d.answers[i] === '') {
     missingCount++
     if (firstMissingQ === -1) firstMissingQ = i
    }
   }
   const tfMiss = d.answers.slice(12, 16).filter((v) => v === '').length
   if (tfMiss > 0) {
    missingCount += tfMiss
    if (firstMissingQ === -1) firstMissingQ = 12
   }
  }
  if (missingCount > 0) {
   modal(
    'Nộp bài ngay?',
    `<p>Em còn <b>${missingCount}</b> câu / ý chưa chọn đáp án. Em muốn quay lại làm tiếp hay nộp bài luôn để xem đáp án và lời giải?</p>`,
    btn('jump-gap', 'Làm tiếp câu còn trống', false, `data-i="${firstMissingQ}"`) + btn('confirm-finish', 'Nộp bài & Chấm ngay', true)
   )
  } else {
   finishCurrent()
  }
 }

 function finishCurrent() {
  if (popup.open) popup.close()
  popup.innerHTML = ''
  const elapsed = currentElapsed()
  const d = activeDraft()
  const answersSnap = d.answers.slice()

  if (currentKind === 'unit') {
   const u = units[currentIdx]
   const qIndices = retrySubset || u.questions.map((_, i) => i)
   let right = 0
   let maxScore = 0
   const wrongQIndices = []
   if (u.type === 'tf') {
    qIndices.forEach((qi) => {
     let qAllOk = true
     u.questions[qi].items.forEach((it, k) => {
      maxScore++
      if (answersSnap[qi * 4 + k] === (it.answer ? 'Đ' : 'S')) right++
      else qAllOk = false
     })
     if (!qAllOk) wrongQIndices.push(qi)
    })
   } else {
    qIndices.forEach((qi) => {
     maxScore++
     if (answersSnap[qi] !== '' && Number(answersSnap[qi]) === u.questions[qi].correct) right++
     else wrongQIndices.push(qi)
    })
   }
   const pct = maxScore ? Math.round((right / maxScore) * 100) : 0
   const record = {
    id: Date.now(),
    kind: 'unit',
    idx: currentIdx,
    i: currentIdx,
    title: `Ô ${u.num}: ${u.title}` + (retrySubset ? ' (Làm lại câu sai)' : ''),
    score: right,
    maxScore,
    totalItems: maxScore,
    pct,
    elapsed,
    date: Date.now(),
    answers: answersSnap,
    subset: retrySubset ? retrySubset.slice() : null,
    wrongQIndices,
   }
   if (!retrySubset) {
    state.history.unshift(record)
    delete state.drafts[itemKey('unit', currentIdx)]
    save()
   }
   retrySubset = null
   openReview(record)
  } else {
   const ex = exams[currentIdx]
   let mcRight = 0, tfRight = 0, bietRight = 0, hieuRight = 0
   const missedUnits = new Set()
   ex.mc.forEach((q, idx) => {
    const ok = answersSnap[idx] !== '' && Number(answersSnap[idx]) === q.correct
    if (ok) {
     mcRight++
     if (q.level === 'B') bietRight++
     else hieuRight++
    } else {
     missedUnits.add(q.unit)
    }
   })
   ex.tf.items.forEach((it, k) => {
    const ok = answersSnap[12 + k] === (it.answer ? 'Đ' : 'S')
    if (ok) {
     tfRight++
     if (it.level === 'B') bietRight++
     else hieuRight++
    } else {
     missedUnits.add(13)
    }
   })
   const score = (mcRight + tfRight) * 0.25
   const record = {
    id: Date.now(),
    kind: 'exam',
    idx: currentIdx,
    i: 13 + currentIdx,
    title: ex.title,
    score,
    maxScore: 4,
    totalItems: 16,
    pct: Math.round((score / 4) * 100),
    mcRight,
    tfRight,
    bietScore: bietRight * 0.25,
    hieuScore: hieuRight * 0.25,
    elapsed,
    date: Date.now(),
    answers: answersSnap,
    missedUnits: [...missedUnits].sort((a, b) => a - b),
   }
   state.history.unshift(record)
   delete state.drafts[itemKey('exam', currentIdx)]
   save()
   openReview(record)
  }
 }

 // ===================== VIEW: GRADED REVIEW =====================
 function openReview(record) {
  view = 'review'
  reviewed = record
  mistakeOnly = false
  setNavActive('nav-history')
  renderReview()
 }

 function renderReview() {
  const r = reviewed
  if (!r) return renderHome()
  let summaryHTML = ''
  let cardsHTML = ''

  if (r.kind === 'unit') {
   const u = units[r.idx]
   const qIndices = r.subset || u.questions.map((_, i) => i)
   const pass = r.pct >= 80
   summaryHTML = `
   <section class="result-box">
    <p class="lab-tag">KẾT QUẢ LUYỆN TẬP · Ô ${u.num} (${esc(u.levelLabel)})</p>
    <h2>${r.score} / ${r.maxScore} ${u.type === 'tf' ? 'ý' : 'câu'} (${r.pct}%)</h2>
    <p style="margin:6px 0 12px;font-weight:800;color:${pass ? '#087960' : '#b34b14'}">
     ${pass
      ? '🎉 Đạt chuẩn ≥ 80%! Em đã nắm chắc kiến thức của ô này.'
      : '📌 Dưới 80%: Em hãy đọc kỹ khung “Cần nhớ” và lời giải bên dưới, rồi làm lại các câu sai nhé!'}
    </p>
    <div class="breakdown">
     <span>Ô ${u.num}: ${esc(u.title)}</span>
     <span>Thời gian: ${fmtTime(r.elapsed)}</span>
     <span>${esc(u.sgk)}</span>
    </div>
    <div class="review-links">
     ${r.wrongQIndices && r.wrongQIndices.length ? `<button class="btn primary" data-act="retry-wrong">Làm lại ${r.wrongQIndices.length} câu sai</button>` : ''}
     <button class="btn outline" data-act="retry-run">Làm lại toàn bộ Ô ${u.num}</button>
     <button class="btn outline" data-act="toggle-mistakes">${mistakeOnly ? 'Hiện tất cả câu' : 'Chỉ xem câu sai / bỏ trống'}</button>
     <button class="btn outline" data-act="print-review">${icon('sheet')} In bài chấm</button>
     <button class="btn outline" data-act="home">Về danh sách</button>
    </div>
   </section>
   <details class="remember-box" ${pass ? '' : 'open'}>
    <summary><span>📌 Khung “Cần nhớ” — Ô ${u.num}</span><small>${esc(u.sgk)}</small></summary>
    <ul class="remember-list">${u.notes.map((n) => `<li>${fmt(n)}</li>`).join('')}</ul>
   </details>`

   if (u.type === 'mc') {
    cardsHTML = qIndices.map((qi) => {
     const q = u.questions[qi]
     const picked = r.answers[qi]
     const isRight = picked !== '' && Number(picked) === q.correct
     if (mistakeOnly && isRight) return ''
     return reviewMCCard(q, picked, isRight, `Câu ${q.n}`, u.levelLabel, u.level)
    }).join('') || '<div class="review-card"><p>🎉 Em đã làm đúng toàn bộ các câu!</p></div>'
   } else {
    cardsHTML = qIndices.map((qi) => {
     const q = u.questions[qi]
     const anyWrong = q.items.some((it, k) => r.answers[qi * 4 + k] !== (it.answer ? 'Đ' : 'S'))
     if (mistakeOnly && !anyWrong) return ''
     return reviewTFCard(q, [0, 1, 2, 3].map((k) => r.answers[qi * 4 + k]), `Câu ${q.n}`)
    }).join('') || '<div class="review-card"><p>🎉 Em đã làm đúng toàn bộ các ý Đúng/Sai!</p></div>'
   }
  } else {
   const ex = exams[r.idx]
   const remedyHTML = r.missedUnits && r.missedUnits.length
    ? `<div class="remedy-box">
     <h3>📚 Gợi ý ôn tập theo ma trận (${r.missedUnits.length} ô có câu sai/bỏ trống)</h3>
     <p style="margin:0;font-size:.94rem;color:#6c4212">Chạm vào từng ô bên dưới để ôn lại khung “Cần nhớ” và luyện thêm dạng câu hỏi tương ứng:</p>
     <div class="remedy-chips">
      ${r.missedUnits.map((un) => `<button class="remedy-chip" data-act="open-unit" data-i="${un - 1}">Ô ${un}: ${esc(units[un - 1].title)} (${units[un - 1].levelLabel})</button>`).join('')}
     </div>
    </div>`
    : `<div class="remedy-box" style="background:#ebfaf3;border-color:#9ddbc2"><h3 style="color:#076a4f;margin:0">🏆 Tuyệt vời! Em đạt điểm tối đa 4,00 / 4,00 điểm!</h3></div>`

   summaryHTML = `
   <section class="result-box">
    <p class="lab-tag">KẾT QUẢ CHẤM ĐỀ PHẦN CHUNG · 4,0 ĐIỂM</p>
    <h2>${fmtPts(r.score)} / 4,00 điểm</h2>
    <div class="breakdown">
     <span>Mức Biết: <b>${fmtPts(r.bietScore)} / 2,00 đ</b></span>
     <span>Mức Hiểu: <b>${fmtPts(r.hieuScore)} / 2,00 đ</b></span>
     <span>Câu 1–12 (TN): <b>${r.mcRight}/12</b></span>
     <span>Câu 13 (Đ/S): <b>${r.tfRight}/4 ý</b></span>
     <span>Thời gian: <b>${fmtTime(r.elapsed)}</b></span>
    </div>
    <div class="review-links">
     <button class="btn primary" data-act="retry-run">Làm lại ${esc(ex.title)}</button>
     <button class="btn outline" data-act="toggle-mistakes">${mistakeOnly ? 'Hiện tất cả 13 câu' : 'Chỉ xem câu sai / bỏ trống'}</button>
     <button class="btn outline" data-act="open-ak" data-scope="de${ex.num}">Xem bảng đáp án</button>
     <button class="btn outline" data-act="print-review">${icon('sheet')} In bài chấm</button>
     <button class="btn outline" data-act="home">Về danh sách</button>
    </div>
   </section>
   ${remedyHTML}`

   const mcCards = ex.mc.map((q, idx) => {
    const picked = r.answers[idx]
    const isRight = picked !== '' && Number(picked) === q.correct
    if (mistakeOnly && isRight) return ''
    return reviewMCCard(q, picked, isRight, `Câu ${q.n} · Ô ${q.unit} (${q.topic})`, q.level === 'B' ? 'BIẾT' : 'HIỂU', q.level)
   }).join('')
   const tfAnyWrong = ex.tf.items.some((it, k) => r.answers[12 + k] !== (it.answer ? 'Đ' : 'S'))
   const tfCard = (mistakeOnly && !tfAnyWrong) ? '' : reviewTFCard(ex.tf, r.answers.slice(12, 16), 'Câu 13 · Kiến thức tổng hợp KHTN (Đúng/Sai)')
   cardsHTML = (mcCards + tfCard) || '<div class="review-card"><p>🎉 Em đã trả lời đúng cả 13 câu (16/16 ý)!</p></div>'
  }

  app.innerHTML = summaryHTML + `<section id="review-cards">${cardsHTML}</section>`
  window.scrollTo({ top: 0, behavior: 'instant' })
 }

 function reviewMCCard(q, picked, isRight, label, lvlLabel, lvlCode) {
  const pickedTxt = picked === '' ? 'Bỏ trống' : `Chọn ${LETTERS[Number(picked)]}`
  return `<article class="review-card">
   <div class="between" style="margin-bottom:8px;gap:8px">
    <h3 style="margin:0;color:#123f51">${esc(label)} <span class="lvl-badge lvl-${lvlCode}">${esc(lvlLabel)}</span></h3>
    <span class="badge ${isRight ? 'right' : 'miss'}" style="padding:3px 10px;border-radius:999px;font-weight:850;font-size:.86rem;background:${isRight ? '#ddf8ed' : '#ffece6'};color:${isRight ? '#066648' : '#a13314'}">${isRight ? '✓ Đúng' : `✗ ${pickedTxt} · Đúng: ${LETTERS[q.correct]}`}</span>
   </div>
   <p class="ak-stem">${fmt(q.p)}</p>
   ${fmtFig(q.fig)}
   <div class="ak-opts">
    ${q.options.map((opt, oi) => {
     let cls = 'ak-opt'
     let tag = ''
     if (oi === q.correct) { cls += ' right'; tag = ' ✓' }
     else if (picked !== '' && Number(picked) === oi) { cls += ' wrong'; tag = ' (Em chọn)' }
     return `<div class="${cls}" style="${picked !== '' && Number(picked) === oi && oi !== q.correct ? 'border-color:#e07b60;background:#fff3ef;color:#8c2a10' : ''}"><b>${LETTERS[oi]}.</b> ${fmt(opt)}${tag}</div>`
    }).join('')}
   </div>
   <div class="ak-why"><strong>Giải thích chi tiết:</strong> ${fmt(q.why)}</div>
  </article>`
 }

 function reviewTFCard(q, pickedArr, label) {
  const rightCount = q.items.filter((it, k) => pickedArr[k] === (it.answer ? 'Đ' : 'S')).length
  return `<article class="review-card">
   <div class="between" style="margin-bottom:8px;gap:8px">
    <h3 style="margin:0;color:#123f51">${esc(label)}</h3>
    <span style="padding:3px 10px;border-radius:999px;font-weight:850;font-size:.86rem;background:${rightCount === 4 ? '#ddf8ed' : '#fff2dc'};color:${rightCount === 4 ? '#066648' : '#964f00'}">Đúng ${rightCount}/4 ý (+${fmtPts(rightCount * 0.25)}đ)</span>
   </div>
   <p class="ak-stem">${fmt(q.p)}</p>
   <div class="ak-tf-list">
    ${q.items.map((it, k) => {
     const ansStr = it.answer ? 'Đ' : 'S'
     const picked = pickedArr[k]
     const ok = picked === ansStr
     const pickedLabel = picked === 'Đ' ? 'Đúng' : (picked === 'S' ? 'Sai' : 'Bỏ trống')
     return `<div class="ak-tf-row">
      <div class="ak-tf-row-head">
       <div><b>${it.key})</b> <span class="tf-lvl tf-lvl-${it.level}">[${it.level}]</span> ${fmt(it.text)}</div>
       <span class="ak-tf-badge ${it.answer ? 't' : 'f'}">Đáp án: ${it.answer ? 'Đúng' : 'Sai'}</span>
      </div>
      <div style="font-size:.86rem;font-weight:800;margin-bottom:6px;color:${ok ? '#066648' : '#a13314'}">
       ${ok ? '✓ Em chọn: ' + pickedLabel + ' (+0,25đ)' : '✗ Em chọn: ' + pickedLabel + ' (0đ)'}
      </div>
      <div class="ak-tf-why"><b>Giải thích:</b> ${fmt(it.why)}</div>
     </div>`
    }).join('')}
   </div>
  </article>`
 }

 // ===================== VIEW: PHẦN C · ĐÁP ÁN & GIẢI THÍCH KỸ =====================
 function openAnswers(scope = answerScope, updateHash = true) {
  pauseTimer()
  retrySubset = null
  view = 'answers'
  answerScope = scope || 'o1'
  setNavActive('nav-answers')
  if (updateHash) history.replaceState(null, '', answerScope === 'summary' ? '#dap-an' : '#dap-an-' + answerScope)
  renderAnswers()
 }

 function renderAnswers() {
  const pillsA = units.map((u) => `<button class="ak-pill ${answerScope === 'o' + u.num ? 'active' : ''}" data-act="ak-scope" data-scope="o${u.num}">Ô ${u.num}</button>`).join('')
  const pillsB = exams.map((ex) => `<button class="ak-pill ${answerScope === 'de' + ex.num ? 'active' : ''}" data-act="ak-scope" data-scope="de${ex.num}">Đề ${ex.num}</button>`).join('')

  app.innerHTML = `
  <section class="ak-header">
   <div>
    <span class="lab-tag">PHẦN C · TRA CỨU TOÀN BỘ TÀI LIỆU</span>
    <h1>Đáp án &amp; Giải thích chi tiết</h1>
    <p>Đầy đủ 13 ô Phần A (187 câu TN + 92 ý Đúng/Sai) và 5 đề Phần B (60 câu TN + 20 ý Đúng/Sai) — mọi câu và mọi ý đều có lời giải chi tiết.</p>
   </div>
   <div style="display:flex;gap:8px;flex-wrap:wrap">
    <button class="btn outline" data-act="print-review">${icon('sheet')} In phần đang xem</button>
    <button class="btn primary" data-act="home">Về luyện tập</button>
   </div>
  </section>

  <div class="ak-controls">
   <input type="search" id="ak-search" class="ak-search" value="${esc(answerQuery)}" placeholder="Tìm câu hỏi, công thức, từ khóa (vd: chiết suất, butane, Mendel, Down, BTU)...">
   <button class="ak-pill ${answerScope === 'summary' ? 'active' : ''}" data-act="ak-scope" data-scope="summary">Bảng đáp án nhanh (cả 18 phần)</button>
   <button class="ak-pill ${answerScope === 'all-a' ? 'active' : ''}" data-act="ak-scope" data-scope="all-a">Toàn bộ Phần A</button>
   <button class="ak-pill ${answerScope === 'all-b' ? 'active' : ''}" data-act="ak-scope" data-scope="all-b">Toàn bộ Phần B</button>
   <button class="ak-pill ${answerScope === 'all' ? 'active' : ''}" data-act="ak-scope" data-scope="all">Hiện tất cả để in</button>
  </div>

  <div class="ak-selector" aria-label="Chọn phần đáp án">
   <span style="font-weight:850;color:#355663;align-self:center;margin-right:4px">Phần A:</span>
   ${pillsA}
   <span style="font-weight:850;color:#355663;align-self:center;margin:0 4px 0 10px">Phần B:</span>
   ${pillsB}
  </div>

  <div id="ak-body"></div>`

  renderAnswersBody()
 }

 function renderAnswersBody() {
  const box = $('#ak-body')
  if (!box) return
  const q = answerQuery.trim().toLowerCase()

  if (q) {
   box.innerHTML = renderAnswerSearch(q)
   return
  }

  if (answerScope === 'summary') {
   box.innerHTML = renderAnswerSummaryAll()
   return
  }
  if (answerScope === 'all') {
   box.innerHTML = units.map(renderUnitAnswerSection).join('') + exams.map(renderExamAnswerSection).join('')
   return
  }
  if (answerScope === 'all-a') {
   box.innerHTML = units.map(renderUnitAnswerSection).join('')
   return
  }
  if (answerScope === 'all-b') {
   box.innerHTML = exams.map(renderExamAnswerSection).join('')
   return
  }
  const mo = answerScope.match(/^o(\d+)$/)
  if (mo) {
   const u = units[Number(mo[1]) - 1]
   if (u) { box.innerHTML = renderUnitAnswerSection(u); return }
  }
  const md = answerScope.match(/^de(\d+)$/)
  if (md) {
   const ex = exams[Number(md[1]) - 1]
   if (ex) { box.innerHTML = renderExamAnswerSection(ex); return }
  }
  box.innerHTML = renderUnitAnswerSection(units[0])
 }

 function renderAnswerSummaryAll() {
  const unitTables = units.map((u) => {
   const head = `<div class="ak-sec-head">
    <h2>Ô ${u.num}: ${esc(u.title)} <span class="lvl-badge lvl-${u.level}">${esc(u.levelLabel)}</span></h2>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
     <button class="jump-unit" data-act="ak-scope" data-scope="o${u.num}">Xem giải thích chi tiết →</button>
     <button class="jump-unit" data-act="open-unit" data-i="${u.num - 1}">Luyện Ô ${u.num}</button>
    </div>
   </div>`
   if (u.type === 'mc') {
    return `<section class="ak-section">${head}<div class="ak-grid">${u.questions.map((q) => `<a class="ak-cell" href="#dap-an-o${u.num}" data-act="ak-jump" data-scope="o${u.num}" data-anchor="ak-o${u.num}-c${q.n}"><small>Câu ${q.n}</small><strong>${LETTERS[q.correct]}</strong></a>`).join('')}</div></section>`
   }
   return `<section class="ak-section">${head}<div class="ak-tf-grid">${u.questions.map((q) => `<a class="ak-tf-cell" href="#dap-an-o13" data-act="ak-jump" data-scope="o13" data-anchor="ak-o13-c${q.n}"><span>Câu ${q.n}</span><span class="ak-tf-seq">${q.items.map((it) => `<span class="${it.answer ? 'ak-dot-t' : 'ak-dot-f'}">${it.key}:${it.answer ? 'Đ' : 'S'}</span>`).join('')}</span></a>`).join('')}</div></section>`
  }).join('')

  const examTables = exams.map((ex) => {
   return `<section class="ak-section">
    <div class="ak-sec-head">
     <h2>${esc(ex.title)} <span class="lvl-badge lvl-BH">4,0 điểm</span></h2>
     <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="jump-unit" data-act="ak-scope" data-scope="de${ex.num}">Xem giải thích chi tiết →</button>
      <button class="jump-unit" data-act="open-exam" data-i="${ex.num - 1}">Làm Đề ${ex.num}</button>
     </div>
    </div>
    <div class="ak-grid">
     ${ex.mc.map((q) => `<a class="ak-cell" href="#dap-an-de${ex.num}" data-act="ak-jump" data-scope="de${ex.num}" data-anchor="ak-de${ex.num}-c${q.n}"><small>Câu ${q.n}</small><strong>${LETTERS[q.correct]}</strong></a>`).join('')}
    </div>
    <div class="ak-tf-grid">
     <a class="ak-tf-cell" href="#dap-an-de${ex.num}" data-act="ak-jump" data-scope="de${ex.num}" data-anchor="ak-de${ex.num}-c13">
      <span>Câu 13 (Đ/S)</span>
      <span class="ak-tf-seq">${ex.tf.items.map((it) => `<span class="${it.answer ? 'ak-dot-t' : 'ak-dot-f'}">${it.key}:${it.answer ? 'Đ' : 'S'}</span>`).join('')}</span>
     </a>
    </div>
   </section>`
  }).join('')

  return unitTables + examTables
 }

 function renderUnitAnswerSection(u) {
  const quickGrid = u.type === 'mc'
   ? `<div class="ak-grid">${u.questions.map((q) => `<a class="ak-cell" href="#ak-o${u.num}-c${q.n}"><small>Câu ${q.n}</small><strong>${LETTERS[q.correct]}</strong></a>`).join('')}</div>`
   : `<div class="ak-tf-grid">${u.questions.map((q) => `<a class="ak-tf-cell" href="#ak-o${u.num}-c${q.n}"><span>Câu ${q.n}</span><span class="ak-tf-seq">${q.items.map((it) => `<span class="${it.answer ? 'ak-dot-t' : 'ak-dot-f'}">${it.key}:${it.answer ? 'Đ' : 'S'}</span>`).join('')}</span></a>`).join('')}</div>`

  const details = u.type === 'mc'
   ? u.questions.map((q) => renderAKMCItem(q, `ak-o${u.num}-c${q.n}`, `Câu ${q.n}`, u.level, u.levelLabel)).join('')
   : u.questions.map((q) => renderAKTFItem(q, `ak-o${u.num}-c${q.n}`, `Câu ${q.n}`)).join('')

  return `<section class="ak-section">
   <div class="ak-sec-head">
    <div>
     <h2>Ô ${u.num}: ${esc(u.title)} <span class="lvl-badge lvl-${u.level}">${esc(u.levelLabel)}</span></h2>
     <div style="font-size:.88rem;color:#4f6b76;margin-top:3px">${esc(u.sgk)} · ${u.type === 'tf' ? u.questions.length + ' câu (' + (u.questions.length * 4) + ' ý Đúng/Sai)' : u.questions.length + ' câu trắc nghiệm'}</div>
    </div>
    <button class="btn outline" data-act="open-unit" data-i="${u.num - 1}">Luyện Ô ${u.num} →</button>
   </div>
   <details class="remember-box" style="max-width:none;margin:0 0 14px">
    <summary><span>📌 Khung “Cần nhớ” — Ô ${u.num}</span><small>${esc(u.sgk)}</small></summary>
    <ul class="remember-list">${u.notes.map((n) => `<li>${fmt(n)}</li>`).join('')}</ul>
   </details>
   <h3 style="margin:0 0 6px;font-size:.98rem;color:#285060">Bảng đáp án nhanh (chạm số câu để xem giải thích):</h3>
   ${quickGrid}
   <h3 style="margin:14px 0 6px;font-size:.98rem;color:#285060">Đáp án &amp; giải thích chi tiết từng câu:</h3>
   ${details}
  </section>`
 }

 function renderExamAnswerSection(ex) {
  return `<section class="ak-section">
   <div class="ak-sec-head">
    <div>
     <h2>${esc(ex.title)} <span class="lvl-badge lvl-BH">4,0 điểm · 20 phút</span></h2>
     <div style="font-size:.88rem;color:#4f6b76;margin-top:3px">Câu 1–12: trắc nghiệm (0,25đ/câu) · Câu 13: Đúng/Sai 4 ý (0,25đ/ý)</div>
    </div>
    <button class="btn outline" data-act="open-exam" data-i="${ex.num - 1}">Làm Đề ${ex.num} →</button>
   </div>
   <h3 style="margin:0 0 6px;font-size:.98rem;color:#285060">Bảng đáp án nhanh:</h3>
   <div class="ak-grid">
    ${ex.mc.map((q) => `<a class="ak-cell" href="#ak-de${ex.num}-c${q.n}"><small>Câu ${q.n}</small><strong>${LETTERS[q.correct]}</strong></a>`).join('')}
   </div>
   <div class="ak-tf-grid">
    <a class="ak-tf-cell" href="#ak-de${ex.num}-c13">
     <span>Câu 13 (Đ/S)</span>
     <span class="ak-tf-seq">${ex.tf.items.map((it) => `<span class="${it.answer ? 'ak-dot-t' : 'ak-dot-f'}">${it.key}:${it.answer ? 'Đ' : 'S'}</span>`).join('')}</span>
    </a>
   </div>
   <h3 style="margin:14px 0 6px;font-size:.98rem;color:#285060">Đáp án &amp; giải thích chi tiết từng câu:</h3>
   ${ex.mc.map((q) => renderAKMCItem(q, `ak-de${ex.num}-c${q.n}`, `Câu ${q.n} · Ô ${q.unit} (${q.topic})`, q.level, q.level === 'B' ? 'BIẾT' : 'HIỂU')).join('')}
   ${renderAKTFItem(ex.tf, `ak-de${ex.num}-c13`, 'Câu 13 · Kiến thức tổng hợp KHTN (Đúng/Sai)')}
  </section>`
 }

 function renderAKMCItem(q, anchorId, heading, lvlCode, lvlLabel) {
  return `<article class="ak-item" id="${anchorId}">
   <div class="ak-qhead">
    <span class="ak-qnum">${esc(heading)}</span>
    <span class="lvl-badge lvl-${lvlCode}">${esc(lvlLabel)}</span>
    <span class="ak-tf-badge t">Đáp án: ${LETTERS[q.correct]}</span>
   </div>
   <p class="ak-stem">${fmt(q.p)}</p>
   ${fmtFig(q.fig)}
   <div class="ak-opts">
    ${q.options.map((opt, oi) => `<div class="ak-opt ${oi === q.correct ? 'right' : ''}"><b>${LETTERS[oi]}.</b> ${fmt(opt)}${oi === q.correct ? ' ✓' : ''}</div>`).join('')}
   </div>
   <div class="ak-why"><strong>Giải thích:</strong> ${fmt(q.why)}</div>
  </article>`
 }

 function renderAKTFItem(q, anchorId, heading) {
  return `<article class="ak-item" id="${anchorId}">
   <div class="ak-qhead">
    <span class="ak-qnum">${esc(heading)}</span>
    <span class="lvl-badge lvl-BH">2 ý Biết · 2 ý Hiểu</span>
   </div>
   <p class="ak-stem">${fmt(q.p)}</p>
   <div class="ak-tf-list">
    ${q.items.map((it) => `<div class="ak-tf-row">
     <div class="ak-tf-row-head">
      <div><b>${it.key})</b> <span class="tf-lvl tf-lvl-${it.level}">[${it.level}]</span> ${fmt(it.text)}</div>
      <span class="ak-tf-badge ${it.answer ? 't' : 'f'}">${it.answer ? 'ĐÚNG' : 'SAI'}</span>
     </div>
     <div class="ak-tf-why"><b>Giải thích:</b> ${fmt(it.why)}</div>
    </div>`).join('')}
   </div>
  </article>`
 }

 function renderAnswerSearch(query) {
  const hits = []
  units.forEach((u) => {
   if (u.type === 'mc') {
    u.questions.forEach((q) => {
     const hay = (q.p + ' ' + q.options.join(' ') + ' ' + q.why + ' ' + u.title).toLowerCase()
     if (hay.includes(query)) hits.push(renderAKMCItem(q, `sr-o${u.num}-c${q.n}`, `Ô ${u.num} · Câu ${q.n} (${u.title})`, u.level, u.levelLabel))
    })
   } else {
    u.questions.forEach((q) => {
     const hay = (q.p + ' ' + q.items.map((it) => it.text + ' ' + it.why).join(' ')).toLowerCase()
     if (hay.includes(query)) hits.push(renderAKTFItem(q, `sr-o13-c${q.n}`, `Ô 13 · Câu ${q.n} (Đúng/Sai)`))
    })
   }
  })
  exams.forEach((ex) => {
   ex.mc.forEach((q) => {
    const hay = (q.p + ' ' + q.options.join(' ') + ' ' + q.why + ' ' + q.topic).toLowerCase()
    if (hay.includes(query)) hits.push(renderAKMCItem(q, `sr-de${ex.num}-c${q.n}`, `${ex.title} · Câu ${q.n} (${q.topic})`, q.level, q.level === 'B' ? 'BIẾT' : 'HIỂU'))
   })
   const tfHay = ex.tf.items.map((it) => it.text + ' ' + it.why).join(' ').toLowerCase()
   if (tfHay.includes(query)) hits.push(renderAKTFItem(ex.tf, `sr-de${ex.num}-c13`, `${ex.title} · Câu 13 (Đúng/Sai)`))
  })
  if (!hits.length) {
   return `<section class="ak-section"><p style="text-align:center;color:#526d79">Không tìm thấy câu hỏi nào chứa “<b>${esc(query)}</b>”.</p></section>`
  }
  return `<section class="ak-section"><p style="margin:0 0 12px;color:#395866;font-weight:780">Tìm thấy <b>${hits.length}</b> câu phù hợp với “${esc(query)}”:</p>${hits.join('')}</section>`
 }

 // ===================== VIEW: HISTORY =====================
 function openHistory(updateHash = true) {
  pauseTimer()
  retrySubset = null
  view = 'history'
  setNavActive('nav-history')
  if (updateHash) history.replaceState(null, '', '#ket-qua')

  if (!state.history.length) {
   app.innerHTML = `<section class="matrix-card" style="text-align:center;padding:34px 20px">
    <h2>Chưa có kết quả nào</h2>
    <p>Hãy hoàn thành ít nhất một ô luyện ở Phần A hoặc một đề ở Phần B để xem thống kê và lời giải lại tại đây.</p>
    <button class="btn primary" data-act="home">Bắt đầu luyện tập</button>
   </section>`
   return
  }

  app.innerHTML = `
  <section class="matrix-card">
   <div class="between" style="margin-bottom:14px;flex-wrap:wrap;gap:10px">
    <h2 style="margin:0">Lịch sử làm bài (${state.history.length} lượt)</h2>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
     <button class="btn outline" data-act="clear-history">Xóa lịch sử</button>
     <button class="btn primary" data-act="home">Về luyện tập</button>
    </div>
   </div>
   <div style="display:grid;gap:10px">
    ${state.history.map((r, hi) => {
     const scoreTxt = r.kind === 'exam' ? `${fmtPts(r.score)} / 4,00 điểm` : `${r.score}/${r.maxScore} (${r.pct}%)`
     const pass = r.pct >= 80
     return `<button class="history-line" data-act="open-review" data-i="${hi}" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;padding:13px 16px;border-radius:14px;border:1.5px solid #d7e8e4;background:#fff;cursor:pointer">
      <div>
       <strong style="color:#123f51;font-size:1.02rem">${esc(r.title)}</strong>
       <div style="font-size:.86rem;color:#526e79;margin-top:2px">${fmtDate(r.date)} · Thời gian: ${fmtTime(r.elapsed)}</div>
      </div>
      <div style="text-align:right">
       <strong style="color:${pass ? '#087960' : '#b85314'};font-size:1.08rem">${scoreTxt}</strong>
       <div style="font-size:.82rem;color:#4f6d79">Xem lời giải →</div>
      </div>
     </button>`
    }).join('')}
   </div>
  </section>`
 }

 // ===================== PRINT PAPER =====================
 function printPaper() {
  let box = $('#print-quiz')
  if (!box) {
   box = document.createElement('div')
   box.id = 'print-quiz'
   document.body.append(box)
  }
  if (view === 'exam') {
   const ex = exams[currentIdx]
   box.innerHTML = `
   <h1 style="text-align:center;margin:0 0 4px">${esc(ex.title.toUpperCase())}</h1>
   <p style="text-align:center;margin:0 0 12px"><i>Môn Khoa học tự nhiên 9 · Thời gian: 20 phút · Tổng điểm: 4,0 điểm</i></p>
   ${ex.mc.map((q) => `<article><p><b>Câu ${q.n}.</b> ${fmt(q.p)}</p>${fmtFig(q.fig)}<div class="print-opts">${q.options.map((o, i) => `<div><b>${LETTERS[i]}.</b> ${fmt(o)}</div>`).join('')}</div></article>`).join('')}
   <article><p><b>Câu 13.</b> ${fmt(ex.tf.p)}</p>
    ${ex.tf.items.map((it) => `<p style="margin:4px 0 4px 12px"><b>${it.key})</b> ${fmt(it.text)} <i>(Đúng / Sai)</i></p>`).join('')}
   </article>`
  } else if (view === 'unit') {
   const u = units[currentIdx]
   box.innerHTML = `
   <h1 style="text-align:center;margin:0 0 4px">ÔN LUYỆN Ô ${u.num}: ${esc(u.title.toUpperCase())} (${esc(u.levelLabel)})</h1>
   <p style="text-align:center;margin:0 0 12px"><i>${esc(u.sgk)}</i></p>
   ${u.type === 'mc'
    ? u.questions.map((q) => `<article><p><b>Câu ${q.n}.</b> ${fmt(q.p)}</p>${fmtFig(q.fig)}<div class="print-opts">${q.options.map((o, i) => `<div><b>${LETTERS[i]}.</b> ${fmt(o)}</div>`).join('')}</div></article>`).join('')
    : u.questions.map((q) => `<article><p><b>Câu ${q.n}.</b> ${fmt(q.p)}</p>${q.items.map((it) => `<p style="margin:3px 0 3px 12px"><b>${it.key})</b> [${it.level}] ${fmt(it.text)} <i>(Đúng / Sai)</i></p>`).join('')}</article>`).join('')}`
  }
  document.body.classList.add('printing-quiz')
  window.print()
  setTimeout(() => document.body.classList.remove('printing-quiz'), 300)
 }

 // ===================== HELP MODAL =====================
 function openHelp() {
  modal(
   'Hướng dẫn luyện phần chung 4 điểm',
   `<p>Tài liệu bám sát ma trận đề thi <b>HSG tỉnh KHTN lớp 9 (Sở GD&amp;ĐT Hà Tĩnh)</b> và bộ <b>SGK Kết nối tri thức với cuộc sống</b>.</p>
   <ul style="padding-left:20px;line-height:1.65;color:#2c4d5b">
    <li><b>Phần A (13 ô theo ma trận):</b> Gồm 187 câu trắc nghiệm (Ô 1–12) và 23 câu Đúng/Sai = 92 ý (Ô 13). Bật <i>Chấm ngay từng câu</i> để xem đáp án và giải thích chi tiết ngay khi chọn. Ô nào đạt dưới 80%, hãy mở khung <b>Cần nhớ</b> và bấm <b>Làm lại câu sai</b>.</li>
    <li><b>Phần B (5 đề hoàn chỉnh):</b> Mỗi đề 13 câu (12 câu TN × 0,25đ + Câu 13 Đúng/Sai 4 ý × 0,25đ = <b>4,0 điểm</b>), đồng hồ đếm ngược <b>20 phút</b>. Sau khi nộp sẽ phân tích riêng điểm Biết / Hiểu và gợi ý đúng ô cần ôn lại.</li>
    <li><b>Phần C (Đáp án &amp; giải thích kỹ):</b> Mở mục <b>Đáp án</b> trên thanh điều hướng để tra cứu bảng đáp án nhanh, tìm kiếm từ khóa và đọc lời giải chi tiết cho mọi câu và mọi ý Đúng/Sai.</li>
    <li><b>Phím tắt khi làm trắc nghiệm:</b> Nhấn phím <code>A–D</code> hoặc <code>1–4</code> để chọn đáp án, phím <code>←</code> / <code>→</code> để chuyển câu.</li>
   </ul>`,
   btn('close', 'Đã hiểu', true)
  )
 }

 // ===================== EVENT HANDLERS =====================
 document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-act]')
  if (!b || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return
  ev.preventDefault()
  const act = b.dataset.act
  const i = Number(b.dataset.i)

  switch (act) {
   case 'home': renderHome(); break
   case 'answers': openAnswers(answerScope); break
   case 'history': openHistory(); break
   case 'help': openHelp(); break
   case 'close': if (popup.open) popup.close(); popup.innerHTML = ''; break
   case 'home-tab': homeTab = b.dataset.tab; renderHome(false); break
   case 'filter-subj': subjectFilter = b.dataset.subj; renderHomePanel(); break
   case 'open-unit': openUnit(i); break
   case 'open-exam': openExam(i); break
   case 'open-review': openReview(state.history[i]); break
   case 'open-ak': openAnswers(b.dataset.scope); break
   case 'ak-scope':
    answerQuery = ''
    answerScope = b.dataset.scope
    history.replaceState(null, '', answerScope === 'summary' ? '#dap-an' : '#dap-an-' + answerScope)
    renderAnswers()
    break
   case 'ak-jump': {
    const scope = b.dataset.scope
    const anchor = b.dataset.anchor
    answerQuery = ''
    answerScope = scope
    history.replaceState(null, '', '#dap-an-' + scope)
    renderAnswers()
    setTimeout(() => {
     const el = document.getElementById(anchor)
     if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 30)
    break
   }
   case 'jump-q':
    currentQ = i
    if (view === 'unit') renderUnitQuestion()
    else if (view === 'exam') renderExamQuestion()
    break
   case 'prev-q':
    if (currentQ > 0) {
     currentQ--
     if (view === 'unit') renderUnitQuestion()
     else if (view === 'exam') renderExamQuestion()
    }
    break
   case 'next-q':
    currentQ++
    if (view === 'unit') renderUnitQuestion()
    else if (view === 'exam') renderExamQuestion()
    break
   case 'pick-mc': {
    const d = activeDraft()
    if (view === 'unit') {
     const qIndices = retrySubset || units[currentIdx].questions.map((_, k) => k)
     d.answers[qIndices[currentQ]] = String(i)
     if (!retrySubset) save()
     renderUnitQuestion()
    } else if (view === 'exam') {
     d.answers[currentQ] = String(i)
     save()
     renderExamQuestion()
    }
    break
   }
   case 'pick-tf': {
    const d = activeDraft()
    const k = Number(b.dataset.k)
    const v = b.dataset.v
    if (view === 'unit') {
     const qIndices = retrySubset || units[currentIdx].questions.map((_, idx) => idx)
     d.answers[qIndices[currentQ] * 4 + k] = v
     if (!retrySubset) save()
     renderUnitQuestion()
    } else if (view === 'exam') {
     d.answers[12 + k] = v
     save()
     renderExamQuestion()
    }
    break
   }
   case 'submit-unit': confirmSubmit('unit'); break
   case 'submit-exam': confirmSubmit('exam'); break
   case 'jump-gap':
    if (popup.open) popup.close()
    currentQ = i
    if (view === 'unit') renderUnitQuestion()
    else if (view === 'exam') renderExamQuestion()
    break
   case 'confirm-finish': if (view === 'unit' || view === 'exam') finishCurrent(); break
   case 'retry-run':
    if (reviewed.kind === 'unit') openUnit(reviewed.idx)
    else openExam(reviewed.idx)
    break
   case 'retry-wrong':
    if (reviewed && reviewed.kind === 'unit' && reviewed.wrongQIndices?.length) {
     openUnit(reviewed.idx, reviewed.wrongQIndices, false)
    }
    break
   case 'toggle-mistakes':
    mistakeOnly = !mistakeOnly
    renderReview()
    break
   case 'clear-history':
    modal(
     'Xóa toàn bộ lịch sử?',
     '<p>Tất cả kết quả đã lưu trên trình duyệt này sẽ bị xóa (không ảnh hưởng nội dung đề).</p>',
     btn('close', 'Hủy', false) + btn('confirm-clear', 'Xóa lịch sử', true)
    )
    break
   case 'confirm-clear':
    if (popup.open) popup.close()
    state.history = []
    state.drafts = {}
    save()
    toast('Đã xóa lịch sử làm bài.')
    openHistory(false)
    break
   case 'zoom': {
    const fig = figures[b.dataset.fig]
    if (fig) modal('Hình minh họa', '<div class="viewfig">' + fig + '</div>', btn('close', 'Đóng', true), true)
    break
   }
   case 'print-paper': printPaper(); break
   case 'print-review': window.print(); break
   case 'download':
    if (window.vuontoanExportHTML) window.vuontoanExportHTML(DOWNLOAD_NAME, b)
    break
  }
 })

 document.addEventListener('change', (ev) => {
  if (ev.target.id === 'instant-toggle') {
   state.instant = ev.target.checked
   save()
   if (view === 'unit') renderUnitQuestion()
  }
 })

 document.addEventListener('input', (ev) => {
  if (ev.target.id === 'ak-search') {
   answerQuery = ev.target.value
   renderAnswersBody()
  }
 })

 document.addEventListener('keydown', (ev) => {
  if (popup.open || ev.target.matches('input,textarea,select')) return
  if (view === 'unit' || view === 'exam') {
   const isMC = (view === 'unit' && units[currentIdx].type === 'mc') || (view === 'exam' && currentQ < 12)
   if (ev.key === 'ArrowLeft' && currentQ > 0) {
    currentQ--
    view === 'unit' ? renderUnitQuestion() : renderExamQuestion()
   } else if (ev.key === 'ArrowRight') {
    const maxQ = view === 'exam' ? 12 : ((retrySubset || units[currentIdx].questions).length - 1)
    if (currentQ < maxQ) {
     currentQ++
     view === 'unit' ? renderUnitQuestion() : renderExamQuestion()
    }
   } else if (isMC) {
    const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 }
    const idx = map[ev.key.toLowerCase()]
    if (idx !== undefined) {
     const d = activeDraft()
     if (view === 'unit') {
      const qIndices = retrySubset || units[currentIdx].questions.map((_, k) => k)
      d.answers[qIndices[currentQ]] = String(idx)
      if (!retrySubset) save()
      renderUnitQuestion()
     } else {
      d.answers[currentQ] = String(idx)
      save()
      renderExamQuestion()
     }
    }
   }
  }
 })

 // Decorate header & footer icons
 $('#nav-home').insertAdjacentHTML('afterbegin', icon('grid'))
 $('#nav-answers').insertAdjacentHTML('afterbegin', icon('book'))
 $('#nav-history').insertAdjacentHTML('afterbegin', icon('award'))
 $('.help').innerHTML = icon('help')
 const dlBtn = $('footer button')
 if (dlBtn) {
  dlBtn.insertAdjacentHTML('afterbegin', icon('download'))
  if (!canExport) {
   dlBtn.remove()
   if (location.protocol === 'file:') {
    document.querySelectorAll('.to-index').forEach((a) => { a.href = 'https://ducta1092.github.io/teach-kids/' })
   }
  }
 }

 // Hash routing
 function routeFromHash() {
  const h = location.hash
  let m
  if ((m = h.match(/^#o-(\d{1,2})$/)) && units[Number(m[1]) - 1]) {
   openUnit(Number(m[1]) - 1, null, false)
  } else if ((m = h.match(/^#de-(\d)$/)) && exams[Number(m[1]) - 1]) {
   openExam(Number(m[1]) - 1, false)
  } else if (h === '#dap-an') {
   openAnswers('summary', false)
  } else if ((m = h.match(/^#dap-an-(.+)$/))) {
   openAnswers(m[1], false)
  } else if (h === '#ma-tran') {
   homeTab = 'm'; renderHome(false)
  } else if (h === '#ket-qua') {
   openHistory(false)
  } else {
   renderHome(false)
  }
 }

 restore()
 routeFromHash()
 window.addEventListener('hashchange', routeFromHash)
 window.addEventListener('pagehide', pauseTimer)
 window.addEventListener('pageshow', (e) => { if (e.persisted && (view === 'unit' || view === 'exam')) startTime = Date.now() })
 setInterval(tick, 1000)
 setInterval(() => { if ((view === 'unit' || view === 'exam') && !retrySubset) save() }, 30000)
})()
