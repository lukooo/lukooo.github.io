/* Mudrlanti – hlavná logika aplikácie */
(function () {
  'use strict';

  const QUESTIONS_PER_ROUND = 10;
  const STORE_KEY = 'mudrlanti.v1';
  const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const SUBJECT_ORDER = ['math', 'sk', 'en'];

  // ---------------------------------------------------------------- stav
  const defaults = { name: '', theme: null, grade: 1, sound: true, voice: true, stars: {}, coins: 0, best: {}, chaptersSeen: 1 };
  let S = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign({}, defaults, JSON.parse(raw));
    } catch (e) { /* súkromný režim a pod. */ }
    return Object.assign({}, defaults);
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
  }

  const theme = () => M.themeById(S.theme);
  const key = (subj, grade, topic) => `${subj}|${grade}|${topic}`;
  const totalStars = () => Object.values(S.stars).reduce((a, b) => a + b, 0);
  const topicsOf = (subj, grade) => (M.SUBJECTS[subj].grades[grade] || []);
  const subjectStars = (subj, grade) => topicsOf(subj, grade).reduce((a, t) => a + (S.stars[key(subj, grade, t.id)] || 0), 0);
  const unlockedChapters = () => theme().story.filter((c) => totalStars() >= c.stars).length;

  // ---------------------------------------------------------------- pomocné
  const $app = document.getElementById('app');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const starsHtml = (n, max = 3) => '<span class="stars">' + '★'.repeat(n) + '<span class="off">' + '★'.repeat(max - n) + '</span></span>';
  const pickOne = (a) => a[Math.floor(Math.random() * a.length)];

  function applyTheme() {
    const t = theme(), root = document.documentElement.style;
    root.setProperty('--primary', t.colors.primary);
    root.setProperty('--secondary', t.colors.secondary);
    root.setProperty('--bg1', t.colors.bg1);
    root.setProperty('--bg2', t.colors.bg2);
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', t.colors.primary);
  }

  // ---------------------------------------------------------------- zvuk a hlas
  let audioCtx = null;
  function beep(kind) {
    if (!S.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = kind === 'ok' ? [660, 880] : kind === 'win' ? [523, 659, 784, 1047] : [300, 220];
      notes.forEach((f, i) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = kind === 'bad' ? 'triangle' : 'sine';
        o.frequency.value = f;
        const t0 = audioCtx.currentTime + i * 0.11;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
        o.connect(g).connect(audioCtx.destination);
        o.start(t0); o.stop(t0 + 0.2);
      });
    } catch (e) { /* bez zvuku */ }
  }

  let enVoice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    enVoice = vs.find((v) => v.lang === 'en-GB') || vs.find((v) => v.lang && v.lang.startsWith('en')) || null;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text) {
    if (!S.voice || !('speechSynthesis' in window) || !text) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB'; u.rate = 0.85;
      if (enVoice) u.voice = enVoice;
      speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }

  // ---------------------------------------------------------------- navigácia
  let stack = [];
  function go(name, params = {}) {
    stack.push({ name, params });
    try { history.pushState({ depth: stack.length }, ''); } catch (e) { /* file:// */ }
    render();
  }
  function replace(name, params = {}) { stack[stack.length - 1] = { name, params }; render(); }
  function back() {
    if (stack.length > 1) { try { history.back(); } catch (e) { stack.pop(); render(); } }
  }
  window.addEventListener('popstate', () => {
    if (stack.length > 1) { stack.pop(); render(); }
  });

  function render() {
    const cur = stack[stack.length - 1];
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    $app.innerHTML = SCREENS[cur.name](cur.params);
    $app.scrollTop = 0; window.scrollTo(0, 0);
    if (AFTER[cur.name]) AFTER[cur.name](cur.params);
  }

  // ---------------------------------------------------------------- spoločné časti UI
  function topBar(title, opts = {}) {
    return `<header class="topbar">
      ${opts.noBack ? '<span class="tb-spacer"></span>' : '<button class="icon-btn" data-act="back" aria-label="Späť">‹</button>'}
      <div class="tb-title">${title}</div>
      <div class="coins" title="${esc(theme().collectible.name)}">${theme().collectible.icon} <b>${S.coins}</b></div>
    </header>`;
  }

  // ---------------------------------------------------------------- obrazovky
  const SCREENS = {
    welcome() {
      return `<section class="screen center welcome">
        <div class="logo-big">🦉</div>
        <h1 class="brand">Mudrlanti</h1>
        <p class="lead">Učíme sa hrou – matematika, slovenčina a angličtina od 1. po 9. ročník.</p>
        <label class="field">Ako sa voláš?
          <input id="nameInput" maxlength="20" autocomplete="off" placeholder="Tvoje meno" value="${esc(S.name)}">
        </label>
        <button class="btn primary big" data-act="saveName">Poďme na to! ▶</button>
      </section>`;
    },

    themes() {
      const cards = M.THEMES.map((t) => `
        <button class="theme-card ${S.theme === t.id ? 'selected' : ''}" data-act="pickTheme" data-id="${t.id}"
          style="--c1:${t.colors.primary};--c2:${t.colors.secondary};--b1:${t.colors.bg1};--b2:${t.colors.bg2}">
          <span class="tc-avatar">${t.avatar}</span>
          <span class="tc-name">${esc(t.name)}</span>
          <span class="tc-world">${esc(t.world)} · zbiera ${t.collectible.icon}</span>
        </button>`).join('');
      return `<section class="screen">
        ${S.theme ? topBar('Vyber si kamaráta') : '<header class="topbar"><span class="tb-spacer"></span><div class="tb-title">Vyber si kamaráta</div><span class="tb-spacer"></span></header>'}
        <p class="hint">S kým chceš zažiť dobrodružstvo?</p>
        <div class="theme-grid">${cards}</div>
      </section>`;
    },

    home() {
      const t = theme();
      const grades = GRADES.map((g) => `<button class="chip ${S.grade === g ? 'on' : ''}" data-act="grade" data-g="${g}">${g}.</button>`).join('');
      const subjects = SUBJECT_ORDER.map((id) => {
        const s = M.SUBJECTS[id], max = topicsOf(id, S.grade).length * 3, got = subjectStars(id, S.grade);
        const pct = max ? Math.round((got / max) * 100) : 0;
        return `<button class="subject-card" data-act="subject" data-id="${id}" style="--sc:${s.color}">
          <span class="sc-icon">${s.icon}</span>
          <span class="sc-body"><span class="sc-name">${s.name}</span>
            <span class="bar"><span style="width:${pct}%"></span></span>
            <span class="sc-meta">${got} / ${max} ★</span></span>
          <span class="sc-go">›</span>
        </button>`;
      }).join('');
      const unlocked = unlockedChapters();
      const fresh = unlocked > S.chaptersSeen;
      return `<section class="screen">
        <header class="topbar">
          <button class="icon-btn" data-act="settings" aria-label="Nastavenia">⚙️</button>
          <div class="tb-title brand-sm">Mudrlanti</div>
          <div class="coins">${t.collectible.icon} <b>${S.coins}</b></div>
        </header>
        <div class="hero">
          <button class="avatar" data-act="themes" aria-label="Zmeniť kamaráta">${t.avatar}</button>
          <div class="bubble">${totalStars() === 0 ? (S.name ? '<b>' + esc(S.name) + '</b>, ' + esc(t.intro.charAt(0).toLowerCase() + t.intro.slice(1)) : esc(t.intro)) : 'Ahoj' + (S.name ? ', <b>' + esc(S.name) + '</b>' : '') + '! ' + esc(pickOne(['Čo sa dnes naučíme?', 'Vyber si predmet a ideme na to!', 'Spolu to zvládneme!', 'Už sa teším na ďalšie úlohy!']))}</div>
        </div>
        <h2 class="section-title">Ročník</h2>
        <div class="chips">${grades}</div>
        <h2 class="section-title">Predmety</h2>
        <div class="subjects">${subjects}</div>
        <button class="story-btn ${fresh ? 'pulse' : ''}" data-act="story">
          📜 Príbeh: ${esc(t.world)} <span class="sb-meta">${unlocked} / ${t.story.length} kapitol${fresh ? ' · NOVÁ!' : ''}</span>
        </button>
        <p class="total">Spolu máš ${totalStars()} ★</p>
      </section>`;
    },

    topics({ subj }) {
      const s = M.SUBJECTS[subj];
      const list = topicsOf(subj, S.grade).map((t) => {
        const st = S.stars[key(subj, S.grade, t.id)] || 0;
        return `<button class="topic" data-act="play" data-id="${t.id}">
          <span class="tp-icon">${t.icon}</span>
          <span class="tp-name">${esc(t.name)}</span>
          ${starsHtml(st)}
        </button>`;
      }).join('');
      return `<section class="screen">
        ${topBar(`${s.icon} ${s.name} · ${S.grade}. roč.`)}
        <div class="topics">${list || '<p class="hint">Pre tento ročník pripravujeme úlohy.</p>'}</div>
      </section>`;
    },

    play(p) {
      const R = p.round;
      const Q = R.questions[R.i];
      const t = theme();
      const pct = Math.round((R.i / R.questions.length) * 100);
      const opts = Q.options.map((o, i) => `<button class="opt" data-act="answer" data-i="${i}">${esc(o)}</button>`).join('');
      const text = esc(Q.q).replace(/\n/g, '<br>');
      return `<section class="screen play">
        <header class="topbar">
          <button class="icon-btn" data-act="quit" aria-label="Ukončiť">✕</button>
          <div class="progress"><span style="width:${pct}%"></span></div>
          <div class="coins">${t.collectible.icon} <b>${S.coins}</b></div>
        </header>
        <div class="play-hero">
          <span class="avatar sm">${t.avatar}</span>
          <div class="bubble sm" id="feedback">Otázka ${R.i + 1} z ${R.questions.length}</div>
        </div>
        <div class="card question">
          ${Q.big ? `<div class="q-big ${Q.big.length > 14 ? 'long' : ''}">${esc(Q.big)}</div>` : ''}
          <div class="q-text">${text}</div>
          ${Q.speak ? '<button class="speak" data-act="speak">🔊 Vypočuj si</button>' : ''}
        </div>
        <div class="options ${Q.options.length === 2 ? 'two' : ''} ${Q.options.some((o) => o.length > 16) ? 'wide' : ''}">${opts}</div>
        <div class="after" id="after"></div>
      </section>`;
    },

    result(p) {
      const R = p.round, t = theme();
      const st = R.correct >= 9 ? 3 : R.correct >= 7 ? 2 : R.correct >= 5 ? 1 : 0;
      const msg = st === 3 ? 'Úžasné! To je výkon pravého mudrlanta!' : st === 2 ? 'Veľmi dobre! Ešte kúsok a máš tri hviezdy.' : st === 1 ? 'Dobrý začiatok! Skús to ešte raz.' : 'Nevadí, cvičenie robí majstra. Skúsime znova?';
      return `<section class="screen center result">
        <div class="avatar xl bounce">${t.avatar}</div>
        <div class="big-stars">${starsHtml(st)}</div>
        <h2>${R.correct} z ${R.questions.length} správne</h2>
        <p class="lead">${msg}</p>
        <p class="earned">Do zbierky pribudlo: ${R.correct} ${t.collectible.icon}</p>
        ${p.newChapter ? `<button class="story-btn pulse" data-act="story">📜 Odomkla sa nová kapitola: <b>${esc(p.newChapter)}</b></button>` : ''}
        <div class="row">
          <button class="btn" data-act="home">🏠 Domov</button>
          <button class="btn primary" data-act="again">🔁 Znova</button>
        </div>
        ${p.nextTopic ? `<button class="btn secondary wide" data-act="next">Ďalšia téma: ${esc(p.nextTopic.name)} ›</button>` : ''}
      </section>`;
    },

    story() {
      const t = theme(), total = totalStars();
      S.chaptersSeen = Math.max(S.chaptersSeen, unlockedChapters()); save();
      const items = t.story.map((c, i) => {
        const open = total >= c.stars;
        return `<div class="chapter ${open ? '' : 'locked'}">
          <div class="ch-num">${open ? i + 1 : '🔒'}</div>
          <div class="ch-body"><h3>${esc(c.title)}</h3>
          <p>${open ? esc(c.text) : `Odomkne sa pri ${c.stars} ★ (máš ${total} ★)`}</p></div>
        </div>`;
      }).join('');
      return `<section class="screen">
        ${topBar('📜 ' + esc(t.world))}
        <div class="hero"><span class="avatar">${t.avatar}</span><div class="bubble">Za každú hviezdičku sa náš príbeh pohne ďalej!</div></div>
        <div class="chapters">${items}</div>
      </section>`;
    },

    settings() {
      return `<section class="screen">
        ${topBar('Nastavenia')}
        <div class="card form">
          <label class="field">Meno<input id="nameInput" maxlength="20" value="${esc(S.name)}"></label>
          <button class="btn" data-act="renameSave">Uložiť meno</button>
        </div>
        <div class="card form">
          <button class="btn" data-act="themes">${theme().avatar} Zmeniť kamaráta</button>
          <label class="toggle"><input type="checkbox" data-act="toggleSound" ${S.sound ? 'checked' : ''}> Zvuky</label>
          <label class="toggle"><input type="checkbox" data-act="toggleVoice" ${S.voice ? 'checked' : ''}> Výslovnosť angličtiny</label>
        </div>
        <div class="card form">
          <p class="hint left">Pre rodičov: postup sa ukladá iba v tomto zariadení.</p>
          <button class="btn danger" data-act="reset">Vymazať celý postup</button>
        </div>
        <p class="hint">Mudrlanti · verzia 0.1</p>
      </section>`;
    },
  };

  const AFTER = {
    welcome() { const i = document.getElementById('nameInput'); if (i && !S.name) i.focus(); },
    play(p) {
      const Q = p.round.questions[p.round.i];
      if (Q.speak) setTimeout(() => speak(Q.speak), 250);
    },
    result(p) {
      if (p.round.correct >= 9) confetti();
      beep(p.round.correct >= 7 ? 'win' : 'ok');
    },
  };

  // ---------------------------------------------------------------- hra
  function buildRound(subj, topicId) {
    const topic = topicsOf(subj, S.grade).find((t) => t.id === topicId);
    const qs = [], seen = new Set();
    let guard = 0;
    while (qs.length < QUESTIONS_PER_ROUND && guard++ < 200) {
      let Q;
      try { Q = topic.gen(); } catch (e) { console.error(e); continue; }
      if (!Q || !Q.options || Q.options.length < 2 || !Q.options.includes(Q.answer)) continue;
      const sig = Q.q + '|' + (Q.big || '') + '|' + Q.answer;
      if (seen.has(sig) && guard < 150) continue;
      seen.add(sig); qs.push(Q);
    }
    return { subj, topicId, questions: qs, i: 0, correct: 0, locked: false };
  }

  function answer(idx) {
    const cur = stack[stack.length - 1], R = cur.params.round;
    if (R.locked) return;
    R.locked = true;
    const Q = R.questions[R.i], t = theme();
    const chosen = Q.options[idx], ok = chosen === Q.answer;
    const btns = $app.querySelectorAll('.opt');
    btns.forEach((b, i) => {
      b.disabled = true;
      if (Q.options[i] === Q.answer) b.classList.add('correct');
      else if (i === idx) b.classList.add('wrong');
    });
    const fb = document.getElementById('feedback');
    const after = document.getElementById('after');
    if (ok) {
      R.correct++; S.coins++; save();
      fb.textContent = pickOne(t.cheers);
      fb.classList.add('ok');
      const c = $app.querySelector('.topbar .coins b'); if (c) { c.textContent = S.coins; c.parentElement.classList.add('pop'); }
      beep('ok');
    } else {
      fb.textContent = pickOne(t.oops);
      fb.classList.add('bad');
      beep('bad');
    }
    if (Q.speakAfter) setTimeout(() => speak(Q.speakAfter), 300);
    const extra = Q.after ? `<div class="after-word">${esc(Q.after)}</div>` : '';
    after.innerHTML = `${extra}<button class="btn primary big" data-act="nextQ">${R.i + 1 < R.questions.length ? 'Ďalej ›' : 'Výsledok ›'}</button>`;
    if (ok && !Q.speakAfter && !Q.after) {
      R.autoTimer = setTimeout(nextQuestion, 1100);
    }
  }

  function nextQuestion() {
    const cur = stack[stack.length - 1];
    if (cur.name !== 'play') return;
    const R = cur.params.round;
    clearTimeout(R.autoTimer);
    if (R.i + 1 < R.questions.length) {
      R.i++; R.locked = false; render();
      return;
    }
    // koniec kola
    const st = R.correct >= 9 ? 3 : R.correct >= 7 ? 2 : R.correct >= 5 ? 1 : 0;
    const k = key(R.subj, S.grade, R.topicId);
    const before = unlockedChapters();
    if (st > (S.stars[k] || 0)) S.stars[k] = st;
    save();
    const afterCh = unlockedChapters();
    const newChapter = afterCh > before ? theme().story[afterCh - 1].title : null;
    const list = topicsOf(R.subj, S.grade);
    const ix = list.findIndex((t) => t.id === R.topicId);
    replace('result', { round: R, newChapter, nextTopic: list[ix + 1] || null });
  }

  function startRound(subj, topicId, viaReplace) {
    const round = buildRound(subj, topicId);
    if (viaReplace) replace('play', { round }); else go('play', { round });
  }

  function confetti() {
    const box = document.createElement('div');
    box.className = 'confetti';
    const icons = [theme().collectible.icon, '⭐', '🎉', '✨'];
    for (let i = 0; i < 30; i++) {
      const s = document.createElement('span');
      s.textContent = icons[i % icons.length];
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDelay = Math.random() * 0.8 + 's';
      s.style.fontSize = 18 + Math.random() * 18 + 'px';
      box.appendChild(s);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 3500);
  }

  // ---------------------------------------------------------------- udalosti
  const ACTIONS = {
    back,
    saveName() {
      const v = document.getElementById('nameInput').value.trim();
      S.name = v; save();
      replace('themes');
    },
    renameSave() { S.name = document.getElementById('nameInput').value.trim(); save(); back(); },
    pickTheme(el) {
      const first = !S.theme;
      S.theme = el.dataset.id; save(); applyTheme();
      if (first) { stack = [{ name: 'home', params: {} }]; render(); } else back();
    },
    themes() { go('themes'); },
    grade(el) { S.grade = Number(el.dataset.g); save(); render(); },
    subject(el) { go('topics', { subj: el.dataset.id }); },
    play(el) { startRound(stack[stack.length - 1].params.subj, el.dataset.id); },
    answer(el) { answer(Number(el.dataset.i)); },
    nextQ: nextQuestion,
    speak() { const R = stack[stack.length - 1].params.round; speak(R.questions[R.i].speak); },
    quit() {
      const R = stack[stack.length - 1].params.round;
      if (R.i === 0 || confirm('Naozaj chceš ukončiť toto kolo?')) { clearTimeout(R.autoTimer); back(); }
    },
    again() { const R = stack[stack.length - 1].params.round; startRound(R.subj, R.topicId, true); },
    next() { const p = stack[stack.length - 1].params; startRound(p.round.subj, p.nextTopic.id, true); },
    home() { stack = [{ name: 'home', params: {} }]; render(); },
    story() { go('story'); },
    settings() { go('settings'); },
    toggleSound(el) { S.sound = el.checked; save(); },
    toggleVoice(el) { S.voice = el.checked; save(); if (S.voice) speak('Hello!'); },
    reset() {
      if (!confirm('Naozaj vymazať všetky hviezdičky a postup? Toto sa nedá vrátiť.')) return;
      S = Object.assign({}, defaults, { name: S.name, theme: S.theme }); save(); ACTIONS.home();
    },
  };

  $app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || el.tagName === 'INPUT') return;
    const fn = ACTIONS[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el); }
  });
  $app.addEventListener('change', (e) => {
    const el = e.target;
    if (el.tagName === 'INPUT' && el.dataset.act && ACTIONS[el.dataset.act]) ACTIONS[el.dataset.act](el);
  });
  $app.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.id === 'nameInput') {
      const cur = stack[stack.length - 1].name;
      ACTIONS[cur === 'welcome' ? 'saveName' : 'renameSave']();
    }
  });

  // ---------------------------------------------------------------- štart
  applyTheme();
  stack = [{ name: !S.theme ? (S.name ? 'themes' : 'welcome') : 'home', params: {} }];
  try { history.replaceState({ depth: 1 }, ''); } catch (e) { /* ignore */ }
  render();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // sprístupnenie pre testy
  M.app = { buildRound, state: () => S, current: () => stack[stack.length - 1] };
})();
