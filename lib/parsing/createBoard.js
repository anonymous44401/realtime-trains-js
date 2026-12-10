import { DefaultBoard } from "../internal/details.js";
import { NoDataFound } from "../internal/errors.js";
import { parseServiceData } from "../parsing/parseServiceData.js";


export function createBoard(serviceData, rows = Infinity) {
    let departureBoard = [];
    serviceData = JSON.parse(serviceData);
    let requestedLocation = serviceData["query"]["location"]["description"];


    // For each service in the departure data, get the service data
    if (serviceData.hasOwnProperty("services")) {
        for (let i = 0; i < serviceData["services"].length && i < rows; i++) {
            let serviceInfo = parseServiceData(serviceData["services"][i], "station");

            departureBoard.push(serviceInfo);
        }
        return new DefaultBoard(departureBoard, requestedLocation)

    } else {
        throw new NoDataFound();
    }
}