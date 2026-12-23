const THEMES = [
  { name: 'Himmel',   bg: '#eaf3f8', text: '#3d5a6c', cardBg: '#ffffff', cardBorder: '#cfe3ef', label: '#a9c6d8', aufgabe: '#3d5a6c', aufgabeHover: '#5b8fb5', antwort: '#6aa8d8', h1: '#7fa8c9' },
  { name: 'Sonnenuntergang', bg: '#fff4e6', text: '#8b4513', cardBg: '#fffaf0', cardBorder: '#ffd8a8', label: '#daa520', aufgabe: '#8b4513', aufgabeHover: '#cd853f', antwort: '#ff8c00', h1: '#ff6347' },
  { name: 'Mitternacht', bg: '#1a1a2e', text: '#e0e0e0', cardBg: '#16213e', cardBorder: '#0f3460', label: '#533483', aufgabe: '#e0e0e0', aufgabeHover: '#a8a8a8', antwort: '#6c5ce7', h1: '#a29bfe' },
  { name: 'Wald',     bg: '#e8f5e9', text: '#1b5e20', cardBg: '#ffffff', cardBorder: '#c8e6c9', label: '#81c784', aufgabe: '#1b5e20', aufgabeHover: '#2e7d32', antwort: '#43a047', h1: '#66bb6a' },
  { name: 'Rosé',     bg: '#fce4ec', text: '#880e4f', cardBg: '#ffffff', cardBorder: '#f8bbd0', label: '#f48fb1', aufgabe: '#880e4f', aufgabeHover: '#ad1457', antwort: '#ec407a', h1: '#f06292' },
  { name: 'Lavendel', bg: '#f3e5f5', text: '#4a148c', cardBg: '#ffffff', cardBorder: '#e1bee7', label: '#ce93d8', aufgabe: '#4a148c', aufgabeHover: '#7b1fa2', antwort: '#ab47bc', h1: '#ba68c8' },
  { name: 'Ozean',    bg: '#e0f7fa', text: '#006064', cardBg: '#ffffff', cardBorder: '#b2ebf2', label: '#4dd0e1', aufgabe: '#006064', aufgabeHover: '#00838f', antwort: '#00acc1', h1: '#26c6da' },
  { name: 'Sand',     bg: '#fff8e1', text: '#5d4037', cardBg: '#ffffff', cardBorder: '#ffecb3', label: '#ffb74d', aufgabe: '#5d4037', aufgabeHover: '#795548', antwort: '#ffa726', h1: '#ffb74d' },
  { name: 'Graphit',  bg: '#f5f5f5', text: '#212121', cardBg: '#ffffff', cardBorder: '#e0e0e0', label: '#9e9e9e', aufgabe: '#212121', aufgabeHover: '#424242', antwort: '#757575', h1: '#616161' },
  { name: 'Kirschtorte', bg: '#ffebee', text: '#b71c1c', cardBg: '#ffffff', cardBorder: '#ffcdd2', label: '#ef9a9a', aufgabe: '#b71c1c', aufgabeHover: '#d32f2f', antwort: '#e53935', h1: '#ef5350' },
];

const THEME_STORAGE_KEY = 'unicornios-theme';
const DIFFICULTY_STORAGE_KEY = 'unicornios-difficulty';

function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved !== null) return parseInt(saved, 10);
  } catch (e) { /* ignorieren */ }
  return 0;
}

function saveTheme(index) {
  try { localStorage.setItem(THEME_STORAGE_KEY, index); } catch (e) { /* ignorieren */ }
}

function loadDifficulty() {
  try {
    const saved = localStorage.getItem(DIFFICULTY_STORAGE_KEY);
    if (saved === 'leicht' || saved === 'schwer') return saved;
  } catch (e) {}
  return 'leicht';
}

function saveDifficulty(value) {
  try { localStorage.setItem(DIFFICULTY_STORAGE_KEY, value); } catch (e) {}
}

