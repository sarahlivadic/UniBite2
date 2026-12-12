/* =====================================================
   UNIBITE – REZEPT-DETAILSEITE (rezept.html)
   Liest die ID aus der Adresse (rezept.html?id=…),
   sucht das Rezept in rezepte-daten.js und zeigt es an.
   1. Rezept suchen
   2. Seite aufbauen
   3. Zutaten abhaken
   Navigation / Handy-Menü: siehe nav.js
===================================================== */


/* ---------- 1. Rezept suchen ---------- */

const detail = document.querySelector("#recipeDetail");
const recipeId = new URLSearchParams(window.location.search).get("id");
const recipe = RECIPES.find(item => item.id === recipeId);


/* ---------- 2. Seite aufbauen ---------- */

if (!recipe) {
    detail.innerHTML = `
        <div class="recipe-not-found">
            <h1>Rezept nicht gefunden</h1>
            <p class="recipe-detail-subtitle">Dieses Rezept gibt es leider nicht (mehr).</p>
            <a class="recipe-back" href="rezepte.html">← ZURÜCK ZU DEN REZEPTEN</a>
        </div>`;
} else {
    document.title = `${recipe.title} – UniBite`;

    const tags = recipe.tags
        .map(tag => `<span class="recipe-chip">${tag}</span>`)
        .join("");

    // "Vitamin D 4.3 µg · 86 %" → Tabellenzeile: Vitamin | Menge | Tagesbedarf
    // Dezimalpunkt wird zum deutschen Komma (4.3 → 4,3)
    const vitamins = recipe.vitamins.map(entry => {
        const [nameAmount, percent] = entry.split(" · ");
        const [, name, amount] = nameAmount.match(/^(.*?)\s([\d.]+\s*\S+)$/) || [, nameAmount, ""];
        return `<tr><td>${name}</td><td>${amount.replace(/(\d)\.(\d)/g, "$1,$2")}</td><td>${percent || ""}</td></tr>`;
    }).join("");

    // Zutaten als Checkliste – auch mit Tastatur bedienbar (Tab + Leertaste)
    const ingredients = recipe.ingredients
        .map(item => `<li role="checkbox" aria-checked="false" tabindex="0">${item}</li>`)
        .join("");
    const steps = recipe.steps.map(step => `<li>${step}</li>`).join("");

    // Bis zu 4 weitere Rezepte derselben Mahlzeit
    const more = RECIPES
        .filter(item => item.meal === recipe.meal && item.id !== recipe.id)
        .slice(0, 4);

    detail.innerHTML = `
        <a class="recipe-back" href="${recipe.meal}.html">← ZURÜCK ZU ${MEALS[recipe.meal].toUpperCase()}</a>

        <div class="recipe-detail-top">
            <div class="recipe-detail-image">
                <img src="${recipe.image}" alt="${recipe.title}">
            </div>

            <div class="recipe-detail-info">
                <span class="eyebrow">${MEALS[recipe.meal].toUpperCase()}</span>
                <h1>${recipe.title}</h1>
                ${recipe.subtitle ? `<p class="recipe-detail-subtitle">${recipe.subtitle}</p>` : ""}

                <div class="recipe-detail-tags">${tags}</div>

                <div class="recipe-portion">
                    <span>PORTION</span> ${recipe.portion}
                </div>

                <div class="nutrition-tiles">
                    <div><strong>${recipe.kcal}</strong><span>kcal</span></div>
                    <div><strong>${recipe.protein} g</strong><span>Protein</span></div>
                    <div><strong>${recipe.carbs} g</strong><span>KH</span></div>
                    <div><strong>${recipe.fat} g</strong><span>Fett</span></div>
                    <div><strong>${recipe.fiber} g</strong><span>Ballast&shy;stoffe</span></div>
                </div>
                <p class="recipe-estimate">Nährwerte pro Portion, Schätzwerte.</p>

                ${vitamins ? `
                <div class="recipe-vitamins">
                    <h2>Vitamine</h2>
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Vitamin</th>
                                <th scope="col">Menge</th>
                                <th scope="col">Tagesbedarf</th>
                            </tr>
                        </thead>
                        <tbody>${vitamins}</tbody>
                    </table>
                </div>` : ""}
            </div>
        </div>

        <div class="recipe-detail-body">
            <div class="recipe-section">
                <h2>Zutaten</h2>
                <span class="recipe-section-hint">Zum Abhaken antippen</span>
                <ul class="ingredient-list">${ingredients}</ul>
            </div>

            <div class="recipe-section">
                <h2>Zubereitung</h2>
                <span class="recipe-section-hint">${recipe.steps.length} Schritte</span>
                <ol class="step-list">${steps}</ol>
            </div>
        </div>

        ${more.length ? `
        <div class="recipe-more">
            <div class="recipe-group-head">
                <div>
                    <span class="eyebrow">MEHR ${MEALS[recipe.meal].toUpperCase()}</span>
                    <h2>Das könnte dir auch schmecken</h2>
                </div>
            </div>
            <div class="recipe-grid">${more.map(recipeCard).join("")}</div>
        </div>` : ""}

        <p class="note">
            Alle Nährwerte sind Schätzwerte pro Portion. Je nach verwendetem Produkt,
            Marke und Zubereitung können die tatsächlichen Nährwerte abweichen.
        </p>`;
}


/* ---------- 3. Zutaten abhaken ---------- */

document.querySelectorAll(".ingredient-list li").forEach(item => {

    function toggle() {
        const done = item.classList.toggle("done");
        item.setAttribute("aria-checked", String(done));
    }

    item.addEventListener("click", toggle);

    item.addEventListener("keydown", event => {
        if (event.key === " " || event.key === "Enter") {
            event.preventDefault();          // Leertaste soll nicht scrollen
            toggle();
        }
    });
});
