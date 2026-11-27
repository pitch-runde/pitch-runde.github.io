# Design-Notes: Pitch-Runde / Mundwerk

Kurze, wachsende Sammlung von Entscheidungen, die für neue UI auf dieser Seite gelten.

## Argumentieren (Üben-Trainer für strukturierte Antworten)

Entstanden aus einer konkreten Übung außerhalb der App (Frage -> Gerüst ->
eigene Antwort -> Analyse -> verbesserte Version -> Übungen -> Fixierung ->
Wiederholung am nächsten Tag). Entscheidungen, die dabei gefallen sind und für
künftige Szenarien/Erweiterungen gelten:

- **Wendungen statt einzelner Wörter.** `neuePhrasen` sind immer
  Redewendungen/Satzteile, nie einzelne Vokabeln (gleiche Logik wie bei
  "Wörter nach Themen").
- **Fixierung bleibt minimal.** Genau 4 Blöcke: Gerüst, Neue Wörter, Typische
  Verbesserungen, Musterantwort - nichts wird ergänzt, auch wenn es inhaltlich
  verlockend wäre.
- **Autokorrektur des Telefons zählt nicht als Fehler.** Gilt, sobald es eine
  echte Analyse des freien Antworttexts gibt (aktuell noch nicht implementiert,
  siehe unten) - jetzt schon als Regel festgehalten, damit sie nicht vergessen
  wird.
- **Übungsrhythmus ist persönlich, kein Feature.** 5 Tage/Woche, abends
  20-21 Uhr, ist ihre eigene Gewohnheit - bewusst NICHT als Push-Erinnerung
  gebaut (Push-Infrastruktur ist ohnehin schon als eigene Backend-Aufgabe
  zurückgestellt, siehe Forschungs-Abschnitt unten).
- **Kein vorgetäuschter KI-Textanalyse.** Ohne LLM-Backend/API-Key kann die
  Analyse nur den Aufbau des Musterantworts referenzieren, nicht den freien
  Text der Person bewerten - das wird im UI immer als Selbstcheck + Referenz
  ausgewiesen, nie als "wir haben deine Antwort geprüft" (gleiche Ehrlichkeits-
  Regel wie beim KI-Prüfungsgespräch und bei Aussprache).

## Lernsystem-Regelwerk

Entstanden aus einer konkreten Lücke: "Wörter nach Themen" schrieb in die gemeinsame
Hausaufgabe/SRS, aber "Der, die oder das?" hatte gar kein Gedächtnis - man konnte ein
Wort beliebig oft üben, ohne dass es sich gemerkt hat. Gilt für jede Wort-/Phrasen-Übung
auf der Seite, jetzt und in Zukunft:

1. **Gemeinsames Gedächtnis.** Jedes Wort/jede Phrase aus JEDER Übung gehört in
   dieselbe Intervallwiederholung - keine "Übung zweiter Klasse", deren Daten nirgendwo
   landen.
2. **Feste id pro Wort.** Jedes Wort/jede Phrase hat eine eigene, stabile id (nicht die
   Position im Array), damit es sich modulübergreifend verfolgen lässt.
3. **"Meine Hausaufgabe" ist der eine Eingang.** Die Karte sammelt fällige Wörter aus
   ALLEN Quellen auf einmal, nicht nur aus einer.
4. **Gleiche Bewertung überall.** Richtig -> Box +1, Intervall wächst. Falsch -> zurück
   auf Box 0, morgen wieder fällig. Diese Logik existiert einmal, nicht pro Modul neu.
5. **Neue Wort-Übungen schließen sich an, statt eigene zu erfinden.** Vor einer neuen
   "Trainer für Wörter"-Idee zuerst fragen: wie kommt das in die gemeinsame Hausaufgabe -
   nicht hinterher reparieren (siehe `window.PR_SRS` in themen-woerter.js, an das sich
   ueben-ddd.js anschließt, statt eine zweite Wiederholung zu bauen).

## Forschung zu Lernmethodik (Stand, offene Punkte)

