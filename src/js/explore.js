import { runSearch } from "./utils.mjs";

const params = new URLSearchParams(window.location.search);
const queryFromParams = params.get("q");
const userAlerts = document.querySelector("#userAlerts");
const searchForm = document.querySelector("#search-form");

if (!queryFromParams) {
    await runSearch("Apollo");
    userAlerts.textContent = "Try searching something";
}

else if (queryFromParams) {
    runSearch(queryFromParams); 
}

if (searchForm)
{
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



