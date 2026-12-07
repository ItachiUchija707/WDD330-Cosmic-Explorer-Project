import { getData } from "./apiServices.mjs";
import { renderNASAImages } from "./renderUI.mjs";

const params = new URLSearchParams(window.location.search);
const nasaApiEndpoints = {
    // Enter the nasa id after each to get the object's desire data
    search: "/search",
    assetById: "/asset/",
    metadata: "/medata/",
    captions: "/captions/",
    // "/album/{album_name}"
    album: "/album/",
}

// This url will query only one object from the API
const apodAPIurl = `https://science.nasa.gov/wp-json/wp/v2/apod-basic?page=1&per_page=1`;

// this function reduce code lines in other modules, it's in charge of passing the query to buildURLquery
// which will return a url string with the query embedded, with the query getData() it's called to return array
// once array is available, renderNASAimages renders array items and finally syncURL updates the query paramater on the url window. 

export async function runSearch(userQuery) {
    const alerts = document.querySelector("#userAlerts");

    const cleanAPIUrl = buildURLquery(userQuery);

    try {
        const results = await getData(cleanAPIUrl);

        if (results) {
            if (alerts && alerts.textContent !== "Try searching something") {
                alerts.textContent = "";
            }
            renderNASAImages(results);
            syncURL(userQuery);
        }

    }

    catch (error) {
        alerts.textContent = `Something went wrong: HTTP ${error}`;
        throw error;
    }

}

// This functions takes the user query to place it into the url smoothly, taking off white spaces and other symbold so api calls can run
// without errors. 
function buildURLquery(userQuery) {
    const formatQuery = encodeURIComponent(userQuery.trim());
    return `https://images-api.nasa.gov${nasaApiEndpoints.search}?q=${formatQuery}`;
}

// This functions updates the browser window url so the user can refresh the page correctly and share the page with the current query. 
function syncURL(userQuery) {
    const nextParams = new URLSearchParams(window.location.search);
    nextParams.set("q", userQuery.trim());
    const nextUrl = `${window.location.pathname}?${nextParams.toString()}`;
    window.history.replaceState({}, "", nextUrl);
}

// this function activates the classes on the menu button and search button for mobile views
export function navigation() {
    const navBtn = document.querySelector("#menu-toggle-btn");
    const navBar = document.querySelector("nav");
    const searchBtn = document.querySelector("#search-toggle-btn");
    const searchBar = document.querySelector(".search-form");

    navBtn.addEventListener("click", () => {
        navBar.classList.toggle("is-open");
        navBtn.classList.toggle("is-open");
    })

    searchBtn.addEventListener("click", () => {
        searchBtn.classList.toggle("is-open");
        searchBar.classList.toggle("is-open");
    })
}

// this function renders the innerHTML of a element
function renderWithTemplate(
    template,
    parentElement) {
    parentElement.innerHTML = template;
}

// this functions loads a template/hmtl content
async function loadTemplate(path) {
    const res = await fetch(path);
    const template = await res.text();
    return template;
}

// this function calls 2 other functions to render header/footer
export async function loadheaderfooter() {
    const currentPath = window.location.pathname;
    const headerElement = document.querySelector("#main-header");

    // Load the appropriate header
    if (currentPath === "/WDD330-Cosmic-Explorer-Project/explore.html") {
        const exploreHeader = await loadTemplate("./partials/exploreHeader.html");
        renderWithTemplate(exploreHeader, headerElement);
    } else {
        const headerTemplate = await loadTemplate("./partials/header.html");
        renderWithTemplate(headerTemplate, headerElement);
    }

    // Always load the footer, regardless of the page
    const footerTemplate = await loadTemplate("./partials/footer.html");
    const footerElement = document.querySelector("#dfooter");

    if (footerElement) {
        renderWithTemplate(footerTemplate, footerElement);
    }
}



export function updateFooter() {
    const yearElement = document.querySelector("#currentYear");
    const lastModified = document.querySelector("#lastModified");

    const currentYear = new Date().getFullYear();

    if (yearElement) {
        yearElement.textContent = currentYear;
    }

    if (lastModified) {
        lastModified.textContent = document.lastModified;
    }
}
