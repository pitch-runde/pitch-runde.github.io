/* Wörter nach Themen: tägliche Portionen mit Redewendungen fürs Sprechen (Kennenlernen → Abrufen → Erinnern),
   wie bei Mimo/Brilliant. In dieser Phase nur für den Admin-Account sichtbar (siehe THM_UNLOCKED unten) -
   alle anderen sehen in "Vokabeln" nichts, bis das Thema fertig getestet ist. */
(function(){
 let THM_UNLOCKED=false;
 /* Admin-Status kommt vom bestehenden /api/me (isAdmin, über ADMIN_TELEGRAM_IDS) -
    derselbe Mechanismus, der schon die Treffen-Admin-Funktionen freischaltet.
    (Bugfix: rief vorher window.claude.use("user") - eine Artefakt-Umgebungs-API,
    die es im echten Telegram WebView nie gab, weshalb dieser Gate dort IMMER
    false zurückgab, auch für den echten Admin.) */
 async function checkAdminUnlock(){
  try{
   /* Nur auf localhost: Freischalten zum Testen per localStorage, ohne Quellcode zu
      ändern. Auf den echten Domains (siehe unten) greift das nie - dieser Zweig
      läuft dort gar nicht erst an. */
   if((location.hostname==="localhost"||location.hostname==="127.0.0.1")&&localStorage.getItem("pr_thm_dev_unlock")==="1")return true;
   if(!window.PR_API)return false;
   const me=await window.PR_API("GET","me");
   return !!(me&&me.isAdmin);
  }catch(_){return false}
 }
 /* Bug-/Nutzungs-Log: nur lokal im Browser der jeweiligen Person - es gibt (noch)
    keinen Server-Endpunkt, der das über alle Nutzer zusammenführt. Zeigt also nur,
    was im GERADE BENUTZTEN Browser passiert ist, nicht "wie Leute die App
    benutzen" insgesamt. Admin-Ansicht dafür: renderAdminDebug() in index.html. */
 const EVENTS_KEY="pr_events_log",EVENTS_MAX=300;
 function loadEvents(){try{return JSON.parse(localStorage.getItem(EVENTS_KEY)||"[]")}catch(_){return[]}}
 function saveEvents(list){try{localStorage.setItem(EVENTS_KEY,JSON.stringify(list))}catch(_){/* Speicher voll o. ä. - Logging ist nicht kritisch */}}
 function logEvent(type,data){
  const list=loadEvents();
  list.push(Object.assign({t:Date.now(),type},data||{}));
  if(list.length>EVENTS_MAX)list.splice(0,list.length-EVENTS_MAX);
  saveEvents(list);
 }
 window.addEventListener("error",e=>{logEvent("js_error",{message:e.message,source:e.filename,line:e.lineno})});
 window.addEventListener("unhandledrejection",e=>{logEvent("js_rejection",{message:String((e.reason&&e.reason.message)||e.reason||"")})});

 const ICON_SPEAKER='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9.5v5c0 .83.67 1.5 1.5 1.5H8l4.6 3.68c.63.5 1.4.02 1.4-.78V6.6c0-.8-.77-1.28-1.4-.78L8 9.5H5.5C4.67 9.5 4 10.17 4 9.5Z"/><path fill="currentColor" d="M16.2 8.3a1 1 0 0 1 1.4.1 6 6 0 0 1 0 7.2 1 1 0 1 1-1.5-1.3 4 4 0 0 0 0-4.6 1 1 0 0 1 .1-1.4Z"/></svg>';
 const ICON_PLANE='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 30 L34 10 L26 34 L20 26 Z" fill="#4a7fc9"/><path d="M8 30 L20 26 L14 36 Z" fill="#7fa0d6"/><path d="M6 14c6-2 10 2 8 7" stroke="#bcd3ee" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>';
 const ICON_BUILDING='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6 L40 16 H8 Z" fill="#c9742f"/><rect x="10" y="18" width="6" height="20" rx="2" fill="#c9742f"/><rect x="21" y="18" width="6" height="20" rx="2" fill="#e0a05c"/><rect x="32" y="18" width="6" height="20" rx="2" fill="#c9742f"/><rect x="8" y="40" width="32" height="4" rx="2" fill="#a85f22"/></svg>';
 const ICON_FILM='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="14" width="36" height="28" rx="3" fill="#6a5acd"/><path d="M6 14 L14 6 H20 L14 14 Z" fill="#8f7fe8"/><path d="M20 14 L28 6 H34 L28 14 Z" fill="#8f7fe8"/><rect x="6" y="14" width="36" height="6" fill="#3f3580"/></svg>';
 const ICON_OWL='<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="26" rx="16" ry="18" fill="#7a6a53"/><circle cx="17" cy="22" r="6" fill="#fff"/><circle cx="31" cy="22" r="6" fill="#fff"/><circle cx="17" cy="22" r="3" fill="#2c2c2a"/><circle cx="31" cy="22" r="3" fill="#2c2c2a"/><path d="M24 26 L20 32 H28 Z" fill="#d79a2c"/></svg>';

 const TOPICS={
  flughafen:{
   id:"flughafen",title:"Flughafen",icon:ICON_PLANE,
   days:[
    [
     {phrase:"Wo ist der Check-in-Schalter?",meaning:"Где стойка регистрации?",words:[{text:"Check-in-Schalter",article:"der",meaning:"стойка регистрации"}]},
     {phrase:"Ich habe einen Flug nach Berlin gebucht.",meaning:"Я забронировал(а) рейс в Берлин.",words:[{text:"Flug",article:"der",meaning:"рейс"},{text:"buchen",meaning:"бронировать",tenses:{praesens:"bucht",perfekt:"hat gebucht"}}]},
     {phrase:"Ich möchte einen Fensterplatz.",meaning:"Я хотел(а) бы место у окна.",words:[{text:"Fensterplatz",article:"der",meaning:"место у окна"},{text:"möchten",meaning:"хотел(а) бы"}]},
     {phrase:"Wie viel Gepäck darf ich mitnehmen?",meaning:"Сколько багажа я могу взять?",words:[{text:"Gepäck",article:"das",meaning:"багаж"},{text:"mitnehmen",meaning:"брать с собой",tenses:{praesens:"nimmt mit",perfekt:"hat mitgenommen"}}]},
     {phrase:"Mein Koffer ist zu schwer.",meaning:"Мой чемодан слишком тяжёлый.",words:[{text:"Koffer",article:"der",meaning:"чемодан"},{text:"schwer",meaning:"тяжёлый"}]}
    ],
    [
     {phrase:"Wo ist die Sicherheitskontrolle?",meaning:"Где контроль безопасности?",words:[{text:"Sicherheitskontrolle",article:"die",meaning:"контроль безопасности"}]},
     {phrase:"Muss ich die Schuhe ausziehen?",meaning:"Мне нужно снять обувь?",words:[{text:"Schuhe",article:"die",meaning:"обувь"},{text:"ausziehen",meaning:"снимать",tenses:{praesens:"zieht aus",perfekt:"hat ausgezogen"}}]},
     {phrase:"Hier ist mein Reisepass.",meaning:"Вот мой паспорт.",words:[{text:"Reisepass",article:"der",meaning:"загранпаспорт"}]},
     {phrase:"Ich habe nichts zu verzollen.",meaning:"Мне нечего декларировать.",words:[{text:"verzollen",meaning:"декларировать (на таможне)",tenses:{praesens:"verzollt",perfekt:"hat verzollt"}}]},
     {phrase:"Wie lange dauert die Passkontrolle?",meaning:"Сколько длится паспортный контроль?",words:[{text:"Passkontrolle",article:"die",meaning:"паспортный контроль"},{text:"dauern",meaning:"длиться",tenses:{praesens:"dauert",perfekt:"hat gedauert"}}]}
    ],
    [
     {phrase:"Wo finde ich Gate B12?",meaning:"Где найти выход B12?",words:[{text:"Gate",article:"das",meaning:"выход на посадку"}]},
     {phrase:"Wann beginnt das Boarding?",meaning:"Когда начинается посадка?",words:[{text:"Boarding",article:"das",meaning:"посадка в самолёт"}]},
     {phrase:"Ist der Flug pünktlich?",meaning:"Рейс по расписанию?",words:[{text:"pünktlich",meaning:"вовремя, по расписанию"}]},
     {phrase:"Mein Flug hat Verspätung.",meaning:"Мой рейс задерживается.",words:[{text:"Verspätung",article:"die",meaning:"задержка"}]},
     {phrase:"Zeigen Sie bitte Ihre Bordkarte.",meaning:"Покажите, пожалуйста, посадочный талон.",words:[{text:"Bordkarte",article:"die",meaning:"посадочный талон"},{text:"zeigen",meaning:"показывать",tenses:{praesens:"zeigt",perfekt:"hat gezeigt"}}]}
    ],
    [
     {phrase:"Entschuldigung, das ist mein Platz.",meaning:"Извините, это моё место.",words:[{text:"Platz",article:"der",meaning:"место"}]},
     {phrase:"Könnte ich bitte etwas zu trinken haben?",meaning:"Можно мне что-нибудь попить?",words:[{text:"trinken",meaning:"пить",tenses:{praesens:"trinkt",perfekt:"hat getrunken"}}]},
     {phrase:"Wann landen wir?",meaning:"Когда мы приземлимся?",words:[{text:"landen",meaning:"приземляться",tenses:{praesens:"landet",perfekt:"ist gelandet"}}]},
     {phrase:"Dürfte ich bitte vorbei?",meaning:"Можно пройти?",words:[{text:"vorbei",meaning:"мимо, пройти"}]},
     {phrase:"Ich fühle mich nicht gut.",meaning:"Мне нехорошо.",words:[{text:"sich fühlen",meaning:"чувствовать себя",tenses:{praesens:"fühlt sich",perfekt:"hat sich gefühlt"}}]}
    ],
    [
     {phrase:"Wo ist die Gepäckausgabe?",meaning:"Где выдача багажа?",words:[{text:"Gepäckausgabe",article:"die",meaning:"выдача багажа"}]},
     {phrase:"Mein Koffer ist nicht angekommen.",meaning:"Мой чемодан не прибыл.",words:[{text:"ankommen",meaning:"прибывать",tenses:{praesens:"kommt an",perfekt:"ist angekommen"}}]},
     {phrase:"Ich habe meinen Anschlussflug verpasst.",meaning:"Я пропустил(а) стыковочный рейс.",words:[{text:"Anschlussflug",article:"der",meaning:"стыковочный рейс"},{text:"verpassen",meaning:"пропустить, опоздать",tenses:{praesens:"verpasst",perfekt:"hat verpasst"}}]},
     {phrase:"Wo ist der Ausgang?",meaning:"Где выход?",words:[{text:"Ausgang",article:"der",meaning:"выход"}]},
     {phrase:"Können Sie mir helfen, ein Taxi zu finden?",meaning:"Можете помочь найти такси?",words:[{text:"helfen",meaning:"помогать",tenses:{praesens:"hilft",perfekt:"hat geholfen"}},{text:"Taxi",article:"das",meaning:"такси"}]}
    ]
   ]
  },
  amt:{
   id:"amt",title:"Beim Amt",icon:ICON_BUILDING,
   days:[
    [
     {phrase:"Ich möchte einen Termin vereinbaren.",meaning:"Я хотел(а) бы договориться о встрече.",words:[{text:"Termin",article:"der",meaning:"встреча, приём"},{text:"vereinbaren",meaning:"договориться",tenses:{praesens:"vereinbart",perfekt:"hat vereinbart"}}]},
     {phrase:"Wo kann ich mich anmelden?",meaning:"Где я могу встать на учёт?",words:[{text:"sich anmelden",meaning:"регистрироваться, встать на учёт",tenses:{praesens:"meldet sich an",perfekt:"hat sich angemeldet"}}]},
     {phrase:"Ich brauche eine Anmeldebescheinigung.",meaning:"Мне нужна справка о регистрации.",words:[{text:"Anmeldebescheinigung",article:"die",meaning:"справка о регистрации"}]},
     {phrase:"Haben Sie meinen Termin bestätigt?",meaning:"Вы подтвердили мою встречу?",words:[{text:"bestätigen",meaning:"подтверждать",tenses:{praesens:"bestätigt",perfekt:"hat bestätigt"}}]},
     {phrase:"Der nächste freie Termin ist erst im März.",meaning:"Следующая свободная встреча только в марте.",words:[{text:"frei",meaning:"свободный"}]}
    ],
    [
     {phrase:"Welche Unterlagen brauche ich?",meaning:"Какие документы мне нужны?",words:[{text:"Unterlagen",article:"die",meaning:"документы (мн.ч.)"}]},
     {phrase:"Ich habe meinen Ausweis nicht dabei.",meaning:"У меня нет с собой удостоверения.",words:[{text:"Ausweis",article:"der",meaning:"удостоверение"}]},
     {phrase:"Können Sie das bitte kopieren?",meaning:"Можете это скопировать?",words:[{text:"kopieren",meaning:"копировать",tenses:{praesens:"kopiert",perfekt:"hat kopiert"}}]},
     {phrase:"Ich brauche eine beglaubigte Übersetzung.",meaning:"Мне нужен нотариально заверенный перевод.",words:[{text:"Übersetzung",article:"die",meaning:"перевод"},{text:"beglaubigt",meaning:"заверенный"}]},
     {phrase:"Wo bekomme ich eine Geburtsurkunde?",meaning:"Где получить свидетельство о рождении?",words:[{text:"Geburtsurkunde",article:"die",meaning:"свидетельство о рождении"}]}
    ],
    [
     {phrase:"Ich möchte meinen Aufenthaltstitel verlängern.",meaning:"Я хочу продлить вид на жительство.",words:[{text:"Aufenthaltstitel",article:"der",meaning:"вид на жительство"},{text:"verlängern",meaning:"продлевать",tenses:{praesens:"verlängert",perfekt:"hat verlängert"}}]},
     {phrase:"Wie lange dauert die Bearbeitung?",meaning:"Сколько длится обработка?",words:[{text:"Bearbeitung",article:"die",meaning:"обработка заявления"}]},
     {phrase:"Wann läuft meine Aufenthaltserlaubnis ab?",meaning:"Когда истекает моё разрешение на проживание?",words:[{text:"ablaufen",meaning:"истекать (о сроке)",tenses:{praesens:"läuft ab",perfekt:"ist abgelaufen"}}]},
     {phrase:"Ich warte auf eine Rückmeldung.",meaning:"Я жду ответа.",words:[{text:"Rückmeldung",article:"die",meaning:"ответ, обратная связь"}]},
     {phrase:"Brauche ich einen Nachweis über meine Arbeit?",meaning:"Нужна ли мне справка о работе?",words:[{text:"Nachweis",article:"der",meaning:"справка, подтверждение"}]}
    ],
    [
     {phrase:"Ich möchte mich arbeitslos melden.",meaning:"Я хочу встать на учёт по безработице.",words:[{text:"sich arbeitslos melden",meaning:"встать на учёт по безработице"}]},
     {phrase:"Wo finde ich das Antragsformular?",meaning:"Где найти бланк заявления?",words:[{text:"Antragsformular",article:"das",meaning:"бланк заявления"}]},
     {phrase:"Ich habe meine Unterlagen schon eingereicht.",meaning:"Я уже подал(а) документы.",words:[{text:"einreichen",meaning:"подавать документы",tenses:{praesens:"reicht ein",perfekt:"hat eingereicht"}}]},
     {phrase:"Wann bekomme ich eine Antwort?",meaning:"Когда я получу ответ?",words:[{text:"Antwort",article:"die",meaning:"ответ"}]},
     {phrase:"Ich brauche Hilfe beim Ausfüllen.",meaning:"Мне нужна помощь с заполнением.",words:[{text:"ausfüllen",meaning:"заполнять бланк",tenses:{praesens:"füllt aus",perfekt:"hat ausgefüllt"}}]}
    ],
    [
     {phrase:"Ich habe eine Frage zu meinem Antrag.",meaning:"У меня вопрос по моему заявлению.",words:[{text:"Antrag",article:"der",meaning:"заявление"}]},
     {phrase:"Mein Schreiben ist nicht angekommen.",meaning:"Моё письмо не дошло.",words:[{text:"Schreiben",article:"das",meaning:"письмо (официальное)"}]},
     {phrase:"Kann ich mit jemandem anders sprechen?",meaning:"Могу я поговорить с кем-то другим?",words:[]},
     {phrase:"Wie kann ich Widerspruch einlegen?",meaning:"Как подать возражение?",words:[{text:"Widerspruch einlegen",meaning:"подать возражение"}]},
     {phrase:"Gibt es eine Wartenummer?",meaning:"Есть номер очереди?",words:[{text:"Wartenummer",article:"die",meaning:"номер очереди"}]}
    ]
   ]
  },
  kino:{
   id:"kino",title:"Kino",icon:ICON_FILM,
   days:[
    [
     {phrase:"Welchen Film wollen wir uns ansehen?",meaning:"Какой фильм посмотрим?",words:[{text:"ansehen",meaning:"смотреть (фильм)",tenses:{praesens:"sieht an",perfekt:"hat angesehen"}}]},
     {phrase:"Läuft der Film mit Untertiteln oder synchronisiert?",meaning:"Фильм с субтитрами или дублированный?",words:[{text:"synchronisiert",meaning:"дублированный"}]},
     {phrase:"Ich hole schnell Popcorn und was zu trinken.",meaning:"Я быстро куплю попкорн и что-нибудь попить.",words:[{text:"Popcorn",article:"das",meaning:"попкорн"}]},
     {phrase:"Wo sind die besten Plätze im Saal?",meaning:"Где лучшие места в зале?",words:[{text:"Saal",article:"der",meaning:"зал"}]},
     {phrase:"Die Vorstellung beginnt in zehn Minuten.",meaning:"Сеанс начинается через десять минут.",words:[{text:"Vorstellung",article:"die",meaning:"сеанс"}]}
    ],
    [
     {phrase:"Könnten Sie bitte Ihr Handy leise stellen?",meaning:"Не могли бы вы сделать телефон потише?",words:[{text:"leise stellen",meaning:"сделать потише"}]},
     {phrase:"Ich sehe von hier aus nichts.",meaning:"Отсюда мне ничего не видно.",words:[{text:"sehen",meaning:"видеть",tenses:{praesens:"sieht",perfekt:"hat gesehen"}}]},
     {phrase:"Entschuldigung, ist der Platz neben Ihnen frei?",meaning:"Извините, место рядом с вами свободно?",words:[{text:"frei",meaning:"свободный"}]},
     {phrase:"Der Film hat gerade erst angefangen.",meaning:"Фильм только что начался.",words:[{text:"anfangen",meaning:"начинаться",tenses:{praesens:"fängt an",perfekt:"hat angefangen"}}]},
     {phrase:"Sei bitte leise, ich will nichts verpassen.",meaning:"Пожалуйста, тише, не хочу ничего пропустить.",words:[{text:"verpassen",meaning:"пропустить",tenses:{praesens:"verpasst",perfekt:"hat verpasst"}}]}
    ],
    [
     {phrase:"Wie hat dir der Film gefallen?",meaning:"Как тебе фильм понравился?",words:[{text:"gefallen",meaning:"нравиться",tenses:{praesens:"gefällt",perfekt:"hat gefallen"}}]},
     {phrase:"Das Ende hat mich total überrascht.",meaning:"Конец меня полностью удивил.",words:[{text:"überraschen",meaning:"удивлять",tenses:{praesens:"überrascht",perfekt:"hat überrascht"}}]},
     {phrase:"Die Hauptfigur war mir unsympathisch.",meaning:"Главный герой был мне неприятен.",words:[{text:"Hauptfigur",article:"die",meaning:"главный герой"}]},
     {phrase:"Ich fand die Story ziemlich vorhersehbar.",meaning:"Я нашёл(нашла) сюжет довольно предсказуемым.",words:[{text:"vorhersehbar",meaning:"предсказуемый"}]},
     {phrase:"Der Film war viel zu lang.",meaning:"Фильм был слишком длинным.",words:[{text:"lang",meaning:"длинный"}]}
    ],
    [
     {phrase:"Was für Filme magst du am liebsten?",meaning:"Какие фильмы тебе нравятся больше всего?",words:[{text:"mögen",meaning:"любить, нравиться",tenses:{praesens:"mag",perfekt:"hat gemocht"}}]},
     {phrase:"Ich stehe eher auf Komödien als auf Horrorfilme.",meaning:"Я больше люблю комедии, чем ужасы.",words:[{text:"Komödie",article:"die",meaning:"комедия"}]},
     {phrase:"Science-Fiction interessiert mich nicht besonders.",meaning:"Научная фантастика меня не особо интересует.",words:[{text:"interessieren",meaning:"интересовать",tenses:{praesens:"interessiert",perfekt:"hat interessiert"}}]},
     {phrase:"Dokumentarfilme finde ich meistens langweilig.",meaning:"Документальные фильмы я обычно нахожу скучными.",words:[{text:"langweilig",meaning:"скучный"}]},
     {phrase:"Ich schaue gern Filme mit einer wahren Geschichte.",meaning:"Я люблю смотреть фильмы по реальной истории.",words:[{text:"Geschichte",article:"die",meaning:"история"}]}
    ],
    [
     {phrase:"Welche Serie schaust du gerade?",meaning:"Какой сериал ты сейчас смотришь?",words:[{text:"Serie",article:"die",meaning:"сериал"}]},
     {phrase:"Ich habe die ganze Staffel an einem Abend gesehen.",meaning:"Я посмотрел(а) весь сезон за один вечер.",words:[{text:"Staffel",article:"die",meaning:"сезон (сериала)"}]},
     {phrase:"Kannst du mir das Passwort für Netflix geben?",meaning:"Можешь дать мне пароль от Netflix?",words:[{text:"Passwort",article:"das",meaning:"пароль"}]},
     {phrase:"Ich bin noch nicht bis zum Ende gekommen.",meaning:"Я ещё не дошёл(дошла) до конца.",words:[{text:"kommen",meaning:"приходить, добираться",tenses:{praesens:"kommt",perfekt:"ist gekommen"}}]},
     {phrase:"Bitte keine Spoiler, ich hab's noch nicht gesehen!",meaning:"Пожалуйста, без спойлеров, я ещё не видел(а)!",words:[{text:"Spoiler",article:"der",meaning:"спойлер"}]}
    ]
   ]
  },
  philosophie:{
   id:"philosophie",title:"Philosophie",icon:ICON_OWL,
   days:[
    [
     {phrase:"Ich habe mir letztens eine interessante Frage gestellt.",meaning:"Я недавно задал(а) себе интересный вопрос.",words:[{text:"Frage",article:"die",meaning:"вопрос"}]},
     {phrase:"Hast du schon mal darüber nachgedacht?",meaning:"Ты когда-нибудь думал(а) об этом?",words:[{text:"nachdenken",meaning:"задумываться",tenses:{praesens:"denkt nach",perfekt:"hat nachgedacht"}}]},
     {phrase:"Darf ich dich was Philosophisches fragen?",meaning:"Можно спросить тебя кое-что философское?",words:[{text:"philosophisch",meaning:"философский"}]},
     {phrase:"Das beschäftigt mich schon eine Weile.",meaning:"Это занимает меня уже какое-то время.",words:[{text:"beschäftigen",meaning:"занимать (мысли)",tenses:{praesens:"beschäftigt",perfekt:"hat beschäftigt"}}]},
     {phrase:"Lass uns mal richtig tief darüber reden.",meaning:"Давай серьёзно об этом поговорим.",words:[{text:"tief",meaning:"глубоко"}]}
    ],
    [
     {phrase:"Meiner Meinung nach ist das gar nicht so einfach.",meaning:"На мой взгляд, это не так просто.",words:[{text:"Meinung",article:"die",meaning:"мнение"}]},
     {phrase:"Ich sehe das etwas anders.",meaning:"Я смотрю на это немного иначе.",words:[{text:"anders",meaning:"иначе"}]},
     {phrase:"Für mich persönlich bedeutet das vor allem Freiheit.",meaning:"Для меня лично это значит прежде всего свободу.",words:[{text:"bedeuten",meaning:"значить",tenses:{praesens:"bedeutet",perfekt:"hat bedeutet"}}]},
     {phrase:"Ich bin mir da nicht so sicher.",meaning:"Я в этом не так уверен(а).",words:[{text:"sicher",meaning:"уверенный"}]},
     {phrase:"Ehrlich gesagt, habe ich keine klare Antwort darauf.",meaning:"Честно говоря, у меня нет чёткого ответа на это.",words:[{text:"klar",meaning:"чёткий, ясный"}]}
    ],
    [
     {phrase:"Da muss ich dir widersprechen.",meaning:"Тут я должен(должна) тебе возразить.",words:[{text:"widersprechen",meaning:"возражать",tenses:{praesens:"widerspricht",perfekt:"hat widersprochen"}}]},
     {phrase:"Das sehe ich genauso.",meaning:"Я вижу это точно так же.",words:[{text:"genauso",meaning:"точно так же"}]},
     {phrase:"Irgendwie überzeugt mich das nicht.",meaning:"Меня это как-то не убеждает.",words:[{text:"überzeugen",meaning:"убеждать",tenses:{praesens:"überzeugt",perfekt:"hat überzeugt"}}]},
     {phrase:"Da ist was Wahres dran.",meaning:"В этом есть доля правды.",words:[{text:"wahr",meaning:"правдивый"}]},
     {phrase:"Lass es mich anders erklären.",meaning:"Дай объясню по-другому.",words:[{text:"erklären",meaning:"объяснять",tenses:{praesens:"erklärt",perfekt:"hat erklärt"}}]}
    ],
    [
     {phrase:"Was gibt deinem Leben eigentlich einen Sinn?",meaning:"Что на самом деле придаёт смысл твоей жизни?",words:[{text:"Sinn",article:"der",meaning:"смысл"}]},
     {phrase:"Glaubst du an das Schicksal?",meaning:"Ты веришь в судьбу?",words:[{text:"Schicksal",article:"das",meaning:"судьба"}]},
     {phrase:"Ich frage mich manchmal, was nach dem Tod kommt.",meaning:"Я иногда задумываюсь, что будет после смерти.",words:[{text:"Tod",article:"der",meaning:"смерть"}]},
     {phrase:"Freiheit bedeutet für mich, Entscheidungen treffen zu können.",meaning:"Свобода для меня значит возможность принимать решения.",words:[{text:"Freiheit",article:"die",meaning:"свобода"}]},
     {phrase:"Manche Dinge versteht man erst später im Leben.",meaning:"Некоторые вещи понимаешь только позже в жизни.",words:[{text:"verstehen",meaning:"понимать",tenses:{praesens:"versteht",perfekt:"hat verstanden"}}]}
    ],
    [
     {phrase:"Kannst du das genauer erklären?",meaning:"Можешь объяснить это подробнее?",words:[{text:"genauer",meaning:"подробнее"}]},
     {phrase:"Was meinst du damit genau?",meaning:"Что именно ты имеешь в виду?",words:[{text:"meinen",meaning:"иметь в виду",tenses:{praesens:"meint",perfekt:"hat gemeint"}}]},
     {phrase:"Das ist ein guter Punkt.",meaning:"Это хорошая мысль/довод.",words:[{text:"Punkt",article:"der",meaning:"мысль, довод"}]},
     {phrase:"Worauf willst du eigentlich hinaus?",meaning:"К чему ты вообще клонишь?",words:[{text:"hinauswollen",meaning:"клонить к чему-то"}]},
     {phrase:"Jetzt wird's richtig spannend.",meaning:"Вот теперь становится по-настоящему интересно.",words:[{text:"spannend",meaning:"интересный, захватывающий"}]}
    ]
   ]
  }
 };
 const TOPIC_ORDER=["flughafen","amt","kino","philosophie"];

 /* Jeder Tag hat ein eigenes Unterthema (nicht nur "Tag 1", "Tag 2") - zeigt sich in
    Tagesliste/Kennenlernen/Abrufen und ordnet später auch den Reserve-Pool (EXTRA_PHRASES)
    thematisch passend zu, statt zufällig querbeet. */
 const DAY_THEMES={
  flughafen:["Registrierung / Check-in","Sicherheitskontrolle","Gate / Boarding","An Bord","Ankunft / Gepäckausgabe"],
  amt:["Termin vereinbaren","Unterlagen / Dokumente","Aufenthaltstitel","Arbeitslosmeldung","Nachfrage / Beschwerde"],
  kino:["Einen Film auswählen","Im Kino","Nach dem Film / Meinung sagen","Genres und Vorlieben","Streaming zuhause"],
  philosophie:["Ein Gespräch beginnen","Eigene Meinung ausdrücken","Widersprechen / zustimmen","Sinn des Lebens / große Fragen","Nachfragen und vertiefen"]
 };
 function dayTheme(topicId,dayIdx){return (DAY_THEMES[topicId]||[])[dayIdx]||""}

 /* Reserve-Pool pro Tag: wird angeboten, wenn man eine Phrase als "schon bekannt" markiert
    und durch etwas anderes ersetzen will (UI dafür folgt als eigener Schritt) - deshalb schon
    jetzt mit fester id pro Phrase, unabhängig vom Index im Haupt-Array. */
 const EXTRA_PHRASES={
  flughafen:[
   [
    {id:"flughafen:0:x0",phrase:"Ich habe online eingecheckt.",meaning:"Я зарегистрировалась онлайн.",words:[{text:"einchecken",meaning:"регистрироваться на рейс",tenses:{praesens:"checkt ein",perfekt:"hat eingecheckt"}}]},
    {id:"flughafen:0:x1",phrase:"Kann ich meinen Sitzplatz wechseln?",meaning:"Можно поменять место?",words:[{text:"Sitzplatz",article:"der",meaning:"место (в самолёте)"},{text:"wechseln",meaning:"менять",tenses:{praesens:"wechselt",perfekt:"hat gewechselt"}}]},
    {id:"flughafen:0:x2",phrase:"Wie viele Taschen darf ich aufgeben?",meaning:"Сколько сумок можно сдать в багаж?",words:[{text:"aufgeben",meaning:"сдавать в багаж",tenses:{praesens:"gibt auf",perfekt:"hat aufgegeben"}}]}
   ],
   [
    {id:"flughafen:1:x0",phrase:"Ich habe meine Flüssigkeiten im Klarsichtbeutel.",meaning:"У меня жидкости в прозрачном пакете.",words:[{text:"Klarsichtbeutel",article:"der",meaning:"прозрачный пакет"}]},
    {id:"flughafen:1:x1",phrase:"Bitte legen Sie Ihre Taschen auf das Band.",meaning:"Пожалуйста, положите сумки на ленту.",words:[{text:"Band",article:"das",meaning:"лента (конвейер)"},{text:"legen",meaning:"класть",tenses:{praesens:"legt",perfekt:"hat gelegt"}}]},
    {id:"flughafen:1:x2",phrase:"Ich habe meinen Pass verloren.",meaning:"Я потерял(а) паспорт.",words:[{text:"verlieren",meaning:"терять",tenses:{praesens:"verliert",perfekt:"hat verloren"}}]}
   ],
   [
    {id:"flughafen:2:x0",phrase:"Welche Gate-Nummer haben wir?",meaning:"Какой у нас номер выхода?",words:[{text:"Gate-Nummer",article:"die",meaning:"номер выхода"}]},
    {id:"flughafen:2:x1",phrase:"Die Passagiere werden gebeten einzusteigen.",meaning:"Пассажиров просят садиться в самолёт.",words:[{text:"einsteigen",meaning:"садиться (в транспорт)",tenses:{praesens:"steigt ein",perfekt:"ist eingestiegen"}}]},
    {id:"flughafen:2:x2",phrase:"Wo ist der Wartebereich?",meaning:"Где зона ожидания?",words:[{text:"Wartebereich",article:"der",meaning:"зона ожидания"}]}
   ],
   [
    {id:"flughafen:3:x0",phrase:"Könnten Sie mir eine Decke geben?",meaning:"Не могли бы вы дать мне плед?",words:[{text:"Decke",article:"die",meaning:"плед, одеяло"},{text:"geben",meaning:"давать",tenses:{praesens:"gibt",perfekt:"hat gegeben"}}]},
    {id:"flughafen:3:x1",phrase:"Wie lange dauert der Flug noch?",meaning:"Сколько ещё лететь?",words:[{text:"dauern",meaning:"длиться",tenses:{praesens:"dauert",perfekt:"hat gedauert"}}]},
    {id:"flughafen:3:x2",phrase:"Ich habe Angst vor dem Fliegen.",meaning:"Я боюсь летать.",words:[{text:"Angst haben vor",meaning:"бояться чего-то"}]}
   ],
   [
    {id:"flughafen:4:x0",phrase:"Welches Gepäckband ist für meinen Flug?",meaning:"Какая лента выдачи багажа для моего рейса?",words:[{text:"Gepäckband",article:"das",meaning:"лента выдачи багажа"}]},
    {id:"flughafen:4:x1",phrase:"Mein Koffer ist beschädigt.",meaning:"Мой чемодан повреждён.",words:[{text:"beschädigt",meaning:"повреждённый"}]},
    {id:"flughafen:4:x2",phrase:"Wo finde ich die Zollkontrolle?",meaning:"Где таможенный контроль?",words:[{text:"Zollkontrolle",article:"die",meaning:"таможенный контроль"}]}
   ]
  ],
  amt:[
   [
    {id:"amt:0:x0",phrase:"Ich rufe wegen eines Termins an.",meaning:"Я звоню по поводу записи.",words:[{text:"anrufen",meaning:"звонить",tenses:{praesens:"ruft an",perfekt:"hat angerufen"}}]},
    {id:"amt:0:x1",phrase:"Gibt es eine Online-Terminbuchung?",meaning:"Есть онлайн-запись?",words:[{text:"Online-Terminbuchung",article:"die",meaning:"онлайн-запись"}]},
    {id:"amt:0:x2",phrase:"Muss ich persönlich vorbeikommen?",meaning:"Мне нужно прийти лично?",words:[{text:"vorbeikommen",meaning:"заходить лично",tenses:{praesens:"kommt vorbei",perfekt:"ist vorbeigekommen"}}]}
   ],
   [
    {id:"amt:1:x0",phrase:"Brauche ich ein biometrisches Foto?",meaning:"Мне нужно биометрическое фото?",words:[{text:"Foto",article:"das",meaning:"фото"}]},
    {id:"amt:1:x1",phrase:"Ich habe eine Kopie meines Mietvertrags.",meaning:"У меня есть копия договора аренды.",words:[{text:"Mietvertrag",article:"der",meaning:"договор аренды"}]},
    {id:"amt:1:x2",phrase:"Muss ich das Formular unterschreiben?",meaning:"Мне нужно подписать бланк?",words:[{text:"unterschreiben",meaning:"подписывать",tenses:{praesens:"unterschreibt",perfekt:"hat unterschrieben"}}]}
   ],
   [
    {id:"amt:2:x0",phrase:"Wie lange ist mein Aufenthaltstitel gültig?",meaning:"Как долго действителен мой вид на жительство?",words:[{text:"gültig",meaning:"действительный"}]},
    {id:"amt:2:x1",phrase:"Ich habe noch keine Entscheidung bekommen.",meaning:"Я ещё не получил(а) решение.",words:[{text:"Entscheidung",article:"die",meaning:"решение"}]},
    {id:"amt:2:x2",phrase:"Kann ich den Antrag online verfolgen?",meaning:"Могу я отслеживать заявление онлайн?",words:[{text:"verfolgen",meaning:"отслеживать",tenses:{praesens:"verfolgt",perfekt:"hat verfolgt"}}]}
   ],
   [
    {id:"amt:3:x0",phrase:"Seit wann sind Sie arbeitslos?",meaning:"С какого момента вы без работы?",words:[{text:"arbeitslos",meaning:"безработный"}]},
    {id:"amt:3:x1",phrase:"Ich suche aktiv nach einer Stelle.",meaning:"Я активно ищу работу.",words:[{text:"Stelle",article:"die",meaning:"рабочее место, вакансия"}]},
    {id:"amt:3:x2",phrase:"Bekomme ich Arbeitslosengeld?",meaning:"Я получу пособие по безработице?",words:[{text:"Arbeitslosengeld",article:"das",meaning:"пособие по безработице"}]}
   ],
   [
    {id:"amt:4:x0",phrase:"Ich möchte mich beschweren.",meaning:"Я хочу подать жалобу.",words:[{text:"sich beschweren",meaning:"жаловаться",tenses:{praesens:"beschwert sich",perfekt:"hat sich beschwert"}}]},
    {id:"amt:4:x1",phrase:"Kann ich eine schriftliche Antwort bekommen?",meaning:"Могу я получить письменный ответ?",words:[{text:"schriftlich",meaning:"письменный"}]},
    {id:"amt:4:x2",phrase:"An wen kann ich mich wenden?",meaning:"К кому я могу обратиться?",words:[{text:"sich wenden an",meaning:"обращаться к кому-то",tenses:{praesens:"wendet sich",perfekt:"hat sich gewendet"}}]}
   ]
  ],
  kino:[
   [
    {id:"kino:0:x0",phrase:"Hast du schon den Trailer gesehen?",meaning:"Ты уже видел(а) трейлер?",words:[{text:"Trailer",article:"der",meaning:"трейлер"}]},
    {id:"kino:0:x1",phrase:"Die Karten kann man online buchen.",meaning:"Билеты можно забронировать онлайн.",words:[{text:"buchen",meaning:"бронировать",tenses:{praesens:"bucht",perfekt:"hat gebucht"}}]},
    {id:"kino:0:x2",phrase:"Der Film ist erst ab 16 freigegeben.",meaning:"Фильм разрешён только с 16 лет.",words:[{text:"freigegeben",meaning:"разрешённый (о возрасте)"}]}
   ],
   [
    {id:"kino:1:x0",phrase:"Die Werbung vor dem Film ist ziemlich lang.",meaning:"Реклама перед фильмом довольно длинная.",words:[{text:"Werbung",article:"die",meaning:"реклама"}]},
    {id:"kino:1:x1",phrase:"Können wir die Pause nutzen, um rauszugehen?",meaning:"Можем воспользоваться антрактом, чтобы выйти?",words:[{text:"Pause",article:"die",meaning:"антракт, перерыв"}]},
    {id:"kino:1:x2",phrase:"Der Ton ist viel zu laut.",meaning:"Звук слишком громкий.",words:[{text:"laut",meaning:"громкий"}]}
   ],
   [
    {id:"kino:2:x0",phrase:"Die Schauspieler haben wirklich gut gespielt.",meaning:"Актёры действительно хорошо сыграли.",words:[{text:"Schauspieler",article:"der",meaning:"актёр"}]},
    {id:"kino:2:x1",phrase:"Die Musik hat super zur Stimmung gepasst.",meaning:"Музыка отлично подходила к настроению.",words:[{text:"passen",meaning:"подходить",tenses:{praesens:"passt",perfekt:"hat gepasst"}}]},
    {id:"kino:2:x2",phrase:"Ich würde den Film weiterempfehlen.",meaning:"Я бы порекомендовал(а) этот фильм дальше.",words:[{text:"weiterempfehlen",meaning:"рекомендовать дальше"}]}
   ],
   [
    {id:"kino:3:x0",phrase:"Liebesfilme sind nicht so mein Ding.",meaning:"Фильмы про любовь не совсем моё.",words:[{text:"nicht mein Ding sein",meaning:"быть не моим"}]},
    {id:"kino:3:x1",phrase:"Ich habe einen Lieblingsregisseur.",meaning:"У меня есть любимый режиссёр.",words:[{text:"Regisseur",article:"der",meaning:"режиссёр"}]},
    {id:"kino:3:x2",phrase:"Klassiker schaue ich mir immer wieder an.",meaning:"Классику я пересматриваю снова и снова.",words:[{text:"Klassiker",article:"der",meaning:"классика"}]}
   ],
   [
    {id:"kino:4:x0",phrase:"Ich habe ein Abo bei zwei Streamingdiensten.",meaning:"У меня подписка на два стриминговых сервиса.",words:[{text:"Abo",article:"das",meaning:"подписка"}]},
    {id:"kino:4:x1",phrase:"Die neue Staffel erscheint erst nächstes Jahr.",meaning:"Новый сезон выйдет только в следующем году.",words:[{text:"erscheinen",meaning:"выходить (о сериале/фильме)",tenses:{praesens:"erscheint",perfekt:"ist erschienen"}}]},
    {id:"kino:4:x2",phrase:"Ich schaue meistens mit deutschen Untertiteln.",meaning:"Я обычно смотрю с немецкими субтитрами.",words:[{text:"Untertitel",article:"die",meaning:"субтитры"}]}
   ]
  ],
  philosophie:[
   [
    {id:"philosophie:0:x0",phrase:"Ich lese gerade ein Buch über Philosophie.",meaning:"Я сейчас читаю книгу по философии.",words:[{text:"Buch",article:"das",meaning:"книга"}]},
    {id:"philosophie:0:x1",phrase:"Manche Fragen haben keine eindeutige Antwort.",meaning:"На некоторые вопросы нет однозначного ответа.",words:[{text:"eindeutig",meaning:"однозначный"}]},
    {id:"philosophie:0:x2",phrase:"Lass uns das mal von einer anderen Seite betrachten.",meaning:"Давай посмотрим на это с другой стороны.",words:[{text:"betrachten",meaning:"рассматривать",tenses:{praesens:"betrachtet",perfekt:"hat betrachtet"}}]}
   ],
   [
    {id:"philosophie:1:x0",phrase:"Ich kann das nicht so pauschal sagen.",meaning:"Я не могу сказать это так обобщённо.",words:[{text:"pauschal",meaning:"обобщённо"}]},
    {id:"philosophie:1:x1",phrase:"Jeder sieht das wohl anders.",meaning:"Каждый, наверное, видит это по-своему.",words:[{text:"jeder",meaning:"каждый"}]},
    {id:"philosophie:1:x2",phrase:"Das hängt stark vom Kontext ab.",meaning:"Это сильно зависит от контекста.",words:[{text:"abhängen",meaning:"зависеть",tenses:{praesens:"hängt ab",perfekt:"hat abgehangen"}}]}
   ],
   [
    {id:"philosophie:2:x0",phrase:"Das kommt drauf an, wie man es betrachtet.",meaning:"Это зависит от того, как на это смотреть.",words:[{text:"ankommen auf",meaning:"зависеть от"}]},
    {id:"philosophie:2:x1",phrase:"Ich stimme dir nur teilweise zu.",meaning:"Я согласен(на) с тобой лишь частично.",words:[{text:"zustimmen",meaning:"соглашаться",tenses:{praesens:"stimmt zu",perfekt:"hat zugestimmt"}}]},
    {id:"philosophie:2:x2",phrase:"Lass uns beim Thema bleiben.",meaning:"Давай останемся в рамках темы.",words:[{text:"Thema",article:"das",meaning:"тема"}]}
   ],
   [
    {id:"philosophie:3:x0",phrase:"Ich glaube nicht an Zufälle.",meaning:"Я не верю в случайности.",words:[{text:"Zufall",article:"der",meaning:"случайность"}]},
    {id:"philosophie:3:x1",phrase:"Für mich zählt vor allem die Gegenwart.",meaning:"Для меня важнее всего настоящее.",words:[{text:"Gegenwart",article:"die",meaning:"настоящее (время)"}]},
    {id:"philosophie:3:x2",phrase:"Manche Dinge versteht man erst später im Leben.",meaning:"Некоторые вещи понимаешь только позже в жизни.",words:[{text:"später",meaning:"позже"}]}
   ],
   [
    {id:"philosophie:4:x0",phrase:"Erzähl mir mehr darüber.",meaning:"Расскажи мне об этом больше.",words:[{text:"erzählen",meaning:"рассказывать",tenses:{praesens:"erzählt",perfekt:"hat erzählt"}}]},
    {id:"philosophie:4:x1",phrase:"Ich hätte dazu noch eine Frage.",meaning:"У меня есть ещё один вопрос по этому поводу.",words:[{text:"Frage",article:"die",meaning:"вопрос"}]},
    {id:"philosophie:4:x2",phrase:"Das gibt mir echt zu denken.",meaning:"Это действительно заставляет меня задуматься.",words:[{text:"zu denken geben",meaning:"заставлять задуматься"}]}
   ]
  ]
 };

 /* ---------- Lückentext: kurze Geschichte mit den Sätzen des Tages, zwischen
    Zusammenfassung und Abrufen. Lücken sind nur Wörter aus den HAUPT-Phrasen des
    Tages (nicht aus dem Reserve-Pool) - die Karten haben nur die Haupt-Phrasen
    gezeigt, ein Reserve-Wort abzufragen wäre reines Raten. Die Antwort ist genau
    der Text zwischen {{...}}, keine separate Lösungsliste nötig. */
 const CLOZE_TEXTS={
  flughafen:[
   {text:`Lena steht am {{Check-in-Schalter}}. Sie hat ihren Flug nach Berlin schon vor zwei Wochen {{gebucht}} und sogar online eingecheckt. Trotzdem fragt die Mitarbeiterin: „Haben Sie einen {{Fensterplatz}} gewählt?" Lena möchte lieber am Gang sitzen und fragt, ob sie ihren Sitzplatz wechseln kann. Dann stellt sie ihren Koffer auf die Waage. „Ihr Koffer ist leider zu {{schwer}}", sagt die Mitarbeiterin. Lena muss eine Tasche umpacken, bevor sie ihr {{Gepäck}} aufgeben darf.`,
    ru:"Лена стоит у стойки регистрации. Она забронировала рейс в Берлин ещё две недели назад и даже зарегистрировалась онлайн. Тем не менее сотрудница спрашивает: «Вы выбрали место у окна?» Лена предпочла бы сидеть у прохода и спрашивает, может ли она поменять место. Затем она ставит чемодан на весы. «Ваш чемодан, к сожалению, слишком тяжёлый», — говорит сотрудница. Лене приходится переложить вещи в другую сумку, прежде чем сдать багаж."},
   {text:`An der {{Sicherheitskontrolle}} muss Pawel seine Schuhe {{ausziehen}} und seine Flüssigkeiten im Klarsichtbeutel zeigen. „Bitte legen Sie Ihre Taschen auf das Band", sagt der Beamte. Danach zeigt Pawel seinen {{Reisepass}} bei der Passkontrolle. „Wie lange {{dauert}} das noch?", fragt er, weil die Schlange lang ist. Am Zoll sagt er: „Ich habe nichts zu {{verzollen}}." Zum Glück hat er seinen Pass nicht verloren.`,
    ru:"На контроле безопасности Павлу нужно снять обувь и показать жидкости в прозрачном пакете. «Пожалуйста, положите сумки на ленту», — говорит сотрудник. Потом Павел показывает паспорт на паспортном контроле. «Сколько это ещё продлится?» — спрашивает он, потому что очередь длинная. На таможне он говорит: «Мне нечего декларировать». К счастью, он не потерял паспорт."},
   {text:`Maria sucht ihr Gate. „Welche Gate-Nummer haben wir?", fragt sie ihren Mann. Sie finden {{Gate}} B12 und setzen sich in den Wartebereich. „Ist der Flug {{pünktlich}}?", fragt Maria. Eine Durchsage sagt: „Das {{Boarding}} beginnt in zehn Minuten." Später: „Die Passagiere werden gebeten einzusteigen." Am Gate zeigt Maria ihre {{Bordkarte}}. Zum Glück hat ihr Flug keine {{Verspätung}}.`,
    ru:"Мария ищет свой выход. «Какой у нас номер выхода?» — спрашивает она мужа. Они находят Gate B12 и садятся в зоне ожидания. «Рейс по расписанию?» — спрашивает Мария. Объявление: «Посадка начинается через десять минут». Позже: «Пассажиров просят садиться в самолёт». У выхода Мария показывает посадочный талон. К счастью, её рейс не задерживается."},
   {text:`„Entschuldigung, das ist mein {{Platz}}", sagt Tom höflich. Er setzt sich ans Fenster. „Könnten Sie mir eine Decke geben?", fragt er die Flugbegleiterin, und dann: „Könnte ich bitte etwas zu {{trinken}} haben?" Sein Nachbar fragt: „Wie lange dauert der Flug noch?" Tom: „Ich habe ein bisschen Angst vor dem Fliegen." Später: „Dürfte ich bitte {{vorbei}}?", weil er sich nicht gut {{fühlt}}. Der Pilot sagt: „Wir {{landen}} in fünf Minuten."`,
    ru:"«Извините, это моё место», — вежливо говорит Том. Он садится у окна. «Не могли бы вы дать мне плед?» — спрашивает он стюардессу, а потом: «Можно мне что-нибудь попить?» Сосед спрашивает: «Сколько ещё лететь?» Том: «Я немного боюсь летать». Позже: «Можно пройти?», потому что чувствует себя нехорошо. Пилот говорит: «Мы приземляемся через пять минут»."},
   {text:`An der {{Gepäckausgabe}} sucht Nina ihr Gepäck. „Welches Gepäckband ist für meinen Flug?" Sie wartet lange, aber ihr Koffer ist nicht {{angekommen}}. Als sie ihn findet: mein Koffer ist beschädigt. Nina ist müde, weil sie ihren Anschlussflug fast {{verpasst}} hat. Sie geht durch die Zollkontrolle und fragt: „Wo ist der {{Ausgang}}?" Draußen: „Können Sie mir {{helfen}}, ein Taxi zu finden?"`,
    ru:"В зоне выдачи багажа Нина ищет вещи. «Какая лента для моего рейса?» Она долго ждёт, но её чемодан не прибыл. Когда находит: мой чемодан повреждён. Нина устала, потому что чуть не пропустила стыковочный рейс. Она проходит таможенный контроль и спрашивает: «Где выход?» На улице: «Можете помочь найти такси?»"}
  ],
  amt:[
   {text:`Olga möchte einen Termin {{vereinbaren}}. Sie ruft an und fragt: „Gibt es eine Online-Terminbuchung?" Die Mitarbeiterin: „Der nächste {{freie}} Termin ist erst im März." Olga: „Muss ich persönlich vorbeikommen?" – „Ja, dort können Sie sich {{anmelden}}." Am Tag des Termins: „Haben Sie meinen Termin {{bestätigt}}?" Danach braucht sie noch eine {{Anmeldebescheinigung}}.`,
    ru:"Ольга хочет записаться на приём. Она звонит и спрашивает: «Есть онлайн-запись?» Сотрудница: «Следующая свободная встреча только в марте». Ольга: «Мне нужно прийти лично?» — «Да, там вы сможете встать на учёт». В день встречи: «Вы подтвердили мою встречу?» Потом ей ещё нужна справка о регистрации."},
   {text:`„Welche {{Unterlagen}} brauche ich?", fragt Igor. „Ihren Ausweis und eine Kopie Ihres Mietvertrags." Igor sucht: „Ich habe meinen {{Ausweis}} nicht dabei!" – „Können Sie das bitte {{kopieren}}?" Außerdem braucht Igor eine {{beglaubigte Übersetzung}} seiner {{Geburtsurkunde}} und ein biometrisches Foto. Am Ende muss er nur noch ein Formular unterschreiben.`,
    ru:"«Какие документы мне нужны?» — спрашивает Игорь. «Ваше удостоверение и копию договора аренды». Игорь ищет: «У меня нет с собой удостоверения!» — «Можете это скопировать?» Кроме того, Игорю нужен нотариально заверенный перевод свидетельства о рождении и биометрическое фото. В конце — подписать бланк."},
   {text:`„Ich möchte meinen {{Aufenthaltstitel}} verlängern", sagt Katja. „Wie lange ist er gültig?" – „Er läuft nächsten Monat ab." „Wie lange dauert die {{Bearbeitung}}?" – „Kann ich den Antrag online verfolgen?" Sie wartet auf eine {{Rückmeldung}}, hat aber noch keine Entscheidung bekommen. Außerdem braucht sie einen {{Nachweis}} über ihre Arbeit.`,
    ru:"«Я хочу продлить вид на жительство», — говорит Катя. «Как долго он действителен?» — «Истекает в следующем месяце». «Сколько длится обработка?» — «Могу я отслеживать заявление онлайн?» Она ждёт ответа, но решения ещё не получила. Кроме того, ей нужна справка о работе."},
   {text:`„Ich möchte mich {{arbeitslos}} melden", sagt Daniel. „Seit wann sind Sie arbeitslos?" – „Seit zwei Wochen. Wo finde ich das {{Antragsformular}}?" Daniel braucht Hilfe beim {{Ausfüllen}}. „Ich suche aktiv nach einer Stelle." Nachdem er die Unterlagen {{eingereicht}} hat: „Wann bekomme ich eine {{Antwort}}? Und bekomme ich Arbeitslosengeld?"`,
    ru:"«Я хочу встать на учёт по безработице», — говорит Даниэль. «С какого момента вы без работы?» — «Две недели. Где найти бланк заявления?» Даниэлю нужна помощь с заполнением. «Я активно ищу работу». Подав документы: «Когда я получу ответ? И получу ли я пособие?»"},
   {text:`„Ich habe eine {{Frage}} zu meinem Antrag", sagt Frau Wolf. „Mein {{Schreiben}} ist nicht angekommen. Ich möchte mich beschweren." Der Mitarbeiter: „Kann ich eine schriftliche Antwort bekommen?" Frau Wolf: „Kann ich mit {{jemandem anders}} sprechen? An wen kann ich mich sonst wenden?" Schließlich: „Wie kann ich {{Widerspruch einlegen}}? Und gibt es eine {{Wartenummer}}?"`,
    ru:"«У меня вопрос по моему заявлению», — говорит фрау Вольф. «Моё письмо не дошло. Я хочу подать жалобу». Сотрудник: «Могу я получить письменный ответ?» Фрау Вольф: «Могу я поговорить с кем-то другим? К кому ещё обратиться?» Наконец: «Как подать возражение? И есть номер очереди?»"}
  ],
  kino:[
   {text:`Lisa und Paul stehen vor dem Kino. „Welchen {{Film}} wollen wir uns ansehen?", fragt Paul. Lisa schaut auf die Tafel: „Läuft er mit {{Untertiteln}} oder synchronisiert?" – „Synchronisiert, glaube ich." Paul sagt: „Ich hole schnell {{Popcorn}} und was zu trinken." Im {{Saal}} suchen sie ihre Plätze. Eine Durchsage sagt: „Die {{Vorstellung}} beginnt in zehn Minuten."`,
    ru:"Лиза и Пауль стоят перед кинотеатром. «Какой фильм посмотрим?» — спрашивает Пауль. Лиза смотрит на табло: «С субтитрами или дублированный?» — «Дублированный, кажется». Пауль говорит: «Я быстро куплю попкорн и что-нибудь попить». В зале они ищут места. Объявление: «Сеанс начинается через десять минут»."},
   {text:`Mitten im Film klingelt ein {{Handy}}. „Könnten Sie bitte Ihr Handy leise stellen?", flüstert eine Frau. Jemand steht auf. „Ich sehe von hier aus {{nichts}}", sagt ein Mann und setzt sich um. „Entschuldigung, ist der {{Platz}} neben Ihnen frei?", fragt er leise. „Der Film hat gerade erst {{angefangen}}", antwortet die Frau. „Sei bitte leise, ich will nichts {{verpassen}}!"`,
    ru:"Посреди фильма звонит телефон. «Не могли бы вы сделать телефон потише?» — шепчет женщина. Кто-то встаёт. «Отсюда мне ничего не видно», — говорит мужчина и пересаживается. «Извините, место рядом с вами свободно?» — тихо спрашивает он. «Фильм только что начался», — отвечает женщина. «Пожалуйста, тише, не хочу ничего пропустить!»"},
   {text:`Nach dem Film sitzen Lisa und Paul im Café. „Wie hat dir der Film {{gefallen}}?", fragt Lisa. „Das Ende hat mich total {{überrascht}}", sagt Paul. „Aber die {{Hauptfigur}} war mir unsympathisch." Lisa nickt: „Ich fand die Story ziemlich {{vorhersehbar}}. Und der Film war viel zu {{lang}}."`,
    ru:"После фильма Лиза и Пауль сидят в кафе. «Как тебе фильм понравился?» — спрашивает Лиза. «Конец меня полностью удивил», — говорит Пауль. «Но главный герой был мне неприятен». Лиза кивает: «Я нашла сюжет довольно предсказуемым. И фильм был слишком длинным»."},
   {text:`„Was für Filme {{magst}} du am liebsten?", fragt Tom. „Ich stehe eher auf {{Komödien}} als auf Horrorfilme", sagt Nina. „Science-Fiction {{interessiert}} mich nicht besonders. Und Dokumentarfilme finde ich meistens {{langweilig}}." – „Ich schaue gern Filme mit einer wahren {{Geschichte}}", sagt Tom.`,
    ru:"«Какие фильмы тебе нравятся больше всего?» — спрашивает Том. «Я больше люблю комедии, чем ужасы», — говорит Нина. «Научная фантастика меня не особо интересует. А документальные фильмы я обычно нахожу скучными». — «Я люблю фильмы по реальной истории», — говорит Том."},
   {text:`„Welche {{Serie}} schaust du gerade?", fragt Mia. „Ich habe die ganze {{Staffel}} an einem Abend gesehen", sagt Ben. „Kannst du mir das {{Passwort}} für Netflix geben?" – „Klar. Aber ich bin noch nicht bis zum Ende {{gekommen}} – bitte keine {{Spoiler}}!"`,
    ru:"«Какой сериал ты сейчас смотришь?» — спрашивает Миа. «Я посмотрел весь сезон за один вечер», — говорит Бен. «Можешь дать мне пароль от Netflix?» — «Конечно. Но я ещё не дошёл до конца — пожалуйста, без спойлеров!»"}
  ],
  philosophie:[
   {text:`Jonas trifft seinen Freund im Café. „Ich habe mir letztens eine interessante {{Frage}} gestellt", sagt er. „Hast du schon mal darüber {{nachgedacht}}, was Glück eigentlich bedeutet?" Sein Freund lacht: „Darf ich dich was {{Philosophisches}} fragen?" – „Klar, das {{beschäftigt}} mich schon eine Weile." – „Dann lass uns mal richtig {{tief}} darüber reden."`,
    ru:"Йонас встречает друга в кафе. «Я недавно задал себе интересный вопрос», — говорит он. «Ты когда-нибудь думал о том, что такое счастье?» Друг смеётся: «Можно спросить тебя кое-что философское?» — «Конечно, это занимает меня уже какое-то время». — «Тогда давай серьёзно об этом поговорим»."},
   {text:`„Meiner {{Meinung}} nach ist das gar nicht so einfach", sagt Lena. Tom nickt: „Ich sehe das etwas {{anders}}." – „Für mich persönlich {{bedeutet}} das vor allem Freiheit." Tom überlegt: „Ich bin mir da nicht so {{sicher}}. Ehrlich gesagt, habe ich keine {{klare}} Antwort darauf."`,
    ru:"«На мой взгляд, это не так просто», — говорит Лена. Том кивает: «Я смотрю на это немного иначе». — «Для меня лично это значит прежде всего свободу». Том размышляет: «Я в этом не так уверен. Честно говоря, у меня нет чёткого ответа на это»."},
   {text:`„Da muss ich dir {{widersprechen}}", sagt Anna. „Das sehe ich {{genauso}}", antwortet Ben überraschend. „Irgendwie {{überzeugt}} mich das trotzdem nicht ganz." – „Na gut, da ist was {{Wahres}} dran. Lass es mich anders {{erklären}}."`,
    ru:"«Тут я должна тебе возразить», — говорит Анна. «Я вижу это точно так же», — неожиданно отвечает Бен. «Но меня это всё равно как-то не убеждает». — «Ну хорошо, в этом есть доля правды. Дай объясню по-другому»."},
   {text:`„Was gibt deinem Leben eigentlich einen {{Sinn}}?", fragt Mara. „Gute Frage. Glaubst du an das {{Schicksal}}?" – „Ich frage mich manchmal, was nach dem {{Tod}} kommt", sagt Paul leise. „Für mich bedeutet {{Freiheit}} vor allem, Entscheidungen treffen zu können."`,
    ru:"«Что на самом деле придаёт смысл твоей жизни?» — спрашивает Мара. «Хороший вопрос. Ты веришь в судьбу?» — «Я иногда задумываюсь, что будет после смерти», — тихо говорит Пауль. «Для меня свобода значит прежде всего возможность принимать решения»."},
   {text:`„Kannst du das {{genauer}} erklären?", fragt Nina. „Was {{meinst}} du damit genau?" – „Das ist ein guter {{Punkt}}", sagt Felix. „Aber worauf willst du eigentlich {{hinaus}}?" – „Jetzt wird's richtig spannend!"`,
    ru:"«Можешь объяснить это подробнее?» — спрашивает Нина. «Что именно ты имеешь в виду?» — «Это хорошая мысль», — говорит Феликс. «Но к чему ты вообще клонишь?» — «Вот теперь становится по-настоящему интересно!»"}
  ]
 };

 /* ---------- Prüfungsgespräch: Platzhalter-Skript, bis ein echter LLM-API-Schlüssel da ist ----------
    Später: statt EXAM_SCRIPTS[topicId][i] einen Server-Call (Netlify Function) an ein LLM schicken,
    das die vorherige Antwort liest und eine passende Rückfrage generiert. */
 const EXAM_SCRIPTS={
  flughafen:[
   "Wohin fliegen Sie heute, und haben Sie schon eingecheckt?",
   "Was haben Sie im Koffer, und wie viel Gepäck haben Sie dabei?",
   "Wie war die Sicherheitskontrolle? Mussten Sie lange warten?",
   "Was machen Sie, wenn Ihr Flug Verspätung hat?"
  ],
  amt:[
   "Sie haben einen Termin beim Amt. Wie vereinbaren Sie ihn, und welche Unterlagen bringen Sie mit?",
   "Der Sachbearbeiter fragt nach Ihrem Aufenthaltstitel. Was antworten Sie?",
   "Sie haben eine Frage zu Ihrem Antrag. Wie fragen Sie höflich nach?",
   "Was tun Sie, wenn Ihr Schreiben nicht angekommen ist?"
  ]
 };

 const ICON_CUSTOM='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18" fill="#2f9e8f"/><path d="M24 15v18M15 24h18" stroke="#eafaf6" stroke-width="3.4" stroke-linecap="round"/></svg>';
 /* Eigene Themen ("Eigenes Thema" -> Kern-Wortschatz per KI): leben in TOPICS wie
    jedes echte Thema, nur zur Laufzeit aus localStorage eingehängt statt fest im
    Quellcode zu stehen. ID-Präfix "ct-" ist Pflicht, nicht Geschmackssache:
    (1) Kollisionsschutz - ohne Präfix würde ein Custom-Thema "Kino" TOPICS["kino"]
    (das echte, handgeschriebene) überschreiben; (2) KEIN Doppelpunkt in der ID,
    damit activityLabel()/resolveSrsId() (beide lesen srsId.split(":")[0] als
    topicId) das Custom-Thema ohne eigene Sonderfälle auflösen.
    Muss NACH TOPICS/DAY_THEMES/EXTRA_PHRASES/CLOZE_TEXTS/EXAM_SCRIPTS stehen -
    registerCustomTopic() schreibt in DAY_THEMES, const ist aber erst ab seiner
    eigenen Zeile nutzbar (temporal dead zone), nicht schon vorher im Modul. */
 function customTopicId(name){
  const s=(name||"").toLowerCase().trim().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
  return "ct-"+(s||"thema");
 }
 function customTopicsKey(){return "pr_thm_custom_topics"}
 function loadCustomTopics(){try{return JSON.parse(localStorage.getItem(customTopicsKey())||"{}")}catch(_){return{}}}
 function saveCustomTopics(data){try{localStorage.setItem(customTopicsKey(),JSON.stringify(data))}catch(_){/* kein localStorage */}}
 let CUSTOM_TOPIC_ORDER=[];
 /* Hängt ein gespeichertes Custom-Thema in TOPICS/DAY_THEMES ein - exakt dieselbe
    Form wie ein echtes Thema, darum funktionieren Vorschau/Kennenlernen/Abrufen/
    Pretest/"Alles erinnern" unverändert mit. DAY_THEMES bekommt nur neutrale
    "Teil n"-Label (kein inhaltliches Unterthema wie bei den festen Themen nötig). */
 function registerCustomTopic(id){
  const entry=loadCustomTopics()[id];if(!entry)return;
  TOPICS[id]={id,title:entry.title,icon:ICON_CUSTOM,days:entry.days};
  DAY_THEMES[id]=entry.days.map((_,i)=>`Teil ${i+1}`);
  if(CUSTOM_TOPIC_ORDER.indexOf(id)===-1)CUSTOM_TOPIC_ORDER.push(id);
 }
 Object.keys(loadCustomTopics()).forEach(registerCustomTopic);
 window.UEBEN_TOPIC_TITLES=Object.fromEntries(TOPIC_ORDER.concat(CUSTOM_TOPIC_ORDER).map(id=>[id,TOPICS[id].title])); /* für srcTitle() in Mein Bereich (Lernliste) */

 function progressKey(topicId){return "pr_thm_"+topicId}
 function loadProgress(topic){try{return Math.max(0,Math.min(topic.days.length,parseInt(localStorage.getItem(progressKey(topic.id))||"0",10)||0))}catch(_){return 0}}
 function saveProgress(topic,n){try{localStorage.setItem(progressKey(topic.id),String(n))}catch(_){/* kein localStorage, bleibt nur für diese Sitzung */}}
 /* Position INNERHALB eines Tages (Vorschau/Kennenlernen/Text/Abrufen) - bisher
    nirgendwo gespeichert, darum sprang openDay() beim Wiederkommen IMMER auf
    Vorschau zurück, egal wo man zuletzt war. maxStep merkt den am weitesten
    erreichten Schritt, damit die Steps-Punkte frei dorthin zurück navigieren
    können, aber nie weiter vor (Abrufen bleibt an die Reihenfolge gebunden,
    siehe "Forschung zu Lernmethodik" in DESIGN-NOTES.md). */
 function stepStateKey(topicId){return "pr_thm_step_"+topicId}
 function loadStepState(topic){try{return JSON.parse(localStorage.getItem(stepStateKey(topic.id))||"null")}catch(_){return null}}
 function saveStepState(topic,day,step,maxStep){try{localStorage.setItem(stepStateKey(topic.id),JSON.stringify({day,step,maxStep}))}catch(_){/* kein localStorage, bleibt nur für diese Sitzung */}}

 /* ---------- Intervallwiederholung: einfaches Leitner-System auf Satzebene.
    Jeder Satz bekommt eine "Box" (0-5) und ein nextDue-Datum. Richtig beantwortet
    in Abrufen -> Box +1, nextDue weiter in der Zukunft. Falsch -> zurück auf Box 0,
    morgen wieder fällig. So entsteht "Hausaufgabe" quer durch alle Themen/Tage,
    ohne eigenes Übungsformat - dieselbe Abrufen-Eingabe wird nur mit einer anderen
    Satz-Warteschlange gefüttert (siehe renderHomework).
    6. Box (90 Tage) als finale Langzeit-Prüfung ergänzt: Forschung zu Vokabel-
    Intervallen (Schulstudie mit 30-Tage-Abständen, nach 70 Tagen noch zuverlässig
    erinnert) legt nahe, dass die Box 4 (35 Tage) allein nicht reicht, um wirklich
    langfristige/aktive Beherrschung zu zeigen - vorher endete die Kette dort. ---------- */
 const SRS_INTERVALS=[1,3,7,16,35,90];
 function srsKey(){return "pr_thm_srs"}
 function loadSrs(){try{return JSON.parse(localStorage.getItem(srsKey())||"{}")}catch(_){return{}}}
 function saveSrs(data){try{localStorage.setItem(srsKey(),JSON.stringify(data))}catch(_){/* kein localStorage */}}
 /* Eigene Phrasen (Mein Wortschatz -> "Eigene Phrase hinzufügen"): flache Liste,
    unabhängig von TOPICS/DDD_WORDS/ARG_SCENARIOS, weil sie nicht aus festem
    Code kommen, sondern von ihr selbst eingetippt + per KI übersetzt/korrigiert
    werden. Namespace "own:<id>" - Regel 1 (DESIGN-NOTES.md) gilt auch hier:
    siehe srsDueItems/activityLabel/resolveSrsId unten. */
 function ownKey(){return "pr_own_phrases"}
 function loadOwnPhrases(){try{return JSON.parse(localStorage.getItem(ownKey())||"[]")}catch(_){return[]}}
 function saveOwnPhrases(list){try{localStorage.setItem(ownKey(),JSON.stringify(list))}catch(_){/* kein localStorage */}}
 /* Zählt sofort als Begegnung UND landet in der normalen SRS-Rotation (Box 0->1,
    morgen fällig) - genau wie sie es beschrieben hat: "eingetippt = schon mal
    angeschaut", nicht erst nach einer bestandenen Übung.
    alreadyKnown=true (Checkbox "Kenne ich schon"): bleibt in Mein Wortschatz
    sichtbar, aber OHNE box/nextDue - dasselbe Prinzip wie "none" bei den
    Themen-Overrides (siehe loadOverrides oben), nur ohne Tausch-Option, weil
    es hier keine Reserve-Phrase gibt, die das Wort ersetzen könnte. */
 function addOwnPhrase(de,ru,alreadyKnown){
  const id="own:"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const list=loadOwnPhrases();
  list.push({id,de,ru,createdAt:new Date().toISOString(),known:!!alreadyKnown});
  saveOwnPhrases(list);
  if(alreadyKnown)logEncounter(id);else srsRecordResult(id,true);
  return id;
 }
 function todayStr(){return new Date().toISOString().slice(0,10)}
 /* srsId ist jetzt eine einzige feste Kennung pro Phrase (siehe getDayPhrases) -
    bei Haupt-Phrasen "topicId:dayIdx:index", bei getauschten Reserve-Phrasen deren
    eigene id (z. B. "flughafen:0:x1"). So bleibt die Hausaufgabe korrekt, auch wenn
    eine Phrase für einen Tag ausgetauscht wurde. */
 function srsRecordResult(srsId,correct){
  const data=loadSrs(),rec=data[srsId]||{box:0};
  rec.box=correct?Math.min(SRS_INTERVALS.length-1,rec.box+1):0;
  const due=new Date();due.setDate(due.getDate()+SRS_INTERVALS[rec.box]);
  rec.nextDue=due.toISOString().slice(0,10);
  rec.lastSeen=todayStr();
  rec.seen=(rec.seen||0)+1;
  data[srsId]=rec;
  saveSrs(data);
  logActivity(srsId,correct);
  if(typeof paintUebenHomeworkSlot==="function")paintUebenHomeworkSlot();
 }
 /* Zählt eine BLOSSE Begegnung mit der Phrase (Vorschau/Kennenlernen/Alle Sätze/
    Text) - ohne Bewertung, ohne box/nextDue anzufassen. Grund: aktive
    Sprachbeherrschung braucht laut Forschung (Nation; Waring & Takaki) bis zu
    ~16 Kontakte in verschiedenen Kontexten, nicht nur die ~6 Abrufen-Antworten,
    die bis Box 5 nötig sind - srsRecordResult allein unterzählt also, wie oft
    die Person der Phrase wirklich begegnet ist. */
 function logEncounter(srsId){
  const data=loadSrs(),rec=data[srsId]||{box:0};
  rec.seen=(rec.seen||0)+1;
  data[srsId]=rec;
  saveSrs(data);
 }
 /* Getrennte Begegnungs-Zähler je Modalität (Verstehen = Hören/Lesen, Aussprechen
    = eigener Sprechversuch) - für "Aussprache" (Zungenbrecher), wo beide Seiten
    laut Forschung unterschiedlich viele Kontakte brauchen (~8-12 Verstehen vs.
    ~16 aktive Produktion). Bewusst OHNE box/nextDue - diese Übung speist (noch)
    nicht "Meine Hausaufgabe", siehe DESIGN-NOTES.md. correct ist optional: nur
    bei bewerteten Aussprech-Versuchen gesetzt, zählt dann auch fürs Aktivitäts-
    Log/die Serie mit. */
 function logModality(srsId,kind,correct){
  const data=loadSrs(),rec=data[srsId]||{box:0},field=kind==="speak"?"seenSpeak":"seenListen";
  rec[field]=(rec[field]||0)+1;
  rec.seen=(rec.seen||0)+1;
  data[srsId]=rec;
  saveSrs(data);
  if(kind==="speak"&&typeof correct==="boolean")logActivity(srsId,correct);
 }
 /* Aktivitäts-Kalender: ein Eintrag pro Tag und Übung (nicht pro einzelner Antwort),
    damit "Mein Bereich" zeigen kann, was an welchem Tag geübt wurde, und eine
    laufende Serie (Streak) berechnen kann. Hängt an srsRecordResult, dem einen
    Ort, durch den laut Lernsystem-Regelwerk jede Wort-/Phrasen-Antwort läuft -
    so muss keine einzelne Übung das Loggen selbst aufrufen. */
 function activityKey(){return "pr_activity_log"}
 function loadActivity(){try{return JSON.parse(localStorage.getItem(activityKey())||"{}")}catch(_){return{}}}
 function saveActivity(data){try{localStorage.setItem(activityKey(),JSON.stringify(data))}catch(_){/* Speicher voll o. ä. - Kalender ist nicht kritisch */}}
 function activityLabel(srsId){
  if(srsId.indexOf("ddd:")===0)return"Der, die oder das?";
  if(srsId.indexOf("arg:")===0)return"Argumentieren";
  if(srsId.indexOf("own:")===0)return"Eigene Wörter";
  const topicId=srsId.split(":")[0];
  return(TOPICS[topicId]&&TOPICS[topicId].title)||"Wörter nach Themen";
 }
 function logActivity(srsId,correct){
  const day=todayStr(),data=loadActivity(),label=activityLabel(srsId);
  const today=data[day]=data[day]||{};
  const entry=today[label]=today[label]||{correct:0,total:0};
  entry.total++;if(correct)entry.correct++;
  saveActivity(data);
 }
 /* Laufende Serie: zählt rückwärts ab heute (oder ab gestern, falls heute noch
    nichts geübt wurde - sonst würde die Serie direkt morgens auf 0 springen). */
 function activityStreak(){
  const data=loadActivity(),d=new Date();
  if(!data[d.toISOString().slice(0,10)])d.setDate(d.getDate()-1);
  let n=0;
  while(data[d.toISOString().slice(0,10)]){n++;d.setDate(d.getDate()-1)}
  return n;
 }
 /* Nach außen freigeben, damit andere Wort-Übungen (z. B. "Der, die oder das?")
    sich an dieselbe Hausaufgabe anschließen können, statt eine eigene,
    unsichtbare Wiederholung zu erfinden (Regel 5 im Lernsystem-Regelwerk). */
 window.PR_SRS={recordResult:srsRecordResult,dueItems:srsDueItems,isAdminUnlocked:checkAdminUnlock,allRecords:loadSrs,activityLog:loadActivity,activityStreak:activityStreak,logEvent:logEvent,events:loadEvents,resolveSrsId:resolveSrsId,logModality:logModality,logEncounter:logEncounter,addOwnPhrase:addOwnPhrase,dueCountsByDate:srsDueCountsByDate};
 /* Regel 1 aus dem Lernsystem-Regelwerk (DESIGN-NOTES.md): JEDES Wort aus JEDER
    Übung gehört in dieselbe Hausaufgabe, nicht nur die Themen-Phrasen. "Der, die
    oder das?" (ueben-ddd.js) legt DDD_WORDS als einfaches globales const an (kein
    Modul, klassisches <script> - daher von hier aus direkt lesbar, ohne Umweg über
    window). Jedes Wort bekommt die id "ddd:<Wort>". */
 /* Deckel: ohne Grenze kann "Meine Hausaufgabe" an Tagen mit vielen offenen
    Themen gleichzeitig auf 50+ fällige Karten anschwellen - nicht mehr an
    einem Stück zu schaffen. HAUSAUFGABE_MAX begrenzt auf eine machbare
    Portion; die am längsten überfälligen Karten zuerst (nach nextDue
    sortiert), der Rest bleibt einfach bis morgen liegen. */
 const HAUSAUFGABE_MAX=20;
 /* Alle bekannten srsIds+Anzeigetext über alle Quellen hinweg - geteilt
    zwischen srsDueItems() (was ist HEUTE fällig) und srsDueCountsByDate()
    (was ist an KOMMENDEN Tagen fällig), damit beide garantiert dieselbe
    Quellenliste sehen (Regel 1, DESIGN-NOTES.md) und nicht auseinanderlaufen -
    exakt dieselbe Aufzählung, die vorher nur in srsDueItems() selbst stand. */
 function allSrsEntries(){
  const out=[];
  TOPIC_ORDER.concat(CUSTOM_TOPIC_ORDER).forEach(topicId=>{
   TOPICS[topicId].days.forEach((_,dayIdx)=>{
    getDayPhrases(topicId,dayIdx).forEach(ph=>out.push({srsId:ph.srsId,phrase:ph}));
   });
  });
  if(typeof DDD_WORDS!=="undefined"){
   DDD_WORDS.forEach(([word,article,meaning])=>out.push({srsId:`ddd:${word}`,phrase:{phrase:`${article} ${word}`,meaning}}));
  }
  /* Regel 1 (Lernsystem-Regelwerk) gilt genauso für "Argumentieren"
     (ueben-argumentieren.js): window.PR_ARG.allScenarios() liefert sowohl die
     fest verdrahteten Szenarien als auch freigegebene eigene (siehe
     DESIGN-NOTES.md) - NICHT direkt ARG_SCENARIOS lesen, sonst fehlen
     freigegebene eigene Szenarien hier genau wie in ueben-argumentieren.js
     selbst. */
  if(window.PR_ARG&&typeof window.PR_ARG.allScenarios==="function"){
   window.PR_ARG.allScenarios().forEach(sc=>(sc.neuePhrasen||[]).forEach(p=>out.push({srsId:p.id,phrase:{phrase:p.de,meaning:p.ru}})));
  }
  loadOwnPhrases().forEach(p=>out.push({srsId:p.id,phrase:{phrase:p.de,meaning:p.ru}}));
  return out;
 }
 function srsDueItems(){
  const today=todayStr(),data=loadSrs();
  const items=allSrsEntries().map(e=>{
   const rec=data[e.srsId];
   return rec&&rec.nextDue&&rec.nextDue<=today?{phrase:e.phrase,srsId:e.srsId,attempts:0}:null;
  }).filter(Boolean);
  items.sort((a,b)=>{
   const da=(data[a.srsId]&&data[a.srsId].nextDue)||"",db=(data[b.srsId]&&data[b.srsId].nextDue)||"";
   return da<db?-1:da>db?1:0;
  });
  return items.slice(0,HAUSAUFGABE_MAX);
 }
 /* Für den Wochenkalender (Meine Serie): wie viele Karten sind an einem
    bestimmten - auch zukünftigen - Tag fällig. Bewusst OHNE HAUSAUFGABE_MAX-
    Deckel, sonst würde die Vorschau an vollen Tagen unehrlich niedrig wirken. */
 function srsDueCountsByDate(){
  const data=loadSrs(),counts={};
  allSrsEntries().forEach(e=>{
   const rec=data[e.srsId];
   if(rec&&rec.nextDue)counts[rec.nextDue]=(counts[rec.nextDue]||0)+1;
  });
  return counts;
 }

 /* ---------- "Schon bekannt?": pro Tag kann jede Haupt-Phrase gegen eine
    thematisch passende Reserve-Phrase (EXTRA_PHRASES) getauscht oder ganz
    weggelassen werden - für Leute, die einzelne Sätze schon können. ---------- */
 function overridesKey(topicId,dayIdx){return `pr_thm_override_${topicId}_${dayIdx}`}
 function loadOverrides(topicId,dayIdx){try{return JSON.parse(localStorage.getItem(overridesKey(topicId,dayIdx))||"{}")}catch(_){return{}}}
 function saveOverrides(topicId,dayIdx,data){try{localStorage.setItem(overridesKey(topicId,dayIdx),JSON.stringify(data))}catch(_){/* kein localStorage */}}
 /* Effektive Phrasenliste eines Tages: Original, außer wo "schon bekannt" einen
    Tausch (Reserve-id) oder einen ersatzlosen Wegfall ("none") hinterlassen hat.
    Jede zurückgegebene Phrase trägt ihre eigene srsId. */
 function getDayPhrases(topicId,dayIdx){
  const original=TOPICS[topicId].days[dayIdx],overrides=loadOverrides(topicId,dayIdx),extras=(EXTRA_PHRASES[topicId]||[])[dayIdx]||[];
  const out=[];
  original.forEach((ph,i)=>{
   const ov=overrides[i];
   if(ov==="none")return;
   if(ov){
    const extra=extras.find(e=>e.id===ov);
    if(extra){out.push({...extra,srsId:extra.id});return}
   }
   out.push({...ph,srsId:`${topicId}:${dayIdx}:${i}`});
  });
  return out;
 }
 function usedExtraIds(topicId,dayIdx){
  const overrides=loadOverrides(topicId,dayIdx);
  return new Set(Object.values(overrides).filter(v=>v&&v!=="none"));
 }

 /* ---------- Vorab-Test: "Wie viel kannst du schon?" vor dem ersten Tag eines Themas,
    damit man am Ende (Alles erinnern) einen ehrlichen Vorher/Nachher-Vergleich sieht. ---------- */
 function pretestKey(topicId){return "pr_thm_pretest_"+topicId}
 function loadPretest(topic){try{return JSON.parse(localStorage.getItem(pretestKey(topic.id))||"null")}catch(_){return null}}
 function savePretest(topic,data){try{localStorage.setItem(pretestKey(topic.id),JSON.stringify(data))}catch(_){/* kein localStorage */}}

 /* ---------- Wörter speichern: nutzt die bestehende "Meine Lernliste" aus Mein Bereich
    (addItems/markBtn/slug sind globale Funktionen aus index.html, vor diesem Script geladen).
    Kein eigener Üben-Wörterbuch-Speicher mehr - ein Ort für alles Gespeicherte. ---------- */
 function llItemForWord(w,topic){
  return {k:"w",a:w.article?`${w.article} ${w.text}`:w.text,b:"",c:w.meaning,src:slug(topic.title)};
 }

 function shuffleThm(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function speak(text){
  if(!("speechSynthesis" in window))return;
  try{
   window.speechSynthesis.cancel();
   const u=new SpeechSynthesisUtterance(text);
   u.lang="de-DE";u.rate=0.9;
   window.speechSynthesis.speak(u);
  }catch(_){/* Sprachausgabe nicht verfügbar */}
 }
 function speechSupported(){return typeof window!=="undefined"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}

 /* ---------- Textvergleich für ganze Sätze: kein exaktes Match verlangen, Wortüberlappung reicht ---------- */
 function normalizePhrase(s){
  return (s||"").toLocaleLowerCase("de-DE").replace(/[.!?,;:„""]+/g," ").replace(/\s+/g," ").trim();
 }
 function wordOverlap(said,target){
  const saidWords=new Set(normalizePhrase(said).split(" ").filter(Boolean));
  const targetWords=normalizePhrase(target).split(" ").filter(Boolean);
  if(!targetWords.length)return 0;
  let hit=0;targetWords.forEach(w=>{if(saidWords.has(w))hit++});
  return hit/targetWords.length;
 }
 /* Abrufen verlangt den ganzen, gerade gelernten Satz - strenger als die
    nachsichtige Wortüberlappung fürs freie Erinnern (Paraphrasen über mehrere
    Sätze). Ein unvollständiger Satz (weniger Wörter als das Original) zählt
    nie als richtig, egal wie viele Wörter zufällig übereinstimmen. */
 function abrufenMatches(said,target){
  const saidWords=normalizePhrase(said).split(" ").filter(Boolean);
  const targetWords=normalizePhrase(target).split(" ").filter(Boolean);
  if(!targetWords.length||saidWords.length<targetWords.length)return false;
  const saidSet=new Set(saidWords);
  let hit=0;targetWords.forEach(w=>{if(saidSet.has(w))hit++});
  return hit/targetWords.length>=0.8;
 }

 /* ---------- Abrufen: Bedeutung -> den deutschen Satz schreiben/sprechen ---------- */
 let abrufenQueue=[],abrufenTotal=0,abrufenAnswered=false,thmRecognition=null,isHomeworkMode=false;
 function thmStopMic(mic){
  mic=mic||document.getElementById("thmMic");
  if(thmRecognition){const r=thmRecognition;thmRecognition=null;r.onresult=null;r.onerror=null;r.onend=null;try{r.stop()}catch(_){/* bereits gestoppt */}}
  if(mic){mic.setAttribute("aria-pressed","false");mic.textContent="🎤 Sprechen"}
 }
 function thmToggleMic(mic,input,hint,onResult){
  if(thmRecognition){thmStopMic(mic);return}
  const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
  let instance;
  try{instance=new Ctor()}catch(_){if(hint)hint.textContent="Spracherkennung ist gerade nicht verfügbar. Du kannst tippen.";return}
  thmRecognition=instance;
  instance.lang="de-DE";instance.continuous=false;instance.interimResults=false;
  mic.setAttribute("aria-pressed","true");mic.textContent="⏹ Aufnahme abbrechen";
  if(hint)hint.textContent="Ich höre zu …";
  instance.onresult=e=>{const text=Array.from(e.results).map(r=>r[0].transcript).join(" ");if(input)input.value=text;thmStopMic(mic);onResult(text)};
  instance.onerror=e=>{
   thmStopMic(mic);
   const messages={"not-allowed":"Das Mikrofon ist nicht freigegeben. Erlaube den Zugriff oder tippe deine Antwort.","audio-capture":"Kein Mikrofon gefunden. Du kannst deine Antwort tippen.","no-speech":"Nichts gehört. Versuch es noch einmal oder tippe deine Antwort.",network:"Die Spracherkennung braucht eine Verbindung. Versuch es erneut oder tippe deine Antwort."};
   if(hint&&e.error!=="aborted")hint.textContent=messages[e.error]||"Spracherkennung fehlgeschlagen. Du kannst deine Antwort tippen.";
  };
  instance.onend=()=>thmStopMic(mic);
  try{instance.start()}catch(_){thmStopMic(mic);if(hint)hint.textContent="Das Mikrofon konnte nicht gestartet werden."}
 }

 /* ---------- Erinnern: freies Erinnern mehrerer Sätze, durch Komma/Zeilenumbruch getrennt ---------- */
 function gradeRecall(text,phrases){
  const cleaned=(text||"").trim();
  if(!cleaned)return{count:0,total:phrases.length,missed:phrases};
  const hasSeparators=/[,;\n]/.test(cleaned);
  const chunks=(hasSeparators?cleaned.split(/[,;\n]+/):[cleaned]).map(c=>c.trim()).filter(Boolean);
  const matched=new Set();
  chunks.forEach(chunk=>{
   let best=null,bestScore=0;
   phrases.forEach(p=>{const score=wordOverlap(chunk,p.phrase);if(score>bestScore){bestScore=score;best=p}});
   if(best&&bestScore>=0.6)matched.add(best.phrase);
  });
  const missed=phrases.filter(p=>!matched.has(p.phrase));
  return{count:matched.size,total:phrases.length,missed};
 }

 /* ---------- Rendering ---------- */
 const app=()=>document.getElementById("themenApp");
 let currentTopicId=null,currentDay=0,currentStep=0,currentMaxStep=0,knIndex=0,knLoggedIndex=-1;
 function currentTopic(){return TOPICS[currentTopicId]}

 /* Eine einzige Zurück-Schaltfläche fürs ganze Modul (statt mehrerer gleichzeitig sichtbarer):
    Beschriftung nennt immer das Ziel, nie nur "zurück". */
 function setBack(label,onClick){
  const back=document.getElementById("themenBack");
  if(!back)return;
  back.textContent=label;
  back.onclick=onClick;
 }

 function renderTopicChooser(){
  const due=srsDueItems();
  const homeworkCard=due.length?`<button type="button" class="thm-day thm-homework-card" id="thmHomeworkBtn">
     <span class="thm-day-dot">${due.length}</span>
     <span class="v-txt"><span class="v-title">Meine Hausaufgabe</span><span class="v-src">${due.length} ${due.length===1?"Satz":"Sätze"} heute zu wiederholen</span></span>
    </button>`:"";
  /* Angefangene Themen nach vorn, abgeschlossene nach hinten - sonst muss man
     den Fortschritt jeder Karte einzeln lesen, um zu sehen, woran man gerade
     dran ist (Vika: "Philosophie muss schon an erster Stelle stehen"). Reihen-
     folge innerhalb einer Gruppe bleibt TOPIC_ORDER (Array.sort ist stabil). */
  const topicInfo=TOPIC_ORDER.concat(CUSTOM_TOPIC_ORDER).map(id=>{
   const t=TOPICS[id],done=loadProgress(t),total=t.days.flat().length,finished=done>=t.days.length;
   /* "Angefangen" zählt auch, wenn erst Schritte INNERHALB des aktuellen Tages
      gemacht wurden (noch kein ganzer Tag fertig) - sonst bleibt der Balken bei
      0%, obwohl man schon mitten in Vorschau/Kennenlernen steckt. */
   const step=loadStepState(t),dayFrac=(step&&step.day===done)?step.maxStep/4:0;
   const started=(done>0||dayFrac>0)&&!finished;
   const rank=started?0:finished?2:1;
   return{id,t,done,total,finished,started,pct:Math.round((done+dayFrac)/t.days.length*100),rank};
  });
  topicInfo.sort((a,b)=>a.rank-b.rank);
  const rows=topicInfo.map(({id,t,done,total,finished,started,pct})=>{
   const label=finished?`Abgeschlossen · ${total} Redewendungen`:`${done} von ${t.days.length} Tagen · ${total} Redewendungen`;
   /* Sichtbarer Fortschritt statt nur Text - man sieht sonst nicht auf einen
      Blick, welche Themen schon angefangen oder fertig sind. Immer sichtbar
      (nicht nur bei "started"), damit 0% und 100% genauso erkennbar sind wie
      alles dazwischen. */
   const bar=`<span class="ddd-chart-track thm-topic-bar"><span class="ddd-chart-bar" style="width:${Math.max(pct?6:2,pct)}%"></span></span>`;
   const badge=finished?`<span class="thm-topic-done">✓ Abgeschlossen</span>`:started?`<span class="thm-topic-tag">Angefangen</span>`:"";
   return `<button type="button" class="thm-day${started?" is-started":""}${finished?" is-finished":""}" data-topic="${id}">
     <span class="thm-topic-thumb">${t.icon}</span>
     <span class="v-txt"><span class="v-title">${esc(t.title)}${badge}</span><span class="v-src">${label}</span>${bar}</span>
    </button>`;
  }).join("");
  app().innerHTML=`<h2 class="mine-sec">Wörter nach Themen</h2>${homeworkCard}<div class="thm-days">${rows}
    <button type="button" class="thm-day thm-day-ghost" id="thmCustomTopicBtn">
     <span class="thm-topic-thumb">+</span>
     <span class="v-txt"><span class="v-title">Eigenes Thema</span><span class="v-src">Schreib ein Thema, das dich interessiert</span></span>
    </button>
   </div>`;
  app().querySelectorAll("[data-topic]").forEach(b=>b.addEventListener("click",()=>openTopic(b.dataset.topic)));
  const homeworkBtn=document.getElementById("thmHomeworkBtn");
  if(homeworkBtn)homeworkBtn.addEventListener("click",()=>renderHomework());
  document.getElementById("thmCustomTopicBtn").addEventListener("click",()=>renderCustomTopicForm());
  setBack("← Zurück",()=>{
   document.getElementById("themenBlock").hidden=true;
   const groups=document.getElementById("uebenGroups");if(groups)groups.hidden=false;
  });
 }
 /* Kernwortschatz zu einem Thema: nicht nur die festen Tagesphrasen, sondern
    12-15 Substantive/8-10 Verben/6-8 Adjektive per Claude - genug, um frei
    über das Thema zu sprechen (ihre Anforderung: die Tagesphrasen allein
    fühlen sich "zu eng" an). Läuft durch dieselbe Vorschau->Kennenlernen->
    Text->Abrufen-Pipeline wie Flughafen/Amt/Kino/Philosophie (ihr expliziter
    Wunsch nach einem Screenshot der echten Themen-Struktur) - siehe
    chunkArray/customTopicId/registerCustomTopic oben. In 5er-Tage gechunkt,
    genau wie die echten Themen; erneutes Generieren desselben Themas hängt
    neue Tage an (ihr "erst 30, dann bis 100+"-Workflow), statt zu duplizieren. */
 function chunkArray(arr,size){
  const out=[];for(let i=0;i<arr.length;i+=size)out.push(arr.slice(i,i+size));return out;
 }
 function renderCustomTopicForm(){
  app().innerHTML=`<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">Eigenes Thema</h2>
    <p class="ddd-meta">Schreib ein Thema, über das du gern auf Deutsch sprechen können möchtest - z. B. Kino, Philosophie, Sport. Du bekommst kurze, natürliche Sätze zu den wichtigsten Wörtern dieses Themas (Substantive, Verben, Adjektive) - genau wie bei den fertigen Themen.</p></div>
    <form class="ddd-recall-row" id="thmCustomForm">
     <label for="thmCustomInput" class="sr">Thema</label>
     <input id="thmCustomInput" type="text" autocomplete="off" maxlength="60" placeholder="z. B. Kino">
     <button type="submit" class="draw" id="thmCustomBtn">Generieren</button>
    </form>
    <div class="thm-word-card" id="thmCustomResult" hidden></div>
   </div>`;
  const form=document.getElementById("thmCustomForm"),input=document.getElementById("thmCustomInput"),result=document.getElementById("thmCustomResult"),btn=document.getElementById("thmCustomBtn");
  form.addEventListener("submit",async e=>{
   e.preventDefault();
   const topic=(input.value||"").trim();if(!topic)return;
   if(!window.PR_API){
    result.hidden=false;
    result.innerHTML=`<p class="ddd-meta">Nur in Telegram/eingeloggt verfügbar.</p>`;
    return;
   }
   btn.disabled=true;const old=btn.textContent;btn.textContent="Wird generiert …";result.hidden=true;
   try{
    const res=await window.PR_API("POST","topic/vocab",null,{topic});
    /* Jeder Eintrag kommt jetzt in genau der Form zurück, die auch die festen
       Themen nutzen (phrase+meaning+words[]) - kein separates "nur Wörter"-
       Datenmodell mehr (Vika: "вот наш Vorschau вот таким способом и надо
       генерить" - ein ganzer Satz pro Wort, kein isoliertes Wort).
       collocation ist zusätzlich die kurze 2-4-Wort-Form fürs Überblicks-
       Listing ("Dein Wortschatz zu diesem Thema") - die langen Sätze (phrase)
       bleiben Vorschau/Kennenlernen/Text/Abrufen vorbehalten (Vika: "длинные
       предложения потом человек делает в задачах"). */
    const toPhrase=(w,type)=>({
     phrase:w.phrase,meaning:w.meaning,type,collocation:w.collocation,
     words:[type==="noun"?{text:w.word,article:w.article,meaning:w.wordMeaning,plural:w.plural}
      :type==="verb"?{text:w.word,meaning:w.wordMeaning,tenses:{praesens:w.praesens,perfekt:w.perfekt}}
      :{text:w.word,meaning:w.wordMeaning}]
    });
    const all=[...res.nouns.map(w=>toPhrase(w,"noun")),...res.verbs.map(w=>toPhrase(w,"verb")),...res.adjectives.map(w=>toPhrase(w,"adjective"))];
    const newDays=chunkArray(all,5);
    const id=customTopicId(topic),data=loadCustomTopics(),existing=data[id];
    const wasNew=!existing;
    data[id]=existing?{...existing,days:existing.days.concat(newDays)}:{id,title:topic,days:newDays};
    saveCustomTopics(data);
    registerCustomTopic(id);
    window.UEBEN_TOPIC_TITLES[id]=TOPICS[id].title; /* sonst erst nach Reload aktuell (siehe registerCustomTopic) */
    result.hidden=false;
    result.innerHTML=`<b>„${esc(topic)}" – ${all.length} Sätze als Kern-Wortschatz</b>
     <p class="ddd-meta">${wasNew?`${newDays.length} neue Tage angelegt.`:`${newDays.length} weitere Tage hinzugefügt (insgesamt ${data[id].days.length}).`}</p>
     <button type="button" class="draw" id="thmKwOpen">Zum Thema</button>`;
    document.getElementById("thmKwOpen").addEventListener("click",()=>openTopic(id));
    input.value="";
   }catch(err){
    result.hidden=false;
    result.innerHTML=`<p class="ddd-meta">${err&&err.status===503?"Noch nicht eingerichtet (kein API-Key).":err&&err.status===403?"Nur für Admin.":err&&err.status===502?`Fehlgeschlagen bei: ${esc((err.body&&err.body.stage)||"?")}${err.body&&err.body.detail?" – "+esc(err.body.detail):""}`:"Das hat nicht geklappt. Versuch's gleich noch mal."}</p>`;
   }
   btn.disabled=false;btn.textContent=old;
  });
  setBack("← Alle Themen",()=>{currentTopicId=null;renderTopicChooser()});
 }
 function renderHomework(){
  isHomeworkMode=true;
  abrufenQueue=shuffleThm(srsDueItems());abrufenTotal=abrufenQueue.length;abrufenAnswered=false;
  paintAbrufen();
 }

 function openTopic(id){
  currentTopicId=id;
  renderList();
 }
 function renderPretest(topic){
  const allPhrases=topic.days.flat();
  app().innerHTML=`<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">${esc(topic.title)}: Vorab-Test</h2>
    <ul class="thm-pretest-rules">
     <li>Wörter oder Wortgruppen, mit Komma getrennt</li>
     <li>Falsch oder unvollständig? Kein Problem</li>
     <li>Nichts eingefallen? Einfach leer lassen</li>
    </ul>
    <p class="ddd-meta thm-pretest-why"><b>Warum:</b> Erinnern (auch falsch) hilft deinem Gehirn, sich die Wörter später leichter zu merken.</p></div>
    <div class="ddd-recall">
     <form class="thm-pretest-form" id="thmPretestForm">
      <label for="thmPretestInput" class="sr">Was du schon weißt</label>
      <textarea id="thmPretestInput" class="thm-pretest-box" lang="de" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="1200" rows="5" placeholder="z. B. Flug, Koffer, Wo ist …? (oder leer lassen)"></textarea>
      <button type="submit" class="draw">Weiter</button>
     </form>
     ${speechSupported()?'<button type="button" class="ddd-mic" id="thmPretestMic" aria-pressed="false">🎤 Sprechen</button>':""}
    </div>
   </div>`;
  const form=document.getElementById("thmPretestForm"),input=document.getElementById("thmPretestInput"),mic=document.getElementById("thmPretestMic");
  form.addEventListener("submit",e=>{e.preventDefault();finishPretest(topic,input.value,allPhrases)});
  if(mic)mic.addEventListener("click",()=>thmToggleMic(mic,input,null,text=>finishPretest(topic,text,allPhrases)));
  input.focus();
  setBack("← Alle Themen",()=>{currentTopicId=null;renderTopicChooser()});
 }
 function finishPretest(topic,value,allPhrases){
  thmStopMic();
  const g=gradeRecall(value,allPhrases);
  savePretest(topic,{count:g.count,total:g.total});
  app().innerHTML=`<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">${esc(topic.title)}</h2>
    <p class="ddd-meta">Start: ${g.count} von ${g.total}. Am Ende des Themas siehst du den Vergleich.</p></div>
    <button type="button" class="draw" id="thmPretestDone">Los geht's</button>
   </div>`;
  document.getElementById("thmPretestDone").addEventListener("click",()=>renderList());
 }

 function renderList(){
  const topic=currentTopic(),completedDays=loadProgress(topic),total=topic.days.flat().length,isCustom=topic.id.startsWith("ct-");
  const rows=topic.days.map((phrases,i)=>{
   const done=i<completedDays,current=i===completedDays,locked=i>completedDays;
   const stateClass=done?"is-done":current?"is-current":"";
   const dot=done?"✓":String(i+1);
   const stateLabel=done?"Geschafft":current?"Weiter":"Noch gesperrt";
   return `<button type="button" class="thm-day ${stateClass}" data-day="${i}" ${locked?"disabled":""}>
     <span class="thm-day-dot">${dot}</span>
     <span class="v-txt"><span class="v-title">Tag ${i+1}: ${esc(dayTheme(topic.id,i))}</span><span class="v-src">${phrases.length} Redewendungen · ${stateLabel}</span></span>
    </button>`;
  }).join("");
  /* Ihr Wunsch: beim Kernwortschatz-Thema erst der GANZE Wortschatz auf einen
     Blick, dann erst Tag 1 - nicht erst nach dem letzten Tag (wie bisher nur
     über "Frei üben"). Nur für eigene (ct-) Themen - feste Themen sind schon
     echte Redewendungen, kein separater Wortschatz-Überblick nötig. */
  const overview=isCustom?(()=>{
   const all=allTopicPhrases(topic.id);
   return `<div class="mine-head"><h3 class="mine-sec">Dein Wortschatz zu diesem Thema (${all.length})</h3></div>${freiUebenListHtml(all)}`;
  })():"";
  const capstone=completedDays>=topic.days.length?`
   <div class="thm-word-card">
    <b>Thema geschafft 🎉</b>
    <p class="ddd-meta">Alle ${total} Redewendungen einmal von vorn erinnern, dann geht's ans Sprechen.</p>
    <button type="button" class="draw" id="thmFinalRecallBtn">Alles erinnern</button>
    <button type="button" class="thm-choice-secondary" id="thmFreiUebenBtn">Frei üben – alle ${total} gemischt</button>
   </div>`:"";
  const testOffer=(completedDays===0&&!loadPretest(topic)&&!topic.id.startsWith("ct-"))?`
   <div class="thm-word-card thm-test-offer">
    <button type="button" class="thm-test-offer-close" id="thmTestOfferClose" aria-label="Schließen">×</button>
    <span class="v-txt"><b>Wie viel kannst du schon?</b><span class="v-src">Kurzer Test vorab – zeigt dir am Ende des Themas, wie viel du in der Zeit gelernt hast.</span></span>
    <button type="button" class="thm-choice-secondary" id="thmTopicTestBtn">Testen (1 Min.)</button>
   </div>`:"";
  app().innerHTML=`<h2 class="mine-sec"><span class="thm-heading-icon" aria-hidden="true">${topic.icon}</span> ${esc(topic.title)}</h2>${overview}${testOffer}<div class="thm-days">${rows}</div>${capstone}`;
  if(isCustom)app().querySelectorAll("[data-say]").forEach(b=>b.addEventListener("click",()=>speak(b.dataset.say)));
  app().querySelectorAll(".thm-day").forEach(b=>b.addEventListener("click",()=>openDay(+b.dataset.day)));
  const finalBtn=document.getElementById("thmFinalRecallBtn");
  if(finalBtn)finalBtn.addEventListener("click",()=>openFinalRecall());
  const freiBtn=document.getElementById("thmFreiUebenBtn");
  if(freiBtn)freiBtn.addEventListener("click",()=>renderFreiUebenListe());
  const testBtn=document.getElementById("thmTopicTestBtn");
  if(testBtn)testBtn.addEventListener("click",()=>renderPretest(topic));
  const closeBtn=document.getElementById("thmTestOfferClose");
  if(closeBtn)closeBtn.addEventListener("click",()=>{savePretest(topic,{skipped:true});document.querySelector(".thm-test-offer")?.remove()});
  setBack("← Alle Themen",()=>{currentTopicId=null;renderTopicChooser()});
 }

 /* Beschriftete Schritte statt stummer Punkte - man soll alle 4 Namen auf einen
    Blick sehen, nicht nur erraten müssen, was als Nächstes kommt (Vika: "dann
    muss sofort Vorschau, Kennenlernen, Text und Abrufen stehen, alle 4"). Echte
    Buttons: frei zwischen bereits erreichten Schritten wechseln (zurück UND
    wieder vor), nie aber zu einem noch nicht erreichten Schritt springen -
    Abrufen bleibt also weiter an die Reihenfolge gebunden (siehe "Forschung zu
    Lernmethodik" in DESIGN-NOTES.md). */
 const STEP_LABELS=["Vorschau","Kennenlernen","Text","Abrufen"];
 function stepsHtml(active){
  return `<div class="thm-steps" role="group" aria-label="Schritt wählen">${STEP_LABELS.map((label,i)=>`<button type="button" class="${i<active?"is-done":i===active?"is-current":""}" data-step="${i}" ${i>currentMaxStep||isHomeworkMode?"disabled":""}>${esc(label)}</button>`).join("")}</div>`;
 }
 function wireSteps(){
  document.querySelectorAll(".thm-steps [data-step]").forEach(b=>b.addEventListener("click",()=>{
   const step=+b.dataset.step;
   if(step===currentStep||b.disabled)return;
   currentStep=step;
   saveStepState(currentTopic(),currentDay,currentStep,currentMaxStep);
   renderStep();
  }));
 }

 function openDay(i){
  currentDay=i;
  /* Sonst bliebe isHomeworkMode von einer vorherigen "Meine Hausaufgabe"-
     Sitzung hängen und stepsHtml() würde die Schritt-Navigation hier
     fälschlich komplett sperren (siehe stepsHtml). */
  isHomeworkMode=false;
  /* Beim Wiederkommen an genau der Stelle weitermachen, an der man war -
     vorher sprang das hier IMMER auf Vorschau zurück (Rätsel, das Vika
     verwirrt hat: "warum fängt es jedes Mal wieder von vorn an"). */
  const saved=loadStepState(currentTopic());
  if(saved&&saved.day===i&&i>=loadProgress(currentTopic())){
   currentStep=saved.step;currentMaxStep=saved.maxStep;
  } else {
   currentStep=0;currentMaxStep=0;
  }
  renderStep();
 }
 function renderStep(){
  currentMaxStep=Math.max(currentMaxStep,currentStep);
  saveStepState(currentTopic(),currentDay,currentStep,currentMaxStep);
  if(currentStep===0)renderDayPreview();
  else if(currentStep===1)renderKennenlernen();
  else if(currentStep===2)renderClozeText();
  else renderAbrufen();
 }
 /* Schritt 0: Vorschau der Tagesphrasen, bevor überhaupt eine Karte gezeigt wird.
    "Schon bekannt?" tauscht eine Phrase gegen eine thematisch passende aus dem
    Reserve-Pool (EXTRA_PHRASES) oder lässt sie ganz weg - Agentur statt starrem
    Pflichtprogramm. */
 function renderDayPreview(){
  const topic=currentTopic(),phrases=getDayPhrases(topic.id,currentDay),overrides=loadOverrides(topic.id,currentDay);
  const hasExtras=((EXTRA_PHRASES[topic.id]||[])[currentDay]||[]).length>0;
  app().innerHTML=`${stepsHtml(0)}<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">Tag ${currentDay+1}: Vorschau</h2>
    <p class="ddd-meta">${esc(dayTheme(topic.id,currentDay))} · Schon mal drüberschauen. Kennst du eine Phrase schon? Dann tauschen.</p>
    <p class="ddd-meta"><b>Empfehlung:</b> lies dir die Sätze einmal laut vor, ca. 10 Minuten - erst danach weiter zu den Karten.</p></div>
    ${phrases.map((ph,i)=>`<div class="thm-word-card" data-slot="${i}">
      <div class="thm-word-head"><b>${esc(ph.phrase)}</b></div>
      <span class="thm-word-meaning">${esc(ph.meaning)}</span>
      ${(ph.words||[]).length?`<ul class="thm-chips">${ph.words.map(wordChip).join("")}</ul>`:""}
      ${(hasExtras||overrides[i])?`<button type="button" class="thm-ghost-btn" data-know="${i}">${overrides[i]?"↺ Zurücktauschen":"Schon bekannt? Tauschen"}</button>`:""}
     </div>`).join("")}
    <button type="button" class="draw" id="thmPreviewGo">Weiter zu den Karten</button>
   </div>`;
  app().querySelectorAll("[data-know]").forEach(b=>b.addEventListener("click",()=>toggleSwap(+b.dataset.know)));
  document.getElementById("thmPreviewGo").addEventListener("click",()=>{currentStep=1;renderStep()});
  setBack(`← ${topic.title}`,()=>renderList());
  phrases.forEach(ph=>logEncounter(ph.srsId));
  wireSteps();
 }
 /* Ein Klick tauscht sofort gegen eine zufällige, noch nicht verwendete Reserve-Phrase
    aus - kein Auswahlmenü. Nochmal klicken tauscht zurück zum Original. */
 function toggleSwap(slotIdx){
  const topic=currentTopic(),overrides=loadOverrides(topic.id,currentDay);
  if(overrides[slotIdx]){
   delete overrides[slotIdx];
  }else{
   const extras=(EXTRA_PHRASES[topic.id]||[])[currentDay]||[],used=usedExtraIds(topic.id,currentDay);
   const available=extras.filter(e=>!used.has(e.id));
   if(!available.length)return;
   overrides[slotIdx]=available[Math.floor(Math.random()*available.length)].id;
  }
  saveOverrides(topic.id,currentDay,overrides);
  renderDayPreview();
 }
 function completeDay(){
  const topic=currentTopic(),completedDays=loadProgress(topic);
  if(currentDay>=completedDays)saveProgress(topic,currentDay+1);
  renderList();
 }

 /* Rückseite: Bedeutung + Wörter, bei Verben zusätzlich Präsens/Perfekt. */
 function wordChip(w){
  const label=w.article?`${w.article} ${esc(w.text)}`:esc(w.text);
  const tenses=w.tenses?`<div class="thm-chip-tenses">Präsens: <b>${esc(w.tenses.praesens)}</b> · Perfekt: <b>${esc(w.tenses.perfekt)}</b></div>`:"";
  const plural=w.plural?`<div class="thm-chip-tenses">Plural: <b>die ${esc(w.plural)}</b></div>`:"";
  return `<li class="thm-chip"><span class="thm-chip-txt"><b>${label}</b> – ${esc(w.meaning)}</span>${tenses}${plural}</li>`;
 }
 /* Eine Phrase als Karte: ganzer Satz fett + 🔊, Übersetzung, Wort-
    Aufschlüsselung (wordChip). Nur für die Tages-Zusammenfassung
    (renderKennenlernenSummary) - dort gehört der volle Satz hin ("задачи"). */
 function phraseCardHtml(ph){
  return `<div class="thm-word-card">
    <div class="thm-word-head"><b>${esc(ph.phrase)}</b><button type="button" class="thm-listen" data-say="${esc(ph.phrase)}" aria-label="Anhören">${ICON_SPEAKER}</button></div>
    <span class="thm-word-meaning">${esc(ph.meaning)}</span>
    ${(ph.words||[]).length?`<ul class="thm-chips">${ph.words.map(wordChip).join("")}</ul>`:""}
   </div>`;
 }
 /* Dieselbe Karte, aber fürs reine Wortschatz-Überblicken (Themen-
    Überblicksliste vor Tag 1, Frei-Üben-Liste) - da will Vika nur die kurze
    Kollokation sehen, keinen ganzen Satz (Vika: "в Dein Wortschatz zu diesem
    Thema мы помещаем короткие словосочетания"). Feste Themen haben kein
    collocation-Feld - dann fällt das auf die (ohnehin kurze) phrase zurück. */
 function collocationCardHtml(ph){
  const head=ph.collocation||ph.phrase;
  return `<div class="thm-word-card">
    <div class="thm-word-head"><b>${esc(head)}</b><button type="button" class="thm-listen" data-say="${esc(head)}" aria-label="Anhören">${ICON_SPEAKER}</button></div>
    ${(ph.words||[]).length?`<ul class="thm-chips">${ph.words.map(wordChip).join("")}</ul>`:""}
   </div>`;
 }
 /* Karteikarte: eine Seite Deutsch (mit Anhören), die andere Russisch - ohne
    Wortaufschlüsselung (die steht vollständig in der Zusammenfassung nach der
    letzten Karte). Die Richtung (Deutsch zuerst/Russisch zuerst) ist wählbar und
    wird gemerkt, damit man auch "rückwärts" üben kann (Erkennen vs. Produzieren
    sind unterschiedliche Fähigkeiten). */
 function cardDirKey(){return "pr_thm_card_dir"}
 function loadCardDir(){try{return localStorage.getItem(cardDirKey())==="ru"?"ru":"de"}catch(_){return "de"}}
 function saveCardDir(dir){try{localStorage.setItem(cardDirKey(),dir)}catch(_){/* kein localStorage */}}
 function cardSideHtml(p,isGerman){
  const text=isGerman?p.phrase:p.meaning;
  return `${isGerman?`<button type="button" class="thm-listen thm-flip-listen" id="thmFlipSay" aria-label="Anhören">${ICON_SPEAKER}</button>`:""}
   <b class="thm-flip-phrase">${esc(text)}</b>`;
 }
 function renderKennenlernen(){
  knIndex=0;knLoggedIndex=-1;
  paintKennenlernenCard();
 }
 function paintKennenlernenCard(){
  const topic=currentTopic(),phrases=getDayPhrases(topic.id,currentDay),p=phrases[knIndex],isLast=knIndex===phrases.length-1,isFirst=knIndex===0;
  /* Nur bei echtem Kartenwechsel zählen, nicht bei jedem Neuzeichnen durch
     Richtungswechsel (Deutsch/Russisch zuerst) - sonst würde Hin-und-her-Klicken
     künstlich viele Begegnungen erzeugen. */
  if(knLoggedIndex!==knIndex){knLoggedIndex=knIndex;logEncounter(p.srsId)}
  const dir=loadCardDir(),frontIsGerman=dir==="de";
  app().innerHTML=`${stepsHtml(1)}<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">Tag ${currentDay+1}: Kennenlernen</h2>
    <p class="ddd-meta">${esc(dayTheme(topic.id,currentDay))} · Karte ${knIndex+1} von ${phrases.length} – hör zu, dann tippe auf die Karte für die Übersetzung.</p></div>
    <div class="thm-dir-switch" role="group" aria-label="Richtung">
     <button type="button" class="thm-dir-btn${dir==="de"?" is-active":""}" id="thmDirDe">Deutsch zuerst</button>
     <button type="button" class="thm-dir-btn${dir==="ru"?" is-active":""}" id="thmDirRu">Russisch zuerst</button>
    </div>
    <div class="thm-flip-wrap">
     <button type="button" class="thm-flip-arrow" id="thmFlipPrev" aria-label="Vorherige Karte" ${isFirst?"disabled":""}>‹</button>
     <div class="thm-flip-card" id="thmFlipCard" role="button" tabindex="0" aria-label="Karte umdrehen">${cardSideHtml(p,frontIsGerman)}</div>
     ${isLast?"":`<button type="button" class="thm-flip-arrow" id="thmFlipNext" aria-label="Nächste Karte">›</button>`}
    </div>
    ${isLast?`<button type="button" class="draw" id="thmKnNext">Weiter zu allen Sätzen</button>`:""}
   </div>`;
  let flipped=false;
  const card=document.getElementById("thmFlipCard");
  const sayBtn=document.getElementById("thmFlipSay");
  if(sayBtn)sayBtn.addEventListener("click",e=>{e.stopPropagation();speak(p.phrase)});
  function doFlip(){
   flipped=!flipped;
   card.classList.add("thm-flip-mid");
   setTimeout(()=>{
    const showGerman=flipped?!frontIsGerman:frontIsGerman;
    card.innerHTML=cardSideHtml(p,showGerman);
    const say=document.getElementById("thmFlipSay");
    if(say)say.addEventListener("click",e=>{e.stopPropagation();speak(p.phrase)});
    card.classList.remove("thm-flip-mid");
   },160);
  }
  card.addEventListener("click",doFlip);
  card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();doFlip()}});
  const flipNext=document.getElementById("thmFlipNext");
  if(flipNext)flipNext.addEventListener("click",()=>{knIndex++;paintKennenlernenCard()});
  const knNext=document.getElementById("thmKnNext");
  if(knNext)knNext.addEventListener("click",()=>renderKennenlernenSummary());
  if(!isFirst)document.getElementById("thmFlipPrev").addEventListener("click",()=>{knIndex--;paintKennenlernenCard()});
  document.getElementById("thmDirDe").addEventListener("click",()=>{saveCardDir("de");paintKennenlernenCard()});
  document.getElementById("thmDirRu").addEventListener("click",()=>{saveCardDir("ru");paintKennenlernenCard()});
  setBack(`← ${topic.title}`,()=>renderList());
  wireSteps();
 }
 /* Eigener Zwischenschritt nach der letzten Karte: erst die Zusammenfassung aller
    Sätze (jeder als eigene Karte, siehe wordChip/thm-word-card), erst danach der
    bewusste Schritt in den Test - statt die Liste unter der zuletzt angezeigten
    Karte zu verstecken, wo sie neben dem auffälligen Test-Pfeil unterging. */
 function renderKennenlernenSummary(){
  const topic=currentTopic(),phrases=getDayPhrases(topic.id,currentDay);
  app().innerHTML=`${stepsHtml(1)}<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">Tag ${currentDay+1}: Alle Sätze</h2>
    <p class="ddd-meta">${esc(dayTheme(topic.id,currentDay))} · Noch einmal im Überblick, bevor's weitergeht.</p></div>
    ${phrases.map(phraseCardHtml).join("")}
    <button type="button" class="draw" id="thmGoCloze">Weiter zum Text</button>
    <button type="button" class="thm-ghost-btn" id="thmBackToKennenlernen">← Zurück zu den Karten</button>
   </div>`;
  app().querySelectorAll("[data-say]").forEach(b=>b.addEventListener("click",()=>speak(b.dataset.say)));
  document.getElementById("thmGoCloze").addEventListener("click",()=>{currentStep=2;renderStep()});
  document.getElementById("thmBackToKennenlernen").addEventListener("click",()=>paintKennenlernenCard());
  setBack(`← ${topic.title}`,()=>renderList());
  phrases.forEach(ph=>logEncounter(ph.srsId));
  wireSteps();
 }

 /* Schritt 2: kurzer Lückentext mit den Sätzen des Tages - erste aktive Erinnerung
    im Kontext, bevor Abrufen ohne jeden Kontext abfragt. Ungraded im Sinn von "muss
    bestehen" - zeigt nur, was schon sitzt, blockiert nichts. */
 function clozeBlankNorm(s){return (s||"").toLocaleLowerCase("de-DE").replace(/[.!?,;:„""]+/g," ").replace(/\s+/g," ").trim()}
 function renderClozeText(){
  const topic=currentTopic(),entry=(CLOZE_TEXTS[topic.id]||[])[currentDay];
  if(!entry){currentStep=3;renderStep();return}
  /* Der Text mischt Wörter aus allen Haupt-Phrasen des Tages - eine einzelne
     Lücke lässt sich nicht sauber auf eine srsId zurückführen, darum zählt
     dieser Schritt als Begegnung für alle Phrasen des Tages auf einmal. */
  getDayPhrases(topic.id,currentDay).forEach(ph=>logEncounter(ph.srsId));
  const parts=entry.text.split(/\{\{([^}]+)\}\}/g);
  let blankI=0;
  const html=parts.map((part,i)=>{
   if(i%2===0)return esc(part);
   const idx=blankI++;
   return `<input type="text" class="thm-cloze-input" id="thmCloze${idx}" data-answer="${esc(part)}" autocomplete="off" autocapitalize="none" spellcheck="false" size="${Math.max(4,part.length)}">`;
  }).join("");
  const blankCount=blankI;
  app().innerHTML=`${stepsHtml(2)}<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">Tag ${currentDay+1}: Text</h2>
    <p class="ddd-meta">${esc(dayTheme(topic.id,currentDay))} · Füll die Lücken mit den Sätzen von heute.</p></div>
    <p class="thm-cloze-text">${html}</p>
    <p class="ddd-meta" id="thmClozeTranslation" hidden>${esc(entry.ru)}</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
     <button type="button" class="draw" id="thmClozeCheck">Prüfen</button>
     <button type="button" class="thm-ghost-btn" id="thmClozeShowRu">Übersetzung anzeigen</button>
    </div>
    <button type="button" class="draw" id="thmClozeNext" hidden>Weiter zu Abrufen</button>
   </div>`;
  document.getElementById("thmClozeShowRu").addEventListener("click",()=>{document.getElementById("thmClozeTranslation").hidden=false});
  document.getElementById("thmClozeCheck").addEventListener("click",()=>{
   for(let i=0;i<blankCount;i++){
    const input=document.getElementById(`thmCloze${i}`),ok=clozeBlankNorm(input.value)===clozeBlankNorm(input.dataset.answer);
    input.classList.remove("is-right","is-wrong");
    input.classList.add(ok?"is-right":"is-wrong");
    input.disabled=true;
    if(!ok)input.value=input.dataset.answer;
   }
   document.getElementById("thmClozeCheck").hidden=true;
   document.getElementById("thmClozeNext").hidden=false;
  });
  document.getElementById("thmClozeNext").addEventListener("click",()=>{currentStep=3;renderStep()});
  setBack(`← ${topic.title}`,()=>renderList());
  wireSteps();
 }

 function renderAbrufen(){
  isHomeworkMode=false;
  abrufenQueue=shuffleThm(getDayPhrases(currentTopicId,currentDay).map(phrase=>({phrase,srsId:phrase.srsId,attempts:0})));
  abrufenTotal=abrufenQueue.length;abrufenAnswered=false;
  paintAbrufen();
 }
 function paintAbrufen(){
  abrufenAnswered=false;
  const item=abrufenQueue[0],p=item.phrase,done=abrufenTotal-abrufenQueue.length;
  const heading=isHomeworkMode?"Meine Hausaufgabe":`Tag ${currentDay+1}: Abrufen`;
  const themePrefix=isHomeworkMode?"":`${esc(dayTheme(currentTopicId,currentDay))} · `;
  app().innerHTML=`${isHomeworkMode?"":stepsHtml(3)}<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">${heading}</h2>
    <p class="ddd-meta">${themePrefix}${done} von ${abrufenTotal} geschafft – schreib oder sprich den deutschen Satz.</p></div>
    <div class="ddd-stage"><span class="ddd-tile" aria-hidden="true">${esc(p.meaning)}</span></div>
    <div class="ddd-recall">
     <form class="ddd-recall-row" id="thmForm">
      <label for="thmInput" class="sr">Deutscher Satz</label>
      <input id="thmInput" type="text" lang="de" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="120" placeholder="z. B. Wo ist …?">
      <button type="submit" class="draw">Prüfen</button>
     </form>
     ${speechSupported()?'<button type="button" class="ddd-mic" id="thmMic" aria-pressed="false">🎤 Sprechen</button>':""}
     <p class="ddd-meta" id="thmHint" role="status"></p>
     ${isHomeworkMode?"":'<button type="button" class="thm-ghost-btn" id="thmBackToCards">← Zurück zu den Karten</button>'}
    </div>
   </div>`;
  const form=document.getElementById("thmForm"),input=document.getElementById("thmInput"),hint=document.getElementById("thmHint"),mic=document.getElementById("thmMic");
  form.addEventListener("submit",e=>{e.preventDefault();submitAbrufen(input.value)});
  if(mic)mic.addEventListener("click",()=>thmToggleMic(mic,input,hint,text=>submitAbrufen(text)));
  const backToCards=document.getElementById("thmBackToCards");
  if(backToCards)backToCards.addEventListener("click",()=>{currentStep=1;renderStep()});
  input.focus();
  if(isHomeworkMode)setBack("← Alle Themen",()=>{currentTopicId=null;renderTopicChooser()});
  else setBack(`← ${currentTopic().title}`,()=>renderList());
  if(!isHomeworkMode)wireSteps();
 }
 function submitAbrufen(value){
  if(abrufenAnswered)return;
  const item=abrufenQueue[0],p=item.phrase,ok=abrufenMatches(value,p.phrase);
  abrufenAnswered=true;
  thmStopMic();
  document.getElementById("thmInput").disabled=true;
  const mic=document.getElementById("thmMic");if(mic)mic.disabled=true;
  document.querySelector('#thmForm button[type="submit"]').disabled=true;
  srsRecordResult(item.srsId,ok);
  if(ok){
   abrufenQueue.shift();
   const doneAll=abrufenQueue.length===0,nextLabel=doneAll?(isHomeworkMode?"Hausaufgabe abschließen":`Tag ${currentDay+1} abschließen`):"Nächster Satz";
   document.getElementById("thmHint").insertAdjacentHTML("afterend",`<p class="qz-fb"><b>Richtig!</b> ${esc(p.phrase)} – ${esc(p.meaning)}</p><button type="button" class="qz-next" id="thmAbrufenNext">${nextLabel}</button>`);
   document.getElementById("thmAbrufenNext").addEventListener("click",()=>{
    if(doneAll){if(isHomeworkMode){currentTopicId=null;renderTopicChooser()}else completeDay();return}
    paintAbrufen();
   });
  }else{
   abrufenQueue.shift();
   item.attempts=(item.attempts||0)+1;
   if(item.attempts<2){
    abrufenQueue.push(item);
    document.getElementById("thmHint").insertAdjacentHTML("afterend",`<p class="qz-fb"><b>Das war:</b> ${esc(p.phrase)} – ${esc(p.meaning)}</p><button type="button" class="qz-next" id="thmAbrufenNext">Weiter</button>`);
    document.getElementById("thmAbrufenNext").addEventListener("click",()=>paintAbrufen());
   }else{
    const doneAll=abrufenQueue.length===0,deferDays=SRS_INTERVALS[0],deferLabel=doneAll?(isHomeworkMode?"Hausaufgabe abschließen":`Tag ${currentDay+1} abschließen`):`+${deferDays} Tag${deferDays===1?"":"e"}`;
    document.getElementById("thmHint").insertAdjacentHTML("afterend",`
     <p class="qz-fb"><b>Das war:</b> ${esc(p.phrase)} – ${esc(p.meaning)}</p>
     <p class="ddd-meta">Zweimal nicht geklappt – jetzt gleich nochmal versuchen, oder in der Hausaufgabe wieder dran?</p>
     <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button type="button" class="qz-next" id="thmRetryNow">Jetzt nochmal</button>
      <button type="button" class="thm-choice-secondary" id="thmDeferLater">${deferLabel}</button>
     </div>`);
    document.getElementById("thmRetryNow").addEventListener("click",()=>{
     item.attempts=0;
     abrufenQueue.push(item);
     paintAbrufen();
    });
    document.getElementById("thmDeferLater").addEventListener("click",()=>{
     if(doneAll){if(isHomeworkMode){currentTopicId=null;renderTopicChooser()}else completeDay();return}
     paintAbrufen();
    });
   }
  }
 }

 function openFinalRecall(){
  const topic=currentTopic(),allPhrases=topic.days.flat();
  currentDay=-1;
  app().innerHTML=`<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">${esc(topic.title)}: alle ${allPhrases.length} Redewendungen</h2>
    <p class="ddd-meta">Letzter Check vor dem Sprechen – schreib oder sprich alles, was du noch weißt.</p></div>
    <div class="ddd-recall">
     <form class="ddd-recall-row" id="thmFinalForm">
      <label for="thmFinalInput" class="sr">Alle Sätze</label>
      <input id="thmFinalInput" type="text" lang="de" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="1200" placeholder="z. B. Wo ist …?, Mein Koffer ist …">
      <button type="submit" class="draw">Prüfen</button>
     </form>
     ${speechSupported()?'<button type="button" class="ddd-mic" id="thmFinalMic" aria-pressed="false">🎤 Sprechen</button>':""}
    </div>
    <div id="thmFinalResult"></div>
   </div>`;
  const form=document.getElementById("thmFinalForm"),input=document.getElementById("thmFinalInput"),mic=document.getElementById("thmFinalMic");
  form.addEventListener("submit",e=>{e.preventDefault();finishFinalRecall(input.value,allPhrases)});
  if(mic)mic.addEventListener("click",()=>thmToggleMic(mic,input,null,text=>finishFinalRecall(text,allPhrases)));
  input.focus();
  setBack(`← ${topic.title}`,()=>renderList());
 }
 function speakingEndHtml(topic){
  return `<div class="thm-end">
    <h2>Jetzt sprechen</h2>
    <p class="ddd-meta">Erzähl laut (dir selbst oder jemandem) etwas rund um „${esc(topic.title)}". Nimm das Thema mit in die nächste Gesprächsrunde.</p>
    <a class="draw" id="thmToDraw" href="#" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center">Zum Thema ziehen</a>
   </div>`;
 }
 function wireSpeakingEnd(){
  const toDraw=document.getElementById("thmToDraw");
  if(toDraw)toDraw.addEventListener("click",e=>{e.preventDefault();if(window.show)window.show("draw")});
 }
 function finishFinalRecall(value,allPhrases){
  thmStopMic();
  const topic=currentTopic();
  const g=gradeRecall(value,allPhrases);
  const pretest=loadPretest(topic);
  const compareLine=pretest&&!pretest.skipped?`<p class="qz-fb"><b>Vorher: ${pretest.count} von ${pretest.total} · Jetzt: ${g.count} von ${g.total}.</b></p>`:`<p class="qz-fb"><b>${g.count} von ${g.total} erinnert.</b></p>`;
  const missedList=g.missed.length?`<ul class="thm-missed">${g.missed.map(p=>`<li><b>${esc(p.phrase)}</b> – ${esc(p.meaning)}
     ${(p.words||[]).length?`<ul class="thm-chips">${p.words.map(w=>{
      const label=w.article?`${w.article} ${esc(w.text)}`:esc(w.text);
      return `<li class="thm-chip"><span class="thm-chip-txt"><b>${label}</b> – ${esc(w.meaning)}</span>${markBtn(llItemForWord(w,topic))}</li>`;
     }).join("")}</ul>`:""}
    </li>`).join("")}</ul>`:"";
  document.getElementById("thmFinalResult").innerHTML=`
   ${compareLine}
   ${missedList?`<p class="ddd-meta">Nicht erinnert – zum Merken in deine Lernliste speichern:</p>${missedList}`:""}
   ${EXAM_SCRIPTS[topic.id]?`
   <div class="thm-word-card">
    <b>Prüfungsgespräch</b>
    <p class="ddd-meta">Ein kurzes Gespräch zum Thema, bevor's in die Gesprächsrunde geht.</p>
    <button type="button" class="draw" id="thmExamStart">KI-Prüfungsgespräch starten</button>
    <button type="button" class="thm-ghost-btn" id="thmExamSkip">Überspringen</button>
   </div>`:speakingEndHtml(topic)}`;
  document.getElementById("thmFinalForm").querySelectorAll("input,button").forEach(el=>el.disabled=true);
  if(!EXAM_SCRIPTS[topic.id]){wireSpeakingEnd();return}
  const start=document.getElementById("thmExamStart"),skip=document.getElementById("thmExamSkip");
  if(start)start.addEventListener("click",()=>openExam(topic));
  if(skip)skip.addEventListener("click",()=>{
   document.getElementById("thmFinalResult").insertAdjacentHTML("beforeend",speakingEndHtml(topic));
   wireSpeakingEnd();
   start.disabled=true;skip.disabled=true;
  });
 }

 /* ---------- Prüfungsgespräch (Platzhalter, siehe EXAM_SCRIPTS oben) ---------- */
 let examTurn=0,examLog=[];
 function openExam(topic){
  examTurn=0;examLog=[];
  renderExamTurn(topic);
 }
 function renderExamTurn(topic){
  const questions=EXAM_SCRIPTS[topic.id],q=questions[examTurn];
  const history=examLog.map(t=>`
    <div class="thm-word-card"><b>KI:</b> ${esc(t.q)}</div>
    <div class="thm-word-card" style="background:#fff"><b>Du:</b> ${esc(t.a)}</div>`).join("");
  app().innerHTML=`<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">Prüfungsgespräch: ${esc(topic.title)}</h2>
    <p class="ddd-meta">Frage ${examTurn+1} von ${questions.length}. Antworte mit ein paar eigenen Sätzen.</p></div>
    ${history}
    <div class="thm-word-card"><b>KI:</b> ${esc(q)} <button type="button" class="thm-listen" data-say="${esc(q)}" aria-label="Anhören">${ICON_SPEAKER}</button></div>
    <div class="ddd-recall">
     <form class="ddd-recall-row" id="thmExamForm">
      <label for="thmExamInput" class="sr">Deine Antwort</label>
      <input id="thmExamInput" type="text" lang="de" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="400" placeholder="Schreib ein paar Sätze …">
      <button type="submit" class="draw">Weiter</button>
     </form>
     ${speechSupported()?'<button type="button" class="ddd-mic" id="thmExamMic" aria-pressed="false">🎤 Sprechen</button>':""}
     <p class="ddd-meta" id="thmExamError" role="alert"></p>
    </div>
   </div>`;
  app().querySelectorAll("[data-say]").forEach(b=>b.addEventListener("click",()=>speak(b.dataset.say)));
  const form=document.getElementById("thmExamForm"),input=document.getElementById("thmExamInput"),mic=document.getElementById("thmExamMic"),error=document.getElementById("thmExamError");
  form.addEventListener("submit",e=>{e.preventDefault();submitExamTurn(topic,q,input.value,error)});
  if(mic)mic.addEventListener("click",()=>thmToggleMic(mic,input,error,text=>submitExamTurn(topic,q,text,error)));
  input.focus();
  setBack(`← ${topic.title}`,()=>renderList());
 }
 function submitExamTurn(topic,q,value,error){
  const cleaned=(value||"").trim();
  if(cleaned.split(/\s+/).filter(Boolean).length<3){
   if(error)error.textContent='Antworte bitte mit ein paar eigenen Wörtern (nicht nur „ja"/„nein").';
   return;
  }
  thmStopMic();
  examLog.push({q,a:cleaned});
  examTurn++;
  if(examTurn<EXAM_SCRIPTS[topic.id].length){renderExamTurn(topic);return}
  finishExam(topic);
 }
 function finishExam(topic){
  app().innerHTML=`<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">Prüfungsgespräch: ${esc(topic.title)}</h2>
    <p class="ddd-meta">Gespräch geführt 🎉 (Platzhalter – ein echtes KI-Gespräch mit eigenen Rückfragen folgt, sobald ein API-Schlüssel verbunden ist.)</p></div>
    ${examLog.map(t=>`<div class="thm-word-card"><b>KI:</b> ${esc(t.q)}</div><div class="thm-word-card" style="background:#fff"><b>Du:</b> ${esc(t.a)}</div>`).join("")}
    ${speakingEndHtml(topic)}
   </div>`;
  wireSpeakingEnd();
 }

 /* ---------- Frei üben: der gesamte bisherige Wortschatz eines Themas, adaptiv
    nach SRS-Box statt tagesweise in 5er-Blöcken (ihr Wunsch: nicht wieder "5
    fallen rein" wie beim normalen Abrufen, sondern über alle Tage gemischt).
    Aufgabentyp hängt vom Lernstand jedes Wortes ab, nicht am Zufall: Box 0
    "Neu" -> Multiple-Choice (Erkennen), Box 1 "Lernt gerade" -> Lücke im Satz,
    Box 2 "Bekannt" -> Hören -> schreiben, Box 3+ "Sicher" -> Abrufen (freie
    Produktion). Begründung (siehe Chat): Testing-/Generation-Effekt + desirable
    difficulties - schwerere, produktive Aufgaben erst, wenn das Wort schon
    sitzt, nicht von Anfang an überfordern. Jede Antwort läuft weiter über
    srsRecordResult() - kein eigener, paralleler Fortschritt. ---------- */
 const FREI_UEBEN_STUFEN=["Neu","Lernt gerade","Bekannt","Sicher"];
 const FREI_UEBEN_STUFE_CLS=["neu","lernt","bekannt","sicher"];
 const FREI_UEBEN_TYPE_LABELS={mc:"Multiple-choice",cloze:"Lücke im Satz",listen:"Hören → schreiben",recall:"Abrufen"};
 function freiUebenTypForBox(box){
  const b=Math.min(3,box||0);
  return b===0?"mc":b===1?"cloze":b===2?"listen":"recall";
 }
 /* Zielwort zum Blanken: zuerst words[0].text (feste Themen mit Wortaufschlüsselung),
    sonst das letzte Wort ohne Satzzeichen - pragmatische Heuristik statt echtem
    NLP, reicht für kurze Wendungen/Beispielsätze. */
 /* Liefert {target,start,end} - start/end sind exakte Indizes im Originaltext,
    aus den Token-Grenzen von matchAll() selbst, NICHT aus einem zweiten
    indexOf()-Suchlauf. Ein indexOf() auf das reine Zielwort fand sonst z. B.
    "da" am Anfang von "Das ...", statt das eigentliche letzte Wort "da." am
    Satzende - Token-Position ist eindeutig, eine Teilstring-Suche nicht. */
 function freiUebenBlankTarget(text,words){
  const clean=(text||"").trim(),stripPunct=s=>s.replace(/^[„“"'.,!?;:]+|[„“"'.,!?;:]+$/g,"");
  const tokens=[...clean.matchAll(/\S+/g)];
  if(!tokens.length)return{target:clean,start:0,end:clean.length};
  let pick=tokens[tokens.length-1];
  const wantText=(words||[])[0]&&words[0].text;
  if(wantText){
   const want=wantText.toLowerCase(),found=tokens.find(t=>stripPunct(t[0]).toLowerCase()===want);
   if(found)pick=found;
  }
  const start=pick.index,target=stripPunct(pick[0]);
  return{target,start,end:start+target.length};
 }
 function allTopicPhrases(topicId){
  const topic=TOPICS[topicId],out=[];
  topic.days.forEach((_,dayIdx)=>out.push(...getDayPhrases(topicId,dayIdx)));
  return out;
 }
 /* Von renderList() (Überblick vor Tag 1, "ganzer Wortschatz zuerst sichtbar")
    UND renderFreiUebenListe() genutzt - dieselbe Gruppierung nach Wortart an
    beiden Stellen, kein zweites Mal von Hand nachgebaut. */
 function freiUebenListHtml(all){
  const hasTypes=all.some(p=>p.type);
  return hasTypes
   ?[["noun","Substantive"],["verb","Verben"],["adjective","Adjektive"]].map(([type,label])=>{
     const items=all.filter(p=>p.type===type);
     return items.length?`<p class="thm-freiueben-group-label">${label}</p>${items.map(collocationCardHtml).join("")}`:"";
    }).join("")
   :all.map(collocationCardHtml).join("");
 }
 function renderFreiUebenListe(){
  const topic=currentTopic(),all=allTopicPhrases(topic.id);
  app().innerHTML=`<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">${esc(topic.title)}: ${all.length} Wörter kennst du jetzt</h2>
    <p class="ddd-meta">Das ist dein Grundwortschatz zu diesem Thema. Für freies Sprechen helfen eher 100+ – üb sie jetzt gemischt durcheinander, nicht mehr Tag für Tag.</p></div>
    ${freiUebenListHtml(all)}
    <button type="button" class="draw" id="thmFreiUebenStart">Jetzt frei üben</button>
   </div>`;
  app().querySelectorAll("[data-say]").forEach(b=>b.addEventListener("click",()=>speak(b.dataset.say)));
  document.getElementById("thmFreiUebenStart").addEventListener("click",()=>startFreiUeben(all));
  setBack(`← ${topic.title}`,()=>renderList());
 }
 let freiUebenQueue=[],freiUebenTotal=0,freiUebenCorrect=0,freiUebenAnswered=false;
 function startFreiUeben(all){
  freiUebenQueue=shuffleThm(all).slice(0,Math.min(20,all.length));
  freiUebenTotal=freiUebenQueue.length;freiUebenCorrect=0;
  paintFreiUeben();
 }
 function freiUebenDistractors(correct,pool,n){
  return shuffleThm(pool.filter(p=>p.phrase!==correct.phrase)).slice(0,n).map(p=>p.phrase);
 }
 function paintFreiUeben(){
  if(!freiUebenQueue.length){finishFreiUeben();return}
  freiUebenAnswered=false;
  const topic=currentTopic(),ph=freiUebenQueue[0],done=freiUebenTotal-freiUebenQueue.length;
  const data=loadSrs(),box=(data[ph.srsId]&&data[ph.srsId].box)||0,stufeIdx=Math.min(3,box),type=freiUebenTypForBox(box);
  const head=`<div class="mine-head"><h2 class="mine-sec">Frei üben</h2>
    <p class="ddd-meta">Frage ${done+1} von ${freiUebenTotal}</p></div>
    <div class="thm-freiueben-meta">
     <span class="thm-freiueben-stufe thm-freiueben-stufe-${FREI_UEBEN_STUFE_CLS[stufeIdx]}">${FREI_UEBEN_STUFEN[stufeIdx]}</span>
     <span class="ddd-meta">${FREI_UEBEN_TYPE_LABELS[type]}</span>
    </div>`;
  let body;
  if(type==="mc"){
   const pool=allTopicPhrases(topic.id),opts=shuffleThm([ph.phrase,...freiUebenDistractors(ph,pool,2)]);
   body=`<div class="ddd-stage"><span class="ddd-tile" aria-hidden="true">${esc(ph.meaning)}</span></div>
    <div class="thm-mc-opts" id="thmFreiMc">${opts.map(o=>`<button type="button" class="thm-mc-opt" data-opt="${esc(o)}">${esc(o)}</button>`).join("")}</div>
    <p class="ddd-meta" id="thmFreiHint" role="status"></p>`;
  }else if(type==="cloze"){
   const source=ph.phrase,blank=freiUebenBlankTarget(source,ph.words);
   const pre=source.slice(0,blank.start),post=source.slice(blank.end);
   body=`<p class="ddd-meta">${esc(ph.meaning)}</p>
    <p class="thm-cloze-text">${esc(pre)}<input type="text" class="thm-cloze-input" id="thmFreiClozeInput" data-answer="${esc(blank.target)}" autocomplete="off" autocapitalize="none" spellcheck="false" size="${Math.max(4,blank.target.length)}">${esc(post)}</p>
    <button type="button" class="draw" id="thmFreiClozeCheck">Prüfen</button>
    <p class="ddd-meta" id="thmFreiHint" role="status"></p>`;
  }else if(type==="listen"){
   body=`<div style="display:flex;justify-content:center;margin-bottom:12px"><button type="button" class="thm-listen" id="thmFreiPlay" aria-label="Anhören" style="width:56px;height:56px;border-radius:50%">${ICON_SPEAKER}</button></div>
    <p class="ddd-meta">Hinweis: ${esc(ph.meaning)}</p>
    <form class="ddd-recall-row" id="thmFreiListenForm">
     <label for="thmFreiListenInput" class="sr">Was hast du gehört?</label>
     <input id="thmFreiListenInput" type="text" lang="de" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="140" placeholder="Was hast du gehört?">
     <button type="submit" class="draw">Prüfen</button>
    </form>
    <p class="ddd-meta" id="thmFreiHint" role="status"></p>`;
  }else{
   body=`<div class="ddd-stage"><span class="ddd-tile" aria-hidden="true">${esc(ph.meaning)}</span></div>
    <div class="ddd-recall">
     <form class="ddd-recall-row" id="thmFreiRecallForm">
      <label for="thmFreiRecallInput" class="sr">Deutscher Satz</label>
      <input id="thmFreiRecallInput" type="text" lang="de" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="140" placeholder="z. B. Wo ist …?">
      <button type="submit" class="draw">Prüfen</button>
     </form>
     ${speechSupported()?'<button type="button" class="ddd-mic" id="thmFreiMic" aria-pressed="false">🎤 Sprechen</button>':""}
     <p class="ddd-meta" id="thmFreiHint" role="status"></p>
    </div>`;
  }
  app().innerHTML=`<div class="thm-card">${head}${body}</div>`;
  wireFreiUebenAnswer(type,ph);
  setBack(`← ${topic.title}`,()=>renderList());
 }
 function freiUebenNext(ok,ph){
  if(freiUebenAnswered)return;
  freiUebenAnswered=true;
  thmStopMic();
  srsRecordResult(ph.srsId,ok);
  if(ok)freiUebenCorrect++;
  document.querySelectorAll(".thm-card button,.thm-card input").forEach(el=>el.disabled=true);
  freiUebenQueue.shift();
  const nextLabel=freiUebenQueue.length?"Nächste Frage":"Fertig";
  document.getElementById("thmFreiHint").insertAdjacentHTML("afterend",`<p class="qz-fb">${ok?"<b>Richtig!</b>":"<b>Das war:</b>"} ${esc(ph.phrase)} – ${esc(ph.meaning)}</p><button type="button" class="qz-next" id="thmFreiNext">${nextLabel}</button>`);
  document.getElementById("thmFreiNext").addEventListener("click",()=>paintFreiUeben());
 }
 function wireFreiUebenAnswer(type,ph){
  if(type==="mc"){
   document.getElementById("thmFreiMc").querySelectorAll("[data-opt]").forEach(b=>b.addEventListener("click",()=>freiUebenNext(b.dataset.opt===ph.phrase,ph)));
  }else if(type==="cloze"){
   const input=document.getElementById("thmFreiClozeInput");
   document.getElementById("thmFreiClozeCheck").addEventListener("click",()=>freiUebenNext(normalizePhrase(input.value)===normalizePhrase(input.dataset.answer),ph));
   input.focus();
  }else if(type==="listen"){
   const playSrc=ph.phrase;
   document.getElementById("thmFreiPlay").addEventListener("click",()=>speak(playSrc));
   const form=document.getElementById("thmFreiListenForm"),input=document.getElementById("thmFreiListenInput");
   form.addEventListener("submit",e=>{e.preventDefault();freiUebenNext(abrufenMatches(input.value,playSrc),ph)});
   input.focus();
  }else{
   const form=document.getElementById("thmFreiRecallForm"),input=document.getElementById("thmFreiRecallInput"),mic=document.getElementById("thmFreiMic"),hint=document.getElementById("thmFreiHint");
   form.addEventListener("submit",e=>{e.preventDefault();freiUebenNext(abrufenMatches(input.value,ph.phrase),ph)});
   if(mic)mic.addEventListener("click",()=>thmToggleMic(mic,input,hint,text=>freiUebenNext(abrufenMatches(text,ph.phrase),ph)));
   input.focus();
  }
 }
 function finishFreiUeben(){
  const topic=currentTopic();
  app().innerHTML=`<div class="thm-card">
    <div class="mine-head"><h2 class="mine-sec">Frei üben: ${esc(topic.title)}</h2></div>
    <p class="qz-fb"><b>${freiUebenCorrect} von ${freiUebenTotal} richtig.</b></p>
    <button type="button" class="draw" id="thmFreiDone">Zurück zum Thema</button>
   </div>`;
  document.getElementById("thmFreiDone").addEventListener("click",()=>renderList());
  setBack(`← ${topic.title}`,()=>renderList());
 }

 /* Löst eine srsId einer Phrase (nicht "ddd:..." - das liest die Wortschatz-
    Seite direkt aus DDD_WORDS, siehe index.html) zu Text/Übersetzung auf -
    für "Mein Wortschatz". Haupt-Phrasen behalten ihre ursprüngliche id auch
    nach einem Tausch (siehe getDayPhrases), darum hier direkt über TOPICS
    nachschlagen statt über den AKTUELLEN Tages-Stand. */
 function resolveSrsId(srsId){
  if(srsId.indexOf("own:")===0){
   const own=loadOwnPhrases().find(p=>p.id===srsId);
   return own?{text:own.de,meaning:own.ru,topic:"Eigene Wörter",known:!!own.known}:null;
  }
  const parts=srsId.split(":"),topicId=parts[0],dayIdx=+parts[1],slot=parts[2],topic=TOPICS[topicId];
  if(!topic||!topic.days[dayIdx])return null;
  if(/^x/.test(slot)){
   const extra=((EXTRA_PHRASES[topicId]||[])[dayIdx]||[]).find(e=>e.id===srsId);
   return extra?{text:extra.phrase,meaning:extra.meaning,topic:topic.title}:null;
  }
  const ph=topic.days[dayIdx][+slot];
  return ph?{text:ph.phrase,meaning:ph.meaning,topic:topic.title}:null;
 }
 /* Homework-Karte auf dem Üben-Hauptbildschirm (unterhalb der 4 Kategorie-Karten),
    damit Fälliges nicht erst in "Vokabeln" entdeckt werden muss. */
 /* Frühestes zukünftiges nextDue über alle Wörter/Phrasen - für die "nichts
    fällig, aber ..."-Zeile unten, damit die Wiederholung nicht unsichtbar
    bleibt, nur weil heute zufällig nichts ansteht. */
 function nextUpcomingDue(){
  const data=loadSrs(),today=todayStr();
  let soonest=null;
  Object.values(data).forEach(rec=>{
   if(rec.nextDue&&rec.nextDue>today&&(!soonest||rec.nextDue<soonest))soonest=rec.nextDue;
  });
  return soonest;
 }
 function daysUntil(dateStr){
  return Math.round((new Date(dateStr+"T00:00:00")-new Date(todayStr()+"T00:00:00"))/86400000);
 }
 /* Vorher war dieser Slot leer, sobald nichts fällig war - dadurch war für die
    Person nie sichtbar, DASS es überhaupt eine Wiederholung nach Tagen gibt,
    solange sie noch nie fällig war. Jetzt zeigt er auch den "erledigt"-Zustand
    mit der nächsten Fälligkeit, sobald mindestens eine Phrase geübt wurde. */
 function paintUebenHomeworkSlot(){
  const slot=document.getElementById("uebenHomeworkSlot");
  if(!slot)return;
  const due=srsDueItems(),hasAny=Object.keys(loadSrs()).length>0;
  if(due.length){
   slot.innerHTML=`<button type="button" class="thm-day thm-homework-card" id="uebenHomeworkBtn">
      <span class="thm-day-dot">${due.length}</span>
      <span class="v-txt"><span class="v-title">Meine Hausaufgabe</span><span class="v-src">${due.length} ${due.length===1?"Satz":"Sätze"} heute zu wiederholen</span></span>
     </button>`;
   const btn=document.getElementById("uebenHomeworkBtn");
   if(btn)btn.addEventListener("click",()=>{
    document.getElementById("uebenGroups").hidden=true;
    slot.hidden=true;
    document.getElementById("themenBlock").hidden=false;
    currentTopicId=null;
    renderHomework();
   });
  } else if(hasAny){
   const soonest=nextUpcomingDue(),inDays=soonest?daysUntil(soonest):null;
   slot.innerHTML=`<div class="thm-day thm-homework-card is-done">
      <span class="thm-day-dot">✓</span>
      <span class="v-txt"><span class="v-title">Meine Hausaufgabe</span><span class="v-src">Heute nichts fällig${inDays!=null?` – nächste Wiederholung in ${inDays} Tag${inDays===1?"":"en"}`:""}</span></span>
     </div>`;
  } else {
   slot.innerHTML="";
  }
 }
 async function init(){
  const catBtn=document.querySelector('.ueben-cat[data-cat="vokabeln"]'),back=document.getElementById("themenBack"),block=document.getElementById("themenBlock"),groups=document.getElementById("uebenGroups"),homework=document.getElementById("uebenHomeworkSlot");
  if(!catBtn||!block)return;
  THM_UNLOCKED=await checkAdminUnlock();
  if(!THM_UNLOCKED)return;
  catBtn.addEventListener("click",()=>{
   currentTopicId=null;
   renderTopicChooser();
  });
  back.addEventListener("click",()=>{
   if(currentTopicId){currentTopicId=null;renderTopicChooser();return}
   block.hidden=true;if(groups)groups.hidden=false;if(homework)homework.hidden=false;
  });
  paintUebenHomeworkSlot();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
