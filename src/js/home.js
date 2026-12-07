import { renderAPOD } from "./renderUI.mjs";
import { getData } from "./apiServices.mjs";
import { loadheaderfooter, navigation, updateFooter } from "./utils.mjs";

const apodAPIurl = `https://science.nasa.gov/wp-json/wp/v2/apod-basic?page=1&per_page=1`;

// if a await statement is not placed before loadheaderfooter, some elements such as pageIcon won't be available
// to be selected yet throwing some errors
await loadheaderfooter();
updateFooter();
// add a class to the icon page only on the index where it's supposed to run the animation telescoping
const pageIcon = document.querySelector(".page-icon");
const searchForm = document.querySelector("#search-form");
if (pageIcon) {
  pageIcon.classList.add("animationToggle");
}
navigation();


// event listener to check if user enters a search which will take the user to the explore page
// the user query it's sent with URLSearchParams so it later can be render on page load.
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

