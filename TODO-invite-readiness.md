# Pitch-Runde: bis zur Einladung

Ziel: Fremde Leute (nicht nur du) können sich per Telegram ODER E-Mail
anmelden, ohne doppelte Konten oder kaputte Flows. Stand: 2026-12-11.

## Jetzt dran (blockiert alles andere)

- [ ] **Du**: Pop-ups für pitchrunde.netlify.app erlauben → Telegram-Login
  testen → alten, verwaisten E-Mail-Account ausloggen → über Telegram
  einloggen → in Mein Bereich → Fortschritt → "E-Mail verknüpfen" die
  gleiche Adresse eintragen.
- [ ] **Resend auf echte Adressen umstellen.** Gerade läuft Resend im
  Sandbox-Modus - Mails gehen nur an deine eigene, bei Resend verifizierte
  Adresse raus. Ohne eine verifizierte Sende-Domain bekommt niemand sonst
  einen Login-Link. Das ist der härteste Blocker fürs Einladen.

## Schon erledigt heute (lokal committed, noch NICHT gepusht)

- [x] Zwei gleichzeitige Telegram-Widgets haben sich gegenseitig kaputt
  gemacht (Race) - jetzt genau ein Widget, wandert zwischen Treffen/Mein
  Bereich.
- [x] Warnung vor dem Absenden der E-Mail-Login-Form: "Hast du schon eine
  Pitch-Runde über Telegram? Melde dich damit an - sonst bekommst du ein
  zweites, leeres Konto."
- [x] Login-Buttons ("Login-Link senden", "Link senden") nicht mehr auf
  volle Breite gestreckt - nur die Treffen-Anmeldung bleibt absichtlich
  volle Breite.
- [x] Hinweis unter dem Telegram-Button: "Falls sich kein Fenster öffnet:
  Pop-ups für diese Seite erlauben."
- [x] "So funktioniert's" auf der Startseite in eine ausklappbare Karte
  verpackt.

→ **Push steht noch aus** - wartet auf dein Okay.

## Noch zu klären / zu bauen

- [ ] **Zwei Einstiege** (Artifact-Entwurf): entscheiden, ob die
  Choice-Screen + "anderen Weg verbinden"-Banner so in den echten Code
  wandern, oder ob die jetzige, schlankere Warnung reicht.
- [ ] Mit einer fremden (nicht deiner eigenen) E-Mail-Adresse die frische
  Registrierung durchtesten - bestätigt, dass ein echter Fremder ein
  sauberes, eigenständiges Konto bekommt.
- [ ] E-Mail-Sessions laufen aktuell nie ab (kein Server-seitiges TTL,
  kein "überall abmelden"). Für einen kleinen Freundeskreis kein akutes
  Risiko, aber bewusst offen.

## Separat, nicht Teil von "einladbar"

- "Eigene Phrase hinzufügen" mit Auto-Übersetzung in Mein Wortschatz -
  eigenständiges Feature, keine Abhängigkeit zum Login.