function applyTheme(index) {
  const theme = THEMES[index];
  const root = document.documentElement;
  root.style.setProperty('--bg', theme.bg);
  root.style.setProperty('--text', theme.text);
  root.style.setProperty('--card-bg', theme.cardBg);
  root.style.setProperty('--card-border', theme.cardBorder);
  root.style.setProperty('--label', theme.label);
  root.style.setProperty('--aufgabe', theme.aufgabe);
  root.style.setProperty('--aufgabe-hover', theme.aufgabeHover);
  root.style.setProperty('--antwort', theme.antwort);
  root.style.setProperty('--h1', theme.h1);
}

function buildThemeGrid() {
  const grid = document.getElementById('theme-grid');
  grid.innerHTML = '';
  THEMES.forEach((theme, i) => {
    const option = document.createElement('div');
    option.className = 'theme-option' + (i === currentTheme ? ' active' : '');
    option.innerHTML = `
      <div class="theme-swatch" style="background:${theme.bg};border-color:${theme.cardBorder}"></div>
      <span>${theme.name}</span>
    `;
    option.addEventListener('click', () => {
      currentTheme = i;
      applyTheme(i);
      saveTheme(i);
      buildThemeGrid();
    });
    grid.appendChild(option);
  });
}

let currentTheme = loadTheme();
let difficulty = loadDifficulty();
applyTheme(currentTheme);

const settingsToggle = document.getElementById('settings-toggle');
const settingsPanel = document.getElementById('settings-panel');
const difficultyInputs = document.querySelectorAll('input[name="difficulty"]');

function syncDifficultyUI() {
  difficultyInputs.forEach(input => {
    input.checked = input.value === difficulty;
    input.closest('.difficulty-option').classList.toggle('active', input.checked);
  });
}

difficultyInputs.forEach(input => {
  input.addEventListener('change', () => {
    if (!input.checked) return;
    difficulty = input.value;
    saveDifficulty(difficulty);
    syncDifficultyUI();
    aktualisiereAnzeige();
  });
});

syncDifficultyUI();

settingsToggle.addEventListener('click', () => {
  settingsPanel.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!settingsPanel.contains(e.target) && e.target !== settingsToggle) {
    settingsPanel.classList.remove('open');
  }
});

buildThemeGrid();

const RECHENOPERATOREN = ['+', '−', '×', '÷'];
let schwereKandidaten = null;

function operationWert(a, operator, b) {
  let ergebnis;
  if (operator === '+') ergebnis = a + b;
  else if (operator === '−') ergebnis = a - b;
  else if (operator === '×') ergebnis = a * b;
  else {
    if (b === 0 || a % b !== 0) return null;
    ergebnis = a / b;
  }
  return ergebnis >= 0 && Number.isInteger(ergebnis) ? ergebnis : null;
}

function doppelteOperationWert(a, op1, b, op2, c) {
  if ((op1 === '+' || op1 === '−') && (op2 === '×' || op2 === '÷')) {
    const rechts = operationWert(b, op2, c);
    return rechts === null ? null : operationWert(a, op1, rechts);
  }
  const links = operationWert(a, op1, b);
  return links === null ? null : operationWert(links, op2, c);
}

function schwereAufgabeFuer(zahl) {
  if (!schwereKandidaten) {
    schwereKandidaten = Array.from({ length: 60 }, () => []);
    for (let a = 2; a <= 12; a++) {
      for (let b = 2; b <= 12; b++) {
        for (let c = 2; c <= 12; c++) {
          for (const op1 of RECHENOPERATOREN) {
            for (const op2 of RECHENOPERATOREN) {
              if (op1 === op2) continue;
              const loesung = doppelteOperationWert(a, op1, b, op2, c);
              if (loesung !== null && loesung >= 0 && loesung <= 59) {
                schwereKandidaten[loesung].push({
                  text: `${a} ${op1} ${b} ${op2} ${c}`,
                  loesung,
                });
              }
            }
          }
        }
      }
    }
  }
  const optionen = schwereKandidaten[zahl];
  return optionen[Math.floor(Math.random() * optionen.length)];
}

