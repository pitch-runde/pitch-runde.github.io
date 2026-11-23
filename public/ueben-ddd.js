const DDD_WORDS=[
['Tisch','der','стол'],
['Stuhl','der','стул'],
['Termin','der','встреча, запись на приём'],
['Arzt','der','врач'],
['Bahnhof','der','вокзал'],
['Schlüssel','der','ключ'],
['Apfel','der','яблоко'],
['Kaffee','der','кофе'],
['Kuchen','der','пирог'],
['Garten','der','сад'],
['Brief','der','письмо'],
['Vertrag','der','договор'],
['Schmetterling','der','бабочка'],
['Lehrling','der','ученик на производстве'],
['Liebling','der','любимец'],
['Schrank','der','шкаф'],
['Kühlschrank','der','холодильник'],
['Balkon','der','балкон'],
['Nachbar','der','сосед'],
['Vermieter','der','арендодатель'],
['Müll','der','мусор'],
['Tee','der','чай'],
['Saft','der','сок'],
['Käse','der','сыр'],
['Salat','der','салат'],
['Löffel','der','ложка'],
['Hunger','der','голод'],
['Bus','der','автобус'],
['Zug','der','поезд'],
['Weg','der','путь, дорога'],
['Platz','der','площадь, место'],
['Flughafen','der','аэропорт'],
['Supermarkt','der','супермаркет'],
['Ausweis','der','удостоверение личности'],
['Pass','der','паспорт'],
['Antrag','der','заявление'],
['Chef','der','начальник'],
['Kollege','der','коллега'],
['Beruf','der','профессия'],
['Urlaub','der','отпуск'],
['Kunde','der','клиент'],
['Kopf','der','голова'],
['Bauch','der','живот'],
['Fuß','der','ступня, нога'],
['Zahn','der','зуб'],
['Husten','der','кашель'],
['Schmerz','der','боль'],
['Tag','der','день'],
['Morgen','der','утро'],
['Abend','der','вечер'],
['Monat','der','месяц'],
['Geburtstag','der','день рождения'],
['Mann','der','мужчина'],
['Freund','der','друг'],
['Vater','der','отец'],
['Mensch','der','человек'],
['Spaß','der','удовольствие, веселье'],
['Preis','der','цена'],
['Einkauf','der','покупка'],
['Regen','der','дождь'],
['Schnee','der','снег'],
['Fehler','der','ошибка'],
['Name','der','имя'],
['Grund','der','причина'],
['Frühling','der','весна'],
['Flasche','die','бутылка'],
['Tür','die','дверь'],
['Straße','die','улица'],
['Frage','die','вопрос'],
['Antwort','die','ответ'],
['Zeit','die','время'],
['Arbeit','die','работа'],
['Wohnung','die','квартира'],
['Rechnung','die','счёт'],
['Prüfung','die','экзамен'],
['Gesundheit','die','здоровье'],
['Freiheit','die','свобода'],
['Möglichkeit','die','возможность'],
['Freundlichkeit','die','дружелюбие'],
['Freundschaft','die','дружба'],
['Küche','die','кухня'],
['Heizung','die','отопление'],
['Miete','die','арендная плата'],
['Milch','die','молоко'],
['Suppe','die','суп'],
['Wurst','die','колбаса'],
['Tasse','die','чашка'],
['Stadt','die','город'],
['Haltestelle','die','остановка'],
['Bahn','die','поезд, железная дорога'],
['Apotheke','die','аптека'],
['Bank','die','банк'],
['Richtung','die','направление'],
['Verspätung','die','опоздание'],
['Anmeldung','die','регистрация'],
['Versicherung','die','страховка'],
['Unterschrift','die','подпись'],
['Bewerbung','die','заявка на работу'],
['Firma','die','фирма'],
['Pause','die','перерыв'],
['Aufgabe','die','задача'],
['Erfahrung','die','опыт'],
['Meinung','die','мнение'],
['Hand','die','рука, кисть'],
['Krankheit','die','болезнь'],
['Erkältung','die','простуда'],
['Praxis','die','врачебный кабинет'],
['Woche','die','неделя'],
['Stunde','die','час'],
['Nacht','die','ночь'],
['Uhr','die','часы'],
['Frau','die','женщина'],
['Mutter','die','мать'],
['Familie','die','семья'],
['Freundin','die','подруга'],
['Mannschaft','die','команда'],
['Angst','die','страх'],
['Freude','die','радость'],
['Liebe','die','любовь'],
['Laune','die','настроение'],
['Sicherheit','die','безопасность'],
['Gelegenheit','die','случай, возможность'],
['Schwierigkeit','die','трудность'],
['Kleidung','die','одежда'],
['Kasse','die','касса'],
['Idee','die','идея'],
['Adresse','die','адрес'],
['Sprache','die','язык'],
['Entschuldigung','die','извинение'],
['Einladung','die','приглашение'],
['Buch','das','книга'],
['Haus','das','дом'],
['Kind','das','ребёнок'],
['Auto','das','автомобиль'],
['Fenster','das','окно'],
['Wasser','das','вода'],
['Brot','das','хлеб'],
['Zimmer','das','комната'],
['Gespräch','das','разговор'],
['Formular','das','бланк'],
['Mädchen','das','девочка'],
['Brötchen','das','булочка'],
['Häuschen','das','домик'],
['Büchlein','das','книжечка'],
['Tischlein','das','столик'],
['Bett','das','кровать'],
['Bad','das','ванная'],
['Sofa','das','диван'],
['Licht','das','свет'],
['Handy','das','мобильный телефон'],
['Geschirr','das','посуда'],
['Ei','das','яйцо'],
['Fleisch','das','мясо'],
['Gemüse','das','овощи'],
['Obst','das','фрукты'],
['Glas','das','стакан, стекло'],
['Messer','das','нож'],
['Frühstück','das','завтрак'],
['Mittagessen','das','обед'],
['Essen','das','еда'],
['Fahrrad','das','велосипед'],
['Ticket','das','билет'],
['Taxi','das','такси'],
['Flugzeug','das','самолёт'],
['Geschäft','das','магазин, дело'],
['Restaurant','das','ресторан'],
['Hotel','das','гостиница'],
['Krankenhaus','das','больница'],
['Kino','das','кино'],
['Büro','das','офис'],
['Dokument','das','документ'],
['Konto','das','банковский счёт'],
['Geld','das','деньги'],
['Problem','das','проблема'],
['Projekt','das','проект'],
['Treffen','das','встреча'],
['Angebot','das','предложение'],
['Rezept','das','рецепт'],
['Medikament','das','лекарство'],
['Auge','das','глаз'],
['Herz','das','сердце'],
['Fieber','das','температура, жар'],
['Jahr','das','год'],
['Wochenende','das','выходные'],
['Ende','das','конец'],
['Baby','das','младенец'],
['Gefühl','das','чувство'],
['Glück','das','счастье, удача'],
['Leben','das','жизнь'],
['Wetter','das','погода'],
['Land','das','страна'],
['Wort','das','слово'],
['Spiel','das','игра'],
['Würstchen','das','сосиска'],
['Plätzchen','das','печенье']
];
/* Üben: Der, die oder das? — eigenständiges Quiz, nutzt die .qz-*-Styles der Haupt-App mit.
   UEBEN_UNLOCKED ist der Platzhalter für den echten Bezahlstatus (noch nicht angebunden). */
