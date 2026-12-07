import { getBinnacle, isItSaved, saveNotes, saveToBinnacle, SaveBinnacle } from "./binnacleStorage.mjs";

// this variables are used in render detailed view to determine
// which is current item and whether the listener has a call stack
// facilitating the note saving to the right item
let activeBinnacleItem = null;
let noteListenerAttached = false;

// This function will render the APOD API response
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
    const saveBtn = document.querySelector(".save-btn");

    if (isItSaved(unwrapApod.id)) {
        saveBtn.textContent = "Already Saved!";
    }

    else {
        saveBtn.addEventListener("click", () => {
            if (saveToBinnacle(unwrapApod)) {
                saveBtn.textContent = "Saved";
            }
        });
    }


}

// this function will render all the images from the NASA Imagery API response
// here the event listeners will be attached to be able to call renderDetailedView and SavedToBinnacle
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
            const articleBtn = imgCard.querySelector(".save-btn");
            imgCard.querySelector("h2").textContent = result.title;
            imgCard.querySelector("p").innerHTML = `${result.date} | Image from ${result.source} | ID: ${result.id}`;
            image.src = result.imageUrl;
            image.alt = result.description;
            articleBtn.textContent = isItSaved(result.id) ? "Already Saved" : "Save to Binnacle";

            imgCard.querySelector(".card").addEventListener("click", (event) => {
                if (event.target.closest(".save-btn")) return;
                const closeBtn = document.querySelector("#close-dialog-btn");
                dialogContainer.showModal();
                renderDetailedView(result);
                closeBtn.addEventListener("click", () => {
                    articleBtn.textContent = isItSaved(result.id) ? "Already Saved" : "Save to Binnacle";
                    dialogContainer.close()
                });
            })

            articleBtn.addEventListener("click", () => {
                const wasitSaved = saveToBinnacle(result);
                if (wasitSaved) {
                    articleBtn.textContent = "Saved";
                }

                else {
                    articleBtn.textContent = "Already Saved";
                }

            });

            imagesContainer.appendChild(imgCard);
            renderCount++;
        }

    })

    if (renderCount === 0) {
        const alerts = document.querySelector("#userAlerts");
        alerts.textContent = "No images available for this search";
    }
}

// this function will render the items in the explore page
// when user click this function will be call to render their detailed information
// they will be able to save item in binnacle from here too
export function renderDetailedView(ItemToRender) {
    const articleContainer = document.querySelector("#detailView");

    if (ItemToRender) {
        const itemImgEl = articleContainer.querySelector("img");
        itemImgEl.src = ItemToRender.imageUrl;
        itemImgEl.alt = ItemToRender.description;
        articleContainer.querySelector("#dialog-title").textContent = ItemToRender.title;
        articleContainer.querySelector(".detail-photographer").textContent = `Photographer: ${ItemToRender.photographer}`;
        articleContainer.querySelector(".detail-location").textContent = `Location: ${ItemToRender.location} | Date: ${ItemToRender.date}`;
        articleContainer.querySelector(".detail-description").textContent = `Description: ${ItemToRender.description}`;
        const articleBtn = articleContainer.querySelector(".save-btn");
        const isSaved = isItSaved(ItemToRender.id);
        const originalText = "Save to Binnacle";
        if (isSaved) {
            articleBtn.textContent = "Already Saved";
        }
        else {
            articleBtn.textContent = originalText;
            articleBtn.addEventListener("click", () => {
                saveToBinnacle(ItemToRender);
                articleBtn.textContent = "Saved";
            });
        }
    }
}


