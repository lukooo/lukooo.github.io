/* Mudrlanti – Slovenský jazyk a literatúra 1. – 9. ročník */
(function () {
  const { pick, q, sample } = M.U;

  /* Doplňovačka i/y: písmeno v hranatých zátvorkách je to, ktoré dieťa dopĺňa. */
  const PAIR = { i: 'y', y: 'i', í: 'ý', ý: 'í' };
  const fill = (word) => {
    const m = word.match(/\[(.)\]/);
    const shown = word.replace(/\[.\]/, '_');
    return q('Doplň správne písmeno:', m[1], [PAIR[m[1]]], { big: shown, after: word.replace(/[[\]]/g, ''), say: [['sk', 'Doplň správne písmeno.']] });
  };
  const fillTopic = (bank) => () => fill(pick(bank));

  /* Výber kategórie z pevného zoznamu kategórií. */
  const categorize = (bank, question, cats) => () => {
    const [word, cat] = pick(bank);
    return q(question.replace('%', word), cat, sample(cats.filter((c) => c !== cat), 3));
  };

  // ---------- banky ----------
  const SAMOHLASKY = ['a', 'e', 'i', 'o', 'u', 'y', 'á', 'é', 'í', 'ó', 'ú', 'ý', 'ä'];
  const SPOLUHLASKY = ['b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'z', 'č', 'š', 'ž'];

  const SLABIKY = [
    ['pes', 1], ['dom', 1], ['strom', 1], ['vlak', 1], ['mama', 2], ['auto', 2], ['kocka', 2], ['lopta', 2],
    ['ryba', 2], ['okno', 2], ['mačka', 2], ['voda', 2], ['ruka', 2], ['babička', 3], ['krokodíl', 3], ['kamarát', 3],
    ['lienočka', 3], ['zmrzlina', 3], ['čokoláda', 4], ['televízor', 4], ['paradajka', 4], ['motorka', 3], ['banán', 2], ['jahoda', 3],
  ];

  const PRVE = [
    ['🐶', 'pes'], ['🐱', 'mačka'], ['🍎', 'jablko'], ['🏠', 'dom'], ['🚗', 'auto'], ['🐟', 'ryba'], ['🦆', 'kačka'],
    ['🐭', 'myš'], ['🍌', 'banán'], ['🐸', 'žaba'], ['🦉', 'sova'], ['🎈', 'balón'], ['⭐', 'hviezda'], ['🌙', 'mesiac'],
    ['🐝', 'včela'], ['🐘', 'slon'], ['🦊', 'líška'], ['🥕', 'mrkva'], ['🍐', 'hruška'], ['🐢', 'korytnačka'], ['🌷', 'tulipán'],
    ['🦁', 'lev'], ['🍓', 'jahoda'], ['🐻', 'medveď'], ['🚂', 'vlak'], ['🧀', 'syr'], ['🍋', 'citrón'], ['🐐', 'koza'],
  ];

  const SPOLUHLASKY_DRUH = [
    ['h', 'tvrdá'], ['ch', 'tvrdá'], ['k', 'tvrdá'], ['g', 'tvrdá'], ['d', 'tvrdá'], ['t', 'tvrdá'], ['n', 'tvrdá'], ['l', 'tvrdá'],
    ['c', 'mäkká'], ['č', 'mäkká'], ['dž', 'mäkká'], ['š', 'mäkká'], ['ž', 'mäkká'], ['j', 'mäkká'], ['ď', 'mäkká'], ['ť', 'mäkká'], ['ň', 'mäkká'], ['ľ', 'mäkká'],
    ['b', 'obojaká'], ['m', 'obojaká'], ['p', 'obojaká'], ['r', 'obojaká'], ['s', 'obojaká'], ['v', 'obojaká'], ['z', 'obojaká'], ['f', 'obojaká'],
  ];

  const TVRDE_MAKKE = [
    'k[y]tica', 'h[y]dina', 'ch[y]ba', 'ch[y]tiť', 'k[y]slý', 'k[ý]chať', 't[y]gr', 'd[y]ňa', 'd[y]m', 'l[y]žica', 'l[y]žiar', 'g[y]mnastika',
    'č[i]stý', 'š[i]pka', 'ž[i]rafa', 'ž[i]vot', 'c[i]buľa', 'č[i]tanka', 'š[i]ška', 'c[i]rkus', 'ž[i]ť', 'c[i]tlivý', 'č[í]slo', 'š[í]p',
  ];

  const ABECEDA = ['auto', 'banán', 'citrón', 'dom', 'farba', 'guľa', 'hrad', 'ihla', 'jablko', 'kniha', 'lopta', 'mama', 'noc', 'okno', 'pero', 'ruka', 'sova', 'tráva', 'ucho', 'voda', 'zebra'];

  const VYBRANE_BM = [
    'b[y]ť', 'b[y]lina', 'b[y]strý', 'ob[y]čaj', 'b[y]vol', 'kob[y]la', 'b[ý]k', 'b[y]dlisko', 'b[y]t', 'nab[y]tok', 'b[y]linkár',
    'm[y]dlo', 'm[y]š', 'm[y]slieť', 'm[ý]liť sa', 'hm[y]z', 'priem[y]sel', 'm[y]ť riad', 'm[y]kať',
    'b[i]cykel', 'b[i]ť (udrieť)', 'b[i]tka', 'b[i]ely', 'm[i]sa', 'm[i]nca', 'm[i]lý', 'm[i]núta', 'm[i]er',
  ];

  const VYBRANE_PRSVZ = [
    'p[y]tať sa', 'p[y]cha', 'p[y]sk', 'p[y]tliak', 'kop[y]to', 'pl[y]tký', 'p[ý]r',
    'r[y]ba', 'r[y]chlo', 'r[y]tier', 'r[y]ža', 'r[y]čať', 'r[y]dlo', 'r[y]šavý',
    's[y]r', 's[y]n', 's[ý]korka', 's[ý]ty', 's[y]pať', 's[y]chravo', 'pos[y]pať',
    'v[y]soký', 'v[y]dra', 'v[y]sávač', 'v[ý]skať', 'v[y]žla',
    'z[y]vať', 'jaz[y]k', 'naz[ý]vať', 'oz[ý]vať sa',
    'p[i]ť vodu', 'r[i]eka', 's[i]la', 'v[i]dlička', 'z[i]ma', 'p[i]vnica', 's[i]to', 'z[i]sk',
  ];

  const SLOVNE_DRUHY_ZAKLAD = [
    ['stolička', 'podstatné meno'], ['mesto', 'podstatné meno'], ['kamarát', 'podstatné meno'], ['jablko', 'podstatné meno'], ['rieka', 'podstatné meno'],
    ['veselý', 'prídavné meno'], ['zelená', 'prídavné meno'], ['vysoký', 'prídavné meno'], ['sladké', 'prídavné meno'], ['rýchly', 'prídavné meno'],
    ['skáče', 'sloveso'], ['čítať', 'sloveso'], ['beží', 'sloveso'], ['spievali', 'sloveso'], ['píšem', 'sloveso'],
    ['päť', 'číslovka'], ['druhý', 'číslovka'], ['sto', 'číslovka'], ['tri', 'číslovka'],
  ];

  const ROD = [
    ['stolička', 'ženský'], ['kniha', 'ženský'], ['ruža', 'ženský'], ['kosť', 'ženský'], ['ulica', 'ženský'], ['lavica', 'ženský'],
    ['strom', 'mužský'], ['chlapec', 'mužský'], ['dub', 'mužský'], ['hrad', 'mužský'], ['otec', 'mužský'], ['stroj', 'mužský'],
    ['mesto', 'stredný'], ['srdce', 'stredný'], ['dievča', 'stredný'], ['vajce', 'stredný'], ['okno', 'stredný'], ['šteňa', 'stredný'], ['more', 'stredný'],
  ];

  const DRUHY = ['podstatné meno', 'prídavné meno', 'zámeno', 'číslovka', 'sloveso', 'príslovka', 'predložka', 'spojka', 'častica', 'citoslovce'];
  const SLOVNE_DRUHY = [
    ['škola', 'podstatné meno'], ['Dunaj', 'podstatné meno'], ['priateľstvo', 'podstatné meno'],
    ['pekný', 'prídavné meno'], ['otcov', 'prídavné meno'], ['drevená', 'prídavné meno'],
    ['ja', 'zámeno'], ['môj', 'zámeno'], ['tento', 'zámeno'], ['niekto', 'zámeno'],
    ['sedem', 'číslovka'], ['tretí', 'číslovka'], ['dvakrát', 'číslovka'],
    ['bežať', 'sloveso'], ['spíme', 'sloveso'], ['písal', 'sloveso'],
    ['rýchlo', 'príslovka'], ['včera', 'príslovka'], ['doma', 'príslovka'], ['hore', 'príslovka'],
    ['na', 'predložka'], ['pod', 'predložka'], ['bez', 'predložka'], ['k', 'predložka'],
    ['a', 'spojka'], ['ale', 'spojka'], ['pretože', 'spojka'], ['alebo', 'spojka'],
    ['nech', 'častica'], ['áno', 'častica'], ['asi', 'častica'], ['len', 'častica'],
    ['haf', 'citoslovce'], ['jaj', 'citoslovce'], ['bum', 'citoslovce'], ['hurá', 'citoslovce'],
  ];

  const VLASTNE = ['dunaj', 'tatry', 'košice', 'peter', 'slovensko', 'hron', 'žilina', 'mária', 'európa', 'bratislava', 'jano', 'kriváň'];
  const VSEOBECNE = ['rieka', 'hory', 'mesto', 'chlapec', 'krajina', 'potok', 'dievča', 'kontinent', 'pes', 'stôl', 'kopec', 'jazero'];

  const PADY = ['nominatív', 'genitív', 'datív', 'akuzatív', 'lokál', 'inštrumentál'];
  const PADY_BANK = [
    ['Pes šteká.', 'pes', 'nominatív'], ['Mama varí.', 'mama', 'nominatív'], ['Sneh padá.', 'sneh', 'nominatív'],
    ['Čaj bez cukru.', 'cukru', 'genitív'], ['Darček od babky.', 'babky', 'genitív'], ['Idem do školy.', 'školy', 'genitív'],
    ['Idem k babke.', 'babke', 'datív'], ['Pomáham kamarátovi.', 'kamarátovi', 'datív'], ['Kráčam oproti otcovi.', 'otcovi', 'datív'],
    ['Vidím psa.', 'psa', 'akuzatív'], ['Čítam knihu.', 'knihu', 'akuzatív'], ['Hľadám loptu.', 'loptu', 'akuzatív'],
    ['Rozprávam o škole.', 'škole', 'lokál'], ['Býva v meste.', 'meste', 'lokál'], ['Píšem o lete.', 'lete', 'lokál'],
    ['Idem s kamarátom.', 's kamarátom', 'inštrumentál'], ['Píšem perom.', 'perom', 'inštrumentál'], ['Lietadlo letí nad mestom.', 'mestom', 'inštrumentál'],
  ];

  const CASY = [
    ['pôjdem', 'budúci'], ['budem čítať', 'budúci'], ['napíšem', 'budúci'], ['zaspievame', 'budúci'],
    ['čítam', 'prítomný'], ['beží', 'prítomný'], ['spievame', 'prítomný'], ['píšeš', 'prítomný'],
    ['išiel', 'minulý'], ['čítala som', 'minulý'], ['spievali', 'minulý'], ['písal', 'minulý'],
  ];

  const STUPNE = [
    ['dobrý', 'lepší', ['dobrejší', 'najlepší', 'dobrší']], ['zlý', 'horší', ['zlejší', 'najhorší', 'zlší']],
    ['veľký', 'väčší', ['veľkejší', 'najväčší', 'veľkší']], ['malý', 'menší', ['malejší', 'najmenší', 'malší']],
    ['pekný', 'krajší', ['peknejší', 'najkrajší', 'peknší']], ['vysoký', 'vyšší', ['vysokejší', 'najvyšší', 'vysokší']],
    ['múdry', 'múdrejší', ['múdrší', 'najmúdrejší', 'viac múdry']], ['rýchly', 'rýchlejší', ['rýchlší', 'najrýchlejší', 'rýchly viac']],
  ];

  const SYNONYMA = [
    ['veľký', 'obrovský', ['malý', 'drobný', 'tichý']], ['pekný', 'krásny', ['škaredý', 'smutný', 'starý']],
    ['rýchly', 'svižný', ['pomalý', 'lenivý', 'ťažký']], ['hovoriť', 'rozprávať', ['mlčať', 'počúvať', 'spať']],
    ['smutný', 'zarmútený', ['veselý', 'šťastný', 'hlasný']], ['dom', 'budova', ['strom', 'cesta', 'okno']],
    ['bojazlivý', 'ustráchaný', ['odvážny', 'smelý', 'hrdý']], ['kamarát', 'priateľ', ['nepriateľ', 'sused', 'cudzinec']],
  ];
  const ANTONYMA = [
    ['veľký', 'malý', ['obrovský', 'široký', 'vysoký']], ['deň', 'noc', ['ráno', 'poludnie', 'svetlo']],
    ['teplý', 'studený', ['horúci', 'vlažný', 'slnečný']], ['starý', 'mladý', ['dávny', 'pôvodný', 'múdry']],
    ['otvoriť', 'zatvoriť', ['odomknúť', 'vojsť', 'odísť']], ['veselý', 'smutný', ['radostný', 'šťastný', 'hlasný']],
    ['hore', 'dole', ['vysoko', 'navrchu', 'vedľa']], ['tvrdý', 'mäkký', ['pevný', 'ťažký', 'drsný']],
  ];

  const VETY = [
    ['Malý pes veselo šteká.', 'pes', 'šteká', ['malý', 'veselo']],
    ['Babka pečie chutné koláče.', 'babka', 'pečie', ['chutné', 'koláče']],
    ['Deti sa hrajú na ihrisku.', 'deti', 'hrajú sa', ['ihrisku', 'na']],
    ['Ráno svietilo slnko.', 'slnko', 'svietilo', ['ráno']],
    ['Starý otec číta noviny.', 'otec', 'číta', ['starý', 'noviny']],
    ['Vtáky odlietajú na juh.', 'vtáky', 'odlietajú', ['juh', 'na']],
    ['Moja sestra pekne spieva.', 'sestra', 'spieva', ['moja', 'pekne']],
    ['V lese rastú vysoké stromy.', 'stromy', 'rastú', ['lese', 'vysoké']],
  ];

  const LIT_DRUHY = [
    ['báseň o láske', 'lyrika'], ['óda', 'lyrika'], ['pieseň', 'lyrika'], ['elégia', 'lyrika'],
    ['rozprávka', 'epika'], ['povesť', 'epika'], ['bájka', 'epika'], ['román', 'epika'], ['poviedka', 'epika'],
    ['komédia', 'dráma'], ['tragédia', 'dráma'], ['činohra', 'dráma'],
  ];

  const PROSTRIEDKY = ['prirovnanie', 'zosobnenie', 'metafora', 'epiteton', 'hyperbola', 'rečnícka otázka'];
  const PROSTRIEDKY_BANK = [
    ['biely ako sneh', 'prirovnanie'], ['silný ako medveď', 'prirovnanie'], ['rýchly ako vietor', 'prirovnanie'],
    ['slnko sa usmieva', 'zosobnenie'], ['vietor spieva', 'zosobnenie'], ['stromy šepkajú', 'zosobnenie'],
    ['zlaté ruky', 'metafora'], ['more ľudí', 'metafora'], ['jeseň života', 'metafora'],
    ['tichá noc', 'epiteton'], ['zelená tráva', 'epiteton'], ['jasné hviezdy', 'epiteton'],
    ['vyplakala more sĺz', 'hyperbola'], ['hovoril som ti to tisíckrát', 'hyperbola'], ['umieram od hladu', 'hyperbola'],
    ['Kto by nemiloval svoj domov?', 'rečnícka otázka'], ['Či je krajšia zem na svete?', 'rečnícka otázka'],
  ];

  const SUVETIA = [
    ['Prší, preto zostanem doma.', 'súvetie'], ['Mama varí a otec umýva riad.', 'súvetie'], ['Viem, že prídeš.', 'súvetie'],
    ['Keď vyjde slnko, pôjdeme von.', 'súvetie'], ['Učil sa, ale skúšku nezvládol.', 'súvetie'],
    ['Pes beží po lúke.', 'jednoduchá veta'], ['Zajtra pôjdeme do kina.', 'jednoduchá veta'], ['Babka a dedko sedia na lavičke.', 'jednoduchá veta'],
    ['Večer sme čítali zaujímavú knihu.', 'jednoduchá veta'], ['V záhrade kvitnú ruže a tulipány.', 'jednoduchá veta'],
  ];

  const SLOH = [
    ['Postup, ako niečo urobiť (napr. upiecť koláč).', 'návod'], ['Príbeh so zápletkou a rozuzlením.', 'rozprávanie'],
    ['Znaky osoby, veci alebo miesta.', 'opis'], ['Krátka správa pre niekoho, kto nie je doma.', 'odkaz'],
    ['Žiadosť adresovaná úradu alebo škole.', 'žiadosť'], ['Stručný prehľad o mojom živote a vzdelaní.', 'životopis'],
    ['Pozvanie na podujatie s miestom a časom.', 'pozvánka'], ['Vyjadrenie a obhájenie vlastného názoru.', 'úvaha'],
  ];
  const SLOH_OPTS = ['návod', 'rozprávanie', 'opis', 'odkaz', 'žiadosť', 'životopis', 'pozvánka', 'úvaha'];

  // ---------- témy podľa ročníkov ----------
  const G = {
    1: [
      { id: 'samohlasky', name: 'Samohlásky', icon: '🅰️', gen: () => q('Ktoré písmeno je samohláska?', pick(SAMOHLASKY), sample(SPOLUHLASKY, 3)) },
      { id: 'prve', name: 'Prvé písmeno', icon: '🔤', gen: () => { const [e, w] = pick(PRVE); const L = w[0].toUpperCase(); return q(`Akým písmenom začína slovo?`, L, sample('ABCDEFGHJKLMNOPRSTUVZŽ'.split('').filter((x) => x !== L), 3), { big: e, after: w.toUpperCase(), say: [['sk', `Akým písmenom začína slovo ${w}?`]] }); } },
      { id: 'slabiky', name: 'Slabiky', icon: '👏', gen: () => { const [w, n] = pick(SLABIKY); return q(`Koľko slabík má slovo?`, n, [1, 2, 3, 4, 5].filter((x) => x !== n), { big: w.toUpperCase(), say: [['sk', `Koľko slabík má slovo ${w}?`]] }); } },
    ],
    2: [
      { id: 'druhspol', name: 'Tvrdé, mäkké, obojaké', icon: '🧱', gen: () => { const [l, d] = pick(SPOLUHLASKY_DRUH); return q(`Aká je spoluhláska „${l}“?`, d, ['tvrdá', 'mäkká', 'obojaká']); } },
      { id: 'iy', name: 'i/y po tvrdých a mäkkých', icon: '✏️', gen: fillTopic(TVRDE_MAKKE) },
      { id: 'abeceda', name: 'Abeceda', icon: '🔠', gen: () => { const w = sample(ABECEDA, 4); const first = w.slice().sort((a, b) => ABECEDA.indexOf(a) - ABECEDA.indexOf(b))[0]; return q('Ktoré slovo je v abecede prvé?', first, w); } },
    ],
    3: [
      { id: 'vybrane_bm', name: 'Vybrané slová po b a m', icon: '📘', gen: fillTopic(VYBRANE_BM) },
      { id: 'druhy3', name: 'Slovné druhy', icon: '🏷️', gen: categorize(SLOVNE_DRUHY_ZAKLAD, 'Aký slovný druh je slovo „%“?', ['podstatné meno', 'prídavné meno', 'sloveso', 'číslovka']) },
      { id: 'abeceda3', name: 'Abeceda', icon: '🔠', gen: () => { const w = sample(ABECEDA, 4); const last = w.slice().sort((a, b) => ABECEDA.indexOf(b) - ABECEDA.indexOf(a))[0]; return q('Ktoré slovo je v abecede posledné?', last, w); } },
    ],
    4: [
      { id: 'vybrane_prsvz', name: 'Vybrané slová po p, r, s, v, z', icon: '📗', gen: fillTopic(VYBRANE_PRSVZ) },
      { id: 'rod', name: 'Rod podstatných mien', icon: '👫', gen: categorize(ROD, 'Aký rod má podstatné meno „%“?', ['mužský', 'ženský', 'stredný']) },
      { id: 'vlastne', name: 'Vlastné podstatné mená', icon: '🗺️', gen: () => q('Ktoré slovo je vlastné podstatné meno (píšeme ho s veľkým písmenom)?', pick(VLASTNE), sample(VSEOBECNE, 3)) },
    ],
    5: [
      { id: 'druhy5', name: 'Všetky slovné druhy', icon: '🏷️', gen: categorize(SLOVNE_DRUHY, 'Aký slovný druh je slovo „%“?', DRUHY) },
      { id: 'vybrane_vsetky', name: 'Vybrané slová – opakovanie', icon: '📚', gen: fillTopic(VYBRANE_BM.concat(VYBRANE_PRSVZ)) },
      { id: 'rod5', name: 'Rod podstatných mien', icon: '👫', gen: categorize(ROD, 'Aký rod má podstatné meno „%“?', ['mužský', 'ženský', 'stredný']) },
    ],
    6: [
      { id: 'pady', name: 'Pády', icon: '🔄', gen: () => { const [s, w, p] = pick(PADY_BANK); return q(`V akom páde je „${w}“?\n${s}`, p, sample(PADY.filter((x) => x !== p), 3)); } },
      { id: 'casy', name: 'Slovesný čas', icon: '⏰', gen: categorize(CASY, 'V akom čase je sloveso „%“?', ['minulý', 'prítomný', 'budúci']) },
      { id: 'stupne', name: 'Stupňovanie prídavných mien', icon: '📶', gen: () => { const [z, d, w] = pick(STUPNE); return q(`Aký je 2. stupeň prídavného mena „${z}“?`, d, w); } },
    ],
    7: [
      { id: 'synonyma', name: 'Synonymá', icon: '🤝', gen: () => { const [w, a, x] = pick(SYNONYMA); return q(`Ktoré slovo má podobný význam ako „${w}“?`, a, x); } },
      { id: 'antonyma', name: 'Antonymá', icon: '↔️', gen: () => { const [w, a, x] = pick(ANTONYMA); return q(`Ktoré slovo má opačný význam ako „${w}“?`, a, x); } },
      {
        id: 'vetne', name: 'Podmet a prísudok', icon: '🧩',
        gen: () => {
          const [s, pod, pris, other] = pick(VETY);
          if (Math.random() < 0.5) return q(`Čo je podmet vo vete?\n${s}`, pod, [pris, ...other]);
          return q(`Čo je prísudok vo vete?\n${s}`, pris, [pod, ...other]);
        },
      },
    ],
    8: [
      { id: 'litdruhy', name: 'Literárne druhy', icon: '📜', gen: categorize(LIT_DRUHY, 'Do akého literárneho druhu patrí: %?', ['lyrika', 'epika', 'dráma']) },
      { id: 'prostriedky', name: 'Umelecké prostriedky', icon: '🎨', gen: categorize(PROSTRIEDKY_BANK, 'Aký umelecký prostriedok je „%“?', PROSTRIEDKY) },
      { id: 'pady8', name: 'Pády – opakovanie', icon: '🔄', gen: () => { const [s, w, p] = pick(PADY_BANK); return q(`V akom páde je „${w}“?\n${s}`, p, sample(PADY.filter((x) => x !== p), 3)); } },
    ],
    9: [
      { id: 'suvetie', name: 'Jednoduchá veta a súvetie', icon: '🔗', gen: categorize(SUVETIA, 'Je to jednoduchá veta, alebo súvetie?\n%', ['jednoduchá veta', 'súvetie']) },
      { id: 'sloh', name: 'Slohové útvary', icon: '✍️', gen: () => { const [d, a] = pick(SLOH); return q(`Ktorý slohový útvar to je?\n${d}`, a, sample(SLOH_OPTS.filter((x) => x !== a), 3)); } },
      { id: 'prostriedky9', name: 'Umelecké prostriedky', icon: '🎨', gen: categorize(PROSTRIEDKY_BANK, 'Aký umelecký prostriedok je „%“?', PROSTRIEDKY) },
      { id: 'pravopis9', name: 'Pravopis – veľké opakovanie', icon: '📚', gen: fillTopic(VYBRANE_BM.concat(VYBRANE_PRSVZ, TVRDE_MAKKE)) },
    ],
  };

  M.SUBJECTS = M.SUBJECTS || {};
  M.SUBJECTS.sk = { id: 'sk', name: ['Slovenčina', 'Slovenština'], icon: '📖', color: '#dc2626', grades: G, lang: 'sk' };
})();
