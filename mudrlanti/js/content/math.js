/* Mudrlanti – Matematika 1. – 9. ročník (generované príklady, česky aj slovensky)
 * Každý generátor dostane kontext c: c.T(sk, cs) vráti text v jazyku hry.
 */
(function () {
  const { r, pick, q, numQ, dec, num, gcd, sgn, minus, shuffle } = M.U;
  const D = M.U.ctx('cs');
  const cur = (c) => c.T('€', 'Kč');
  const money = (c, x) => (c.lang === 'cs' ? x * 10 : x); // v korunách sú ceny vyššie

  // ---------- 1. ročník ----------
  const g1 = [
    {
      id: 'pocitaj', name: ['Počítame predmety', 'Počítáme předměty'], icon: '🍎',
      gen(c = D) {
        const n = r(1, 10);
        const e = pick(['🍎', '🐥', '⭐', '🎈', '🐟', '🌷', '🚗']);
        return numQ(c.T('Koľko ich je?', 'Kolik jich je?'), n, { deltas: [1, -1, 2, -2], min: 1, extra: { big: e.repeat(n) } });
      },
    },
    {
      id: 'scit10', name: ['Sčítanie do 10', 'Sčítání do 10'], icon: '➕',
      gen() { const a = r(0, 10), b = r(0, 10 - a); return numQ(`${a} + ${b} = ?`, a + b, { deltas: [1, -1, 2, -2] }); },
    },
    {
      id: 'odcit10', name: ['Odčítanie do 10', 'Odčítání do 10'], icon: '➖',
      gen() { const a = r(1, 10), b = r(0, a); return numQ(`${a} − ${b} = ?`, a - b, { deltas: [1, -1, 2, -2] }); },
    },
    {
      id: 'do20', name: ['Počítame do 20', 'Počítáme do 20'], icon: '🔟',
      gen() {
        if (Math.random() < 0.5) { const a = r(5, 15), b = r(1, 20 - a); return numQ(`${a} + ${b} = ?`, a + b, { deltas: [1, -1, 2, -2] }); }
        const a = r(11, 20), b = r(1, a - 1); return numQ(`${a} − ${b} = ?`, a - b, { deltas: [1, -1, 2, -2] });
      },
    },
    {
      id: 'porovnaj', name: ['Väčšie, menšie, rovné', 'Větší, menší, rovno'], icon: '⚖️',
      gen(c = D) {
        const a = r(0, 20), b = Math.random() < 0.2 ? a : r(0, 20);
        const ans = a > b ? '>' : a < b ? '<' : '=';
        return q(c.T('Ktoré znamienko patrí medzi čísla?', 'Které znaménko patří mezi čísla?'), ans, ['<', '>', '='].filter((x) => x !== ans),
          { big: `${a}  ?  ${b}`, say: [[c.lang, c.T(`Ktoré znamienko patrí medzi čísla ${a} a ${b}?`, `Které znaménko patří mezi čísla ${a} a ${b}?`)]] });
      },
    },
  ];

  // ---------- 2. ročník ----------
  const g2 = [
    {
      id: 'scit100', name: ['Sčítanie do 100', 'Sčítání do 100'], icon: '➕',
      gen() { const a = r(10, 89), b = r(1, 100 - a); return numQ(`${a} + ${b} = ?`, a + b, { deltas: [1, -1, 10, -10, 2] }); },
    },
    {
      id: 'odcit100', name: ['Odčítanie do 100', 'Odčítání do 100'], icon: '➖',
      gen() { const a = r(20, 100), b = r(1, a - 1); return numQ(`${a} − ${b} = ?`, a - b, { deltas: [1, -1, 10, -10, 2] }); },
    },
    {
      id: 'desiatky', name: ['Desiatky a jednotky', 'Desítky a jednotky'], icon: '🧱',
      gen(c = D) {
        const d = r(1, 9), j = r(0, 9), n = d * 10 + j;
        if (Math.random() < 0.5) return q(c.T(`Koľko desiatok má číslo ${n}?`, `Kolik desítek má číslo ${n}?`), d, [j, n, d + 1, d - 1 || 10].filter((x) => x !== d));
        return numQ(c.T(`Aké číslo má ${d} desiatok a ${j} jednotiek?`, `Jaké číslo má ${d} desítek a ${j} jednotek?`), n, { deltas: [1, -1, 10, -10] });
      },
    },
    {
      id: 'nasob25', name: ['Násobíme 2, 3, 4, 5', 'Násobíme 2, 3, 4, 5'], icon: '✖️',
      gen() { const a = r(2, 5), b = r(1, 10); return numQ(`${a} · ${b} = ?`, a * b, { deltas: [a, -a, 1, -1, 2] }); },
    },
    {
      id: 'slovne2', name: ['Slovné úlohy', 'Slovní úlohy'], icon: '📖',
      gen(c = D) {
        const t = pick([
          () => { const a = r(5, 40), b = r(3, 30); return [c.T(`Ema mala ${a} nálepiek a dostala ešte ${b}. Koľko ich má teraz?`, `Ema měla ${a} samolepek a dostala ještě ${b}. Kolik jich má teď?`), a + b]; },
          () => { const a = r(30, 90), b = r(5, 25); return [c.T(`V autobuse sedelo ${a} ľudí. Na zastávke ich ${b} vystúpilo. Koľko ich zostalo?`, `V autobuse sedělo ${a} lidí. Na zastávce jich ${b} vystoupilo. Kolik jich zůstalo?`), a - b]; },
          () => { const a = r(2, 5), b = r(2, 10); return [c.T(`V ${b} krabiciach je po ${a} koláčoch. Koľko je spolu koláčov?`, `V ${b} krabicích je po ${a} koláčích. Kolik je koláčů dohromady?`), a * b]; },
        ])();
        return numQ(t[0], t[1], { deltas: [1, -1, 10, -10, 2] });
      },
    },
  ];

  // ---------- 3. ročník ----------
  const g3 = [
    {
      id: 'nasobilka', name: ['Malá násobilka', 'Malá násobilka'], icon: '✖️',
      gen() { const a = r(2, 10), b = r(2, 10); return numQ(`${a} · ${b} = ?`, a * b, { deltas: [a, -a, b, -b, 1, -1] }); },
    },
    {
      id: 'delenie', name: ['Delenie', 'Dělení'], icon: '➗',
      gen() { const b = r(2, 10), c = r(1, 10); return numQ(`${b * c} : ${b} = ?`, c, { deltas: [1, -1, 2, -2], min: 1 }); },
    },
    {
      id: 'do1000', name: ['Počítame do 1 000', 'Počítáme do 1 000'], icon: '💯',
      gen() {
        if (Math.random() < 0.5) { const a = r(100, 800), b = r(10, 1000 - a); return numQ(`${a} + ${b} = ?`, a + b, { deltas: [10, -10, 100, -100, 1] }); }
        const a = r(200, 1000), b = r(10, a - 50); return numQ(`${a} − ${b} = ?`, a - b, { deltas: [10, -10, 100, -100, 1] });
      },
    },
    {
      id: 'zaokruhli', name: ['Zaokrúhľovanie na desiatky', 'Zaokrouhlování na desítky'], icon: '🎯',
      gen(c = D) {
        let n; do { n = r(11, 989); } while (n % 10 === 0);
        const ans = Math.round(n / 10) * 10, other = ans === Math.floor(n / 10) * 10 ? ans + 10 : ans - 10;
        const hundred = Math.round(n / 100) * 100;
        return q(c.T(`Zaokrúhli číslo ${n} na desiatky.`, `Zaokrouhli číslo ${n} na desítky.`), ans, [other, hundred === ans ? ans + 100 : hundred, n + (10 - (n % 10)) + 10]);
      },
    },
    {
      id: 'slovne3', name: ['Slovné úlohy', 'Slovní úlohy'], icon: '📖',
      gen(c = D) {
        const t = pick([
          () => { const a = money(c, r(3, 9)), b = r(3, 9); return [c.T(`Jeden lístok do kina stojí ${a} €. Koľko zaplatí ${b} detí?`, `Jedna vstupenka do kina stojí ${a} Kč. Kolik zaplatí ${b} dětí?`), a * b, cur(c), a]; },
          () => { const b = r(2, 9), x = r(2, 9); return [c.T(`${b * x} cukríkov rozdelíme medzi ${b} detí rovnakým dielom. Koľko dostane každé?`, `${b * x} bonbonů rozdělíme mezi ${b} dětí stejným dílem. Kolik dostane každé?`), x, '', 1]; },
          () => { const a = r(120, 500), b = r(50, 300); return [c.T(`Knižnica mala ${a} kníh. Kúpili ďalších ${b}. Koľko kníh má teraz?`, `Knihovna měla ${a} knih. Koupili dalších ${b}. Kolik knih má teď?`), a + b, '', 10]; },
        ])();
        return numQ(t[0], t[1], { deltas: [t[3], -t[3], 1, -1, 2], min: 1, unit: t[2] });
      },
    },
  ];

  // ---------- 4. ročník ----------
  const g4 = [
    {
      id: 'pisomne', name: ['Písomné násobenie', 'Písemné násobení'], icon: '📝',
      gen() { const a = r(102, 999), b = r(2, 9); return numQ(`${a} · ${b} = ?`, a * b, { deltas: [b, -b, 10, -10, 100, -100] }); },
    },
    {
      id: 'zvysok', name: ['Delenie so zvyškom', 'Dělení se zbytkem'], icon: '➗',
      gen(c = D) {
        const b = r(3, 9), x = r(2, 9), z = r(1, b - 1), a = b * x + z;
        const f = (p, s) => `${p} ${c.T('zv.', 'zb.')} ${s}`;
        return q(`${a} : ${b} = ?`, f(x, z), [f(x, z + 1 < b ? z + 1 : z - 1), f(x + 1, z), f(x - 1, z + b), f(x, 0)],
          { say: [[c.lang, c.T(`Koľko je ${a} delené ${b}? Aký je zvyšok?`, `Kolik je ${a} děleno ${b}? Jaký je zbytek?`)]] });
      },
    },
    {
      id: 'do10000', name: ['Čísla do 10 000', 'Čísla do 10 000'], icon: '🔢',
      gen() {
        if (Math.random() < 0.5) { const a = r(1000, 7000), b = r(100, 2999); return numQ(`${num(a)} + ${num(b)} = ?`, a + b, { deltas: [100, -100, 1000, -1000, 10] }); }
        const a = r(3000, 9999), b = r(100, 2999); return numQ(`${num(a)} − ${num(b)} = ?`, a - b, { deltas: [100, -100, 1000, -1000, 10] });
      },
    },
    {
      id: 'jednotky', name: ['Jednotky dĺžky, hmotnosti a času', 'Jednotky délky, hmotnosti a času'], icon: '📏',
      gen() {
        const t = pick([['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['dm', 'cm', 10], ['h', 'min', 60], ['min', 's', 60], ['l', 'dl', 10], ['m', 'mm', 1000]]);
        const n = r(2, 9);
        return q(`${n} ${t[0]} = ? ${t[1]}`, num(n * t[2]), [num(n * t[2] * 10), num(n * t[2] / 10), num(n * 100 === n * t[2] ? n * 1000 : n * 100), num(n * 60 === n * t[2] ? n * 100 : n * 60)]);
      },
    },
    {
      id: 'obvod', name: ['Obvod štvorca a obdĺžnika', 'Obvod čtverce a obdélníku'], icon: '⬜',
      gen(c = D) {
        if (Math.random() < 0.5) { const a = r(2, 15); return numQ(c.T(`Štvorec má stranu ${a} cm. Aký má obvod?`, `Čtverec má stranu ${a} cm. Jaký má obvod?`), 4 * a, { deltas: [-a, a, 2, -2, -2 * a], unit: 'cm', min: 1 }); }
        const a = r(3, 15), b = r(2, a - 1);
        return q(c.T(`Obdĺžnik má strany ${a} cm a ${b} cm. Aký má obvod?`, `Obdélník má strany ${a} cm a ${b} cm. Jaký má obvod?`), `${2 * (a + b)} cm`, [`${a + b} cm`, `${a * b} cm`, `${2 * (a + b) + 2} cm`]);
      },
    },
  ];

  // ---------- 5. ročník ----------
  const g5 = [
    {
      id: 'desatinne', name: ['Sčítanie desatinných čísel', 'Sčítání desetinných čísel'], icon: '🔸',
      gen() {
        const a = r(11, 99) / 10, b = r(11, 99) / 10, plus = Math.random() < 0.6;
        const [x, y] = plus ? [a, b] : [Math.max(a, b), Math.min(a, b)];
        return numQ(`${dec(x)} ${plus ? '+' : '−'} ${dec(y)} = ?`, plus ? x + y : x - y, { deltas: [0.1, -0.1, 1, -1, 0.2], fmt: (v) => dec(v, 1) });
      },
    },
    {
      id: 'delitelnost', name: ['Deliteľnosť', 'Dělitelnost'], icon: '🧩',
      gen(c = D) {
        const d = pick([2, 3, 4, 5, 9, 10]);
        const good = d * r(3, 40);
        const bad = new Set();
        while (bad.size < 3) { const x = r(10, 400); if (x % d !== 0) bad.add(x); }
        return q(c.T(`Ktoré číslo je deliteľné ${d}?`, `Které číslo je dělitelné ${d}?`), good, [...bad]);
      },
    },
    {
      id: 'obsah', name: ['Obsah obdĺžnika a štvorca', 'Obsah obdélníku a čtverce'], icon: '🟩',
      gen(c = D) {
        const a = r(2, 12), b = Math.random() < 0.3 ? a : r(2, 12);
        const s = a === b ? c.T(`Štvorec má stranu ${a} cm.`, `Čtverec má stranu ${a} cm.`) : c.T(`Obdĺžnik má strany ${a} cm a ${b} cm.`, `Obdélník má strany ${a} cm a ${b} cm.`);
        return q(`${s} ${c.T('Aký má obsah?', 'Jaký má obsah?')}`, `${a * b} cm²`, [`${2 * (a + b)} cm²`, `${a * b + a} cm²`, `${a + b} cm²`, `${a * b - b} cm²`]);
      },
    },
    {
      id: 'velke', name: ['Zaokrúhľovanie veľkých čísel', 'Zaokrouhlování velkých čísel'], icon: '🎯',
      gen(c = D) {
        let n, place, ans;
        do {
          n = r(10001, 98999); place = pick([[100, c.T('stovky', 'stovky')], [1000, c.T('tisícky', 'tisíce')]]);
          ans = Math.round(n / place[0]) * place[0];
        } while (ans === n);
        const other = ans > n ? ans - place[0] : ans + place[0];
        return q(c.T(`Zaokrúhli ${num(n)} na ${place[1]}.`, `Zaokrouhli ${num(n)} na ${place[1]}.`), num(ans), [num(other), num(Math.round(n / 10) * 10), num(ans + place[0] * 10)]);
      },
    },
    {
      id: 'poradie', name: ['Poradie počtových výkonov', 'Pořadí početních operací'], icon: '🧠',
      gen() {
        const a = r(2, 20), b = r(2, 9), x = r(2, 9);
        if (Math.random() < 0.5) return numQ(`${a} + ${b} · ${x} = ?`, a + b * x, { deltas: [(a + b) * x - (a + b * x), 1, -1, b, -x] });
        const y = r(1, 9);
        return numQ(`(${a} + ${y}) · ${x} = ?`, (a + y) * x, { deltas: [a + y * x - (a + y) * x, x, -x, 1] });
      },
    },
  ];

  // ---------- 6. ročník ----------
  const g6 = [
    {
      id: 'zlomky', name: ['Sčítanie zlomkov', 'Sčítání zlomků'], icon: '🍕',
      gen() {
        const n = r(3, 12), a = r(1, n - 2), b = r(1, n - a - 1);
        return q(`${a}/${n} + ${b}/${n} = ?`, `${a + b}/${n}`, [`${a + b}/${2 * n}`, `${a + b + 1}/${n}`, `${a * b}/${n}`, `${Math.abs(a - b) || a + b - 1}/${n}`]);
      },
    },
    {
      id: 'kratenie', name: ['Krátenie zlomkov', 'Krácení zlomků'], icon: '✂️',
      gen(c = D) {
        let a, b;
        do { b = r(2, 9); a = r(1, b - 1); } while (gcd(a, b) !== 1);
        const k = r(2, 6);
        return q(c.T(`Skráť zlomok ${a * k}/${b * k} na základný tvar.`, `Zkrať zlomek ${a * k}/${b * k} na základní tvar.`), `${a}/${b}`, [`${b}/${a}`, `${a + 1}/${b}`, `${a * k}/${b}`, `${a}/${b + 1}`]);
      },
    },
    {
      id: 'desnas', name: ['Násobenie desatinných čísel', 'Násobení desetinných čísel'], icon: '🔸',
      gen() {
        const a = r(11, 95) / 10, b = r(2, 9);
        return numQ(`${dec(a)} · ${b} = ?`, a * b, { deltas: [a * 9, 0.1, -0.1, b / 10, a], fmt: (v) => dec(v, 2) });
      },
    },
    {
      id: 'uhly', name: ['Uhly v trojuholníku', 'Úhly v trojúhelníku'], icon: '📐',
      gen(c = D) {
        const a = r(25, 90), b = r(20, 160 - a), x = 180 - a - b;
        return numQ(c.T(`V trojuholníku majú dva uhly ${a}° a ${b}°. Aký veľký je tretí uhol?`, `V trojúhelníku mají dva úhly ${a}° a ${b}°. Jak velký je třetí úhel?`), x, { deltas: [10, -10, 180 - 2 * x, 5, -5], unit: '°', min: 1, fmt: String });
      },
    },
    {
      id: 'kombinatorika', name: ['Koľko možností?', 'Kolik možností?'], icon: '🎲',
      gen(c = D) {
        const t = pick([
          () => { const a = r(2, 5), b = r(2, 5); return [c.T(`Máš ${a} tričká a ${b} nohavice. Koľkými spôsobmi sa môžeš obliecť?`, `Máš ${a} trička a ${b} kalhoty. Kolika způsoby se můžeš obléct?`), a * b]; },
          () => { const n = r(3, 4); return [c.T(`Koľkými spôsobmi sa môže ${n} detí postaviť do radu?`, `Kolika způsoby se může ${n} dětí postavit do řady?`), n === 3 ? 6 : 24]; },
        ])();
        return numQ(t[0], t[1], { deltas: [1, -1, 2, -2, 4], min: 1 });
      },
    },
  ];

  // ---------- 7. ročník ----------
  const g7 = [
    {
      id: 'percenta', name: ['Percentá', 'Procenta'], icon: '💯',
      gen(c = D) {
        const p = pick([10, 20, 25, 50, 5, 75, 30, 40]);
        const base = pick([20, 40, 60, 80, 100, 120, 200, 240, 300, 400, 500, 800]);
        const ans = (p * base) / 100;
        return numQ(c.T(`Koľko je ${p} % z ${base}?`, `Kolik je ${p} % z ${base}?`), ans, { deltas: [base / 10, -base / 10, 5, -5, ans], fmt: (v) => dec(v, 2) });
      },
    },
    {
      id: 'cele', name: ['Celé čísla', 'Celá čísla'], icon: '🌡️',
      gen() {
        const a = r(-12, 12), b = r(-12, 12);
        const t = pick([[`${minus(a)} + ${sgn(b)} = ?`, a + b], [`${minus(a)} − ${sgn(b)} = ?`, a - b], [`${sgn(a)} · ${sgn(b)} = ?`, a * b]]);
        return numQ(t[0], t[1], { deltas: [-2 * t[1] || 2, 1, -1, 2, -2], min: -1000, fmt: minus });
      },
    },
    {
      id: 'pomer', name: ['Pomer', 'Poměr'], icon: '⚖️',
      gen(c = D) {
        const a = r(1, 5), b = r(a + 1, 7), k = r(2, 12), total = (a + b) * k;
        return numQ(c.T(`Rozdeľ ${total} v pomere ${a} : ${b}. Aká veľká je väčšia časť?`, `Rozděl ${total} v poměru ${a} : ${b}. Jak velká je větší část?`), b * k, { deltas: [-(b - a) * k, k, -k, total / 2 - b * k || 1], min: 1 });
      },
    },
    {
      id: 'umernost', name: ['Priama úmernosť', 'Přímá úměrnost'], icon: '📈',
      gen(c = D) {
        const items = c.T(['zošity', 'perá', 'rožky', 'jablká', 'lístky'], ['sešity', 'pera', 'rohlíky', 'jablka', 'lístky']);
        const item = pick(items);
        const price = money(c, r(2, 9)), x = r(2, 6);
        let y; do { y = r(3, 12); } while (y === x);
        return numQ(c.T(`Za ${x} ${item} zaplatíme ${x * price} €. Koľko zaplatíme za ${y}?`, `Za ${x} ${item} zaplatíme ${x * price} Kč. Kolik zaplatíme za ${y}?`), y * price, { deltas: [price, -price, 2 * price, -2 * price], unit: cur(c), min: 1 });
      },
    },
    {
      id: 'zlomky7', name: ['Zlomky a desatinné čísla', 'Zlomky a desetinná čísla'], icon: '🍰',
      gen(c = D) {
        const t = pick([['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/5', '0,2'], ['2/5', '0,4'], ['1/10', '0,1'], ['3/10', '0,3'], ['1/8', '0,125'], ['4/5', '0,8']]);
        const all = ['0,5', '0,25', '0,75', '0,2', '0,4', '0,1', '0,3', '0,125', '0,8', '1,2', '0,12'];
        return q(c.T(`Ktoré desatinné číslo sa rovná zlomku ${t[0]}?`, `Které desetinné číslo se rovná zlomku ${t[0]}?`), t[1], shuffle(all));
      },
    },
  ];

  // ---------- 8. ročník ----------
  const g8 = [
    {
      id: 'mocniny', name: ['Mocniny', 'Mocniny'], icon: '²',
      gen() {
        if (Math.random() < 0.65) { const a = r(2, 20); return numQ(`${a}² = ?`, a * a, { deltas: [a, -a, 2 * a + 1, 1, -1], min: 1 }); }
        const a = r(2, 6); return numQ(`${a}³ = ?`, a ** 3, { deltas: [-(a ** 3) + 3 * a, a * a, -a * a, a], min: 1 });
      },
    },
    {
      id: 'odmocniny', name: ['Druhá odmocnina', 'Druhá odmocnina'], icon: '√',
      gen() { const a = r(2, 20); return numQ(`√${a * a} = ?`, a, { deltas: [1, -1, 2, a], min: 1 }); },
    },
    {
      id: 'pytagoras', name: ['Pytagorova veta', 'Pythagorova věta'], icon: '📐',
      gen(c = D) {
        const [x, y, z] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
        const k = x === 3 ? r(1, 5) : 1;
        if (Math.random() < 0.6) return numQ(c.T(`Pravouhlý trojuholník má odvesny ${x * k} cm a ${y * k} cm. Aká dlhá je prepona?`, `Pravoúhlý trojúhelník má odvěsny ${x * k} cm a ${y * k} cm. Jak dlouhá je přepona?`), z * k, { deltas: [k, -k, (x + y) * k - z * k, 2 * k], unit: 'cm', min: 1 });
        return numQ(c.T(`Prepona má ${z * k} cm a jedna odvesna ${x * k} cm. Aká dlhá je druhá odvesna?`, `Přepona má ${z * k} cm a jedna odvěsna ${x * k} cm. Jak dlouhá je druhá odvěsna?`), y * k, { deltas: [k, -k, (z - x) * k - y * k || 2 * k, 2 * k], unit: 'cm', min: 1 });
      },
    },
    {
      id: 'rovnice', name: ['Lineárne rovnice', 'Lineární rovnice'], icon: '🟰',
      gen(c = D) {
        const a = r(2, 9), x = r(-6, 12), b = r(-15, 20);
        const bs = b < 0 ? ` − ${-b}` : b === 0 ? '' : ` + ${b}`;
        return numQ(`${c.T('Vyrieš rovnicu:', 'Vyřeš rovnici:')}\n${a}x${bs} = ${minus(a * x + b)}\nx = ?`, x, { deltas: [1, -1, -2 * x || 3, 2], min: -1000, fmt: minus });
      },
    },
    {
      id: 'vyrazy', name: ['Hodnota výrazu', 'Hodnota výrazu'], icon: '🔤',
      gen(c = D) {
        const x = r(-4, 5), a = r(2, 5), b = r(1, 10);
        const t = pick([[`2x + ${b}`, 2 * x + b], [`x² − ${b}`, x * x - b], [`${a}(x + 1)`, a * (x + 1)], [`${a}x − ${b}`, a * x - b]]);
        return numQ(c.T(`Vypočítaj hodnotu výrazu ${t[0]} pre x = ${minus(x)}.`, `Vypočítej hodnotu výrazu ${t[0]} pro x = ${minus(x)}.`), t[1], { deltas: [1, -1, 2, -2, 2 * b], min: -1000, fmt: minus });
      },
    },
  ];

  // ---------- 9. ročník ----------
  const g9 = [
    {
      id: 'funkcia', name: ['Lineárna funkcia', 'Lineární funkce'], icon: '📉',
      gen(c = D) {
        const a = r(-4, 5) || 2, b = r(-8, 8), x = r(-3, 6);
        const bs = b < 0 ? ` − ${-b}` : b === 0 ? '' : ` + ${b}`;
        const f = `f(x) = ${a === 1 ? '' : a === -1 ? '−' : minus(a)}x${bs}`;
        return numQ(c.T(`Funkcia ${f}. Aká je hodnota f(${minus(x)})?`, `Funkce ${f}. Jaká je hodnota f(${minus(x)})?`), a * x + b, { deltas: [a, -a, 1, -1, -2 * b || 3], min: -1000, fmt: minus });
      },
    },
    {
      id: 'sustavy', name: ['Sústavy rovníc', 'Soustavy rovnic'], icon: '🧮',
      gen() {
        const x = r(1, 12), y = r(1, 12);
        const ask = Math.random() < 0.5 ? 'x' : 'y';
        return numQ(`x + y = ${x + y}\nx − y = ${minus(x - y)}\n${ask} = ?`, ask === 'x' ? x : y, { deltas: [1, -1, 2, (ask === 'x' ? y - x : x - y) || 3], min: -1000, fmt: minus });
      },
    },
    {
      id: 'priemer', name: ['Aritmetický priemer', 'Aritmetický průměr'], icon: '📊',
      gen(c = D) {
        let vals, avg;
        do {
          const n = r(3, 5); avg = r(3, 15); vals = []; let sum = 0;
          for (let i = 0; i < n - 1; i++) { const v = avg + r(-3, 3); vals.push(v); sum += v; }
          vals.push(avg * n - sum);
        } while (vals[vals.length - 1] < 0);
        return numQ(c.T(`Aký je aritmetický priemer čísel ${shuffle(vals).join(', ')}?`, `Jaký je aritmetický průměr čísel ${shuffle(vals).join(', ')}?`), avg, { deltas: [1, -1, 2, avg * vals.length - avg], min: 0 });
      },
    },
    {
      id: 'objem', name: ['Objem telies', 'Objem těles'], icon: '🧊',
      gen(c = D) {
        const t = pick([
          () => { const a = r(2, 9); return [c.T(`Aký objem má kocka s hranou ${a} cm?`, `Jaký objem má krychle s hranou ${a} cm?`), `${a ** 3} cm³`, [`${a * a} cm³`, `${6 * a * a} cm³`, `${3 * a} cm³`]]; },
          () => { const a = r(2, 9), b = r(2, 9), x = r(2, 9); return [c.T(`Aký objem má kváder ${a} cm × ${b} cm × ${x} cm?`, `Jaký objem má kvádr ${a} cm × ${b} cm × ${x} cm?`), `${a * b * x} cm³`, [`${a + b + x} cm³`, `${2 * (a * b + b * x + a * x)} cm³`, `${a * b * x + a * b} cm³`]]; },
          () => { const rr = r(2, 6), v = r(2, 10); return [c.T(`Aký objem má valec s polomerom podstavy ${rr} cm a výškou ${v} cm?`, `Jaký objem má válec s poloměrem podstavy ${rr} cm a výškou ${v} cm?`), `${rr * rr * v}π cm³`, [`${2 * rr * v}π cm³`, `${rr * v}π cm³`, `${4 * rr * rr * v}π cm³`]]; },
        ])();
        return q(t[0], t[1], t[2]);
      },
    },
    {
      id: 'zlavy', name: ['Percentá v živote', 'Procenta v životě'], icon: '🏷️',
      gen(c = D) {
        const price = pick([40, 60, 80, 120, 150, 200, 240, 300]) * (c.lang === 'cs' ? 20 : 1), p = pick([10, 20, 25, 50, 30]);
        const part = (price * p) / 100;
        const t = pick([
          [c.T(`Bunda stála ${price} €. Zľavnili ju o ${p} %. Koľko stojí teraz?`, `Bunda stála ${price} Kč. Zlevnili ji o ${p} %. Kolik stojí teď?`), price - part],
          [c.T(`Do banky vložíme ${price} € s úrokom ${p} % ročne. Koľko budeme mať po roku?`, `Do banky vložíme ${price} Kč s úrokem ${p} % ročně. Kolik budeme mít po roce?`), price + part],
        ]);
        return numQ(t[0], t[1], { deltas: [2 * part, -2 * part, part, price / 10, -price / 10], unit: cur(c), fmt: (v) => num(Number(v.toFixed(2))) });
      },
    },
  ];

  M.SUBJECTS = M.SUBJECTS || {};
  M.SUBJECTS.math = {
    id: 'math', name: ['Matematika', 'Matematika'], icon: '🔢', color: '#2563eb',
    grades: { 1: g1, 2: g2, 3: g3, 4: g4, 5: g5, 6: g6, 7: g7, 8: g8, 9: g9 },
  };
})();
