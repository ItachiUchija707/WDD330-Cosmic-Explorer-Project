import { renderAPOD } from "./renderUI.mjs";
import { getData } from "./apiServices.mjs";
const searchForm = document.querySelector("#search-form");

const apodAPIurl = `https://science.nasa.gov/wp-json/wp/v2/apod-basic?page=1&per_page=1`;

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const inputEl = document.querySelector("#user-query");
    if (inputEl) {
        const searchRequest = inputEl?.value.trim() || "Apollo";
        const params = new URLSearchParams({ q: searchRequest });
        window.location.href = `explore.html?${params.toString()}`;
    } 
});

const imageOfTheDay = await getData(apodAPIurl);
renderAPOD(imageOfTheDay);