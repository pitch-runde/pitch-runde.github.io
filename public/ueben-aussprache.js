/* Aussprache: Zungenbrecher mit zwei getrennten Begegnungs-Zählern (Verstehen/
   Aussprechen, siehe logModality in themen-woerter.js) - Forschung (Nation;
   Waring & Takaki) nennt unterschiedliche Ziel-Zahlen für reines Verstehen
   (~8-12) und aktive Produktion (~16), das wird hier sichtbar statt in einem
   einzigen Zähler verschmolzen. Admin-Gate wie die anderen Wort-Übungen
   (window.PR_SRS kommt aus themen-woerter.js). Speist (noch) NICHT "Meine
   Hausaufgabe" - bewusste Abgrenzung, siehe DESIGN-NOTES.md. */
(function(){
 const LISTEN_TARGET=12,SPEAK_TARGET=16;
 /* Bekannte deutsche Zungenbrecher, je einer für einen typischen Laut, der
    Lernenden oft schwerfällt - Tipp ist allgemeine Phonetik zu diesem Laut,
    keine Diagnose einer einzelnen Aufnahme (das könnte die Spracherkennung
    im Browser gar nicht leisten, siehe unten). */
 const ZUNGENBRECHER=[
  {id:"fischers-fritz",text:"Fischers Fritz fischt frische Fische",topic:"ch-Laut",tip:"Der „sch\"-Laut: Lippen rund nach vorn stülpen, Zunge in der Mitte des Mundes - nicht so weit hinten wie beim russischen „ш\"."},
  {id:"zwetschgenzweige",text:"Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben",topic:"zw/schw-Laut",tip:"„zw\" ist ein einziger verschmolzener Klang („t-s-w\"), nicht „z\" und „w\" getrennt sprechen."},
  {id:"blaukraut",text:"Blaukraut bleibt Blaukraut und Brautkleid bleibt Brautkleid",topic:"bl/br-Laut",tip:"Die Lippen für „b\" kurz ganz schließen, bevor „l\" bzw. „r\" folgt - sonst verschwimmen die Wörter ineinander."},
  {id:"postkutscher",text:"Der Cottbuser Postkutscher putzt den Cottbuser Postkutschkasten",topic:"tsch-Laut",tip:"„tsch\" ist EIN Laut (wie englisch „ch\" in „chip\"), nicht „t\" und „sch\" getrennt aussprechen."},
  {id:"ulm",text:"In Ulm, um Ulm und um Ulm herum",topic:"kurzes u",tip:"Das „u\" in „Ulm\" ist kurz und geschlossen - nicht gedehnt wie im englischen „oo\"."},
  {id:"ameisen",text:"Acht alte Ameisen aßen am Abend Ananas",topic:"a-Laut",tip:"Alle „a\" gleich offen und kurz halten, nicht zwischendurch heller oder dunkler werden lassen."}
 ];
 function srsId(tw){return `zb:${tw.id}`}
 function norm(s){return (s||"").toLocaleLowerCase("de-DE").replace(/[.!?,;:„""]+/g,"").replace(/ß/g,"ss").replace(/\s+/g," ").trim()}
 /* Grobe Wort-Überlappung statt exaktem Vergleich - Zungenbrecher werden auch
    bei richtiger Aussprache oft nur teilweise erkannt. KEINE Aussage über
    EINZELNE Laute (siehe Kommentar oben), nur "hat insgesamt gepasst". */
 function similarity(target,heard){
  const wTarget=norm(target).split(" ").filter(Boolean),wHeard=new Set(norm(heard).split(" ").filter(Boolean));
  if(!wTarget.length)return 0;
  let hit=0;wTarget.forEach(w=>{if(wHeard.has(w))hit++});
  return hit/wTarget.length;
 }
 function speechSupported(){return typeof window!=="undefined"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}
 function records(){return window.PR_SRS&&window.PR_SRS.allRecords?window.PR_SRS.allRecords():{}}
 function recFor(tw){return records()[srsId(tw)]||{}}
 function barHtml(label,icon,n,target){
  const pct=Math.max(2,Math.min(100,Math.round(n/target*100)));
  return `<div class="ap-row"><span class="ap-label">${icon} ${label}</span><span class="ddd-chart-track"><span class="ddd-chart-bar" style="width:${pct}%"></span></span><span class="ap-n">${n} / ${target}</span></div>`;
 }
 let current=null,attempt=1,recognition=null;
 function renderList(){
  const list=$("apList");if(!list)return;
  list.innerHTML=ZUNGENBRECHER.map(tw=>{
   const rec=recFor(tw);
   return `<button type="button" class="thm-day" data-tw="${tw.id}">
     <span class="thm-day-dot">${rec.seenSpeak||0}</span>
     <span class="v-txt"><span class="v-title">${esc(tw.text)}</span><span class="v-src">${esc(tw.topic)}</span></span>
    </button>`;
  }).join("");
  list.querySelectorAll("[data-tw]").forEach(b=>b.addEventListener("click",()=>openDetail(b.dataset.tw)));
 }
 function openDetail(id){
  current=ZUNGENBRECHER.find(t=>t.id===id);if(!current)return;
  attempt=1;
  if(window.PR_SRS&&window.PR_SRS.logModality)window.PR_SRS.logModality(srsId(current),"listen");
  $("apList").hidden=true;
  paintDetail();
 }
 function backToList(){
  current=null;
  if(recognition){try{recognition.stop()}catch(_){/* bereits beendet */}recognition=null}
  $("apBody").innerHTML="";
  $("apList").hidden=false;
  renderList();
 }
 function paintDetail(){
  const rec=recFor(current);
  $("apBody").innerHTML=`
   <button type="button" class="thm-ghost-btn" id="apBack">← Alle Zungenbrecher</button>
   <div class="thm-card">
    <p class="ddd-meta">Zungenbrecher · ${esc(current.topic)}</p>
    <h3 class="mine-sec" style="font-size:20px">${esc(current.text)}</h3>
    ${barHtml("Verstehen","👂",rec.seenListen||0,LISTEN_TARGET)}
    ${barHtml("Aussprechen","🎤",rec.seenSpeak||0,SPEAK_TARGET)}
    <p class="ddd-meta ap-tip">${esc(current.tip)}</p>
    ${speechSupported()?`<button type="button" class="draw" id="apGo">🎤 Jetzt aussprechen</button>`:`<p class="ddd-meta">Spracherkennung geht in diesem Browser nicht - am besten in Chrome öffnen.</p>`}
    <div id="apResult"></div>
   </div>`;
  $("apBack").addEventListener("click",backToList);
  const go=$("apGo");
  if(go)go.addEventListener("click",startAttempt);
 }
 function startAttempt(){
  const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition,go=$("apGo");
  let instance;
  try{instance=new Ctor()}catch(_){return}
  recognition=instance;
  instance.lang="de-DE";instance.continuous=false;instance.interimResults=false;
  if(go){go.disabled=true;go.textContent="🎤 Ich höre zu …"}
  instance.onresult=e=>finishAttempt(Array.from(e.results).map(r=>r[0].transcript).join(" "));
  instance.onerror=()=>{recognition=null;if(go){go.disabled=false;go.textContent="🎤 Jetzt aussprechen"}};
  instance.onend=()=>{recognition=null};
  try{instance.start()}catch(_){recognition=null;if(go){go.disabled=false;go.textContent="🎤 Jetzt aussprechen"}}
 }
 /* Bewusst ehrlich begrenzt: Web Speech API liefert nur eine Text-Vermutung,
    keine Laut-für-Laut-Analyse - "ok" heißt hier "insgesamt erkannt", nicht
    "Aussprache war phonetisch korrekt". Siehe Chat: echte Aussprache-Bewertung
    bräuchte einen bezahlten API wie Azure Pronunciation Assessment. */
 function finishAttempt(heard){
  const ratio=similarity(current.text,heard),ok=ratio>=0.6;
  if(window.PR_SRS&&window.PR_SRS.logModality)window.PR_SRS.logModality(srsId(current),"speak",ok);
  const go=$("apGo");if(go){go.disabled=false;go.textContent="🎤 Jetzt aussprechen"}
  const rec=recFor(current),canRetry=attempt<3;
  $("apResult").innerHTML=`
   <p class="ddd-meta" style="margin-top:16px">Nach der Aufnahme · Versuch ${attempt} von 3</p>
   <p class="qz-fb"><b>${ok?"Klang gut!":"Noch nicht ganz."}</b> ${esc(current.text)}</p>
   <p class="ddd-meta">${esc(current.tip)}</p>
   ${barHtml("Aussprechen","🎤",rec.seenSpeak||0,SPEAK_TARGET)}
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
    ${canRetry?`<button type="button" class="thm-ghost-btn" id="apAgain">Nochmal</button>`:""}
    <button type="button" class="draw" id="apNext">${canRetry?"Weiter":"Fertig"}</button>
   </div>`;
  const again=$("apAgain");
  if(again)again.addEventListener("click",()=>{attempt++;$("apResult").innerHTML=""});
  $("apNext").addEventListener("click",backToList);
 }
 async function init(){
  const root=document.getElementById("apRoot");
  if(!root)return;
  const unlocked=window.PR_SRS&&typeof window.PR_SRS.isAdminUnlocked==="function"?await window.PR_SRS.isAdminUnlocked():false;
  if(!unlocked)return;
  root.innerHTML=`<p class="ddd-meta">Zungenbrecher - für jeden ein typischer deutscher Laut, den man damit trainiert. „Verstehen" zählt, wie oft du ihn dir angesehen/angehört hast, „Aussprechen" deine eigenen Sprechversuche.</p>
   <div class="thm-days" id="apList"></div>
   <div id="apBody"></div>`;
  renderList();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
