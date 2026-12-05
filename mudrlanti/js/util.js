/* Mudrlanti – pomocné funkcie spoločné pre všetok obsah */
window.M = window.M || {};

M.U = {
  /** Náhodné celé číslo od a po b (vrátane). */
  r(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; },

  /** Náhodný prvok poľa. */
  pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; },

  /** Zamiešaná kópia poľa. */
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  /** n rôznych náhodných prvkov poľa. */
  sample(arr, n) { return M.U.shuffle(arr).slice(0, n); },

  /** Desatinné číslo po slovensky (čiarka, bez zbytočných núl). */
  dec(x, d = 2) { return String(Number(x.toFixed(d))).replace('.', ','); },

  /** Pekné zobrazenie čísla s medzerami po tisícoch (12 345). */
  num(x) {
    const s = String(x);
    if (Math.abs(x) < 10000) return s.replace('.', ',');
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  },

  /**
   * Zostaví otázku s výberom odpovedí.
   * @param {string} text   znenie otázky
   * @param {*} answer      správna odpoveď
   * @param {Array} wrongs  nesprávne odpovede (použijú sa max. 3 rôzne)
   * @param {object} extra  ďalšie vlastnosti (speak, hint, big…)
   */
  q(text, answer, wrongs, extra) {
    const ans = String(answer);
    const opts = [];
    for (const w of wrongs) {
      const s = String(w);
      if (s !== ans && !opts.includes(s)) opts.push(s);
      if (opts.length === 3) break;
    }
    return Object.assign({ q: text, answer: ans, options: M.U.shuffle([ans, ...opts]) }, extra || {});
  },

  /**
   * Číselná otázka – nesprávne odpovede sa dopočítajú posunom od výsledku.
   * opts: { deltas, min, fmt, unit, extra }
   */
  numQ(text, ans, opts = {}) {
    const deltas = opts.deltas || [1, -1, 2, -2, 10, -10];
    const min = opts.min === undefined ? 0 : opts.min;
    const fmt = opts.fmt || M.U.num;
    const unit = opts.unit ? ' ' + opts.unit : '';
    const right = fmt(ans) + unit;
    const wrongs = [];
    for (const d of M.U.shuffle(deltas)) {
      const v = ans + d;
      if (v < min) continue;
      const s = fmt(v) + unit;
      if (s !== right && !wrongs.includes(s)) wrongs.push(s);
    }
    let guard = 0;
    while (wrongs.length < 3 && guard++ < 50) {
      const v = ans + M.U.r(-12, 12) * (deltas[0] || 1);
      const s = fmt(v) + unit;
      if (v >= min && s !== right && !wrongs.includes(s)) wrongs.push(s);
    }
    return M.U.q(text, right, wrongs, opts.extra);
  },

  /** Najväčší spoločný deliteľ. */
  gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; },

  /** Zápis zlomku. */
  frac(a, b) { return a + '/' + b; },

  /** Zátvorky okolo záporného čísla: (−3). */
  sgn(x) { return x < 0 ? '(−' + Math.abs(x) + ')' : String(x); },

  /** Mínus ako typografické znamienko. */
  minus(x) { return x < 0 ? '−' + Math.abs(x) : String(x); },

  /** Otázka z banky – vyberie náhodnú položku a zavolá na ňu builder. */
  fromBank(bank, build) { return () => build(M.U.pick(bank)); },

  /**
   * Kontext generovania otázok.
   * lang  – jazyk rozhrania a zadania ('cs' | 'sk')
   * enAll – angličtina celá po anglicky
   * T(sk, cs) – vráti text v aktuálnom jazyku
   */
  ctx(lang = 'cs', enAll = false) {
    return { lang, enAll, T: (sk, cs) => (lang === 'cs' ? cs : sk) };
  },

  /** Názov v jazyku: buď reťazec, alebo pole [sk, cs]. */
  tr(name, lang) { return Array.isArray(name) ? name[lang === 'cs' ? 1 : 0] : name; },
};
