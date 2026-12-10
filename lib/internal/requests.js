import { AuthenticationError } from "../internal/errors.js";

const URL = "https://data.rtt.io/";
const TIMEOUT = 10000;

export class RequestSession {
    constructor(requestToken) {
        this.requestToken = requestToken;
        this.headers = {
            "Accept": "application/json",
            "Authorization": `Bearer ${this.requestToken}`,
        };
    }

    async getRequest(endpoint, parameters = null) {
        let url = `${URL}${endpoint}`;

        if (parameters != null) {
            const query = new URLSearchParams(parameters).toString();
            if (query) {
                url += `${url.includes("?") ? "&" : "?"}${query}`;
            }
        }

        const response = await fetch(url, {
            method: "GET",
            headers: this.headers,
            signal: AbortSignal.timeout(TIMEOUT),
        });

        const responseText = await response.text();

        return [response, responseText];
    }

    async updateHeaders() {
        this.headers["Authorization"] = `Bearer ${this.requestToken}`;

        let requestToken = this.requestToken;

        // Test the connection by sending a request to the API info endpoint
        let firstResponse = await this.getRequest("api/info");

        if (!firstResponse[0].ok) {
            let secondResponse = await this.getRequest("api/get_access_token");

            if (!secondResponse[0].ok) {
                throw new AuthenticationError("Request token provided isn't valid")

            } else {
                requestToken = JSON.parse(secondResponse[1]).token;
            }
        }

        this.headers["Authorization"] = `Bearer ${requestToken}`;
    }
}