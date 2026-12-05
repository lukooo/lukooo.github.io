/* Mudrlanti – Český jazyk a literatura 1. – 9. ročník (učivo české základní školy) */
(function () {
  const { pick, q, sample } = M.U;
  const say = (t) => [['cs', t]];

  /* Doplňovačka: písmeno (nebo „ch“) v hranatých závorkách je to, které dítě doplňuje. */
  const PAIR = { i: 'y', y: 'i', í: 'ý', ý: 'í', d: 't', t: 'd', b: 'p', p: 'b', z: 's', s: 'z', v: 'f', f: 'v', h: 'ch', ch: 'h', ž: 'š', š: 'ž' };
  const fill = (word, task = 'Doplň správné písmeno:') => {
    const m = word.match(/\[(.+?)\]/);
    const shown = word.replace(/\[.+?\]/, '_');
    return q(task, m[1], [PAIR[m[1]]], { big: shown, after: word.replace(/[[\]]/g, ''), say: say(task.replace(':', '.')) });
  };
  const fillTopic = (bank, task) => () => fill(pick(bank), task);
  const categorize = (bank, question, cats) => () => {
    const [word, cat] = pick(bank);
    const t = question.replace('%', word);
    return q(t, cat, sample(cats.filter((c) => c !== cat), 3), { say: say(t.replace(/[„“]/g, '')) });
  };

  // ---------- banky ----------
  const SAMOHLASKY = ['a', 'e', 'i', 'o', 'u', 'y', 'á', 'é', 'í', 'ó', 'ú', 'ů', 'ý'];
  const SOUHLASKY = ['b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'z', 'č', 'š', 'ž', 'ř'];

  const SLABIKY = [
    ['pes', 1], ['dům', 1], ['strom', 1], ['vlak', 1], ['máma', 2], ['auto', 2], ['kočka', 2], ['ryba', 2], ['okno', 2], ['voda', 2], ['ruka', 2],
    ['banán', 2], ['babička', 3], ['krokodýl', 3], ['kamarád', 3], ['zmrzlina', 3], ['motorka', 3], ['jahoda', 3], ['beruška', 3],
    ['čokoláda', 4], ['televize', 4], ['popelnice', 4],
  ];

  const PRVNI = [
    ['🐶', 'pes'], ['🐱', 'kočka'], ['🍎', 'jablko'], ['🏠', 'dům'], ['🚗', 'auto'], ['🐟', 'ryba'], ['🦆', 'kachna'], ['🐭', 'myš'],
    ['🍌', 'banán'], ['🐸', 'žába'], ['🦉', 'sova'], ['🎈', 'balónek'], ['⭐', 'hvězda'], ['🌙', 'měsíc'], ['🐝', 'včela'], ['🐘', 'slon'],
    ['🦊', 'liška'], ['🥕', 'mrkev'], ['🍐', 'hruška'], ['🐢', 'želva'], ['🌷', 'tulipán'], ['🦁', 'lev'], ['🍓', 'jahoda'], ['🐻', 'medvěd'],
    ['🚂', 'vlak'], ['🧀', 'sýr'], ['🍋', 'citron'], ['🐐', 'koza'],
  ];

  const DRUH_SOUHLASEK = [
    ['h', 'tvrdá'], ['ch', 'tvrdá'], ['k', 'tvrdá'], ['r', 'tvrdá'], ['d', 'tvrdá'], ['t', 'tvrdá'], ['n', 'tvrdá'],
    ['ž', 'měkká'], ['š', 'měkká'], ['č', 'měkká'], ['ř', 'měkká'], ['c', 'měkká'], ['j', 'měkká'], ['ď', 'měkká'], ['ť', 'měkká'], ['ň', 'měkká'],
    ['b', 'obojetná'], ['f', 'obojetná'], ['l', 'obojetná'], ['m', 'obojetná'], ['p', 'obojetná'], ['s', 'obojetná'], ['v', 'obojetná'], ['z', 'obojetná'],
  ];

  const TVRDE_MEKKE = [
    'ch[y]ba', 'ch[y]tat', 'k[y]tice', 'k[y]selý', 'k[ý]chat', 'h[y]ena', 'r[y]chle', 'd[y]ně', 'd[y]m', 't[y]gr', 't[y]č', 'n[y]ní', 'r[y]tíř',
    'ž[i]rafa', 'ž[i]vot', 'š[i]pka', 'š[i]ška', 'č[i]stý', 'č[í]slo', 'ř[i]dič', 'ř[í]kat', 'c[i]bule', 'c[i]rkus', 'j[i]skra', 'j[í]dlo',
  ];

  const PAROVE = [
    'hra[d]', 'plo[t]', 'du[b]', 'chlé[b]', 'sní[h]', 'oře[ch]', 'nů[ž]', 'my[š]', 'ha[d]', 'mrá[z]', 'no[s]', 'zu[b]', 'kre[v]', 'le[d]',
    'kní[ž]ka', 'ry[b]ka', 'hou[s]ka', 'tu[ž]ka', 'ho[ch]', 'hra[d]ba',
  ];

  const ABECEDA = ['auto', 'balón', 'citron', 'dům', 'fotbal', 'guma', 'hrad', 'iglú', 'jablko', 'kolo', 'lampa', 'míč', 'nos', 'okno', 'pero', 'ruka', 'sova', 'tráva', 'ucho', 'voda', 'zebra'];

  const VYJM_BLM = [
    'b[ý]t', 'b[y]dlit', 'ob[y]vatel', 'b[y]t', 'příb[y]tek', 'náb[y]tek', 'dob[y]tek', 'ob[y]čej', 'b[y]strý', 'b[y]lina', 'kob[y]la', 'b[ý]k',
    'sl[y]šet', 'ml[ý]n', 'bl[ý]skat se', 'pol[y]kat', 'pl[y]nout', 'pl[ý]tvat', 'vzl[y]kat', 'l[y]sý', 'l[ý]tko', 'l[ý]ko', 'l[y]že', 'pl[y]š',
    'm[ý]t ruce', 'm[y]slit', 'm[ý]lit se', 'hm[y]z', 'm[y]š', 'hlem[ý]žď', 'zam[y]kat', 'dm[ý]chat', 'chm[ý]ří',
    'b[i]cykl', 'b[í]lý', 'b[i]tva', 'l[i]ška', 'l[í]pa', 'l[i]monáda', 'm[í]č', 'm[i]minko', 'm[i]ska', 'm[í]t radost',
  ];
  const VYJM_PSVZ = [
    'p[ý]cha', 'p[y]tel', 'p[y]sk', 'netop[ý]r', 'slep[ý]š', 'p[y]l', 'kop[y]to', 'klop[ý]tat', 'třp[y]tit se', 'p[ý]r',
    's[y]n', 's[y]tý', 's[ý]r', 's[y]rový', 's[y]chravý', 'us[y]chat', 's[ý]kora', 's[ý]ček', 's[y]sel', 's[y]čet', 's[y]pat',
    'v[y]soký', 'v[ý]t', 'v[ý]skat', 'zv[y]kat', 'žv[ý]kat', 'v[y]dra', 'v[ý]r', 'v[y]žle', 'pov[y]k', 'v[ý]heň',
    'brz[y]', 'jaz[y]k', 'naz[ý]vat se',
    'p[í]sek', 'p[i]rát', 'p[í]smeno', 's[i]la', 's[í]to', 'v[i]dlička', 'v[í]tr', 'v[í]la', 'z[i]ma', 'z[í]vat',
  ];

  const SHODA = [
    ['Psi štěkal_.', 'i'], ['Kluci běhal_ po hřišti.', 'i'], ['Ptáci zpíval_.', 'i'], ['Muži pracoval_.', 'i'], ['Žáci psal_ úkol.', 'i'],
    ['Kočky mňoukal_.', 'y'], ['Děti si hrál_.', 'y'], ['Holky zpíval_.', 'y'], ['Stromy rostl_.', 'y'], ['Ženy vařil_.', 'y'], ['Vlaky jezdil_.', 'y'], ['Míče létal_.', 'y'],
    ['Auta jel_.', 'a'], ['Koťata spal_.', 'a'], ['Kuřata pípal_.', 'a'], ['Jablka padal_.', 'a'],
  ];

  const SLOVNI_DRUHY_ZAKLAD = [
    ['židle', 'podstatné jméno'], ['město', 'podstatné jméno'], ['kamarád', 'podstatné jméno'], ['jablko', 'podstatné jméno'], ['řeka', 'podstatné jméno'],
    ['veselý', 'přídavné jméno'], ['zelená', 'přídavné jméno'], ['vysoký', 'přídavné jméno'], ['sladké', 'přídavné jméno'], ['rychlý', 'přídavné jméno'],
    ['skáče', 'sloveso'], ['číst', 'sloveso'], ['běží', 'sloveso'], ['zpívali', 'sloveso'], ['píšu', 'sloveso'],
    ['pět', 'číslovka'], ['druhý', 'číslovka'], ['sto', 'číslovka'], ['tři', 'číslovka'],
  ];
  const DRUHY = ['podstatné jméno', 'přídavné jméno', 'zájmeno', 'číslovka', 'sloveso', 'příslovce', 'předložka', 'spojka', 'částice', 'citoslovce'];
  const SLOVNI_DRUHY = [
    ['škola', 'podstatné jméno'], ['Vltava', 'podstatné jméno'], ['přátelství', 'podstatné jméno'],
    ['pěkný', 'přídavné jméno'], ['otcův', 'přídavné jméno'], ['dřevěná', 'přídavné jméno'],
    ['já', 'zájmeno'], ['můj', 'zájmeno'], ['tento', 'zájmeno'], ['někdo', 'zájmeno'],
    ['sedm', 'číslovka'], ['třetí', 'číslovka'], ['dvakrát', 'číslovka'],
    ['běžet', 'sloveso'], ['spíme', 'sloveso'], ['psal', 'sloveso'],
    ['rychle', 'příslovce'], ['včera', 'příslovce'], ['doma', 'příslovce'], ['nahoře', 'příslovce'],
    ['na', 'předložka'], ['pod', 'předložka'], ['bez', 'předložka'], ['k', 'předložka'],
    ['a', 'spojka'], ['ale', 'spojka'], ['protože', 'spojka'], ['nebo', 'spojka'],
    ['ať', 'částice'], ['ano', 'částice'], ['kéž', 'částice'], ['asi', 'částice'],
    ['haf', 'citoslovce'], ['au', 'citoslovce'], ['bum', 'citoslovce'], ['hurá', 'citoslovce'],
  ];

  const ROD = [
    ['židle', 'ženský'], ['kniha', 'ženský'], ['růže', 'ženský'], ['kost', 'ženský'], ['ulice', 'ženský'], ['lavice', 'ženský'],
    ['strom', 'mužský'], ['chlapec', 'mužský'], ['dub', 'mužský'], ['hrad', 'mužský'], ['otec', 'mužský'], ['stroj', 'mužský'],
    ['město', 'střední'], ['srdce', 'střední'], ['kuře', 'střední'], ['moře', 'střední'], ['okno', 'střední'], ['štěně', 'střední'], ['vejce', 'střední'],
  ];

  const VLASTNI = ['vltava', 'krkonoše', 'praha', 'brno', 'petr', 'česko', 'morava', 'ostrava', 'marie', 'evropa', 'sněžka', 'labe'];
  const OBECNA = ['řeka', 'hory', 'město', 'chlapec', 'země', 'potok', 'holčička', 'světadíl', 'pes', 'stůl', 'kopec', 'rybník'];

  const PADY = ['1. pád', '2. pád', '3. pád', '4. pád', '5. pád', '6. pád', '7. pád'];
  const PADY_BANK = [
    ['Pes štěká.', 'pes', '1. pád'], ['Maminka vaří.', 'maminka', '1. pád'], ['Sníh padá.', 'sníh', '1. pád'],
    ['Čaj bez cukru.', 'cukru', '2. pád'], ['Dárek od babičky.', 'babičky', '2. pád'], ['Jdu do školy.', 'školy', '2. pád'],
    ['Jdu k babičce.', 'babičce', '3. pád'], ['Pomáhám kamarádovi.', 'kamarádovi', '3. pád'], ['Dám to tatínkovi.', 'tatínkovi', '3. pád'],
    ['Vidím psa.', 'psa', '4. pád'], ['Čtu knihu.', 'knihu', '4. pád'], ['Hledám míč.', 'míč', '4. pád'],
    ['Petře, pojď sem!', 'Petře', '5. pád'], ['Maminko, pomoz mi!', 'Maminko', '5. pád'], ['Pejsku, sedni!', 'Pejsku', '5. pád'],
    ['Mluvím o škole.', 'škole', '6. pád'], ['Bydlí ve městě.', 'městě', '6. pád'], ['Píšu o létě.', 'létě', '6. pád'],
    ['Jdu s kamarádem.', 'kamarádem', '7. pád'], ['Píšu perem.', 'perem', '7. pád'], ['Letadlo letí nad městem.', 'městem', '7. pád'],
  ];

  const CASY = [
    ['půjdu', 'budoucí'], ['budu číst', 'budoucí'], ['napíšu', 'budoucí'], ['zazpíváme', 'budoucí'],
    ['čtu', 'přítomný'], ['běží', 'přítomný'], ['zpíváme', 'přítomný'], ['píšeš', 'přítomný'],
    ['šel', 'minulý'], ['četla jsem', 'minulý'], ['zpívali', 'minulý'], ['psal', 'minulý'],
  ];

  const STUPNE = [
    ['dobrý', 'lepší', ['dobřejší', 'nejlepší', 'dobrší']], ['zlý', 'horší', ['zlejší', 'nejhorší', 'zlší']],
    ['velký', 'větší', ['velkejší', 'největší', 'velčí']], ['malý', 'menší', ['malejší', 'nejmenší', 'malší']],
    ['hezký', 'hezčí', ['hezkejší', 'nejhezčí', 'hezký víc']], ['vysoký', 'vyšší', ['vysokější', 'nejvyšší', 'vysočí']],
    ['chytrý', 'chytřejší', ['chytrejší', 'nejchytřejší', 'víc chytrý']], ['rychlý', 'rychlejší', ['rychlší', 'nejrychlejší', 'víc rychlý']],
  ];

  const SYNONYMA = [
    ['velký', 'obrovský', ['malý', 'drobný', 'tichý']], ['hezký', 'krásný', ['ošklivý', 'smutný', 'starý']],
    ['rychlý', 'svižný', ['pomalý', 'líný', 'těžký']], ['mluvit', 'hovořit', ['mlčet', 'poslouchat', 'spát']],
    ['smutný', 'zarmoucený', ['veselý', 'šťastný', 'hlasitý']], ['dům', 'budova', ['strom', 'cesta', 'okno']],
    ['bojácný', 'ustrašený', ['odvážný', 'statečný', 'hrdý']], ['kamarád', 'přítel', ['nepřítel', 'soused', 'cizinec']],
  ];
  const ANTONYMA = [
    ['velký', 'malý', ['obrovský', 'široký', 'vysoký']], ['den', 'noc', ['ráno', 'poledne', 'světlo']],
    ['teplý', 'studený', ['horký', 'vlažný', 'slunečný']], ['starý', 'mladý', ['dávný', 'původní', 'moudrý']],
    ['otevřít', 'zavřít', ['odemknout', 'vejít', 'odejít']], ['veselý', 'smutný', ['radostný', 'šťastný', 'hlasitý']],
    ['nahoře', 'dole', ['vysoko', 'navrchu', 'vedle']], ['tvrdý', 'měkký', ['pevný', 'těžký', 'drsný']],
  ];

  const VETY = [
    ['Malý pes vesele štěká.', 'pes', 'štěká', ['malý', 'vesele']],
    ['Babička peče chutné koláče.', 'babička', 'peče', ['chutné', 'koláče']],
    ['Děti si hrají na hřišti.', 'děti', 'hrají si', ['hřišti', 'na']],
    ['Ráno svítilo slunce.', 'slunce', 'svítilo', ['ráno']],
    ['Dědeček čte noviny.', 'dědeček', 'čte', ['noviny']],
    ['Ptáci odlétají na jih.', 'ptáci', 'odlétají', ['jih', 'na']],
    ['Moje sestra hezky zpívá.', 'sestra', 'zpívá', ['moje', 'hezky']],
    ['V lese rostou vysoké stromy.', 'stromy', 'rostou', ['lese', 'vysoké']],
  ];

  const LIT_DRUHY = [
    ['báseň o lásce', 'lyrika'], ['óda', 'lyrika'], ['píseň', 'lyrika'], ['elegie', 'lyrika'],
    ['pohádka', 'epika'], ['pověst', 'epika'], ['bajka', 'epika'], ['román', 'epika'], ['povídka', 'epika'],
    ['komedie', 'drama'], ['tragédie', 'drama'], ['činohra', 'drama'],
  ];

  const PROSTREDKY = ['přirovnání', 'personifikace', 'metafora', 'epiteton', 'hyperbola', 'řečnická otázka'];
  const PROSTREDKY_BANK = [
    ['bílý jako sníh', 'přirovnání'], ['silný jako medvěd', 'přirovnání'], ['rychlý jako vítr', 'přirovnání'],
    ['slunce se usmívá', 'personifikace'], ['vítr zpívá', 'personifikace'], ['stromy šeptají', 'personifikace'],
    ['zlaté ručičky', 'metafora'], ['moře lidí', 'metafora'], ['podzim života', 'metafora'],
    ['tichá noc', 'epiteton'], ['zelená tráva', 'epiteton'], ['jasné hvězdy', 'epiteton'],
    ['vyplakala moře slz', 'hyperbola'], ['říkal jsem ti to tisíckrát', 'hyperbola'], ['umírám hlady', 'hyperbola'],
    ['Kdo by neměl rád svůj domov?', 'řečnická otázka'], ['Je krásnější země na světě?', 'řečnická otázka'],
  ];

  const SOUVETI = [
    ['Prší, proto zůstanu doma.', 'souvětí'], ['Maminka vaří a tatínek myje nádobí.', 'souvětí'], ['Vím, že přijdeš.', 'souvětí'],
    ['Až vyjde slunce, půjdeme ven.', 'souvětí'], ['Učil se, ale zkoušku neudělal.', 'souvětí'],
    ['Pes běží po louce.', 'věta jednoduchá'], ['Zítra půjdeme do kina.', 'věta jednoduchá'], ['Babička a dědeček sedí na lavičce.', 'věta jednoduchá'],
    ['Večer jsme četli zajímavou knihu.', 'věta jednoduchá'], ['Na zahradě kvetou růže a tulipány.', 'věta jednoduchá'],
  ];

  const SLOH = [
    ['Postup, jak něco udělat (třeba upéct bábovku).', 'návod'], ['Příběh se zápletkou a rozuzlením.', 'vypravování'],
    ['Znaky osoby, věci nebo místa.', 'popis'], ['Krátká zpráva pro někoho, kdo není doma.', 'vzkaz'],
    ['Prosba adresovaná úřadu nebo škole.', 'žádost'], ['Stručný přehled o mém životě a vzdělání.', 'životopis'],
    ['Pozvání na akci s místem a časem.', 'pozvánka'], ['Vyjádření a obhájení vlastního názoru.', 'úvaha'],
  ];
  const SLOH_OPTS = ['návod', 'vypravování', 'popis', 'vzkaz', 'žádost', 'životopis', 'pozvánka', 'úvaha'];

  const padQ = () => {
    const [s, w, p] = pick(PADY_BANK);
    return q(`V jakém pádě je „${w}“?\n${s}`, p, sample(PADY.filter((x) => x !== p), 3), { say: say(`V jakém pádě je slovo ${w}? ${s}`) });
  };
  const shodaQ = () => {
    const [s, a] = pick(SHODA);
    return q('Doplň i, y nebo a:', a, ['i', 'y', 'a'].filter((x) => x !== a), { big: s, after: s.replace('_', a), say: say('Doplň i, y nebo a. ' + s.replace('_', '')) });
  };
  const abcQ = (last) => () => {
    const w = sample(ABECEDA, 4);
    const sorted = w.slice().sort((a, b) => ABECEDA.indexOf(a) - ABECEDA.indexOf(b));
    const t = last ? 'Které slovo je v abecedě poslední?' : 'Které slovo je v abecedě první?';
    return q(t, last ? sorted[3] : sorted[0], w, { say: say(t) });
  };

  // ---------- témata podle ročníků ----------
  const G = {
    1: [
      { id: 'samohlasky', name: 'Samohlásky', icon: '🅰️', gen: () => q('Které písmeno je samohláska?', pick(SAMOHLASKY), sample(SOUHLASKY, 3), { say: say('Které písmeno je samohláska?') }) },
      { id: 'prvni', name: 'První písmeno', icon: '🔤', gen: () => { const [e, w] = pick(PRVNI); const L = w[0].toUpperCase(); return q('Na jaké písmeno začíná slovo?', L, sample('ABCDEFGHJKLMNOPRSTUVZŽ'.split('').filter((x) => x !== L), 3), { big: e, after: w.toUpperCase(), say: say(`Na jaké písmeno začíná slovo ${w}?`) }); } },
      { id: 'slabiky', name: 'Slabiky', icon: '👏', gen: () => { const [w, n] = pick(SLABIKY); return q('Kolik slabik má slovo?', n, [1, 2, 3, 4, 5].filter((x) => x !== n), { big: w.toUpperCase(), say: say(`Kolik slabik má slovo ${w}?`) }); } },
    ],
    2: [
      { id: 'druhsouhl', name: 'Tvrdé, měkké, obojetné', icon: '🧱', gen: () => { const [l, d] = pick(DRUH_SOUHLASEK); return q(`Jaká je souhláska „${l}“?`, d, ['tvrdá', 'měkká', 'obojetná'], { say: say(`Jaká je souhláska ${l}?`) }); } },
      { id: 'iy', name: 'Y/i po tvrdých a měkkých', icon: '✏️', gen: fillTopic(TVRDE_MEKKE) },
      { id: 'parove', name: 'Párové souhlásky', icon: '👂', gen: fillTopic(PAROVE, 'Doplň správnou souhlásku:') },
      { id: 'abeceda', name: 'Abeceda', icon: '🔠', gen: abcQ(false) },
    ],
    3: [
      { id: 'vyjm_blm', name: 'Vyjmenovaná slova po B, L, M', icon: '📘', gen: fillTopic(VYJM_BLM) },
      { id: 'vyjm_psvz', name: 'Vyjmenovaná slova po P, S, V, Z', icon: '📗', gen: fillTopic(VYJM_PSVZ) },
      { id: 'druhy3', name: 'Slovní druhy', icon: '🏷️', gen: categorize(SLOVNI_DRUHY_ZAKLAD, 'Jaký slovní druh je slovo „%“?', ['podstatné jméno', 'přídavné jméno', 'sloveso', 'číslovka']) },
    ],
    4: [
      { id: 'vyjm_vse', name: 'Vyjmenovaná slova – opakování', icon: '📚', gen: fillTopic(VYJM_BLM.concat(VYJM_PSVZ)) },
      { id: 'rod', name: 'Rod podstatných jmen', icon: '👫', gen: categorize(ROD, 'Jaký rod má podstatné jméno „%“?', ['mužský', 'ženský', 'střední']) },
      { id: 'vlastni', name: 'Vlastní jména', icon: '🗺️', gen: () => q('Které slovo je vlastní jméno (píšeme ho s velkým písmenem)?', pick(VLASTNI), sample(OBECNA, 3), { say: say('Které slovo je vlastní jméno?') }) },
      { id: 'druhy4', name: 'Všech 10 slovních druhů', icon: '🏷️', gen: categorize(SLOVNI_DRUHY, 'Jaký slovní druh je slovo „%“?', DRUHY) },
    ],
    5: [
      { id: 'shoda', name: 'Shoda přísudku s podmětem', icon: '🤝', gen: shodaQ },
      { id: 'druhy5', name: 'Slovní druhy', icon: '🏷️', gen: categorize(SLOVNI_DRUHY, 'Jaký slovní druh je slovo „%“?', DRUHY) },
      { id: 'pady5', name: 'Pády', icon: '🔄', gen: padQ },
    ],
    6: [
      { id: 'pady', name: 'Pády – opakování', icon: '🔄', gen: padQ },
      { id: 'casy', name: 'Slovesný čas', icon: '⏰', gen: categorize(CASY, 'V jakém čase je sloveso „%“?', ['minulý', 'přítomný', 'budoucí']) },
      { id: 'stupne', name: 'Stupňování přídavných jmen', icon: '📶', gen: () => { const [z, d, w] = pick(STUPNE); return q(`Jaký je 2. stupeň přídavného jména „${z}“?`, d, w, { say: say(`Jaký je druhý stupeň přídavného jména ${z}?`) }); } },
    ],
    7: [
      { id: 'synonyma', name: 'Synonyma', icon: '🤝', gen: () => { const [w, a, x] = pick(SYNONYMA); return q(`Které slovo má podobný význam jako „${w}“?`, a, x, { say: say(`Které slovo má podobný význam jako ${w}?`) }); } },
      { id: 'antonyma', name: 'Antonyma', icon: '↔️', gen: () => { const [w, a, x] = pick(ANTONYMA); return q(`Které slovo má opačný význam než „${w}“?`, a, x, { say: say(`Které slovo má opačný význam než ${w}?`) }); } },
      {
        id: 'vetne', name: 'Podmět a přísudek', icon: '🧩',
        gen: () => {
          const [s, pod, pris, other] = pick(VETY);
          if (Math.random() < 0.5) return q(`Co je podmět ve větě?\n${s}`, pod, [pris, ...other], { say: say(`Co je podmět ve větě: ${s}`) });
          return q(`Co je přísudek ve větě?\n${s}`, pris, [pod, ...other], { say: say(`Co je přísudek ve větě: ${s}`) });
        },
      },
    ],
    8: [
      { id: 'litdruhy', name: 'Literární druhy', icon: '📜', gen: categorize(LIT_DRUHY, 'Do jakého literárního druhu patří: %?', ['lyrika', 'epika', 'drama']) },
      { id: 'prostredky', name: 'Umělecké prostředky', icon: '🎨', gen: categorize(PROSTREDKY_BANK, 'Jaký umělecký prostředek je „%“?', PROSTREDKY) },
      { id: 'shoda8', name: 'Shoda přísudku s podmětem', icon: '🤝', gen: shodaQ },
    ],
    9: [
      { id: 'souveti', name: 'Věta jednoduchá a souvětí', icon: '🔗', gen: categorize(SOUVETI, 'Je to věta jednoduchá, nebo souvětí?\n%', ['věta jednoduchá', 'souvětí']) },
      { id: 'sloh', name: 'Slohové útvary', icon: '✍️', gen: () => { const [d, a] = pick(SLOH); return q(`Který slohový útvar to je?\n${d}`, a, sample(SLOH_OPTS.filter((x) => x !== a), 3), { say: say(`Který slohový útvar to je? ${d}`) }); } },
      { id: 'prostredky9', name: 'Umělecké prostředky', icon: '🎨', gen: categorize(PROSTREDKY_BANK, 'Jaký umělecký prostředek je „%“?', PROSTREDKY) },
      { id: 'pravopis9', name: 'Pravopis – velké opakování', icon: '📚', gen: () => (Math.random() < 0.25 ? shodaQ() : fill(pick(VYJM_BLM.concat(VYJM_PSVZ, TVRDE_MEKKE)))) },
    ],
  };

  M.SUBJECTS = M.SUBJECTS || {};
  M.SUBJECTS.cj = { id: 'cj', name: ['Čeština', 'Čeština'], icon: '📖', color: '#dc2626', grades: G, lang: 'cs' };
})();
