// Default Board class
export class DefaultBoard {
    constructor(board, location) {
        this.board = board;
        this.location = location;
    }
}

// Location Data class
export class LocationData {
    constructor(
        stopName,
        scheduledArrival,
        expectedArrival,
        platform,
        line,
        scheduledDeparture,
        expectedDeparture,
        scheduledPass,
        expectedPass,
        coaches,
        terminus,
        origin,
        serviceUID,
    ) {
        this.stopName = stopName;
        this.scheduledArrival = scheduledArrival;
        this.expectedArrival = expectedArrival;
        this.platform = platform;
        this.line = line;
        this.scheduledDeparture = scheduledDeparture;
        this.expectedDeparture = expectedDeparture;
        this.scheduledPass = scheduledPass;
        this.expectedPass = expectedPass;
        this.coaches = coaches;
        this.terminus = terminus;
        this.origin = origin;
        this.serviceUID = serviceUID;
    }
}

// Lookup Data class
export class LookupData {
    constructor(code, location) {
        this.code = code;
        this.location = location;
    }
}

// Service Data class
export class ServiceData {
    constructor(
        serviceUID,
        operator,
        origin,
        destination,
        calling_points,
        start_time,
        end_time,
        coaches,
    ) {
        this.serviceUID = serviceUID;
        this.operator = operator;
        this.origin = origin;
        this.destination = destination;
        this.calling_points = calling_points;
        this.start_time = start_time;
        this.end_time = end_time;
        this.coaches = coaches;
    }
}