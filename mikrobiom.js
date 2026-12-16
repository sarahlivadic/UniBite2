/* =====================================================================
   UNIBITE – mikrobiom.js (nur ernaehrung-gesundheit.html)
   Der Darm im Abschnitt „Darmgesundheit“ füllt sich beim Scrollen
   mit Mikroorganismen. Gleichzeitig gleiten die Textkarten daneben
   nacheinander herein (Klasse .is-active, Gestaltung in global.css 10.7).
   Ohne JavaScript oder bei „weniger Bewegung“ ist der Darm sofort
   ganz gefüllt und alle Karten sind normal sichtbar.
===================================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const box   = document.getElementById("mikrobiom");
    const fill  = box && box.querySelector(".gut-fill");
    if (!box || !fill) return;

    const figure = box.querySelector(".microbiome-figure");
    const cards = box.querySelectorAll(".microbiome-card");

    const length = fill.getTotalLength();
    fill.style.strokeDasharray = length;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
        fill.style.strokeDashoffset = 0;
        return;
    }

    // ab hier dürfen die Karten animiert werden
    box.classList.add("is-animated");

    let ticking = false;

    function update() {
        const rect = box.getBoundingClientRect();
        const vh = window.innerHeight;

        // Desktop + Tablet: Darm bleibt neben dem Text stehen (sticky)
        // 0 = Blockanfang erreicht 65 % der Fensterhöhe, 1 = Blockende erreicht 85 %
        let progress = (vh * 0.65 - rect.top) / (rect.height - vh * 0.2);

        // Handy: Darm scrollt mit, darum füllt er sich, solange er im Bild ist
        // 0 = Oberkante des Darms bei 75 % der Fensterhöhe, 1 = bei 20 %
        if (getComputedStyle(figure).position !== "sticky") {
            progress = (vh * 0.75 - figure.getBoundingClientRect().top) / (vh * 0.55);
        }

        const p = Math.min(1, Math.max(0, progress));

        fill.style.strokeDashoffset = length * (1 - p);

        // Karte ist aktiv, solange sie im mittleren Bereich des Fensters steht
        cards.forEach(card => {
            const r = card.getBoundingClientRect();
            card.classList.toggle("is-active", r.top < vh * 0.8 && r.bottom > vh * 0.2);
        });

        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
});
