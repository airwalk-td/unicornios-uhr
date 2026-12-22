# Unicornios Uhr – Anleitung

## Was ist das?

Die **Unicornios Uhr** ist ein kleines HTML-Programm, das die aktuelle Uhrzeit als Mathematikaufgaben anzeigt. Statt einfach nur Zahlen zu zeigen, werden die Stunden und Minuten als Rechenaufgaben (Addition, Subtraktion, Multiplikation, Division) dargestellt.

## Dateistruktur

| Datei | Zweck |
|-------|-------|
| `index.html` | HTML-Struktur der Seite |
| `style.css` | Design, Farben, Layout (mit CSS-Variablen für Themes) |
| `script.js` | Logik zur Generierung der Rechenaufgaben + Theme-System |
| `anleitung.md` | Diese Anleitung |

## Wie benutzt man es?

1. **Datei öffnen:** Öffne `index.html` in einem Webbrowser (Chrome, Firefox, Edge, etc.)
2. **Aufgaben ansehen:** Die Seite zeigt zwei Zeilen:
   - **STUNDEN** – eine Rechenaufgabe für die aktuelle Stunde
   - **MINUTEN** – eine Rechenaufgabe für die aktuellen Minuten
3. **Lösung anzeigen:** Klicke auf eine der Aufgaben (STUNDEN oder MINUTEN), um die Lösung für 5 Sekunden einzublenden. Nochmal klicken blendet sie vorzeitig aus.
4. **Automatische Aktualisierung:** Die Aufgaben aktualisieren sich automatisch jede Minute.

## Schwierigkeitsgrad ändern

Im Settings-Panel kannst du zwischen **Leicht** und **Schwierig** wechseln:

- **Leicht:** zwei Zahlen mit einer Rechenoperation, wie bisher.
- **Schwierig:** drei ganze Zahlen mit zwei verschiedenen Rechenoperationen, zum Beispiel `4 + 3 × 2 = 10` oder `18 − 6 ÷ 2 = 15`.

Es gilt **Punkt vor Strich**. Das Endergebnis ist weiterhin die aktuelle Stunde beziehungsweise Minute. Die Auswahl wird im Browser gespeichert.

## Farbschema ändern

Klicke auf das **⚙️-Icon** oben rechts, um das Settings-Panel zu öffnen. Dort kannst du aus **10 harmonischen Farbthemen** auswählen:

| Theme | Beschreibung |
|-------|-------------|
| Himmel | Helles Blau (Standard) |
| Sonnenuntergang | Warmes Orange/Rot |
| Mitternacht | Dunkles Blau (Dark Mode) |
| Wald | Grüntöne |
| Rosé | Pink/Rosa |
| Lavendel | Lila/Violett |
| Ozean | Türkis/Cyan |
| Sand | Beige/Braun |
| Graphit | Grau/Neutral |
| Kirschtorte | Rot/Pink |

Deine Auswahl wird im Browser gespeichert (localStorage).

## Beispiel

Wenn es 14:35 Uhr ist, könnte die Seite Folgendes anzeigen:
- **STUNDEN:** `7 × 2` → Lösung: `= 14`
- **MINUTEN:** `40 − 5` → Lösung: `= 35`

## Technische Details

- **Technologie:** Reines HTML, CSS und JavaScript (keine Abhängigkeiten)
- **Schriftart:** "Press Start 2P" (pixelig, von Google Fonts)
- **Theming:** CSS-Variablen + localStorage
- **GitHub Pages:** Direkt unter `https://airwalk-td.github.io/unicornios-uhr/` erreichbar
