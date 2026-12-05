/*
 * Mudrlanti – postavičky (témy) a ich príbehy, česky aj slovensky.
 * Postavičky pochádzajú z hier na ludek.sk – Mudrlanti sú ich spoločný svet.
 * Kapitoly príbehu sa odomykajú podľa počtu hviezdičiek (CHAPTER_STARS).
 */
window.M = window.M || {};

M.CHAPTER_STARS = [0, 10, 25, 50, 80, 120];

M.THEMES = [
  {
    id: 'lienka', avatar: '🐞', collectible: '🌼',
    colors: { primary: '#dc2626', secondary: '#16a34a', bg1: '#fee2e2', bg2: '#dcfce7' },
    sk: {
      name: 'Lienka Lili', world: 'Kvetinová lúka', coll: 'kvietky',
      intro: 'Ahoj, ja som lienka Lili! Na lúke zvädli kvietky. Každá správna odpoveď jeden znova rozkvitne. Pomôžeš mi?',
      cheers: ['Výborne!', 'Rozkvitol ďalší kvietok!', 'To bolo múdre!', 'Paráda!', 'Lili ti tlieska krídelkami!'],
      oops: ['Nevadí, skúsime znova!', 'Skoro! Pozri sa, čo bolo správne.', 'Aj lienka sa niekedy pomýli.'],
      story: [
        ['Zvädnutá lúka', 'Ráno sa Lili zobudila a lúka bola sivá a smutná. Kvietky stratili farby.'],
        ['Včielka Bzučka', 'Včielka Bzučka vie, kde sa skrývajú farby. Prezradí to tomu, kto správne odpovedá.'],
        ['Dúhový potôčik', 'Za lúkou tečie potôčik plný farieb. Lili cezeň prejde po kamienkoch správnych odpovedí.'],
        ['Motýlí ples', 'Motýle chystajú ples, no bez kvetov sa nedá tancovať. Treba ich ešte veľa rozkvitnúť.'],
        ['Búrka nad lúkou', 'Prišla búrka! Lili a ty schováte kvietky pod veľký list a pokračujete v úlohách.'],
        ['Lúka plná farieb', 'Celá lúka rozkvitla! Všetky zvieratká oslavujú a Lili ti dáva korunku z kvetov.'],
      ],
    },
    cs: {
      name: 'Beruška Lili', world: 'Květinová louka', coll: 'kytičky',
      intro: 'Ahoj, já jsem beruška Lili! Na louce povadly kytičky. Každá správná odpověď jednu zase rozkvete. Pomůžeš mi?',
      cheers: ['Výborně!', 'Rozkvetla další kytička!', 'To bylo chytré!', 'Paráda!', 'Lili ti tleská křidélky!'],
      oops: ['Nevadí, zkusíme to znovu!', 'Skoro! Podívej se, co bylo správně.', 'I beruška se někdy splete.'],
      story: [
        ['Povadlá louka', 'Ráno se Lili probudila a louka byla šedá a smutná. Kytičky ztratily barvy.'],
        ['Včelka Bzučka', 'Včelka Bzučka ví, kde se schovávají barvy. Prozradí to tomu, kdo správně odpovídá.'],
        ['Duhový potůček', 'Za loukou teče potůček plný barev. Lili ho přejde po kamíncích správných odpovědí.'],
        ['Motýlí ples', 'Motýli chystají ples, ale bez květin se nedá tančit. Ještě jich musí hodně rozkvést.'],
        ['Bouřka nad loukou', 'Přišla bouřka! Lili a ty schováte kytičky pod velký list a pokračujete v úkolech.'],
        ['Louka plná barev', 'Celá louka rozkvetla! Všechna zvířátka slaví a Lili ti dává korunku z květin.'],
      ],
    },
  },
  {
    id: 'kvido', avatar: '🐕', collectible: '🦴',
    colors: { primary: '#92400e', secondary: '#2563eb', bg1: '#fef3c7', bg2: '#dbeafe' },
    sk: {
      name: 'Psík Kvido', world: 'Kvidova škola', coll: 'kostičky',
      intro: 'Haf! Ja som Kvido, bernský salašník. Zakopal som kostičky po celej záhrade a neviem kde. Nájdeme ich spolu?',
      cheers: ['Haf! Správne!', 'Ďalšia kostička!', 'Spolu sme super tím!', 'Hafastické!', 'Kvido vrtí chvostom!'],
      oops: ['Haf, nevadí!', 'Skúsime čuchať inde.', 'Pozri, toto bolo správne.'],
      story: [
        ['Kde sú kostičky?', 'Kvido zakopal kostičky a zabudol kde. Spolu prečucháte celú záhradu.'],
        ['Pod jabloňou', 'Pod jabloňou je niečo zakopané! Kvido hrabe a ty rátaš.'],
        ['Mačka Micka', 'Mačka Micka videla, kam Kvido chodil. Povie to len za správne odpovede.'],
        ['Prechádzka do parku', 'V parku sú ďalšie stopy. Kvido ide na vôdzke a ty mu ukazuješ cestu.'],
        ['Psia súťaž', 'Kvido sa prihlásil do súťaže múdrych psov. Ty mu napovedáš!'],
        ['Poklad pod búdou', 'Všetky kostičky sú nájdené! Kvido vyhral súťaž a je na teba veľmi hrdý.'],
      ],
    },
    cs: {
      name: 'Pejsek Kvido', world: 'Kvidova škola', coll: 'kostičky',
      intro: 'Haf! Já jsem Kvido, bernský salašník. Zakopal jsem kostičky po celé zahradě a nevím kde. Najdeme je spolu?',
      cheers: ['Haf! Správně!', 'Další kostička!', 'Spolu jsme super tým!', 'Hafastické!', 'Kvido vrtí ocáskem!'],
      oops: ['Haf, nevadí!', 'Zkusíme čmuchat jinde.', 'Podívej, tohle bylo správně.'],
      story: [
        ['Kde jsou kostičky?', 'Kvido zakopal kostičky a zapomněl kde. Spolu pročmucháte celou zahradu.'],
        ['Pod jabloní', 'Pod jabloní je něco zakopaného! Kvido hrabe a ty počítáš.'],
        ['Kočka Micka', 'Kočka Micka viděla, kam Kvido chodil. Řekne to jen za správné odpovědi.'],
        ['Procházka do parku', 'V parku jsou další stopy. Kvido jde na vodítku a ty mu ukazuješ cestu.'],
        ['Psí soutěž', 'Kvido se přihlásil do soutěže chytrých psů. Ty mu napovídáš!'],
        ['Poklad pod boudou', 'Všechny kostičky jsou nalezené! Kvido vyhrál soutěž a je na tebe moc pyšný.'],
      ],
    },
  },
  {
    id: 'martin', avatar: '🛴', collectible: '💎',
    colors: { primary: '#0e7490', secondary: '#a855f7', bg1: '#cffafe', bg2: '#f3e8ff' },
    sk: {
      name: 'Martin a Kryštof', world: 'Jazda mestom', coll: 'kamienky',
      intro: 'Ahoj, ja som Martin a toto je hovoriaci kryštál Kryštof. Ideme na kolobežke po meste zbierať vzácne kamienky!',
      cheers: ['Kamienok do zbierky!', 'Fičíme ďalej!', 'Super jazda!', 'Kryštof sa trblieta!', 'Výborne!'],
      oops: ['Malá zákruta, nevadí.', 'Skúsime to znova!', 'Kryštof ti ukáže správnu odpoveď.'],
      story: [
        ['Štart pri dome', 'Martin si nasadí prilbu, Kryštof sa zatrblieta a vyrážate na kolobežke.'],
        ['V parku', 'V parku pri fontáne leží prvý vzácny kamienok – ametyst.'],
        ['Cez most', 'Most cez rieku je dlhý. Za každú správnu odpoveď Martin poriadne odrazí.'],
        ['Pod hradom', 'Pod hradom žije starý zberateľ. Vymení kamienky za ťažké úlohy.'],
        ['Cvičenie na kruhoch', 'Martin si dá prestávku na kruhoch: zhyb, hojdačka, salto! A ďalšie úlohy.'],
        ['Stánok s kamienkami', 'Zbierka je kompletná! Martin otvára svoj stánok a Kryštof žiari od radosti.'],
      ],
    },
    cs: {
      name: 'Martin a Kryštof', world: 'Jízda Prahou', coll: 'kamínky',
      intro: 'Ahoj, já jsem Martin a tohle je mluvící krystal Kryštof. Jedeme na koloběžce Prahou sbírat vzácné kamínky!',
      cheers: ['Kamínek do sbírky!', 'Frčíme dál!', 'Super jízda!', 'Kryštof se třpytí!', 'Výborně!'],
      oops: ['Malá zatáčka, nevadí.', 'Zkusíme to znovu!', 'Kryštof ti ukáže správnou odpověď.'],
      story: [
        ['Start u domu', 'Martin si nasadí helmu, Kryštof se zatřpytí a vyrážíte na koloběžce.'],
        ['V parku', 'V parku u fontány leží první vzácný kamínek – ametyst.'],
        ['Přes Karlův most', 'Karlův most je dlouhý. Za každou správnou odpověď se Martin pořádně odrazí.'],
        ['Pod Pražským hradem', 'Pod hradem žije starý sběratel. Vymění kamínky za těžké úkoly.'],
        ['Cvičení na kruzích', 'Martin si dá přestávku na kruzích: shyb, houpačka, salto! A další úkoly.'],
        ['Stánek s kamínky', 'Sbírka je kompletní! Martin otevírá svůj stánek a Kryštof září radostí.'],
      ],
    },
  },
  {
    id: 'patko', avatar: '🦸', collectible: '🕸️',
    colors: { primary: '#b91c1c', secondary: '#1d4ed8', bg1: '#fee2e2', bg2: '#dbeafe' },
    sk: {
      name: 'Pavúčí Paťko', world: 'Mesto mrakodrapov', coll: 'pavučinky',
      intro: 'Ahoj! Ja som superhrdina Paťko a toto je môj kamoš pavúčik Pepík. Doktor Chyba straší v meste. Chytíme ho?',
      cheers: ['Hup na ďalší mrakodrap!', 'Superhrdinské!', 'Pavučina drží!', 'Doktor Chyba sa trasie!', 'Výborne, hrdina!'],
      oops: ['Doktor Chyba sa smeje, ale my to zvládneme!', 'Aj superhrdina sa učí.', 'Pozri, toto bolo správne.'],
      story: [
        ['Poplach v meste', 'Doktor Chyba rozhádzal po meste nesprávne výsledky. Paťko a Pepík vyrážajú do akcie.'],
        ['Strecha banky', 'Na streche banky je prvá stopa. Paťko sa prehupne a ty riešiš úlohy.'],
        ['Zamotané semafory', 'Doktor Chyba pokazil semafory. Opravíš ich správnymi odpoveďami.'],
        ['Robot Omyl', 'Doktor Chyba poslal robota Omyla. Zastaví ho len najmúdrejší hrdina.'],
        ['Tajný úkryt', 'Pepík našiel tajný úkryt Doktora Chybu na najvyššom mrakodrape.'],
        ['Chytený!', 'Doktor Chyba je v sieti! Mesto oslavuje a ty dostávaš superhrdinský odznak.'],
      ],
    },
    cs: {
      name: 'Pavoučí Paťko', world: 'Město mrakodrapů', coll: 'pavučinky',
      intro: 'Ahoj! Já jsem superhrdina Paťko a tohle je můj kámoš pavouček Pepík. Doktor Chyba straší ve městě. Chytíme ho?',
      cheers: ['Hup na další mrakodrap!', 'Superhrdinské!', 'Pavučina drží!', 'Doktor Chyba se třese!', 'Výborně, hrdino!'],
      oops: ['Doktor Chyba se směje, ale my to zvládneme!', 'I superhrdina se učí.', 'Podívej, tohle bylo správně.'],
      story: [
        ['Poplach ve městě', 'Doktor Chyba rozházel po městě špatné výsledky. Paťko a Pepík vyrážejí do akce.'],
        ['Střecha banky', 'Na střeše banky je první stopa. Paťko se přehoupne a ty řešíš úkoly.'],
        ['Zamotané semafory', 'Doktor Chyba pokazil semafory. Opravíš je správnými odpověďmi.'],
        ['Robot Omyl', 'Doktor Chyba poslal robota Omyla. Zastaví ho jen nejchytřejší hrdina.'],
        ['Tajný úkryt', 'Pepík našel tajný úkryt Doktora Chyby na nejvyšším mrakodrapu.'],
        ['Chycen!', 'Doktor Chyba je v síti! Město slaví a ty dostáváš superhrdinský odznak.'],
      ],
    },
  },
  {
    id: 'sofia', avatar: '🐰', collectible: '🥕',
    colors: { primary: '#db2777', secondary: '#ea580c', bg1: '#fce7f3', bg2: '#ffedd5' },
    sk: {
      name: 'Sofia, Rudolf a Bára', world: 'Sofiina záhrada', coll: 'mrkvičky',
      intro: 'Ahoj, ja som zajko Rudolf a toto je kapybara Bára! Sofia nám zasadila mrkvičky. Každá správna odpoveď jednu vytiahne!',
      cheers: ['Mňam, mrkvička!', 'Rudolf skáče od radosti!', 'Bára sa usmieva!', 'Výborne!', 'Taká múdra hlavička!'],
      oops: ['Nevadí, skúsime znova!', 'Bára hovorí: v pokoji, ideme ďalej.', 'Pozri, toto bolo správne.'],
      story: [
        ['Sofiina záhradka', 'Sofia zasadila v záhradke mrkvičky. Rudolf a Bára sa nevedia dočkať úrody.'],
        ['Prvé lístky', 'Z hliny vykukujú prvé zelené lístky. Treba ich polievať správnymi odpoveďami.'],
        ['Kapybarí bazén', 'Bára si postavila bazén. Kúpe sa len ten, kto vyrieši úlohy.'],
        ['Zlodej mrkvy', 'Niekto v noci kradne mrkvičky! Rudolf a Bára hľadajú stopy.'],
        ['Pasca na zlodeja', 'Zlodej bol hladný ježko. Sofia mu sľúbi mrkvičky, ak pomôže so záhradou.'],
        ['Veľká úroda', 'Záhrada je plná mrkvičiek! Sofia, Rudolf, Bára aj ježko robia veľkú hostinu.'],
      ],
    },
    cs: {
      name: 'Sofie, Rudolf a Bára', world: 'Sofiina zahrada', coll: 'mrkvičky',
      intro: 'Ahoj, já jsem králík Rudolf a tohle je kapybara Bára! Sofie nám zasadila mrkvičky. Každá správná odpověď jednu vytáhne!',
      cheers: ['Mňam, mrkvička!', 'Rudolf skáče radostí!', 'Bára se usmívá!', 'Výborně!', 'Taková chytrá hlavička!'],
      oops: ['Nevadí, zkusíme to znovu!', 'Bára říká: v klidu, jdeme dál.', 'Podívej, tohle bylo správně.'],
      story: [
        ['Sofiina zahrádka', 'Sofie zasadila na zahrádce mrkvičky. Rudolf a Bára se nemůžou dočkat úrody.'],
        ['První lístky', 'Z hlíny vykukují první zelené lístky. Musí se zalévat správnými odpověďmi.'],
        ['Kapybaří bazén', 'Bára si postavila bazén. Koupe se jen ten, kdo vyřeší úkoly.'],
        ['Zloděj mrkve', 'Někdo v noci krade mrkvičky! Rudolf a Bára hledají stopy.'],
        ['Past na zloděje', 'Zloděj byl hladový ježek. Sofie mu slíbí mrkvičky, když pomůže se zahradou.'],
        ['Velká úroda', 'Zahrada je plná mrkviček! Sofie, Rudolf, Bára i ježek mají velkou hostinu.'],
      ],
    },
  },
  {
    id: 'kocky', avatar: '🧱', collectible: '🪙',
    colors: { primary: '#15803d', secondary: '#ea580c', bg1: '#dcfce7', bg2: '#ffedd5' },
    sk: {
      name: 'Kockový parkour', world: 'Ostrovy nad lávou', coll: 'mince',
      intro: 'Ahoj, ja som Kockáčik! Stojím na ostrovčeku nad lávou. Za každú správnu odpoveď skočím na ďalší. Ideme!',
      cheers: ['Skok!', 'Dopad ako profík!', 'Minca je naša!', 'Parkour majster!', 'Výborne!'],
      oops: ['Ups, spadol som, ale vraciam sa!', 'Skúsime ďalší skok.', 'Pozri, toto bolo správne.'],
      story: [
        ['Prvý ostrovček', 'Kockáčik stojí na malom ostrovčeku. Pod ním bublá láva a v diaľke žiari vlajka.'],
        ['Pohyblivé kocky', 'Niektoré kocky sa hýbu! Treba odpovedať správne a skočiť v pravú chvíľu.'],
        ['Ľadový svet', 'Za lávou je ľadový svet. Kocky sa šmýkajú, tak pozor na každú odpoveď.'],
        ['Veža v oblakoch', 'Vysoká veža vedie až do oblakov. Každé poschodie je nová úloha.'],
        ['Truhla s mincami', 'Na vrchole veže je truhla. Otvorí ju len kód zo správnych odpovedí.'],
        ['Zlatá vlajka', 'Kockáčik zapichol zlatú vlajku! Kockový parkour je zdolaný – gratulujeme!'],
      ],
    },
    cs: {
      name: 'Kostkový parkour', world: 'Ostrůvky nad lávou', coll: 'mince',
      intro: 'Ahoj, já jsem Kostičák! Stojím na ostrůvku nad lávou. Za každou správnou odpověď skočím na další. Jdeme na to!',
      cheers: ['Skok!', 'Dopad jako profík!', 'Mince je naše!', 'Parkour mistr!', 'Výborně!'],
      oops: ['Jejda, spadl jsem, ale vracím se!', 'Zkusíme další skok.', 'Podívej, tohle bylo správně.'],
      story: [
        ['První ostrůvek', 'Kostičák stojí na malém ostrůvku. Pod ním bublá láva a v dálce září vlajka.'],
        ['Pohyblivé kostky', 'Některé kostky se hýbou! Musíš odpovědět správně a skočit ve správnou chvíli.'],
        ['Ledový svět', 'Za lávou je ledový svět. Kostky kloužou, tak pozor na každou odpověď.'],
        ['Věž v oblacích', 'Vysoká věž vede až do oblak. Každé patro je nový úkol.'],
        ['Truhla s mincemi', 'Na vrcholu věže je truhla. Otevře ji jen kód ze správných odpovědí.'],
        ['Zlatá vlajka', 'Kostičák zapíchl zlatou vlajku! Kostkový parkour je pokořen – gratulujeme!'],
      ],
    },
  },
];

M.themeById = (id) => M.THEMES.find((t) => t.id === id) || M.THEMES[0];

/** Texty postavičky v jazyku (cs/sk) + spoločné údaje. */
M.themeText = (theme, lang) => {
  const L = theme[lang] || theme.sk;
  return Object.assign({}, L, {
    id: theme.id, avatar: theme.avatar, colors: theme.colors, icon: theme.collectible,
    story: L.story.map(([title, text], i) => ({ title, text, stars: M.CHAPTER_STARS[i] })),
  });
};
