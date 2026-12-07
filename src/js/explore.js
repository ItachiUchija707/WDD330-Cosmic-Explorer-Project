import { runSearch, navigation, loadheaderfooter, updateFooter } from "./utils.mjs";

const params = new URLSearchParams(window.location.search);
const queryFromParams = params.get("q");

// list of keywords to use in randomizer event listener
const cosmosKeywords = [
    "James Webb Space Telescope",
    "Hubble Space Telescope",
    "Spitzer Space Telescope",
    "Chandra X-ray Observatory",
    "Artemis",
    "Apollo",
    "Gemini program",
    "Mercury program",
    "Space Shuttle",
    "Mars rover",
    "Perseverance",
    "Curiosity",
    "Opportunity",
    "Spirit",
    "Ingenuity",
    "Mars lander",
    "Voyager",
    "Cassini",
    "Juno",
    "New Horizons",
    "Galileo spacecraft",
    "Parker Solar Probe",
    "OSIRIS-REx",
    "Dawn spacecraft",
    "nebula",
    "Orion Nebula",
    "Crab Nebula",
    "Carina Nebula",
    "Pillars of Creation",
    "supernova",
    "black hole",
    "event horizon",
    "neutron star",
    "pulsar",
    "exoplanet",
    "milky way",
    "Andromeda galaxy",
    "galaxy cluster",
    "spiral galaxy",
    "Mercury",
    "Venus",
    "Earth from space",
    "Moon",
    "lunar surface",
    "Mars",
    "Jupiter",
    "Great Red Spot",
    "Saturn",
    "Saturn rings",
    "Uranus",
    "Neptune",
    "Europa",
    "Titan",
    "Enceladus",
    "international space station",
    "astronaut spacewalk",
    "solar flare",
    "aurora",
    "asteroid",
    "comet"
];

await loadheaderfooter();
// these variables only exist after loadheaderfooter has completed its job as well as functions hereafter
updateFooter();
navigation();

const userAlerts = document.querySelector("#userAlerts");
const searchForm = document.querySelector("#search-form");
const spotlightBtnsList = document.querySelectorAll(".spotlight-btn");
const exploreCosmosBtn = document.querySelector("#explore-cosmos-btn");

if (!queryFromParams) {
    await runSearch("Apollo");
    userAlerts.textContent = "Try searching something";
}

else if (queryFromParams) {
    runSearch(queryFromParams);
}

if (searchForm) {
    searchForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const inputEl = document.querySelector("#user-query");
        const searchRequest = inputEl?.value.trim();
        if (searchRequest) {
            userAlerts.textContent = "";
            runSearch(searchRequest);
        }
        else {
            userAlerts.textContent = "Invalid or Empty Search Term. Please Try again";
        }

    });
}

spotlightBtnsList.forEach((btn) => {
    btn.addEventListener("click", () => {
        const query = btn.dataset.query;
        runSearch(query);
    })
});

exploreCosmosBtn.addEventListener("click", () => {
    const randomIndex = Math.random() * cosmosKeywords.length;
    const query = Math.floor(randomIndex);
    runSearch(cosmosKeywords[query]);
});





