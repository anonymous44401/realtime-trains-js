import { AuthenticationError } from "../internal/errors.js";

const URL = "https://data.rtt.io/";
const TIMEOUT = 10000;

export class RequestSession {
    constructor(requestToken) {
        this.requestToken = requestToken;

        this.updateHeaders();
    }

    async getRequest(endpoint, parameters = "") {
        let response = await fetch(
            `${URL}${endpoint}`,
            {
                method: "GET",
                headers: this.headers,
                parameters: parameters,
                timeout: TIMEOUT,
            }
        ).then(response => {
            return response;
        });

        // response.json())
        // .then(data => { console.log(data); })

        const responseText = await response.text();

        return [response, responseText];
    }

    async updateHeaders() {
        this.headers = {
            "Accept": "application/json",
            "Authorization": `Bearer ${this.requestToken}`,
        };

        let requestToken = this.requestToken;

        // Test the connection by sending a request to the API info endpoint
        let firstResponse = await this.getRequest("api/info");

        if (!firstResponse[0].ok) {
            let secondResponse = await this.getRequest("api/get_access_token");

            if (!secondResponse[0].ok) {
                throw new AuthenticationError("Request token provided isn't valid")

            } else {
                requestToken = JSON.parse(secondResponse[1])["token"];
            }
        }

        this.headers = {
            "Accept": "application/json",
            "Authorization": `Bearer ${requestToken}`,
        };
    }
}