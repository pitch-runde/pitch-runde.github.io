/* Argumentieren: Zyklus aus Frage -> Gerüst -> eigene Antwort -> Selbstcheck +
   Referenz-Aufbau des Musterantworts -> verbesserte Version -> Übungen auf
   genau die neuen Wendungen -> minimale Fixierung. Eine einzige, durchgehende
   Szene als MVP (siehe Plan: cheeky-popping-lake.md) - kein LLM-Backend, also
   KEIN Vortäuschen einer echten Analyse ihres freien Textes (ddd-meta sagt das
   ehrlich, wie bei ueben-aussprache.js/KI-Prüfungsgespräch).
   Admin-Gate wie die anderen Wort-/Satz-Übungen (window.PR_SRS aus
   themen-woerter.js). Jede neue Wendung bekommt eine eigene srsId im
   Namensraum "arg:<szenarioId>:..." - Gerüst-Konnektoren liegen bewusst in
   einem eigenen, (noch) nicht geloggten Namensraum "arg:connector:...", falls
   sie später zwischen mehreren Szenarien wiederverwendet werden. */
const ARG_SCENARIOS=[
 {
  id:"ki-tools-design",
  kicker:"Berufliche Frage",
  situation:"Warum arbeitest du gern mit KI-Tools im Design?",
  geruest:[
   {id:"arg:connector:hauptgrund",de:"Der wichtigste Grund ist, dass …",ru:"главная причина в том, что…"},
   {id:"arg:connector:beispiel",de:"Ein konkretes Beispiel: …",ru:"конкретный пример:"},
   {id:"arg:connector:kurzgesagt",de:"Kurz gesagt: …",ru:"короче говоря:"}
  ],
  musterantwort:"Der wichtigste Grund ist, dass KI-Tools mir deutlich schneller helfen, Varianten durchzuspielen. Ein konkretes Beispiel: Letzte Woche habe ich für ein Logo zehn Richtungen in einer Stunde statt in einem ganzen Tag ausprobiert. Kurz gesagt: Ich spare Zeit bei der Suche und habe mehr Zeit für die Entscheidung.",
  aufbau:[
   {teil:"These",text:"Der wichtigste Grund ist, dass KI-Tools mir deutlich schneller helfen, Varianten durchzuspielen."},
   {teil:"Beispiel",text:"Letzte Woche habe ich für ein Logo zehn Richtungen in einer Stunde statt in einem ganzen Tag ausprobiert."},
   {teil:"Fazit",text:"Kurz gesagt: Ich spare Zeit bei der Suche und habe mehr Zeit für die Entscheidung."}
  ],
  upgrades:[
   {from:"viel schneller",to:"deutlich schneller",note:"genauer als das vage „viel“"},
   {from:"Varianten erstellen",to:"Varianten durchspielen",note:"natürlicher fürs Ausprobieren mehrerer Richtungen"}
  ],
  neuePhrasen:[
   {id:"arg:ki-tools-design:deutlich-schneller",de:"deutlich schneller",ru:"заметно быстрее"},
   {id:"arg:ki-tools-design:varianten-durchspielen",de:"Varianten durchspielen",ru:"перебирать варианты"},
   {id:"arg:ki-tools-design:zeit-sparen",de:"Zeit sparen bei der Suche",ru:"экономить время на поиске"}
  ],
  uebungen:[
   {srsId:"arg:ki-tools-design:deutlich-schneller",frage:"Ich arbeite damit ___ schneller als vorher.",optionen:[{text:"deutlich",ok:true},{text:"sehr",ok:false},{text:"viel viel",ok:false}]},
   {srsId:"arg:ki-tools-design:varianten-durchspielen",frage:"Welcher Ausdruck klingt natürlicher?",optionen:[{text:"Varianten durchspielen",ok:true},{text:"Varianten bauen",ok:false},{text:"Varianten machen",ok:false}]},
   {srsId:"arg:ki-tools-design:zeit-sparen",frage:"„Короче говоря: я экономлю время на поиске.“ — welcher Satz passt?",optionen:[{text:"Kurz gesagt: Ich spare Zeit bei der Suche.",ok:true},{text:"Kurz gesagt: Ich verliere Zeit bei der Suche.",ok:false},{text:"Kurz gesagt: Ich habe Zeit bei der Suche.",ok:false}]}
  ]
 }
];
(function(){
 let current=null,myAnswer="",exIndex=0,exCorrect=0,recognition=null;
 function root(){return $("argRoot")}
 function speechSupported(){return typeof window!=="undefined"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}

 function renderList(){
  root().innerHTML=`<p class="ddd-meta">Eine Frage, wie sie in einem Gespräch oder Interview kommen könnte - mit Gerüst, Musterantwort und Übungen auf das Neue daraus.</p>
   <div class="thm-days" id="argList"></div>`;
  $("argList").innerHTML=ARG_SCENARIOS.map(sc=>`
   <button type="button" class="thm-day" data-sc="${sc.id}">
    <span class="thm-topic-thumb">💬</span>
    <span class="v-txt"><span class="v-title">${esc(sc.situation)}</span><span class="v-src">${esc(sc.kicker)}</span></span>
   </button>`).join("");
  $("argList").querySelectorAll("[data-sc]").forEach(b=>b.addEventListener("click",()=>openScenario(b.dataset.sc)));
 }
 function openScenario(id){
  current=ARG_SCENARIOS.find(s=>s.id===id);if(!current)return;
  myAnswer="";exIndex=0;exCorrect=0;
  screenSituation();
 }
 function backLink(){
  return `<button type="button" class="thm-ghost-btn" id="argBack">← Argumentieren</button>`;
 }
 function wireBack(){
  const b=$("argBack");if(b)b.addEventListener("click",()=>{if(recognition){try{recognition.stop()}catch(_){/* bereits beendet */}recognition=null}renderList()});
 }

 function screenSituation(){
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <p class="ddd-meta">${esc(current.kicker)}</p>
    <h3 class="mine-sec" style="font-size:20px">${esc(current.situation)}</h3>
    <p class="ddd-meta" style="margin-top:12px"><b>Gerüst</b> - als Stütze, nicht als Schablone zum Abschreiben:</p>
    ${current.geruest.map(g=>`<div class="arg-connector">${esc(g.de)} <span class="ddd-meta">— ${esc(g.ru)}</span></div>`).join("")}
    <button type="button" class="draw" id="argToAntwort">Antworten</button>
   </div>`;
  wireBack();
  $("argToAntwort").addEventListener("click",screenAntwort);
 }

 function screenAntwort(){
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <p class="ddd-meta">${esc(current.situation)}</p>
    <textarea class="arg-textarea" id="argInput" placeholder="Antworte mit den Wörtern, die du schon kennst - ohne Vorbereitung.">${esc(myAnswer)}</textarea>
    ${speechSupported()?`<button type="button" class="thm-ghost-btn" id="argMic">🎤 Diktieren</button>`:""}
    <button type="button" class="draw" id="argToAnalyse">Fertig</button>
   </div>`;
  wireBack();
  const mic=$("argMic");
  if(mic)mic.addEventListener("click",startDictation);
  $("argToAnalyse").addEventListener("click",()=>{
   myAnswer=$("argInput").value;
   screenAnalyse();
  });
 }
 function startDictation(){
  const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition,mic=$("argMic");
  let instance;
  try{instance=new Ctor()}catch(_){return}
  recognition=instance;
  instance.lang="de-DE";instance.continuous=false;instance.interimResults=false;
  if(mic){mic.disabled=true;mic.textContent="🎤 Ich höre zu …"}
  instance.onresult=e=>{
   const heard=Array.from(e.results).map(r=>r[0].transcript).join(" "),ta=$("argInput");
   if(ta)ta.value=(ta.value?ta.value+" ":"")+heard;
  };
  instance.onerror=()=>{recognition=null;if(mic){mic.disabled=false;mic.textContent="🎤 Diktieren"}};
  instance.onend=()=>{recognition=null;if(mic){mic.disabled=false;mic.textContent="🎤 Diktieren"}};
  try{instance.start()}catch(_){recognition=null;if(mic){mic.disabled=false;mic.textContent="🎤 Diktieren"}}
 }

 function screenAnalyse(){
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Selbstcheck</h3>
    <p class="ddd-meta">Schau dir deine eigene Antwort an - nur du bewertest, niemand sonst:</p>
    <label class="arg-check"><input type="checkbox">Ich habe eine These genannt</label>
    <label class="arg-check"><input type="checkbox">Ich habe ein Beispiel genannt</label>
    <label class="arg-check"><input type="checkbox">Ich habe ein Fazit gezogen</label>
    <h3 class="mine-sec" style="font-size:18px;margin-top:20px">Referenz-Aufbau des Musterantworts</h3>
    <div class="arg-aufbau">${current.aufbau.map(a=>`<p><b>${esc(a.teil)}:</b> ${esc(a.text)}</p>`).join("")}</div>
    <p class="ddd-meta">Eine echte Analyse genau DEINES Textes braucht eine KI-Anbindung, die es hier noch nicht gibt - deshalb nur der Selbstcheck oben und der Aufbau des Musterantworts als Referenz.</p>
    <button type="button" class="draw" id="argToVerbessert">Weiter</button>
   </div>`;
  wireBack();
  $("argToVerbessert").addEventListener("click",screenVerbesserte);
 }

 function screenVerbesserte(){
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Verbesserte Version</h3>
    <div class="arg-compare">
     <div class="arg-mine"><p class="ddd-meta">Deine Antwort</p><p>${esc(myAnswer)||"(nichts geschrieben)"}</p></div>
     <div><p class="ddd-meta">Musterantwort</p><p>${esc(current.musterantwort)}</p></div>
    </div>
    <p class="ddd-meta" style="margin-top:4px"><b>Typische Verbesserungen:</b></p>
    ${current.upgrades.map(u=>`<div class="arg-upgrade"><del>${esc(u.from)}</del> → <b>${esc(u.to)}</b><span class="ddd-meta">${esc(u.note)}</span></div>`).join("")}
    <button type="button" class="draw" id="argToUebungen">Weiter zu den Übungen</button>
   </div>`;
  wireBack();
  $("argToUebungen").addEventListener("click",()=>{exIndex=0;exCorrect=0;paintUebung()});
 }

 function paintUebung(){
  if(exIndex>=current.uebungen.length){screenFixierung();return}
  const ex=current.uebungen[exIndex];
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <div class="qz-top"><span class="qz-n">Übung ${exIndex+1} von ${current.uebungen.length}</span></div>
    <p class="qz-q">${esc(ex.frage)}</p>
    <div class="qz-opts">${ex.optionen.map((o,i)=>`<button type="button" data-i="${i}">${esc(o.text)}</button>`).join("")}</div>
    <div id="argExFb"></div>
   </div>`;
  wireBack();
  root().querySelectorAll(".qz-opts button").forEach(b=>b.addEventListener("click",()=>answerUebung(ex,+b.dataset.i)));
 }
 function answerUebung(ex,i){
  const chosen=ex.optionen[i],okIndex=ex.optionen.findIndex(o=>o.ok);
  root().querySelectorAll(".qz-opts button").forEach((b,idx)=>{
   b.disabled=true;
   if(idx===okIndex)b.classList.add("ok");
   else if(idx===i)b.classList.add("no");
   else b.classList.add("dim");
  });
  const good=!!chosen.ok;
  if(good)exCorrect++;
  if(window.PR_SRS&&window.PR_SRS.recordResult)window.PR_SRS.recordResult(ex.srsId,good);
  const last=exIndex===current.uebungen.length-1;
  $("argExFb").innerHTML=`<p class="qz-fb"><b>${good?"Richtig!":"Nicht ganz."}</b> ${esc(ex.optionen[okIndex].text)}</p><button type="button" class="qz-next" id="argExNext">${last?"Ergebnis zeigen":"Weiter"}</button>`;
  $("argExNext").addEventListener("click",()=>{exIndex++;paintUebung()});
 }

 function screenFixierung(){
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Fixierung</h3>
    <p class="ddd-meta">${exCorrect} von ${current.uebungen.length} Übungen richtig - die neuen Wendungen unten kommen jetzt über deine Hausaufgabe morgen wieder.</p>
    <div class="arg-fix-block"><h4>Gerüst</h4>${current.geruest.map(g=>`<div class="arg-connector">${esc(g.de)}</div>`).join("")}</div>
    <div class="arg-fix-block"><h4>Neue Wörter</h4>${current.neuePhrasen.map(p=>`<div class="arg-connector">${esc(p.de)} <span class="ddd-meta">— ${esc(p.ru)}</span></div>`).join("")}</div>
    <div class="arg-fix-block"><h4>Typische Verbesserungen</h4>${current.upgrades.map(u=>`<div class="arg-upgrade"><del>${esc(u.from)}</del> → <b>${esc(u.to)}</b></div>`).join("")}</div>
    <div class="arg-fix-block"><h4>Musterantwort</h4><p>${esc(current.musterantwort)}</p></div>
    <button type="button" class="draw" id="argFinish">Fertig</button>
   </div>`;
  wireBack();
  $("argFinish").addEventListener("click",renderList);
 }

 async function init(){
  const r=document.getElementById("argRoot");
  if(!r)return;
  const unlocked=window.PR_SRS&&typeof window.PR_SRS.isAdminUnlocked==="function"?await window.PR_SRS.isAdminUnlocked():false;
  if(!unlocked)return;
  renderList();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
