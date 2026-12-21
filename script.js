function aufgabeFuer(zahl) {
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
