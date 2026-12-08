import {
    FileWriteError,
    InvalidDateProvided,
    InvalidTimeProvided,
    InvalidTIPLOCProvided,
    InvalidUIDProvided
} from "./errors"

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
    tiploc = "",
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
}

export function validateTIPLOC(tiploc) {
    if (length(tiploc) > 7 || length(tiploc) < 3) {
        throw new InvalidTIPLOCProvided(tiploc);
    }

    return tiploc;
}