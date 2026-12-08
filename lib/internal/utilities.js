import {
    FileWriteError,
    InvalidDateProvided,
    InvalidTimeProvided,
    InvalidTIPLOCProvided,
    InvalidUIDProvided
} from "./errors.js"

export function checkDelay(schedule, expected) {
    let delay = Date(expected).getSeconds() - Date(schedule).getSeconds()

    if (delay < -43200) {
        delay += 86400;
    } else if (delay > 43200) {
        delay -= 86400;
    }

    return delay;
}

export function createParameters(
    tiploc,
    filterFrom = "",
    filterTo = "",
    timeFrom = "",
    dateFrom = "",
    timeTo = "",
    dateTo = "",
    timeTolerance = false,
    detailed = false,
) {
    let parameters = {
        "code": `gb-nr${validateTIPLOC(tiploc.toUpperCase())}`,
        "filterFrom": "",
        "filterTo": "",
        "timeFrom": "",
        "timeTo": "",
        "timeTolerance": `${timeTolerance}`,
        "detailed": `${detailed}`,
    }

    if (filterFrom !== "") {
        parameters["filterFrom"] = `gb-nr${validateTIPLOC(filterFrom.toUpperCase())}`;
    }

    if (filterTo !== "") {
        parameters["filterTo"] = `gb-nr${validateTIPLOC(filterTo.toUpperCase())}`;
    }
}

export function validateDate(date) {
    // Validate the date provided by the user. The date must be in the format YYYY-MM-DD,
    // and must be a valid date. If the date is not valid, raise an error.

    if (time.match("^[1-9][0-9][0-9]{2}-([0][1-9]|[1][0-2])-([1-2][0-9]|[0][1-9]|[3][0-1])$")) {
        throw new InvalidDateProvided(date);
    }

    return date;
}

export function validateTime(time) {
    // Validate the time provided by the user. The time must be in the format HHMM or
    // HH:MM, and must be a valid time. If the time is not valid, raise an error.
    if (time.match("^([01][0-9]|2[0-3]):([0-5][0-9])$") === null) {
        if (time.match("^([01][0-9]|2[0-3])([0-5][0-9])$") === null) {
            throw new InvalidTimeProvided(time);
        }

        return time;
    }

    return time.split`:`.join``;
}


export function validateTIPLOC(tiploc) {
    // Validate the TIPLOC/CRS provided by the user. the TIPLOC/CRS must be a string which 
    // Must have between 3 and 7 characters.
    if (tiploc.length > 7 || tiploc.length < 3) throw new InvalidTIPLOCProvided(tiploc);

    return tiploc;
}

export function validateUID(serviceUID) {
    // Validate the service UID provided by the user. The UID must be a string which
    // can start with a capital letter and must have 5 digits (e.g. A12345 or 12345).
    // If the UID is not valid, raise an error.
    if (serviceUID.match("^[A-Z]?[0-9]{5}$") === null) throw new InvalidUIDProvided(serviceUID);

    return serviceUID;
}