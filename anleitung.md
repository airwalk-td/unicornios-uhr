# Unicornios Uhr – Anleitung

## Was ist das?

Die **Unicornios Uhr** ist ein kleines HTML-Programm, das die aktuelle Uhrzeit als Mathematikaufgaben anzeigt. Statt einfach nur Zahlen zu zeigen, werden die Stunden und Minuten als Rechenaufgaben (Addition, Subtraktion, Multiplikation, Division) dargestellt.

## Dateistruktur

| Datei | Zweck |
|-------|-------|
| `index.html` | HTML-Struktur der Seite |
| `style.css` | Design, Farben, Layout |
| `script.js` | Logik zur Generierung der Rechenaufgaben |
| `anleitung.md` | Diese Anleitung |

## Wie benutzt man es?

1. **Datei öffnen:** Öffne `index.html` in einem Webbrowser (Chrome, Firefox, Edge, etc.)
2. **Aufgaben ansehen:** Die Seite zeigt zwei Zeilen:
   - **STUNDEN** – eine Rechenaufgabe für die aktuelle Stunde
   - **MINUTEN** – eine Rechenaufgabe für die aktuellen Minuten
3. **Lösung anzeigen:** Klicke auf eine der Aufgaben (STUNDEN oder MINUTEN), um die Lösung für 5 Sekunden einzublenden. Nochmal klicken blendet sie vorzeitig aus.
4. **Automatische Aktualisierung:** Die Aufgaben aktualisieren sich automatisch jede Minute.

## Beispiel

Wenn es 14:35 Uhr ist, könnte die Seite Folgendes anzeigen:
- **STUNDEN:** `7 × 2` → Lösung: `= 14`
- **MINUTEN:** `40 − 5` → Lösung: `= 35`

## Technische Details

- **Technologie:** Reines HTML, CSS und JavaScript (keine Abhängigkeiten)
- **Schriftart:** "Press Start 2P" (pixelig, von Google Fonts)
- **Farbschema:** Helles Blau (Unicorn-Theme)
- **GitHub Pages:** Direkt unter `https://airwalk-td.github.io/unicornios-uhr/` erreichbar
