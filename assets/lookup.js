/* Tap-any-word lookup for reading texts.
   Order: 1) the text's own glossary (bold vocab + "extra" entries, written for that text)
          2) the free dictionary API (dictionaryapi.dev, English only) + link to Cambridge English–Vietnamese.
   Usage:  html = Lookup.words(rawText)           -> wraps each word in <span class="xw">
           Lookup.attach(containerEl, { extra, vocab, srcId, onOpen })
   Words looked up are remembered (dotted underline next time) and can be added to SRS with key "lk:<word>". */
(function () {
  const { Store, esc } = App;
  const TOK = /[A-Za-z](?:[A-Za-z'’-]*[A-Za-z])?/g;
  const API = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

  function words(raw) {
    let out = '', last = 0;
    raw.replace(TOK, (m, off) => {
      out += esc(raw.slice(last, off)) + `<span class="xw">${esc(m)}</span>`;
      last = off + m.length;
      return m;
    });
    return out + esc(raw.slice(last));
  }

  const norm = t => t.toLowerCase().replace(/’/g, "'").replace(/'s$/, '').trim();
  const camUrl = w => 'https://dictionary.cambridge.org/dictionary/english-vietnamese/' + encodeURIComponent(w.toLowerCase().replace(/\s+/g, '-'));

  /* ---------- dictionary API with a small persistent cache ---------- */
  const mem = {};
  function cacheGet(w) {
    if (w in mem) return mem[w];
    const c = Store.get('dictCache', {});
    return w in c ? c[w] : undefined;
  }
  function cachePut(w, v) {
    mem[w] = v;
    const c = Store.get('dictCache', {});
    c[w] = v;
    const keys = Object.keys(c);
    if (keys.length > 400) keys.slice(0, keys.length - 400).forEach(k => delete c[k]);
    Store.set('dictCache', c);
  }
  function candidates(w) {
    const out = [w];
    const add = x => { if (x && x.length > 1 && !out.includes(x)) out.push(x); };
    if (!w.includes(' ')) {
      add(w.replace(/ies$/, 'y')); add(w.replace(/ied$/, 'y')); add(w.replace(/ier$/, 'y')); add(w.replace(/iest$/, 'y'));
      add(w.replace(/([^aeiou])\1(ed|ing|er|est)$/, '$1'));
      add(w.replace(/es$/, '')); add(w.replace(/s$/, ''));
      add(w.replace(/ed$/, '')); add(w.replace(/d$/, ''));
      add(w.replace(/ing$/, '')); add(w.replace(/ing$/, 'e'));
      add(w.replace(/ly$/, '')); add(w.replace(/ily$/, 'y'));
      add(w.replace(/er$/, '')); add(w.replace(/est$/, ''));
    }
    return out;
  }
  async function apiLookup(w) {
    const hit = cacheGet(w);
    if (hit !== undefined) return hit;
    for (const c of candidates(w)) {
      try {
        const r = await fetch(API + encodeURIComponent(c));
        if (r.status === 404) continue;
        if (!r.ok) throw new Error('http ' + r.status);
        const data = await r.json();
        const e = simplify(data, c);
        if (e) { cachePut(w, e); return e; }
      } catch (err) {
        return { error: true };   // offline or API down: do not cache
      }
    }
    cachePut(w, null);
    return null;
  }
  function simplify(data, lemma) {
    if (!Array.isArray(data) || !data.length) return null;
    const ipa = data.map(d => d.phonetic || (d.phonetics || []).map(p => p.text).find(Boolean)).find(Boolean) || '';
    const meanings = [], syn = new Set();
    data.forEach(d => (d.meanings || []).forEach(m => {
      (m.synonyms || []).forEach(s => syn.add(s));
      (m.definitions || []).forEach(df => (df.synonyms || []).forEach(s => syn.add(s)));
      const same = meanings.find(x => x.pos === m.partOfSpeech);
      const defs = (m.definitions || []).map(df => df.definition).filter(Boolean);
      if (same) same.defs.push(...defs); else meanings.push({ pos: m.partOfSpeech, defs });
    }));
    if (!meanings.length) return null;
    return {
      word: data[0].word || lemma, ipa,
      // the first definition of each part of speech is the most common sense; add a 2nd one only if it is short
      meanings: meanings.slice(0, 3).map((m, i) => ({ pos: m.pos,
        defs: m.defs.slice(0, 1).concat(i === 0 && m.defs[1] && m.defs[1].length < 90 ? [m.defs[1]] : []) })),
      synonyms: [...syn].slice(0, 4)
    };
  }

  /* ---------- the sentence of the text that contains the tapped word ---------- */
  function sentenceAt(el) {
    const p = el.closest && el.closest('p, .bub, li');
    if (!p) return '';
    const r = document.createRange();
    r.setStart(p, 0); r.setEnd(el, 0);
    const off = r.toString().length, text = p.textContent;
    let start = 0, end = text.length;
    const re = /[.!?]["”’)]*\s+/g;
    let m;
    while ((m = re.exec(text))) {
      const cut = m.index + m[0].length;
      if (cut <= off) start = cut; else { end = m.index + m[0].trimEnd().length; break; }
    }
    return text.slice(start, end).trim();
  }

  /* ---------- attach to a container ---------- */
  function attach(root, ctx) {
    const extra = {}, vocab = ctx.vocab || {};
    (ctx.extra || []).forEach(x => (x.forms || [x.word]).forEach(f => extra[norm(f)] = x));
    const seen = () => Store.get('lookedUp', {});
    const keyOf = t => { const n = norm(t); return (extra[n] && extra[n].word.toLowerCase()) || n; };

    function markSeen() {
      const s = seen();
      root.querySelectorAll('.xw').forEach(sp => sp.classList.toggle('seen', !!s[keyOf(sp.textContent)]));
    }
    markSeen();

    function remember(key) {
      const s = seen();
      s[key] = Date.now();
      Store.set('lookedUp', s);
      markSeen();
    }

    function srsButton(key, label) {
      const has = !!App.SRS.load()[key];
      return `<button class="btn sm ${has ? '' : 'primary'}" data-srs ${has ? 'disabled' : ''}>${has ? '✔ Đã có trong SRS' : label || '➕ Thêm vào SRS'}</button>`;
    }

    function open(anchor, token) {
      if (ctx.onOpen) ctx.onOpen();
      root.querySelectorAll('.xw.on').forEach(x => x.classList.remove('on'));
      const n = norm(token);
      const ex = anchor.nodeType === 1 ? sentenceAt(anchor) : '';
      const local = extra[n] || vocab[n];
      if (local) { showLocal(anchor, local, ex); remember(local.word.toLowerCase()); return; }
      Daily.showPop(anchor, `<div class="row" style="gap:6px"><span class="pt">${esc(token)}</span></div><div class="small muted">Đang tra từ điển…</div>`);
      apiLookup(n).then(e => {
        if (e && e.error) { showMissing(anchor, token, 'Không kết nối được từ điển (kiểm tra mạng).'); return; }
        if (!e) { showMissing(anchor, token, 'Từ điển miễn phí không có từ này.'); return; }
        showApi(anchor, e, token, ex);
        remember(n);
      });
    }

    function head(word, ipa, pos, cefr) {
      return `<div class="row" style="gap:6px;align-items:baseline"><span class="pt">${esc(word)}</span>
        <span class="small muted">${esc(ipa || '')}${pos ? ` · <i>${esc(pos)}</i>` : ''}</span>
        ${cefr ? `<span class="badge">${esc(cefr)}</span>` : ''}
        <button class="speak" data-say="${esc(word)}" style="width:28px;height:28px;font-size:.8rem">🔊</button></div>`;
    }
    const synHtml = s => s && s.length ? `<div class="small" style="margin-top:4px">≈ ${s.map(x => `<span class="syn">${esc(x)}</span>`).join('')}</div>` : '';
    const exHtml = ex => ex ? `<div class="small muted" style="margin-top:6px;font-family:Georgia,serif">📍 “${esc(ex)}”</div>` : '';
    const camHtml = w => `<a class="small" href="${camUrl(w)}" target="_blank" rel="noopener">🔗 Cambridge Anh–Việt</a>`;

    function showLocal(anchor, v, ex) {
      const key = 'lk:' + v.word.toLowerCase();
      Daily.showPop(anchor, head(v.word, v.ipa, v.pos, v.cefr) +
        `<div style="margin-top:4px">${esc(v.def)}</div>
         <div style="color:var(--primary);font-weight:600;margin-top:2px">🇻🇳 ${esc(v.vi)}</div>` +
        synHtml(v.synonyms) + exHtml(ex) +
        `<div class="row" style="margin-top:8px">${srsButton(key)}<div class="spacer"></div>${camHtml(v.word)}</div>
         <div class="small muted" style="margin-top:4px">📗 Từ điển của bài · nghĩa theo ngữ cảnh</div>`);
      wireSrs(() => ({ key, w: v.word, pos: v.pos, vi: v.vi, ex: ex || v.example || '',
        note: [v.def, v.synonyms && v.synonyms.length ? '≈ ' + v.synonyms.join(', ') : ''].filter(Boolean).join(' · ') }));
      App.speak(v.word);
    }

    function showApi(anchor, e, token, ex) {
      const key = 'lk:' + e.word.toLowerCase();
      const firstDef = e.meanings[0].defs[0];
      const base = norm(token) !== e.word.toLowerCase() ? `<div class="small muted">dạng gốc của “${esc(token)}”</div>` : '';
      Daily.showPop(anchor, head(e.word, e.ipa, '', '') + base +
        e.meanings.map(m => m.defs.map(d => `<div style="margin-top:4px"><i class="small muted">${esc(m.pos)}</i> ${esc(d)}</div>`).join('')).join('') +
        synHtml(e.synonyms) + exHtml(ex) +
        `<input type="text" id="lkVi" placeholder="Tự ghi nghĩa tiếng Việt (giúp nhớ lâu hơn)" style="width:100%;margin-top:8px;box-sizing:border-box">
         <div class="row" style="margin-top:8px">${srsButton(key)}<div class="spacer"></div>${camHtml(e.word)}</div>
         <div class="small muted" style="margin-top:4px">🌐 Từ điển tiếng Anh miễn phí · xem nghĩa tiếng Việt ở Cambridge</div>`);
      const vi = document.getElementById('lkVi');
      vi.onclick = ev => ev.stopPropagation();
      wireSrs(() => ({ key, w: e.word, pos: e.meanings[0].pos, vi: vi.value.trim() || firstDef, ex: ex || '',
        note: [vi.value.trim() ? firstDef : '', e.synonyms.length ? '≈ ' + e.synonyms.join(', ') : ''].filter(Boolean).join(' · ') }));
      App.speak(e.word);
    }

    function showMissing(anchor, token, why) {
      Daily.showPop(anchor, head(token, '', '', '') + `<div class="small muted" style="margin-top:4px">${esc(why)}</div>
        <div class="row" style="margin-top:8px">${camHtml(token)}</div>`);
    }

    function wireSrs(item) {
      const b = document.querySelector('.dpop [data-srs]');
      if (!b || b.disabled) return;
      b.onclick = ev => {
        ev.stopPropagation();
        Daily.addToSrs([item()], ctx.srcId || '');
        b.textContent = '✔ Đã thêm – ôn ở tab Từ vựng';
        b.disabled = true; b.classList.remove('primary');
      };
    }

    document.addEventListener('click', e => {
      if (!e.target.closest('.dpop')) root.querySelectorAll('.xw.on').forEach(x => x.classList.remove('on'));
    });
    root.addEventListener('click', e => {
      const sp = e.target.closest('.xw');
      if (!sp || !root.contains(sp)) return;
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && /\s/.test(sel.toString().trim())) return;   // a phrase is being selected
      e.stopPropagation();
      sp.classList.add('on');
      open(sp, sp.textContent);
    });

    // select several words (mouse drag or long-press on mobile) to look up a phrase
    let timer = null;
    document.addEventListener('selectionchange', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !sel.rangeCount) return;
        const range = sel.getRangeAt(0);
        if (!root.contains(range.commonAncestorContainer)) return;
        const text = sel.toString().replace(/[^A-Za-z'’\s-]/g, ' ').replace(/\s+/g, ' ').trim();
        if (!/\s/.test(text) || text.split(' ').length > 6) return;
        open({ nodeType: 0, classList: { add() {} }, getBoundingClientRect: () => range.getBoundingClientRect() }, text);
      }, 600);
    });
  }

  window.Lookup = { words, attach, norm };
})();
