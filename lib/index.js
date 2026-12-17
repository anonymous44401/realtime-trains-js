import { createBoard } from "./parsing/createBoard.js";
import { createParameters, getDate, getDateTime, validateDate, validateUID } from "./internal/utilities.js";
import { codeLookup, locationLookup, lookupCheck } from "./parsing/lookup.js";
import { RequestSession } from "./internal/requests.js";
import { APIResponseError, NoDataFound } from "./internal/errors.js";
import { createServiceRecord } from "./parsing/createService.js";


export class RealtimeTrainsJS {
    constructor(requestToken) {
        this.VERSION = "2027.1.0b2 [BETA] (B2710299)";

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

        if (this.session.validUntil < getDateTime()) {
            // If the request token has has expired, update the headers
            await this.session.updateHeaders();
        }

        const apiResponse = await this.session.getRequest("rtt/location", parameters);

        const response = apiResponse[0];
        const content = JSON.parse(apiResponse[1]);

        if (response.ok) {
            if (raw) {
                return content;
            }

            return createBoard(content, rows);

        } else if (response.status === 404) {
            throw new NoDataFound();

        } else {
            throw new APIResponseError(`Failed to connect to the RTT API server: ${response.status} \nResponse message: ${JSON.stringify(content)}`);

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

        if (this.session.validUntil < getDateTime()) {
            // If the request token has has expired, update the headers
            await this.session.updateHeaders();
        }

        const apiResponse = await this.session.getRequest("rtt/service", parameters);

        const response = apiResponse[0];
        const content = JSON.parse(apiResponse[1]);

        if (response.ok) {
            if (raw) {
                return content;
            }

            return createServiceRecord(content, serviceUID);

        } else if (response.status === 404) {
            throw new NoDataFound();

        } else {
            throw new APIResponseError(`Failed to connect to the RTT API server: ${response.status} \nResponse message: ${JSON.stringify(content)}`);

        }
    }

    async lookup(
        location = null,
        code = null,
        raw = false,
    ) {
        if (this.session.validUntil < getDateTime()) {
            // If the request token has has expired, update the headers
            await this.session.updateHeaders();
        }

        const apiResponse = await this.session.getRequest("data/locations_ungrouped");

        const response = apiResponse[0];
        const content = JSON.parse(apiResponse[1]);

        if (response.ok) {
            if (raw || (!location && !code)) {
                return content;

            } else if (location && code) {
                return lookupCheck(code, location, content);

            } else if (location && !code) {
                return locationLookup(location, content);

            } else if (code && !location) {
                return codeLookup(code, content);

            }

            return;


        } else if (response.status === 404) {
            throw new NoDataFound();

        } else {
            throw new APIResponseError(`Failed to connect to the RTT API server: ${response.status} \nResponse message: ${JSON.stringify(content)}`);

        }
    }
}

