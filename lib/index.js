import { createBoard } from "./parsing/createBoard.js";
import { createParameters, getDate, validateDate, validateUID } from "./internal/utilities.js";
import { codeLookup, locationLookup, lookupCheck } from "./parsing/lookup.js";
import { RequestSession } from "./internal/requests.js";
import { APIResponseError, NoDataFound } from "./internal/errors.js";
import { createServiceRecord } from "./parsing/createService.js";


export class RealtimeTrainsJS {
    constructor(requestToken) {
        this.VERSION = "2028.1.0b1 [BETA] (B281011)";

        this.session = new RequestSession(requestToken);
    }

    async getDepartures(
        tiploc,
        filterFrom = "",
        filterTo = "",
        date = "",
        dateTo = "",
        rows = Infinity,
        time = "",
        timeTo = "",
        timeTolerance = false,
        detailed = false,
        raw = false,
    ) {
        let parameters = createParameters(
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

        // console.log(parameters);

        let apiResponse = await this.session.getRequest("rtt/location", parameters);

        if (!apiResponse[0].ok) {
            // If code 401, retry request after updating headers(request token may have expired)
            await this.session.updateHeaders();

            apiResponse = await this.session.getRequest("rtt/location", parameters);
        }

        let response = apiResponse[0];
        let text = JSON.parse(apiResponse[1]);

        if (response.ok) {
            if (raw) {
                return text;
            }

            return createBoard(text, rows);

        } else if (response.status === 404) {
            throw new NoDataFound();

        } else {
            throw new APIResponseError(`Failed to connect to the RTT API server: ${response.status} \nResponse message: ${JSON.stringify(text)}`);

        }
    }

    async getService(
        serviceUID,
        date = getDate(),
        detailed = false,
        raw = false,
    ) {
        let parameters = {
            "uniqueIdentity": `gb-nr:${validateUID(serviceUID)}:${validateDate(date)}`,
            "detailed": `${detailed}`,
        }

        let apiResponse = await this.session.getRequest("rtt/service", parameters);

        if (!apiResponse[0].ok) {
            // If code 401, retry request after updating headers(request token may have expired)
            await this.session.updateHeaders();

            apiResponse = await this.session.getRequest("rtt/service", parameters);
        }

        let response = apiResponse[0];
        let text = JSON.parse(apiResponse[1]);

        if (response.ok) {
            if (raw) {
                return text;
            }

            return createServiceRecord(text, serviceUID);

        } else if (response.status === 404) {
            throw new NoDataFound();

        } else {
            throw new APIResponseError(`Failed to connect to the RTT API server: ${response.status} \nResponse message: ${JSON.stringify(text)}`);

        }
    }

    async lookup(
        location = null,
        code = null,
        raw = false,
    ) {
        let apiResponse = await this.session.getRequest("data/locations_ungrouped");

        if (!apiResponse[0].ok) {
            // If code 401, retry request after updating headers(request token may have expired)
            await this.session.updateHeaders();

            apiResponse = await this.session.getRequest("data/locations_ungrouped");
        }

        let response = apiResponse[0];
        let text = JSON.parse(apiResponse[1]);

        if (response.ok) {
            if (raw) {
                return text;

            } else if (location && code) {
                return lookupCheck(code, location, text);

            } else if (location && !code) {
                return locationLookup(location, text);

            } else if (code && !location) {
                return codeLookup(code, text);

            }

            return;


        } else if (response.status === 404) {
            throw new NoDataFound();

        } else {
            throw new APIResponseError(`Failed to connect to the RTT API server: ${response.status} \nResponse message: ${JSON.stringify(text)}`);

        }
    }
}

