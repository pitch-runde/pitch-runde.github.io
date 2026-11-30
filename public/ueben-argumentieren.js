/* Argumentieren: Zyklus aus Frage -> Gerüst -> eigene Antwort -> Vertiefung
   (eine Socratic-Frage + Referenz-Aufbau des Musterantworts) -> verbesserte
   Version -> Produktion (eigener Satz mit einer neuen Wendung) -> Übungen auf
   genau die neuen Wendungen -> minimale Fixierung (+ optionaler Transfer auf
   eine neue, ähnliche Frage). Kein LLM-Backend für freie Texte, also KEIN
   Vortäuschen einer echten Analyse (ddd-meta sagt das ehrlich, wie bei
   ueben-aussprache.js/KI-Prüfungsgespräch) - Produktion/Transfer zählen als
   aktive Übung, nicht als bewertete.
   Admin-Gate wie die anderen Wort-/Satz-Übungen (window.PR_SRS aus
   themen-woerter.js). Jede neue Wendung bekommt eine eigene srsId im
   Namensraum "arg:<szenarioId>:..." - Gerüst-Konnektoren liegen bewusst in
   einem eigenen, (noch) nicht geloggten Namensraum "arg:connector:...", falls
   sie später zwischen mehreren Szenarien wiederverwendet werden. */
/* Gerüst ist IMMER dasselbe, für jedes Szenario - fest verdrahtete wie
   generierte. Deshalb hier EIN geteiltes const statt pro Szenario kopiert;
   siehe auch netlify/lib/core.mjs ARG_CONNECTORS, das denselben deutschen
   Wortlaut braucht, damit der generierte Musterantwort-Text per split()
   zerlegbar bleibt. */
const ARG_GERUEST=[
 {id:"arg:connector:hauptgrund",de:"Der wichtigste Grund ist, dass …",ru:"главная причина в том, что…"},
 {id:"arg:connector:beispiel",de:"Ein konkretes Beispiel: …",ru:"конкретный пример:"},
 {id:"arg:connector:kurzgesagt",de:"Kurz gesagt: …",ru:"короче говоря:"}
];
const ARG_SCENARIOS=[
 {
  id:"ki-tools-design",
  kicker:"Berufliche Frage",
  situation:"Warum arbeitest du gern mit KI-Tools im Design?",
  geruest:ARG_GERUEST,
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
  followUp:"Was würdest du antworten, wenn jemand sagt: „KI-Tools machen dich nur bequem, nicht wirklich kreativer“?",
  transferFrage:"Warum ist es dir wichtig, dich in deinem Beruf regelmäßig weiterzubilden?",
  uebungen:[
   {srsId:"arg:ki-tools-design:deutlich-schneller",frage:"Ich arbeite damit ___ schneller als vorher.",optionen:[{text:"deutlich",ok:true},{text:"sehr",ok:false},{text:"viel viel",ok:false}]},
   {srsId:"arg:ki-tools-design:varianten-durchspielen",frage:"Welcher Ausdruck klingt natürlicher?",optionen:[{text:"Varianten durchspielen",ok:true},{text:"Varianten bauen",ok:false},{text:"Varianten machen",ok:false}]},
   {srsId:"arg:ki-tools-design:zeit-sparen",frage:"„Короче говоря: я экономлю время на поиске.“ — welcher Satz passt?",optionen:[{text:"Kurz gesagt: Ich spare Zeit bei der Suche.",ok:true},{text:"Kurz gesagt: Ich verliere Zeit bei der Suche.",ok:false},{text:"Kurz gesagt: Ich habe Zeit bei der Suche.",ok:false}]}
  ]
 }
];

/* ---------- Eigene Fragen: localStorage-Entwürfe, Pipeline A->C->E ----------
   Level C (sofort, ohne Backend): Frage speichern, frei antworten, fertig -
   ehrlich ohne Musterantwort/Übungen. Level E (mit Backend+Schlüssel): aus
   genau dieser Frage einen Entwurf generieren lassen, selbst prüfen/
   bearbeiten, erst dann "Freigeben" - nie automatisch live, siehe Plan. */
