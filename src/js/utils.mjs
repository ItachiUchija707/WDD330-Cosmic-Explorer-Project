import { getData } from "./apiServices.mjs";
import { renderNASAImages, buildURLquery } from "./renderUI.mjs";

const params = new URLSearchParams(window.location.search);
const queryFromParams = params.get("q");

export async function runSearch(userQuery) {
    const alerts = document.querySelector("#userAlerts");
    const cleanAPIUrl = buildURLquery(userQuery);

    try {
        const results = await getData(cleanAPIUrl);

        if (results) {
            alerts.textContent = "";
            renderNASAImages(results);
            syncURL(userQuery);
        }
    }

    catch (error) {
        alerts.textContent = `Something went wrong: HTTP ${error}`;
        throw error;
    }

}

function syncURL(userQuery) {
    const nextParams = new URLSearchParams(window.location.search);
    nextParams.set("q", userQuery.trim());
    const nextUrl = `${window.location.pathname}?${nextParams.toString()}`;
    window.history.replaceState({}, "", nextUrl);
}