import { LocationData, ServiceData } from "../internal/details.js";
import { parseServiceData } from "./parseServiceData.js";
import { getScheduledTime } from "../internal/utilities.js";

export function createServiceRecord(serviceData, serviceUID) {
    let operator = "Unknown";
    let startTime = "";
    let endTime = "";

    serviceData = serviceData.service;

    if (serviceData.hasOwnProperty("name")) {
        operator = serviceData.scheduleMetadata.operator;
    }

    const origin = serviceData.origin[0].location.description;

    let temporalData = serviceData.origin[0].temporalData;

    if (temporalData.hasOwnProperty("scheduleAdvertised")) {
        startTime = getScheduledTime(temporalData, "scheduleAdvertised");

    } else {
        startTime = getScheduledTime(temporalData, "scheduleInternal");

    }

    const destination = serviceData.destination[0].location.description;

    temporalData = serviceData.destination[0].temporalData;

    if (temporalData.hasOwnProperty("scheduleAdvertised")) {
        endTime = getScheduledTime(temporalData, "scheduleAdvertised");

    } else {
        endTime = getScheduledTime(temporalData, "scheduleInternal");

    }

    let coaches = 0;

    let callingPoints = [];

    if (serviceData.hasOwnProperty("locations")) {
        for (let i = 0; i < serviceData.locations.length; i++) {
            let callingPoint = parseServiceData(serviceData.locations[i], "call");

            if (callingPoint.coaches !== 0) {
                coaches = callingPoint.coaches;
            }

            callingPoints.push(callingPoint);
        }
    }

    return new ServiceData(
        serviceUID,
        operator,
        origin,
        destination,
        callingPoints,
        startTime,
        endTime,
        coaches,
    )
}