function customKey(){return "pr_arg_custom"}
function loadCustom(){try{return JSON.parse(localStorage.getItem(customKey())||"[]")}catch(_){return[]}}
function saveCustom(list){try{localStorage.setItem(customKey(),JSON.stringify(list))}catch(_){/* kein localStorage */}}
function newCustomId(){return "custom-"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function updateCustom(id,patch){
 const list=loadCustom(),i=list.findIndex(e=>e.id===id);
 if(i===-1)return null;
 list[i]=Object.assign({},list[i],patch);
 saveCustom(list);
 return list[i];
}

/* Autosave des Antwort-Entwurfs - EIN Objekt {scenarioId: text}, nicht ein
   einzelner flacher Wert, sonst würde beim Wechsel zwischen Szenarien der
   Entwurf des einen Szenarios in das Antwort-Feld eines anderen rutschen. */
function inProgressKey(){return "pr_arg_inprogress"}
function loadInProgress(){try{return JSON.parse(localStorage.getItem(inProgressKey())||"{}")}catch(_){return{}}}
function saveInProgress(obj){try{localStorage.setItem(inProgressKey(),JSON.stringify(obj))}catch(_){/* kein localStorage */}}
function clearInProgress(id){const obj=loadInProgress();delete obj[id];saveInProgress(obj)}

/* Aufbau wird NIE separat erzeugt oder gespeichert, sondern immer frisch aus
   dem (ggf. von ihr bearbeiteten) Musterantwort-Text abgeleitet - ein
   Quelltext statt zwei, die auseinanderlaufen könnten (siehe Plan). Findet
   sich ein Konnektor nicht wortwörtlich (z. B. nach ihrer eigenen Bearbeitung),
   bricht die Gliederung ehrlich auf einen einzigen Block zurück, statt
   kaputt auszusehen. */
/* geruest kommt jetzt PRO SZENARIO (3-5 themenspezifische Konnektoren von der
   KI, siehe core.mjs) statt aus dem einen geteilten ARG_GERUEST - deshalb
   nimmt splitAufbau sein Gerüst als Parameter. Nur bei genau 3 Teilen (der
   feste Fall des Beispiel-Szenarios) gibt es die schönen These/Beispiel/
   Fazit-Labels; bei abweichender Anzahl (KI entscheidet selbst) ehrliche
   generische Nummerierung, da sich Rollen dann nicht raten lassen. */
function splitAufbau(text,geruest){
 const marks=geruest.map(g=>text.indexOf(g.de));
 if(marks.some(m=>m===-1))return[{teil:"Musterantwort",text:text}];
 const teile=geruest.length===3?["These","Beispiel","Fazit"]:geruest.map((_,i)=>`Teil ${i+1}`);
 return marks.map((start,i)=>({teil:teile[i],text:text.slice(start,i+1<marks.length?marks[i+1]:text.length).trim()}));
}
/* Ein freigegebener eigener Entwurf wird in GENAU dieselbe Form gebracht wie
   ein fest verdrahtetes Szenario oben, damit renderList()/openScenario()/
   srsDueItems() ihn nicht unterscheiden müssen. Fallback auf ARG_GERUEST nur
   für Entwürfe von VOR dieser Änderung, die noch kein eigenes geruest haben. */
function toScenarioShape(entry){
 const d=entry.draft;
 const geruest=d.geruest&&d.geruest.length?d.geruest.map((g,i)=>({id:`arg:${entry.id}:g${i}`,de:g.de,ru:g.ru})):ARG_GERUEST;
 const neuePhrasen=d.neuePhrasen.map((p,i)=>({id:`arg:${entry.id}:p${i}`,de:p.de,ru:p.ru}));
 return {
  id:entry.id,
  kicker:"Eigene Frage",
  situation:entry.question,
  geruest,
  musterantwort:d.musterantwort,
  aufbau:splitAufbau(d.musterantwort,geruest),
  upgrades:d.upgrades,
  neuePhrasen,
  followUp:d.followUp||"",
  transferFrage:d.transferFrage||"",
  uebungen:d.uebungen.map(u=>({srsId:neuePhrasen[u.phraseIndex].id,frage:u.frage,optionen:u.optionen}))
 };
}
function approvedAsScenarios(){
 return loadCustom().filter(e=>e.status==="approved"&&e.draft).map(toScenarioShape);
}
/* Einzige Quelle, aus der renderList()/openScenario() HIER und
   srsDueItems() in themen-woerter.js lesen - direkt ARG_SCENARIOS zu lesen
   würde freigegebene eigene Szenarien an beiden Stellen unsichtbar machen
   (genau die Lücke, die das Review fand). */
window.PR_ARG={allScenarios(){return ARG_SCENARIOS.concat(approvedAsScenarios())}};
(function(){
 let current=null,myAnswer="",exIndex=0,exCorrect=0,recognition=null,currentCustom=null;
 function root(){return $("argRoot")}
 function speechSupported(){return typeof window!=="undefined"&&!!(window.SpeechRecognition||window.webkitSpeechRecognition)}
 const CUSTOM_STATUS_LABEL={freeform:"Notiert",generating:"Notiert",draft:"Entwurf bereit zur Prüfung"};

 function renderList(){
  const offene=loadCustom().filter(e=>e.status!=="approved").sort((a,b)=>b.createdAt-a.createdAt);
  root().innerHTML=`<p class="ddd-meta">Eine Frage, wie sie in einem Gespräch oder Interview kommen könnte - mit Gerüst, Musterantwort und Übungen auf das Neue daraus.</p>
   <div class="thm-days" id="argList"></div>
   ${offene.length?`<h3 class="mine-sec" style="font-size:15px;margin-top:20px">Eigene Fragen</h3><div class="thm-days" id="argCustomList"></div>`:""}`;
  $("argList").innerHTML=window.PR_ARG.allScenarios().map(sc=>`
   <button type="button" class="thm-day" data-sc="${sc.id}">
    <span class="thm-topic-thumb">💬</span>
    <span class="v-txt"><span class="v-title">${esc(sc.situation)}</span><span class="v-src">${esc(sc.kicker)}</span></span>
   </button>`).join("")+`
   <button type="button" class="thm-day thm-day-ghost" id="argNeuesThema">
    <span class="thm-topic-thumb">＋</span>
    <span class="v-txt"><span class="v-title">Eigenes Thema</span><span class="v-src">Dein eigenes Thema üben</span></span>
   </button>`;
  $("argList").querySelectorAll("[data-sc]").forEach(b=>b.addEventListener("click",()=>openScenario(b.dataset.sc)));
  $("argNeuesThema").addEventListener("click",()=>screenNeuesThema());
  const cl=$("argCustomList");
  if(cl){
   cl.innerHTML=offene.map(e=>`
    <button type="button" class="thm-day" data-custom="${e.id}">
     <span class="thm-topic-thumb">✍️</span>
     <span class="v-txt"><span class="v-title">${esc(e.question)}</span><span class="v-src">${esc(CUSTOM_STATUS_LABEL[e.status]||e.status)}</span></span>
    </button>`).join("");
   cl.querySelectorAll("[data-custom]").forEach(b=>b.addEventListener("click",()=>openCustom(b.dataset.custom)));
  }
 }
 function openScenario(id){
  current=window.PR_ARG.allScenarios().find(s=>s.id===id);if(!current)return;
  myAnswer=loadInProgress()[id]||"";exIndex=0;exCorrect=0;
  screenSituation();
 }
 /* Mit Backend: sofort ein eigenes Gerüst + passende Wendungen für GENAU
    dieses Thema generieren, bevor sie überhaupt antwortet (ihr Wunsch -
    kein universelles Gerüst mehr für jedes Thema). Ohne Backend gibt es
    nichts Themenspezifisches zu generieren - dort bleibt der ehrliche
    Fallback mit dem geteilten ARG_GERUEST. */
 function openCustom(id){
  const entry=loadCustom().find(e=>e.id===id);if(!entry)return;
  currentCustom=entry;
  if(entry.status==="draft")screenReview(entry);
  else if(window.PR_API)screenFreeformGenerating(entry);
  else screenFreeformSituation(entry);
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
    <h3 class="mine-sec" style="font-size:18px">Deine Antwort</h3>
    <p class="ddd-meta">${esc(current.situation)}</p>
    <textarea class="arg-textarea" id="argInput" placeholder="Antworte mit den Wörtern, die du schon kennst - ohne Vorbereitung.">${esc(myAnswer)}</textarea>
    ${speechSupported()?`<button type="button" class="thm-ghost-btn" id="argMic">🎤 Diktieren</button>`:""}
    <button type="button" class="draw" id="argToAnalyse">Fertig</button>
   </div>`;
  wireBack();
  const mic=$("argMic"),input=$("argInput");
  if(mic)mic.addEventListener("click",()=>startDictation("argInput",mic));
  input.addEventListener("input",()=>{
   const saved=loadInProgress();saved[current.id]=input.value;saveInProgress(saved);
  });
  $("argToAnalyse").addEventListener("click",()=>{
   myAnswer=$("argInput").value;
   screenVertiefung();
  });
 }
 function startDictation(inputId,mic){
  const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
  let instance;
  try{instance=new Ctor()}catch(_){return}
  recognition=instance;
  instance.lang="de-DE";instance.continuous=false;instance.interimResults=false;
  if(mic){mic.disabled=true;mic.textContent="🎤 Ich höre zu …"}
  instance.onresult=e=>{
   const heard=Array.from(e.results).map(r=>r[0].transcript).join(" "),ta=$(inputId);
   if(ta)ta.value=(ta.value?ta.value+" ":"")+heard;
  };
  instance.onerror=()=>{recognition=null;if(mic){mic.disabled=false;mic.textContent="🎤 Diktieren"}};
  instance.onend=()=>{recognition=null;if(mic){mic.disabled=false;mic.textContent="🎤 Diktieren"}};
  try{instance.start()}catch(_){recognition=null;if(mic){mic.disabled=false;mic.textContent="🎤 Diktieren"}}
 }

 /* Formatiert {lob,verbesserungen,strukturHinweis,phraseVerwendet} aus der
    neuen argumentieren/feedback-Route - von allen drei Stellen (Vertiefung/
    Produktion/Transfer) geteilt, damit das Format überall gleich aussieht. */
 function renderFeedbackHtml(fb){
  return `<p class="ddd-meta"><b>${esc(fb.lob)}</b></p>
   ${fb.verbesserungen.length?fb.verbesserungen.map(v=>`<div class="arg-upgrade"><del>${esc(v.original)}</del> → <b>${esc(v.besser)}</b><span class="ddd-meta">${esc(v.warum)}</span></div>`).join(""):`<p class="ddd-meta">Nichts Konkretes zu verbessern gefunden.</p>`}
   ${fb.strukturHinweis?`<p class="ddd-meta">${esc(fb.strukturHinweis)}</p>`:""}
   ${fb.phraseVerwendet===true?`<p class="qz-fb"><b>Wendung verwendet ✓</b></p>`:fb.phraseVerwendet===false?`<p class="ddd-meta">Die neue Wendung kommt in deinem Satz noch nicht vor - kein Problem, zählt trotzdem als aktive Übung.</p>`:""}`;
 }
 /* box bekommt bei Erfolg NICHTS geschrieben (der Aufrufer füllt sie mit
    renderFeedbackHtml) - bei Fehler schreibt evaluateText die ehrliche
    Fehlermeldung direkt hinein und gibt null zurück. */
 async function evaluateText(params,box){
  try{
   const res=await window.PR_API("POST","argumentieren/feedback",null,params);
   return res.feedback;
  }catch(e){
   const msg=e&&e.status===503?"ИИ ещё не подключён (нет ключа).":
    e&&e.status===403?"Nur für Admins verfügbar.":
    e&&e.status===401?"Melde dich in Telegram an.":
    "Feedback fehlgeschlagen - versuch's beim nächsten Mal.";
   if(box)box.innerHTML=`<p class="ddd-meta">${esc(msg)}</p>`;
   return null;
  }
 }
 async function renderAntwortFeedback(){
  const box=$("argAntwortFb");if(!box)return;
  const fb=await evaluateText({frage:current.situation,geruest:current.geruest,text:myAnswer},box);
  if(fb)box.innerHTML=renderFeedbackHtml(fb);
 }
 function screenVertiefung(){
  const canEvaluate=!!window.PR_API&&myAnswer.trim().length>0;
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Vertiefung</h3>
    <div id="argAntwortFb">${canEvaluate?`<p class="ddd-meta">Feedback zu deiner Antwort wird erstellt …</p>`:
     window.PR_API?`<p class="ddd-meta">Du hast nichts geschrieben - deshalb kein Feedback dazu.</p>`:
     `<p class="ddd-meta">Eine echte Analyse deines Textes braucht eine KI-Anbindung - nur in Telegram verfügbar.</p>`}</div>
    ${current.followUp?`<p class="ddd-meta" style="margin-top:16px">${esc(current.followUp)}</p>
    <textarea class="arg-textarea" id="argFollowUp" placeholder="Deine Antwort (optional)..."></textarea>`:""}
    <h3 class="mine-sec" style="font-size:18px;margin-top:20px">Referenz-Aufbau des Musterantworts</h3>
    <div class="arg-aufbau">${current.aufbau.map(a=>`<p><b>${esc(a.teil)}:</b> ${esc(a.text)}</p>`).join("")}</div>
    <button type="button" class="draw" id="argToVerbessert">Weiter</button>
   </div>`;
  wireBack();
  $("argToVerbessert").addEventListener("click",screenVerbesserte);
  if(canEvaluate)renderAntwortFeedback();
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
    <p class="ddd-meta" style="margin-top:4px"><b>Für den nächsten Schritt:</b></p>
    ${current.neuePhrasen.map(p=>`<div class="arg-connector">${esc(p.de)} <span class="ddd-meta">— ${esc(p.ru)}</span></div>`).join("")}
    <button type="button" class="draw" id="argToProduktion">Weiter</button>
   </div>`;
  wireBack();
  $("argToProduktion").addEventListener("click",screenProduktion);
 }

 function screenProduktion(){
  const canEvaluate=!!window.PR_API;
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Produktion</h3>
    <p class="ddd-meta">Schreib deinen eigenen Satz mit mindestens einer der neuen Wendungen oben.</p>
    <textarea class="arg-textarea" id="argProdInput" placeholder="Dein eigener Satz..."></textarea>
    <div id="argProdFb">${canEvaluate?"":`<p class="ddd-meta">Prüfen kann das nur eine KI - nur in Telegram verfügbar. Zählt trotzdem als aktive Übung.</p>`}</div>
    <button type="button" class="draw" id="argProdDone" disabled>Fertig</button>
   </div>`;
  wireBack();
  const ta=$("argProdInput"),btn=$("argProdDone");
  ta.addEventListener("input",()=>{btn.disabled=ta.value.trim().length<10});
  btn.addEventListener("click",async()=>{
   if(btn.dataset.step==="review"){exIndex=0;exCorrect=0;paintUebung();return}
   const text=ta.value.trim();
   current.neuePhrasen.forEach(p=>{if(window.PR_SRS&&window.PR_SRS.logEncounter)window.PR_SRS.logEncounter(p.id)});
   if(!canEvaluate){exIndex=0;exCorrect=0;paintUebung();return}
   ta.disabled=true;btn.disabled=true;btn.textContent="Wird geprüft …";
   const fb=$("argProdFb");fb.innerHTML=`<p class="ddd-meta">Feedback wird erstellt …</p>`;
   const result=await evaluateText({frage:current.situation,pflichtphrasen:current.neuePhrasen,text},fb);
   if(result)fb.innerHTML=renderFeedbackHtml(result);
   btn.disabled=false;btn.textContent="Weiter zu den Übungen";btn.dataset.step="review";
  });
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
  clearInProgress(current.id);
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Fixierung</h3>
    <p class="ddd-meta">${exCorrect} von ${current.uebungen.length} Übungen richtig - die neuen Wendungen unten kommen jetzt über deine Hausaufgabe morgen wieder.</p>
    <div class="arg-fix-block"><h4>Gerüst</h4>${current.geruest.map(g=>`<div class="arg-connector">${esc(g.de)}</div>`).join("")}</div>
    <div class="arg-fix-block"><h4>Neue Wörter</h4>${current.neuePhrasen.map(p=>`<div class="arg-connector">${esc(p.de)} <span class="ddd-meta">— ${esc(p.ru)}</span></div>`).join("")}</div>
    <div class="arg-fix-block"><h4>Typische Verbesserungen</h4>${current.upgrades.map(u=>`<div class="arg-upgrade"><del>${esc(u.from)}</del> → <b>${esc(u.to)}</b></div>`).join("")}</div>
    <div class="arg-fix-block"><h4>Musterantwort</h4><p>${esc(current.musterantwort)}</p></div>
    ${current.transferFrage?`<button type="button" class="thm-ghost-btn" id="argToTransfer">Auf eine neue Frage anwenden?</button>`:""}
    <button type="button" class="draw" id="argFinish">Fertig</button>
   </div>`;
  wireBack();
  const tr=$("argToTransfer");if(tr)tr.addEventListener("click",screenTransfer);
  $("argFinish").addEventListener("click",renderList);
 }
 /* Transfer: derselbe Gerüst-Aufbau auf eine neue, ähnliche Frage - testet
    Übertragung der Struktur, nicht neue Vokabeln. Deshalb kein Grading, keine
    neuen SRS-Einträge - nur die Phrasen aus neuePhrasen tragen srsId. */
 function screenTransfer(){
  const canEvaluate=!!window.PR_API;
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Transfer</h3>
    <p class="ddd-meta">${esc(current.transferFrage)}</p>
    <textarea class="arg-textarea" id="argTransferInput" placeholder="Antworte mit demselben Gerüst - ohne Vorbereitung."></textarea>
    <div id="argTransferFb"></div>
    <button type="button" class="draw" id="argTransferDone">Fertig</button>
   </div>`;
  wireBack();
  const btn=$("argTransferDone");
  btn.addEventListener("click",async()=>{
   if(btn.dataset.step==="review"){renderList();return}
   const text=$("argTransferInput").value.trim();
   if(!canEvaluate||!text){renderList();return}
   $("argTransferInput").disabled=true;btn.disabled=true;btn.textContent="Wird geprüft …";
   const fb=$("argTransferFb");fb.innerHTML=`<p class="ddd-meta">Feedback wird erstellt …</p>`;
   const result=await evaluateText({frage:current.transferFrage,geruest:current.geruest,text},fb);
   if(result)fb.innerHTML=renderFeedbackHtml(result);
   btn.disabled=false;btn.textContent="Fertig";btn.dataset.step="review";
  });
 }

 /* ---------- Eigenes Thema: Thema -> vorgeschlagene Fragen (KI) -> Auswahl
    -> jede ausgewählte Frage läuft durch Level C (frei) -> Level E (Entwurf
    generieren, prüfen, freigeben), unverändert ---------- */
 function screenNeuesThema(prefill){
  const canSuggest=!!window.PR_API;
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Eigenes Thema</h3>
    <p class="ddd-meta">Ein Thema, zu dem du üben willst - z. B. „Vorstellungsgespräch im IT-Bereich". Du bekommst mehrere passende Fragen vorgeschlagen und wählst selbst aus.</p>
    <textarea class="arg-textarea" id="argThemaInput" maxlength="200" placeholder="Dein Thema auf Deutsch...">${esc(prefill||"")}</textarea>
    <p class="ddd-meta" id="argThemaCount">0 / 200</p>
    <div id="argThemaFb"></div>
    ${canSuggest?`<button type="button" class="draw" id="argThemaVorschlagen" disabled>Fragen vorschlagen</button>`:`<p class="ddd-meta">Nur in Telegram verfügbar.</p>`}
   </div>`;
  wireBack();
  const ta=$("argThemaInput"),cnt=$("argThemaCount"),btn=$("argThemaVorschlagen");
  const syncCount=()=>{cnt.textContent=`${ta.value.length} / 200`;if(btn)btn.disabled=!ta.value.trim()};
  ta.addEventListener("input",syncCount);
  syncCount();
  if(btn)btn.addEventListener("click",()=>vorschlagenFuerThema(ta.value.trim(),btn));
 }
 /* Von screenNeuesThema UND vom "Nochmal vorschlagen"-Button in
    screenThemaFragen genutzt - beide Bildschirme tragen ein #argThemaFb für
    Fehlermeldungen, siehe dort. */
 async function vorschlagenFuerThema(topic,btn){
  if(!topic)return;
  const label=btn.textContent;
  btn.disabled=true;btn.textContent="Wird vorgeschlagen …";
  try{
   const res=await window.PR_API("POST","argumentieren/questions",null,{topic});
   screenThemaFragen(topic,res.questions);
  }catch(e){
   const msg=e&&e.status===503?"ИИ ещё не подключён (нет ключа) - смотри Plan, пункт про ANTHROPIC_API_KEY.":
    e&&e.status===403?"Nur für Admins verfügbar.":
    e&&e.status===401?"Melde dich in Telegram an.":
    "Vorschlagen fehlgeschlagen - versuch's nochmal.";
   const fb=$("argThemaFb");if(fb)fb.innerHTML=`<p class="ddd-meta">${esc(msg)}</p>`;
   btn.disabled=false;btn.textContent=label;
  }
 }
 function themaKurz(topic){return topic.length>40?topic.slice(0,40)+"…":topic}
 function screenThemaFragen(topic,questions){
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Fragen zu „${esc(themaKurz(topic))}"</h3>
    <p class="ddd-meta">Wähl aus, welche du üben willst.</p>
    ${questions.map((q,i)=>`<label class="arg-check"><input type="checkbox" value="${i}">${esc(q)}</label>`).join("")}
    <div style="margin-top:12px"><span class="ddd-meta">Eigene Frage zu diesem Thema (optional)</span>
     <input type="text" id="argThemaEigene" style="width:100%">
    </div>
    <div id="argThemaFb"></div>
    <button type="button" class="thm-ghost-btn" id="argThemaNochmal">Nochmal vorschlagen</button>
    <button type="button" class="draw" id="argThemaWeiter" disabled>Auswählen</button>
   </div>`;
  wireBack();
  const boxes=[...root().querySelectorAll('input[type="checkbox"]')],eigene=$("argThemaEigene"),weiter=$("argThemaWeiter");
  const syncWeiter=()=>{weiter.disabled=!(boxes.some(b=>b.checked)||eigene.value.trim())};
  boxes.forEach(b=>b.addEventListener("change",syncWeiter));
  eigene.addEventListener("input",syncWeiter);
  $("argThemaNochmal").addEventListener("click",(e)=>vorschlagenFuerThema(topic,e.currentTarget));
  weiter.addEventListener("click",()=>{
   const entries=boxes.filter(b=>b.checked).map(b=>questions[+b.value]);
   const eigeneText=eigene.value.trim();if(eigeneText)entries.push(eigeneText);
   if(!entries.length)return;
   const neu=entries.map(question=>({id:newCustomId(),question,status:"freeform",answer:"",createdAt:Date.now()}));
   saveCustom(loadCustom().concat(neu));
   renderList();
  });
 }
 /* Gerüst ist themenunabhängig und braucht keine KI-Generierung - deshalb
    bekommt auch eine ganz frische "Eigene Frage" diesen Schritt vor der
    Antwort, genau wie screenSituation() bei fest verdrahteten/freigegebenen
    Szenarien. Nur die szenario-eigenen neuePhrasen bleiben bis nach ihrem
    Versuch verborgen (generation effect, siehe Plan). */
 function screenFreeformSituation(entry){
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <p class="ddd-meta">Eigene Frage</p>
    <h3 class="mine-sec" style="font-size:20px">${esc(entry.question)}</h3>
    <p class="ddd-meta" style="margin-top:12px"><b>Gerüst</b> - als Stütze, nicht als Schablone zum Abschreiben:</p>
    ${ARG_GERUEST.map(g=>`<div class="arg-connector">${esc(g.de)} <span class="ddd-meta">— ${esc(g.ru)}</span></div>`).join("")}
    <button type="button" class="draw" id="argFreeToAntwort">Antworten</button>
   </div>`;
  wireBack();
  $("argFreeToAntwort").addEventListener("click",()=>screenFreeformAnswer(entry));
 }
 function screenFreeformAnswer(entry){
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <p class="ddd-meta">${esc(entry.question)}</p>
    <textarea class="arg-textarea" id="argFreeInput" placeholder="Antworte mit den Wörtern, die du schon kennst - ohne Vorbereitung.">${esc(entry.answer||"")}</textarea>
    ${speechSupported()?`<button type="button" class="thm-ghost-btn" id="argFreeMic">🎤 Diktieren</button>`:""}
    <button type="button" class="draw" id="argFreeDone">Fertig</button>
   </div>`;
  wireBack();
  const mic=$("argFreeMic");
  if(mic)mic.addEventListener("click",()=>startDictation("argFreeInput",mic));
  $("argFreeDone").addEventListener("click",()=>{
   updateCustom(entry.id,{answer:$("argFreeInput").value});
   renderList();
  });
 }
 /* Nur erreichbar, wenn window.PR_API existiert (siehe openCustom) - generiert
    sofort beim Öffnen, ohne dass sie vorher blind antworten muss, damit das
    themen-eigene Gerüst + die passenden Wendungen VOR ihrer Antwort stehen. */
 function screenFreeformGenerating(entry){
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <p class="ddd-meta">Eigene Frage</p>
    <h3 class="mine-sec" style="font-size:20px">${esc(entry.question)}</h3>
    <p class="ddd-meta" style="margin-top:12px">Gerüst und passende Wendungen werden für dieses Thema erstellt …</p>
    <div id="argGenFb"></div>
    <button type="button" class="draw" id="argGenBtn" disabled>Wird generiert …</button>
   </div>`;
  wireBack();
  const btn=$("argGenBtn");
  btn.addEventListener("click",()=>generateFor(entry,btn));
  generateFor(entry,btn);
 }
 async function generateFor(entry,btn){
  btn.disabled=true;btn.textContent="Wird generiert …";
  updateCustom(entry.id,{status:"generating"});
  try{
   const res=await window.PR_API("POST","argumentieren/generate",null,{question:entry.question});
   const updated=updateCustom(entry.id,{status:"draft",draft:res.scenario});
   screenReview(updated);
  }catch(e){
   updateCustom(entry.id,{status:"freeform"});
   const msg=e&&e.status===503?"ИИ ещё не подключён (нет ключа) - смотри Plan, пункт про ANTHROPIC_API_KEY.":
    e&&e.status===403?"Nur für Admins verfügbar.":
    e&&e.status===401?"Melde dich in Telegram an.":
    "Generierung fehlgeschlagen - versuch's nochmal.";
   const fb=$("argGenFb");if(fb)fb.innerHTML=`<p class="ddd-meta">${esc(msg)}</p>`;
   btn.disabled=false;btn.textContent="Nochmal versuchen";
  }
 }
 /* Review: jede Wendung + ihre Übung bilden EINE Einheit, die nur zusammen
    entfernt werden kann - so kann die 1:1-Abdeckung (jede neue Wendung hat
    genau eine Übung) durch ihre eigenen Bearbeitungen gar nicht erst
    kaputtgehen (statt es hinterher zu prüfen, siehe Plan-Review). */
 function screenReview(entry){
  const d=entry.draft;
  root().innerHTML=`${backLink()}
   <div class="thm-card">
    <h3 class="mine-sec" style="font-size:18px">Entwurf prüfen</h3>
    <p class="ddd-meta">Von der KI vorgeschlagen - lies es dir an, korrigiere, was nicht stimmt, bevor du es freigibst.</p>
    <p class="ddd-meta" style="margin-top:12px"><b>Gerüst für dieses Thema</b></p>
    <div id="argRevGeruest">${(d.geruest||[]).map((g,i)=>`
     <div class="arg-review-item" data-g="${i}">
      <label>Konnektor (DE) <input type="text" data-f="de" value="${esc(g.de)}"></label>
      <label>Übersetzung (RU) <input type="text" data-f="ru" value="${esc(g.ru)}"></label>
     </div>`).join("")}</div>
    <div style="margin-top:12px"><span class="ddd-meta">Musterantwort</span>
     <textarea class="arg-textarea" id="argRevMuster">${esc(d.musterantwort)}</textarea>
    </div>
    <div style="margin-top:12px"><span class="ddd-meta">Socratic-Frage (vor der Musterantwort gestellt)</span>
     <input type="text" id="argRevFollowUp" value="${esc(d.followUp||"")}" style="width:100%">
    </div>
    <div style="margin-top:12px"><span class="ddd-meta">Transfer-Frage (optional, leer lassen = keine Transfer-Stufe)</span>
     <input type="text" id="argRevTransfer" value="${esc(d.transferFrage||"")}" style="width:100%">
    </div>
    <p class="ddd-meta" style="margin-top:12px"><b>Typische Verbesserungen</b></p>
    <div id="argRevUpgrades">${d.upgrades.map((u,i)=>`
     <div class="arg-review-item" data-u="${i}">
      <label>Von <input type="text" data-f="from" value="${esc(u.from)}"></label>
      <label>Zu <input type="text" data-f="to" value="${esc(u.to)}"></label>
      <label>Warum (kurz) <input type="text" data-f="note" value="${esc(u.note)}"></label>
     </div>`).join("")}</div>
    <p class="ddd-meta" style="margin-top:12px"><b>Neue Wendungen + ihre Übung</b></p>
    <div id="argRevPhrasen">${d.neuePhrasen.map((p,i)=>{
     const ex=d.uebungen.find(u=>u.phraseIndex===i)||{frage:"",optionen:[{text:"",ok:true},{text:"",ok:false},{text:"",ok:false}]};
     return `<div class="arg-review-item" data-p="${i}">
      <label>Wendung (DE) <input type="text" data-f="de" value="${esc(p.de)}"></label>
      <label>Übersetzung (RU) <input type="text" data-f="ru" value="${esc(p.ru)}"></label>
      <label>Frage für die Übung <input type="text" data-f="frage" value="${esc(ex.frage)}"></label>
      ${ex.optionen.map((o,oi)=>`<label style="flex-direction:row;align-items:center;gap:8px"><input type="radio" name="argRevOk${i}" data-f="ok" value="${oi}" ${o.ok?"checked":""}><input type="text" data-f="opt${oi}" value="${esc(o.text)}" style="flex:1"></label>`).join("")}
      <button type="button" class="arg-remove" data-remove-pair="${i}">Entfernen</button>
     </div>`;
    }).join("")}</div>
    <button type="button" class="draw" id="argReviewApprove">Freigeben</button>
   </div>`;
  wireBack();
  root().querySelectorAll("[data-remove-pair]").forEach(b=>b.addEventListener("click",()=>{
   const item=b.closest(".arg-review-item");
   const remaining=root().querySelectorAll("#argRevPhrasen .arg-review-item").length;
   if(remaining<=1)return; // mindestens eine Wendung muss übrig bleiben
   item.remove();
  }));
  $("argReviewApprove").addEventListener("click",()=>{
   const geruest=[...root().querySelectorAll("#argRevGeruest .arg-review-item")].map(el=>({
    de:el.querySelector('[data-f="de"]').value.trim(),
    ru:el.querySelector('[data-f="ru"]').value.trim()
   })).filter(g=>g.de&&g.ru);
   const upgrades=[...root().querySelectorAll("#argRevUpgrades .arg-review-item")].map(el=>({
    from:el.querySelector('[data-f="from"]').value.trim(),
    to:el.querySelector('[data-f="to"]').value.trim(),
    note:el.querySelector('[data-f="note"]').value.trim()
   })).filter(u=>u.from&&u.to);
   const neuePhrasen=[],uebungen=[];
   root().querySelectorAll("#argRevPhrasen .arg-review-item").forEach(el=>{
    const i=neuePhrasen.length;
    neuePhrasen.push({de:el.querySelector('[data-f="de"]').value.trim(),ru:el.querySelector('[data-f="ru"]').value.trim()});
    const checked=el.querySelector('input[type="radio"]:checked'),okIdx=checked?+checked.value:0;
    const optionen=[0,1,2].map(oi=>({text:el.querySelector(`[data-f="opt${oi}"]`).value.trim(),ok:oi===okIdx}));
    uebungen.push({phraseIndex:i,frage:el.querySelector('[data-f="frage"]').value.trim(),optionen});
   });
   if(!neuePhrasen.length||!geruest.length)return;
   const draft={geruest,musterantwort:$("argRevMuster").value.trim(),followUp:$("argRevFollowUp").value.trim(),transferFrage:$("argRevTransfer").value.trim(),upgrades,neuePhrasen,uebungen};
   updateCustom(entry.id,{status:"approved",draft});
   renderList();
  });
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
