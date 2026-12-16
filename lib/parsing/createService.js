import { ServiceData } from "../internal/details.js";
import { parseServiceData } from "./parseServiceData.js";
import { getScheduledTime } from "../internal/utilities.js";

export const createServiceRecord = (serviceData, serviceUID) => {
    let operator = "Unknown";
    let startTime = "";
    let endTime = "";

    // serviceData = serviceData.service;

    if (serviceData.scheduleMetadata.operator.hasOwnProperty("name")) {
        operator = serviceData.scheduleMetadata.operator.name;
    }

    const origin = serviceData.origin[0].location.description;

    const originTemporalData = serviceData.origin[0].temporalData;

    if (originTemporalData.hasOwnProperty("scheduleAdvertised")) {
        startTime = getScheduledTime(originTemporalData, "scheduleAdvertised");

    } else {
        startTime = getScheduledTime(originTemporalData, "scheduleInternal");

    }

    const destination = serviceData.destination[0].location.description;

    const destTemporalData = serviceData.destination[0].temporalData;

    if (destTemporalData.hasOwnProperty("scheduleAdvertised")) {
        endTime = getScheduledTime(destTemporalData, "scheduleAdvertised");

    } else {
        endTime = getScheduledTime(destTemporalData, "scheduleInternal");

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
};