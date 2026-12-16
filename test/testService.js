import assert from "node:assert/strict";
import { createServiceRecord } from "../lib/parsing/createService.js"
import { getMockData } from "./utilitiesForTests.js";
import { before, describe, it } from "mocha";
import { LocationData, ServiceData } from "../lib/internal/details.js";

describe('SERVICE', () => {
    let mockData;

    before(() => {
        // Get the mock data from the mockService.json file
        mockData = JSON.parse(getMockData("Service"));
    });

    it('Test getService', () => {
        const uid = "C02152";
        const service = createServiceRecord(mockData, uid);
        const expected = new ServiceData(
            "C02152",
            "LNER",
            "Leeds",
            "London Kings Cross",
            [
                new LocationData(
                    // Start (On Time)
                    "Leeds", "", "", "8", "D", "09:40:00", "On Time", "", "", 7, "", "", ""
                ),
                new LocationData(
                    // Calling (early)
                    "Doncaster", "10:10:00", "Exp 10:09:00", "3A", "", "10:13:00", "On Time", "", "", 7, "", "", ""
                ),
                new LocationData(
                    // Calling (early)
                    "Peterborough", "11:04:00", "Exp 11:03:00", "2", "FL", "11:05:00", "On Time", "", "", 7, "", "", ""
                ),
                new LocationData(
                    // Passing (On Time)
                    "Huntingdon", "", "", "", "FL", "", "", "11:15:00", "On Time", 7, "", "", ""
                ),
                new LocationData(
                    // End (early)
                    "London Kings Cross", "11:55:00", "Exp 11:52:00", "7", "", "", "", "", "", 7, "", "", ""
                )
            ],
            "09:40:00",
            "11:55:00",
            7
        );

        assert.deepStrictEqual(service, expected);

    });

});