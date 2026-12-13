# TaskNote — Designplan

## Wer, was, wann

- **Thema:** Ein persönliches Notizbuch für den Tag: Aufgaben abhaken, Gedanken festhalten, Termine im Blick behalten. Drei Dinge, sonst nichts.
- **Für wen:** Eine einzelne Person für sich selbst — kein Team, keine Anmeldung, keine Freigaben. Die App ist ein privates Heft, das immer in der Tasche ist.
- **Kernaktion:** Eine Aufgabe abhaken (der grüne Kreis füllt sich), und auf der Notizen-Seite ein Gedanke, der in einer Zeile getippt und mit dem Pfeil abgeschickt wird.
- **Moment der Nutzung:** Am Morgen in der Küche, mit einer Hand, Kaffee in der anderen; abends auf dem Sofa beim Durchgehen des Tages. Warmes Papierlicht, große ruhige Schrift, wenig auf dem Bildschirm.

Der Look kommt direkt aus den drei gewählten Bildern: warmes Papier (`#F8EEE2`), Karten in fast weißem Elfenbein, eine satte Schokoladenschrift, ein Honig-Gelb als einzige laute Farbe, Salbeigrün für „erledigt" und ein gedecktes Violett für Notizen. Eine kleine Aquarell-Hund-Illustration trägt jede Seite — aus den Bildern selbst ausgeschnitten, nicht nachgezeichnet.

## Drei Richtungen (geprüft)

1. **Papier & Hund** (gewählt): Creme-Papier, Lora-Serife, ausgeschnittene Aquarell-Hündin, ein Honig-Akzent. → *Gewählt*, weil es genau die Bilder ist, die die Person ausgesucht hat.
2. **Notizbuch-Blau**: kühles Leinenblau, SF Rounded, keine Illustration. → Verliert: die Bilder sind warm, Blau würde ihnen widersprechen.
3. **Tafel & Kreide**: dunkles Grün, Mono-Schrift, handgezeichnete Linien. → Verliert: zu streng für eine Alltagsliste, und die Hündin passt nicht hinein.

## Tokens (`src/global.css`)

| Rolle | Hex | Token |
| --- | --- | --- |
| Papier (Hintergrund) | `#F8EEE2` | `--background` |
| Karte (Elfenbein) | `#FBF7EC` | `--surface` |
| Karte gedämpft (Suche, Chips) | `#EFEDE0` | `--surface-secondary` |
| Schrift dunkel (Schoko) | `#3A2A1B` | `--foreground` |
| Schrift leise | `#8A8073` | `--muted` |
| Honig (Akzent) | `#F7CE84` | `--accent` |
| Honig dunkel (Pfeil/Text auf Honig) | `#8A5417` | `--accent-foreground` |
| Salbei (erledigt) | `#63785B` | `--success` |
| Violett (Notizen) | `#A99FC2` | `--note` |
| Trennlinie | `#E7DFCF` | `--border` |

Radius: `--radius: 1rem` — die Karten in den Bildern sind großzügig gerundet (ca. 24 pt bei 16 pt Basis).

**Typ:** Lora (Serife, Google Fonts, lokal gebündelt) für ALLES Sichtbare — Titel, Zeilen, Knöpfe, Zahlen. Die Bilder setzen durchgehend eine Serife ein, also ersetzt Lora auch die Systemschrift in Eingabefeldern, Sheets und Dialogen. Größen aus den Bildern gemessen (Bild ist ~2,7 px pro Punkt): großer Titel 28 pt, Zeilentitel 16 pt, sekundäre Zeile 12 pt, Abschnittsüberschrift 16 pt, Zähler 14 pt, Kalender-Tageszahl 14/12 pt.

## Shell

```
┌───────────────────────────────┐
│  (Statuszeile)                │
│  Heute                       (+)│   ← großer Serif-Titel, Honig-Kreis oben rechts
│  Freitag, 12. Dezember        │
│                    🐕  (Illustration, rechts) │
│  ┌───────────────────────────┐│
│  │ Aufgaben        3        ⌄ ││   ← Karte: Abschnittskopf + Zähler
│  │  ●  Projekt aktualisieren ││
│  │     Heute · Büro          ││
│  │  ○  Wocheneinkauf planen  ││
│  └───────────────────────────┘│
│  (scrollt unter die Tab-Leiste)│
├───────────────────────────────┤
│   ✓        Notizen        Termine │  ← Liquid-Glass-Tab-Leiste
└───────────────────────────────┘
```

Drei Tabs: **Heute** (Aufgaben), **Notizen** (Suchfeld, Schnellnotiz, Kartenraster), **Termine** (Mini-Kalender, Tagesliste, Tipp-Karte). Der aktive Tab ist honigfarben getönt.

## Screens

### Heute (erste Fassung verworfen)
Verworfen: Kennzahlen-Kacheln oben (Standard-Look Nr. 4). **Gewählt:** der große Titel mit der Hündin, die darunter sitzt — das Bild ist der Einstieg, nicht eine Zahl.

1. Kopf: „Heute" + Datum, rechts ein Honig-Kreis mit Plus.
2. Hündin-Illustration, rechts angeschnitten, unter dem Titel.
3. Karte **Aufgaben**: Zähler der offenen Aufgaben, einklappbar; jede Zeile grüner Kreis (leer = offen, gefüllt = abgehakt, Titel durchgestrichen), Titel + Meta-Zeile. Wischen nach links löscht (mit Rückfrage), langes Drücken bearbeitet.
4. Karte **Termine**: „Nächster Termin" mit Honig-Punkt, Zeit und Ort.
5. Karte **Notizen**: die zwei jüngsten Notizen, „Alle ansehen →".
6. Zitatzeile unten: „Ein Schritt nach dem anderen."

### Notizen
1. Titel „Notizen", Hündin mit Buch, Suchfeld (rund, gedämpft).
2. Karte **Schnellnotiz**: einzeiliges Feld + Honig-Pfeilknopf; ein Tipp speichert.
3. Zweispaltiges Kartenraster (versetzt, leicht gedreht): Titel, Vorschau, Datum, „…"-Menü (Bearbeiten/Löschen) und Stift-Symbol. Tippen öffnet den Editor.
4. Salbeigrüne Tipp-Karte: „Kleine Gedanken, große Wirkung."

### Termine
1. Titel „Termine", Hündin, Monatskarte mit Pfeilen und Mini-Kalender (Termintage mit Punkt), Liste **Nächste Termine** (Datum links, Titel + Ort rechts).
2. **Heute, 12. Dezember**: Termine des Tages mit farbigem Icon, Titel, Zeit/Ort; ganztägige als „Ganztägig".
3. Tipp-Karte „Du hast alles im Blick."

### Sheets
„Aufgabe", „Notiz", „Termin" — je ein Bottom-Sheet mit Titel, Feldern (Titel, optional Ort/Notiz, Datumswahl), Speichern in Honig, Löschen rot darunter.

## Signatur-Moment

**Der Haken, der sich setzt.** Beim Abhaken füllt sich der grüne Kreis von innen nach außen, der Haken zeichnet sich, die Zeile sackt leicht nach und der Titel wird durchgestrichen — mit Erfolgs-Haptik. Wenn die letzte offene Aufgabe erledigt ist, feiert die Karte einmal: der Hund nickt (kurzes Auf und Ab der Illustration) und eine Zeile erscheint („Alles erledigt.").

## Was die App unverwechselbar macht

Warme Papierseiten mit einer echten Aquarell-Hündin, die auf jeder Seite anders beschäftigt ist, und eine einzelne honigfarbene Farbe, die nur dort auftaucht, wo man als Nächstes tippt.
