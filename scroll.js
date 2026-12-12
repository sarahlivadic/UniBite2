/* =====================================================================
   UNIBITE – scroll.js (alle Seiten)
   Elemente beim Scrollen einblenden – auf der Startseite und auf allen
   Unterseiten. Gibt es einen Bereich auf einer Seite nicht, wird er
   einfach übersprungen.
   Navigation, Handy-Menü und Jahr im Footer: siehe nav.js
   Einbinden: <script src="scroll.js"></script> als LETZTES Script,
   damit Rezeptkarten (rezepte.js / rezept.js) schon da sind.
===================================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       EINBLENDEN BEIM SCROLLEN
    ======================================== */

    const revealGroups = [

        /* ---------- Startseite ---------- */

        // Intro
        ".intro > *",

        // Nutrition-Teaser (Bild bekommt unten eigene Animation)
        ".feature-heading",
        ".feature-card",

        // Ziele
        ".planner-intro",
        ".goal-heading",
        ".goal-card",
        ".planner-bottom",

        // Rezepte
        ".recipes-header",
        ".category-card",

        // Journal / News
        ".news-intro",
        ".news-ticker",
        ".news-feature",
        ".news-item",
        ".news-footer",

        /* ---------- Unterseiten: Seitenkopf ---------- */

        ".page-heading",
        ".page-steps > li",

        /* ---------- Ernährungsberater + Studentenleben ---------- */

        // Titel + Einleitungen der Abschnitte
        ".pyramid-intro",
        ".food-group-heading",
        ".nutri-score-intro",
        ".myths-intro",
        ".column-heading",

        // Pyramide + Nutri-Score
        ".food-pyramid-container",
        ".pyramid-legend",
        ".nutri-score-visual",
        ".nutri-score-explanation",
        ".nutri-score-legend",
        ".nutri-score-disclaimer",

        // Karten (die Mikrobiom-Karten haben eine eigene Animation in mikrobiom.js)
        ".food-group-card:not(.microbiome-card)",
        ".knowledge-card",

        // Abschluss-Boxen + „Nach oben“
        ".pyramid-conclusion",
        ".myths-conclusion",
        ".to-top",

        /* ---------- Gesundheitsrechner ---------- */

        ".calc-section-head",
        ".goal-option",
        ".calc-card",
        ".calc-disclaimer",

        /* ---------- Rezepte ---------- */

        ".recipe-intro",
        ".filter-label",
        ".pill-row",
        ".recipe-group-head",
        ".recipe-card",
        ".recipe-detail-top > *",
        ".recipe-detail-body > *",

        /* ---------- Footer (alle Seiten) ---------- */

        ".footer-top",
        ".footer-bottom"
    ];

    // Karten, die leicht versetzt erscheinen
    const staggered = [
        ".goal-card",
        ".category-card",
        ".news-item",
        ".page-steps > li",
        ".food-group-card",
        ".knowledge-card",
        ".goal-option",
        ".calc-card",
        ".recipe-card"
    ].join(", ");

    revealGroups.forEach(selector => {

        document.querySelectorAll(selector).forEach(element => {

            element.classList.add("reveal");

            // Verzögerung nach der Position in der eigenen Reihe,
            // damit jede Kartenreihe von links nach rechts erscheint
            if (element.matches(staggered)) {
                const position = Array.from(element.parentElement.children).indexOf(element);
                if (position % 3 === 1) element.classList.add("reveal-delay-1");
                if (position % 3 === 2) element.classList.add("reveal-delay-2");
            }
        });
    });


    /* ========================================
       BILD-ANIMATION
    ======================================== */

    document.querySelectorAll(".feature-image").forEach(image => {
        image.classList.add("scroll-image");
    });


    /* ========================================
       INTERSECTION OBSERVER
    ======================================== */

    const animatedElements = document.querySelectorAll(".reveal, .scroll-image");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, activeObserver) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const element = entry.target;
                        element.classList.add("visible");
                        activeObserver.unobserve(element);

                        // nach dem Einblenden Verzögerung entfernen,
                        // damit der Hover-Effekt sofort reagiert
                        element.addEventListener("transitionend", () => {
                            element.classList.remove("reveal-delay-1", "reveal-delay-2", "reveal-delay-3");
                        }, { once: true });
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        animatedElements.forEach(element => observer.observe(element));

    } else {
        animatedElements.forEach(element => element.classList.add("visible"));
    }

});
