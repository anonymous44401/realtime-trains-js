import assert from "node:assert/strict";
import { InvalidDateProvided, InvalidDateRangeProvided, InvalidTimeProvided, InvalidTIPLOCProvided, InvalidUIDProvided } from "../lib/internal/errors.js";
import { createParameters } from "../lib/internal/utilities.js";
import { describe, it } from "mocha";

// Test createParameters
describe('createParameters', () => {

    // No edge case parameters are tested here; validation is tested in "testValidation.js"


    // Test when no parameters are given
    it('Test if no parameters given', () => {
        assert.throws(
            () => createParameters(),
            InvalidTIPLOCProvided
        );
    });

    // Test when only a TIPLOC is given
    it('Test if only TIPLOC given', () => {
        const parameters = createParameters("KNGX", "", "", "", "", "", "", false, false);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "",
            "filterTo": "",
            "timeFrom": `${new Date().toISOString().split(".")[0]}`,
            // Add 4 hours (14400000 ms) to the date now
            "timeTo": `${new Date(new Date().getTime() + 14400000).toISOString().split(".")[0]}`,
            "timeTolerance": "false",
            "detailed": "false",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });

    // Test when a TIPLOC, both filters are given and timeTolerance and detailed are true
    it('Test if TIPLOC, both filters given and timeTolerance and detailed are true', () => {
        const parameters = createParameters("KNGX", "PBRO", "YORK", "", "", "", "", true, true);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "gb-nr:PBRO",
            "filterTo": "gb-nr:YORK",
            "timeFrom": `${new Date().toISOString().split(".")[0]}`,
            // Add 4 hours (14400000 ms) to the date now
            "timeTo": `${new Date(new Date().getTime() + 14400000).toISOString().split(".")[0]}`,
            "timeTolerance": "true",
            "detailed": "true",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });

    // Test when a TIPLOC and a timeFrom are given
    it('Test if TIPLOC and a timeFrom given', () => {
        const parameters = createParameters("KNGX", "", "", "10:00:00", "", "", "", false, false);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "",
            "filterTo": "",
            "timeFrom": `${new Date().toISOString().split("T")[0]}T10:00:00`,
            "timeTo": `${new Date().toISOString().split("T")[0]}T14:00:00`,
            "timeTolerance": "false",
            "detailed": "false",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });

    // Test when a TIPLOC, a timeFrom and timeTo are given
    it('Test if TIPLOC, a timeFrom and timeTo given', () => {
        const parameters = createParameters("KNGX", "", "", "10:00:00", "", "23:59:59", "", false, false);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "",
            "filterTo": "",
            "timeFrom": `${new Date().toISOString().split("T")[0]}T10:00:00`,
            "timeTo": `${new Date().toISOString().split("T")[0]}T23:59:59`,
            "timeTolerance": "false",
            "detailed": "false",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });

    // Test when a TIPLOC and timeTo are given
    it('Test if TIPLOC and timeTo given', () => {
        const parameters = createParameters("KNGX", "", "", "", "", "23:59:59", "", false, false);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "",
            "filterTo": "",
            "timeFrom": `${new Date().toISOString().split(".")[0]}`,
            "timeTo": `${new Date().toISOString().split("T")[0]}T23:59:59`,
            "timeTolerance": "false",
            "detailed": "false",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });

    // Test when a TIPLOC and dateFrom are given
    it('Test if TIPLOC and dateFrom given', () => {
        const parameters = createParameters("KNGX", "", "", "", "2027-01-01", "", "", false, false);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "",
            "filterTo": "",
            "timeFrom": "2027-01-01T00:00:00",
            "timeTo": "2027-01-01T23:59:00",
            "timeTolerance": "false",
            "detailed": "false",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });

    // Test when a TIPLOC, dateFrom and dateTo are given
    it('Test if TIPLOC, dateFrom and dateTo given', () => {
        const parameters = createParameters("KNGX", "", "", "", "2027-01-01", "", "2027-01-01", false, false);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "",
            "filterTo": "",
            "timeFrom": "2027-01-01T00:00:00",
            "timeTo": "2027-01-01T23:59:00",
            "timeTolerance": "false",
            "detailed": "false",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });

    // Test when a TIPLOC, timeFrom, dateFrom and dateTo are given
    it('Test if TIPLOC, timeFrom, dateFrom and dateTo given', () => {
        const parameters = createParameters("KNGX", "", "", "10:00:00", "2027-01-01", "", "2027-01-01", false, false);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "",
            "filterTo": "",
            "timeFrom": "2027-01-01T10:00:00",
            "timeTo": "2027-01-01T23:59:00",
            "timeTolerance": "false",
            "detailed": "false",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });

    // Test when a TIPLOC, timeFrom, dateFrom, timeTo and dateTo are given
    it('Test if TIPLOC, timeFrom, dateFrom, timeTo and dateTo given', () => {
        const parameters = createParameters("KNGX", "", "", "10:00:00", "2027-01-01", "15:00:00", "2027-01-01", false, false);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "",
            "filterTo": "",
            "timeFrom": "2027-01-01T10:00:00",
            "timeTo": "2027-01-01T15:00:00",
            "timeTolerance": "false",
            "detailed": "false",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });

    // Test when all parameters are given
    it('Test if all parameters are given', () => {
        const parameters = createParameters("KNGX", "PBRO", "YORK", "10:00:00", "2027-01-01", "15:00:00", "2027-01-01", true, true);
        const expectedParams = {
            "code": "gb-nr:KNGX",
            "filterFrom": "gb-nr:PBRO",
            "filterTo": "gb-nr:YORK",
            "timeFrom": "2027-01-01T10:00:00",
            "timeTo": "2027-01-01T15:00:00",
            "timeTolerance": "true",
            "detailed": "true",
        };

        assert.deepStrictEqual(parameters, expectedParams);
    });
});