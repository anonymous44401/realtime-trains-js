import { createParameters } from "./internal/utilities.js";
import { codeLookup } from "./parsing/lookup.js";

const complexity = ["simple", "advanced"]
const complexityMap = {
    "simple": "s",
    "advanced": "a",
}

class RealtimeTrainsJS {
    constructor(
        requestToken,
        complexity,
    ) {
        this.VERSION = "2028.1.0b1 [BETA] (B281010)";

        this._apiComplexity = complexityMap[complexity];
    }

    getDepartures(
        tiploc,
        filterFrom,
        filterTo,
        date,
        dateTo,
        rows,
        time,
        timeTo,
        timeTolerance,
        detailed,
    ) {
        parameters = createParameters(
            tiploc,
            filterFrom,
            filterTo,
            time,
            date,
            timeTo,
            dateTo,
            timeTolerance,
            detailed,
        );


    }



}

let rtt = new RealtimeTrainsJS();

console.log(rtt.VERSION);