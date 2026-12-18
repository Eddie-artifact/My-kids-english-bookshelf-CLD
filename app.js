/* 書櫃與閱讀器共用引擎。書本內容都在 books/*.js，這裡不用為新書修改。 */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- 中文輔助切換（整站共用，會記住） ---------- */
  function initCn() {
    const btn = $('cnBtn');
    const apply = (on) => { document.body.classList.toggle('cn', on); btn.setAttribute('aria-pressed', on); };
    apply(store.get('shelf-cn', '1') === '1');
    btn.onclick = () => { const on = !document.body.classList.contains('cn'); apply(on); store.set('shelf-cn', on ? '1' : '0'); };
  }

  /* ---------- 朗讀（瀏覽器內建語音，單一聲音） ---------- */
  const synth = window.speechSynthesis;
  let voice = null;
  function pickVoice() {
    try {
      const v = synth.getVoices();
      voice = v.find((x) => /en[-_]US/i.test(x.lang) && /Samantha|Google|Female|Aria|Jenny/i.test(x.name)) || v.find((x) => /^en/i.test(x.lang)) || null;
    } catch (e) {}
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
  let slow = store.get('shelf-slow', '1') === '1';
  function clearHL() { document.querySelectorAll('.w.on').forEach((e) => e.classList.remove('on')); }
  function say(text, opt) {
    opt = opt || {};
    if (!synth) { const n = document.querySelector('.note'); if (n) n.textContent = '這個瀏覽器不支援朗讀，請改用 Chrome、Edge 或 Safari。'; return; }
    try {
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = opt.rate || (slow ? 0.75 : 0.95); if (voice) u.voice = voice;
      if (opt.words) {
        u.onboundary = (e) => {
          if (e.name && e.name !== 'word') return;
          clearHL(); let hit = null;
          opt.words.forEach((w) => { if (+w.dataset.s <= e.charIndex) hit = w; });
          if (hit) hit.classList.add('on');
        };
      }
      u.onend = () => { clearHL(); if (opt.done) opt.done(); };
      synth.speak(u);
    } catch (e) {}
  }

  /* ---------- 載入書本資料 ---------- */
  function loadBooks(files, done) {
    window.BOOKS = window.BOOKS || [];
    let i = 0;
    const next = () => {
      if (i >= files.length) return done(window.BOOKS);
      const s = document.createElement('script');
      s.src = files[i++]; s.onload = next; s.onerror = next;
      document.body.appendChild(s);
    };
    next();
  }

  /* ---------- 影片對話框 ---------- */
  function initVideo() {
    const dlg = $('vidDlg'); if (!dlg) return () => {};
    const vid = $('vid'), miss = $('miss');
    const shut = () => { vid.pause(); vid.removeAttribute('src'); vid.load(); dlg.close(); };
    $('vidClose').onclick = shut;
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
    return (book) => {
      if (synth) synth.cancel();
      $('vidTitle').textContent = book.title;
      miss.hidden = true; vid.hidden = false;
      vid.src = book.video;
      vid.onerror = () => { vid.hidden = true; miss.hidden = false; };
      dlg.showModal();
      vid.play().catch(() => {});
    };
  }

  /* ---------- 書櫃頁 ---------- */
  function shelf(books) {
    const openVideo = initVideo();
    const total = new Set();
    books.forEach((b) => Object.keys(b.dict || {}).forEach((w) => total.add(w)));
    $('wordCount').textContent = total.size;
    $('shelf').innerHTML = books.map((b, i) => `
      <article class="bk">
        <div>${b.cover(window.ART)}</div>
        <div class="info">
          <h2 class="btitle">${esc(b.title)}</h2>
          <p class="zh cn">${esc(b.titleZh)}</p>
          <div class="tags">${b.tags.concat([Object.keys(b.dict || {}).length + ' words']).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="acts">
            <a class="read" href="reader.html?book=${encodeURIComponent(b.id)}">Read <span class="cn">讀繪本</span></a>
            ${b.video ? `<button class="watch" data-i="${i}">Watch <span class="cn">看影片</span></button>` : ''}
          </div>
        </div>
      </article>`).join('');
    $('shelf').addEventListener('click', (e) => {
      const w = e.target.closest('.watch'); if (w) openVideo(books[+w.dataset.i]);
    });
  }

  /* ---------- 閱讀器 ---------- */
  function reader(books) {
    const id = new URLSearchParams(location.search).get('book');
    const B = books.find((b) => b.id === id) || books[0];
    if (!B) { $('title').textContent = 'Book not found'; return; }
    document.title = B.title;
    $('title').textContent = B.title;
    $('titleZh').textContent = B.titleZh;
    const openVideo = initVideo();
    let lv = +store.get('shelf-lv', '0'), cur = 0, auto = false;

    // 角色圖例
    $('who').innerHTML = '<span>Plain text = narrator <span class="cn">一般字＝旁白</span></span>' +
      Object.values(B.cast || {}).map((c) => `<span><b style="color:${esc(c.color)}">${esc(c.en)}</b> <span class="cn">${esc(c.zh)}</span></span>`).join('');
    document.querySelector('style#cast').textContent = Object.entries(B.cast || {}).map(([k, c]) => `.sg.${k}{color:${c.color};font-weight:700}`).join('');

    // 頁面
    const pages = $('pages'), dots = $('dots');
    pages.innerHTML = B.pages.map((p, i) => `<article class="pg" id="pg${i}" aria-label="Page ${i + 1}">
      <div class="art">${p.art(window.ART)}</div>
      <div class="txt"><span class="num">${i + 1} / ${B.pages.length}</span><p class="en" id="en${i}"></p>
      <p class="zh cn">${esc(p.z)}</p><button class="rd" data-i="${i}">▶ Read this page <span class="cn">唸這一頁</span></button></div></article>`).join('');
    dots.innerHTML = B.pages.map(() => '<span class="dot"></span>').join('');
    const segs = (i) => (lv ? B.pages[i].c : B.pages[i].e);
    const text = (i) => segs(i).map((s) => s[1]).join(' ');
    function renderText() {
      B.pages.forEach((_, i) => {
        let pos = 0;
        $('en' + i).innerHTML = segs(i).map(([sp, t]) => {
          const q = sp !== 'n';
          const ws = t.split(' ').map((w, k, arr) => {
            const shown = (q && k === 0 ? '\u201C' : '') + w + (q && k === arr.length - 1 ? '\u201D' : '');
            const h = `<span class="w" data-s="${pos}" data-w="${esc(w.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, ''))}">${esc(shown)}</span>`;
            pos += w.length + 1; return h;
          }).join(' ');
          return `<span class="sg ${esc(sp)}">${ws}</span>`;
        }).join(' ');
      });
      $('lv0').setAttribute('aria-pressed', !lv); $('lv1').setAttribute('aria-pressed', !!lv);
      $('slowBtn').setAttribute('aria-pressed', slow);
    }
    function go(i) { i = Math.max(0, Math.min(B.pages.length - 1, i)); $('pg' + i).scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' }); }
    function mark(i) {
      cur = i;
      dots.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('on', k === i));
      $('prev').disabled = i === 0; $('next').disabled = i === B.pages.length - 1;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) mark(+e.target.id.slice(2)); }), { root: pages, threshold: 0.6 });
    B.pages.forEach((_, i) => io.observe($('pg' + i)));
    function stopAuto() { auto = false; $('allBtn').setAttribute('aria-pressed', false); $('allBtn').innerHTML = '▶ Read the whole book <span class="cn">整本唸給我聽</span>'; }
    function readPage(i) {
      say(text(i), { words: [...$('en' + i).querySelectorAll('.w')], done: () => {
        if (auto && i < B.pages.length - 1) { go(i + 1); setTimeout(() => auto && readPage(i + 1), 900); } else stopAuto();
      } });
    }

    // 字卡
    const dlg = $('wordDlg');
    function lookup(w) {
      const k = w.toLowerCase(), d = B.dict || {};
      if (d[k]) return d[k];
      for (const t of [k.replace(/'s$/, ''), k.replace(/s$/, ''), k.replace(/ed$/, ''), k.replace(/ing$/, '')]) if (d[t]) return d[t];
      return null;
    }
    function wordCard(w) {
      if (!w) return;
      const d = lookup(w) || { ipa: '', en: 'Tap the speaker to hear it.', zh: '' };
      $('wcWord').textContent = w; $('wcIpa').textContent = d.ipa || '';
      $('wcEn').textContent = d.en || ''; $('wcZh').textContent = d.zh || '';
      $('wcZh').hidden = !d.zh;
      if (!dlg.open) dlg.showModal();
      say(w, { rate: slow ? 0.7 : 0.85 });
    }
    $('wcSay').onclick = () => say($('wcWord').textContent, { rate: slow ? 0.7 : 0.85 });
    $('wcClose').onclick = () => dlg.close();
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

    pages.addEventListener('click', (e) => {
      const w = e.target.closest('.w');
      if (w && w.dataset.w) { stopAuto(); clearHL(); w.classList.add('on'); wordCard(w.dataset.w); return; }
      const b = e.target.closest('.rd'); if (b) { stopAuto(); readPage(+b.dataset.i); }
    });
    pages.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    $('prev').onclick = () => go(cur - 1); $('next').onclick = () => go(cur + 1);
    $('lv0').onclick = () => { lv = 0; store.set('shelf-lv', '0'); renderText(); };
    $('lv1').onclick = () => { lv = 1; store.set('shelf-lv', '1'); renderText(); };
    $('slowBtn').onclick = () => { slow = !slow; store.set('shelf-slow', slow ? '1' : '0'); renderText(); };
    $('allBtn').onclick = () => {
      if (auto) { stopAuto(); if (synth) synth.cancel(); return; }
      auto = true; $('allBtn').setAttribute('aria-pressed', true); $('allBtn').textContent = '■ Stop'; readPage(cur);
    };
    if (B.video) { $('vidBtn').hidden = false; $('vidBtn').onclick = () => { stopAuto(); openVideo(B); }; }

    // 單字卡（k:1 的重點字）
    const keys = Object.entries(B.dict || {}).filter(([, d]) => d.k);
    $('cards').innerHTML = keys.map(([w, d]) => `<button class="card" data-w="${esc(w)}"><span class="word">${esc(w)}</span><span class="ipa">${esc(d.ipa)}</span><span class="m">${esc(d.en)}</span><span class="m cn">${esc(d.zh)}</span></button>`).join('');
    $('cards').onclick = (e) => { const c = e.target.closest('.card'); if (c) wordCard(c.dataset.w); };

    // 測驗
    const right = new Set();
    $('qs').innerHTML = (B.quiz || []).map((q, i) => `<div class="q"><p>${i + 1}. ${esc(q[0])}<span class="cn">${esc(q[1])}</span></p><div class="opts">${q[2].map((o, k) => `<button data-q="${i}" data-k="${k}">${esc(o[0])}<span class="cn">${esc(o[1])}</span></button>`).join('')}</div></div>`).join('');
    $('qs').onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const q = +b.dataset.q, k = +b.dataset.k;
      if (k === B.quiz[q][3]) { b.classList.add('ok'); right.add(q); say('Great job!'); } else { b.classList.add('no'); say('Try again!'); }
      $('score').textContent = right.size === B.quiz.length ? 'All correct! 全部答對！' : `${right.size} / ${B.quiz.length}`;
    };

    // 家長計畫
    $('plan').innerHTML = (B.plan || []).map((d) => `<div class="step"><b>${esc(d[0])}</b><p>${esc(d[1])}</p></div>`).join('');

    renderText(); mark(0);
  }

  /* ---------- 啟動 ---------- */
  initCn();
  loadBooks(window.BOOK_FILES || [], (books) => {
    if (document.body.dataset.page === 'reader') reader(books); else shelf(books);
  });
})();
