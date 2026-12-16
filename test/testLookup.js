import assert from "node:assert/strict";
import { codeLookup, locationLookup, lookupCheck } from "../lib/parsing/lookup.js"
import { getMockData } from "./utilitiesForTests.js";
import { before, describe, it } from "mocha";
import { LookupData } from "../lib/internal/details.js";


describe('LOOKUP', () => {
    let mockData;

    before(() => {
        // Get the mock data from the mockLookup.json file
        mockData = JSON.parse(getMockData("Lookup"));
    });


    // Code lookup tests
    describe('code lookup', () => {
        // Test a valid code
        it('Test if found code given', () => {
            const looked = codeLookup("KNGX", mockData);
            const expected = [new LookupData('KNGX', 'London Kings Cross')];

            assert.deepStrictEqual(looked, expected);
        });

        // Test an invalid code
        it('Test if not found code given', () => {
            const looked = codeLookup("STOP", mockData);
            const expected = [];

            assert.deepStrictEqual(looked, expected);
        });
    });


    // Location lookup tests
    describe('location lookup', () => {
        // Test a valid location
        it('Test if found location given', () => {
            const looked = locationLookup("Kings Cross", mockData);
            const expected = [
                new LookupData('KGX', 'London Kings Cross'),
                new LookupData('KNGX', 'London Kings Cross'),
                new LookupData('KNGXBAL', 'Kings Cross Ballast Sdg'),
                new LookupData('KNGXESG', 'Kings Cross East Sidings'),
            ];

            assert.deepStrictEqual(looked, expected);
        });

        // Test an invalid location
        it('Test if not found location given', () => {
            const looked = locationLookup("King's Cross", mockData);
            const expected = [];

            assert.deepStrictEqual(looked, expected);
        });
    });


    // Lookup check tests
    describe('lookup check', () => {
        // Test a valid location and code
        it('Test if matching location and code given', () => {
            const looked = lookupCheck("KGX", "London Kings Cross", mockData);
            const expected = true;

            assert.deepStrictEqual(looked, expected);
        });

        // Test an invalid location and code
        it('Test if not matching location and code given', () => {
            const looked = lookupCheck("KGX", "King's Cross", mockData);
            const expected = false;

            assert.deepStrictEqual(looked, expected);
        });
    });
});