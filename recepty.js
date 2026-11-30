// Snídaně: jedna porce, bílkoviny jsou orientační odhad.
window.RECEPTY = [
  {
    id: "cilbir",
    nazev: "Turecká vejce na česnekovém jogurtu",
    puvod: "Turecko, çılbır",
    cas: 15, bilkoviny: 26,
    proc: "Řecký jogurt a dvě vejce dají přes 25 g bílkovin, chlebem jen namáčíte.",
    suroviny: ["2 vejce", "150 g řeckého jogurtu", "1 stroužek česneku", "1 lžíce másla", "1/2 lžičky sladké papriky, špetka chilli", "kopr nebo petržel", "plátek kváskového chleba"],
    postup: ["Jogurt smíchejte s prolisovaným česnekem a špetkou soli, nechte ho ohřát na pokojovou teplotu.", "V mírně vroucí vodě s lžící octa zastřete vejce, asi 3 minuty.", "Na pánvi rozpusťte máslo a vmíchejte papriku a chilli.", "Jogurt rozetřete na talíř, navrch vejce, polijte paprikovým máslem a posypte bylinkami."]
  },
  {
    id: "slana-kase",
    nazev: "Slaná ovesná kaše s pórkem a vejcem",
    puvod: "ovesná kaše jinak",
    cas: 15, bilkoviny: 19,
    proc: "Oves pouští cukr pomalu, vejce a parmazán k tomu přidají bílkoviny a tuk.",
    suroviny: ["50 g ovesných vloček", "250 ml vody nebo vývaru", "kousek pórku", "1 vejce", "15 g parmazánu", "lžička olivového oleje", "pepř, sójová omáčka podle chuti"],
    postup: ["Na oleji orestujte nakrájený pórek do měkka.", "Přidejte vločky a vodu nebo vývar a vařte 4–5 minut za míchání.", "Vmíchejte strouhaný parmazán a pepř.", "Navrch dejte vejce ve skle nebo volské oko, případně pár kapek sójové omáčky."]
  },
  {
    id: "shakshuka",
    nazev: "Zelená šakšuka se špenátem a fetou",
    puvod: "Blízký východ",
    cas: 20, bilkoviny: 18,
    proc: "Vejce, feta a hodně zeleniny. Sytí objemem i bílkovinami.",
    suroviny: ["2 vejce", "2 hrsti špenátu", "1/2 cukety", "1 jarní cibulka", "30 g fety", "lžička kmínu (římského)", "olivový olej, citron"],
    postup: ["Na oleji krátce orestujte cibulku a nastrouhanou cuketu s kmínem.", "Přidejte špenát a nechte ho spadnout.", "Udělejte dva důlky, vyklepněte do nich vejce a pod pokličkou duste 5–6 minut.", "Posypte fetou a pokapejte citronem."]
  },
  {
    id: "syrniki",
    nazev: "Syrniki, tvarohové placičky",
    puvod: "Ukrajina, Rusko",
    cas: 20, bilkoviny: 24,
    proc: "Skoro celé jsou z tvarohu, takže sladká snídaně, po které nemáte za hodinu hlad.",
    suroviny: ["150 g tvarohu (tučnějšího)", "1 vejce", "2 lžíce špaldové nebo hladké mouky", "lžička medu, špetka soli", "trocha másla na pánev", "2 lžíce zakysané smetany nebo jogurtu", "hrst borůvek nebo malin"],
    postup: ["Tvaroh rozmačkejte s vejcem, medem a solí, vmíchejte mouku.", "Vlhkýma rukama vytvarujte 4–5 placiček a obalte je v trošce mouky.", "Smažte na másle na mírném ohni asi 3 minuty z každé strany.", "Podávejte se zakysanou smetanou a ovocem."]
  },
  {
    id: "ful",
    nazev: "Fazole po egyptsku s vejcem",
    puvod: "Egypt, ful medames",
    cas: 10, bilkoviny: 21,
    proc: "Fazole mají bílkoviny i vlákninu zároveň, tráví se pomalu.",
    suroviny: ["1/2 plechovky fazolí borlotti nebo fava", "1 vejce natvrdo", "1 stroužek česneku", "1/2 citronu", "lžička kmínu (římského)", "lžíce olivového oleje", "rajče, petržel, plátek pita chleba"],
    postup: ["Fazole i s trochou nálevu ohřejte v hrnci a hrubě je rozmačkejte vidličkou.", "Vmíchejte česnek, kmín, citronovou šťávu a sůl.", "Dejte do misky, zalijte olivovým olejem.", "Navrch nakrájené vejce, rajče a petržel, k tomu pita."]
  },
  {
    id: "congee",
    nazev: "Rýžová kaše se zázvorem a vejcem",
    puvod: "Čína, congee",
    cas: 15, bilkoviny: 15,
    proc: "Teplá, lehká na žaludek a s vejcem a tofu drží překvapivě dlouho.",
    suroviny: ["150 g uvařené rýže (zbytek od večeře)", "400 ml vývaru", "kousek zázvoru", "1 vejce", "60 g tofu", "jarní cibulka, sójová omáčka, sezamový olej"],
    postup: ["Rýži vařte ve vývaru s plátky zázvoru 10 minut, až se rozpadne do kaše.", "Přidejte tofu na kostičky a prohřejte.", "Vmíchejte rozšlehané vejce nebo navrch dejte vejce na měkko.", "Dochuťte sójovou omáčkou, sezamovým olejem a cibulkou."]
  },
  {
    id: "besan",
    nazev: "Cizrnová placka se zeleninou",
    puvod: "Indie, besan chilla",
    cas: 15, bilkoviny: 18,
    proc: "Cizrnová mouka má zhruba dvakrát víc bílkovin než pšeničná a navíc hodně vlákniny.",
    suroviny: ["60 g cizrnové mouky", "100 ml vody", "1/2 papriky, 1 jarní cibulka", "špetka kurkumy a kmínu", "lžíce oleje", "3 lžíce bílého jogurtu", "koriandr nebo petržel"],
    postup: ["Mouku rozšlehejte s vodou, kořením a solí na hustší těstíčko.", "Vmíchejte nadrobno nakrájenou papriku a cibulku.", "Na rozpáleném oleji usmažte tenkou placku, asi 3 minuty z každé strany.", "Podávejte s jogurtem a bylinkami."]
  },
  {
    id: "losos-zito",
    nazev: "Žitný chléb s lososem a křenovým tvarohem",
    puvod: "Skandinávie",
    cas: 5, bilkoviny: 22,
    proc: "Losos dodá bílkoviny i omega-3 tuky, žitný chléb vlákninu.",
    suroviny: ["2 plátky žitného chleba", "60 g uzeného lososa", "50 g tvarohu", "lžička strouhaného křenu", "okurka, ředkvičky", "kopr, citron"],
    postup: ["Tvaroh smíchejte s křenem, špetkou soli a citronovou kůrou.", "Namažte na chleba.", "Navrch dejte lososa, plátky okurky a ředkviček.", "Posypte koprem."]
  },
  {
    id: "rancheros",
    nazev: "Huevos rancheros",
    puvod: "Mexiko",
    cas: 15, bilkoviny: 22,
    proc: "Vejce a černé fazole na kukuřičné tortille, kombinace bílkovin a vlákniny.",
    suroviny: ["2 vejce", "100 g černých fazolí z plechovky", "1 kukuřičná tortilla", "3 lžíce salsy nebo drcených rajčat s chilli", "1/4 avokáda", "koriandr, limetka"],
    postup: ["Fazole ohřejte se salsou a lehce je rozmačkejte.", "Tortillu nahřejte na suché pánvi.", "Usmažte dvě volská oka.", "Na tortillu fazole, vejce, avokádo a koriandr, zakápněte limetkou."]
  },
  {
    id: "menemen",
    nazev: "Menemen, turecká míchaná vejce",
    puvod: "Turecko",
    cas: 15, bilkoviny: 19,
    proc: "Tři vejce a paprika s rajčaty. Jednoduché a sytí.",
    suroviny: ["3 vejce", "1 zelená paprika", "2 zralá rajčata", "lžíce olivového oleje", "špetka chilli vloček", "kousek bílého sýra (nepovinné)"],
    postup: ["Na oleji duste nakrájenou papriku 4 minuty.", "Přidejte nakrájená rajčata a vařte, až se rozpadnou.", "Vlijte rozšlehaná vejce a jemně míchejte, ať zůstanou krémová.", "Posypte chilli a sýrem, podávejte s chlebem."]
  },
  {
    id: "tvaroh-hruska",
    nazev: "Tvaroh s pečenou hruškou a tahini",
    puvod: "sladká varianta",
    cas: 15, bilkoviny: 22,
    proc: "Tvaroh je skoro čistá bílkovina, tahini přidá tuk a hruška sladkost bez cukru.",
    suroviny: ["150 g tvarohu", "1 hruška", "1 lžíce tahini", "skořice", "lžička medu", "hrst vlašských ořechů"],
    postup: ["Hrušku nakrájejte na měsíčky, posypte skořicí a opečte na pánvi nebo v troubě do měkka.", "Tvaroh rozmíchejte s lžící vody nebo mléka do krému.", "Na tvaroh dejte hrušku a ořechy.", "Pokapejte tahini a medem."]
  },
  {
    id: "sardinky",
    nazev: "Toast se sardinkami a rajčaty",
    puvod: "Portugalsko",
    cas: 5, bilkoviny: 24,
    proc: "Jedna plechovka sardinek má kolem 20 g bílkovin a k tomu vápník z kostí.",
    suroviny: ["1 plechovka sardinek v olivovém oleji", "1 plátek kváskového chleba", "1 rajče", "1/2 stroužku česneku", "citron, petržel, pepř"],
    postup: ["Chléb opečte a potřete ho rozkrojeným česnekem.", "Rajče nastrouhejte nebo nakrájejte, osolte a rozetřete na chleba.", "Navrch dejte sardinky.", "Pokapejte citronem a posypte petrželí a pepřem."]
  },
  {
    id: "tofu-scramble",
    nazev: "Tofu na kurkumě se špenátem",
    puvod: "rostlinná míchaná vejce",
    cas: 10, bilkoviny: 22,
    proc: "Tofu má bílkovin jako vejce a ke kurkumě se hodí trocha pepře.",
    suroviny: ["150 g pevného tofu", "1/2 lžičky kurkumy", "hrst špenátu", "1/2 cibule", "lžíce oleje", "sůl, pepř, sójová omáčka", "plátek chleba"],
    postup: ["Na oleji osmahněte cibuli.", "Tofu rozdrobte rukou do pánve, přidejte kurkumu a pepř.", "Opékejte 4 minuty, pak přidejte špenát.", "Dochuťte sójovou omáčkou, podávejte s chlebem."]
  },
  {
    id: "baked-oats",
    nazev: "Pečená ovesná kaše s borůvkami",
    puvod: "připravíte večer, ráno jen ohřejete",
    cas: 30, bilkoviny: 21,
    proc: "Vejce a jogurt zapečené s ovesem. Sytí jako kus koláče, jen bez cukru.",
    suroviny: ["50 g ovesných vloček", "1 vejce", "100 g bílého jogurtu", "1/2 zralého banánu", "50 ml mléka", "1/2 lžičky prášku do pečiva", "hrst borůvek (i mražených)"],
    postup: ["Troubu předehřejte na 180 °C.", "Rozmixujte vločky, vejce, jogurt, banán, mléko a prášek do pečiva.", "Nalijte do zapékací misky a vmáčkněte borůvky.", "Pečte 20–25 minut. Dá se upéct večer a ráno ohřát."]
  },
  {
    id: "dhal",
    nazev: "Rychlý čočkový dhal s vejcem",
    puvod: "Indie",
    cas: 20, bilkoviny: 22,
    proc: "Červená čočka je za 15 minut uvařená a sytí na dlouho.",
    suroviny: ["60 g červené čočky", "250 ml vody", "1/2 lžičky kari, špetka kurkumy", "kousek zázvoru", "2 lžíce kokosového mléka", "1 vejce natvrdo", "citron, koriandr"],
    postup: ["Čočku propláchněte a vařte s vodou, kořením a zázvorem 12–15 minut do rozvaření.", "Vmíchejte kokosové mléko a osolte.", "Dejte do misky a navrch půlky vejce.", "Zakápněte citronem a posypte koriandrem."]
  },
  {
    id: "labneh",
    nazev: "Labneh mísa s vejcem a za'atarem",
    puvod: "Libanon",
    cas: 10, bilkoviny: 22,
    proc: "Hustý jogurt, vejce a olivy. Slaná snídaně se spoustou bílkovin.",
    suroviny: ["150 g labneh nebo řeckého jogurtu", "1 vejce na měkko", "okurka, rajčata", "pár oliv", "lžička za'ataru (nebo tymián a sezam)", "olivový olej, plátek pita chleba"],
    postup: ["Jogurt rozetřete do mělké misky.", "Navrch dejte nakrájenou okurku, rajčata a olivy.", "Přidejte rozpůlené vejce.", "Posypte za'atarem, zalijte olejem a podávejte s pitou."]
  },
  {
    id: "jahly-mrkev",
    nazev: "Jáhlová kaše jako mrkvový dort",
    puvod: "sladká varianta",
    cas: 20, bilkoviny: 18,
    proc: "Jáhly, mrkev a ořechy s jogurtem. Chutná jako dezert, ale do oběda vydrží.",
    suroviny: ["50 g jáhel", "200 ml mléka", "1 menší mrkev", "skořice, muškátový oříšek", "lžíce rozinek", "3 lžíce řeckého jogurtu", "hrst vlašských ořechů"],
    postup: ["Jáhly spařte horkou vodou, aby nehořkly.", "Vařte je v mléce s nastrouhanou mrkví, rozinkami a kořením asi 15 minut.", "Nechte chvíli odstát.", "Navrch dejte jogurt a nasekané ořechy."]
  },
  {
    id: "okonomiyaki",
    nazev: "Zelná placka okonomijaki",
    puvod: "Japonsko",
    cas: 20, bilkoviny: 17,
    proc: "Většinu tvoří zelí, drží ho dohromady vejce. Hodně objemu a málo škrobu.",
    suroviny: ["150 g bílého zelí", "2 vejce", "2 lžíce hladké mouky", "1 jarní cibulka", "lžíce oleje", "majonéza a sójová nebo worcester omáčka", "sezam"],
    postup: ["Zelí nakrájejte na tenké nudličky.", "Smíchejte s vejci, moukou, cibulkou a solí.", "Na oleji opékejte silnou placku pod pokličkou 5 minut, otočte a dalších 4–5 minut.", "Pomažte omáčkou, pokapejte majonézou a posypte sezamem."]
  },
  {
    id: "quinoa",
    nazev: "Quinoa kaše s jablkem a pekany",
    puvod: "sladká varianta",
    cas: 20, bilkoviny: 17,
    proc: "Quinoa má všechny esenciální aminokyseliny a víc bílkovin než oves.",
    suroviny: ["50 g quinoy", "200 ml mléka", "1/2 jablka", "skořice", "lžička javorového sirupu", "hrst pekanových ořechů", "lžíce mandlového másla"],
    postup: ["Quinou propláchněte na sítku.", "Vařte ji v mléce se skořicí 15 minut, až změkne.", "Vmíchejte nastrouhané jablko a sirup.", "Navrch ořechy a mandlové máslo."]
  },
  {
    id: "pesto-vejce",
    nazev: "Vejce smažená v pestu",
    puvod: "",
    cas: 10, bilkoviny: 17,
    proc: "Vejce smažená přímo v pestu. Tuk z oleje a sýra pomáhá zasytit.",
    suroviny: ["2 vejce", "1 lžíce pesta", "1 plátek kváskového chleba", "1/4 avokáda", "hrst rukoly", "chilli vločky"],
    postup: ["Pesto rozetřete na studenou pánev a zahřejte, až začne prskat.", "Vyklepněte do něj vejce a smažte do požadované tuhosti.", "Chléb opečte a dejte na něj avokádo a rukolu.", "Navrch vejce, posypte chilli."]
  },
  {
    id: "batat",
    nazev: "Pečený batát plněný vejcem a fazolemi",
    puvod: "batát upečený večer",
    cas: 15, bilkoviny: 19,
    proc: "Batát pouští cukr pomalu, vejce s fazolemi přidají bílkoviny.",
    suroviny: ["1 menší upečený batát", "1 vejce", "80 g černých fazolí", "lžíce bílého jogurtu", "jarní cibulka", "uzená paprika"],
    postup: ["Batát upečte večer při 200 °C asi 45 minut, nebo ho ráno dejte na 8 minut do mikrovlnky.", "Rozkrojte ho a dužinu lehce rozmačkejte.", "Naplňte ohřátými fazolemi a navrch dejte volské oko.", "Přidejte jogurt, cibulku a uzenou papriku."]
  },
  {
    id: "chia-mango",
    nazev: "Chia s jogurtem, mangem a limetkou",
    puvod: "připravíte večer",
    cas: 5, bilkoviny: 20,
    proc: "Chia nabobtná a sytí objemem, řecký jogurt k tomu přidá bílkoviny.",
    suroviny: ["3 lžíce chia semínek", "150 g řeckého jogurtu", "100 ml mléka", "1/2 manga", "limetková kůra", "lžíce kokosových lupínků"],
    postup: ["Večer smíchejte chia, mléko a polovinu jogurtu, dejte do lednice.", "Ráno promíchejte.", "Navrstvěte zbylý jogurt a nakrájené mango.", "Posypte limetkovou kůrou a kokosem."]
  },
  {
    id: "kimchi-ryze",
    nazev: "Smažená rýže s kimchi a vejcem",
    puvod: "Korea, kimchi bokkeumbap",
    cas: 10, bilkoviny: 16,
    proc: "Zbytek rýže, kimchi a vejce. Hotové za deset minut, kysaná zelenina dodá chuť.",
    suroviny: ["150 g uvařené rýže", "60 g kimchi", "1 vejce", "50 g tofu nebo šunky", "sezamový olej", "jarní cibulka, sezam"],
    postup: ["Na sezamovém oleji orestujte nakrájené kimchi 2 minuty.", "Přidejte rýži a tofu, smažte, až se rýže začne lehce opékat.", "Na kraji pánve usmažte volské oko.", "Podávejte s vejcem navrch, posypte cibulkou a sezamem."]
  },
  {
    id: "polenta",
    nazev: "Krémová polenta s houbami a vejcem",
    puvod: "Itálie",
    cas: 15, bilkoviny: 17,
    proc: "Teplá a krémová, s parmazánem a vejcem do oběda vydrží.",
    suroviny: ["40 g instantní polenty", "200 ml mléka a vody napůl", "100 g žampionů", "1 vejce", "20 g parmazánu", "tymián, máslo"],
    postup: ["Houby orestujte na másle s tymiánem.", "Mléko s vodou přiveďte k varu, vmíchejte polentu a za míchání vařte 3–5 minut.", "Vmíchejte parmazán.", "Navrch houby a vejce na měkko nebo volské oko."]
  },
  {
    id: "zoats",
    nazev: "Ovesná kaše s cuketou a arašídovým máslem",
    puvod: "zeleninu v kaši nepoznáte",
    cas: 10, bilkoviny: 18,
    proc: "Cuketa přidá objem a vlákninu, arašídové máslo tuk a bílkoviny.",
    suroviny: ["40 g ovesných vloček", "200 ml mléka", "1/3 cukety", "1 lžíce arašídového másla", "skořice", "1/2 banánu", "lžíce řeckého jogurtu"],
    postup: ["Cuketu najemno nastrouhejte, slupku nechte.", "Vařte s vločkami, mlékem a skořicí 5 minut.", "Vmíchejte rozmačkaný banán.", "Navrch dejte arašídové máslo a jogurt."]
  },
  {
    id: "ricotta-redkvicky",
    nazev: "Chléb s ricottou, ředkvičkami a vejcem",
    puvod: "Francie, radis au beurre",
    cas: 10, bilkoviny: 19,
    proc: "Ricotta a vejce dají bílkoviny, ředkvičky křupou.",
    suroviny: ["2 plátky žitného chleba", "60 g ricotty", "1 vejce natvrdo", "4 ředkvičky", "pažitka", "vločková sůl, pepř, olivový olej"],
    postup: ["Vejce uvařte natvrdo, asi 9 minut.", "Chléb namažte ricottou.", "Poklaďte tenkými plátky ředkviček a vejce.", "Posypte pažitkou, solí a pepřem a pokapejte olejem."]
  },
  {
    id: "tempeh",
    nazev: "Sendvič s opečeným tempehem",
    puvod: "Indonésie",
    cas: 15, bilkoviny: 24,
    proc: "Tempeh je fermentovaná sója s hodně bílkovinami i vlákninou.",
    suroviny: ["80 g tempehu", "1 lžíce sójové omáčky, lžička javorového sirupu, uzená paprika", "2 plátky celozrnného chleba", "salát, rajče", "lžíce hummusu"],
    postup: ["Tempeh nakrájejte na tenké plátky.", "Opečte ho na oleji dozlatova, pak přilijte sójovou omáčku se sirupem a paprikou a nechte zkaramelizovat.", "Chléb namažte hummusem.", "Složte sendvič s tempehem, salátem a rajčetem."]
  },
  {
    id: "miso",
    nazev: "Miso polévka s tofu a rýží",
    puvod: "Japonsko, běžná snídaně",
    cas: 10, bilkoviny: 18,
    proc: "Japonská domácí snídaně: miso polévka s tofu a k tomu rýže s vejcem.",
    suroviny: ["1 lžíce miso pasty", "300 ml vody", "100 g tofu", "kousek řasy wakame (nepovinné)", "jarní cibulka", "100 g uvařené rýže", "1 vejce"],
    postup: ["Vodu ohřejte těsně pod bod varu, přidejte tofu a řasu.", "Miso rozmíchejte v naběračce vody a vlijte zpátky, už nevařte.", "Rýži ohřejte a dejte na ni vejce na měkko.", "Polévku posypte cibulkou."]
  },
  {
    id: "skyr-dyne",
    nazev: "Skyr s dýní, skořicí a pekany",
    puvod: "chutná jako dýňový koláč",
    cas: 5, bilkoviny: 20,
    proc: "Skyr má asi dvakrát víc bílkovin než běžný jogurt.",
    suroviny: ["150 g skyru", "3 lžíce dýňového pyré (Hokkaido upečená večer)", "skořice, zázvor, muškát", "lžička javorového sirupu", "hrst pekanových ořechů", "lžíce ovesných vloček"],
    postup: ["Dýňové pyré smíchejte s kořením a sirupem.", "Do sklenice navrstvěte skyr a dýni.", "Vločky a ořechy opražte nasucho na pánvi.", "Posypte navrch."]
  },
  {
    id: "rosti",
    nazev: "Bramborové rösti s vejcem a cottage",
    puvod: "Švýcarsko",
    cas: 20, bilkoviny: 20,
    proc: "Brambory k vejci a cottage. Sytí jako oběd, ale ráno ještě lehce.",
    suroviny: ["1 velký brambor", "1 vejce", "100 g cottage sýra", "pažitka", "lžíce másla nebo oleje", "kysané zelí nebo okurka k tomu"],
    postup: ["Brambor nastrouhejte nahrubo, vymačkejte vodu a osolte.", "Na másle vytvořte placku a opékejte 6 minut z každé strany dozlatova.", "Mezitím usmažte vejce.", "Na rösti dejte cottage, vejce a pažitku, k tomu zelí."]
  }
];