// this function will be in charge of rendering all the items in the binnacle
// just a basic view with name and image
export function renderBinnacle() {
    const template = document.querySelector("#binnacle-card-template");
    const binnacleContainer = document.querySelector("#binnacle-container");
    const dialogBox = document.querySelector("#binnacle-detail-dialog");
    const binnacleItems = getBinnacle();

    // if user hasn't saved anything let them know to avoid page purpose confusion
    if (binnacleItems.length === 0) {
        binnacleContainer.innerHTML = "";
        const noSavedItemsEl = document.createElement("h2");
        binnacleContainer.appendChild(noSavedItemsEl);
        binnacleContainer.querySelector("h2").textContent = "No items saved yet. Add items to your binnacle and come back!";
    }
    // clear the container before to avoid duplicates
    else {
        binnacleContainer.innerHTML = "";
        binnacleItems.forEach((item) => {
            const clone = template.content.cloneNode(true);
            const articleBinnacle = clone.querySelector(".binnacle-article");
            const imageB = articleBinnacle.querySelector("img");

            imageB.src = item.imageUrl;
            imageB.alt = item.description;
            const id = articleBinnacle.dataset.id = item.id;
            const removeBtn = articleBinnacle.querySelector(".remove-btn");
            articleBinnacle.querySelector("h2").textContent = item.title;

            articleBinnacle.addEventListener("click", (e) => {
                e.preventDefault();
                if (e.target.closest(".remove-btn")) return;
                const closeDialog = dialogBox.querySelector("#close-binnacle-dialog");
                dialogBox.showModal();
                renderSavedItem(item);
                closeDialog.addEventListener("click", () => dialogBox.close());
            });

            removeBtn.addEventListener("click", () => {
                const freshBinnacle = getBinnacle();
                const updatedBinnacle = freshBinnacle.filter((log) => log.id !== id);
                SaveBinnacle(updatedBinnacle);
                renderBinnacle();
            })

            binnacleContainer.appendChild(articleBinnacle);
        })
    }
}

// this function will be in charge of rendering the items saved to the binnacle 
// in a dialog box that will access to add notes and see more information about the item saved
export function renderSavedItem(binnacleItem) {
    const container = document.querySelector(".binnacle-detail");
    const imageC = container.querySelector("img");
    const notesContainer = document.querySelector(".notes-list");

    // get a fresh binnacle so it renders the latest content and not the one from the first call in renderNASAitems
    const updatedBinnacle = getBinnacle();
    // get the binnacle item from the updated binnacle so that items render the latest values
    const freshItem = updatedBinnacle.find((item) => item.id === binnacleItem.id) || binnacleItem;
    activeBinnacleItem = freshItem;

    notesContainer.innerHTML = "";
    imageC.src = freshItem.imageUrl;
    imageC.alt = freshItem.description;

    container.querySelector("#binnacle-dialog-title").textContent = freshItem.title;
    container.querySelector(".detail-photographer").innerHTML = `Photographer: ${freshItem.photographer}`;
    container.querySelector(".detail-location").textContent = `Location: ${freshItem.location}`;
    // APOD items and NASA images have an unshared property when build: explanation, here we checked if that property exist
    // when iterating over each item, if it exist, we set the innerHTMl to explanation with the fallback to description if not an APOD item
    container.querySelector(".detail-description").innerHTML = freshItem?.explanation ? freshItem.explanation : freshItem.description;
    // iterate over the notes array, returning them into a li element
    // format notes with join to so that innerHTML can render them correctly
    const notes = freshItem?.notes.map((note) => `<li>${note}</li>`).join("");
    notesContainer.innerHTML = notes;

    // manage note saving section
    const saveNoteBtn = container.querySelector(".save-note-btn");
    const originalBtnText = saveNoteBtn.textContent;

    if (!noteListenerAttached) {
        saveNoteBtn.addEventListener("click", (e) => {
            e.preventDefault();
            if (!activeBinnacleItem) return;

            const inputNoteEl = container.querySelector("#binnacle-note-input");
            const noteText = inputNoteEl.value;
            const wasNoteSaved = saveNotes(noteText, activeBinnacleItem.id);

            // clear the input box, let the user know that note was saved
            // show the new note in the DOM after saving, put back the original text in the save button
            if (wasNoteSaved) {
                inputNoteEl.value = "";
                saveNoteBtn.textContent = "Saved!";

                const newNote = document.createElement("li");
                newNote.textContent = noteText.trim();
                notesContainer.appendChild(newNote);

                setTimeout(() => {
                    saveNoteBtn.textContent = originalBtnText;
                }, 2000);
            }
        });
        noteListenerAttached = true;
    }

}
