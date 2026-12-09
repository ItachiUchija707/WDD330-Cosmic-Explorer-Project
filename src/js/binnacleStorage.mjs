const BINNACLE_KEY = "binnacle";

// this functions get the binnacle array
export function getBinnacle() {
    const wrapBinnacle = localStorage.getItem(BINNACLE_KEY);

    try {
        const unwrapBinnacle = wrapBinnacle ? JSON.parse(wrapBinnacle) : [];
        return Array.isArray(unwrapBinnacle) ? unwrapBinnacle : [];
    }

    catch {
        return [];
    }
};

// this function checks if an item is saved in the binnacle Local Storage
export function isItSaved(itemID) {
    const binnacle = getBinnacle();
    const isItSaved = binnacle.some((log) => log && log.id === itemID);
    return isItSaved;
}

// This saves an item to the binnacle array and then saves the binnacle array in Local Storage
export function saveToBinnacle(item) {
    if (!item) {
        return
    }
    const currentSavingList = getBinnacle();
    // iterate with some which will return at the first value that matches conditional thus always returning only 1 item which should always be the case
    // with unique ids. 

    const itemExists = currentSavingList.some((log) => log && log.id === item.id);

    if (itemExists) {
        return false
    }

    else {
        // if the item does not exist, we add the item to the end of the array, additionally, we check if the array as the notes property which 
        // should be an array where notes will be stored. 
        currentSavingList.push({ ...item, notes: Array.isArray(item.notes) ? item.notes : [] });
        // console.log(currentSavingList);
        localStorage.setItem(BINNACLE_KEY, JSON.stringify(currentSavingList));
        return true;
    }

};

// This saves the binnacle array to Local Storage
export function SaveBinnacle(binnacleArray) {
    if (Array.isArray(binnacleArray)) {
        localStorage.setItem(BINNACLE_KEY, JSON.stringify(binnacleArray));
    }
}

// this saves notes that are attached to a specific item, then it saves the updated item to the binnacle array
export function saveNotes(noteText, itemID) {
    const formatNote = noteText?.trim();
    if (!formatNote) {
        return
    }

    else if (formatNote) {
        // get the local storage array with getbinnacle(), then update the binnacle with the new note
        const binnacleItems = getBinnacle();
        const updateBinnacle = binnacleItems.map((log) => {
            // if the array has a matching item, that one is the only to get updated, the other remain untouched. 
            if (log.id === itemID) {
                // ensure object log has a notes array, if it doesn't, create it
                const notes = Array.isArray(log.notes) ? log.notes : [];
                // return the object, along with a new property notes, copy the existent notes
                // plus the new note
                return { ...log, notes: [...notes, formatNote] };
            }
            return log;
        })
        localStorage.setItem(BINNACLE_KEY, JSON.stringify(updateBinnacle));
        return true;
    }

    else {
        return false
    }

};

// this removes an item from the binnacle array
export function removeFromBinnacle(itemID) {
    if (!itemID) {
        return
    }

    const binnacleItems = getBinnacle();
    const updateBinnacle = binnacleItems.filter((log) => log.id !== itemID);
    localStorage.setItem(BINNACLE_KEY, JSON.stringify(updateBinnacle));
};