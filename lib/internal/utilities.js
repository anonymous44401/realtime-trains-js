import {
    InvalidDateRangeProvided,
    InvalidDateProvided,
    InvalidTimeProvided,
    InvalidTIPLOCProvided,
    InvalidUIDProvided
} from "../internal/errors.js"

// Check the delay between two provided times
export const checkTimes = (from, to) => {
    let delay = (getDateTimeInMS(from) - getDateTimeInMS(to)) / 1000;

    if (delay > 0) {
        throw new InvalidDateRangeProvided(from, to);
    }

    return delay;
};


// Create a new search query for board data requests to the API
export const createParameters = (
    tiploc,
    filterFrom = "",
    filterTo = "",
    timeFrom = "",
    dateFrom = "",
    timeTo = "",
    dateTo = "",
    timeTolerance = false,
    detailed = false,
) => {
    // Create the parameters for the API request based on the parameters 
    // provided. The tiploc parameter is required, but the filter_from, 
    // filter_to, time, and date parameters are optional. If the optional 
    // parameters are not provided, they will be set to an empty string 

    if (!tiploc) {
        throw new InvalidTIPLOCProvided(tiploc);
    }

    // in the parameters dictionary.
    let parameters = {
        "code": `gb-nr:${validateTIPLOC(tiploc.toUpperCase())}`,
        "filterFrom": "",
        "filterTo": "",
        "timeFrom": "",
        "timeTo": "",
        "timeTolerance": `${timeTolerance}`,
        "detailed": `${detailed}`,
    }

    if (filterFrom) {
        parameters["filterFrom"] = `gb-nr:${validateTIPLOC(filterFrom.toUpperCase())}`;
    }

    if (filterTo) {
        parameters["filterTo"] = `gb-nr:${validateTIPLOC(filterTo.toUpperCase())}`;
    }

    // If there was a time, validate the time and set the values
    if (timeFrom) {
        parameters["timeFrom"] = validateTime(timeFrom);

        // If there's no date, prepend the current date to timeFrom
        if (!dateFrom) {
            parameters["timeFrom"] = `${getDate()} ${parameters["timeFrom"]}`;
        }
    }

    // If there was a date, validate the date and add the previously defined 
    // value of timeFrom. If a time wasn't provided, use 0000
    if (dateFrom) {
        parameters["timeFrom"] = `${validateDate(dateFrom)} ${parameters["timeFrom"]}`;

        if (!timeFrom) {
            parameters["timeFrom"] += "00:00:00";
        }

        // If a dateFrom was provided and no others were, set the timeTo to 
        // the given date and the time to 2359
        if (!timeTo && !timeFrom && !dateTo) {
            parameters["timeTo"] = `${validateDate(dateFrom)} 23:59:00`;

            parameters["timeFrom"] = (parameters["timeFrom"].split(" ")).join("T");
            parameters["timeTo"] = (parameters["timeTo"].split(" ")).join("T");

            return parameters;
        }
    }

    // If neither a timeFrom or dateFrom were provided, set the 
    // timeFrom to now
    if (!timeFrom && !dateFrom) {
        parameters["timeFrom"] = getDateTime();

        // If neither a date or time were provided, set the timeFrom to 
        // 4 hours from now and return parameters
        if (!timeTo && !dateTo) {
            parameters["timeTo"] = getDateTime(getDeltaInMS(4, "h"));

            parameters["timeFrom"] = (parameters["timeFrom"].split(" ")).join("T");
            parameters["timeTo"] = (parameters["timeTo"].split(" ")).join("T");

            return parameters;
        }
    }

    // If there was a time, validate the time and set the value
    if (timeTo) {
        parameters["timeTo"] = validateTime(timeTo);
    }

    // If there was a date, validate the date and add the previously defined 
    // value of timeTo if a time was provided. If not, use 0000
    if (dateTo) {
        parameters["timeTo"] = `${validateDate(dateTo)} ${parameters["timeTo"]}`;

        if (!timeTo && dateTo !== dateFrom) {
            parameters["timeTo"] += "00:00:00";

        } else if (!timeTo && dateTo === dateFrom) {
            parameters["timeTo"] += "23:59:00";

        }

    } else {
        // If there was no date, prepend the date provided previously 
        // (in timeFrom) to timeTo
        parameters["timeTo"] = `${parameters["timeFrom"].split(" ")[0]} ${parameters["timeTo"]}`;
    }

    // If neither a date or time were provided, set the timeTo to 4 hours from 
    // the date provided previously (in timeFrom)
    if (!timeTo && !dateTo) {


        parameters["timeTo"] = getDateTime(
            getDateTimeInMS(parameters["timeFrom"]) + (4 * 3600000)
        );

    }

    checkTimes(parameters["timeFrom"], parameters["timeTo"])

    parameters["timeFrom"] = (parameters["timeFrom"].split(" ")).join("T");
    parameters["timeTo"] = (parameters["timeTo"].split(" ")).join("T");

    return parameters;
};