function aufgabeFuer(zahl) {
  if (difficulty === 'schwer') return schwereAufgabeFuer(zahl);
  const optionen = [];
  if (zahl === 0) {
    optionen.push({ text: "0 + 0", loesung: 0 });
    optionen.push({ text: "0 × 7", loesung: 0 });
  } else if (zahl <= 20) {
    if (zahl > 1) {
      const a = 1 + Math.floor(Math.random() * (zahl - 1));
      optionen.push({ text: a + " + " + (zahl - a), loesung: zahl });
    }
    const b = zahl + 1 + Math.floor(Math.random() * (20 - zahl));
    optionen.push({ text: b + " − " + (b - zahl), loesung: zahl });
    for (let f = 2; f <= 9; f++) {
      if (zahl % f === 0 && zahl / f <= 10) {
        optionen.push({ text: f + " × " + (zahl / f), loesung: zahl });
        if (zahl * f <= 100) optionen.push({ text: zahl * f + " ÷ " + f, loesung: zahl });
      }
    }
  } else {
    const zehner = Math.floor(zahl / 10) * 10;
    const einer = zahl - zehner;
    optionen.push({ text: zehner + " + " + einer, loesung: zahl });
    const ueber = zehner + 10;
    optionen.push({ text: ueber + " − " + (ueber - zahl), loesung: zahl });
    for (let f = 2; f <= 9; f++) {
      if (zahl % f === 0 && zahl / f <= 12) {
        optionen.push({ text: f + " × " + (zahl / f), loesung: zahl });
        if (zahl * f <= 100) optionen.push({ text: zahl * f + " ÷ " + f, loesung: zahl });
      }
    }
  }
  return optionen[Math.floor(Math.random() * optionen.length)];
}

let letzteMinute = -1;

const timeouts = { stunden: null, minuten: null };

function aktualisiereAnzeige() {
  const jetzt = new Date();
  const aS = aufgabeFuer(jetzt.getHours());
  const aM = aufgabeFuer(jetzt.getMinutes());
  document.getElementById("aufgabe-stunden").textContent = aS.text;
  document.getElementById("antwort-stunden").textContent = "= " + aS.loesung;
  document.getElementById("aufgabe-minuten").textContent = aM.text;
  document.getElementById("antwort-minuten").textContent = "= " + aM.loesung;
  document.getElementById("antwort-stunden").classList.remove("sichtbar");
  document.getElementById("antwort-minuten").classList.remove("sichtbar");
  clearTimeout(timeouts.stunden);
  clearTimeout(timeouts.minuten);
}

function loesungAnzeigen(id) {
  const antwort = document.getElementById("antwort-" + id);
  antwort.classList.add("sichtbar");
  clearTimeout(timeouts[id]);
  timeouts[id] = setTimeout(() => antwort.classList.remove("sichtbar"), 5000);
}

function tick() {
  const jetzt = new Date();
  const minute = jetzt.getHours() * 60 + jetzt.getMinutes();
  if (minute !== letzteMinute) {
    letzteMinute = minute;
    aktualisiereAnzeige();
  }
}

document.getElementById("aufgabe-stunden").addEventListener("click", () => {
  const antwort = document.getElementById("antwort-stunden");
  if (antwort.classList.contains("sichtbar")) {
    antwort.classList.remove("sichtbar");
    clearTimeout(timeouts.stunden);
  } else {
    loesungAnzeigen("stunden");
  }
});
document.getElementById("aufgabe-minuten").addEventListener("click", () => {
  const antwort = document.getElementById("antwort-minuten");
  if (antwort.classList.contains("sichtbar")) {
    antwort.classList.remove("sichtbar");
    clearTimeout(timeouts.minuten);
  } else {
    loesungAnzeigen("minuten");
  }
});

tick();
setInterval(tick, 1000);
