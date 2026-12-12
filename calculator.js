/* =====================================================================
   UNIBITE – calculator.js (nur calculator.html)
   Schritt 01: BMI berechnen
   Schritt 02: Ziel (Abnehmen/Zunehmen), Aktivität, Tempo auswählen
   Schritt 03: Kalorienbedarf + Makros anzeigen
   Navigation / Handy-Menü: siehe nav.js
===================================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ---------- Hilfsfunktionen ---------- */

    // Daten aus Schritt 01 (werden in Schritt 02 gebraucht)
    let person = null;

    const $ = (id) => document.getElementById(id);

    // Zahlen deutsch formatieren (1.640 / 27,7)
    const fmt = (n, digits = 0) =>
        Number(n).toLocaleString("de-DE", { minimumFractionDigits: 0, maximumFractionDigits: digits });

    // Wert des ausgewählten Radio-Buttons
    const checked = (name) => document.querySelector(`input[name="${name}"]:checked`).value;

    // Sanft scrollen – außer der Nutzer hat „weniger Bewegung“ eingestellt
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrollTo = (id) => $(id).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });

    // 1 kg Körperfett ≈ 7700 kcal
    const KCAL_PER_KG = 7700;


    /* =================================================================
       SCHRITT 01 – BMI
    ================================================================= */

    $("bmiForm").addEventListener("submit", (event) => {
        event.preventDefault();

        const sex = checked("sex");
        const age = parseFloat($("age").value);
        const height = parseFloat($("height").value);
        const weight = parseFloat($("weight").value);

        // Eingaben prüfen
        if (!age || !height || !weight) {
            $("bmiError").textContent = "Bitte gib Alter, Größe und Gewicht ein.";
            return;
        }
        if (age < 16 || age > 100 || height < 120 || height > 230 || weight < 30 || weight > 300) {
            $("bmiError").textContent = "Bitte überprüfe deine Angaben (Alter 16–100, Größe 120–230 cm, Gewicht 30–300 kg).";
            return;
        }
        $("bmiError").textContent = "";
        $("goalError").textContent = "";      // alter Hinweis „zuerst BMI berechnen“ ist jetzt erledigt

        // BMI = Gewicht / Größe² (Größe in Metern)
        const h = height / 100;
        const bmi = weight / (h * h);

        // Kategorie
        let category, cls;
        if (bmi < 18.5)    { category = "Untergewicht";  cls = "under"; }
        else if (bmi < 25) { category = "Normalgewicht"; cls = "normal"; }
        else if (bmi < 30) { category = "Übergewicht";   cls = "over"; }
        else               { category = "Adipositas";    cls = "obese"; }

        // Gesunder Gewichtsbereich für diese Größe
        const minHealthy = fmt(18.5 * h * h, 1);
        const maxHealthy = fmt(24.9 * h * h, 1);

        person = { sex, age, height, weight, cls };

        // Anzeige
        $("bmiValue").textContent = fmt(bmi, 1);
        $("bmiBadge").textContent = category;
        $("bmiBadge").className = "bmi-badge badge-" + cls;
        $("bmiMarker").style.left = bmiToPercent(bmi) + "%";
        $("bmiText").innerHTML =
            `Bei einer Größe von <strong>${fmt(height)} cm</strong> liegt ein gesundes Gewicht bei etwa ` +
            `<strong>${minHealthy} – ${maxHealthy} kg</strong>.`;

        $("bmiEmpty").hidden = true;
        $("bmiOutput").hidden = false;

        // Neue Daten → altes Kalorien-Ergebnis ist nicht mehr gültig
        $("kcalOutput").hidden = true;
        $("kcalEmpty").hidden = false;

        // Ziel passend zum BMI vorauswählen
        if (cls === "under") {
            document.querySelector('input[name="goal"][value="gain"]').checked = true;
        } else if (cls === "over" || cls === "obese") {
            document.querySelector('input[name="goal"][value="lose"]').checked = true;
        }
    });

    // BMI (15–40) auf die Position der Skala umrechnen
    // Skala: 15–18,5 = 0–14 % · 18,5–25 = 14–40 % · 25–30 = 40–60 % · 30–40 = 60–100 %
    function bmiToPercent(bmi) {
        const points = [[15, 0], [18.5, 14], [25, 40], [30, 60], [40, 100]];
        const b = Math.min(Math.max(bmi, 15), 40);

        for (let i = 0; i < points.length - 1; i++) {
            const [b1, p1] = points[i];
            const [b2, p2] = points[i + 1];
            if (b <= b2) return p1 + (b - b1) / (b2 - b1) * (p2 - p1);
        }
        return 100;
    }


    /* =================================================================
       SCHRITT 02 – ZIEL
    ================================================================= */

    $("goalForm").addEventListener("submit", (event) => {
        event.preventDefault();

        if (!person) {
            $("goalError").textContent = "Bitte berechne zuerst deinen BMI in Schritt 01.";
            scrollTo("bmi");
            return;
        }

        const goal = checked("goal");
        const activity = parseFloat(checked("activity"));
        const pace = parseFloat(checked("pace"));
        const target = parseFloat($("targetWeight").value);

        // Zielgewicht prüfen (optional)
        if (target) {
            if (target < 30 || target > 300) {
                $("goalError").textContent = "Bitte gib ein Zielgewicht zwischen 30 und 300 kg ein.";
                return;
            }
            if (goal === "lose" && target >= person.weight) {
                $("goalError").textContent = "Dein Zielgewicht sollte niedriger sein als dein aktuelles Gewicht.";
                return;
            }
            if (goal === "gain" && target <= person.weight) {
                $("goalError").textContent = "Dein Zielgewicht sollte höher sein als dein aktuelles Gewicht.";
                return;
            }
        }
        $("goalError").textContent = "";


        /* ---------- Berechnung ---------- */

        // Grundumsatz (Mifflin-St Jeor)
        const { sex, age, height, weight } = person;
        const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === "male" ? 5 : -161);

        // Gesamtumsatz = Grundumsatz × Aktivitätsfaktor
        const tdee = bmr * activity;

        // Tempo (kg/Woche) → kcal pro Tag (Abnehmen = weniger, Zunehmen = mehr)
        let adjust = (goal === "lose" ? -1 : 1) * pace * KCAL_PER_KG / 7;

        let kcal = tdee + adjust;

        // Sicherheitsgrenze beim Abnehmen
        const warnings = [];
        const minimum = sex === "male" ? 1500 : 1200;

        if (goal === "lose" && kcal < minimum) {
            // nie unter den Mindestwert – und nie über den eigenen Bedarf
            kcal = Math.min(minimum, tdee);
            adjust = kcal - tdee;
            warnings.push(
                `Dein Wert wurde auf <strong>${fmt(kcal)} kcal</strong> angehoben, weil weniger ohne ärztliche Begleitung nicht empfohlen wird. ` +
                `Dadurch nimmst du langsamer ab als gewählt. Bewege dich lieber mehr oder wähle ein sanfteres Tempo.`
            );
        }
        if (goal === "lose" && person.cls === "under") {
            warnings.push("Dein BMI liegt bereits im Untergewicht. Weiter abzunehmen wird nicht empfohlen – bitte sprich mit einer Ärztin, einem Arzt oder einer Ernährungsfachkraft.");
        }

        kcal = Math.round(kcal / 10) * 10;

        // tatsächliches Tempo (kann durch die Sicherheitsgrenze kleiner sein)
        const realPace = Math.abs(adjust) * 7 / KCAL_PER_KG;

        // Makro-Verteilung in %
        const split = {
            lose: { p: 30, c: 40, f: 30 },
            gain: { p: 25, c: 50, f: 25 }
        }[goal];

        // Eiweiß + Kohlenhydrate: 4 kcal/g · Fett: 9 kcal/g
        const proteinG = Math.round(kcal * split.p / 100 / 4);
        const carbsG   = Math.round(kcal * split.c / 100 / 4);
        const fatG     = Math.round(kcal * split.f / 100 / 9);


        /* ---------- Anzeige ---------- */

        $("kcalValue").textContent = fmt(kcal);

        const labels = {
            lose: `um etwa ${fmt(realPace, 2)} kg pro Woche abzunehmen`,
            gain: `um etwa ${fmt(realPace, 2)} kg pro Woche zuzunehmen`
        };
        $("kcalGoalLabel").textContent =
            goal === "lose" && realPace === 0 ? "Abnehmen ist mit diesem Wert nicht möglich" : labels[goal];

        $("proteinG").textContent = proteinG + " g";
        $("carbsG").textContent = carbsG + " g";
        $("fatG").textContent = fatG + " g";
        $("proteinP").textContent = split.p + " %";
        $("carbsP").textContent = split.c + " %";
        $("fatP").textContent = split.f + " %";

        // Ring-Farben nach Makros (CSS-Variablen --p und --c)
        $("kcalRing").style.setProperty("--p", split.p);
        $("kcalRing").style.setProperty("--c", split.c);

        $("bmrValue").textContent = fmt(bmr) + " kcal";
        $("tdeeValue").textContent = fmt(tdee) + " kcal";
        $("adjustValue").textContent =
            (adjust > 0 ? "+" : adjust < 0 ? "−" : "±") + fmt(Math.abs(adjust)) + " kcal";

        // Dauer bis zum Zielgewicht (mit dem tatsächlichen Tempo)
        if (target && realPace > 0) {
            const weeks = Math.ceil(Math.abs(weight - target) / realPace);
            $("timeValue").textContent = `≈ ${weeks} Wochen`;
            $("timeRow").hidden = false;
        } else {
            $("timeRow").hidden = true;
        }

        // Hinweise
        if (warnings.length) {
            $("kcalWarning").innerHTML = warnings.map((w) => `<p>${w}</p>`).join("");
            $("kcalWarning").hidden = false;
        } else {
            $("kcalWarning").hidden = true;
        }

        $("kcalEmpty").hidden = true;
        $("kcalOutput").hidden = false;
        scrollTo("calories");
    });

});
