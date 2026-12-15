import assert from "node:assert/strict";
import { InvalidDateProvided, InvalidDateRangeProvided, InvalidTimeProvided, InvalidTIPLOCProvided, InvalidUIDProvided } from "../lib/internal/errors.js";
import { checkTimes, validateDate, validateTime, validateTIPLOC, validateUID } from "../lib/internal/utilities.js";
import { before, describe, it } from "mocha";


// Test checkTime
describe('checkTimes', () => {
    let dateFrom;

    // Set the dateFrom for all checkTimes test
    before(() => {
        dateFrom = "2027-01-01 10:00:00";
    });

    // Test times 2 hours apart
    it('Returns a delay of 2 hours', () => {
        const dateTo = "2027-01-01 12:00:00";
        const checked = checkTimes(dateFrom, dateTo);

        assert.ok(checked === -7200);

    });

    // Test times 2 days apart
    it('Returns a delay of 2 days', () => {
        const dateTo = "2027-01-03 10:00:00";
        const checked = checkTimes(dateFrom, dateTo);

        assert.ok(checked === -172800);

    });

    // Test times that are equal
    it('Returns a delay of 0 minutes', () => {
        const checked = checkTimes(dateFrom, dateFrom);
        assert.ok(checked === 0);

    });

    // Test a timeFrom that is after the dateTo
    it('Throws an InvalidDateRangeProvided Error', () => {
        const dateTo = "2027-01-01 09:00:00";

        assert.throws(
            () => checkTimes(dateFrom, dateTo),
            InvalidDateRangeProvided
        );
    });
});


// Test validateDate
describe('validateDate', () => {
    // Test date in range
    it('Returns the date (valid date)', () => {
        const date = "2027-01-01";
        const validatedDate = validateDate(date);

        assert.ok(validatedDate === date);

    });

    // Test date in range
    it('Returns the date (valid date)', () => {
        const date = "2027-12-31";
        const validatedDate = validateDate(date);

        assert.ok(validatedDate === date);

    });

    // Test date out of range, with dashes (/) instead of hyphens (-)
    it('Throws an InvalidDateProvided Error', () => {
        const date = "2027/01/32";

        assert.throws(
            () => validateDate(date),
            InvalidDateProvided
        );
    });

    // Test date out of range
    it('Throws an InvalidDateProvided Error', () => {
        const date = "2027-13-30";

        assert.throws(
            () => validateDate(date),
            InvalidDateProvided
        );
    });
});


// Test validateTime
describe('validateTime', () => {
    // Test time in range, with colons
    it('Returns the time (valid time)', () => {
        const time = "10:00:00";
        const validatedTime = validateTime(time);

        assert.ok(validatedTime === time);

    });

    // Test time in range, without colons
    it('Returns the time (valid time)', () => {
        const time = "100000";
        const validatedTime = validateTime(time);

        assert.ok(validatedTime === (`${time.slice(0, 2)}:${time.slice(2, 4)}:${time.slice(4, 6)}`));

    });

    // Test time out of range, with colons
    it('Throws an InvalidTimeProvided Error', () => {
        const time = "00:00:60";

        assert.throws(
            () => validateTime(time),
            InvalidTimeProvided
        );
    });

    // Test time out of range, with colons
    it('Throws an InvalidTimeProvided Error', () => {
        const time = "00:60:00";

        assert.throws(
            () => validateTime(time),
            InvalidTimeProvided
        );
    });

    // Test time out of range, without colons
    it('Throws an InvalidTimeProvided Error', () => {
        const time = "310000";

        assert.throws(
            () => validateTime(time),
            InvalidTimeProvided
        );
    });

    // Test time out of range, without colons
    it('Throws an InvalidTimeProvided Error', () => {
        const time = "3100";

        assert.throws(
            () => validateTime(time),
            InvalidTimeProvided
        );
    });

    // Test time out of range, with colons
    it('Throws an InvalidTimeProvided Error', () => {
        const time = "00:60";

        assert.throws(
            () => validateTime(time),
            InvalidTimeProvided
        );
    });
});


// Test validateTIPLOC
describe('validateTIPLOC', () => {
    // Test TIPLOC in range
    it('Returns the TIPLOC (valid TIPLOC)', () => {
        const tiploc = "PBO";

        assert.ok(validateTIPLOC(tiploc) === tiploc);
    });

    // Test TIPLOC in range
    it('Returns the TIPLOC (valid TIPLOC)', () => {
        const tiploc = "PETERBO";

        assert.ok(validateTIPLOC(tiploc) === tiploc);
    });


    // Test TIPLOC out of range
    it('Throws an InvalidTIPLOCProvided Error', () => {
        const tiploc = "PB";

        assert.throws(
            () => validateTIPLOC(tiploc),
            InvalidTIPLOCProvided
        );
    });

    // Test TIPLOC out of range
    it('Throws an InvalidTIPLOCProvided Error', () => {
        const tiploc = "PBOROUGH";

        assert.throws(
            () => validateTIPLOC(tiploc),
            InvalidTIPLOCProvided
        );
    });
});


// Test validateUID
describe('validateUID', () => {
    // Test UID in range
    it('Returns the UID (valid UID)', () => {
        const uid = "A12345";

        assert.ok(validateUID(uid) === uid);
    });

    // Test UID in range
    it('Returns the UID (valid UID)', () => {
        const uid = "12345";

        assert.ok(validateUID(uid) === uid);
    });


    // Test UID out of range
    it('Throws an InvalidUIDProvided Error', () => {
        const uid = "1234";

        assert.throws(
            () => validateUID(uid),
            InvalidUIDProvided
        );
    });

    // Test UID out of range
    it('Throws an InvalidUIDProvided Error', () => {
        const uid = "AB12345";

        assert.throws(
            () => validateUID(uid),
            InvalidUIDProvided
        );
    });

    // Test UID out of range
    it('Throws an InvalidUIDProvided Error', () => {
        const uid = "123456";

        assert.throws(
            () => validateUID(uid),
            InvalidUIDProvided
        );
    });

    // Test UID out of range
    it('Throws an InvalidUIDProvided Error', () => {
        const uid = "ABCDE";

        assert.throws(
            () => validateUID(uid),
            InvalidUIDProvided
        );
    });
});