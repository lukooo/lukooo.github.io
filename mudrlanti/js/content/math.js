/* Mudrlanti – Matematika 1. – 9. ročník (generované príklady) */
(function () {
  const { r, pick, q, numQ, dec, num, gcd, sgn, minus, shuffle } = M.U;

  // ---------- 1. ročník ----------
  const g1 = [
    {
      id: 'pocitaj', name: 'Počítame predmety', icon: '🍎',
      gen() {
        const n = r(1, 10);
        const e = pick(['🍎', '🐥', '⭐', '🎈', '🐟', '🌷', '🚗']);
        return numQ('Koľko ich je?', n, { deltas: [1, -1, 2, -2], min: 1, extra: { big: e.repeat(n) } });
      },
    },
    {
      id: 'scit10', name: 'Sčítanie do 10', icon: '➕',
      gen() { const a = r(0, 10), b = r(0, 10 - a); return numQ(`${a} + ${b} = ?`, a + b, { deltas: [1, -1, 2, -2] }); },
    },
    {
      id: 'odcit10', name: 'Odčítanie do 10', icon: '➖',
      gen() { const a = r(1, 10), b = r(0, a); return numQ(`${a} − ${b} = ?`, a - b, { deltas: [1, -1, 2, -2] }); },
    },
    {
      id: 'do20', name: 'Počítame do 20', icon: '🔟',
      gen() {
        if (Math.random() < 0.5) { const a = r(5, 15), b = r(1, 20 - a); return numQ(`${a} + ${b} = ?`, a + b, { deltas: [1, -1, 2, -2] }); }
        const a = r(11, 20), b = r(1, a - 1); return numQ(`${a} − ${b} = ?`, a - b, { deltas: [1, -1, 2, -2] });
      },
    },
    {
      id: 'porovnaj', name: 'Väčšie, menšie, rovné', icon: '⚖️',
      gen() {
        const a = r(0, 20), b = Math.random() < 0.2 ? a : r(0, 20);
        const ans = a > b ? '>' : a < b ? '<' : '=';
        return q(`Ktoré znamienko patrí medzi čísla?\n${a}  ?  ${b}`, ans, ['<', '>', '='].filter((x) => x !== ans));
      },
    },
  ];

  // ---------- 2. ročník ----------
  const g2 = [
    {
      id: 'scit100', name: 'Sčítanie do 100', icon: '➕',
      gen() { const a = r(10, 89), b = r(1, 100 - a); return numQ(`${a} + ${b} = ?`, a + b, { deltas: [1, -1, 10, -10, 2] }); },
    },
    {
      id: 'odcit100', name: 'Odčítanie do 100', icon: '➖',
      gen() { const a = r(20, 100), b = r(1, a - 1); return numQ(`${a} − ${b} = ?`, a - b, { deltas: [1, -1, 10, -10, 2] }); },
    },
    {
      id: 'desiatky', name: 'Desiatky a jednotky', icon: '🧱',
      gen() {
        const d = r(1, 9), j = r(0, 9), n = d * 10 + j;
        if (Math.random() < 0.5) return q(`Koľko desiatok má číslo ${n}?`, d, [j, n, d + 1, d - 1 || 10].filter((x) => x !== d));
        return numQ(`Aké číslo má ${d} desiatok a ${j} jednotiek?`, n, { deltas: [1, -1, 10, -10], extra: {} });
      },
    },
    {
      id: 'nasob25', name: 'Násobíme 2, 3, 4, 5', icon: '✖️',
      gen() { const a = r(2, 5), b = r(1, 10); return numQ(`${a} · ${b} = ?`, a * b, { deltas: [a, -a, 1, -1, 2] }); },
    },
    {
      id: 'slovne2', name: 'Slovné úlohy', icon: '📖',
      gen() {
        const t = pick([
          () => { const a = r(5, 40), b = r(3, 30); return [`Ema mala ${a} nálepiek a dostala ešte ${b}. Koľko ich má teraz?`, a + b]; },
          () => { const a = r(30, 90), b = r(5, 25); return [`V autobuse sedelo ${a} ľudí. Na zastávke ich ${b} vystúpilo. Koľko ich zostalo?`, a - b]; },
          () => { const a = r(2, 5), b = r(2, 10); return [`V ${b} krabiciach je po ${a} koláčoch. Koľko je spolu koláčov?`, a * b]; },
        ])();
        return numQ(t[0], t[1], { deltas: [1, -1, 10, -10, 2] });
      },
    },
  ];

  // ---------- 3. ročník ----------
  const g3 = [
    {
      id: 'nasobilka', name: 'Malá násobilka', icon: '✖️',
      gen() { const a = r(2, 10), b = r(2, 10); return numQ(`${a} · ${b} = ?`, a * b, { deltas: [a, -a, b, -b, 1, -1] }); },
    },
    {
      id: 'delenie', name: 'Delenie', icon: '➗',
      gen() { const b = r(2, 10), c = r(1, 10); return numQ(`${b * c} : ${b} = ?`, c, { deltas: [1, -1, 2, -2], min: 1 }); },
    },
    {
      id: 'do1000', name: 'Počítame do 1 000', icon: '💯',
      gen() {
        if (Math.random() < 0.5) { const a = r(100, 800), b = r(10, 1000 - a); return numQ(`${a} + ${b} = ?`, a + b, { deltas: [10, -10, 100, -100, 1] }); }
        const a = r(200, 1000), b = r(10, a - 50); return numQ(`${a} − ${b} = ?`, a - b, { deltas: [10, -10, 100, -100, 1] });
      },
    },
    {
      id: 'zaokruhli', name: 'Zaokrúhľovanie na desiatky', icon: '🎯',
      gen() {
        const n = r(11, 989); if (n % 10 === 0) return this.gen();
        const ans = Math.round(n / 10) * 10, other = ans === Math.floor(n / 10) * 10 ? ans + 10 : ans - 10;
        return q(`Zaokrúhli číslo ${n} na desiatky.`, ans, [other, Math.round(n / 100) * 100 === ans ? ans + 100 : Math.round(n / 100) * 100, n + (10 - (n % 10)) + 10]);
      },
    },
    {
      id: 'slovne3', name: 'Slovné úlohy', icon: '📖',
      gen() {
        const t = pick([
          () => { const a = r(3, 9), b = r(3, 9); return [`Jeden lístok do kina stojí ${a} €. Koľko zaplatí ${b} detí?`, a * b, '€']; },
          () => { const b = r(2, 9), c = r(2, 9); return [`${b * c} cukríkov rozdelíme medzi ${b} detí rovnakým dielom. Koľko dostane každé?`, c, '']; },
          () => { const a = r(120, 500), b = r(50, 300); return [`Knižnica mala ${a} kníh. Kúpili ďalších ${b}. Koľko kníh má teraz?`, a + b, '']; },
        ])();
        return numQ(t[0], t[1], { deltas: [1, -1, 2, -2, 10], min: 1, unit: t[2] });
      },
    },
  ];

  // ---------- 4. ročník ----------
  const g4 = [
    {
      id: 'pisomne', name: 'Písomné násobenie', icon: '📝',
      gen() { const a = r(102, 999), b = r(2, 9); return numQ(`${a} · ${b} = ?`, a * b, { deltas: [b, -b, 10, -10, 100, -100] }); },
    },
    {
      id: 'zvysok', name: 'Delenie so zvyškom', icon: '➗',
      gen() {
        const b = r(3, 9), c = r(2, 9), z = r(1, b - 1), a = b * c + z;
        const f = (x, y) => `${x} zv. ${y}`;
        return q(`${a} : ${b} = ?`, f(c, z), [f(c, z + 1 < b ? z + 1 : z - 1), f(c + 1, z), f(c - 1, z + b), f(c, 0)]);
      },
    },
    {
      id: 'do10000', name: 'Čísla do 10 000', icon: '🔢',
      gen() {
        if (Math.random() < 0.5) { const a = r(1000, 7000), b = r(100, 2999); return numQ(`${num(a)} + ${num(b)} = ?`, a + b, { deltas: [100, -100, 1000, -1000, 10] }); }
        const a = r(3000, 9999), b = r(100, 2999); return numQ(`${num(a)} − ${num(b)} = ?`, a - b, { deltas: [100, -100, 1000, -1000, 10] });
      },
    },
    {
      id: 'jednotky', name: 'Jednotky dĺžky, hmotnosti a času', icon: '📏',
      gen() {
        const t = pick([
          ['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['dm', 'cm', 10], ['h', 'min', 60], ['min', 's', 60], ['l', 'dl', 10], ['m', 'mm', 1000],
        ]);
        const n = r(2, 9);
        return q(`${n} ${t[0]} = ? ${t[1]}`, num(n * t[2]), [num(n * t[2] * 10), num(n * t[2] / 10), num(n * 100 === n * t[2] ? n * 1000 : n * 100), num(n * 60 === n * t[2] ? n * 100 : n * 60)]);
      },
    },
    {
      id: 'obvod', name: 'Obvod štvorca a obdĺžnika', icon: '⬜',
      gen() {
        if (Math.random() < 0.5) { const a = r(2, 15); return numQ(`Štvorec má stranu ${a} cm. Aký má obvod?`, 4 * a, { deltas: [-a, a, 2, -2, -2 * a], unit: 'cm', min: 1 }); }
        const a = r(3, 15), b = r(2, a - 1);
        return q(`Obdĺžnik má strany ${a} cm a ${b} cm. Aký má obvod?`, `${2 * (a + b)} cm`, [`${a + b} cm`, `${a * b} cm`, `${2 * (a + b) + 2} cm`]);
      },
    },
  ];

  // ---------- 5. ročník ----------
  const g5 = [
    {
      id: 'desatinne', name: 'Sčítanie desatinných čísel', icon: '🔸',
      gen() {
        const a = r(11, 99) / 10, b = r(11, 99) / 10, plus = Math.random() < 0.6;
        const [x, y] = plus ? [a, b] : [Math.max(a, b), Math.min(a, b)];
        const ans = plus ? x + y : x - y;
        return numQ(`${dec(x)} ${plus ? '+' : '−'} ${dec(y)} = ?`, ans, { deltas: [0.1, -0.1, 1, -1, 0.2], fmt: (v) => dec(v, 1) });
      },
    },
    {
      id: 'delitelnost', name: 'Deliteľnosť', icon: '🧩',
      gen() {
        const d = pick([2, 3, 4, 5, 9, 10]);
        const good = d * r(3, 40);
        const bad = new Set();
        while (bad.size < 3) { const x = r(10, 400); if (x % d !== 0) bad.add(x); }
        return q(`Ktoré číslo je deliteľné ${d}?`, good, [...bad]);
      },
    },
    {
      id: 'obsah', name: 'Obsah obdĺžnika a štvorca', icon: '🟩',
      gen() {
        const a = r(2, 12), b = Math.random() < 0.3 ? a : r(2, 12);
        const s = a === b ? `Štvorec má stranu ${a} cm.` : `Obdĺžnik má strany ${a} cm a ${b} cm.`;
        return q(`${s} Aký má obsah?`, `${a * b} cm²`, [`${2 * (a + b)} cm²`, `${a * b + a} cm²`, `${a + b} cm²`, `${a * b - b} cm²`]);
      },
    },
    {
      id: 'velke', name: 'Zaokrúhľovanie veľkých čísel', icon: '🎯',
      gen() {
        const n = r(10001, 98999), place = pick([[100, 'stovky'], [1000, 'tisícky']]);
        const ans = Math.round(n / place[0]) * place[0];
        if (ans === n) return this.gen();
        const other = ans > n ? ans - place[0] : ans + place[0];
        return q(`Zaokrúhli ${num(n)} na ${place[1]}.`, num(ans), [num(other), num(Math.round(n / 10) * 10), num(ans + place[0] * 10)]);
      },
    },
    {
      id: 'poradie', name: 'Poradie počtových výkonov', icon: '🧠',
      gen() {
        const a = r(2, 20), b = r(2, 9), c = r(2, 9);
        if (Math.random() < 0.5) return numQ(`${a} + ${b} · ${c} = ?`, a + b * c, { deltas: [(a + b) * c - (a + b * c), 1, -1, b, -c] });
        const x = r(2, 9), y = r(1, 9);
        return numQ(`(${a} + ${y}) · ${x} = ?`, (a + y) * x, { deltas: [a + y * x - (a + y) * x, x, -x, 1] });
      },
    },
  ];

  // ---------- 6. ročník ----------
  const g6 = [
    {
      id: 'zlomky', name: 'Sčítanie zlomkov', icon: '🍕',
      gen() {
        const n = r(3, 12), a = r(1, n - 2), b = r(1, n - a - 1);
        return q(`${a}/${n} + ${b}/${n} = ?`, `${a + b}/${n}`, [`${a + b}/${2 * n}`, `${a + b + 1}/${n}`, `${a * b}/${n}`, `${Math.abs(a - b) || a + b - 1}/${n}`]);
      },
    },
    {
      id: 'kratenie', name: 'Krátenie zlomkov', icon: '✂️',
      gen() {
        let a, b;
        do { b = r(2, 9); a = r(1, b - 1); } while (gcd(a, b) !== 1);
        const k = r(2, 6);
        return q(`Skráť zlomok ${a * k}/${b * k} na základný tvar.`, `${a}/${b}`, [`${b}/${a}`, `${a + 1}/${b}`, `${a * k}/${b}`, `${a}/${b + 1}`]);
      },
    },
    {
      id: 'desnas', name: 'Násobenie desatinných čísel', icon: '🔸',
      gen() {
        const a = r(11, 95) / 10, b = r(2, 9);
        return numQ(`${dec(a)} · ${b} = ?`, a * b, { deltas: [a * 9, 0.1, -0.1, b / 10, a], fmt: (v) => dec(v, 2) });
      },
    },
    {
      id: 'uhly', name: 'Uhly v trojuholníku', icon: '📐',
      gen() {
        const a = r(25, 90), b = r(20, 160 - a);
        return numQ(`V trojuholníku majú dva uhly ${a}° a ${b}°. Aký veľký je tretí uhol?`, 180 - a - b, { deltas: [10, -10, 90 - (180 - a - b) + 90, 5, -5], unit: '°', min: 1, fmt: String });
      },
    },
    {
      id: 'kombinatorika', name: 'Koľko možností?', icon: '🎲',
      gen() {
        const t = pick([
          () => { const a = r(2, 5), b = r(2, 5); return [`Máš ${a} tričká a ${b} nohavice. Koľkými spôsobmi sa môžeš obliecť?`, a * b]; },
          () => { const n = r(3, 4); return [`Koľkými spôsobmi sa môže ${n} detí postaviť do radu?`, n === 3 ? 6 : 24]; },
        ])();
        return numQ(t[0], t[1], { deltas: [1, -1, 2, -2, 4], min: 1 });
      },
    },
  ];

  // ---------- 7. ročník ----------
  const g7 = [
    {
      id: 'percenta', name: 'Percentá', icon: '💯',
      gen() {
        const p = pick([10, 20, 25, 50, 5, 75, 30, 40]);
        const base = pick([20, 40, 60, 80, 100, 120, 200, 240, 300, 400, 500, 800]);
        const ans = (p * base) / 100;
        return numQ(`Koľko je ${p} % z ${base}?`, ans, { deltas: [base / 10, -base / 10, 5, -5, ans], fmt: (v) => dec(v, 2) });
      },
    },
    {
      id: 'cele', name: 'Celé čísla', icon: '🌡️',
      gen() {
        const a = r(-12, 12), b = r(-12, 12);
        const t = pick([
          [`${minus(a)} + ${sgn(b)} = ?`, a + b],
          [`${minus(a)} − ${sgn(b)} = ?`, a - b],
          [`${sgn(a)} · ${sgn(b)} = ?`, a * b],
        ]);
        return numQ(t[0], t[1], { deltas: [-2 * t[1] || 2, 1, -1, 2, -2], min: -1000, fmt: minus });
      },
    },
    {
      id: 'pomer', name: 'Pomer', icon: '⚖️',
      gen() {
        const a = r(1, 5), b = r(a + 1, 7), k = r(2, 12), total = (a + b) * k;
        return numQ(`Rozdeľ ${total} v pomere ${a} : ${b}. Aká veľká je väčšia časť?`, b * k, { deltas: [-(b - a) * k, k, -k, total / 2 - b * k || 1], min: 1 });
      },
    },
    {
      id: 'umernost', name: 'Priama úmernosť', icon: '📈',
      gen() {
        const item = pick(['zošity', 'perá', 'rožky', 'jablká', 'lístky']);
        const price = r(2, 9), x = r(2, 6), y = r(3, 12);
        if (x === y) return this.gen();
        return numQ(`Za ${x} ${item} zaplatíme ${x * price} €. Koľko zaplatíme za ${y}?`, y * price, { deltas: [price, -price, x, -x], unit: '€', min: 1 });
      },
    },
    {
      id: 'zlomky7', name: 'Zlomky a desatinné čísla', icon: '🍰',
      gen() {
        const t = pick([['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/5', '0,2'], ['2/5', '0,4'], ['1/10', '0,1'], ['3/10', '0,3'], ['1/8', '0,125'], ['4/5', '0,8']]);
        const all = ['0,5', '0,25', '0,75', '0,2', '0,4', '0,1', '0,3', '0,125', '0,8', '1,2', '0,12'];
        return q(`Ktoré desatinné číslo sa rovná zlomku ${t[0]}?`, t[1], shuffle(all));
      },
    },
  ];

  // ---------- 8. ročník ----------
  const g8 = [
    {
      id: 'mocniny', name: 'Mocniny', icon: '²',
      gen() {
        if (Math.random() < 0.65) { const a = r(2, 20); return numQ(`${a}² = ?`, a * a, { deltas: [a, -a, 2 * a - a * a + a * 2, 1, 2 * a + 1] , min: 1 }); }
        const a = r(2, 6); return numQ(`${a}³ = ?`, a ** 3, { deltas: [-(a ** 3) + 3 * a, a * a, -a * a, a], min: 1 });
      },
    },
    {
      id: 'odmocniny', name: 'Druhá odmocnina', icon: '√',
      gen() { const a = r(2, 20); return numQ(`√${a * a} = ?`, a, { deltas: [1, -1, 2, a], min: 1 }); },
    },
    {
      id: 'pytagoras', name: 'Pytagorova veta', icon: '📐',
      gen() {
        const [x, y, z] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
        const k = x === 3 ? r(1, 5) : 1;
        if (Math.random() < 0.6) return numQ(`Pravouhlý trojuholník má odvesny ${x * k} cm a ${y * k} cm. Aká dlhá je prepona?`, z * k, { deltas: [k, -k, (x + y) * k - z * k, 2 * k], unit: 'cm', min: 1 });
        return numQ(`Prepona má ${z * k} cm a jedna odvesna ${x * k} cm. Aká dlhá je druhá odvesna?`, y * k, { deltas: [k, -k, (z - x) * k - y * k || 2 * k, 2 * k], unit: 'cm', min: 1 });
      },
    },
    {
      id: 'rovnice', name: 'Lineárne rovnice', icon: '🟰',
      gen() {
        const a = r(2, 9), x = r(-6, 12), b = r(-15, 20);
        const c = a * x + b;
        const bs = b < 0 ? ` − ${-b}` : b === 0 ? '' : ` + ${b}`;
        return numQ(`Vyrieš rovnicu: ${a}x${bs} = ${minus(c)}\nx = ?`, x, { deltas: [1, -1, -2 * x || 3, 2], min: -1000, fmt: minus });
      },
    },
    {
      id: 'vyrazy', name: 'Hodnota výrazu', icon: '🔤',
      gen() {
        const x = r(-4, 5), a = r(2, 5), b = r(1, 10);
        const t = pick([
          [`2x + ${b}`, 2 * x + b], [`x² − ${b}`, x * x - b], [`${a}(x + 1)`, a * (x + 1)], [`${a}x − ${b}`, a * x - b],
        ]);
        return numQ(`Vypočítaj hodnotu výrazu ${t[0]} pre x = ${minus(x)}.`, t[1], { deltas: [1, -1, 2, -2, 2 * b], min: -1000, fmt: minus });
      },
    },
  ];

  // ---------- 9. ročník ----------
  const g9 = [
    {
      id: 'funkcia', name: 'Lineárna funkcia', icon: '📉',
      gen() {
        const a = r(-4, 5) || 2, b = r(-8, 8), x = r(-3, 6);
        const bs = b < 0 ? ` − ${-b}` : b === 0 ? '' : ` + ${b}`;
        return numQ(`Funkcia f(x) = ${a === 1 ? '' : a === -1 ? '−' : minus(a)}x${bs}. Aká je hodnota f(${minus(x)})?`, a * x + b, { deltas: [a, -a, 1, -1, -2 * b || 3], min: -1000, fmt: minus });
      },
    },
    {
      id: 'sustavy', name: 'Sústavy rovníc', icon: '🧮',
      gen() {
        const x = r(1, 12), y = r(1, 12);
        const ask = Math.random() < 0.5 ? 'x' : 'y';
        return numQ(`x + y = ${x + y}\nx − y = ${minus(x - y)}\n${ask} = ?`, ask === 'x' ? x : y, { deltas: [1, -1, 2, (ask === 'x' ? y - x : x - y) || 3], min: -1000, fmt: minus });
      },
    },
    {
      id: 'priemer', name: 'Aritmetický priemer', icon: '📊',
      gen() {
        const n = r(3, 5), avg = r(3, 15);
        const vals = []; let sum = 0;
        for (let i = 0; i < n - 1; i++) { const v = avg + r(-3, 3); vals.push(v); sum += v; }
        const last = avg * n - sum; if (last < 0) return this.gen();
        vals.push(last);
        return numQ(`Aký je aritmetický priemer čísel ${shuffle(vals).join(', ')}?`, avg, { deltas: [1, -1, 2, avg * n - avg], min: 0 });
      },
    },
    {
      id: 'objem', name: 'Objem telies', icon: '🧊',
      gen() {
        const t = pick([
          () => { const a = r(2, 9); return [`Aký objem má kocka s hranou ${a} cm?`, `${a ** 3} cm³`, [`${a * a} cm³`, `${6 * a * a} cm³`, `${3 * a} cm³`]]; },
          () => { const a = r(2, 9), b = r(2, 9), c = r(2, 9); return [`Aký objem má kváder ${a} cm × ${b} cm × ${c} cm?`, `${a * b * c} cm³`, [`${a + b + c} cm³`, `${2 * (a * b + b * c + a * c)} cm³`, `${a * b * c + a * b} cm³`]]; },
          () => { const rr = r(2, 6), v = r(2, 10); return [`Aký objem má valec s polomerom podstavy ${rr} cm a výškou ${v} cm?`, `${rr * rr * v}π cm³`, [`${2 * rr * v}π cm³`, `${rr * v}π cm³`, `${4 * rr * rr * v}π cm³`]]; },
        ])();
        return q(t[0], t[1], t[2]);
      },
    },
    {
      id: 'zlavy', name: 'Percentá v živote', icon: '🏷️',
      gen() {
        const price = pick([40, 60, 80, 120, 150, 200, 240, 300]), p = pick([10, 20, 25, 50, 30]);
        const t = pick([
          [`Bunda stála ${price} €. Zľavnili ju o ${p} %. Koľko stojí teraz?`, price - (price * p) / 100],
          [`Do banky vložíme ${price} € s úrokom ${p} % ročne. Koľko budeme mať po roku?`, price + (price * p) / 100],
        ]);
        return numQ(t[0], t[1], { deltas: [(price * p) / 50, -(price * p) / 50, (price * p) / 100, 10, -10], unit: '€', fmt: (v) => dec(v, 2) });
      },
    },
  ];

  M.SUBJECTS = M.SUBJECTS || {};
  M.SUBJECTS.math = {
    id: 'math', name: 'Matematika', icon: '🔢', color: '#2563eb',
    grades: { 1: g1, 2: g2, 3: g3, 4: g4, 5: g5, 6: g6, 7: g7, 8: g8, 9: g9 },
  };
})();
