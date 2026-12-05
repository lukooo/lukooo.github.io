/* Mudrlanti – Angličtina 1. – 9. ročník
 * Slovíčka: [anglicky, slovensky, emoji (nepovinné)]
 * Pri slovíčkach aplikácia vie slovo aj vysloviť (🔊).
 */
(function () {
  const { pick, q, sample } = M.U;

  /** Téma so slovíčkami – striedajú sa 3 typy otázok. */
  const vocab = (id, name, icon, words) => ({
    id, name, icon,
    gen() {
      const w = pick(words);
      const others = sample(words.filter((x) => x !== w), 3);
      const mode = Math.random();
      if (w[2] && mode < 0.34) {
        return q('Čo je to po anglicky?', w[0], others.map((o) => o[0]), { big: w[2], speakAfter: w[0] });
      }
      if (mode < 0.67) {
        return q(`Ako sa po anglicky povie „${w[1]}“?`, w[0], others.map((o) => o[0]), { speakAfter: w[0] });
      }
      return q('Čo to znamená po slovensky?', w[1], others.map((o) => o[1]), { speak: w[0], big: w[0] });
    },
  });

  /** Gramatická téma z banky: [veta s ___, správne, [nesprávne]] */
  const grammar = (id, name, icon, bank, task) => ({
    id, name, icon,
    gen() {
      const [s, a, w] = pick(bank);
      return q(`${task}\n${s}`, a, w, { speakAfter: s.replace('___', a) });
    },
  });

  // ---------- slovíčka ----------
  const COLORS = [['red', 'červená', '🔴'], ['blue', 'modrá', '🔵'], ['green', 'zelená', '🟢'], ['yellow', 'žltá', '🟡'], ['black', 'čierna', '⚫'], ['white', 'biela', '⚪'], ['orange', 'oranžová', '🟠'], ['purple', 'fialová', '🟣'], ['brown', 'hnedá', '🟤'], ['pink', 'ružová', '🩷']];
  const NUMBERS = [['one', 'jeden', '1'], ['two', 'dva', '2'], ['three', 'tri', '3'], ['four', 'štyri', '4'], ['five', 'päť', '5'], ['six', 'šesť', '6'], ['seven', 'sedem', '7'], ['eight', 'osem', '8'], ['nine', 'deväť', '9'], ['ten', 'desať', '10']];
  const ANIMALS = [['dog', 'pes', '🐶'], ['cat', 'mačka', '🐱'], ['bird', 'vták', '🐦'], ['fish', 'ryba', '🐟'], ['cow', 'krava', '🐮'], ['horse', 'kôň', '🐴'], ['pig', 'prasa', '🐷'], ['duck', 'kačka', '🦆'], ['mouse', 'myš', '🐭'], ['rabbit', 'zajac', '🐰'], ['frog', 'žaba', '🐸'], ['lion', 'lev', '🦁']];
  const FAMILY = [['mother', 'mama', '👩'], ['father', 'otec', '👨'], ['sister', 'sestra', '👧'], ['brother', 'brat', '👦'], ['grandma', 'babka', '👵'], ['grandpa', 'dedko', '👴'], ['baby', 'bábätko', '👶']];
  const BODY = [['head', 'hlava', '🙂'], ['eye', 'oko', '👁️'], ['ear', 'ucho', '👂'], ['nose', 'nos', '👃'], ['mouth', 'ústa', '👄'], ['hand', 'ruka', '✋'], ['leg', 'noha', '🦵'], ['foot', 'chodidlo', '🦶'], ['tooth', 'zub', '🦷']];
  const FOOD = [['apple', 'jablko', '🍎'], ['bread', 'chlieb', '🍞'], ['milk', 'mlieko', '🥛'], ['water', 'voda', '💧'], ['cake', 'koláč', '🍰'], ['egg', 'vajce', '🥚'], ['cheese', 'syr', '🧀'], ['banana', 'banán', '🍌'], ['carrot', 'mrkva', '🥕'], ['ice cream', 'zmrzlina', '🍦']];
  const SCHOOL = [['pencil', 'ceruzka', '✏️'], ['pen', 'pero', '🖊️'], ['book', 'kniha', '📕'], ['schoolbag', 'aktovka', '🎒'], ['ruler', 'pravítko', '📏'], ['scissors', 'nožnice', '✂️'], ['teacher', 'učiteľ', '🧑‍🏫'], ['chair', 'stolička', '🪑'], ['computer', 'počítač', '💻'], ['clock', 'hodiny', '🕒']];
  const CLOTHES = [['T-shirt', 'tričko', '👕'], ['trousers', 'nohavice', '👖'], ['dress', 'šaty', '👗'], ['shoes', 'topánky', '👟'], ['hat', 'klobúk', '👒'], ['socks', 'ponožky', '🧦'], ['coat', 'kabát', '🧥'], ['gloves', 'rukavice', '🧤'], ['scarf', 'šál', '🧣']];
  const HOUSE = [['kitchen', 'kuchyňa', '🍳'], ['bedroom', 'spálňa', '🛏️'], ['bathroom', 'kúpeľňa', '🛁'], ['door', 'dvere', '🚪'], ['window', 'okno', '🪟'], ['table', 'stôl'], ['garden', 'záhrada', '🌻'], ['sofa', 'gauč', '🛋️']];
  const DAYS = [['Monday', 'pondelok'], ['Tuesday', 'utorok'], ['Wednesday', 'streda'], ['Thursday', 'štvrtok'], ['Friday', 'piatok'], ['Saturday', 'sobota'], ['Sunday', 'nedeľa']];
  const MONTHS = [['January', 'január'], ['February', 'február'], ['March', 'marec'], ['April', 'apríl'], ['May', 'máj'], ['June', 'jún'], ['July', 'júl'], ['August', 'august'], ['September', 'september'], ['October', 'október'], ['November', 'november'], ['December', 'december']];
  const WEATHER = [['sunny', 'slnečno', '☀️'], ['rainy', 'daždivo', '🌧️'], ['windy', 'veterno', '💨'], ['snowy', 'sneží', '❄️'], ['cloudy', 'zamračené', '☁️'], ['stormy', 'búrka', '⛈️'], ['hot', 'horúco', '🥵'], ['cold', 'zima (chladno)', '🥶']];
  const VERBS = [['run', 'bežať', '🏃'], ['jump', 'skákať', '🤸'], ['swim', 'plávať', '🏊'], ['read', 'čítať', '📖'], ['write', 'písať', '✍️'], ['sing', 'spievať', '🎤'], ['eat', 'jesť', '🍽️'], ['drink', 'piť', '🥤'], ['sleep', 'spať', '😴'], ['play', 'hrať sa', '🎮'], ['dance', 'tancovať', '💃'], ['cook', 'variť', '👩‍🍳']];
  const JOBS = [['doctor', 'lekár', '🧑‍⚕️'], ['teacher', 'učiteľ', '🧑‍🏫'], ['farmer', 'farmár', '🧑‍🌾'], ['driver', 'vodič', '🚕'], ['cook', 'kuchár', '🧑‍🍳'], ['firefighter', 'hasič', '🧑‍🚒'], ['police officer', 'policajt', '👮'], ['pilot', 'pilot', '🧑‍✈️'], ['singer', 'spevák', '🧑‍🎤']];
  const TOWN = [['library', 'knižnica', '📚'], ['hospital', 'nemocnica', '🏥'], ['post office', 'pošta', '🏤'], ['station', 'stanica', '🚉'], ['bank', 'banka', '🏦'], ['museum', 'múzeum', '🏛️'], ['park', 'park', '🌳'], ['supermarket', 'obchod (supermarket)', '🛒'], ['cinema', 'kino', '🎬'], ['church', 'kostol', '⛪']];
  const FEELINGS = [['happy', 'šťastný', '😀'], ['sad', 'smutný', '😢'], ['angry', 'nahnevaný', '😠'], ['tired', 'unavený', '🥱'], ['scared', 'vystrašený', '😨'], ['bored', 'znudený', '😑'], ['excited', 'nadšený', '🤩'], ['surprised', 'prekvapený', '😮'], ['proud', 'hrdý'], ['worried', 'ustarostený', '😟']];
  const NATURE = [['mountain', 'hora', '⛰️'], ['river', 'rieka', '🏞️'], ['forest', 'les', '🌲'], ['lake', 'jazero'], ['island', 'ostrov', '🏝️'], ['desert', 'púšť', '🏜️'], ['sea', 'more', '🌊'], ['volcano', 'sopka', '🌋'], ['waterfall', 'vodopád'], ['field', 'pole', '🌾']];
  const PHRASAL = [['look after', 'starať sa o'], ['give up', 'vzdať sa'], ['find out', 'zistiť'], ['turn on', 'zapnúť'], ['turn off', 'vypnúť'], ['get up', 'vstať'], ['put on', 'obliecť si'], ['look for', 'hľadať'], ['give back', 'vrátiť'], ['take off', 'vyzliecť si / vzlietnuť'], ['come back', 'vrátiť sa'], ['wake up', 'zobudiť sa']];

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
    ['The cat is ___ the box. (v)', 'in', ['on', 'under', 'behind']], ['The book is ___ the table. (na)', 'on', ['in', 'under', 'between']],
    ['The ball is ___ the chair. (pod)', 'under', ['on', 'in', 'next to']], ['The dog is ___ the tree. (za)', 'behind', ['in front of', 'on', 'in']],
    ['The shop is ___ the bank. (vedľa)', 'next to', ['behind', 'under', 'in']], ['Tom sits ___ Anna and Eva. (medzi)', 'between', ['next to', 'on', 'behind']],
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
    ['You ___ wear a seatbelt in the car. (musíš)', 'must', ['can', 'may', 'would']], ['___ I open the window? (môžem)', 'Can', ['Must', 'Should', 'Will']],
    ['You ___ see a doctor. (mal by si)', 'should', ['can', 'may', 'will']], ["You ___ smoke here. (nesmieš)", "mustn't", ["don't have to", "can", "should"]],
    ['I ___ swim when I was five. (vedel som)', 'could', ['can', 'must', 'should']], ["It's Sunday. You ___ go to school. (nemusíš)", "don't have to", ["mustn't", "can't", "shouldn't"]],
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
    id: 'past', name: 'Minulý čas – nepravidelné slovesá', icon: '⏪',
    gen() {
      const [inf, past] = pick(IRREGULAR);
      const wrongs = [inf + 'ed', ...sample(IRREGULAR.filter((x) => x[0] !== inf).map((x) => x[1]), 2)];
      return q(`Aký je minulý čas slovesa „${inf}“?`, past, wrongs, { speakAfter: `${inf}, ${past}` });
    },
  };
  const compareQ = {
    id: 'compare', name: 'Stupňovanie prídavných mien', icon: '📶',
    gen() { const [a, c, w] = pick(COMPARE); return q(`Aký je 2. stupeň slova „${a}“?`, c, w, { speakAfter: `${a}, ${c}` }); },
  };

  const G = {
    1: [vocab('colors', 'Farby', '🎨', COLORS), vocab('numbers', 'Čísla 1 – 10', '🔢', NUMBERS), vocab('animals', 'Zvieratká', '🐶', ANIMALS)],
    2: [vocab('family', 'Rodina', '👨‍👩‍👧', FAMILY), vocab('body', 'Telo', '🙂', BODY), vocab('food', 'Jedlo', '🍎', FOOD)],
    3: [vocab('school', 'Škola', '🎒', SCHOOL), vocab('clothes', 'Oblečenie', '👕', CLOTHES), vocab('house', 'Dom', '🏠', HOUSE)],
    4: [vocab('days', 'Dni v týždni', '📅', DAYS), vocab('months', 'Mesiace', '🗓️', MONTHS), vocab('weather', 'Počasie', '⛅', WEATHER), grammar('tobe', 'Sloveso „to be“', '🟰', TO_BE, 'Doplň správny tvar:')],
    5: [vocab('verbs', 'Činnosti (slovesá)', '🏃', VERBS), vocab('jobs', 'Povolania', '🧑‍⚕️', JOBS), grammar('havegot', 'Have got / has got', '🎁', HAVE_GOT, 'Doplň správny tvar:'), grammar('prep', 'Predložky', '📦', PREPOSITIONS, 'Doplň predložku:')],
    6: [vocab('town', 'V meste', '🏙️', TOWN), grammar('present', 'Prítomný čas jednoduchý a priebehový', '⏳', PRESENT, 'Doplň správny tvar:'), vocab('nature6', 'Príroda', '🌲', NATURE)],
    7: [pastQ, compareQ, vocab('feelings', 'Pocity', '😀', FEELINGS)],
    8: [grammar('perfect', 'Predprítomný čas (present perfect)', '✅', PERFECT, 'Doplň správny tvar:'), grammar('modals', 'Modálne slovesá', '🔑', MODALS, 'Doplň správne slovo:'), grammar('future', 'Will / going to', '🔮', FUTURE, 'Doplň správny tvar:')],
    9: [grammar('cond', 'Podmienkové vety', '❓', CONDITIONALS, 'Doplň správny tvar:'), grammar('passive', 'Trpný rod (passive)', '🔁', PASSIVE, 'Doplň správny tvar:'), vocab('phrasal', 'Frázové slovesá', '🧷', PHRASAL)],
  };

  M.SUBJECTS = M.SUBJECTS || {};
  M.SUBJECTS.en = { id: 'en', name: 'Angličtina', icon: '🗣️', color: '#059669', grades: G };
})();
