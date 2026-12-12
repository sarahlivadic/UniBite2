/* =====================================================
   UNIBITE – REZEPT-DATEN
   Alle Rezepte aus unserer Rezeptsammlung (PDF).
   Wird von rezepte.html (Übersicht), den Mahlzeit-Seiten
   (fruehstueck/mittagessen/abendessen/snacks.html) und
   rezept.html (Detailseite) benutzt.

   Neues Rezept hinzufügen: einen Block { … } kopieren,
   Werte ändern, "id" muss eindeutig sein (ohne Leerzeichen).
   Bild ändern: Pfad bei "image" anpassen.
===================================================== */

const MEALS = {
    fruehstueck: "Frühstück",
    mittagessen: "Mittagessen",
    abendessen: "Abendessen",
    snacks: "Snacks"
};

const RECIPES = [
    {
        id: "spinat-feta-omelett",
        meal: "fruehstueck",
        title: "Spinat-Feta-Omelett",
        subtitle: "Low Carb, in 10 Minuten fertig",
        image: "Bilder/rezepte/spinat-feta-omelett.jpg",
        portion: "1 Portion",
        kcal: 405, protein: 30, carbs: 4, fat: 30, fiber: 2,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin K 261 µg · 347 %", "Folat 219 µg · 110 %", "Vitamin D 4.3 µg · 86 %", "Vitamin A 666 µg · 83 %", "Vitamin B2 1.2 mg · 83 %"],
        ingredients: [
            "3 Eier",
            "50 g Babyspinat",
            "40 g Feta",
            "6 Cherrytomaten (ca. 80 g)",
            "1 TL Olivenöl",
            "Pfeffer, Schnittlauch",
            "optional: 1 Scheibe Sauerteigbrot (wie im Foto, ca. +80 kcal, +15 g KH)"
        ],
        steps: [
            "Eier verquirlen und mit Pfeffer würzen.",
            "Öl in einer beschichteten Pfanne erhitzen und den Spinat kurz zusammenfallen lassen.",
            "Eier darübergießen und bei niedriger Hitze 3–4 Min. stocken lassen.",
            "Feta und halbierte Tomaten auf eine Hälfte geben, das Omelett zusammenklappen und mit Schnittlauch servieren."
        ]
    },
    {
        id: "bagel-mit-raeucherlachs-huettenkaese-dill-creme-gurke",
        meal: "fruehstueck",
        title: "Bagel mit Räucherlachs, Hüttenkäse-Dill-Creme & Gurke",
        subtitle: "",
        image: "Bilder/rezepte/bagel-mit-raeucherlachs-huettenkaese-dill-creme-gurke.jpg",
        portion: "2 Portionen (1 Bagel pro Person)",
        kcal: 450, protein: 32, carbs: 52, fat: 13, fiber: 3,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin D 3.4 µg · 67 %", "Folat 64 µg · 32 %", "Vitamin B1 0.26 mg · 23 %", "Vitamin B6 0.32 mg · 23 %", "Vitamin B2 0.3 mg · 21 %"],
        ingredients: [
            "2 Bagels (z. B. mit Everything-Topping)",
            "150 g Hüttenkäse",
            "1 EL frischer Dill, 1 TL Zitronensaft",
            "100 g Räucherlachs",
            "60 g Gurke in Scheiben",
            "2 Scheiben Bacon, knusprig gebraten",
            "Pfeffer, Everything-Gewürz"
        ],
        steps: [
            "Hüttenkäse mit Dill, Zitronensaft und Pfeffer vermengen.",
            "Bacon in einer Pfanne knusprig braten und auf Küchenpapier abtropfen lassen.",
            "Bagels halbieren und leicht toasten.",
            "Untere Hälfte mit der Creme bestreichen, Lachs, Gurke und Bacon darauflegen, mit etwas Creme und Dill abschließen und Deckel aufsetzen."
        ]
    },
    {
        id: "protein-toast-mit-ruehrei-gurke",
        meal: "fruehstueck",
        title: "Protein-Toast mit Rührei & Gurke",
        subtitle: "Vollkornbrot mit Cottage Cheese und Kürbiskernen",
        image: "Bilder/rezepte/protein-toast-mit-ruehrei-gurke.jpg",
        portion: "2 belegte Brotscheiben",
        kcal: 490, protein: 30, carbs: 41, fat: 22, fiber: 8,
        tags: ["Abnehmen"],
        vitamins: ["Folat 128 µg · 64 %", "Vitamin D 2.8 µg · 56 %", "Vitamin B2 0.75 mg · 54 %", "Vitamin A 233 µg · 29 %", "Vitamin B1 0.29 mg · 26 %"],
        ingredients: [
            "2 Scheiben Vollkorn- oder Roggenbrot (ca. 100 g)",
            "2 Eier",
            "50 g Cottage Cheese",
            "80 g Gurke",
            "10 g Kürbiskerne",
            "Salz, Pfeffer und Kräuter",
            "Etwas Paprikapulver"
        ],
        steps: [
            "Brot toasten oder nach Wunsch frisch verwenden.",
            "Eier verquirlen, würzen und in einer beschichteten Pfanne als Rührei stocken lassen.",
            "Cottage Cheese auf den Brotscheiben verteilen.",
            "Rührei daraufgeben und Gurke in Scheiben darauf anrichten.",
            "Mit Kürbiskernen, Kräutern und etwas Paprikapulver garnieren."
        ]
    },
    {
        id: "protein-pancakes-mit-joghurt-blaubeeren-walnuessen",
        meal: "fruehstueck",
        title: "Protein-Pancakes mit Joghurt, Blaubeeren & Walnüssen",
        subtitle: "",
        image: "Bilder/rezepte/protein-pancakes-mit-joghurt-blaubeeren-walnuessen.jpg",
        portion: "6 Pancakes = 2 Portionen (1 Portion = 3 Pancakes)",
        kcal: 625, protein: 31, carbs: 59, fat: 28, fiber: 8,
        tags: ["Zunehmen"],
        vitamins: ["Folat 119 µg · 60 %", "Vitamin B2 0.78 mg · 56 %", "Vitamin B1 0.46 mg · 42 %", "Vitamin B6 0.45 mg · 32 %", "Vitamin D 1.5 µg · 30 %"],
        ingredients: [
            "2 Eier",
            "1 reife Banane",
            "100 g Haferflocken, fein gemahlen",
            "150 g Skyr oder Magerquark",
            "50 ml Milch",
            "1 TL Backpulver, 1 Prise Salz",
            "5 g Butter/Öl zum Braten",
            "Topping: 200 g griechischer Joghurt (10 % Fett), 60 g Blaubeeren, 20 g Walnüsse, 2 TL Honig, etwas Puderzucker"
        ],
        steps: [
            "Banane zerdrücken und mit Eiern, Skyr und Milch glatt verrühren.",
            "Haferflocken, Backpulver und Salz unterrühren, Teig 5 Min. quellen lassen.",
            "In einer beschichteten Pfanne bei mittlerer Hitze kleine Pancakes backen (ca. 2 Min. pro Seite).",
            "Mit Joghurt, Blaubeeren und Walnüssen belegen, mit Honig beträufeln und mit Puderzucker bestäuben."
        ]
    },
    {
        id: "protein-fruehstuecksteller-mit-huettenkaese-und-ei",
        meal: "fruehstueck",
        title: "Protein-Frühstücksteller mit Hüttenkäse und Ei",
        subtitle: "",
        image: "Bilder/rezepte/protein-fruehstuecksteller-mit-huettenkaese-und-ei.jpg",
        portion: "1 Portion",
        kcal: 740, protein: 46, carbs: 36, fat: 44, fiber: 11,
        tags: ["Zunehmen"],
        vitamins: ["Folat 204 µg · 102 %", "Vitamin C 75 mg · 94 %", "Vitamin K 66 µg · 89 %", "Vitamin B2 0.99 mg · 71 %", "Vitamin D 2.9 µg · 57 %"],
        ingredients: [
            "1 Scheibe Vollkornbrot (ca. 60 g)",
            "100 g Hüttenkäse",
            "2 Eier",
            "100 g Geflügelwürstchen",
            "½ Avocado",
            "1 Kiwi",
            "Eine Handvoll Sprossen oder Blattgrün",
            "Salz, Pfeffer und Chiliflocken"
        ],
        steps: [
            "Eier 6–8 Minuten kochen, kalt abschrecken und halbieren.",
            "Geflügelwürstchen in einer beschichteten Pfanne rundherum braten, bis sie vollständig durchgegart und goldbraun sind.",
            "Vollkornbrot toasten und mit Hüttenkäse bestreichen.",
            "Avocado und Kiwi schneiden. Mit Eiern, Würstchen und Sprossen auf einem Teller anrichten.",
            "Mit Pfeffer und nach Wunsch Chiliflocken würzen."
        ]
    },
    {
        id: "herzhafte-toast-trilogie",
        meal: "fruehstueck",
        title: "Herzhafte Toast-Trilogie",
        subtitle: "Drei Varianten: Ei & Rührei · Avocado & Tomate · Champignons",
        image: "Bilder/rezepte/herzhafte-toast-trilogie.jpg",
        portion: "1 große Portion (3 belegte Brotscheiben)",
        kcal: 760, protein: 38, carbs: 61, fat: 37, fiber: 18,
        tags: ["Zunehmen"],
        vitamins: ["Folat 242 µg · 121 %", "Vitamin B2 1.5 mg · 108 %", "Vitamin K 50 µg · 66 %", "Vitamin D 3.1 µg · 61 %", "Vitamin B6 0.71 mg · 51 %"],
        ingredients: [
            "3 Scheiben Vollkorn- oder Sauerteigbrot",
            "2 Eier und 1 zusätzliches Eiweiß (für Rührei und Scheiben)",
            "½ Avocado, 6–8 Cherrytomaten",
            "100 g Champignons, 30 g Feta",
            "1 TL Olivenöl, 2 EL gehackte Kräuter",
            "Salz, Pfeffer, Paprikapulver und etwas Zitronensaft"
        ],
        steps: [
            "Brot goldbraun toasten.",
            "Für den ersten Toast Eier in wenig Öl zu Rührei braten und zusammen mit gekochten Eierscheiben und Kräutern auf dem Brot verteilen.",
            "Avocado zerdrücken, mit Zitronensaft, Salz und Pfeffer würzen und auf die zweite Scheibe streichen. Tomaten halbieren und daraufgeben.",
            "Champignons in Scheiben schneiden und in einer Pfanne kräftig anbraten. Auf die dritte Scheibe geben, Feta darüberbröseln und mit Kräutern garnieren."
        ]
    },
    {
        id: "tofu-ruehrei-mit-spinat-cherrytomaten",
        meal: "fruehstueck",
        title: "Tofu-Rührei mit Spinat & Cherrytomaten",
        subtitle: "Veganes Eiweiß-Frühstück, ganz ohne Brot",
        image: "Bilder/rezepte/tofu-ruehrei-mit-spinat-cherrytomaten.jpg",
        portion: "1 Portion",
        kcal: 330, protein: 31, carbs: 8, fat: 19, fiber: 5,
        tags: ["Vegan"],
        vitamins: ["Vitamin K 318 µg · 424 %", "Folat 230 µg · 115 %", "Vitamin C 45 mg · 56 %", "Vitamin A 350 µg · 44 %", "Vitamin B1 0.44 mg · 40 %", "Vitamin B2 0.49 mg · 35 %"],
        ingredients: [
            "180 g Tofu natur",
            "60 g Babyspinat",
            "6 Cherrytomaten (ca. 80 g)",
            "1 TL Olivenöl",
            "1 EL Hefeflocken (ca. 8 g)",
            "½ TL Kurkuma, Paprikapulver, Salz, Pfeffer",
            "1 EL Schnittlauch"
        ],
        steps: [
            "Tofu trocken tupfen und mit einer Gabel grob zerbröseln.",
            "Öl in einer beschichteten Pfanne erhitzen, Tofu 4–5 Min. bei mittlerer Hitze anbraten und mit Kurkuma, Paprikapulver, Salz und Pfeffer würzen.",
            "Spinat und halbierte Tomaten zugeben und 2 Min. mitgaren, bis der Spinat zusammenfällt.",
            "Hefeflocken unterrühren und mit Schnittlauch bestreut servieren."
        ]
    },
    {
        id: "vegane-protein-overnight-oats-mit-beeren",
        meal: "fruehstueck",
        title: "Vegane Protein-Overnight-Oats mit Beeren",
        subtitle: "Am Vorabend vorbereiten – morgens nur noch toppen",
        image: "Bilder/rezepte/vegane-protein-overnight-oats-mit-beeren.jpg",
        portion: "1 Portion",
        kcal: 660, protein: 44, carbs: 48, fat: 27, fiber: 19,
        tags: ["Vegan"],
        vitamins: ["Folat 140 µg · 70 %", "Vitamin B1 0.64 mg · 58 %", "Vitamin E 6 mg · 50 %", "Vitamin B2 0.45 mg · 32 %", "Vitamin C 25 mg · 32 %", "Vitamin B6 0.37 mg · 27 %"],
        ingredients: [
            "60 g zarte Haferflocken",
            "200 g Sojajoghurt (ungesüßt)",
            "150 ml Sojadrink",
            "20 g veganes Proteinpulver (Vanille)",
            "10 g Chiasamen",
            "100 g Himbeeren (frisch oder TK)",
            "15 g Erdnussmus, 5 g Mandelblättchen"
        ],
        steps: [
            "Haferflocken, Chiasamen, Proteinpulver und Sojadrink in einem Glas verrühren.",
            "Sojajoghurt unterrühren und über Nacht (mind. 4 Std.) abgedeckt in den Kühlschrank stellen.",
            "Morgens umrühren, bei Bedarf einen Schuss Sojadrink ergänzen.",
            "Mit Himbeeren, Mandelblättchen und Erdnussmus toppen."
        ]
    },
    {
        id: "vegane-bananen-haferbrei-bowl",
        meal: "fruehstueck",
        title: "Vegane Bananen-Haferbrei-Bowl",
        subtitle: "Warmer Haferbrei mit karamellisierter Banane, Haselnüssen & Schokolade",
        image: "Bilder/rezepte/vegane-bananen-haferbrei-bowl.jpg",
        portion: "1 Portion",
        kcal: 690, protein: 26, carbs: 73, fat: 30, fiber: 14,
        tags: ["Vegan"],
        vitamins: ["Folat 123 µg · 62 %", "Vitamin B1 0.63 mg · 58 %", "Vitamin B6 0.69 mg · 50 %", "Vitamin E 5.5 mg · 46 %", "Vitamin B2 0.47 mg · 34 %"],
        ingredients: [
            "70 g zarte Haferflocken",
            "250 ml Sojadrink",
            "1 Banane (ca. 100 g)",
            "20 g Erdnussmus",
            "10 g Haselnüsse, gehackt",
            "1 TL Ahornsirup (zum Karamellisieren)",
            "10 g Zartbitterschokolade (vegan), gehackt; 1 Prise Zimt und Salz"
        ],
        steps: [
            "Haferflocken mit Sojadrink, Salz und Zimt 4–5 Min. unter Rühren köcheln, bis der Brei cremig ist.",
            "Eine halbe Banane zerdrücken und unterrühren.",
            "Restliche Banane in Scheiben mit dem Ahornsirup 1–2 Min. in einer Pfanne karamellisieren.",
            "Haferbrei in eine Schale füllen und mit Banane, Erdnussmus, Haselnüssen und Schokolade toppen."
        ]
    },
    {
        id: "fruchtige-smoothie-bowl",
        meal: "fruehstueck",
        title: "Fruchtige Smoothie-Bowl",
        subtitle: "",
        image: "Bilder/rezepte/fruchtige-smoothie-bowl.jpg",
        portion: "1 große Portion",
        kcal: 460, protein: 19, carbs: 69, fat: 8, fiber: 16,
        tags: ["Vegetarisch"],
        vitamins: ["Vitamin C 143 mg · 179 %", "Vitamin K 62 µg · 83 %", "Folat 135 µg · 68 %", "Vitamin B6 0.65 mg · 47 %", "Vitamin E 4.2 mg · 35 %", "Vitamin B2 0.44 mg · 31 %"],
        ingredients: [
            "150 g gemischte Beeren (gern tiefgekühlt)",
            "½–1 Banane (ca. 80 g)",
            "100 g Skyr",
            "80 g Mango",
            "½ kleiner Apfel",
            "1 Kiwi",
            "40 g Blaubeeren",
            "25 g Granola",
            "1 TL Hanfsamen oder andere Samen"
        ],
        steps: [
            "Beeren, Banane und Skyr mit einem leistungsstarken Mixer cremig pürieren. Bei Bedarf nur wenig Wasser oder Milch ergänzen.",
            "Die Smoothie-Masse in eine Schüssel füllen.",
            "Apfel, Mango und Kiwi klein schneiden.",
            "Obst, Blaubeeren und Granola dekorativ auf der Bowl verteilen und mit Samen bestreuen."
        ]
    },
    {
        id: "cremige-chia-hafer-bowl-mit-feigen-und-nuessen",
        meal: "fruehstueck",
        title: "Cremige Chia-Hafer-Bowl mit Feigen und Nüssen",
        subtitle: "",
        image: "Bilder/rezepte/cremige-chia-hafer-bowl-mit-feigen-und-nuessen.jpg",
        portion: "1 Portion",
        kcal: 545, protein: 26, carbs: 51, fat: 21, fiber: 12,
        tags: ["Vegetarisch"],
        vitamins: ["Vitamin B2 0.64 mg · 46 %", "Vitamin B1 0.49 mg · 45 %", "Folat 76 µg · 38 %", "Vitamin B6 0.37 mg · 27 %"],
        ingredients: [
            "35 g Haferflocken",
            "12 g Chiasamen",
            "100 ml Milch oder ungesüßter Pflanzendrink",
            "150 g griechischer Joghurt (2 %)",
            "2 frische Feigen (ca. 100 g)",
            "50 g Kirschen oder Beeren",
            "15 g gehackte Nüsse",
            "Zimt nach Geschmack"
        ],
        steps: [
            "Haferflocken und Chiasamen mit der Milch verrühren und mindestens 20 Minuten, besser über Nacht, im Kühlschrank quellen lassen.",
            "Die Mischung in eine Schüssel geben und den Joghurt daneben oder darauf verteilen.",
            "Feigen und Kirschen waschen, schneiden und auf die Bowl geben.",
            "Mit gehackten Nüssen und etwas Zimt bestreuen."
        ]
    },
    {
        id: "bunte-bowl-mit-ei-beeren-und-gemuese",
        meal: "fruehstueck",
        title: "Bunte Bowl mit Ei, Beeren und Gemüse",
        subtitle: "Mit Brokkoli, Kiwi, Brombeeren, Feta und knusprigem Sauerteigbrot",
        image: "Bilder/rezepte/bunte-bowl-mit-ei-beeren-und-gemuese.jpg",
        portion: "1 sättigende Bowl",
        kcal: 555, protein: 28, carbs: 51, fat: 24, fiber: 14,
        tags: ["Vegetarisch"],
        vitamins: ["Vitamin K 138 µg · 184 %", "Vitamin C 138 mg · 172 %", "Folat 225 µg · 112 %", "Vitamin B2 1.2 mg · 84 %", "Vitamin B6 0.58 mg · 41 %"],
        ingredients: [
            "2 Scheiben Sauerteigbrot",
            "1 Ei (pochiert)",
            "100 g Brokkoli",
            "½ Kiwi, 40 g Blaubeeren und 40 g Brombeeren",
            "100 g gebratenes Gemüse oder Pilze",
            "40 g Feta",
            "1 TL Sesam, 1 TL Olivenöl, Salz und Pfeffer"
        ],
        steps: [
            "Brokkoli in Röschen teilen und 4–5 Minuten dämpfen oder in Salzwasser bissfest garen.",
            "Ei pochieren oder wachsweich kochen.",
            "Gemüse bzw. Pilze in einer Pfanne mit Olivenöl anbraten und würzen.",
            "Kiwi und Beeren waschen bzw. schneiden. Alles zusammen mit Feta und Sesam in einer Bowl anrichten.",
            "Mit geröstetem Sauerteigbrot servieren."
        ]
    },
    {
        id: "suesskartoffel-hash-mit-ei-huettenkaese",
        meal: "fruehstueck",
        title: "Süßkartoffel-Hash mit Ei & Hüttenkäse",
        subtitle: "Sättigend, herzhaft und glutenfrei",
        image: "Bilder/rezepte/suesskartoffel-hash-mit-ei-huettenkaese.jpg",
        portion: "1 Portion",
        kcal: 575, protein: 30, carbs: 43, fat: 30, fiber: 7,
        tags: ["Glutenfrei"],
        vitamins: ["Vitamin A 1716 µg · 215 %", "Vitamin C 89 mg · 111 %", "Folat 141 µg · 70 %", "Vitamin B2 0.86 mg · 62 %", "Vitamin D 2.9 µg · 57 %"],
        ingredients: [
            "200 g Süßkartoffel, gewürfelt",
            "2 Eier",
            "100 g Hüttenkäse",
            "40 g rote Paprika",
            "1 Frühlingszwiebel (ca. 15 g)",
            "1 EL Olivenöl",
            "Paprikapulver, Chiliflocken, Salz, Pfeffer"
        ],
        steps: [
            "Süßkartoffelwürfel im Öl 12–15 Min. bei mittlerer Hitze braten, bis sie weich und gebräunt sind.",
            "Paprikawürfel und Gewürze zugeben und 3 Min. mitbraten.",
            "Eier pochieren oder als Spiegelei braten.",
            "Hash in eine Schale geben, Hüttenkäse daraufsetzen, Eier darauflegen und mit Frühlingszwiebel und Chiliflocken bestreuen."
        ]
    },
    {
        id: "chia-joghurt-bowl-mit-brombeeren",
        meal: "fruehstueck",
        title: "Chia-Joghurt-Bowl mit Brombeeren",
        subtitle: "Mit Nussmix, Beeren und Erdnussmus",
        image: "Bilder/rezepte/chia-joghurt-bowl-mit-brombeeren.jpg",
        portion: "1 Frühstücks-Bowl",
        kcal: 590, protein: 23, carbs: 18, fat: 42, fiber: 14,
        tags: ["Glutenfrei"],
        vitamins: ["Vitamin B2 0.62 mg · 44 %", "Folat 73 µg · 36 %", "Vitamin B1 0.35 mg · 32 %", "Vitamin E 3.1 mg · 26 %", "Vitamin K 16 µg · 22 %"],
        ingredients: [
            "25 g Chiasamen",
            "120 ml Milch oder ungesüßter Pflanzendrink",
            "150 g griechischer Joghurt (10 %) oder Skyr (dann ca. +8 g Protein)",
            "60 g Brombeeren",
            "15 g gemischte Nüsse",
            "1 EL Erdnussmus"
        ],
        steps: [
            "Chiasamen mit Milch oder Pflanzendrink verrühren und 5 Minuten quellen lassen. Noch einmal umrühren, damit keine Klümpchen entstehen.",
            "Mindestens 30 Minuten, besser über Nacht, abgedeckt im Kühlschrank quellen lassen.",
            "Chia-Pudding in eine Schüssel geben und den Joghurt daneben oder darauf anrichten.",
            "Brombeeren und Nüsse darübergeben und mit Erdnussmus toppen."
        ]
    },
    {
        id: "haehnchen-mais-salat-in-knackigen-salatblaettern",
        meal: "mittagessen",
        title: "Hähnchen-Mais-Salat in knackigen Salatblättern",
        subtitle: "",
        image: "Bilder/rezepte/haehnchen-mais-salat-in-knackigen-salatblaettern.jpg",
        portion: "1 Portion",
        kcal: 270, protein: 42, carbs: 11, fat: 6, fiber: 3,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin K 82 µg · 110 %", "Folat 141 µg · 70 %", "Vitamin B6 0.86 mg · 62 %", "Vitamin B2 0.33 mg · 24 %", "Vitamin B1 0.25 mg · 23 %"],
        ingredients: [
            "150 g Hähnchenbrustfilet",
            "50 g Mais (abgetropft)",
            "40 g griechischer Joghurt oder Skyr",
            "1 TL Senf",
            "4–5 große Salatblätter (z. B. Romanasalat)",
            "Salz, Pfeffer, Paprikapulver und Zitronensaft"
        ],
        steps: [
            "Hähnchenbrust würzen und in einer Pfanne mit wenig Öl oder in einer Grillpfanne vollständig durchgaren. Anschließend etwas abkühlen lassen.",
            "Hähnchen mit zwei Gabeln zerpflücken oder klein schneiden.",
            "Mit Mais, Joghurt und Senf vermengen. Mit Salz, Pfeffer und Zitronensaft abschmecken.",
            "Salatblätter waschen, trocken tupfen und mit der Hähnchen-Mischung füllen."
        ]
    },
    {
        id: "cottage-cheese-pizza",
        meal: "mittagessen",
        title: "Cottage-Cheese-Pizza",
        subtitle: "Proteinreicher Boden mit Spinat – optional mit Schinken",
        image: "Bilder/rezepte/cottage-cheese-pizza.jpg",
        portion: "1 kleine Pizza",
        kcal: 495, protein: 39, carbs: 32, fat: 22, fiber: 6,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin K 105 µg · 140 %", "Folat 151 µg · 76 %", "Vitamin B2 0.8 mg · 57 %", "Vitamin A 386 µg · 48 %", "Vitamin B1 0.38 mg · 34 %"],
        ingredients: [
            "150 g Cottage Cheese",
            "1 Ei",
            "40 g Hafermehl oder fein gemahlene Haferflocken",
            "2–3 EL passierte Tomaten",
            "40 g geriebener Mozzarella",
            "optional: 40 g magerer Kochschinken",
            "Spinat oder Basilikum, 6 Cherrytomaten (halbiert)",
            "Oregano, Salz und Pfeffer"
        ],
        steps: [
            "Cottage Cheese, Ei und Hafermehl zu einem Teig verrühren.",
            "Auf Backpapier rund und möglichst gleichmäßig zu einem Pizzaboden verstreichen.",
            "Bei 200 °C etwa 15–20 Minuten vorbacken, bis der Boden stabil ist.",
            "Mit passierten Tomaten bestreichen. Mozzarella, Spinat und halbierte Cherrytomaten (optional Schinken) darauf verteilen.",
            "Weitere 5–8 Minuten backen, bis der Käse geschmolzen und leicht gebräunt ist."
        ]
    },
    {
        id: "gruene-rigatoni-mit-brokkoli-huettenkaese-sauce",
        meal: "mittagessen",
        title: "Grüne Rigatoni mit Brokkoli-Hüttenkäse-Sauce",
        subtitle: "Cremig ohne Sahne – mit Parmesan",
        image: "Bilder/rezepte/gruene-rigatoni-mit-brokkoli-huettenkaese-sauce.jpg",
        portion: "1 Portion",
        kcal: 525, protein: 33, carbs: 58, fat: 15, fiber: 8,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin K 214 µg · 285 %", "Vitamin C 184 mg · 230 %", "Folat 239 µg · 120 %", "Vitamin B2 0.58 mg · 42 %", "Vitamin B6 0.58 mg · 41 %"],
        ingredients: [
            "70 g Rigatoni (Rohgewicht)",
            "200 g Brokkoli",
            "100 g Hüttenkäse",
            "15 g Parmesan",
            "1 TL Olivenöl, 1 Knoblauchzehe",
            "Basilikum, Salz, Pfeffer, Zitronenabrieb"
        ],
        steps: [
            "Rigatoni nach Packungsanleitung kochen, Brokkoliröschen die letzten 4 Min. mitgaren. Einige Röschen beiseitelegen.",
            "Restlichen Brokkoli mit Hüttenkäse, Knoblauch, Öl, Basilikum und etwas Nudelwasser fein pürieren.",
            "Sauce mit den Nudeln schwenken, mit Salz, Pfeffer und Zitronenabrieb abschmecken.",
            "Mit Parmesan und den übrigen Röschen servieren."
        ]
    },
    {
        id: "steak-reis-bowl-mit-pfannengemuese-avocado-meal-prep",
        meal: "mittagessen",
        title: "Steak-Reis-Bowl mit Pfannengemüse & Avocado (Meal Prep)",
        subtitle: "",
        image: "Bilder/rezepte/steak-reis-bowl-mit-pfannengemuese-avocado-meal-prep.jpg",
        portion: "2 Portionen",
        kcal: 715, protein: 41, carbs: 62, fat: 31, fiber: 11,
        tags: ["Zunehmen"],
        vitamins: ["Vitamin K 125 µg · 167 %", "Vitamin C 97 mg · 122 %", "Folat 209 µg · 105 %", "Vitamin B6 1.3 mg · 94 %", "Vitamin B2 0.88 mg · 63 %"],
        ingredients: [
            "250 g Hüftsteak oder Rumpsteak",
            "140 g Jasminreis (Rohgewicht)",
            "1 Avocado",
            "150 g Brokkolini",
            "1 Zucchini",
            "150 g Champignons",
            "2 Frühlingszwiebeln",
            "2 EL Sojasauce",
            "1 EL Öl, 1 TL Sesamöl",
            "Schwarzer Sesam, Chiliflocken, Salz, Pfeffer"
        ],
        steps: [
            "Reis nach Packungsanleitung kochen und leicht abkühlen lassen.",
            "Gemüse in Stücke schneiden und im Öl bei hoher Hitze 6–8 Min. anbraten, mit Sojasauce und Sesamöl abschmecken.",
            "Steak salzen, pfeffern und 3 Min. pro Seite braten, 5 Min. ruhen lassen und quer in Scheiben schneiden.",
            "Reis, Gemüse, Steak und Avocado anrichten, mit Frühlingszwiebeln, Sesam und Chili toppen. Für Meal Prep in Boxen füllen (hält 2 Tage im Kühlschrank)."
        ]
    },
    {
        id: "knuspriges-haehnchen-schnitzel-auf-avocado-creme",
        meal: "mittagessen",
        title: "Knuspriges Hähnchen-Schnitzel auf Avocado-Creme",
        subtitle: "Mit Parmesan, knusprigen Kichererbsen, Gurke & Tomate",
        image: "Bilder/rezepte/knuspriges-haehnchen-schnitzel-auf-avocado-creme.jpg",
        portion: "1 große Portion",
        kcal: 765, protein: 60, carbs: 44, fat: 36, fiber: 11,
        tags: ["Zunehmen"],
        vitamins: ["Vitamin B6 1.2 mg · 87 %", "Folat 166 µg · 83 %", "Vitamin K 42 µg · 56 %", "Vitamin B2 0.64 mg · 46 %", "Vitamin E 5.2 mg · 43 %"],
        ingredients: [
            "150 g Hähnchenbrust (in ein dünnes Schnitzel geschnitten)",
            "25 g Panko, 10 g Mehl, ½ Ei (ca. 25 g)",
            "15 g Parmesan, fein gerieben",
            "12 g Öl zum Braten und Rösten",
            "75 g Avocado + 50 g griechischer Joghurt (0 %) + 1 EL Zitronensaft",
            "80 g Kichererbsen (Dose, abgetropft)",
            "60 g Gurke, 80 g Tomaten",
            "Salz, Pfeffer, Paprikapulver"
        ],
        steps: [
            "Kichererbsen trocken tupfen, mit Öl, Paprika und Salz mischen und bei 200 °C ca. 25 Min. knusprig rösten.",
            "Schnitzel salzen, nacheinander in Mehl, Ei und Panko wenden und im Öl 3–4 Min. pro Seite goldbraun braten.",
            "Avocado mit Joghurt, Zitronensaft und Salz zu einer glatten Creme pürieren.",
            "Gurke und Tomaten würfeln. Creme auf den Teller streichen, Schnitzel mit Parmesan darauflegen, Kichererbsen und Gemüse daneben anrichten."
        ]
    },
    {
        id: "cremige-vollkorn-penne-mit-haehnchen-brokkoli",
        meal: "mittagessen",
        title: "Cremige Vollkorn-Penne mit Hähnchen & Brokkoli",
        subtitle: "Cremige Sauce, viel Eiweiß für den Muskelaufbau",
        image: "Bilder/rezepte/cremige-vollkorn-penne-mit-haehnchen-brokkoli.jpg",
        portion: "1 Portion",
        kcal: 840, protein: 62, carbs: 60, fat: 34, fiber: 12,
        tags: ["Zunehmen"],
        vitamins: ["Vitamin K 159 µg · 212 %", "Vitamin C 135 mg · 169 %", "Folat 210 µg · 105 %", "Vitamin B6 1.3 mg · 94 %", "Vitamin B1 0.65 mg · 59 %"],
        ingredients: [
            "90 g Vollkorn-Penne (Rohgewicht)",
            "150 g Hähnchenbrust",
            "150 g Brokkoli",
            "60 g Frischkäse",
            "20 g Parmesan",
            "1 EL Olivenöl",
            "1 Knoblauchzehe, Salz, Pfeffer, Chiliflocken"
        ],
        steps: [
            "Nudeln nach Packungsanleitung al dente kochen, in den letzten 3 Min. die Brokkoliröschen mitgaren. Etwas Nudelwasser aufheben.",
            "Hähnchen in Streifen schneiden und im Öl 6–7 Min. goldbraun braten, Knoblauch kurz mitbraten.",
            "Frischkäse mit 3–4 EL Nudelwasser unterrühren, Nudeln und Brokkoli zugeben und schwenken.",
            "Mit Parmesan, Pfeffer und Chili servieren."
        ]
    },
    {
        id: "kichererbsen-gurken-salat-mit-zitronen-tahini",
        meal: "mittagessen",
        title: "Kichererbsen-Gurken-Salat mit Zitronen-Tahini",
        subtitle: "Frisch, vegan und in 10 Minuten fertig",
        image: "Bilder/rezepte/kichererbsen-gurken-salat-mit-zitronen-tahini.jpg",
        portion: "1 Portion",
        kcal: 395, protein: 16, carbs: 36, fat: 18, fiber: 13,
        tags: ["Vegan"],
        vitamins: ["Vitamin K 124 µg · 166 %", "Vitamin C 118 mg · 148 %", "Folat 171 µg · 85 %", "Vitamin B1 0.41 mg · 38 %", "Vitamin B6 0.51 mg · 36 %", "Vitamin E 3.5 mg · 29 %"],
        ingredients: [
            "150 g Kichererbsen (Dose, abgetropft)",
            "150 g Gurke",
            "100 g Tomaten, 50 g Paprika",
            "30 g rote Zwiebel",
            "15 g Tahini",
            "1 TL Olivenöl",
            "Saft ½ Zitrone, Petersilie, Salz, Pfeffer"
        ],
        steps: [
            "Kichererbsen abspülen und abtropfen lassen. Gurke, Tomaten und Paprika würfeln, Zwiebel in feine Ringe schneiden.",
            "Tahini mit Zitronensaft, Olivenöl, Salz und 1–2 EL Wasser zu einem Dressing verrühren.",
            "Alles vermengen, 5 Min. durchziehen lassen und mit Petersilie bestreuen."
        ]
    },
    {
        id: "suesskartoffel-kichererbsen-bowl-mit-spinat-tahini",
        meal: "mittagessen",
        title: "Süßkartoffel-Kichererbsen-Bowl mit Spinat & Tahini",
        subtitle: "Ofengemüse auf frischem Babyspinat – vegan und sättigend",
        image: "Bilder/rezepte/suesskartoffel-kichererbsen-bowl-mit-spinat-tahini.jpg",
        portion: "1 große Bowl",
        kcal: 715, protein: 23, carbs: 78, fat: 30, fiber: 21,
        tags: ["Vegan"],
        vitamins: ["Vitamin K 306 µg · 408 %", "Vitamin A 2034 µg · 254 %", "Folat 230 µg · 115 %", "Vitamin C 71 mg · 88 %", "Vitamin B6 0.87 mg · 62 %", "Vitamin B1 0.64 mg · 59 %"],
        ingredients: [
            "250 g Süßkartoffel, gewürfelt",
            "180 g Kichererbsen (Dose, abgetropft)",
            "60 g Babyspinat",
            "12 g Olivenöl (ca. 1 EL)",
            "25 g Tahini + Saft ½ Zitrone + 2–3 EL Wasser",
            "Paprikapulver, Kreuzkümmel, Salz, Pfeffer"
        ],
        steps: [
            "Süßkartoffelwürfel und Kichererbsen mit Öl und Gewürzen mischen, auf einem Blech bei 200 °C 25–30 Min. rösten.",
            "Tahini mit Zitronensaft, Wasser und Salz zu einem gießfähigen Dressing verrühren.",
            "Spinat in eine Schüssel geben, Ofengemüse und Kichererbsen darauf verteilen.",
            "Mit Tahini-Dressing beträufeln."
        ]
    },
    {
        id: "tofu-buddha-bowl-mit-edamame-erdnuss-dressing",
        meal: "mittagessen",
        title: "Tofu-Buddha-Bowl mit Edamame & Erdnuss-Dressing",
        subtitle: "Bunte Bowl mit Reis, Tofu und Crunch",
        image: "Bilder/rezepte/tofu-buddha-bowl-mit-edamame-erdnuss-dressing.jpg",
        portion: "1 Portion",
        kcal: 790, protein: 41, carbs: 58, fat: 43, fiber: 12,
        tags: ["Vegan"],
        vitamins: ["Folat 343 µg · 172 %", "Vitamin K 67 µg · 89 %", "Vitamin B1 0.5 mg · 46 %", "Vitamin E 4.9 mg · 41 %", "Vitamin B6 0.53 mg · 38 %", "Vitamin B2 0.35 mg · 25 %"],
        ingredients: [
            "150 g Tofu natur",
            "60 g Reis (Rohgewicht)",
            "70 g Edamame (TK, geschält)",
            "½ Avocado (ca. 75 g)",
            "1 Frühlingszwiebel (ca. 15 g)",
            "Dressing: 15 g Erdnussmus, 1 EL Tamari (glutenfreie Sojasauce), 1 TL Limettensaft, 1–2 EL Wasser",
            "5 g Sesam",
            "1 TL Öl zum Braten"
        ],
        steps: [
            "Reis nach Packungsanleitung kochen, Edamame 3 Min. in kochendem Wasser garen.",
            "Tofu trocken tupfen, würfeln und in Öl rundherum knusprig braten.",
            "Dressing aus Erdnussmus, Tamari, Limettensaft und Wasser glatt rühren.",
            "Alle Zutaten in einer Bowl anrichten, mit Dressing beträufeln und mit Sesam und Frühlingszwiebel bestreuen."
        ]
    },
    {
        id: "quinoa-bowl-mit-avocado-spinat-und-mozzarella",
        meal: "mittagessen",
        title: "Quinoa-Bowl mit Avocado, Spinat und Mozzarella",
        subtitle: "",
        image: "Bilder/rezepte/quinoa-bowl-mit-avocado-spinat-und-mozzarella.jpg",
        portion: "1 Portion",
        kcal: 560, protein: 26, carbs: 39, fat: 31, fiber: 10,
        tags: ["Vegetarisch"],
        vitamins: ["Vitamin K 211 µg · 281 %", "Folat 248 µg · 124 %", "Vitamin B6 0.68 mg · 48 %", "Vitamin A 376 µg · 47 %", "Vitamin B2 0.65 mg · 47 %"],
        ingredients: [
            "60 g Quinoa (Trockengewicht)",
            "70 g Avocado",
            "80 g Mozzarella oder Burrata",
            "Eine Handvoll Babyspinat",
            "½ kleine Zucchini",
            "Salz, Pfeffer, Chiliflocken",
            "1 TL Zitronensaft"
        ],
        steps: [
            "Quinoa gründlich abspülen und nach Packungsangabe garen. Anschließend kurz ausdampfen lassen.",
            "Zucchini in dünne Scheiben schneiden und roh verwenden oder kurz in einer Pfanne anbraten.",
            "Avocado in Scheiben schneiden und Babyspinat waschen.",
            "Quinoa, Spinat, Zucchini, Avocado und Mozzarella in einer Schüssel anrichten.",
            "Mit Zitronensaft, Pfeffer und Chiliflocken würzen."
        ]
    },
    {
        id: "pesto-spaghetti-mit-parmesan-basilikum",
        meal: "mittagessen",
        title: "Pesto-Spaghetti mit Parmesan & Basilikum",
        subtitle: "Schnell, würzig und vegetarisch",
        image: "Bilder/rezepte/pesto-spaghetti-mit-parmesan-basilikum.jpg",
        portion: "1 Portion",
        kcal: 680, protein: 24, carbs: 72, fat: 32, fiber: 4,
        tags: ["Vegetarisch"],
        vitamins: ["Vitamin K 26 µg · 34 %", "Vitamin E 3.2 mg · 27 %", "Vitamin B1 0.28 mg · 26 %"],
        ingredients: [
            "100 g Spaghetti (Rohgewicht)",
            "40 g grünes Pesto",
            "25 g Parmesan, fein gerieben",
            "1 TL Olivenöl",
            "Basilikum, Pfeffer"
        ],
        steps: [
            "Spaghetti al dente kochen, etwas Nudelwasser aufheben.",
            "Pesto mit Olivenöl und 3–4 EL Nudelwasser glatt rühren.",
            "Spaghetti mit dem Pesto vermengen, mit Parmesan und Basilikum anrichten."
        ]
    },
    {
        id: "gefuellte-suesskartoffel-mit-kichererbsen",
        meal: "mittagessen",
        title: "Gefüllte Süßkartoffel mit Kichererbsen",
        subtitle: "Mit Tomate, Gurke, roten Zwiebeln, Feta und cremigem Joghurt-Dressing",
        image: "Bilder/rezepte/gefuellte-suesskartoffel-mit-kichererbsen.jpg",
        portion: "1 große Portion (1 große Süßkartoffel)",
        kcal: 660, protein: 22, carbs: 76, fat: 26, fiber: 16,
        tags: ["Glutenfrei"],
        vitamins: ["Vitamin A 2220 µg · 278 %", "Vitamin C 63 mg · 79 %", "Folat 127 µg · 64 %", "Vitamin B6 0.87 mg · 62 %", "Vitamin K 37 µg · 49 %", "Vitamin B2 0.64 mg · 46 %"],
        ingredients: [
            "1 große Süßkartoffel (ca. 300 g)",
            "100 g Kichererbsen (gekocht, abgetropft)",
            "½ Tomate und ¼ Gurke",
            "¼ rote Zwiebel",
            "40 g Feta",
            "3 EL griechischer Joghurt",
            "1 TL Olivenöl, Zitronensaft, Dill oder Petersilie",
            "Salz, Pfeffer und Paprikapulver"
        ],
        steps: [
            "Backofen auf 200 °C Ober-/Unterhitze vorheizen. Süßkartoffel waschen, mehrfach einstechen und je nach Größe 40–55 Minuten weich backen.",
            "Kichererbsen abspülen, trocken tupfen und mit Olivenöl, Paprikapulver, Salz und Pfeffer würzen. Die letzten 15–20 Minuten auf einem Blech mitbacken oder in der Pfanne rösten.",
            "Tomate, Gurke und rote Zwiebel klein schneiden. Joghurt mit Zitronensaft und Kräutern verrühren.",
            "Süßkartoffel längs aufschneiden und das Innere leicht auflockern. Kichererbsen und Gemüse daraufgeben.",
            "Mit Joghurtdressing beträufeln und Feta sowie frische Kräuter darüberstreuen."
        ]
    },
    {
        id: "chicken-quinoa-bowl",
        meal: "mittagessen",
        title: "Chicken-Quinoa-Bowl",
        subtitle: "Mit Süßkartoffel, Avocado, gerösteten Kichererbsen und Tahini-Dressing",
        image: "Bilder/rezepte/chicken-quinoa-bowl.jpg",
        portion: "1 große Bowl",
        kcal: 770, protein: 48, carbs: 63, fat: 32, fiber: 19,
        tags: ["Glutenfrei"],
        vitamins: ["Vitamin K 123 µg · 164 %", "Folat 315 µg · 158 %", "Vitamin C 118 mg · 148 %", "Vitamin B6 1.5 mg · 110 %", "Vitamin A 784 µg · 98 %", "Vitamin B1 0.72 mg · 65 %"],
        ingredients: [
            "120 g Hähnchenbrustfilet",
            "50 g Quinoa (trocken)",
            "100 g Süßkartoffel",
            "½ Avocado",
            "60 g Kichererbsen (gekocht)",
            "100 g Brokkoli oder anderes grünes Gemüse",
            "1 EL Tahini, Zitronensaft, Wasser",
            "1 TL Olivenöl, Salz, Pfeffer und Paprikapulver"
        ],
        steps: [
            "Quinoa gründlich abspülen und nach Packungsangabe in Wasser garen.",
            "Süßkartoffel würfeln. Mit etwas Öl und Gewürzen bei 200 °C etwa 20–25 Minuten rösten. Kichererbsen in den letzten 10–15 Minuten dazugeben.",
            "Hähnchen würzen und in einer Pfanne vollständig durchbraten. Kurz ruhen lassen und in Streifen schneiden.",
            "Brokkoli bissfest dämpfen oder kurz anbraten. Avocado in Scheiben schneiden.",
            "Tahini mit Zitronensaft und etwas Wasser glatt rühren. Quinoa, Gemüse, Kichererbsen, Avocado und Hähnchen in einer Bowl anrichten und Dressing darübergeben."
        ]
    },
    {
        id: "klare-huehnersuppe-mit-karotten-fadennudeln",
        meal: "abendessen",
        title: "Klare Hühnersuppe mit Karotten & Fadennudeln",
        subtitle: "Leicht, wärmend und eiweißreich",
        image: "Bilder/rezepte/klare-huehnersuppe-mit-karotten-fadennudeln.jpg",
        portion: "1 große Schüssel",
        kcal: 350, protein: 35, carbs: 38, fat: 5, fiber: 5,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin A 689 µg · 86 %", "Vitamin B6 0.94 mg · 67 %", "Vitamin K 24 µg · 32 %", "Vitamin B1 0.32 mg · 29 %", "Vitamin C 22 mg · 27 %", "Folat 48 µg · 24 %"],
        ingredients: [
            "120 g Hähnchenbrust",
            "400 ml Gemüse- oder Hühnerbrühe",
            "80 g Karotten, 80 g Kartoffeln",
            "25 g Fadennudeln (Rohgewicht)",
            "Schnittlauch, Salz, Pfeffer, 1 TL Öl"
        ],
        steps: [
            "Brühe aufkochen, Karotten- und Kartoffelwürfel zugeben und 8 Min. köcheln.",
            "Hähnchen im Ganzen zugeben und 12–15 Min. bei schwacher Hitze gar ziehen lassen, herausnehmen und zerpflücken.",
            "Fadennudeln 3 Min. in der Suppe garen, Hähnchen zurückgeben.",
            "Mit Salz, Pfeffer und Schnittlauch servieren."
        ]
    },
    {
        id: "brokkoli-cremesuppe-mit-parmesan-croutons",
        meal: "abendessen",
        title: "Brokkoli-Cremesuppe mit Parmesan-Croûtons",
        subtitle: "Mit Skyr – cremig und eiweißreich",
        image: "Bilder/rezepte/brokkoli-cremesuppe-mit-parmesan-croutons.jpg",
        portion: "2 Portionen",
        kcal: 370, protein: 32, carbs: 33, fat: 10, fiber: 10,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin K 256 µg · 341 %", "Vitamin C 237 mg · 297 %", "Folat 288 µg · 144 %", "Vitamin B6 0.81 mg · 58 %", "Vitamin B2 0.7 mg · 50 %", "Vitamin E 4.7 mg · 39 %"],
        ingredients: [
            "500 g Brokkoli (100 g davon für das Topping)",
            "120 g Kartoffeln, 60 g Zwiebel, 1 Knoblauchzehe",
            "500 ml Gemüsebrühe",
            "300 g Skyr",
            "10 g Olivenöl",
            "40 g Brot für Croûtons, 20 g Parmesan",
            "Salz, Pfeffer, Chiliflocken"
        ],
        steps: [
            "Zwiebel und Kartoffel in Öl anschwitzen, 400 g Brokkoli und Brühe zugeben und 15 Min. köcheln.",
            "Fein pürieren, Skyr einrühren und nicht mehr kochen lassen. Abschmecken.",
            "Restlichen Brokkoli im Ofen bei 220 °C rösten. Brotwürfel mit Parmesan bestreuen und 5 Min. mitrösten.",
            "Suppe mit Röstbrokkoli, Croûtons und Chili servieren."
        ]
    },
    {
        id: "knusprige-gyoza-mit-chili-soja-dip",
        meal: "abendessen",
        title: "Knusprige Gyoza mit Chili-Soja-Dip",
        subtitle: "Gefüllt mit Hähnchen und Kohl",
        image: "Bilder/rezepte/knusprige-gyoza-mit-chili-soja-dip.jpg",
        portion: "20 Gyoza = 2 Portionen (1 Portion = 10 Stück)",
        kcal: 520, protein: 29, carbs: 53, fat: 20, fiber: 5,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin K 90 µg · 119 %", "Vitamin C 37 mg · 46 %", "Vitamin B6 0.63 mg · 45 %", "Folat 69 µg · 35 %", "Vitamin E 3.3 mg · 28 %", "Vitamin B1 0.25 mg · 23 %"],
        ingredients: [
            "20 Gyoza-Teigblätter (ca. 160 g)",
            "200 g Hähnchenhack",
            "150 g Weißkohl, fein gehackt",
            "30 g Frühlingszwiebeln, 2 Knoblauchzehen, 1 TL Ingwer",
            "35 g Sojasauce (15 g Füllung, 20 g Dip)",
            "5 g Sesamöl, 20 g Öl zum Braten",
            "Dip: 1 EL Reisessig, Chiliflocken, Sesam"
        ],
        steps: [
            "Kohl mit Salz mischen, 10 Min. ziehen lassen und gut ausdrücken.",
            "Hack mit Kohl, Frühlingszwiebeln, Knoblauch, Ingwer, Sojasauce und Sesamöl verkneten.",
            "Je 1 TL Füllung auf ein Teigblatt geben, Rand befeuchten, falten und fest andrücken.",
            "Gyoza in Öl 2 Min. anbraten, 50 ml Wasser zugeben, abgedeckt 5 Min. dämpfen, dann offen knusprig nachbraten.",
            "Dip aus Sojasauce, Essig, Chili und Sesam rühren."
        ]
    },
    {
        id: "hackbaellchen-in-pilz-rahmsauce-mit-kartoffelpueree-brokkoli",
        meal: "abendessen",
        title: "Hackbällchen in Pilz-Rahmsauce mit Kartoffelpüree & Brokkoli",
        subtitle: "",
        image: "Bilder/rezepte/hackbaellchen-in-pilz-rahmsauce-mit-kartoffelpueree-brokkoli.jpg",
        portion: "3 Portionen",
        kcal: 720, protein: 41, carbs: 48, fat: 39, fiber: 9,
        tags: ["Zunehmen"],
        vitamins: ["Vitamin C 127 mg · 159 %", "Vitamin K 109 µg · 145 %", "Vitamin B6 1.4 mg · 98 %", "Folat 186 µg · 93 %", "Vitamin B2 0.89 mg · 63 %"],
        ingredients: [
            "400 g Rinderhack (max. 10 % Fett)",
            "1 Zwiebel, 1 Ei, 40 g Semmelbrösel, 50 ml Milch",
            "600 g Kartoffeln, 50 ml Milch, 20 g Butter (Püree)",
            "300 g Brokkoli",
            "Sauce: 150 g Champignons, 200 ml Brühe, 100 ml Sahne, 1 TL Mehl, 1 TL Senf, 1 TL Sojasauce",
            "Muskat, Salz, Pfeffer, Öl"
        ],
        steps: [
            "Hack mit fein gewürfelter Zwiebel, Ei, Semmelbröseln, Milch und Gewürzen verkneten und zu 12–14 kleinen Bällchen formen.",
            "Bällchen im Öl rundherum anbraten (ca. 8 Min.), herausnehmen.",
            "Pilze im Bratensatz anbraten, mit Mehl bestäuben, mit Brühe und Sahne ablöschen. Senf und Sojasauce zugeben, 5 Min. köcheln, Bällchen kurz in der Sauce ziehen lassen.",
            "Kartoffeln kochen und mit Milch, Butter und Muskat stampfen. Brokkoli 4–5 Min. dämpfen."
        ]
    },
    {
        id: "steak-auf-kartoffelpueree-mit-gruenem-spargel-hollandaise",
        meal: "abendessen",
        title: "Steak auf Kartoffelpüree mit grünem Spargel & Hollandaise",
        subtitle: "",
        image: "Bilder/rezepte/steak-auf-kartoffelpueree-mit-gruenem-spargel-hollandaise.jpg",
        portion: "2 Portionen",
        kcal: 815, protein: 47, carbs: 44, fat: 49, fiber: 9,
        tags: ["Zunehmen"],
        vitamins: ["Vitamin K 117 µg · 157 %", "Vitamin C 106 mg · 133 %", "Folat 245 µg · 123 %", "Vitamin B6 1.7 mg · 119 %", "Vitamin B1 0.67 mg · 61 %"],
        ingredients: [
            "300 g Rumpsteak",
            "500 g mehligkochende Kartoffeln",
            "250 g grüner Spargel",
            "100 g Brokkoli",
            "20 g Butter + 100 ml Milch (Püree)",
            "Hollandaise: 2 Eigelb, 50 g Butter, 1 EL Zitronensaft",
            "Rosmarin, Thymian",
            "Olivenöl, Salz, Pfeffer, Muskat"
        ],
        steps: [
            "Kartoffeln schälen, in Salzwasser weich kochen, abgießen und mit warmer Milch, Butter und Muskat zu Püree stampfen.",
            "Spargel und Brokkoli in Olivenöl 5–6 Min. anbraten oder im Ofen rösten.",
            "Steak mit Kräutern 3–4 Min. pro Seite braten, ruhen lassen und in Stücke schneiden.",
            "Hollandaise: Eigelb mit Zitronensaft über dem Wasserbad cremig aufschlagen, flüssige Butter langsam einrühren, salzen.",
            "Alles auf dem Püree anrichten und mit Sauce und Kräutern toppen."
        ]
    },
    {
        id: "crispy-chicken-alfredo-mit-fettuccine",
        meal: "abendessen",
        title: "Crispy Chicken Alfredo mit Fettuccine",
        subtitle: "",
        image: "Bilder/rezepte/crispy-chicken-alfredo-mit-fettuccine.jpg",
        portion: "3 Portionen",
        kcal: 855, protein: 51, carbs: 78, fat: 36, fiber: 3,
        tags: ["Zunehmen"],
        vitamins: ["Vitamin B6 0.81 mg · 58 %", "Vitamin B1 0.4 mg · 36 %", "Vitamin B2 0.48 mg · 34 %", "Vitamin A 271 µg · 34 %", "Vitamin K 24 µg · 31 %"],
        ingredients: [
            "240 g Fettuccine",
            "360 g Hähnchenbrust (in 3 dünne Schnitzel geschnitten)",
            "45 g Panko",
            "30 g Mehl, 1 Ei",
            "25 ml Öl zum Braten",
            "150 ml Sahne + 100 ml Milch",
            "45 g Parmesan, gerieben",
            "15 g Butter, 3 Knoblauchzehen",
            "Petersilie, Salz, Pfeffer"
        ],
        steps: [
            "Schnitzel salzen, nacheinander in Mehl, Ei und Panko wenden und im Öl goldbraun braten (4–5 Min. pro Seite).",
            "Pasta al dente kochen.",
            "Butter erhitzen, Knoblauch kurz andünsten, Sahne und Milch zugeben und leicht einkochen. Parmesan einrühren und abschmecken.",
            "Pasta in der Sauce schwenken, Hähnchen in Streifen schneiden, darauflegen und mit Parmesan und Petersilie toppen."
        ]
    },
    {
        id: "tofu-mit-suesskartoffelpueree-und-gruenen-bohnen",
        meal: "abendessen",
        title: "Tofu mit Süßkartoffelpüree und grünen Bohnen",
        subtitle: "Knuspriger Tofu mit Kräuter-Chili-Topping",
        image: "Bilder/rezepte/tofu-mit-suesskartoffelpueree-und-gruenen-bohnen.jpg",
        portion: "1 große Portion",
        kcal: 580, protein: 32, carbs: 55, fat: 24, fiber: 14,
        tags: ["Vegan"],
        vitamins: ["Vitamin A 1824 µg · 228 %", "Vitamin K 162 µg · 216 %", "Vitamin C 68 mg · 85 %", "Vitamin B6 0.87 mg · 62 %", "Folat 121 µg · 61 %", "Vitamin B1 0.51 mg · 47 %"],
        ingredients: [
            "180 g fester Tofu",
            "250 g Süßkartoffel",
            "150 g grüne Bohnen",
            "1 TL Olivenöl",
            "1 EL gehackte Petersilie",
            "1 kleine Knoblauchzehe und etwas Chili",
            "1 TL Zitronensaft, Salz, Pfeffer und Paprikapulver"
        ],
        steps: [
            "Süßkartoffel schälen, würfeln und in Salzwasser 12–15 Minuten weich kochen. Abgießen und fein stampfen; bei Bedarf etwas Wasser oder einen Schuss Pflanzendrink zugeben.",
            "Tofu trocken tupfen, in Scheiben schneiden und mit Salz, Pfeffer und Paprikapulver würzen. In einer beschichteten Pfanne mit etwas Öl von beiden Seiten knusprig braten.",
            "Grüne Bohnen putzen und in Salzwasser etwa 6–8 Minuten bissfest garen. Anschließend kurz in der Pfanne schwenken.",
            "Petersilie, fein gehackten Knoblauch, Chili, Zitronensaft und einen kleinen Schuss Olivenöl verrühren.",
            "Süßkartoffelpüree, Bohnen und Tofu anrichten und das Kräuter-Topping über den Tofu geben."
        ]
    },
    {
        id: "gewuerz-tofu-reis-bowl-mit-brokkoli-mais",
        meal: "abendessen",
        title: "Gewürz-Tofu-Reis-Bowl mit Brokkoli & Mais",
        subtitle: "Vegan, mit Spinat und Tahini-Dressing",
        image: "Bilder/rezepte/gewuerz-tofu-reis-bowl-mit-brokkoli-mais.jpg",
        portion: "1 große Bowl",
        kcal: 770, protein: 42, carbs: 69, fat: 35, fiber: 11,
        tags: ["Vegan"],
        vitamins: ["Vitamin K 354 µg · 472 %", "Vitamin C 159 mg · 199 %", "Folat 294 µg · 147 %", "Vitamin B1 0.58 mg · 53 %", "Vitamin E 5.5 mg · 45 %", "Vitamin B6 0.6 mg · 43 %"],
        ingredients: [
            "200 g Tofu natur",
            "65 g Reis (Rohgewicht)",
            "150 g Brokkoli",
            "60 g Mais (Dose, abgetropft)",
            "40 g Babyspinat",
            "15 g Tahini + 1 TL Zitronensaft + Wasser",
            "10 g Öl, Kurkuma, Paprikapulver, Salz, Pfeffer"
        ],
        steps: [
            "Reis kochen. Tofu abtupfen, würfeln, mit Gewürzen mischen und in Öl rundherum goldbraun braten.",
            "Brokkoli bissfest dämpfen, Mais kurz erwärmen.",
            "Tahini mit Zitronensaft und Wasser zu einem Dressing verrühren.",
            "Reis, Tofu, Brokkoli, Mais und Spinat in einer Schale anrichten und mit Dressing beträufeln."
        ]
    },
    {
        id: "cremige-tomatensuppe-mit-kaese-toast",
        meal: "abendessen",
        title: "Cremige Tomatensuppe mit Käse-Toast",
        subtitle: "",
        image: "Bilder/rezepte/cremige-tomatensuppe-mit-kaese-toast.jpg",
        portion: "2 Portionen",
        kcal: 685, protein: 26, carbs: 58, fat: 37, fiber: 15,
        tags: ["Vegetarisch"],
        vitamins: ["Vitamin A 609 µg · 76 %", "Vitamin C 56 mg · 70 %", "Folat 130 µg · 65 %", "Vitamin E 7 mg · 59 %", "Vitamin B6 0.72 mg · 52 %", "Vitamin K 33 µg · 44 %"],
        ingredients: [
            "800 g Tomaten (Dose, ganz oder passiert)",
            "1 Zwiebel, 2 Knoblauchzehen, 1 Karotte",
            "1 EL Tomatenmark",
            "300 ml Gemüsebrühe",
            "1 EL Olivenöl",
            "50 g Sahne oder Joghurt für den Swirl",
            "Basilikum, Pfeffer, Salz",
            "Toast: 4 Scheiben Körnerbrot, 80 g Gouda oder Cheddar, 10 g Butter"
        ],
        steps: [
            "Zwiebel, Knoblauch und Karotte im Öl 5 Min. anschwitzen, Tomatenmark kurz mitrösten.",
            "Tomaten und Brühe zugeben, 20 Min. köcheln lassen und fein pürieren. Mit Salz und Pfeffer abschmecken.",
            "Brot mit Käse belegen, außen mit Butter bestreichen und in der Pfanne beidseitig goldbraun und knusprig rösten.",
            "Suppe mit Sahne-Swirl, Basilikum und Pfeffer servieren, Toast dazu reichen."
        ]
    },
    {
        id: "hummus-mit-ofengemuese-feta-kraeutern",
        meal: "abendessen",
        title: "Hummus mit Ofengemüse, Feta & Kräutern",
        subtitle: "",
        image: "Bilder/rezepte/hummus-mit-ofengemuese-feta-kraeutern.jpg",
        portion: "2 Portionen",
        kcal: 670, protein: 19, carbs: 55, fat: 39, fiber: 15,
        tags: ["Vegetarisch"],
        vitamins: ["Vitamin A 1720 µg · 215 %", "Folat 118 µg · 59 %", "Vitamin C 40 mg · 50 %", "Vitamin K 36 µg · 48 %", "Vitamin B6 0.61 mg · 44 %", "Vitamin E 4.8 mg · 40 %"],
        ingredients: [
            "240 g Kichererbsen (Abtropfgewicht)",
            "2 EL Tahini",
            "2 EL Olivenöl, Saft von 1 Zitrone",
            "1 Knoblauchzehe, 3–4 EL kaltes Wasser",
            "300 g Süßkartoffeln, 150 g Karotten",
            "1 EL Öl, 1 TL Paprikapulver, ½ TL Kreuzkümmel",
            "50 g Feta",
            "Frische Kräuter / Kresse"
        ],
        steps: [
            "Gemüse in Würfel schneiden, mit Öl und Gewürzen mischen und bei 200 °C ca. 25–30 Min. rösten.",
            "Kichererbsen, Tahini, Olivenöl, Zitronensaft, Knoblauch, Salz und Wasser im Mixer sehr cremig pürieren.",
            "Hummus auf einem Teller verstreichen, Ofengemüse darauf geben.",
            "Feta darüberbröseln und mit Kräutern und einem Schuss Olivenöl toppen."
        ]
    },
    {
        id: "gurken-lachs-roellchen-mit-frischkaese-avocado-spargel",
        meal: "abendessen",
        title: "Gurken-Lachs-Röllchen mit Frischkäse & Avocado + Spargel",
        subtitle: "",
        image: "Bilder/rezepte/gurken-lachs-roellchen-mit-frischkaese-avocado-spargel.jpg",
        portion: "12 Röllchen = 2 Portionen (inkl. Spargel)",
        kcal: 415, protein: 25, carbs: 9, fat: 30, fiber: 6,
        tags: ["Glutenfrei"],
        vitamins: ["Vitamin K 102 µg · 136 %", "Vitamin D 5 µg · 101 %", "Folat 180 µg · 90 %", "Vitamin B6 0.65 mg · 46 %", "Vitamin E 4.6 mg · 38 %"],
        ingredients: [
            "2 Salatgurken",
            "150 g Räucherlachs",
            "100 g Frischkäse natur",
            "½ Avocado",
            "250 g grüner Spargel",
            "5 g Sesam",
            "1 TL Öl, Salz, Pfeffer",
            "Zahnstocher"
        ],
        steps: [
            "Gurken mit dem Sparschäler in lange, dünne Streifen hobeln und kurz auf Küchenpapier abtupfen.",
            "Gurkenstreifen leicht überlappend legen, mit Frischkäse bestreichen, Lachs und Avocadostreifen darauf geben.",
            "Fest aufrollen, in ca. 3 cm dicke Stücke schneiden, mit Zahnstochern fixieren und mit Sesam bestreuen.",
            "Spargel in Öl 5–6 Min. anbraten, salzen und dazu servieren."
        ]
    },
    {
        id: "lachs-bowl-mit-quinoa-und-gruenem-gemuese",
        meal: "abendessen",
        title: "Lachs-Bowl mit Quinoa und grünem Gemüse",
        subtitle: "",
        image: "Bilder/rezepte/lachs-bowl-mit-quinoa-und-gruenem-gemuese.jpg",
        portion: "1 Portion",
        kcal: 680, protein: 48, carbs: 49, fat: 29, fiber: 13,
        tags: ["Glutenfrei"],
        vitamins: ["Vitamin D 12 µg · 240 %", "Vitamin K 165 µg · 221 %", "Vitamin C 144 mg · 180 %", "Folat 341 µg · 170 %", "Vitamin B6 1.7 mg · 121 %"],
        ingredients: [
            "150 g Lachsfilet",
            "60 g Quinoa (Trockengewicht)",
            "120 g Brokkoli",
            "80 g Erbsen",
            "½ Gurke",
            "2–3 Radieschen",
            "1 TL Olivenöl",
            "Zitronensaft, Salz, Pfeffer und Kräuter"
        ],
        steps: [
            "Quinoa in einem Sieb heiß abspülen und nach Packungsangabe in leicht gesalzenem Wasser garen.",
            "Brokkoli in Röschen teilen und 5–7 Minuten dämpfen oder bissfest kochen. Erbsen kurz mit erwärmen.",
            "Lachs würzen und in einer Pfanne mit etwas Öl oder im Ofen garen, bis er innen nicht mehr roh ist.",
            "Gurke und Radieschen in Scheiben schneiden.",
            "Quinoa, Gemüse und Lachs in einer Schüssel anrichten. Mit Zitronensaft und Kräutern servieren."
        ]
    },
    {
        id: "cremiger-gurkensalat-mit-skyr-dill",
        meal: "snacks",
        title: "Cremiger Gurkensalat mit Skyr & Dill",
        subtitle: "Frisch, leicht und eiweißreich",
        image: "Bilder/rezepte/cremiger-gurkensalat-mit-skyr-dill.jpg",
        portion: "1 Schüssel",
        kcal: 100, protein: 13, carbs: 9, fat: 1, fiber: 1,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin K 50 µg · 67 %", "Vitamin C 22 mg · 27 %", "Folat 52 µg · 26 %", "Vitamin B2 0.29 mg · 21 %"],
        ingredients: [
            "250 g Gurke",
            "100 g Skyr",
            "1 EL Zitronensaft",
            "1 EL frischer Dill",
            "Salz, Pfeffer, 1 kleine Knoblauchzehe (optional)"
        ],
        steps: [
            "Gurke in dünne Scheiben hobeln, mit Salz mischen und 10 Min. ziehen lassen, dann ausdrücken.",
            "Skyr mit Zitronensaft, Dill, Pfeffer und etwas Knoblauch glatt rühren.",
            "Gurken mit der Sauce vermengen und kühl servieren."
        ]
    },
    {
        id: "blaubeer-bananen-joghurt-bites",
        meal: "snacks",
        title: "Blaubeer-Bananen-Joghurt-Bites",
        subtitle: "Gefrorene kleine Joghurt-Happen",
        image: "Bilder/rezepte/blaubeer-bananen-joghurt-bites.jpg",
        portion: "1 Portion = etwa 5–6 kleine Bites",
        kcal: 150, protein: 16, carbs: 19, fat: 1, fiber: 3,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin B2 0.43 mg · 31 %", "Vitamin B6 0.28 mg · 20 %"],
        ingredients: [
            "150 g griechischer Joghurt (0,2 % Fett)",
            "50 g Blaubeeren",
            "½ Banane",
            "Etwas Vanille"
        ],
        steps: [
            "Joghurt mit Vanille glatt rühren.",
            "Blaubeeren waschen und Banane klein schneiden.",
            "Obst unter den Joghurt heben.",
            "In kleine Silikonformen füllen oder kleine Häufchen auf Backpapier setzen.",
            "Mindestens 3 Stunden einfrieren. Vor dem Essen 2–3 Minuten antauen lassen."
        ]
    },
    {
        id: "collagen-jelly-mit-frischen-fruechten",
        meal: "snacks",
        title: "Collagen-Jelly mit frischen Früchten",
        subtitle: "Fruchtige Mini-Gugelhupf-Jellys mit Chiasamen",
        image: "Bilder/rezepte/collagen-jelly-mit-frischen-fruechten.jpg",
        portion: "3 kleine Jellys = 1 Portion · ca. 10 Min. + 3 Std. Kühlzeit",
        kcal: 160, protein: 20, carbs: 12, fat: 2, fiber: 5,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin C 71 mg · 89 %", "Folat 55 µg · 27 %"],
        ingredients: [
            "20 g Kollagenpulver (Kollagenhydrolysat)",
            "200 ml heißes Wasser oder ungesüßter Früchtetee",
            "80 g Erdbeeren",
            "30 g Blaubeeren",
            "40 g Mango (für das gelbe Jelly)",
            "5 g Chiasamen",
            "1 EL Zitronensaft"
        ],
        steps: [
            "Kollagenpulver in etwas kaltem Wasser anrühren, dann mit dem heißen Wasser bzw. Tee glatt verrühren und 5 Min. abkühlen lassen.",
            "Zitronensaft zugeben. Die Flüssigkeit auf drei Portionen aufteilen.",
            "Silikonförmchen mit Erdbeerhälften, Blaubeeren, Chiasamen und Mangowürfeln füllen und die Flüssigkeit darübergießen.",
            "Mindestens 3 Stunden kühlen, vorsichtig stürzen und direkt genießen."
        ]
    },
    {
        id: "gefuellte-paprika-sandwiches",
        meal: "snacks",
        title: "Gefüllte Paprika-Sandwiches",
        subtitle: "Mit Putenbrust, Avocado & Frischkäse",
        image: "Bilder/rezepte/gefuellte-paprika-sandwiches.jpg",
        portion: "1 große Paprika, halbiert und gefüllt",
        kcal: 275, protein: 23, carbs: 16, fat: 11, fiber: 7,
        tags: ["Abnehmen"],
        vitamins: ["Vitamin C 293 mg · 366 %", "Vitamin K 65 µg · 87 %", "Vitamin B6 1.2 mg · 83 %", "Folat 161 µg · 81 %", "Vitamin A 383 µg · 48 %", "Vitamin E 5.3 mg · 44 %"],
        ingredients: [
            "1 große rote Paprika",
            "80 g Putenbrust-Aufschnitt",
            "30 g Frischkäse light",
            "¼ Avocado (ca. 40 g)",
            "2–3 Salatblätter",
            "½ kleine Gurke",
            "Salz und Pfeffer"
        ],
        steps: [
            "Paprika waschen, längs halbieren und Kerne sowie weiße Innenhäute entfernen.",
            "Beide Paprikahälften mit Frischkäse bestreichen.",
            "Salatblätter und Gurkenscheiben hineinlegen.",
            "Putenbrust darauf verteilen und Avocado in Scheiben hinzufügen.",
            "Mit Salz und Pfeffer würzen. Offen servieren oder wie ein Sandwich zusammenklappen."
        ]
    },
    {
        id: "drei-bunte-reiswaffel-snacks",
        meal: "snacks",
        title: "Drei bunte Reiswaffel-Snacks",
        subtitle: "Schoko-Erdbeere · Erdnussmus-Banane · Erdnussmus-Blaubeere",
        image: "Bilder/rezepte/drei-bunte-reiswaffel-snacks.jpg",
        portion: "1 Snackportion (3 Reiswaffeln)",
        kcal: 370, protein: 9, carbs: 47, fat: 15, fiber: 7,
        tags: ["Zunehmen"],
        vitamins: ["Vitamin C 34 mg · 42 %", "Vitamin B6 0.35 mg · 25 %", "Folat 48 µg · 24 %"],
        ingredients: [
            "3 Reiswaffeln",
            "1 EL Schokoaufstrich oder geschmolzene dunkle Schokolade",
            "1 EL Erdnussmus",
            "½ Banane und 40 g Blaubeeren",
            "2–3 Erdbeeren",
            "1 TL Chiasamen oder gehackte Kakaonibs"
        ],
        steps: [
            "Reiswaffeln auf einen Teller legen.",
            "Die erste mit Schokoaufstrich bestreichen und mit Erdbeerscheiben belegen.",
            "Die zweite mit etwa der Hälfte des Erdnussmuses bestreichen, Banane darauf verteilen und mit Chiasamen bestreuen.",
            "Die dritte mit dem restlichen Erdnussmus bestreichen und Blaubeeren daraufsetzen.",
            "Am besten frisch genießen, damit die Reiswaffeln knusprig bleiben."
        ]
    },
    {
        id: "protein-energy-balls-mit-erdnuss-kakao",
        meal: "snacks",
        title: "Protein-Energy-Balls mit Erdnuss & Kakao",
        subtitle: "Vegan, ohne Backen – mit Schoko-Drizzle",
        image: "Bilder/rezepte/protein-energy-balls-mit-erdnuss-kakao.jpg",
        portion: "3 Kugeln = 1 Portion",
        kcal: 460, protein: 21, carbs: 41, fat: 21, fiber: 11,
        tags: ["Zunehmen"],
        vitamins: ["Folat 56 µg · 28 %", "Vitamin B1 0.27 mg · 25 %", "Vitamin E 2.8 mg · 23 %"],
        ingredients: [
            "30 g zarte Haferflocken",
            "25 g Erdnussmus",
            "25 g Datteln (entsteint)",
            "10 g veganes Proteinpulver",
            "5 g Chiasamen, 10 g Zartbitterschokolade (vegan) und Meersalz für den Drizzle",
            "1 TL Kakaopulver, 1 Prise Salz, 1–2 EL Wasser"
        ],
        steps: [
            "Datteln fein hacken oder im Mixer zerkleinern.",
            "Alle Zutaten zu einer formbaren Masse verkneten, bei Bedarf etwas Wasser ergänzen.",
            "Zu 3 Kugeln rollen. Schokolade schmelzen, über die Kugeln träufeln und mit einer Prise Meersalz bestreuen.",
            "30 Min. im Kühlschrank fest werden lassen."
        ]
    },
    {
        id: "bunte-obst-bowl",
        meal: "snacks",
        title: "Bunte Obst-Bowl",
        subtitle: "Beeren, Kiwi, Granatapfel & Banane",
        image: "Bilder/rezepte/bunte-obst-bowl.jpg",
        portion: "1 große Obstschale",
        kcal: 165, protein: 3, carbs: 30, fat: 2, fiber: 9,
        tags: ["Vegan"],
        vitamins: ["Vitamin C 116 mg · 144 %", "Vitamin K 48 µg · 63 %", "Folat 77 µg · 39 %", "Vitamin B6 0.33 mg · 23 %"],
        ingredients: [
            "½ Banane",
            "50 g Erdbeeren",
            "50 g Himbeeren",
            "50 g Blaubeeren",
            "1 Kiwi",
            "30 g Granatapfelkerne"
        ],
        steps: [
            "Alle Früchte gründlich waschen.",
            "Banane und Kiwi schälen. Banane, Erdbeeren und Kiwi in mundgerechte Stücke schneiden.",
            "Die Früchte nach Sorten getrennt in einer Schüssel anrichten.",
            "Granatapfelkerne darüber verteilen und direkt servieren.",
            "Für eine proteinreichere Variante optional 150 g Skyr dazugeben; dadurch steigen Kalorien- und Proteinwerte."
        ]
    },
    {
        id: "gefuellte-datteln-4-sorten",
        meal: "snacks",
        title: "Gefüllte Datteln – 4 Sorten",
        subtitle: "",
        image: "Bilder/rezepte/gefuellte-datteln-4-sorten.jpg",
        portion: "12 Stück = 6 Portionen (1 Portion = 2 Stück)",
        kcal: 250, protein: 4, carbs: 35, fat: 9, fiber: 5,
        tags: ["Vegan"],
        vitamins: ["Vitamin E 1.3 mg · 11 %", "Folat 20 µg · 10 %"],
        ingredients: [
            "12 Medjool-Datteln, entsteint",
            "45 g Erdnuss- oder Mandelmus",
            "30 g Zartbitterschokolade",
            "2 EL Kokosraspeln",
            "10 g Mandeln",
            "10 g gefriergetrocknete Erdbeeren",
            "10 g Erdnüsse"
        ],
        steps: [
            "Datteln längs aufschneiden und den Kern entfernen.",
            "Sorte 1: mit Nussmus füllen und mit gefriergetrockneten Erdbeeren bestreuen.",
            "Sorte 2: mit Nussmus füllen, Kokosraspeln andrücken und mit geschmolzener Schokolade beträufeln.",
            "Sorte 3: mit Mandeln und Kokos füllen. Sorte 4: mit Erdnussbutter füllen, Erdnüsse darauf und in Schokolade tauchen.",
            "30 Min. im Kühlschrank fest werden lassen."
        ]
    },
    {
        id: "bananenbrot-mit-schokostueckchen",
        meal: "snacks",
        title: "Bananenbrot mit Schokostückchen",
        subtitle: "",
        image: "Bilder/rezepte/bananenbrot-mit-schokostueckchen.jpg",
        portion: "1 Kastenform = 10 Scheiben (1 Portion = 1 Scheibe)",
        kcal: 195, protein: 5, carbs: 25, fat: 7, fiber: 3,
        tags: ["Vegetarisch"],
        vitamins: ["Folat 29 µg · 15 %", "Vitamin B6 0.19 mg · 14 %"],
        ingredients: [
            "4 reife Bananen (3 in der Masse, 1 zum Belegen)",
            "2 Eier",
            "100 g zarte Haferflocken",
            "100 g Dinkelmehl",
            "60 g Skyr oder Joghurt",
            "40 g Honig oder Ahornsirup",
            "30 ml Öl",
            "1 TL Backpulver, 1 TL Zimt, 1 Prise Salz",
            "50 g Schokotropfen"
        ],
        steps: [
            "Ofen auf 175 °C Ober-/Unterhitze vorheizen, Kastenform mit Backpapier auslegen.",
            "3 Bananen zerdrücken, mit Eiern, Skyr, Honig und Öl verrühren.",
            "Haferflocken, Mehl, Backpulver, Zimt und Salz untermischen, zuletzt die Hälfte der Schokotropfen unterheben.",
            "Teig in die Form füllen, restliche Banane in Scheiben und Schokotropfen darauf verteilen.",
            "Ca. 45–50 Min. backen (Stäbchenprobe). 10 Min. in der Form abkühlen lassen."
        ]
    },
    {
        id: "rainbow-spring-rolls-mit-erdnuss-dip",
        meal: "snacks",
        title: "Rainbow Spring Rolls mit Erdnuss-Dip",
        subtitle: "",
        image: "Bilder/rezepte/rainbow-spring-rolls-mit-erdnuss-dip.jpg",
        portion: "6 Rollen = 2 Portionen (1 Portion = 3 Rollen)",
        kcal: 380, protein: 8, carbs: 32, fat: 23, fiber: 9,
        tags: ["Vegetarisch"],
        vitamins: ["Vitamin K 46 µg · 61 %", "Vitamin C 43 mg · 54 %", "Folat 98 µg · 49 %", "Vitamin A 269 µg · 34 %", "Vitamin B6 0.45 mg · 32 %", "Vitamin E 3.3 mg · 27 %"],
        ingredients: [
            "6 Reispapierblätter",
            "100 g Rotkohl",
            "1 Karotte",
            "½ Gurke",
            "1 Avocado",
            "Dip: 2 EL Erdnussbutter, 1 EL Sojasauce, 1 TL Sriracha, 1 TL Honig, 1 EL Limettensaft, 2–3 EL Wasser",
            "Röstzwiebeln & Sesam zum Bestreuen"
        ],
        steps: [
            "Gemüse in dünne Streifen schneiden, Avocado in Spalten.",
            "Reispapier ca. 10 Sek. in warmem Wasser einweichen, auf ein feuchtes Brett legen.",
            "Gemüse und Avocado in die Mitte legen, Seiten einklappen und fest aufrollen.",
            "Alle Dip-Zutaten glatt verrühren. Rollen mit Sesam und Röstzwiebeln bestreuen und zum Dippen servieren."
        ]
    },
    {
        id: "schoko-beeren-cluster-mit-nuessen",
        meal: "snacks",
        title: "Schoko-Beeren-Cluster mit Nüssen",
        subtitle: "",
        image: "Bilder/rezepte/schoko-beeren-cluster-mit-nuessen.jpg",
        portion: "8 Stück = 4 Portionen (1 Portion = 2 Stück)",
        kcal: 280, protein: 5, carbs: 21, fat: 18, fiber: 6,
        tags: ["Glutenfrei"],
        vitamins: ["Vitamin K 13 µg · 17 %", "Vitamin C 13 mg · 17 %"],
        ingredients: [
            "150 g Blaubeeren",
            "150 g Himbeeren",
            "100 g Zartbitterschokolade",
            "50 g Vollmilchschokolade",
            "20 g gehackte Haselnüsse / Mandeln",
            "Mandelblättchen zum Dekorieren"
        ],
        steps: [
            "Schokolade getrennt im Wasserbad oder in der Mikrowelle schmelzen.",
            "Ein Backblech mit Backpapier auslegen. Je 5–6 Beeren zu einem Cluster zusammensetzen.",
            "Mit Schokolade übergießen, sodass die Beeren verbunden sind. Mit Nüssen oder Mandelblättchen bestreuen.",
            "Mit dunkler Schokolade verzieren und ca. 30 Min. im Kühlschrank fest werden lassen. Im Kühlschrank aufbewahren."
        ]
    }
];


/* ---------- Rezeptkarte (für Übersicht + „Mehr Rezepte“) ---------- */

function recipeCard(recipe) {
    const tags = recipe.tags.slice(0, 3)
        .map(tag => `<span class="recipe-chip">${tag}</span>`)
        .join("");

    return `
        <a class="recipe-card" href="rezept.html?id=${recipe.id}">
            <div class="recipe-card-image">
                <img src="${recipe.image}" alt="${recipe.title}" loading="lazy">
                <span class="recipe-card-kcal">${recipe.kcal} kcal</span>
            </div>
            <div class="recipe-card-body">
                <span class="recipe-card-meal">${MEALS[recipe.meal]}</span>
                <h3>${recipe.title}</h3>
                ${recipe.subtitle ? `<p>${recipe.subtitle}</p>` : ""}
                <div class="recipe-card-meta">
                    <span><strong>${recipe.protein} g</strong> Protein</span>
                    <span><strong>${recipe.carbs} g</strong> KH</span>
                    <span><strong>${recipe.fiber} g</strong> Ballaststoffe</span>
                </div>
                <div class="recipe-card-tags">${tags}</div>
            </div>
            <span class="recipe-card-arrow">↗</span>
        </a>`;
}
