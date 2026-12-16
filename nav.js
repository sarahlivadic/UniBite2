/* =====================================================================
   UNIBITE – nav.js (für ALLE Seiten)
   - Navigation beim Scrollen dunkler (Klasse .scrolled)
   - Handy-Menü öffnen/schließen
   - aktuelles Jahr im Footer
   - „Startseite“ führt zurück zur Karte, über die man gekommen ist
   In jeder HTML-Datei vor dem seiteneigenen Skript einbinden:
   <script src="nav.js"></script>
===================================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.querySelector(".navbar");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const year = document.querySelector("#year");


    /* ---------- Jahr im Footer ---------- */

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* ---------- Navigation beim Scrollen ---------- */

    function updateNavbar() {
        navbar.classList.toggle("scrolled", window.scrollY > 30);
    }

    if (navbar) {
        updateNavbar();                       // auch beim Laden prüfen
        window.addEventListener("scroll", updateNavbar, { passive: true });
    }


    /* ---------- Handy-Menü ---------- */

    if (menuToggle && navLinks) {

        function setMenu(open) {
            navLinks.classList.toggle("open", open);
            menuToggle.setAttribute("aria-expanded", String(open));
            menuToggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
        }

        menuToggle.addEventListener("click", () => {
            setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
        });

        // Menü nach Klick auf einen Link schließen
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => setMenu(false));
        });

        // Menü mit Escape schließen
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") setMenu(false);
        });
    }


    /* ---------- Zurück zur Karte auf der Startseite ----------
       Klick auf eine Karte der Startseite merkt sich ihre id (oder die id
       des Abschnitts). Auf den Unterseiten wird „Startseite“ damit zum
       Sprunglink, z. B. index.html#karte-ernaehrung.
       Gilt nur, solange der Browser-Tab offen ist (sessionStorage). */

    const STORAGE_KEY = "startseite-karte";
    const isHome = document.querySelector("#home") !== null;

    if (isHome) {
        document.querySelectorAll('main a[href*=".html"]:not([target])').forEach(link => {
            link.addEventListener("click", () => {
                sessionStorage.setItem(STORAGE_KEY, link.closest("[id]").id);
            });
        });

        // über die Navigation weg: „Startseite“ führt wieder nach ganz oben
        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => sessionStorage.removeItem(STORAGE_KEY));
        });
    } else {
        const card = sessionStorage.getItem(STORAGE_KEY);
        const homeLink = document.querySelector('.nav-links > a[href="index.html"]');

        if (card && homeLink) homeLink.href = "index.html#" + card;
    }

});
