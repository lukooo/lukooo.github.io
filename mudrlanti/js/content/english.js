/* Mudrlanti – Angličtina 1. – 9. ročník
 * Slovíčka: [anglicky, slovensky, česky, emoji (nepovinné)]
 *
 * Každá otázka má `say` – úseky [jazyk, text], ktoré hra prečíta nahlas: zadanie hlasom
 * v jazyku hry (čeština / slovenčina), anglické slová anglickým hlasom.
 * V režime „celé po anglicky“ (c.enAll) je zadanie napísané aj prečítané po anglicky.
 */
(function () {
  const { pick, q, sample } = M.U;
  const D = M.U.ctx('cs');
  const blank = (s) => s.replace('___', '…');
  const native = (w, c) => (c.lang === 'cs' ? w[2] : w[1]);

  /** Téma so slovíčkami – striedajú sa 3 typy otázok. */
  const vocab = (id, name, icon, words) => ({
    id, name, icon,
    gen(c = D) {
      const w = pick(words);
      const others = sample(words.filter((x) => x !== w), 3);
      const enOpts = others.map((o) => o[0]);
      const pic = w[3];
      const mode = Math.random();
      const L = c.lang;
      if (c.enAll) {
        // celé po anglicky: obrázok, preklad slova z materinčiny, počúvanie
        if (pic && mode < 0.34) {
          return q('What is this?', w[0], enOpts, { big: pic, speakAfter: w[0], say: [['en', 'What is this?']], en: true });
        }
        if (mode < 0.67) {
          return q(`How do you say „${native(w, c)}“ in English?`, w[0], enOpts, { speakAfter: w[0], say: [['en', 'How do you say'], [L, native(w, c)], ['en', 'in English?']], en: true });
        }
        return q('Listen! Which word do you hear?', w[0], enOpts, { big: '🎧', speak: w[0], speakAfter: w[0], say: [['en', 'Listen! Which word do you hear?'], ['en', w[0]]], en: true });
      }
      if (pic && mode < 0.34) {
        const t = c.T('Čo je to po anglicky?', 'Co je to anglicky?');
        return q(t, w[0], enOpts, { big: pic, speakAfter: w[0], say: [[L, t]] });
      }
      if (mode < 0.67) {
        const t = c.T(`Ako sa po anglicky povie „${w[1]}“?`, `Jak se anglicky řekne „${w[2]}“?`);
        return q(t, w[0], enOpts, { speakAfter: w[0], say: [[L, t.replace(/[„“]/g, '')]] });
      }
      const t = c.T('Čo znamená slovo', 'Co znamená slovo');
      return q(`${t} „${w[0]}“?`, native(w, c), others.map((o) => native(o, c)), { big: w[0], speak: w[0], say: [[L, t], ['en', w[0]]] });
    },
  });

  /** Gramatická téma z banky: [veta s ___, správne, [nesprávne]] */
  const grammar = (id, name, icon, bank, task) => ({
    id, name, icon,
    gen(c = D) {
      const [s, a, w] = pick(bank);
      const t = c.enAll ? task[2] : c.T(task[0], task[1]);
      return q(`${t}\n${s}`, a, w, { speakAfter: s.replace('___', a), say: [[c.enAll ? 'en' : c.lang, t], ['en', blank(s)]], en: !!c.enAll });
    },
  });
  const FORM = ['Doplň správny tvar:', 'Doplň správný tvar:', 'Choose the correct form:'];
  const WORD = ['Doplň správne slovo:', 'Doplň správné slovo:', 'Choose the correct word:'];
  const PREP = ['Doplň predložku:', 'Doplň předložku:', 'Choose the preposition:'];

  // ---------- slovíčka: [en, sk, cs, emoji] ----------
  const COLORS = [['red', 'červená', 'červená', '🔴'], ['blue', 'modrá', 'modrá', '🔵'], ['green', 'zelená', 'zelená', '🟢'], ['yellow', 'žltá', 'žlutá', '🟡'], ['black', 'čierna', 'černá', '⚫'], ['white', 'biela', 'bílá', '⚪'], ['orange', 'oranžová', 'oranžová', '🟠'], ['purple', 'fialová', 'fialová', '🟣'], ['brown', 'hnedá', 'hnědá', '🟤'], ['pink', 'ružová', 'růžová', '🩷']];
  const NUMBERS = [['one', 'jeden', 'jedna', '1'], ['two', 'dva', 'dva', '2'], ['three', 'tri', 'tři', '3'], ['four', 'štyri', 'čtyři', '4'], ['five', 'päť', 'pět', '5'], ['six', 'šesť', 'šest', '6'], ['seven', 'sedem', 'sedm', '7'], ['eight', 'osem', 'osm', '8'], ['nine', 'deväť', 'devět', '9'], ['ten', 'desať', 'deset', '10']];
  const ANIMALS = [['dog', 'pes', 'pes', '🐶'], ['cat', 'mačka', 'kočka', '🐱'], ['bird', 'vták', 'pták', '🐦'], ['fish', 'ryba', 'ryba', '🐟'], ['cow', 'krava', 'kráva', '🐮'], ['horse', 'kôň', 'kůň', '🐴'], ['pig', 'prasa', 'prase', '🐷'], ['duck', 'kačka', 'kachna', '🦆'], ['mouse', 'myš', 'myš', '🐭'], ['rabbit', 'zajac', 'králík', '🐰'], ['frog', 'žaba', 'žába', '🐸'], ['lion', 'lev', 'lev', '🦁']];
  const FAMILY = [['mother', 'mama', 'maminka', '👩'], ['father', 'otec', 'tatínek', '👨'], ['sister', 'sestra', 'sestra', '👧'], ['brother', 'brat', 'bratr', '👦'], ['grandma', 'babka', 'babička', '👵'], ['grandpa', 'dedko', 'dědeček', '👴'], ['baby', 'bábätko', 'miminko', '👶']];
  const BODY = [['head', 'hlava', 'hlava', '🙂'], ['eye', 'oko', 'oko', '👁️'], ['ear', 'ucho', 'ucho', '👂'], ['nose', 'nos', 'nos', '👃'], ['mouth', 'ústa', 'pusa', '👄'], ['hand', 'ruka', 'ruka', '✋'], ['leg', 'noha', 'noha', '🦵'], ['foot', 'chodidlo', 'chodidlo', '🦶'], ['tooth', 'zub', 'zub', '🦷']];
  const FOOD = [['apple', 'jablko', 'jablko', '🍎'], ['bread', 'chlieb', 'chleba', '🍞'], ['milk', 'mlieko', 'mléko', '🥛'], ['water', 'voda', 'voda', '💧'], ['cake', 'koláč', 'dort', '🍰'], ['egg', 'vajce', 'vejce', '🥚'], ['cheese', 'syr', 'sýr', '🧀'], ['banana', 'banán', 'banán', '🍌'], ['carrot', 'mrkva', 'mrkev', '🥕'], ['ice cream', 'zmrzlina', 'zmrzlina', '🍦']];
  const SCHOOL = [['pencil', 'ceruzka', 'tužka', '✏️'], ['pen', 'pero', 'propiska', '🖊️'], ['book', 'kniha', 'kniha', '📕'], ['schoolbag', 'aktovka', 'aktovka', '🎒'], ['ruler', 'pravítko', 'pravítko', '📏'], ['scissors', 'nožnice', 'nůžky', '✂️'], ['teacher', 'učiteľ', 'učitel', '🧑‍🏫'], ['chair', 'stolička', 'židle', '🪑'], ['computer', 'počítač', 'počítač', '💻'], ['clock', 'hodiny', 'hodiny', '🕒']];
  const CLOTHES = [['T-shirt', 'tričko', 'tričko', '👕'], ['trousers', 'nohavice', 'kalhoty', '👖'], ['dress', 'šaty', 'šaty', '👗'], ['shoes', 'topánky', 'boty', '👟'], ['hat', 'klobúk', 'klobouk', '👒'], ['socks', 'ponožky', 'ponožky', '🧦'], ['coat', 'kabát', 'kabát', '🧥'], ['gloves', 'rukavice', 'rukavice', '🧤'], ['scarf', 'šál', 'šála', '🧣']];
  const HOUSE = [['kitchen', 'kuchyňa', 'kuchyně', '🍳'], ['bedroom', 'spálňa', 'ložnice', '🛏️'], ['bathroom', 'kúpeľňa', 'koupelna', '🛁'], ['door', 'dvere', 'dveře', '🚪'], ['window', 'okno', 'okno', '🪟'], ['table', 'stôl', 'stůl'], ['garden', 'záhrada', 'zahrada', '🌻'], ['sofa', 'gauč', 'gauč', '🛋️']];
  const DAYS = [['Monday', 'pondelok', 'pondělí'], ['Tuesday', 'utorok', 'úterý'], ['Wednesday', 'streda', 'středa'], ['Thursday', 'štvrtok', 'čtvrtek'], ['Friday', 'piatok', 'pátek'], ['Saturday', 'sobota', 'sobota'], ['Sunday', 'nedeľa', 'neděle']];
  const MONTHS = [['January', 'január', 'leden'], ['February', 'február', 'únor'], ['March', 'marec', 'březen'], ['April', 'apríl', 'duben'], ['May', 'máj', 'květen'], ['June', 'jún', 'červen'], ['July', 'júl', 'červenec'], ['August', 'august', 'srpen'], ['September', 'september', 'září'], ['October', 'október', 'říjen'], ['November', 'november', 'listopad'], ['December', 'december', 'prosinec']];
  const WEATHER = [['sunny', 'slnečno', 'slunečno', '☀️'], ['rainy', 'daždivo', 'deštivo', '🌧️'], ['windy', 'veterno', 'větrno', '💨'], ['snowy', 'sneží', 'sněží', '❄️'], ['cloudy', 'zamračené', 'zataženo', '☁️'], ['stormy', 'búrka', 'bouřka', '⛈️'], ['hot', 'horúco', 'horko', '🥵'], ['cold', 'chladno', 'zima', '🥶']];
  const VERBS = [['run', 'bežať', 'běhat', '🏃'], ['jump', 'skákať', 'skákat', '🤸'], ['swim', 'plávať', 'plavat', '🏊'], ['read', 'čítať', 'číst', '📖'], ['write', 'písať', 'psát', '✍️'], ['sing', 'spievať', 'zpívat', '🎤'], ['eat', 'jesť', 'jíst', '🍽️'], ['drink', 'piť', 'pít', '🥤'], ['sleep', 'spať', 'spát', '😴'], ['play', 'hrať sa', 'hrát si', '🎮'], ['dance', 'tancovať', 'tancovat', '💃'], ['cook', 'variť', 'vařit', '👩‍🍳']];
  const JOBS = [['doctor', 'lekár', 'lékař', '🧑‍⚕️'], ['teacher', 'učiteľ', 'učitel', '🧑‍🏫'], ['farmer', 'farmár', 'farmář', '🧑‍🌾'], ['driver', 'vodič', 'řidič', '🚕'], ['cook', 'kuchár', 'kuchař', '🧑‍🍳'], ['firefighter', 'hasič', 'hasič', '🧑‍🚒'], ['police officer', 'policajt', 'policista', '👮'], ['pilot', 'pilot', 'pilot', '🧑‍✈️'], ['singer', 'spevák', 'zpěvák', '🧑‍🎤']];
  const TOWN = [['library', 'knižnica', 'knihovna', '📚'], ['hospital', 'nemocnica', 'nemocnice', '🏥'], ['post office', 'pošta', 'pošta', '🏤'], ['station', 'stanica', 'nádraží', '🚉'], ['bank', 'banka', 'banka', '🏦'], ['museum', 'múzeum', 'muzeum', '🏛️'], ['park', 'park', 'park', '🌳'], ['supermarket', 'supermarket', 'supermarket', '🛒'], ['cinema', 'kino', 'kino', '🎬'], ['church', 'kostol', 'kostel', '⛪']];
  const FEELINGS = [['happy', 'šťastný', 'šťastný', '😀'], ['sad', 'smutný', 'smutný', '😢'], ['angry', 'nahnevaný', 'naštvaný', '😠'], ['tired', 'unavený', 'unavený', '🥱'], ['scared', 'vystrašený', 'vyděšený', '😨'], ['bored', 'znudený', 'znuděný', '😑'], ['excited', 'nadšený', 'nadšený', '🤩'], ['surprised', 'prekvapený', 'překvapený', '😮'], ['proud', 'hrdý', 'hrdý'], ['worried', 'ustarostený', 'ustaraný', '😟']];
  const NATURE = [['mountain', 'hora', 'hora', '⛰️'], ['river', 'rieka', 'řeka', '🏞️'], ['forest', 'les', 'les', '🌲'], ['lake', 'jazero', 'jezero'], ['island', 'ostrov', 'ostrov', '🏝️'], ['desert', 'púšť', 'poušť', '🏜️'], ['sea', 'more', 'moře', '🌊'], ['volcano', 'sopka', 'sopka', '🌋'], ['waterfall', 'vodopád', 'vodopád'], ['field', 'pole', 'pole', '🌾']];
  const PHRASAL = [['look after', 'starať sa o', 'starat se o'], ['give up', 'vzdať sa', 'vzdát se'], ['find out', 'zistiť', 'zjistit'], ['turn on', 'zapnúť', 'zapnout'], ['turn off', 'vypnúť', 'vypnout'], ['get up', 'vstať', 'vstát'], ['put on', 'obliecť si', 'obléct si'], ['look for', 'hľadať', 'hledat'], ['give back', 'vrátiť', 'vrátit'], ['take off', 'vyzliecť si', 'svléct si'], ['come back', 'vrátiť sa', 'vrátit se'], ['wake up', 'zobudiť sa', 'probudit se']];

  // ---------- gramatika ----------
  const TO_BE = [
    ['I ___ a pupil.', 'am', ['is', 'are', 'be']], ['She ___ my sister.', 'is', ['am', 'are', 'be']], ['We ___ friends.', 'are', ['is', 'am', 'be']],
    ['They ___ at school.', 'are', ['is', 'am', 'be']], ['It ___ a cat.', 'is', ['are', 'am', 'be']], ['You ___ very kind.', 'are', ['is', 'am', 'be']],
    ['My dog ___ black.', 'is', ['are', 'am', 'be']], ['Tom and Anna ___ ten.', 'are', ['is', 'am', 'be']],
  ];
  const HAVE_GOT = [
    ['I ___ got a bike.', 'have', ['has', 'having', 'am']], ['She ___ got long hair.', 'has', ['have', 'is', 'having']],
    ['We ___ got a dog.', 'have', ['has', 'are', 'is']], ['He ___ got two brothers.', 'has', ['have', 'are', 'am']],
    ['They ___ got a big house.', 'have', ['has', 'is', 'am']], ['My cat ___ got green eyes.', 'has', ['have', 'are', 'am']],
  ];
  const PRESENT = [
    ['She ___ tennis every Sunday.', 'plays', ['is playing', 'play', 'played']], ['Look! The baby ___.', 'is sleeping', ['sleeps', 'sleep', 'slept']],
    ['I ___ to school every day.', 'go', ['am going', 'goes', 'going']], ['Be quiet! I ___ a book.', 'am reading', ['read', 'reads', 'reading']],
    ['He ___ milk.', "doesn't like", ["don't like", 'not like', "isn't like"]], ['___ you like pizza?', 'Do', ['Does', 'Are', 'Is']],
    ['My dad ___ in a bank.', 'works', ['work', 'is work', 'working']], ['They ___ football now.', 'are playing', ['play', 'plays', 'played']],
  ];
  const PREPOSITIONS = [
    ['The cat is ___ the box.', 'in', ['on', 'under', 'behind']], ['The book is ___ the table.', 'on', ['in', 'under', 'between']],
    ['The ball is ___ the chair.', 'under', ['on', 'in', 'next to']], ['The dog is ___ the tree.', 'behind', ['in front of', 'on', 'in']],
    ['The shop is ___ the bank.', 'next to', ['behind', 'under', 'in']], ['Tom sits ___ Anna and Eva.', 'between', ['next to', 'on', 'behind']],
  ];
  const IRREGULAR = [
    ['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['buy', 'bought'], ['come', 'came'], ['take', 'took'], ['make', 'made'], ['write', 'wrote'],
    ['drink', 'drank'], ['swim', 'swam'], ['run', 'ran'], ['sing', 'sang'], ['give', 'gave'], ['find', 'found'], ['think', 'thought'], ['have', 'had'],
  ];
  const COMPARE = [
    ['big', 'bigger', ['more big', 'biger', 'biggest']], ['good', 'better', ['gooder', 'best', 'more good']], ['bad', 'worse', ['badder', 'worst', 'more bad']],
    ['beautiful', 'more beautiful', ['beautifuller', 'most beautiful', 'beautifulest']], ['happy', 'happier', ['happyer', 'more happy', 'happiest']],
    ['small', 'smaller', ['more small', 'smallest', 'smaler']], ['interesting', 'more interesting', ['interestinger', 'most interesting', 'interestinger than']],
    ['fast', 'faster', ['more fast', 'fastest', 'fastter']], ['far', 'farther', ['farer', 'more far', 'farest']],
  ];
  const PERFECT = [
    ['I have never ___ sushi.', 'eaten', ['ate', 'eat', 'eating']], ['She has already ___ her homework.', 'done', ['did', 'do', 'doing']],
    ['Have you ever ___ to London?', 'been', ['was', 'be', 'went']], ['We ___ lived here since 2015.', 'have', ['has', 'are', 'did']],
    ['He has ___ his keys.', 'lost', ['lose', 'losed', 'losing']], ['They have just ___ home.', 'come', ['came', 'comed', 'coming']],
    ['I ___ seen this film before.', 'have', ['has', 'am', 'did']], ['She has ___ a letter to her friend.', 'written', ['wrote', 'write', 'writed']],
  ];
  const MODALS = [
    ['You ___ wear a seatbelt in the car.', 'must', ['can', 'may', 'would']], ['___ I open the window, please?', 'Can', ['Must', 'Should', 'Will']],
    ["You look ill. You ___ see a doctor.", 'should', ['can', 'may', 'will']], ["It's dangerous. You ___ swim here.", "mustn't", ["don't have to", 'can', 'should']],
    ['I ___ swim when I was five.', 'could', ['can', 'must', 'should']], ["It's Sunday. You ___ go to school.", "don't have to", ["mustn't", "can't", "shouldn't"]],
  ];
  const FUTURE = [
    ['Look at the clouds! It ___ rain.', 'is going to', ['will', 'goes to', 'is']], ["I'm thirsty. – I ___ get you some water.", "'ll", ['am going to', 'go to', 'was']],
    ['Next year I ___ be 14.', 'will', ['am going', 'go', 'was']], ["We've bought tickets. We ___ visit Prague.", 'are going to', ['will', 'go', 'went']],
    ['I think it ___ be sunny tomorrow.', 'will', ['is going', 'goes', 'was']], ['She has a ball. She ___ play football.', 'is going to', ['will to', 'goes', 'went']],
    ["The phone is ringing. – I ___ answer it!", "'ll", ['am going to', 'go to', 'was']], ['Maybe people ___ live on Mars one day.', 'will', ['are going', 'go to', 'were']],
    ['Watch out! You ___ fall!', 'are going to', ['will to', 'go', 'fell']], ['I promise I ___ call you.', 'will', ['am going', 'go to', 'called']],
  ];
  const CONDITIONALS = [
    ['If it rains, we ___ at home.', 'will stay', ['would stay', 'stayed', 'stay']], ['If I ___ rich, I would buy a boat.', 'were', ['am', 'will be', 'be']],
    ['If you heat ice, it ___.', 'melts', ['would melt', 'melted', 'melting']], ['If I had time, I ___ you.', 'would help', ['will help', 'help', 'helped']],
    ['If she studies, she ___ the test.', 'will pass', ['would pass', 'passed', 'passes']], ['What would you do if you ___ a million euros?', 'won', ['win', 'will win', 'would win']],
  ];
  const PASSIVE = [
    ['This house ___ in 1900.', 'was built', ['built', 'is building', 'was build']], ['English ___ all over the world.', 'is spoken', ['speaks', 'is speaking', 'spoken']],
    ['The letters ___ yesterday.', 'were sent', ['was sent', 'sent', 'are send']], ['The cake ___ by my mum.', 'was made', ['made', 'is make', 'was making']],
    ['Cars ___ in this factory.', 'are made', ['make', 'is made', 'are making']], ['The window ___ by the ball.', 'was broken', ['broke', 'was broke', 'is breaking']],
  ];

  const pastQ = {
    id: 'past', name: ['Minulý čas – nepravidelné slovesá', 'Minulý čas – nepravidelná slovesa'], icon: '⏪',
    gen(c = D) {
      const [inf, past] = pick(IRREGULAR);
      const wrongs = [inf + 'ed', ...sample(IRREGULAR.filter((x) => x[0] !== inf).map((x) => x[1]), 2)];
      const t = c.enAll ? 'What is the past tense of' : c.T('Aký je minulý čas slovesa', 'Jaký je minulý čas slovesa');
      return q(`${t} „${inf}“?`, past, wrongs, { speakAfter: `${inf}, ${past}`, say: [[c.enAll ? 'en' : c.lang, t], ['en', inf]], en: !!c.enAll });
    },
  };
  const compareQ = {
    id: 'compare', name: ['Stupňovanie prídavných mien', 'Stupňování přídavných jmen'], icon: '📶',
    gen(c = D) {
      const [a, x, w] = pick(COMPARE);
      const t = c.enAll ? 'What is the comparative of' : c.T('Aký je 2. stupeň slova', 'Jaký je 2. stupeň slova');
      return q(`${t} „${a}“?`, x, w, { speakAfter: `${a}, ${x}`, say: [[c.enAll ? 'en' : c.lang, t], ['en', a]], en: !!c.enAll });
    },
  };

  const G = {
    1: [vocab('colors', ['Farby', 'Barvy'], '🎨', COLORS), vocab('numbers', ['Čísla 1 – 10', 'Čísla 1 – 10'], '🔢', NUMBERS), vocab('animals', ['Zvieratká', 'Zvířátka'], '🐶', ANIMALS)],
    2: [vocab('family', ['Rodina', 'Rodina'], '👨‍👩‍👧', FAMILY), vocab('body', ['Telo', 'Tělo'], '🙂', BODY), vocab('food', ['Jedlo', 'Jídlo'], '🍎', FOOD)],
    3: [vocab('school', ['Škola', 'Škola'], '🎒', SCHOOL), vocab('clothes', ['Oblečenie', 'Oblečení'], '👕', CLOTHES), vocab('house', ['Dom', 'Dům'], '🏠', HOUSE)],
    4: [vocab('days', ['Dni v týždni', 'Dny v týdnu'], '📅', DAYS), vocab('months', ['Mesiace', 'Měsíce'], '🗓️', MONTHS), vocab('weather', ['Počasie', 'Počasí'], '⛅', WEATHER), grammar('tobe', ['Sloveso „to be“', 'Sloveso „to be“'], '🟰', TO_BE, FORM)],
    5: [vocab('verbs', ['Činnosti (slovesá)', 'Činnosti (slovesa)'], '🏃', VERBS), vocab('jobs', ['Povolania', 'Povolání'], '🧑‍⚕️', JOBS), grammar('havegot', ['Have got / has got', 'Have got / has got'], '🎁', HAVE_GOT, FORM), grammar('prep', ['Predložky', 'Předložky'], '📦', PREPOSITIONS, PREP)],
    6: [vocab('town', ['V meste', 'Ve městě'], '🏙️', TOWN), grammar('present', ['Prítomný čas jednoduchý a priebehový', 'Přítomný čas prostý a průběhový'], '⏳', PRESENT, FORM), vocab('nature6', ['Príroda', 'Příroda'], '🌲', NATURE)],
    7: [pastQ, compareQ, vocab('feelings', ['Pocity', 'Pocity'], '😀', FEELINGS)],
    8: [grammar('perfect', ['Predprítomný čas (present perfect)', 'Předpřítomný čas (present perfect)'], '✅', PERFECT, FORM), grammar('modals', ['Modálne slovesá', 'Modální slovesa'], '🔑', MODALS, WORD), grammar('future', ['Will / going to', 'Will / going to'], '🔮', FUTURE, FORM)],
    9: [grammar('cond', ['Podmienkové vety', 'Podmínkové věty'], '❓', CONDITIONALS, FORM), grammar('passive', ['Trpný rod (passive)', 'Trpný rod (passive)'], '🔁', PASSIVE, FORM), vocab('phrasal', ['Frázové slovesá', 'Frázová slovesa'], '🧷', PHRASAL)],
  };

  M.SUBJECTS = M.SUBJECTS || {};
  M.SUBJECTS.en = { id: 'en', name: ['Angličtina', 'Angličtina'], icon: '🗣️', color: '#059669', grades: G, english: true };
})();
