// Custom exception classes for realtimeTrainsJS

export class APIResponseError extends Error {
    constructor(message) {
        super(`\nrealtimeTrainsJS error:\nAPI response error: \n${message}`);
        this.name = "APIResponseError";
    }
}

export class AuthenticationError extends Error {
    constructor(message) {
        super(`\nrealtimeTrainsJS error:\nAPI authentication failed. Check your credentials and try again. \n${message}`);
        this.name = "AuthenticationError";
    }
}

export class InvalidDateRangeProvided extends Error {
    constructor(from, to) {
        super(`\nrealtimeTrainsJS error:\nThe dates and/or times you provided didn't meet the requirements or fall into a valid range. \n"${from}" should be before "${to}".`);
        this.name = "InvalidDateProvided";
    }
}

export class InvalidDateProvided extends Error {
    constructor(invalidItem) {
        super(`\nrealtimeTrainsJS error:\nThe date you provided didn't meet the requirements or fall into a valid range. \nGiven: "${invalidItem}" \nExpected: YYYY-MM-DD format (like "2026-02-26").`);
        this.name = "InvalidDateProvided";
    }
}

export class InvalidTimeProvided extends Error {
    constructor(invalidItem) {
        super(`\nrealtimeTrainsJS error:\nThe time you provided didn\'t meet the requirements or fall into a valid range. \nGiven: "${invalidItem}" \nExpected: HHMMSS or HH:MM:SS format (like "180000" or "18:00:00").`);
        this.name = "InvalidTimeProvided";
    }
}

export class InvalidTIPLOCProvided extends Error {
    constructor(invalidItem) {
        super(`\nrealtimeTrainsJS error:\nThe TIPLOC you provided didn\'t meet the requirements or fall into a valid range. \nGiven: "${invalidItem}" \nExpected: A string with length 3-7 characters (like "SVG", "KNGX" or "CLPHMJN"). \nUse the lookup feature to find TIPLOCs.`);
        this.name = "InvalidTIPLOCProvided";
    }
}

export class InvalidUIDProvided extends Error {
    constructor(invalidItem) {
        super(`\nrealtimeTrainsJS error:\nThe Service UID you provided didn\'t meet the requirements or fall into a valid range. \nGiven: "${invalidItem}" \nExpected: A string with 5 digits (and starting with a capital letter in some cases) (like "A12345" or "12345").`);
        this.name = "InvalidUIDProvided";
    }
}

export class NoDataFound extends Error {
    constructor() {
        super("\nrealtimeTrainsJS error:\nNo data found for the request made. Please check your parameters and try again.");
        this.name = "NoDataFound";
    }
}