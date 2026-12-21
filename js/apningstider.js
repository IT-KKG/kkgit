// Viser "Åpent nå" / "Stengt nå" ut fra klokka. Endre tidene her hvis åpningstidene endres.
// Ved ferie: sett GJENAPNER til dagen vi åpner igjen (måned 0 = januar). Meldingen forsvinner av seg selv da.
// ponytail: helligdager utenom dette må settes for hånd.
const APNER = 8;   // 08:00
const STENGER = 15; // 15:00
const GJENAPNER = new Date(2027, 0, 4, APNER); // 4. januar 2027

function oppdaterStatus() {
    const el = document.getElementById("hours-status");
    if (!el) return;
    const na = new Date();
    const dag = na.getDay(); // 0 = søndag, 6 = lørdag
    const time = na.getHours() + na.getMinutes() / 60;
    const ferie = na < GJENAPNER;
    const apent = !ferie && dag >= 1 && dag <= 5 && time >= APNER && time < STENGER;
    el.textContent = ferie ? "Stengt – vi åpner igjen 4. januar 2027" : apent ? "Åpent nå" : "Stengt nå";
    el.classList.toggle("is-open", apent);
}

oppdaterStatus();
setInterval(oppdaterStatus, 60000);
