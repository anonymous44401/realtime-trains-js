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
        this.validUntil = "";
    }

    async getRequest(endpoint, parameters = null) {
        let url = `${URL}${endpoint}`;

        if (parameters != null) {
            const query = new URLSearchParams(parameters).toString();
            if (query) {
                url += `?${query}`;
            }
        }

        const response = await fetch(url, {
            method: "GET",
            headers: this.headers,
            signal: AbortSignal.timeout(TIMEOUT),
        });

        const responseText = await response.text();

        console.log(`Request ${endpoint}`);

        return [response, responseText];
    }

    async updateHeaders() {
        this.headers["Authorization"] = `Bearer ${this.requestToken}`;

        const response = await this.getRequest("api/get_access_token");

        if (!response[0].ok) {
            throw new AuthenticationError("Request token provided isn't valid")

        } else {
            const content = JSON.parse(response[1]);
            this.headers["Authorization"] = `Bearer ${content.token}`;
            this.validUntil = content.validUntil.split("+");
        }
    }
}