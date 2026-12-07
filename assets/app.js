/* TOEIC 800+ — shared helpers: storage, nav, quiz engine, TTS, SRS */
(function () {
  'use strict';
  const PREFIX = 'toeic800:';

  /* Keys that stay on this device only (UI settings, caches, sync bookkeeping). Everything else under the
     prefix is progress and is synced between devices (see Progress below). The review list has its own sync. */
  const NO_SYNC = new Set(['theme', 'vocabReverse', 'vocabAutoSpeak', 'storyField', 'storyUnread', 'spTodoOnly',
    'spShowVi', 'spRate', 'dwTodoOnly', 'grammarExam', 'dictCache', 'deviceId', 'reviewSync', 'reviewDirty',
    'reviewSeeded', 'reviewWords', 'reviewGone', 'drillMistakes', 'topicStats', 'progSync', 'progDirty']);
  const META_KEY = 'toeic800-sync-meta';   // when each item last changed; outside the prefix, so not in backups
  const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
  // compare ignoring key order (data coming back from GitHub may list keys in another order)
  const stable = v => Array.isArray(v) ? '[' + v.map(stable).join(',') + ']'
    : isMap(v) ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}'
    : JSON.stringify(v === undefined ? null : v);
  const same = (a, b) => stable(a) === stable(b);
  const Meta = {
    load() { try { return JSON.parse(localStorage.getItem(META_KEY)) || {}; } catch (e) { return {}; } },
    save(m) { try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch (e) { /* ignore */ } }
  };
  let onProgressChange = null;   // set by Progress: schedules a sync
  /* record what changed: for an object (a map of items) each changed, added or removed item gets the time,
     so two devices can be merged item by item; any other value is stamped as a whole */
  function stamp(key, oldV, newV) {
    if (NO_SYNC.has(key)) return;
    const m = Meta.load(), e = m[key] = m[key] || { t: 0, i: {} }, now = Date.now();
    let changed = false;
    if (isMap(newV) && (oldV === undefined || isMap(oldV))) {
      const o = oldV || {};
      new Set([...Object.keys(o), ...Object.keys(newV)]).forEach(id => {
        if (!same(o[id], newV[id])) { e.i[id] = now; changed = true; }
      });
    } else changed = !same(oldV, newV);
    if (!changed) return;
    e.t = now;
    Meta.save(m);
    if (onProgressChange) onProgressChange(key);
  }

  const Store = {
    get(key, def) {
      try {
        const v = localStorage.getItem(PREFIX + key);
        return v == null ? def : JSON.parse(v);
      } catch (e) { return def; }
    },
    set(key, val) {
      const old = NO_SYNC.has(key) ? undefined : Store.get(key, undefined);
      try { localStorage.setItem(PREFIX + key, JSON.stringify(val)); } catch (e) { return; }
      stamp(key, old, val);
    },
    // write without stamping (used when merging data that came from another device)
    _raw(key, val) {
      try { val === undefined ? localStorage.removeItem(PREFIX + key) : localStorage.setItem(PREFIX + key, JSON.stringify(val)); } catch (e) { /* ignore */ }
    },
    exportAll() {
      const out = {};
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith(PREFIX)) out[k] = localStorage.getItem(k);
        }
      } catch (e) { /* ignore */ }
      return out;
    },
    importAll(obj) {
      // a restored backup counts as a fresh change, so it wins over older data on other devices
      Object.keys(obj).forEach(k => {
        if (!k.startsWith(PREFIX)) return;
        const key = k.slice(PREFIX.length);
        let v; try { v = JSON.parse(obj[k]); } catch (e) { return; }
        Store.set(key, v);
      });
    }
  };

  /* ---------- Theme ---------- */
  function applyTheme() {
    const t = Store.get('theme', null);
    if (t) document.documentElement.setAttribute('data-theme', t);
  }
  applyTheme();

  /* ---------- Nav ---------- */
  const NAV = [
    ['today.html', '✅ Hôm nay'],
    ['index.html', '🗺️ Lộ trình'],
    ['vocab.html', '📚 Từ vựng'],
    ['review.html', '🔁 Ôn tập'],
    ['grammar.html', '✏️ Ngữ pháp'],
    ['reading.html', '📖 Part 6 & 7'],
    ['practice.html', '🎯 Luyện đề'],
    ['stories.html', '📰 Đọc mở rộng'],
    ['daily-writing.html', '🖊️ Viết mỗi ngày'],
    ['speaking.html', '🗣️ Speaking'],
    ['writing.html', '📝 Writing TOEIC'],
    ['test.html', '⏱️ Mini Test']
  ];
  function renderNav() {
    const here = (location.pathname.split('/').pop() || 'index.html');
    const header = document.createElement('header');
    header.className = 'topbar';
    const cur = NAV.find(([href]) => href === here);
    header.innerHTML = `<div class="topbar-inner">
      <a class="brand" href="index.html">TOEIC <span>800+</span></a>
      <span class="nav-current">${cur ? cur[1] : ''}</span>
      <nav class="nav" id="mainNav">${NAV.map(([href, label]) => {
        const sp = label.indexOf(' ');   // "📚 Từ vựng" -> icon + text, so the icon can be hidden on medium screens
        return `<a href="${href}" class="${href === here ? 'active' : ''}"><span class="ni">${label.slice(0, sp)} </span>${label.slice(sp + 1)}</a>`;
      }).join('')}</nav>
      <button class="theme-btn" title="Đổi giao diện sáng/tối" id="themeBtn">🌓</button>
      <button class="menu-btn" id="menuBtn" aria-label="Mở menu" aria-expanded="false" aria-controls="mainNav">☰</button>
    </div>`;
    document.body.prepend(header);
    // mobile: hamburger toggles the nav as a dropdown list
    const nav = header.querySelector('#mainNav'), menuBtn = header.querySelector('#menuBtn');
    const setOpen = open => {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open);
      menuBtn.textContent = open ? '✕' : '☰';
    };
    menuBtn.onclick = e => { e.stopPropagation(); setOpen(!nav.classList.contains('open')); };
    document.addEventListener('click', e => { if (nav.classList.contains('open') && !header.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    header.querySelector('#themeBtn').onclick = () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const isDark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      const next = isDark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      Store.set('theme', next);
    };
    mountSyncBtn();
    const f = document.createElement('footer');
    f.innerHTML = 'Tiến độ lưu trong trình duyệt và tự đồng bộ giữa các thiết bị khi đã cài token (<a href="index.html#syncCard">Lộ trình → Đồng bộ</a>). Sao lưu: <a href="index.html#backup">Xuất/nhập dữ liệu</a>.';
    document.body.appendChild(f);
  }

  /* ---------- Utils ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function todayStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /* ---------- Text-to-speech ---------- */
  function speak(text) {
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.9;
      const voices = speechSynthesis.getVoices();
      const v = voices.find(v => /en[-_]US/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }

  /* ---------- Result tracking & wrong-answer notebook ---------- */
  function recordResult(qid, correct) {
    // daily activity log (used for streak)
    const log = Store.get('activity', {});
    const day = todayStr();
    log[day] = log[day] || { q: 0, c: 0 };
    log[day].q++; if (correct) log[day].c++;
    Store.set('activity', log);
    if (!qid) return;
    const wrong = Store.get('wrong', {});
    if (correct) {
      if (wrong[qid]) {
        wrong[qid].streak = (wrong[qid].streak || 0) + 1;
        if (wrong[qid].streak >= 2) delete wrong[qid]; // đúng 2 lần liên tiếp → gỡ khỏi sổ
      }
    } else {
      wrong[qid] = { t: Date.now(), streak: 0, n: ((wrong[qid] && wrong[qid].n) || 0) + 1 };
    }
    Store.set('wrong', wrong);
    const ans = Store.get('answered', {});
    ans[qid] = correct ? 1 : 0;
    Store.set('answered', ans);
  }

  /**
   * Render a multiple-choice quiz.
   * questions: [{id, q, o:[...], a: index, e: explanation, pre?: html shown above}]
   * opts: {instant: true|false, onFinish(correct,total), numberFrom: 1, scoreKey}
   */
  function renderQuiz(container, questions, opts) {
    opts = Object.assign({ instant: true, numberFrom: 1 }, opts || {});
    container.innerHTML = '';
    const state = questions.map(() => ({ chosen: null, done: false }));
    let doneCount = 0, correctCount = 0;

    const list = document.createElement('div');
    container.appendChild(list);

    questions.forEach((q, idx) => {
      const card = document.createElement('div');
      card.className = 'q';
      card.innerHTML = `${q.pre ? `<div class="small muted" style="margin-bottom:6px">${q.pre}</div>` : ''}
        <div class="q-head"><span class="q-num">${q.num || (opts.numberFrom + idx)}</span><div class="q-text">${q.q}</div></div>
        <div class="opts"></div><div class="expl" hidden></div>`;
      const optsEl = card.querySelector('.opts');
      const expl = card.querySelector('.expl');
      const buttons = q.o.map((o, i) => {
        const b = document.createElement('button');
        b.className = 'opt';
        b.innerHTML = `<b>(${'ABCD'[i]})</b> ${o}`;
        b.onclick = () => choose(i);
        optsEl.appendChild(b);
        return b;
      });
      function choose(i) {
        const st = state[idx];
        if (st.done) return;
        st.chosen = i;
        buttons.forEach((b, j) => b.classList.toggle('selected', j === i));
        if (opts.instant) reveal();
        else updateBar();
      }
      function reveal() {
        const st = state[idx];
        if (st.done) return;
        st.done = true;
        doneCount++;
        const ok = st.chosen === q.a;
        if (ok) correctCount++;
        recordResult(q.id, ok);
        if (opts.onAnswer) opts.onAnswer(q, ok, st.chosen);
        buttons.forEach((b, j) => {
          b.disabled = true;
          b.classList.remove('selected');
          if (j === q.a) b.classList.add('correct');
          else if (j === st.chosen) b.classList.add('wrong');
        });
        expl.hidden = false;
        const head = st.chosen == null ? '<span class="res-bad">Chưa trả lời.</span>'
          : ok ? '<span class="res-ok">✔ Chính xác!</span>' : `<span class="res-bad">✘ Sai.</span> Đáp án đúng: <b>(${'ABCD'[q.a]})</b>.`;
        expl.innerHTML = `${head} ${q.e ? '<br>' + q.e : ''}`;
        updateBar();
        if (doneCount === questions.length) finish();
      }
      state[idx].reveal = reveal;
      list.appendChild(card);
    });

    const bar = document.createElement('div');
    bar.className = 'scorebar';
    bar.innerHTML = `<span class="sb-text"></span><div class="progress"><div></div></div>
      ${opts.instant ? '' : '<button class="btn primary sb-submit">Nộp bài</button>'}
      <button class="btn sb-retry">Làm lại</button>`;
    container.appendChild(bar);
    const sbText = bar.querySelector('.sb-text');
    const prog = bar.querySelector('.progress > div');
    bar.querySelector('.sb-retry').onclick = () => renderQuiz(container, opts.reshuffle ? shuffle(questions) : questions, opts);
    const submitBtn = bar.querySelector('.sb-submit');
    if (submitBtn) submitBtn.onclick = () => {
      const unanswered = state.filter(s => s.chosen == null).length;
      if (unanswered && !confirm(`Còn ${unanswered} câu chưa làm. Vẫn nộp bài?`)) return;
      state.forEach(s => s.reveal());
      submitBtn.disabled = true;
    };
    if (opts.registerSubmit) opts.registerSubmit(() => { state.forEach(s => s.reveal()); if (submitBtn) submitBtn.disabled = true; });

    function updateBar() {
      if (opts.instant) {
        sbText.innerHTML = `Đã làm <b>${doneCount}/${questions.length}</b> · Đúng <b>${correctCount}</b>`;
        prog.style.width = (doneCount / questions.length * 100) + '%';
      } else {
        const chosen = state.filter(s => s.chosen != null).length;
        const finished = doneCount === questions.length;
        sbText.innerHTML = finished
          ? `Kết quả: <b>${correctCount}/${questions.length}</b> (${Math.round(correctCount / questions.length * 100)}%)`
          : `Đã chọn <b>${chosen}/${questions.length}</b>`;
        prog.style.width = ((finished ? doneCount : chosen) / questions.length * 100) + '%';
      }
    }
    function finish() {
      const pct = Math.round(correctCount / questions.length * 100);
      if (opts.scoreKey) {
        const scores = Store.get('scores', {});
        const prev = scores[opts.scoreKey];
        scores[opts.scoreKey] = { c: correctCount, t: questions.length, best: Math.max(pct, prev ? prev.best : 0), at: Date.now() };
        Store.set('scores', scores);
      }
      sbText.innerHTML = `Hoàn thành: <b>${correctCount}/${questions.length}</b> (${pct}%) ${pct >= 90 ? '🔥 Xuất sắc!' : pct >= 75 ? '👍 Tốt, xem lại câu sai nhé.' : '💪 Đọc lại lý thuyết rồi làm lại!'}`;
      if (opts.onFinish) opts.onFinish(correctCount, questions.length);
    }
    updateBar();
  }

  /* ---------- SRS (simplified SM-2) ---------- */
  const DAY = 86400000;
  const SRS = {
    load() { return Store.get('srs', {}); },
    save(d) { Store.set('srs', d); },
    key(setId, idx) { return setId + ':' + idx; },
    // rating: 0 = Quên, 1 = Khó, 2 = Nhớ, 3 = Dễ
    next(card, rating) {
      const c = Object.assign({ i: 0, e: 2.5, r: 0, l: 0 }, card);
      if (rating === 0) {
        c.r = 0; c.i = 0; c.l++; c.e = Math.max(1.3, c.e - 0.2);
        c.d = Date.now() + 60 * 1000; // ôn lại trong phiên
        return c;
      }
      if (rating === 1) { c.i = c.r === 0 ? 1 : Math.max(1, Math.round(c.i * 1.2)); c.e = Math.max(1.3, c.e - 0.15); }
      if (rating === 2) { c.i = c.r === 0 ? 1 : c.r === 1 ? 3 : Math.round(c.i * c.e); }
      if (rating === 3) { c.i = c.r === 0 ? 4 : Math.round(c.i * c.e * 1.3); c.e += 0.15; }
      c.r++;
      // due at 4 AM of the target day so cards are ready in the morning
      const due = new Date(Date.now() + c.i * DAY);
      due.setHours(4, 0, 0, 0);
      c.d = due.getTime();
      return c;
    },
    preview(card, rating) {
      const n = SRS.next(card || {}, rating);
      if (rating === 0) return '<1 phút';
      return n.i + ' ngày';
    },
    level(card) {
      if (!card) return 0;
      if (card.i >= 21) return 4;
      if (card.i >= 7) return 3;
      if (card.i >= 2) return 2;
      return 1;
    }
  };

  /* Shuffle answer options deterministically by question id (stable across visits),
     so the correct answer isn't predictable by position. Ordered options like [1]..[4] are kept. */
  function shuffleOptions(q) {
    if (q._shuf || !q.id || q.o.some(o => /^\[\d\]$/.test(o))) return q;
    let h = 2166136261;
    for (const ch of q.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    h = h || 1;
    const rnd = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
    const idx = q.o.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    q.o = idx.map(i => q.o[i]);
    q.a = idx.indexOf(q.a);
    q._shuf = 1;
    return q;
  }

  /* On narrow screens side lists scroll horizontally: keep the active item visible */
  function revealActive(listEl) {
    try {
      const a = listEl && listEl.querySelector('.active');
      if (a && window.innerWidth <= 820) listEl.scrollLeft = a.offsetLeft - listEl.offsetLeft - 16;
    } catch (e) { /* ignore */ }
  }

  /* ---------- Words to review in a reading (tab "🔁 Ôn từ") ----------
     A word joins the list when a flashcard is rated Quên/Khó, or when it is added to SRS from a reading.
     It leaves after two Nhớ/Dễ in a row. The list is merged with data/review/queue.json on GitHub so the
     nightly task can write a story with these words (needs a token, see index.html). */
  const GH = { owner: 'kirothanh', repo: 'toeic-learning', path: 'data/review/queue.json' };
  const TOKEN_KEY = 'toeic800-gh-token';   // outside the "toeic800:" prefix: never included in backups
  let syncTimer = null, syncing = null;
  const Review = {
    list() { return Store.get('reviewWords', {}); },
    gone() { return Store.get('reviewGone', {}); },
    _save(words, gone) {
      Store.set('reviewWords', words);
      if (gone) Store.set('reviewGone', gone);
      Store.set('reviewDirty', true);
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => Review.sync(), 15000);
    },
    _entry(it) {
      return { w: it.w, pos: it.pos || '', vi: it.vi || '', def: it.note || it.def || '', ex: it.ex || '' };
    },
    /* rating: 0 Quên, 1 Khó, 2 Nhớ, 3 Dễ */
    mark(it, rating) {
      if (!it || !it.key) return;
      const words = Review.list(), gone = Review.gone(), now = Date.now();
      let e = words[it.key];
      if (rating <= 1) {
        e = Object.assign({ lapses: 0, hard: 0, added: now }, e || {}, Review._entry(it));
        if (rating === 0) e.lapses++; else e.hard++;
        e.good = 0; e.t = now;
        words[it.key] = e;
        delete gone[it.key];
      } else if (e) {
        e.good = (e.good || 0) + 1; e.t = now;
        if (e.good >= 2) { delete words[it.key]; gone[it.key] = now; }
      } else return;
      Review._save(words, gone);
    },
    /* words just added to SRS from a reading: use them in the next review story */
    addNew(items) {
      const words = Review.list(), gone = Review.gone(), now = Date.now();
      let n = 0;
      items.forEach(it => {
        if (!it.key || words[it.key]) return;
        words[it.key] = Object.assign({ lapses: 0, hard: 0, good: 0, added: now, t: now, fresh: 1 }, Review._entry(it));
        delete gone[it.key];
        n++;
      });
      if (n) Review._save(words, gone);
    },
    /* Part 5 / Part 6 answers (Luyện đề and the review drill). Wrong ones become material for the next
       night's 7-question drill on the learner's weak question types. rec: {key, topic, part, q, o, a, chosen, e} */
    answer(rec, ok) {
      if (!rec || !rec.topic) return;
      const stats = Store.get('topicStats', {});
      const s = stats[rec.topic] = stats[rec.topic] || { c: 0, t: 0 };
      s.t++; if (ok) s.c++;
      Store.set('topicStats', stats);
      if (!ok) {
        const m = Store.get('drillMistakes', {});
        m[rec.key] = { topic: rec.topic, part: rec.part, q: rec.q, o: rec.o, a: rec.a, chosen: rec.chosen, src: rec.src || '', t: Date.now() };
        Store.set('drillMistakes', m);
      }
      Review._save(Review.list());
    },
    deviceId() {
      let id = Store.get('deviceId', '');
      if (!id) { id = Math.random().toString(36).slice(2, 10); Store.set('deviceId', id); }
      return id;
    },
    token() { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } },
    setToken(t) { try { t ? localStorage.setItem(TOKEN_KEY, t.trim()) : localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ } },
    status() { return Store.get('reviewSync', null); },
    /* pull + merge + push. Newest change per word wins; removals are kept as tombstones for 60 days. */
    sync() {
      const token = Review.token();
      if (!token) return Promise.resolve({ skipped: 'no-token' });
      if (syncing) return syncing;
      const api = `https://api.github.com/repos/${GH.owner}/${GH.repo}/contents/${GH.path}`;
      const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
      const run = async (attempt) => {
        const r = await fetch(api + '?ref=main&t=' + Date.now(), { headers, cache: 'no-store' });
        if (r.status === 401 || r.status === 403) throw new Error('Token không hợp lệ hoặc thiếu quyền (cần Contents: Read and write cho repo toeic-learning).');
        let remote = { words: {}, gone: {}, mistakes: {}, stats: {} }, sha;
        if (r.ok) {
          const j = await r.json();
          sha = j.sha;
          const bin = atob(j.content.replace(/\n/g, ''));
          remote = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
        } else if (r.status !== 404) throw new Error('GitHub trả lỗi ' + r.status);
        const lw = Review.list(), lg = Review.gone(), rw = remote.words || {}, rg = remote.gone || {};
        const words = {}, gone = {}, old = Date.now() - 60 * 86400000;
        new Set([...Object.keys(lw), ...Object.keys(rw), ...Object.keys(lg), ...Object.keys(rg)]).forEach(k => {
          const cands = [[lw[k], lw[k] && lw[k].t], [rw[k], rw[k] && rw[k].t], [null, lg[k]], [null, rg[k]]].filter(c => c[1]);
          cands.sort((a, b) => b[1] - a[1]);
          const [w, t] = cands[0];
          if (w) words[k] = w; else if (t > old) gone[k] = t;
        });
        Store.set('reviewWords', words);
        Store.set('reviewGone', gone);
        // wrong Part 5/6 answers: union, newest per question, last 45 days
        const mistakes = {}, cutM = Date.now() - 45 * 86400000;
        [remote.mistakes || {}, Store.get('drillMistakes', {})].forEach(src => Object.entries(src).forEach(([k, m]) => {
          if (m.t > cutM && (!mistakes[k] || mistakes[k].t < m.t)) mistakes[k] = m;
        }));
        Store.set('drillMistakes', mistakes);
        // per-topic right/total, one entry per device (the nightly task adds them up)
        const stats = Object.assign({}, remote.stats || {});
        const mine = Store.get('topicStats', {});
        if (Object.keys(mine).length) stats[Review.deviceId()] = mine;
        const same = JSON.stringify({ words: rw, gone: rg, mistakes: remote.mistakes || {}, stats: remote.stats || {} }) === JSON.stringify({ words, gone, mistakes, stats });
        if (!same) {
          const text = JSON.stringify({ updated: new Date().toISOString(), words, gone, mistakes, stats }, null, 1);
          const bytes = new TextEncoder().encode(text);
          let bin = '';
          for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
          const put = await fetch(api, {
            method: 'PUT', headers,
            body: JSON.stringify({ message: 'Sync review words', content: btoa(bin), branch: 'main', sha })
          });
          if ((put.status === 409 || put.status === 422) && attempt < 2) return run(attempt + 1);   // file moved meanwhile
          if (!put.ok) throw new Error('Không ghi được lên GitHub (' + put.status + ')');
        }
        Store.set('reviewDirty', false);
        const st = { at: Date.now(), ok: true, n: Object.keys(words).length, pushed: !same };
        Store.set('reviewSync', st);
        document.dispatchEvent(new Event('review-synced'));
        return st;
      };
      syncing = run(0).catch(err => {
        const st = { at: Date.now(), ok: false, err: String(err.message || err) };
        Store.set('reviewSync', st);
        document.dispatchEvent(new Event('review-synced'));
        return st;
      }).finally(() => { syncing = null; });
      return syncing;
    }
  };
  /* ---------- Progress sync between devices ----------
     All progress (SRS cards, scores, wrong answers, what was read/written, plan ticks…) is merged with
     progress.json in the private repo kirothanh/toeic-progress, using the same token. Each item carries the
     time it last changed (see stamp above): the newer change wins, removals included. */
  const PG = { owner: 'kirothanh', repo: 'toeic-progress', path: 'progress.json' };
  const TOMB_DAYS = 120;
  let pgTimer = null, pgRunning = null, interacted = false, reloading = false;
  ['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => { interacted = true; }, { capture: true, passive: true }));

  // two devices had different values for an item before syncing existed: keep the one with more progress
  // (on a tie the copy on GitHub wins, so every device ends up with the same value)
  function moreProgress(a, b) {
    const n = v => isMap(v) ? ((v.r || 0) + (v.l || 0)) * 1e13 + (v.at || v.t || v.d || 0) : 0;
    return n(a) > n(b) ? 'l' : 'r';
  }
  function mergeKey(lv, rv, lm, rm) {
    lm = lm || { t: 0, i: {} }; rm = rm || { t: 0, i: {} };
    const t = Math.max(lm.t || 0, rm.t || 0);
    if (Array.isArray(lv) || Array.isArray(rv)) {        // history lists: keep the entries of both
      const out = (lv || []).slice(), seen = new Set(out.map(x => JSON.stringify(x)));
      (rv || []).forEach(x => { const j = JSON.stringify(x); if (!seen.has(j)) { seen.add(j); out.push(x); } });
      // same order on every device (entries carry "at"), otherwise devices would keep re-sorting each other
      const key = x => (isMap(x) && (x.at || x.t)) || 0;
      out.sort((x, y) => key(x) - key(y) || (stable(x) < stable(y) ? -1 : stable(x) > stable(y) ? 1 : 0));
      return { v: out, m: { t, i: {} } };
    }
    if (isMap(lv) || isMap(rv)) {
      const L = isMap(lv) ? lv : {}, R = isMap(rv) ? rv : {}, li = lm.i || {}, ri = rm.i || {};
      const out = {}, mi = {}, cut = Date.now() - TOMB_DAYS * 86400000;
      new Set([...Object.keys(L), ...Object.keys(R), ...Object.keys(li), ...Object.keys(ri)]).forEach(id => {
        const lt = li[id] || 0, rt = ri[id] || 0;
        let side;
        if (lt !== rt) side = lt > rt ? 'l' : 'r';
        else if (!(id in R)) side = 'l';
        else if (!(id in L)) side = 'r';
        else side = same(L[id], R[id]) ? 'l' : lt ? 'r' : moreProgress(L[id], R[id]);
        const val = side === 'l' ? L[id] : R[id], tt = Math.max(lt, rt);
        if (val !== undefined) out[id] = val;
        if (tt && (val !== undefined || tt > cut)) mi[id] = tt;   // old removals are forgotten after a while
      });
      return { v: out, m: { t, i: mi } };
    }
    const lt = lm.t || 0, rt = rm.t || 0;
    return { v: lt > rt ? lv : rv !== undefined ? rv : lv, m: { t, i: {} } };
  }
  function localProgress() {
    const data = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || !k.startsWith(PREFIX)) continue;
        const key = k.slice(PREFIX.length);
        if (NO_SYNC.has(key)) continue;
        try { data[key] = JSON.parse(localStorage.getItem(k)); } catch (e) { /* skip */ }
      }
    } catch (e) { /* ignore */ }
    return data;
  }
  const b64decode = b64 => { const bin = atob(b64.replace(/\n/g, '')); return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))); };
  const b64encode = text => {
    const bytes = new TextEncoder().encode(text);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
    return btoa(bin);
  };

  const Progress = {
    status() { return Store.get('progSync', null); },
    dirty() { return Store.get('progDirty', false); },
    sync() {
      const token = Review.token();
      if (!token) return Promise.resolve({ skipped: 'no-token' });
      if (pgRunning) return pgRunning;
      clearTimeout(pgTimer);
      setBadge('busy');
      const api = `https://api.github.com/repos/${PG.owner}/${PG.repo}/contents/${PG.path}`;
      const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' };
      const run = async (attempt) => {
        const r = await fetch(api + '?ref=main&t=' + Date.now(), { headers, cache: 'no-store' });
        if (r.status === 401) throw new Error('Token không hợp lệ hoặc đã hết hạn.');
        if (r.status === 403) throw new Error('Token chưa có quyền với repo toeic-progress (Contents: Read and write).');
        let remote = { data: {}, meta: {} }, sha;
        if (r.ok) { const j = await r.json(); sha = j.sha; remote = JSON.parse(b64decode(j.content)); }
        else if (r.status === 404) {
          // either the file doesn't exist yet, or the token cannot see the repo: check the repo itself
          const rr = await fetch(`https://api.github.com/repos/${PG.owner}/${PG.repo}`, { headers, cache: 'no-store' });
          if (!rr.ok) throw new Error('Token chưa có quyền với repo toeic-progress (Contents: Read and write).');
        } else throw new Error('GitHub trả lỗi ' + r.status);
        const ld = localProgress(), lmeta = Meta.load(), rd = remote.data || {}, rmeta = remote.meta || {};
        const data = {}, meta = {}, changed = [];
        new Set([...Object.keys(ld), ...Object.keys(rd), ...Object.keys(lmeta).filter(k => !NO_SYNC.has(k)), ...Object.keys(rmeta)]).forEach(k => {
          if (NO_SYNC.has(k)) return;
          if (ld[k] === undefined && rd[k] === undefined) return;
          const res = mergeKey(ld[k], rd[k], lmeta[k], rmeta[k]);
          data[k] = res.v; meta[k] = res.m;
          if (!same(ld[k], res.v)) { Store._raw(k, res.v); changed.push(k); }
        });
        Meta.save(Object.assign(lmeta, meta));
        const pushed = !same({ data: rd, meta: rmeta }, { data, meta });
        if (pushed) {
          const put = await fetch(api, {
            method: 'PUT', headers,
            body: JSON.stringify({ message: 'Sync progress', content: b64encode(JSON.stringify({ v: 1, updated: new Date().toISOString(), device: Review.deviceId(), data, meta })), branch: 'main', sha })
          });
          if ((put.status === 409 || put.status === 422) && attempt < 2) return run(attempt + 1);
          if (!put.ok) throw new Error('Không ghi được lên GitHub (' + put.status + ')');
        }
        Store.set('progDirty', false);
        const st = { at: Date.now(), ok: true, pushed, pulled: changed.length };
        Store.set('progSync', st);
        if (changed.length) progressArrived(changed);
        return st;
      };
      pgRunning = run(0).catch(err => {
        const st = { at: Date.now(), ok: false, err: String(err.message || err) };
        Store.set('progSync', st);
        return st;
      }).finally(() => {
        pgRunning = null;
        setBadge();
        document.dispatchEvent(new Event('progress-synced'));
        // just paired by QR: confirm once the first sync is done (after the reload, if data came in)
        if (!reloading && sessionStorage.getItem('toeic800-paired')) {
          sessionStorage.removeItem('toeic800-paired');
          const st = Progress.status();
          toast(st && st.ok ? '✅ Đã ghép thiết bị này: tiến độ đã được đồng bộ với máy kia.' : '⚠️ Đã lưu token nhưng chưa đồng bộ được: ' + (st && st.err || ''));
        }
      });
      return pgRunning;
    },
    // review list (public repo, read by the nightly task) + all progress (private repo)
    syncAll() { return Promise.all([Review.sync(), Progress.sync()]); }
  };
  onProgressChange = () => {
    Store._raw('progDirty', true);
    setBadge();
    clearTimeout(pgTimer);
    if (Review.token()) pgTimer = setTimeout(() => Progress.sync(), 15000);
  };

  // data from another device arrived: reload the page if the learner hasn't started using it yet
  function progressArrived() {
    const last = +sessionStorage.getItem('toeic800-reloaded') || 0;
    if (!interacted && Date.now() - last > 30000) {   // at most one automatic reload in a row
      sessionStorage.setItem('toeic800-reloaded', String(Date.now()));
      reloading = true;
      location.reload();
      return;
    }
    toast('🔄 Tiến độ vừa được cập nhật từ thiết bị khác.', 'Tải lại', () => location.reload());
  }
  function toast(msg, action, fn) {
    let el = document.getElementById('appToast');
    if (!el) { el = document.createElement('div'); el.id = 'appToast'; el.className = 'app-toast'; document.body.appendChild(el); }
    el.innerHTML = `<span>${esc(msg)}</span>${action ? `<button class="btn small">${esc(action)}</button>` : ''}<button class="x" aria-label="Đóng">✕</button>`;
    if (action) el.querySelector('.btn').onclick = fn;
    el.querySelector('.x').onclick = () => el.remove();
    clearTimeout(el._t); el._t = setTimeout(() => el && el.remove(), 12000);
  }

  // small cloud button in the top bar: sync state, click = sync now
  function setBadge(state) {
    const b = document.getElementById('syncBtn');
    if (!b) return;
    if (!Review.token()) { b.textContent = '☁️'; b.className = 'theme-btn sync-btn off'; b.title = 'Chưa đồng bộ giữa các thiết bị: bấm để cài'; return; }
    const st = Progress.status();
    if (state === 'busy') { b.textContent = '⏳'; b.className = 'theme-btn sync-btn'; b.title = 'Đang đồng bộ…'; return; }
    if (st && !st.ok) { b.textContent = '⚠️'; b.className = 'theme-btn sync-btn bad'; b.title = 'Lỗi đồng bộ: ' + st.err + ' (bấm để thử lại)'; return; }
    if (Progress.dirty()) { b.textContent = '☁️'; b.className = 'theme-btn sync-btn wait'; b.title = 'Có thay đổi chưa đồng bộ (bấm để đồng bộ ngay)'; return; }
    b.textContent = '☁️'; b.className = 'theme-btn sync-btn ok';
    b.title = st ? 'Đã đồng bộ lúc ' + new Date(st.at).toLocaleTimeString('vi-VN') : 'Bấm để đồng bộ';
  }
  function mountSyncBtn() {
    const theme = document.getElementById('themeBtn');
    if (!theme || document.getElementById('syncBtn')) return;
    const b = document.createElement('button');
    b.id = 'syncBtn';
    b.onclick = () => { if (!Review.token()) location.href = 'index.html#syncCard'; else Progress.syncAll(); };
    theme.before(b);
    setBadge();
  }

  /* pairing: index.html shows a QR code with index.html#pair=<token>; opening it on the phone saves the token */
  function takePairing() {
    const m = location.hash.match(/^#pair=(.+)$/);
    if (!m) return false;
    let tok = '';
    try { tok = decodeURIComponent(m[1]); } catch (e) { /* ignore */ }
    history.replaceState(null, '', location.pathname + location.search);
    if (!/^(github_pat_|ghp_)\w+$/.test(tok)) return false;
    Review.setToken(tok);
    Store._raw('progDirty', true);
    sessionStorage.setItem('toeic800-paired', '1');
    return true;
  }

  const paired = takePairing();
  // on open: pull changes from the other device (and push our own); the review list at least every 6 hours
  window.addEventListener('load', () => {
    if (!Review.token() || navigator.onLine === false) return;
    Progress.sync();
    const st = Review.status();
    if (paired || Store.get('reviewDirty', false) || !st || Date.now() - st.at > 6 * 3600000) Review.sync();
  });
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (!Review.token()) return;
    if (document.visibilityState === 'hidden') {
      hiddenAt = Date.now();
      if (Store.get('reviewDirty', false)) Review.sync();
      if (Progress.dirty()) Progress.sync();
    } else if (Date.now() - hiddenAt > 60000 || Progress.dirty()) Progress.sync();   // back after a while: pull
  });

  window.App = { revealActive, Store, renderNav, shuffle, esc, speak, recordResult, renderQuiz, SRS, todayStr, shuffleOptions, Review, Progress, toast };
  document.addEventListener('DOMContentLoaded', renderNav);

  /* ---------- PWA: offline cache + install ---------- */
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
  // Chrome/Edge/Android fire this when the site can be installed; keep it for the "Cài app" button
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    App.installPrompt = e;
    document.dispatchEvent(new Event('app-installable'));
  });
  window.addEventListener('appinstalled', () => { App.installPrompt = null; document.dispatchEvent(new Event('app-installed')); });
})();