Vier Fragen recherchiert (Zusammenfassung mit Quellen im Chat-Verlauf, hier nur die
Punkte, die das System betreffen):

- **Minuten in der App sind die falsche Kennzahl.** Sudina & Plonsky (2024, 287
  Duolingo-Nutzer, 6 Monate): Zeit in der App korreliert mit Schriftkompetenz, NICHT
  mit mündlichem Fortschritt. Häufigkeit (Tage mit abgeschlossenem Abrufen) ist der
  bessere Indikator - siehe `renderAdminDebug` in index.html, zeigt das jetzt vorne.
- **Abrufen ist absichtlich nicht überspringbar.** Swain (1985/1995, Output Hypothesis):
  reiner Input (Vorschau/Kennenlernen/Text) reicht nicht für aktive Sprachbeherrschung,
  nur erzwungene Produktion schließt die Lücke. Im Code schon so (siehe `renderStep` -
  die 4 Schritte sind linear, `completeDay()` wird nur aus `paintAbrufen()` erreicht) -
  bewusst NICHT ändern, falls mal ein "Schritt überspringen"-Wunsch aufkommt.
- **Offen, noch nicht angefasst:** die Reihenfolge der Grammatik-Konstruktionen
  innerhalb eines Themas (nicht die Wort-Reihenfolge - das ist schon durch Häufigkeit
  gelöst, siehe `WORD_FREQ_RANK` in ueben-ddd.js). ZISA-Projekt (Clahsen, Meisel &
  Pienemann 1983) fand eine feste Erwerbs-Reihenfolge für deutsche Wortstellung
  (SVO -> Adverb vorgezogen -> trennbares Verb -> Inversion -> Verb am Satzende im
  Nebensatz), unabhängig von Muttersprache und Unterricht (Pienemann's Teachability
  Hypothesis). Unsere Themen-Tage sind bisher NICHT danach sortiert.

## Abstands-Skala (Spacing)

Alle Margins sind global auf `0` gesetzt (`p,h1,h2,h3,ul,ol{margin:0}`), damit nichts
"von selbst" Abstand bekommt. Jeder Zwischenraum muss also bewusst über `gap` (Flex)
oder `margin` gesetzt werden — sonst kleben Überschrift, Untertitel und Knopf aneinander
(das ist im "Üben"-Tab passiert und wurde gefixt: `#uebenDdd` hatte keinen `gap`).

Grobe Schrittfolge für neue, strukturelle Entscheidungen (nicht frei Hand schätzen):

| Schritt | Wert | Für |
|---|---|---|
| xs | 4px | Icon zu Text, sehr enge Paare |
| s | 8px | — |
| m | 12px | Überschrift → direkt zugehöriger Untertitel (`.mine-head{gap:12px}`) |
| l | 20–24px | Zwischen einem Text-Block und der nächsten Aktion (Button, Liste) |
| xl | 28px | Zwischen großen Abschnitten einer Seite (`.view{gap:28px}`, `#themenApp{gap:28px}`) |
| xxl | 32–48px | Zwischen völlig getrennten Seitenbereichen |

**Das ist aber nur die Hälfte der Wahrheit.** Der Bestandscode der Seite benutzt daneben
durchgehend eine feinere Zwischenstufen-Skala für Innenabstände einzelner Komponenten —
6px, 10px, 14px, 18px, 22px tauchen an vielen Stellen auf (`.chips{gap:6px}`, `.how li{padding:16px 18px}`,
`.tl-prep{padding:6px 10px}`, `.status{gap:6px}` u. v. a.). Das ist kein Fehler, sondern Absicht:
die grobe Skala oben gilt für **strukturelle** Abstände zwischen Blöcken einer Seite; innerhalb
einer einzelnen Komponente (Badge, Chip, Zeile) darf der feinere, bereits etablierte Wert
übernommen werden. Faustregel: **erst nach einem existierenden Pendant suchen und dessen
Wert kopieren**, nur wenn keins existiert, einen der groben Schritte oben nehmen.

