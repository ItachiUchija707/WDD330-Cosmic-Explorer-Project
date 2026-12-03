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