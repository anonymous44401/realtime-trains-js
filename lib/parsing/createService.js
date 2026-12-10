import { LocationData } from "../internal/details.js";
import { parseServiceData } from "./parseServiceData.js";
import { getScheduledTime } from "../internal/utilities.js";

export function createServiceRecord(serviceData, serviceUID) {
    let operator = "Unknown";

    if (serviceData.hasOwnProperty("name")) {
        operator = serviceData.scheduleMetadata.operator;
    }

    // let origin = serviceData.origin.location.description;


}