Bestehende Klassen, die die groben Rollen schon abdecken — wiederverwenden statt neu erfinden:
- `.view{gap:28px}`, `#themenApp{gap:28px}` — Abstand zwischen den großen Blöcken einer Seite.
- `.mine-head{gap:12px}` — Überschrift + Lead-Text als ein Paar (auch innerhalb einer Karte wiederverwenden,
  nicht nur auf Seitenebene — war ein Bug: `.thm-card` hatte pauschal `gap:20px`, auch zwischen h2 und seinem Lead-Text).
- `.panel{gap:24px}` — Abstand innerhalb eines farbigen Kastens.

Neue Blöcke (wie `#uebenDdd`) brauchen ihren eigenen `display:flex;flex-direction:column;gap:<Schritt>`,
sonst ist der Default `0` — das ist leicht zu übersehen (zwei Fälle schon live gefunden:
`#uebenDdd` und `#themenApp` hatten zunächst gar keinen Gap).

## Übungen als Karten

Neue Übungen in "Üben" sind anklickbare Karten (`.ueben-card`, Bild/Illustration links + Text),
kein separater Start-Knopf — reuses `.v-txt`/`.v-kicker`/`.v-title`/`.v-src`, die schon global
existieren (von `.video`). So skaliert die Liste, wenn mehr Übungen dazukommen.

## Neue Themen in "Wörter nach Themen" generieren

Wortschatz ist themenspezifisch, nicht an das Sprachniveau gebunden — auch wer sonst
fließend spricht (B2/C1), kennt oft die Hälfte der Wörter zu einem Thema nicht, über
das er noch nie auf Deutsch geredet hat. Deshalb: neue Themen nach festem Muster, nicht
nach allgemeinem Niveau raten.

**Pro Thema:** 5 Tage, jeder Tag eine konkrete, situative Unterthema (nicht abstrakt —
"was sagt/tut man in genau diesem Moment", siehe `DAY_THEMES` in themen-woerter.js).

**Pro Tag:**
- 5 Haupt-Phrasen in `TOPICS` — umgangssprachlich, A2-B1, "wie ein echter Deutscher es
  in der Situation sagen würde", kein Buch-/Amtsdeutsch (außer das Thema ist selbst amtlich,
  wie "Beim Amt").
- 3 Reserve-Phrasen in `EXTRA_PHRASES` (gleiche id-Konvention: `topicId:dayIdx:xN`),
  gleiche Unterthema, für den "Schon bekannt? → tauschen"-Schritt.
- Wortaufschlüsselung je Phrase: Substantiv → Artikel + Übersetzung; Verb → Übersetzung +
  Präsens/Perfekt (`tenses`); alles andere → nur Übersetzung.
- Ein kurzer Text (60-90 Wörter) in `CLOZE_TEXTS`, Dialog oder kleine Geschichte mit dem
  Wortschatz des Tages, 4-5 Lücken (`{{Wort}}`) - **nur aus den Haupt-Phrasen**, nie aus dem
  Reserve-Pool (der war nicht in den Karten, eine Lücke daraus wäre reines Raten).

**Auswahlkriterium für eine Phrase:** Würde man sie in genau dieser Situation wirklich so
sagen oder hören? Keine abstrakte Fachvokabel-Liste zum Thema, sondern Gesprächsreplik.

Beispielthema: `kino` (Kino) in themen-woerter.js - Tag 1 "Einen Film auswählen" bis
Tag 5 "Streaming zuhause". Ein neues Thema braucht Einträge an 4 Stellen: `TOPICS`,
`DAY_THEMES`, `EXTRA_PHRASES`, `CLOZE_TEXTS` (plus ein Icon wie `ICON_FILM`, falls neu).

## Farben: der/die/das

Kräftige, gut sichtbare Farben (nicht die blassen Pastelltöne wie sonst auf der Seite):
der = blau `#a9c2ea`/`#7fa0d6`, die = orange `#f8c9a0`/`#f0a868`, das = lila `#d6b8f0`/`#b98be8`.
Dieselben drei Farben tauchen überall wieder auf, wo der/die/das visuell unterschieden wird
(Drag-Kästen, Karten-Illustration) — nicht pro Stelle neu erfinden.