(function(){
 const UEBEN_UNLOCKED=true;
 const ROUND_SIZE=10;
 const ROOMS=["der","die","das"];
 function shuffleDdd(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

 /* ---------- Gruppen nach Endungs-Regel: nicht jedes Wort hat eine zuverlässige
    Regel (bei diesen 195 Alltagswörtern sind es nur ~44 von 195 - der Rest ist
    "einfach auswendig lernen", und das bleibt ehrlich auch so im UI). Reihenfolge
    ist bewusst: spezifischere Endungen vor der generischen "-er". ---------- */
 const GENDER_RULES=[
  {suffix:"chen",gender:"das",label:"-chen",hint:"Verkleinerungsform, fast immer das"},
  {suffix:"lein",gender:"das",label:"-lein",hint:"Verkleinerungsform, fast immer das"},
  {suffix:"ment",gender:"das",label:"-ment",hint:"meist das"},
  {suffix:"um",gender:"das",label:"-um",hint:"meist das"},
  {suffix:"schaft",gender:"die",label:"-schaft",hint:"immer die"},
  {suffix:"ung",gender:"die",label:"-ung",hint:"immer die"},
  {suffix:"heit",gender:"die",label:"-heit",hint:"immer die"},
  {suffix:"keit",gender:"die",label:"-keit",hint:"immer die"},
  {suffix:"tion",gender:"die",label:"-tion",hint:"immer die"},
  {suffix:"sion",gender:"die",label:"-sion",hint:"immer die"},
  {suffix:"ie",gender:"die",label:"-ie",hint:"meist die"},
  {suffix:"ei",gender:"die",label:"-ei",hint:"meist die"},
  {suffix:"in",gender:"die",label:"-in",hint:"weibliche Person, immer die"},
  {suffix:"ismus",gender:"der",label:"-ismus",hint:"immer der"},
  {suffix:"ling",gender:"der",label:"-ling",hint:"fast immer der"},
  {suffix:"or",gender:"der",label:"-or",hint:"meist der"},
  {suffix:"er",gender:"der",label:"-er",hint:"Person oder Gerät, meist der"}
 ];
 function classifyGender(word,article){
  const w=word.toLowerCase();
  for(const r of GENDER_RULES)if(w.endsWith(r.suffix)&&article===r.gender)return r;
  return null;
 }
 function buildGroups(){
  const groups={},ungrouped=[];
  DDD_WORDS.forEach(entry=>{
   const rule=classifyGender(entry[0],entry[1]);
   if(rule){(groups[rule.label]=groups[rule.label]||{rule,words:[]}).words.push(entry)}
   else ungrouped.push(entry);
  });
  return{groups:Object.values(groups).sort((a,b)=>b.words.length-a.words.length),ungrouped};
 }
 const GENDER_GROUPS=buildGroups();

 let deck=[],k=0,ok=0,answered=false,mode="drag",currentPool=DDD_WORDS,currentPoolLabel="";
 let pointerId=null,ghost=null,recognition=null;
 function buildDeck(pool){
  currentPool=pool||currentPool;
  deck=shuffleDdd(currentPool).slice(0,Math.min(ROUND_SIZE,currentPool.length));k=0;ok=0;
 }
 function speechSupported(){return typeof window!=="undefined"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}
 function setModesDisabled(v){const a=$("dddModeDrag"),b=$("dddModeRecall");if(a)a.disabled=v;if(b)b.disabled=v}
 function paint(){
  answered=false;
  setModesDisabled(false);
  if(k>=deck.length){
   setModesDisabled(true);
   const n=deck.length,msg=ok===n?"Perfekt – die Artikel sitzen.":ok>=n*0.7?"Sehr gut. Schau dir die Fehler noch mal an.":"Übung macht den Meister. Noch eine Runde?";
   $("dddQuiz").innerHTML=`<p class="qz-end">${ok} von ${n} richtig</p><p class="qz-end-sub">${msg}</p><button type="button" class="qz-next" data-ddd="again">Nochmal</button>`;
   return;
  }
  const [word]=deck[k];
  const top=`<div class="qz-top"><span class="qz-n">Frage ${k+1} von ${deck.length}</span><span class="qz-bar"><i style="width:${k/deck.length*100}%"></i></span></div>`
   +(currentPoolLabel?`<p class="ddd-meta">${esc(currentPoolLabel)}</p>`:"");
  if(mode==="recall"){
   $("dddQuiz").innerHTML=top+`
    <div class="ddd-stage"><span class="ddd-tile" aria-hidden="true">${esc(word)}</span></div>
    <div class="ddd-recall">
     <p class="ddd-meta">Schreib oder sprich Artikel und Wort zusammen, z. B. „der Fehler".</p>
     <form class="ddd-recall-row" id="dddRecallForm">
      <label for="dddRecallInput" class="sr">Artikel und Wort</label>
      <input id="dddRecallInput" type="text" lang="de" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="40" placeholder="z. B. der Fehler">
      <button type="submit" class="draw">Prüfen</button>
     </form>
     ${speechSupported()?'<button type="button" class="ddd-mic" id="dddMic" aria-pressed="false">🎤 Artikel und Wort sprechen</button>':'<p class="ddd-meta">Sprechen geht in diesem Browser nicht. Schreib Artikel und Wort einfach.</p>'}
     <p class="ddd-meta" id="dddRecallHint" role="status"></p>
    </div>`;
   wireRecall();
  } else {
   $("dddQuiz").innerHTML=top+`
    <div class="ddd-stage"><button type="button" class="ddd-tile" id="dddTile">${esc(word)}</button></div>
    <div class="ddd-rooms" role="group" aria-label="Zieh das Wort auf seinen Artikel oder tipp den Artikel an">
     ${ROOMS.map(r=>`<button type="button" class="ddd-room" data-room="${r}">${r}</button>`).join("")}
    </div>`;
   wireDrag();
  }
 }
 function roomAt(x,y){const el=document.elementFromPoint(x,y);return el&&el.closest(".ddd-room")}
 function clearGhost(){if(ghost){ghost.remove();ghost=null}pointerId=null}
 function wireDrag(){
  const tile=$("dddTile");
  if(!tile)return;
  tile.addEventListener("pointerdown",e=>{
   if(e.button!==0||answered)return;
   pointerId=e.pointerId;
   try{tile.setPointerCapture(pointerId)}catch(_){/* ignore */}
   tile.classList.add("is-dragging");
   ghost=tile.cloneNode(true);
   ghost.removeAttribute("id");
   ghost.className="ddd-ghost";
   ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";
   document.body.appendChild(ghost);
  });
  tile.addEventListener("pointermove",e=>{
   if(pointerId!==e.pointerId||!ghost)return;
   ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";
   const room=roomAt(e.clientX,e.clientY);
   $("dddQuiz").querySelectorAll(".ddd-room").forEach(r=>r.classList.toggle("is-over",r===room));
  });
  function drop(e){
   if(pointerId!==e.pointerId)return;
   const room=roomAt(e.clientX,e.clientY);
   clearGhost();
   tile.classList.remove("is-dragging");
   $("dddQuiz").querySelectorAll(".ddd-room").forEach(r=>r.classList.remove("is-over"));
   if(room)answer(room.dataset.room);
  }
  tile.addEventListener("pointerup",drop);
  tile.addEventListener("pointercancel",()=>{clearGhost();tile.classList.remove("is-dragging")});
  $("dddQuiz").querySelectorAll(".ddd-room").forEach(r=>r.addEventListener("click",()=>{if(!answered)answer(r.dataset.room)}));
 }
 function normalizeAnswer(value,word){
  const v=(value||"").trim().toLocaleLowerCase("de-DE").replace(/[.!?,;:]+$/u,"").trim();
  const parts=v.split(/\s+/).filter(Boolean);
  if(parts.length<2)return{article:null,reason:"short"};
  const article=parts[0],rest=parts.slice(1).join(" ");
  if(!ROOMS.includes(article))return{article:null,reason:"short"};
  if(rest!==word.toLocaleLowerCase("de-DE"))return{article:null,reason:"word"};
  return{article,reason:null};
 }
 function submitRecall(value){
  if(answered)return;
  const [word]=deck[k];
  const{article,reason}=normalizeAnswer(value,word),hint=$("dddRecallHint");
  if(!article){
   if(hint)hint.textContent=reason==="word"?`Fast – schreib das Wort genauso wie oben: „${esc(word)}".`:`Schreib oder sag Artikel und Wort zusammen, z. B. „der Fehler".`;
   return;
  }
  if(hint)hint.textContent="";
  answer(article);
 }
 function stopMic(mic){
  mic=mic||$("dddMic");
  if(recognition){const r=recognition;recognition=null;r.onresult=null;r.onerror=null;r.onend=null;try{r.stop()}catch(_){/* already stopped */}}
  if(mic){mic.setAttribute("aria-pressed","false");mic.textContent="🎤 Artikel und Wort sprechen"}
 }
 function toggleMic(mic,input,hint){
  if(recognition){stopMic(mic);return}
  const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
  let instance;
  try{instance=new Ctor()}catch(_){if(hint)hint.textContent="Spracherkennung ist gerade nicht verfügbar. Du kannst tippen.";return}
  recognition=instance;
  instance.lang="de-DE";instance.continuous=false;instance.interimResults=false;
  mic.setAttribute("aria-pressed","true");mic.textContent="⏹ Aufnahme abbrechen";
  if(hint)hint.textContent="Ich höre zu …";
  instance.onresult=e=>{const text=Array.from(e.results).map(r=>r[0].transcript).join(" ");input.value=text;stopMic(mic);submitRecall(text)};
  instance.onerror=e=>{
   stopMic(mic);
   const messages={"not-allowed":"Das Mikrofon ist nicht freigegeben. Erlaube den Zugriff oder tippe deine Antwort.","audio-capture":"Kein Mikrofon gefunden. Du kannst deine Antwort tippen.","no-speech":"Nichts gehört. Versuch es noch einmal oder tippe deine Antwort.",network:"Die Spracherkennung braucht eine Verbindung. Versuch es erneut oder tippe deine Antwort."};
   if(hint&&e.error!=="aborted")hint.textContent=messages[e.error]||"Spracherkennung fehlgeschlagen. Du kannst deine Antwort tippen.";
  };
  instance.onend=()=>stopMic(mic);
  try{instance.start()}catch(_){stopMic(mic);if(hint)hint.textContent="Das Mikrofon konnte nicht gestartet werden."}
 }
 function wireRecall(){
  const form=$("dddRecallForm"),input=$("dddRecallInput"),hint=$("dddRecallHint"),mic=$("dddMic");
  if(form)form.addEventListener("submit",e=>{e.preventDefault();submitRecall(input.value)});
  if(mic)mic.addEventListener("click",()=>toggleMic(mic,input,hint));
  if(input)input.focus();
 }
 function answer(room){
  if(answered)return;
  answered=true;
  setModesDisabled(true);
  stopMic();
  const [word,right,meaning]=deck[k],good=room===right;
  if(good)ok++;
  if(mode==="drag"){
   $("dddTile").disabled=true;
   $("dddQuiz").querySelectorAll(".ddd-room").forEach(r=>{r.disabled=true;if(r.dataset.room===right)r.classList.add("ok");else if(r.dataset.room===room)r.classList.add("no");else r.classList.add("dim")});
  } else {
   const input=$("dddRecallInput"),mic=$("dddMic"),submitBtn=$("dddRecallForm")?.querySelector('button[type="submit"]');
   if(input)input.disabled=true;
   if(submitBtn)submitBtn.disabled=true;
   if(mic)mic.disabled=true;
  }
  const last=k===deck.length-1;
  $("dddQuiz").insertAdjacentHTML("beforeend",`<p class="qz-fb"><b>${good?"Richtig!":"Nicht ganz."}</b> ${esc(right)} ${esc(word)} – ${esc(meaning)}</p><button type="button" class="qz-next" data-ddd="next">${last?"Ergebnis zeigen":"Weiter"}</button>`);
 }
 function setMode(next){
  if(mode===next||answered&&k<deck.length)return;
  mode=next;
  $("dddModeDrag").setAttribute("aria-pressed",mode==="drag"?"true":"false");
  $("dddModeRecall").setAttribute("aria-pressed",mode==="recall"?"true":"false");
  if(deck.length)paint();
 }
 function startPool(pool,label){
  currentPoolLabel=label||"";
  buildDeck(pool);
  $("dddQuizBlock").hidden=false;
  paint();
  $("dddQuizBlock").scrollIntoView({block:"nearest"});
 }
 /* Erster Schritt: nach Regel üben (die ~44 Wörter mit zuverlässiger Endungs-Regel,
    gruppiert und mit der Regel erklärt) oder einfach alle 195 Wörter zufällig -
    ehrlich getrennt, weil die meisten Alltagswörter keine Regel haben. */
 function renderGroupChooser(){
  $("dddQuizBlock").hidden=false;
  const groupRows=GENDER_GROUPS.groups.map(g=>`<button type="button" class="thm-day" data-pool="${esc(g.rule.label)}">
    <span class="thm-day-dot">${g.words.length}</span>
    <span class="v-txt"><span class="v-title">Wörter auf „${esc(g.rule.label)}"</span><span class="v-src">${esc(g.rule.gender)} – ${esc(g.rule.hint)}</span></span>
   </button>`).join("");
  $("dddQuiz").innerHTML=`
   <button type="button" class="thm-day" data-pool="all">
    <span class="thm-day-dot">${DDD_WORDS.length}</span>
    <span class="v-txt"><span class="v-title">Alle Wörter (zufällig)</span><span class="v-src">Gemischt, ohne Gruppen</span></span>
   </button>
   <p class="ddd-meta" style="margin-top:16px">Nach Regel üben – nur Wörter, bei denen die Endung den Artikel verrät:</p>
   ${groupRows}
  `;
  $("dddQuiz").querySelectorAll("[data-pool]").forEach(b=>b.addEventListener("click",()=>{
   const key=b.dataset.pool;
   if(key==="all"){startPool(DDD_WORDS,"");return}
   const g=GENDER_GROUPS.groups.find(g=>g.rule.label===key);
   if(g)startPool(g.words,`Regel: Wörter auf „${g.rule.label}" sind ${g.rule.hint}.`);
  }));
  $("dddQuizBlock").scrollIntoView({block:"nearest"});
 }
 function init(){
  if(!UEBEN_UNLOCKED)return;
  $("dddStart").addEventListener("click",renderGroupChooser);
  $("dddModeDrag").addEventListener("click",()=>setMode("drag"));
  $("dddModeRecall").addEventListener("click",()=>setMode("recall"));
  $("dddQuiz").addEventListener("click",e=>{
   const b=e.target.closest("button[data-ddd]");if(!b)return;
   if(b.dataset.ddd==="again"){startPool(currentPool,currentPoolLabel);return}
   if(b.dataset.ddd==="next"){k++;paint();return}
  });
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
