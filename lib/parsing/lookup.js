import { LookupData } from "../internal/details.js";

export function codeLookup(code, data) {
    let foundLocations = [];
    let seen = [];
    let locations = JSON.parse(data)["locations"];

    // Iterate over each stop. Check if the code is the same as the stop shortCode or longCode.
    // If they are equal, add the stop description to the locations
    for (let i = 0; i < locations.length; i++) {
        let matched = false;

        if (locations[i].hasOwnProperty("longCode") && locations[i]["longCode"] === code.toUpperCase()) {
            matched = true;
        }
        else if (locations[i].hasOwnProperty("shortCode") && locations[i]["shortCode"] === code.toUpperCase()) {
            matched = true;
        }

        if (matched) {
            let description = locations[i]["description"];

            if (!seen.hasOwnProperty(description)) {
                seen.push(description);
                foundLocations.push(new LookupData(code, description));
            }
        }
    }

    return foundLocations;
}

export function locationLookup(location, data) {
    let codes = [];
    let locations = JSON.parse(data)["locations"];

    // Iterate over each stop. Check if the location is the same as the stop description.
    // If they are equal, check if there's a shortCode (CRS code). Add this to codes if
    // there is one. All locations have a longCode (TIPLOC), so add this to codes
    for (let i = 0; i < locations.length; i++) {
        if (locations[i]["description"]
            .toLowerCase()
            .includes(location.toLowerCase())) {
            if (locations[i].hasOwnProperty("shortCode")) {
                codes.push(new LookupData(locations[i]["shortCode"], locations[i]["description"]));
            }

            codes.push(new LookupData(locations[i]["longCode"], locations[i]["description"]));
        }
    }

    return codes;
}

export function lookupCheck(code, location, data) {
    let found = false;
    let locations = JSON.parse(data)["locations"];

    // Iterate over each stop. Check if the code is the same as the stop shortCode or longCode.
    // If they are the same, check the description against the location. If they match, set the
    // found flag to True and break
    for (let i = 0; i < locations.length; i++) {
        let matched = false;

        if (locations[i].hasOwnProperty("longCode") && locations[i]["longCode"] === code.toUpperCase()) {
            matched = true;
        }
        else if (locations[i].hasOwnProperty("shortCode") && locations[i]["shortCode"] === code.toUpperCase()) {
            matched = true;
        }

        if (matched && locations[i]["description"].toLowerCase() === location.toLowerCase()) {
            found = true;
            break;
        }
    }

    return found;
}