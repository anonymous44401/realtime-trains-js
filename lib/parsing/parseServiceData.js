import { LocationData as LocDat } from "../internal/details.js";
import { getScheduledTime } from "../internal/utilities.js";

export const parseServiceData = (data, type) => { // types :: "station", "call"
    // Parse data from the API response and return a LocationData class based on the type parameter.

    // Set initial values for the service details, which will be updated if the relevant data exists in the response
    let expectedDeparture = "";
    let expectedPass = "";
    let expectedArrival = "";
    let platform = "";
    let scheduledArrival = "";
    let scheduledPass = "";
    let scheduledDeparture = "";
    let line = "";
    let coaches = 0;

    let temporalData = data["temporalData"];
    let locationData = data["locationMetadata"];

    // Get arrival data, if it exists
    if (temporalData.hasOwnProperty("arrival")) {
        let a = getExpectedAndScheduled(temporalData["arrival"]);
        expectedArrival = a[0];
        scheduledArrival = a[1];
    }

    // Get departure data, if it exists
    if (temporalData.hasOwnProperty("departure")) {
        let d = getExpectedAndScheduled(temporalData["departure"]);
        expectedDeparture = d[0];
        scheduledDeparture = d[1];
    }

    // Get passing data, if it exists
    if (temporalData.hasOwnProperty("pass")) {
        let p = getExpectedAndScheduled(temporalData["pass"]);
        expectedPass = p[0];
        scheduledPass = p[1];
    }

    // Get platform data, if it exists
    if (locationData.hasOwnProperty("platform")) {
        platform = getLinePlatform(locationData["platform"]);
    }

    // Get coaches data, if it exists
    if (locationData.hasOwnProperty("numberOfVehicles")) {
        coaches = locationData["numberOfVehicles"];
    }

    if (type === "call") {
        // Get line data, if it exists
        if (locationData.hasOwnProperty("line")) {
            line = getLinePlatform(locationData["line"]);
        }

        return new LocDat(
            data["location"]["description"],
            scheduledArrival,
            expectedArrival,
            platform,
            line,
            scheduledDeparture,
            expectedDeparture,
            scheduledPass,
            expectedPass,
            coaches,
            "",
            "",
            "",
        )
    }

    return new LocDat(
        "",
        scheduledArrival,
        expectedArrival,
        platform,
        line,
        scheduledDeparture,
        expectedDeparture,
        scheduledPass,
        expectedPass,
        coaches,
        data["destination"][0]["location"]["description"],
        data["origin"][0]["location"]["description"],
        data["scheduleMetadata"]["identity"],
    )
};

const getExpectedAndScheduled = (scheduleData) => {
    // Check if the service is cancelled based on the API response, and set the expected time accordingly.
    // If the service isn't cancelled, check if there is a realtime actual or forecast time, and set the
    // expected time accordingly.If the realtime data matches the scheduled time, set the expected
    // time to "On time".
    let expected = "";
    let scheduled = "";

    if (scheduleData.hasOwnProperty("scheduleAdvertised")) {
        scheduled = getScheduledTime(scheduleData, "scheduleAdvertised");

    } else if (scheduleData.hasOwnProperty("scheduleInternal")) {
        scheduled = getScheduledTime(scheduleData, "scheduleInternal");

    }

    if (scheduleData.hasOwnProperty("isCancelled") && scheduleData["isCancelled"]) {
        expected = "Cancelled";

    } else {
        if (scheduleData.hasOwnProperty("realtimeActual")) {
            expected = getScheduledTime(scheduleData, "realtimeActual");

        } else if (scheduleData.hasOwnProperty("realtimeForecast")) {
            expected = getScheduledTime(scheduleData, "realtimeForecast");

        }

        if (expected === scheduled) {
            expected = "On Time";

        } else if (expected !== "") {
            expected = `Exp ${expected}`;
        }
    }

    return [expected, scheduled];
};

const getLinePlatform = (locationData) => {
    let linePlat = "";

    // Check if there is forecast, planned or actual data in the API response, and set the linePlat accordingly.
    if (locationData.hasOwnProperty("forecast")) {
        linePlat = locationData["forecast"];

    } else if (locationData.hasOwnProperty("planned")) {
        linePlat = locationData["planned"];

    } else if (locationData.hasOwnProperty("actual")) {
        linePlat = locationData["actual"];

    }

    return linePlat;
};
