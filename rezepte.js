/* =====================================================
   UNIBITE – REZEPTE (rezepte.html + Mahlzeit-Seiten)
   rezepte.html: drehender Teller, darunter vier Karten zu den
   Mahlzeit-Seiten. fruehstueck.html, mittagessen.html,
   abendessen.html und snacks.html zeigen ihre Rezepte
   (data-meal im HTML) mit Filter.
   1. Drehender Teller (nur rezepte.html)
   2. Rezeptkarten der Mahlzeit (nur Mahlzeit-Seiten)
   3. Filter nach Ernährungsform
   4. Sprung per Adresse (z. B. fruehstueck.html#vegan)
   (Die Rezepte selbst stehen in rezepte-daten.js,
    Navigation / Handy-Menü: siehe nav.js)
===================================================== */


const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- 1. Drehender Teller ----------
   Der Teller macht genau eine volle Drehung, bis seine Unterkante
   beim Scrollen im Bild ist. Danach folgen die Karten. */

const recipeHero = document.querySelector(".recipe-hero");
const recipeStage = document.querySelector(".recipe-stage");

// Teller liegt 15 % über der Unterkante der Bühne (global.css 9.1)
const PLATE_BOTTOM = 0.85;

// mindestens so viele Pixel Scrollweg für eine Drehung, damit sie auf
// kleinen Bildschirmen nicht zu schnell ist (höchstens bis zum Seitenende)
const MIN_DISTANCE = 700;

if (recipeHero && recipeStage && !reduceMotion) {
    let ticking = false;

    function updateSpin() {
        ticking = false;
        const rect = recipeStage.getBoundingClientRect();
        const plateBottom = rect.top + window.scrollY + rect.height * PLATE_BOTTOM;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const distance = Math.max(plateBottom - window.innerHeight + 40, Math.min(MIN_DISTANCE, maxScroll));
        if (distance <= 0) return;                // Seite lässt sich nicht scrollen
        const progress = Math.min(window.scrollY / distance, 1);

        recipeHero.style.setProperty("--spin", progress * 360 + "deg");
    }

    function requestSpin() {
        if (!ticking) {
            requestAnimationFrame(updateSpin);
            ticking = true;
        }
    }

    window.addEventListener("scroll", requestSpin, { passive: true });
    window.addEventListener("resize", requestSpin);
    updateSpin();
}


/* ---------- 2.–4. nur auf den Mahlzeit-Seiten ---------- */

const groupsContainer = document.querySelector("#recipeGroups");

if (groupsContainer) {

    /* ---------- 2. Rezeptkarten ---------- */

    const emptyBox = document.querySelector("#recipeEmpty");
    const pageMeal = groupsContainer.dataset.meal;   // z. B. "fruehstueck"

    function renderRecipes(filter) {
        const list = RECIPES.filter(recipe =>
            recipe.meal === pageMeal && (filter === "alle" || recipe.tags.includes(filter))
        );

        groupsContainer.innerHTML = list.length === 0 ? "" : `
            <section class="recipe-group" id="${pageMeal}">
                <div class="recipe-group-head">
                    <h2>${MEALS[pageMeal]}</h2>
                    <span class="recipe-group-count">${list.length} ${list.length === 1 ? "REZEPT" : "REZEPTE"}</span>
                </div>
                <div class="recipe-grid">
                    ${list.map(recipeCard).join("")}
                </div>
            </section>`;

        emptyBox.hidden = list.length > 0;
    }


    /* ---------- 3. Filter ---------- */

    const filterButtons = [...document.querySelectorAll("#recipeFilter .pill")];

    function setFilter(button) {
        filterButtons.forEach(b => {
            b.classList.toggle("active", b === button);
            b.setAttribute("aria-pressed", String(b === button));   // für Screenreader
        });
        renderRecipes(button.dataset.filter);
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => setFilter(button));
    });

    renderRecipes("alle");


    /* ---------- 4. Sprung per Adresse ----------
       #vegan, #glutenfrei, #alle … (Dropdown in der Navigation und
       Karten im Seitenkopf) → Filter setzen und zur Liste springen */

    function handleHash() {
        const hash = decodeURIComponent(window.location.hash.slice(1)).toLowerCase();
        const button = filterButtons.find(b => b.dataset.filter.toLowerCase() === hash);
        if (!button) return;

        setFilter(button);
        document.querySelector("#recipeFilter")
            .scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }

    // kurz warten, bis die Bilder die Höhe der Seite festgelegt haben
    window.addEventListener("load", handleHash);
    window.addEventListener("hashchange", handleHash);

    // Klick auf einen Link mit derselben Adresse (z. B. zweimal „Vegan“):
    // der Browser meldet dann kein hashchange, darum hier selbst auslösen
    document.querySelectorAll('a[href*="#"]').forEach(link => {
        link.addEventListener("click", () => {
            if (link.pathname === window.location.pathname && link.hash === window.location.hash) {
                handleHash();
            }
        });
    });
}
