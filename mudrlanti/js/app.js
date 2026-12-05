/* Mudrlanti – hlavná logika aplikácie */
(function () {
  'use strict';

  const QUESTIONS_PER_ROUND = 10;
  const STORE_KEY = 'mudrlanti.v1';
  const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const VERSION = '0.2';

  // ---------------------------------------------------------------- texty rozhrania
  const I18N = {
    sk: {
      tagline: 'Učíme sa hrou: učivo základnej školy od 1. po 9. ročník.',
      yourName: 'Ako sa voláš?', namePh: 'Tvoje meno', start: 'Poďme na to! ▶',
      pickFriend: 'Vyber si kamaráta', withWhom: 'S kým chceš zažiť dobrodružstvo?', collects: 'zbiera',
      grade: 'Ročník', subjects: 'Predmety', story: 'Príbeh', chapters: 'kapitol', fresh: 'NOVÁ!', total: 'Spolu máš',
      hello: 'Ahoj', greet: ['Čo sa dnes naučíme?', 'Vyber si predmet a ideme na to!', 'Spolu to zvládneme!', 'Už sa teším na ďalšie úlohy!'],
      gradeShort: 'roč.', soon: 'Pre tento ročník pripravujeme úlohy.',
      question: (n, m) => `Otázka ${n} z ${m}`, listen: '🔊 Prečítaj', next: 'Ďalej ›', result: 'Výsledok ›',
      correctOf: (c, n) => `${c} z ${n} správne`,
      msg: ['Nevadí, cvičenie robí majstra. Skúsime znova?', 'Dobrý začiatok! Skús to ešte raz.', 'Veľmi dobre! Ešte kúsok a máš tri hviezdy.', 'Úžasné! To je výkon pravého mudrlanta!'],
      earned: 'Do zbierky pribudlo:', newChapter: 'Odomkla sa nová kapitola:', home: '🏠 Domov', again: '🔁 Znova', nextTopic: 'Ďalšia téma:',
      storyHint: 'Za každú hviezdičku sa náš príbeh pohne ďalej!', unlockAt: (s, t) => `Odomkne sa pri ${s} ★ (máš ${t} ★)`,
      settings: 'Nastavenia', name: 'Meno', saveName: 'Uložiť meno', changeFriend: 'Zmeniť kamaráta',
      language: 'Jazyk hry', curriculum: 'Učivo', curCz: 'Česká základná škola', curSk: 'Slovenská základná škola',
      sounds: 'Zvuky', voice: 'Čítať otázky nahlas', enAll: 'Angličtina celá po anglicky', task: 'Zadanie:', native: 'Slovensky',
      testVoice: '🔊 Vyskúšať hlas', voiceTest: 'Ahoj, ja som Mudrlant. Počuješ ma?',
      voiceHelp: 'Ak hra nehovorí: zapni zvuk a v Androide skontroluj Nastavenia → Prevod textu na reč, či je nainštalovaná slovenčina a angličtina.',
      parents: 'Pre rodičov: postup sa ukladá iba v tomto zariadení.', reset: 'Vymazať celý postup',
      confirmQuit: 'Naozaj chceš ukončiť toto kolo?', confirmReset: 'Naozaj vymazať všetky hviezdičky a postup? Toto sa nedá vrátiť.',
      rightIs: 'Správne je', version: 'verzia',
    },
    cs: {
      tagline: 'Učíme se hrou: učivo základní školy od 1. do 9. ročníku.',
      yourName: 'Jak se jmenuješ?', namePh: 'Tvoje jméno', start: 'Jdeme na to! ▶',
      pickFriend: 'Vyber si kamaráda', withWhom: 'S kým chceš zažít dobrodružství?', collects: 'sbírá',
      grade: 'Ročník', subjects: 'Předměty', story: 'Příběh', chapters: 'kapitol', fresh: 'NOVÁ!', total: 'Celkem máš',
      hello: 'Ahoj', greet: ['Co se dnes naučíme?', 'Vyber si předmět a jdeme na to!', 'Spolu to zvládneme!', 'Už se těším na další úkoly!'],
      gradeShort: 'roč.', soon: 'Pro tento ročník připravujeme úkoly.',
      question: (n, m) => `Otázka ${n} z ${m}`, listen: '🔊 Přečti', next: 'Dál ›', result: 'Výsledek ›',
      correctOf: (c, n) => `${c} z ${n} správně`,
      msg: ['Nevadí, cvičení dělá mistra. Zkusíme to znovu?', 'Dobrý začátek! Zkus to ještě jednou.', 'Moc dobře! Ještě kousek a máš tři hvězdy.', 'Úžasné! To je výkon pravého mudrlanta!'],
      earned: 'Do sbírky přibylo:', newChapter: 'Odemkla se nová kapitola:', home: '🏠 Domů', again: '🔁 Znovu', nextTopic: 'Další téma:',
      storyHint: 'Za každou hvězdičku se náš příběh posune dál!', unlockAt: (s, t) => `Odemkne se při ${s} ★ (máš ${t} ★)`,
      settings: 'Nastavení', name: 'Jméno', saveName: 'Uložit jméno', changeFriend: 'Změnit kamaráda',
      language: 'Jazyk hry', curriculum: 'Učivo', curCz: 'Česká základní škola', curSk: 'Slovenská základní škola',
      sounds: 'Zvuky', voice: 'Číst otázky nahlas', enAll: 'Angličtina celá anglicky', task: 'Zadání:', native: 'Česky',
      testVoice: '🔊 Vyzkoušet hlas', voiceTest: 'Ahoj, já jsem Mudrlant. Slyšíš mě?',
      voiceHelp: 'Když hra nemluví: zapni zvuk a v Androidu zkontroluj Nastavení → Převod textu na řeč, jestli je nainstalovaná čeština a angličtina.',
      parents: 'Pro rodiče: postup se ukládá jen v tomto zařízení.', reset: 'Smazat celý postup',
      confirmQuit: 'Opravdu chceš ukončit toto kolo?', confirmReset: 'Opravdu smazat všechny hvězdičky a postup? Nejde to vrátit.',
      rightIs: 'Správně je', version: 'verze',
    },
  };
  const EN_CHEERS = ['Great!', 'Well done!', 'Excellent!', 'Super!', 'Correct!', 'Fantastic!'];
  const EN_OOPS = ['Never mind!', 'Almost!', 'Try the next one!'];

  // ---------------------------------------------------------------- stav
  const defaults = { name: '', theme: null, grade: 1, lang: 'cs', curr: 'cz', sound: true, voice: true, enAll: false, stars: {}, coins: 0, chaptersSeen: 1 };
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

  const t = () => I18N[S.lang] || I18N.cs;
  const tr = (name) => M.U.tr(name, S.lang);
  const theme = () => M.themeText(M.themeById(S.theme), S.lang);
  const subjectOrder = () => (S.curr === 'sk' ? ['math', 'sk', 'en'] : ['math', 'cj', 'en']);
  const key = (subj, grade, topic) => `${subj}|${grade}|${topic}`;
  const totalStars = () => Object.values(S.stars).reduce((a, b) => a + b, 0);
  const topicsOf = (subj, grade) => (M.SUBJECTS[subj].grades[grade] || []);
  const subjectStars = (subj, grade) => topicsOf(subj, grade).reduce((a, x) => a + (S.stars[key(subj, grade, x.id)] || 0), 0);
  const unlockedChapters = () => theme().story.filter((c) => totalStars() >= c.stars).length;
  const genCtx = () => M.U.ctx(S.lang, S.enAll);

  // ---------------------------------------------------------------- pomocné
  const $app = document.getElementById('app');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const starsHtml = (n, max = 3) => '<span class="stars">' + '★'.repeat(n) + '<span class="off">' + '★'.repeat(max - n) + '</span></span>';
  const pickOne = (a) => a[Math.floor(Math.random() * a.length)];

  function applyTheme() {
    const th = theme(), root = document.documentElement.style;
    root.setProperty('--primary', th.colors.primary);
    root.setProperty('--secondary', th.colors.secondary);
    root.setProperty('--bg1', th.colors.bg1);
    root.setProperty('--bg2', th.colors.bg2);
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', th.colors.primary);
    document.documentElement.lang = S.lang;
  }

  // ---------------------------------------------------------------- zvuk
  // Prehliadače (hlavne v mobile) púšťajú zvuk až po prvom ťuknutí – vtedy ho „odomkneme“.
  let audioCtx = null;
  function unlockAudio() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) { /* bez zvuku */ }
    if (synth && !unlockAudio.done) {
      unlockAudio.done = true;
      try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } catch (e) { /* ignore */ }
    }
  }
  document.addEventListener('pointerdown', unlockAudio, { capture: true });
  document.addEventListener('keydown', unlockAudio, { capture: true });

  function beep(kind) {
    if (!S.sound) return;
    try {
      unlockAudio();
      if (!audioCtx) return;
      const notes = kind === 'ok' ? [660, 880] : kind === 'win' ? [523, 659, 784, 1047] : [300, 220];
      notes.forEach((f, i) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = kind === 'bad' ? 'triangle' : 'sine';
        o.frequency.value = f;
        const t0 = audioCtx.currentTime + 0.02 + i * 0.11;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.3, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t0); o.stop(t0 + 0.2);
      });
    } catch (e) { /* bez zvuku */ }
  }

  // ---------------------------------------------------------------- hlas (prevod textu na reč)
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  const VOICE_LANG = { cs: 'cs-CZ', sk: 'sk-SK', en: 'en-GB' };
  const VOICE_PREF = { cs: ['cs-cz', 'cs'], sk: ['sk-sk', 'sk', 'cs-cz'], en: ['en-gb', 'en-us', 'en'] };
  let voices = [];
  function loadVoices() { if (synth) voices = synth.getVoices() || []; }
  if (synth) { loadVoices(); synth.addEventListener ? synth.addEventListener('voiceschanged', loadVoices) : (synth.onvoiceschanged = loadVoices); }
  function findVoice(lang) {
    for (const p of VOICE_PREF[lang] || []) {
      const v = voices.find((x) => (x.lang || '').toLowerCase().replace('_', '-').startsWith(p));
      if (v) return v;
    }
    return null;
  }

  /** Úprava textu, aby ho hlas prečítal zrozumiteľne (matematické znaky a pod.). */
  function speechify(text, lang) {
    const cs = lang === 'cs';
    return String(text)
      .replace(/\n/g, '. ')
      .replace(/„|“/g, '')
      .replace(/(pomere|poměru) (\d+) : (\d+)/g, '$1 $2 ku $3')
      .replace(/(\d+)\/(\d+)/g, '$1 lomeno $2')
      .replace(/cm²/g, cs ? ' centimetrů čtverečních' : ' centimetrov štvorcových')
      .replace(/cm³/g, cs ? ' centimetrů krychlových' : ' centimetrov kubických')
      .replace(/²/g, cs ? ' na druhou' : ' na druhú')
      .replace(/³/g, cs ? ' na třetí' : ' na tretiu')
      .replace(/√/g, cs ? 'odmocnina z ' : 'odmocnina z ')
      .replace(/π/g, ' pí')
      .replace(/°/g, cs ? ' stupňů' : ' stupňov')
      .replace(/= \?/g, cs ? ' je kolik?' : ' je koľko?')
      .replace(/·|×/g, cs ? ' krát ' : ' krát ')
      .replace(/ : /g, cs ? ' děleno ' : ' delené ')
      .replace(/−/g, cs ? ' mínus ' : ' mínus ')
      .replace(/\+/g, ' plus ')
      .replace(/ zv\. /g, ' zvyšok ').replace(/ zb\. /g, ' zbytek ')
      .replace(/€/g, ' eur').replace(/Kč/g, ' korun')
      .replace(/_/g, '…');
  }

  /**
   * Prečíta úseky [jazyk, text] za sebou správnymi hlasmi.
   * onEnd sa zavolá po dočítaní (alebo hneď, ak hlas nie je k dispozícii).
   */
  function speakSeq(segments, onEnd) {
    const segs = (segments || []).filter((s) => s && s[1] && String(s[1]).trim());
    if (!S.voice || !synth || !segs.length) { if (onEnd) setTimeout(onEnd, 0); return false; }
    try {
      synth.cancel();
      if (synth.paused) synth.resume();
      if (!voices.length) loadVoices();
      segs.forEach(([lang, text], i) => {
        const u = new SpeechSynthesisUtterance(lang === 'en' ? String(text) : speechify(text, lang));
        u.lang = VOICE_LANG[lang] || VOICE_LANG.cs;
        const v = findVoice(lang);
        if (v) u.voice = v;
        u.rate = lang === 'en' ? 0.85 : 0.95;
        if (i === segs.length - 1 && onEnd) { u.onend = onEnd; u.onerror = onEnd; }
        synth.speak(u);
      });
      return true;
    } catch (e) { if (onEnd) setTimeout(onEnd, 0); return false; }
  }
  function stopSpeech() { try { if (synth) synth.cancel(); } catch (e) { /* ignore */ } }

  /** Čo sa má prečítať pri otázke. */
  function questionSpeech(Q, subj) {
    if (Q.say) return Q.say;
    const lang = M.SUBJECTS[subj].lang || S.lang;
    const readableBig = Q.big && !/_|\p{Extended_Pictographic}/u.test(Q.big);
    return [[lang, Q.q + (readableBig ? ' ' + Q.big : '')]];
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
    stopSpeech();
    $app.innerHTML = SCREENS[cur.name](cur.params);
    window.scrollTo(0, 0);
    if (AFTER[cur.name]) AFTER[cur.name](cur.params);
  }

  // ---------------------------------------------------------------- spoločné časti UI
  function coins() { const th = theme(); return `<div class="coins" title="${esc(th.coll)}">${th.icon} <b>${S.coins}</b></div>`; }
  function topBar(title) {
    return `<header class="topbar">
      <button class="icon-btn" data-act="back" aria-label="←">‹</button>
      <div class="tb-title">${title}</div>
      ${coins()}
    </header>`;
  }
  function langSwitch() {
    return `<div class="seg" role="group">
      <button class="${S.lang === 'cs' ? 'on' : ''}" data-act="setLang" data-v="cs">CZ</button>
      <button class="${S.lang === 'sk' ? 'on' : ''}" data-act="setLang" data-v="sk">SK</button>
    </div>`;
  }

  // ---------------------------------------------------------------- obrazovky
  const SCREENS = {
    welcome() {
      const T = t();
      return `<section class="screen center welcome">
        <div class="lang-corner">${langSwitch()}</div>
        <div class="logo-big">🦉</div>
        <h1 class="brand">Mudrlanti</h1>
        <p class="lead">${T.tagline}</p>
        <label class="field">${T.yourName}
          <input id="nameInput" maxlength="20" autocomplete="off" placeholder="${T.namePh}" value="${esc(S.name)}">
        </label>
        <button class="btn primary big" data-act="saveName">${T.start}</button>
      </section>`;
    },

    themes() {
      const T = t();
      const cards = M.THEMES.map((raw) => {
        const th = M.themeText(raw, S.lang), c = raw.colors;
        return `<button class="theme-card ${S.theme === raw.id ? 'selected' : ''}" data-act="pickTheme" data-id="${raw.id}"
          style="--c1:${c.primary};--c2:${c.secondary};--b1:${c.bg1};--b2:${c.bg2}">
          <span class="tc-avatar">${th.avatar}</span>
          <span class="tc-name">${esc(th.name)}</span>
          <span class="tc-world">${esc(th.world)} · ${T.collects} ${th.icon}</span>
        </button>`;
      }).join('');
      return `<section class="screen">
        ${S.theme ? topBar(T.pickFriend) : `<header class="topbar"><span class="tb-spacer"></span><div class="tb-title">${T.pickFriend}</div><span class="tb-spacer"></span></header>`}
        <p class="hint">${T.withWhom}</p>
        <div class="theme-grid">${cards}</div>
      </section>`;
    },

    home() {
      const T = t(), th = theme();
      const grades = GRADES.map((g) => `<button class="chip ${S.grade === g ? 'on' : ''}" data-act="grade" data-g="${g}">${g}.</button>`).join('');
      const subjects = subjectOrder().map((id) => {
        const s = M.SUBJECTS[id], max = topicsOf(id, S.grade).length * 3, got = subjectStars(id, S.grade);
        const pct = max ? Math.round((got / max) * 100) : 0;
        return `<button class="subject-card" data-act="subject" data-id="${id}" style="--sc:${s.color}">
          <span class="sc-icon">${s.icon}</span>
          <span class="sc-body"><span class="sc-name">${tr(s.name)}</span>
            <span class="bar"><span style="width:${pct}%"></span></span>
            <span class="sc-meta">${got} / ${max} ★</span></span>
          <span class="sc-go">›</span>
        </button>`;
      }).join('');
      const unlocked = unlockedChapters();
      const fresh = unlocked > S.chaptersSeen;
      const nm = S.name ? '<b>' + esc(S.name) + '</b>' : '';
      const bubble = totalStars() === 0
        ? (nm ? nm + ', ' + esc(th.intro.charAt(0).toLowerCase() + th.intro.slice(1)) : esc(th.intro))
        : `${T.hello}${nm ? ', ' + nm : ''}! ${esc(pickOne(T.greet))}`;
      return `<section class="screen">
        <header class="topbar">
          <button class="icon-btn" data-act="settings" aria-label="${T.settings}">⚙️</button>
          <div class="tb-title brand-sm">Mudrlanti</div>
          ${coins()}
        </header>
        <div class="hero">
          <button class="avatar" data-act="themes" aria-label="${T.changeFriend}">${th.avatar}</button>
          <button class="bubble" data-act="sayBubble">${bubble}</button>
        </div>
        <h2 class="section-title">${T.grade}</h2>
        <div class="chips">${grades}</div>
        <h2 class="section-title">${T.subjects}</h2>
        <div class="subjects">${subjects}</div>
        <button class="story-btn ${fresh ? 'pulse' : ''}" data-act="story">
          📜 ${T.story}: ${esc(th.world)} <span class="sb-meta">${unlocked} / ${th.story.length} ${T.chapters}${fresh ? ' · ' + T.fresh : ''}</span>
        </button>
        <p class="total">${T.total} ${totalStars()} ★</p>
      </section>`;
    },

    topics({ subj }) {
      const T = t(), s = M.SUBJECTS[subj];
      const list = topicsOf(subj, S.grade).map((x) => {
        const st = S.stars[key(subj, S.grade, x.id)] || 0;
        return `<button class="topic" data-act="play" data-id="${x.id}">
          <span class="tp-icon">${x.icon}</span>
          <span class="tp-name">${esc(tr(x.name))}</span>
          ${starsHtml(st)}
        </button>`;
      }).join('');
      const enSwitch = s.english ? `<div class="task-lang"><span>${T.task}</span>
        <div class="seg">
          <button class="${!S.enAll ? 'on' : ''}" data-act="setEnAll" data-v="0">${T.native}</button>
          <button class="${S.enAll ? 'on' : ''}" data-act="setEnAll" data-v="1">English</button>
        </div></div>` : '';
      return `<section class="screen">
        ${topBar(`${s.icon} ${tr(s.name)} · ${S.grade}. ${T.gradeShort}`)}
        ${enSwitch}
        <div class="topics">${list || `<p class="hint">${T.soon}</p>`}</div>
      </section>`;
    },

    play(p) {
      const T = t(), R = p.round, Q = R.questions[R.i], th = theme();
      const pct = Math.round((R.i / R.questions.length) * 100);
      const opts = Q.options.map((o, i) => `<button class="opt" data-act="answer" data-i="${i}">${esc(o)}</button>`).join('');
      const text = esc(Q.q).replace(/\n/g, '<br>');
      return `<section class="screen play">
        <header class="topbar">
          <button class="icon-btn" data-act="quit" aria-label="✕">✕</button>
          <div class="progress"><span style="width:${pct}%"></span></div>
          ${coins()}
        </header>
        <div class="play-hero">
          <span class="avatar sm">${th.avatar}</span>
          <div class="bubble sm" id="feedback">${Q.en ? `Question ${R.i + 1} of ${R.questions.length}` : T.question(R.i + 1, R.questions.length)}</div>
        </div>
        <div class="card question">
          ${Q.big ? `<div class="q-big ${Q.big.length > 14 ? 'long' : ''}">${esc(Q.big)}</div>` : ''}
          <div class="q-text">${text}</div>
          <button class="speak" data-act="speak">${Q.en ? '🔊 Listen' : T.listen}</button>
        </div>
        <div class="options ${Q.options.some((o) => o.length > 16) ? 'wide' : ''}">${opts}</div>
        <div class="after" id="after"></div>
      </section>`;
    },

    result(p) {
      const T = t(), R = p.round, th = theme();
      const st = starsFor(R.correct);
      return `<section class="screen center result">
        <div class="avatar xl bounce">${th.avatar}</div>
        <div class="big-stars">${starsHtml(st)}</div>
        <h2>${T.correctOf(R.correct, R.questions.length)}</h2>
        <p class="lead">${T.msg[st]}</p>
        <p class="earned">${T.earned} ${R.correct} ${th.icon}</p>
        ${p.newChapter ? `<button class="story-btn pulse" data-act="story">📜 ${T.newChapter} <b>${esc(p.newChapter)}</b></button>` : ''}
        <div class="row">
          <button class="btn" data-act="home">${T.home}</button>
          <button class="btn primary" data-act="again">${T.again}</button>
        </div>
        ${p.nextTopic ? `<button class="btn secondary wide" data-act="next">${T.nextTopic} ${esc(tr(p.nextTopic.name))} ›</button>` : ''}
      </section>`;
    },

    story() {
      const T = t(), th = theme(), total = totalStars();
      S.chaptersSeen = Math.max(S.chaptersSeen, unlockedChapters()); save();
      const items = th.story.map((c, i) => {
        const open = total >= c.stars;
        return `<div class="chapter ${open ? '' : 'locked'}">
          <div class="ch-num">${open ? i + 1 : '🔒'}</div>
          <div class="ch-body"><h3>${esc(c.title)}</h3>
          <p>${open ? esc(c.text) : T.unlockAt(c.stars, total)}</p></div>
          ${open ? `<button class="ch-say" data-act="sayChapter" data-i="${i}" aria-label="🔊">🔊</button>` : ''}
        </div>`;
      }).join('');
      return `<section class="screen">
        ${topBar('📜 ' + esc(th.world))}
        <div class="hero"><span class="avatar">${th.avatar}</span><div class="bubble">${T.storyHint}</div></div>
        <div class="chapters">${items}</div>
      </section>`;
    },

    settings() {
      const T = t();
      return `<section class="screen">
        ${topBar(T.settings)}
        <div class="card form">
          <label class="field">${T.name}<input id="nameInput" maxlength="20" value="${esc(S.name)}"></label>
          <button class="btn" data-act="renameSave">${T.saveName}</button>
        </div>
        <div class="card form">
          <div class="row-between"><span>${T.language}</span>${langSwitch()}</div>
          <div class="field">${T.curriculum}
            <div class="seg wide">
              <button class="${S.curr === 'cz' ? 'on' : ''}" data-act="setCurr" data-v="cz">${T.curCz}</button>
              <button class="${S.curr === 'sk' ? 'on' : ''}" data-act="setCurr" data-v="sk">${T.curSk}</button>
            </div>
          </div>
          <button class="btn" data-act="themes">${theme().avatar} ${T.changeFriend}</button>
        </div>
        <div class="card form">
          <label class="toggle"><input type="checkbox" data-act="toggleSound" ${S.sound ? 'checked' : ''}> ${T.sounds}</label>
          <label class="toggle"><input type="checkbox" data-act="toggleVoice" ${S.voice ? 'checked' : ''}> ${T.voice}</label>
          <label class="toggle"><input type="checkbox" data-act="toggleEnAll" ${S.enAll ? 'checked' : ''}> ${T.enAll}</label>
          <button class="btn" data-act="testVoice">${T.testVoice}</button>
          <p class="hint left">${T.voiceHelp}</p>
        </div>
        <div class="card form">
          <p class="hint left">${T.parents}</p>
          <button class="btn danger" data-act="reset">${T.reset}</button>
        </div>
        <p class="hint">Mudrlanti · ${T.version} ${VERSION}</p>
      </section>`;
    },
  };

  const AFTER = {
    welcome() { const i = document.getElementById('nameInput'); if (i && !S.name) i.focus(); },
    play(p) {
      const R = p.round, Q = R.questions[R.i];
      setTimeout(() => { if (current().name === 'play' && current().params.round === R && R.i === R.questions.indexOf(Q)) speakSeq(questionSpeech(Q, R.subj)); }, 300);
    },
    result(p) {
      if (p.round.correct >= 9) confetti();
      beep(p.round.correct >= 7 ? 'win' : 'ok');
      setTimeout(() => speakSeq([[S.lang, t().msg[starsFor(p.round.correct)]]]), 500);
    },
  };

  const current = () => stack[stack.length - 1];
  const starsFor = (c) => (c >= 9 ? 3 : c >= 7 ? 2 : c >= 5 ? 1 : 0);

  // ---------------------------------------------------------------- hra
  function buildRound(subj, topicId) {
    const topic = topicsOf(subj, S.grade).find((x) => x.id === topicId);
    const ctx = genCtx();
    const qs = [], seen = new Set();
    let guard = 0;
    while (qs.length < QUESTIONS_PER_ROUND && guard++ < 200) {
      let Q;
      try { Q = topic.gen(ctx); } catch (e) { console.error(e); continue; }
      if (!Q || !Q.options || Q.options.length < 2 || !Q.options.includes(Q.answer)) continue;
      const sig = Q.q + '|' + (Q.big || '') + '|' + Q.answer;
      if (seen.has(sig) && guard < 150) continue;
      seen.add(sig); qs.push(Q);
    }
    return { subj, topicId, questions: qs, i: 0, correct: 0, locked: false };
  }

  function answer(idx) {
    const R = current().params.round;
    if (R.locked) return;
    R.locked = true;
    const Q = R.questions[R.i], th = theme(), T = t();
    const ok = Q.options[idx] === Q.answer;
    $app.querySelectorAll('.opt').forEach((b, i) => {
      b.disabled = true;
      if (Q.options[i] === Q.answer) b.classList.add('correct');
      else if (i === idx) b.classList.add('wrong');
    });
    const fb = document.getElementById('feedback');
    const after = document.getElementById('after');
    const qIndex = R.i;
    const nativeLang = M.SUBJECTS[R.subj].lang || S.lang;
    let speech;
    if (ok) {
      R.correct++; S.coins++; save();
      const cheer = Q.en ? pickOne(EN_CHEERS) : pickOne(th.cheers);
      fb.textContent = cheer; fb.classList.add('ok');
      const c = $app.querySelector('.topbar .coins b'); if (c) { c.textContent = S.coins; c.parentElement.classList.add('pop'); }
      beep('ok');
      speech = [[Q.en ? 'en' : S.lang, cheer]];
      if (Q.speakAfter) speech.push(['en', Q.speakAfter]);
    } else {
      const oops = Q.en ? pickOne(EN_OOPS) : pickOne(th.oops);
      fb.textContent = oops; fb.classList.add('bad');
      beep('bad');
      speech = [[Q.en ? 'en' : S.lang, oops]];
      if (Q.speakAfter) speech.push(['en', Q.speakAfter]);
      else speech.push([nativeLang, (nativeLang === S.lang ? T.rightIs : I18N[nativeLang].rightIs) + ': ' + (Q.after || Q.answer)]);
    }
    const extra = Q.after ? `<div class="after-word">${esc(Q.after)}</div>` : '';
    const last = R.i + 1 >= R.questions.length;
    after.innerHTML = `${extra}<button class="btn primary big" data-act="nextQ">${Q.en ? (last ? 'Result ›' : 'Next ›') : (last ? T.result : T.next)}</button>`;

    // po správnej odpovedi sa pokračuje samo, keď hlas dočíta (najneskôr o 5 s)
    const startedAt = Date.now();
    const advance = () => {
      if (!ok || R.i !== qIndex || current().name !== 'play' || current().params.round !== R) return;
      const wait = Math.max(0, 1100 - (Date.now() - startedAt));
      clearTimeout(R.autoTimer);
      R.autoTimer = setTimeout(() => {
        const cur = current();
        if (cur.name === 'play' && cur.params.round === R && R.i === qIndex) nextQuestion();
      }, wait + 500);
    };
    setTimeout(() => {
      const spoke = speakSeq(speech, advance);
      if (ok) { clearTimeout(R.fallback); R.fallback = setTimeout(advance, spoke ? 5000 : 0); }
    }, 150);
  }

  function nextQuestion() {
    const cur = current();
    if (cur.name !== 'play') return;
    const R = cur.params.round;
    clearTimeout(R.autoTimer); clearTimeout(R.fallback);
    if (R.i + 1 < R.questions.length) {
      R.i++; R.locked = false; render();
      return;
    }
    const st = starsFor(R.correct);
    const k = key(R.subj, S.grade, R.topicId);
    const before = unlockedChapters();
    if (st > (S.stars[k] || 0)) S.stars[k] = st;
    save();
    const afterCh = unlockedChapters();
    const newChapter = afterCh > before ? theme().story[afterCh - 1].title : null;
    const list = topicsOf(R.subj, S.grade);
    const ix = list.findIndex((x) => x.id === R.topicId);
    replace('result', { round: R, newChapter, nextTopic: list[ix + 1] || null });
  }

  function startRound(subj, topicId, viaReplace) {
    const round = buildRound(subj, topicId);
    if (viaReplace) replace('play', { round }); else go('play', { round });
  }

  function confetti() {
    const box = document.createElement('div');
    box.className = 'confetti';
    const icons = [theme().icon, '⭐', '🎉', '✨'];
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
      S.name = document.getElementById('nameInput').value.trim(); save();
      replace('themes');
    },
    renameSave() { S.name = document.getElementById('nameInput').value.trim(); save(); back(); },
    setLang(el) {
      const prev = S.lang;
      S.lang = el.dataset.v;
      // učivo sa pri prvom nastavení prispôsobí jazyku (neskôr sa dá zmeniť samostatne)
      if (!S.theme && prev !== S.lang) S.curr = S.lang === 'sk' ? 'sk' : 'cz';
      save(); applyTheme(); render();
    },
    setCurr(el) { S.curr = el.dataset.v; save(); render(); },
    setEnAll(el) { S.enAll = el.dataset.v === '1'; save(); render(); },
    pickTheme(el) {
      const first = !S.theme;
      S.theme = el.dataset.id; save(); applyTheme();
      if (first) { stack = [{ name: 'home', params: {} }]; render(); } else back();
    },
    themes() { go('themes'); },
    grade(el) { S.grade = Number(el.dataset.g); save(); render(); },
    subject(el) { go('topics', { subj: el.dataset.id }); },
    play(el) { startRound(current().params.subj, el.dataset.id); },
    answer(el) { answer(Number(el.dataset.i)); },
    nextQ: nextQuestion,
    speak() { const R = current().params.round; const Q = R.questions[R.i]; speakSeq(Q.speak && R.locked ? [['en', Q.speak]] : questionSpeech(Q, R.subj)); },
    sayBubble(el) { speakSeq([[S.lang, el.textContent]]); },
    sayChapter(el) { const c = theme().story[Number(el.dataset.i)]; speakSeq([[S.lang, c.title + '. ' + c.text]]); },
    quit() {
      const R = current().params.round;
      if (R.i === 0 || confirm(t().confirmQuit)) { clearTimeout(R.autoTimer); clearTimeout(R.fallback); back(); }
    },
    again() { const R = current().params.round; startRound(R.subj, R.topicId, true); },
    next() { const p = current().params; startRound(p.round.subj, p.nextTopic.id, true); },
    home() { stack = [{ name: 'home', params: {} }]; render(); },
    story() { go('story'); },
    settings() { go('settings'); },
    toggleSound(el) { S.sound = el.checked; save(); if (S.sound) beep('ok'); },
    toggleVoice(el) { S.voice = el.checked; save(); if (S.voice) ACTIONS.testVoice(); },
    toggleEnAll(el) { S.enAll = el.checked; save(); },
    testVoice() { speakSeq([[S.lang, t().voiceTest], ['en', 'Hello! I can speak English too.']]); },
    reset() {
      if (!confirm(t().confirmReset)) return;
      S = Object.assign({}, defaults, { name: S.name, theme: S.theme, lang: S.lang, curr: S.curr }); save(); ACTIONS.home();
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
    if (e.key === 'Enter' && e.target.id === 'nameInput') ACTIONS[current().name === 'welcome' ? 'saveName' : 'renameSave']();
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
  M.app = { buildRound, state: () => S, current, speechify, questionSpeech };
})();