// Get the current date in the form YYYY-MM-DD
export const getDate = () => {
    return new Date().toISOString().split("T")[0];
};


// Get the provided dateTime in milliseconds 
const getDateTimeInMS = (dateTime) => {
    let d = dateTime.split(" ");

    let date = d[0].split("-");

    let time = d[1].split(":");

    return new Date(date[0], date[1] - 1, date[2], time[0], time[1], time[2])
        .getTime();
};


// Get the time +/- delta from NOW in milliseconds. 
// Delta is provided in hours by default
const getDeltaInMS = (delta, unit = "h") => {
    if (["h", "m", "s", "ms"].includes(unit.toLowerCase())) {
        switch (unit.toLowerCase()) {
            case "h":
                delta *= 3600000;
                break;

            case "m":
                delta *= 60000;
                break;

            case "s":
                delta *= 1000;
                break;

            default:
                break;
        }

        let date = (new Date().getTime());

        return date + delta;

    } else {
        throw new Error("Invalid unit provided:: getDeltaInMS");
    }
};

// Get the current date/time +/- delta in the form YYYY-MM-DD HH:MM:SS
// Delta provided is milliseconds
export const getDateTime = (delta = 0) => {
    let dateTime = "";
    if (delta !== 0) {
        dateTime = new Date(delta).toISOString().split("T");

    } else {
        dateTime = new Date().toISOString().split("T");
    }

    return `${dateTime[0]} ${dateTime[1].split(".")[0]}`;
}

export function getScheduledTime(data, time) {
    return data[time].split("T")[1];
};


// Validate the date provided by the user. The date must be in the format 
// YYYY-MM-DD, and must be a valid date. If the date is not valid, raise an error.
export const validateDate = (date) => {
    if (
        date.match("^[1-9][0-9][0-9]{2}-([0][1-9]|[1][0-2])-([1-2][0-9]|[0][1-9]|[3][0-1])$")
        === null
    ) {
        throw new InvalidDateProvided(date);
    }

    return date;
};

// Validate the time provided by the user. The time must be in the format HHMM
// or HH:MM, and must be a valid time. If the time is not valid, raise an error.
export const validateTime = (time) => {
    if (time.match("^([01][0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$") === null) {
        if (time.match("^([01][0-9]|2[0-3])([0-5][0-9])([0-5][0-9])$") === null) {
            throw new InvalidTimeProvided(time);
        }

        return `${time.slice(0, 2)}:${time.slice(2, 4)}:${time.slice(4, 6)}`;
    }

    return time;
};

// Validate the TIPLOC/CRS provided by the user. the TIPLOC/CRS must be a string 
// which must have between 3 and 7 characters.
export const validateTIPLOC = (tiploc) => {
    if (tiploc.length > 7 || tiploc.length < 3) throw new InvalidTIPLOCProvided(tiploc);

    return tiploc;
};

// Validate the service UID provided by the user. The UID must be a string which
// can start with a capital letter and must have 5 digits (e.g. A12345 or 12345).
// If the UID is not valid, raise an error.
export const validateUID = (serviceUID) => {
    if (!serviceUID || serviceUID.match("^[A-Z]?[0-9]{5}$") === null) throw new InvalidUIDProvided(serviceUID);

    return serviceUID;
};