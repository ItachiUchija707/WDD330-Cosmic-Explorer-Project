// import { getData } from "./apiServices.mjs";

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

export function renderAPOD(apodObject) {
    const unwrapApod = apodObject[0];
    const apodTemplate = document.querySelector("#apod-template");
    const apodCard = apodTemplate.content.cloneNode(true);
    const apodContainer = document.querySelector("main");
    const image = apodCard.querySelector("img");

    // here the content is assigned for each html tag quering the normalized object. 
    apodCard.querySelector("h2").textContent = unwrapApod.title;
    apodCard.querySelector("p").textContent = unwrapApod.date;
    image.src = unwrapApod.imageUrl;
    image.alt = unwrapApod.description;
    apodCard.querySelector("div").innerHTML = unwrapApod.explanation;

    apodContainer.innerHTML = "";
    apodContainer.appendChild(apodCard);
   
}

export function renderNASAImages(imagesArray) {
    const imgTemplate = document.querySelector("#nasa-card-template");
    const imagesContainer = document.querySelector("main");
    // initiate counter to inspect at the end of the loop whether items are being rendered 
    let renderCount = 0;

    // here the content is assigned for each html tag querying the normalized object.
    // I iterate over each array element and create cards over each iteration
    imagesContainer.innerHTML = "";
    imagesArray.forEach((result) => {
// items without a valid url are skipped to avoid rendering issues
        if (result.imageUrl) {
            const imgCard = imgTemplate.content.cloneNode(true);
            const image = imgCard.querySelector("img");
            const dialogContainer = document.querySelector("#item-detail-dialog");

            imgCard.querySelector("h2").textContent = result.title;
            imgCard.querySelector("p").innerHTML = `${result.date} | Image from ${result.source} | ID: ${result.id}`;
            image.src = result.imageUrl;
            image.alt = result.description;
            
            imgCard.querySelector(".card").addEventListener("click", () => {
                const closeBtn = document.querySelector("#close-dialog-btn");
                dialogContainer.showModal();
                renderDetailedView(result);
                closeBtn.addEventListener("click", () => dialogContainer.close() );
            })

            imagesContainer.appendChild(imgCard);
            renderCount++;
        }

    })

    if (renderCount === 0) {
        const alerts = document.querySelector("#userAlerts");
        alerts.textContent = "No images available for this search";
    }
}

export function renderDetailedView(ItemToRender) {
    const articleContainer = document.querySelector("#detailView");

    if (ItemToRender) {
        const itemImgEl = articleContainer.querySelector("img");
        itemImgEl.src = ItemToRender.imageUrl;
        itemImgEl.alt = ItemToRender.description;
        articleContainer.querySelector("#dialog-title").textContent = ItemToRender.title;
        articleContainer.querySelector(".detail-photographer").textContent = `Photographer: ${ItemToRender.photographer}`;
        articleContainer.querySelector(".detail-location").textContent = `Location: ${ItemToRender.location} | Date: ${ItemToRender.date}`;
        articleContainer.querySelector(".detail-description").textContent = ItemToRender.description;
    }
}

export function buildURLquery(userQuery) {
    const formatQuery = encodeURIComponent(userQuery.trim());
    return `https://images-api.nasa.gov${nasaApiEndpoints.search}?q=${formatQuery}`;
}




// const ItemtoRender = await getData(nasaAPIurl);
// renderNASAImages(ItemtoRender);
// const getdata = await fetch(apodAPIurl);
// console.log(await getdata.json());
// console.log(await getData(apodAPIurl))