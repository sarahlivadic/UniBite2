/* =====================================================================
   UNIBITE – nutriscore.js (nur ernaehrung-gesundheit.html)
   Interaktiver Nutri-Score: Klick auf A–E zeigt die Erklärung.
   Navigation / Handy-Menü: siehe nav.js
===================================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const scores = {
        A: {
            title: "A – Dunkelgrün",
            text: "Eine günstige Nährwertzusammensetzung. Lebensmittel mit diesem Score schneiden im Nutri-Score-Vergleich besonders gut ab."
        },
        B: {
            title: "B – Hellgrün",
            text: "Eine eher günstige Nährwertzusammensetzung. Diese Lebensmittel schneiden im Vergleich gut ab."
        },
        C: {
            title: "C – Gelb",
            text: "Eine mittlere Nährwertzusammensetzung. Diese Lebensmittel liegen im mittleren Bereich des Nutri-Score-Systems."
        },
        D: {
            title: "D – Orange",
            text: "Eine eher ungünstige Nährwertzusammensetzung. Beim Vergleich lohnt es sich, auch Alternativen anzuschauen."
        },
        E: {
            title: "E – Rot",
            text: "Eine ungünstige Nährwertzusammensetzung im Vergleich. Diese Lebensmittel schneiden innerhalb des Nutri-Score-Systems weniger gut ab."
        }
    };

    const buttons = document.querySelectorAll(".nutri-click-zone");
    const box = document.getElementById("nutriScoreExplanation");
    const title = document.getElementById("nutriScoreTitle");
    const text = document.getElementById("nutriScoreText");

    if (!buttons.length || !box || !title || !text) return;

    // Sanft scrollen – außer der Nutzer hat „weniger Bewegung“ eingestellt
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function showNutriScore(letter) {
        const score = scores[letter];
        if (!score) return;

        // Titel mit farbigem Punkt statt Emoji (Farben aus global.css)
        const dot = document.createElement("span");
        dot.className = "score-dot score-dot-" + letter.toLowerCase();
        title.replaceChildren(dot, score.title);

        text.textContent = score.text;

        // gewählten Buchstaben markieren
        buttons.forEach(button => {
            button.setAttribute("aria-pressed", String(button.dataset.score === letter));
        });

        box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }

    buttons.forEach(button => {
        button.addEventListener("click", () => showNutriScore(button.dataset.score));
    });

});
