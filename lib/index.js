import { createBoard } from "./parsing/createBoard.js";
import { createParameters } from "./internal/utilities.js";
import { codeLookup } from "./parsing/lookup.js";
import { RequestSession } from "./internal/requests.js";


export class RealtimeTrainsJS {
    constructor(requestToken) {
        this.VERSION = "2028.1.0b1 [BETA] (B281010)";

        this.session = new RequestSession(requestToken);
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

        apiResponse = "";


    }

}

