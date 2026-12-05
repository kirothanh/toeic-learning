/* Shared helpers for the daily-content pages (daily-writing.html, speaking.html). Needs assets/app.js. */
(function () {
  const { Store, esc, SRS } = App;
  const MARK = /\[\[([^\[\]|]+)(?:\|([^\[\]]+))?\]\]/g;

  window.DAILY_DATA = window.DAILY_DATA || {};
  const loading = {};
  /* Load data/<dir>/<date>.js with a <script> tag (works on file:// and on GitHub Pages). */
  function loadDay(dir, date) {
    const box = window.DAILY_DATA[dir] || {};
    if (box[date]) return Promise.resolve(box[date]);
    const k = dir + '/' + date;
    if (!loading[k]) loading[k] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = `data/${dir}/${date}.js`;
      s.onload = () => resolve((window.DAILY_DATA[dir] || {})[date]);
      s.onerror = () => { delete loading[k]; reject(new Error('load failed')); };
      document.head.appendChild(s);
    });
    return loading[k];
  }

  function fmtDate(d) { const [y, m, dd] = d.split('-'); return `${dd}/${m}/${y}`; }

  /* Escape text, then turn [[shown|key]] marks into HTML via fn(shownHtml, key). */
  function markup(text, fn) {
    // keys are taken from the raw text (before escaping) so that "that'll be" matches its entry
    let out = '', last = 0;
    text.replace(MARK, (all, shown, key, off) => {
      out += esc(text.slice(last, off)) + fn(esc(shown), (key || shown).trim().toLowerCase());
      last = off + all.length;
      return all;
    });
    return out + esc(text.slice(last));
  }
  function plain(text) { return text.replace(MARK, (a, t) => t); }

  /* ---------- popover ---------- */
  let pop = null;
  function ensurePop() {
    if (pop) return pop;
    pop = document.createElement('div');
    pop.className = 'dpop';
    pop.hidden = true;
    document.body.appendChild(pop);
    document.addEventListener('click', e => { if (!pop.contains(e.target) && !e.target.closest('[data-pop]')) hidePop(); });
    window.addEventListener('resize', hidePop);
    return pop;
  }
  function showPop(anchor, html) {
    const p = ensurePop();
    document.querySelectorAll('[data-pop].on').forEach(x => x.classList.remove('on'));
    anchor.classList.add('on');
    p.innerHTML = html;
    p.hidden = false;
    const r = anchor.getBoundingClientRect();
    const w = Math.min(360, window.innerWidth - 24);
    p.style.maxWidth = w + 'px';
    const left = Math.max(12, Math.min(r.left + window.scrollX, window.scrollX + window.innerWidth - w - 12));
    p.style.left = left + 'px';
    p.style.top = (r.bottom + window.scrollY + 6) + 'px';
    p.querySelectorAll('[data-say]').forEach(b => b.onclick = e => { e.stopPropagation(); App.speak(b.dataset.say); });
  }
  function hidePop() {
    if (pop) pop.hidden = true;
    document.querySelectorAll('[data-pop].on').forEach(x => x.classList.remove('on'));
  }

  /* ---------- SRS ---------- */
  /* items: [{ key, w, pos, vi, ex, note }] - keys must carry a prefix such as 'wp:' or 'sp:'. */
  function addToSrs(items, src) {
    const cv = Store.get('customVocab', {});
    const data = SRS.load();
    const now = Date.now();
    let added = 0;
    items.forEach(it => {
      cv[it.key] = { w: it.w, pos: it.pos, vi: it.vi, ex: it.ex, note: it.note || '', src };
      if (!data[it.key]) { data[it.key] = { i: 0, e: 2.5, r: 0, l: 0, d: now, added: now }; added++; }
    });
    Store.set('customVocab', cv);
    SRS.save(data);
    App.Review.addNew(items);
    return added;
  }
  function inSrs(keys) { const d = SRS.load(); return keys.filter(k => d[k]).length; }

  /* ---------- side list (days -> items) ---------- */
  function renderSide(opts) {
    // opts: { el, index, listKey, current, isDone(id) -> badge html|'' , label(item) -> html, onGo(id) }
    const { el, index, listKey, current } = opts;
    if (!index.length) { el.innerHTML = '<div class="small muted">Không có bài nào.</div>'; return; }
    let html = `<button class="side-item ${!current ? 'active' : ''}" data-id=""><span>${opts.overviewLabel || '🗓️ Tổng quan'}</span></button>`;
    index.forEach(d => {
      const items = d[listKey].filter(opts.filter || (() => true));
      if (!items.length) return;
      html += `<div class="small muted" style="margin:8px 4px 2px"><b>${fmtDate(d.date)}</b></div>`;
      html += items.map(it => `<button class="side-item ${it.id === current ? 'active' : ''}" data-id="${it.id}">
        <span>${opts.label(it)}</span>${opts.isDone(it.id) || ''}</button>`).join('');
    });
    el.innerHTML = html;
    el.querySelectorAll('[data-id]').forEach(b => b.onclick = () => opts.onGo(b.dataset.id || null));
    App.revealActive(el);
  }

  const norm = x => x.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

  /* phrase may contain "..." / "…" for split patterns like "not only ... but also" */
  function containsPhrase(text, phrase) {
    const parts = phrase.toLowerCase().split(/\s*(?:\.\.\.|…)\s*/).map(p => p.replace(/^[\s,.;:!?]+|[\s,.;:!?]+$/g, '')).filter(Boolean);
    const t = ' ' + text.toLowerCase().replace(/\s+/g, ' ') + ' ';
    let pos = 0;
    for (const part of parts) {
      const re = new RegExp('(?<![a-z])' + part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z])', 'g');
      re.lastIndex = pos;
      const m = re.exec(t);
      if (!m) return false;
      pos = m.index + m[0].length;
    }
    return true;
  }

  /* word-level similarity between what was said and the target line (0-100) + diff html */
  function compareSpeech(said, target) {
    const a = norm(said).split(' ').filter(Boolean), b = norm(target).split(' ').filter(Boolean);
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    const hit = new Set();
    for (let i = a.length, j = b.length; i > 0 && j > 0;) {
      if (a[i - 1] === b[j - 1]) { hit.add(j - 1); i--; j--; } else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--;
    }
    const score = b.length ? Math.round(dp[a.length][b.length] / Math.max(a.length, b.length) * 100) : 0;
    const html = b.map((w, i) => hit.has(i) ? `<span class="w-ok">${esc(w)}</span>` : `<span class="w-miss">${esc(w)}</span>`).join(' ');
    return { score, html };
  }

  /* ---------- day picker: ‹ [select date] › ---------- */
  const WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  function fmtDay(d, short) {
    const [y, m, dd] = d.split('-').map(Number);
    const wd = WD[new Date(y, m - 1, dd).getDay()];
    const t = App.todayStr();
    const tag = d === t ? ' · hôm nay' : d === App.todayStr(new Date(Date.now() - 864e5)) ? ' · hôm qua' : '';
    const date = `${String(dd).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;
    const shortDate = y === new Date().getFullYear() ? date.slice(0, 5) : date;
    return short ? shortDate + tag : `${wd}, ${date}${tag}`;
  }
  /* opts: { el, dates (newest first), storeKey, initial, progress(date) -> '3/5' | '', onChange(date|'') }
     Returns { get(), set(date) }. '' means "all days". */
  function dayPicker(opts) {
    const { el, dates } = opts;
    let value = opts.initial != null ? opts.initial : Store.get(opts.storeKey, null);
    if (value !== '' && !dates.includes(value)) value = dates[0] || '';
    el.innerHTML = `<div class="daypick">
        <button class="btn sm" data-dir="1" title="Ngày trước">‹</button>
        <select aria-label="Chọn ngày"></select>
        <button class="btn sm" data-dir="-1" title="Ngày sau">›</button></div>`;
    const sel = el.querySelector('select');
    const draw = () => {
      sel.innerHTML = dates.map(d => {
        const pr = opts.progress ? opts.progress(d) : '';
        return `<option value="${d}">${fmtDay(d, true)}${pr ? ' (' + pr + ')' : ''}</option>`;
      }).join('') + `<option value="">📚 Tất cả ${dates.length} ngày</option>`;
      sel.value = value;
      const i = dates.indexOf(value);
      el.querySelector('[data-dir="1"]').disabled = value === '' || i >= dates.length - 1;
      el.querySelector('[data-dir="-1"]').disabled = value === '' || i <= 0;
    };
    const set = (v, silent) => {
      value = v;
      Store.set(opts.storeKey, v);
      draw();
      if (!silent && opts.onChange) opts.onChange(v);
    };
    sel.onchange = () => set(sel.value);
    el.querySelectorAll('[data-dir]').forEach(b => b.onclick = () => {
      const i = dates.indexOf(value) + Number(b.dataset.dir);
      if (i >= 0 && i < dates.length) set(dates[i]);
    });
    draw();
    return { get: () => value, set: v => set(v, true), refresh: draw };
  }

  window.Daily = { fmtDay, dayPicker, loadDay, fmtDate, markup, plain, showPop, hidePop, addToSrs, inSrs, renderSide, norm, containsPhrase, compareSpeech };
})();
