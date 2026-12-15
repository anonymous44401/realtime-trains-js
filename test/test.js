import assert from "node:assert/strict";
import { InvalidDateRangeProvided } from "../lib/internal/errors.js";
import { checkTimes } from "../lib/internal/utilities.js";
import { describe, it } from "mocha";

describe('checkTimes', () => {
    it('Returns a delay of 2 hours', () => {
        const checked = checkTimes("2027-01-01 10:00:00", "2027-01-01 12:00:00");
        assert.ok(checked === -7200);

    });

    it('Returns a delay of 2 days', () => {
        const checked = checkTimes("2027-01-01 10:00:00", "2027-01-03 10:00:00");
        assert.ok(checked === -172800);

    });

    it('Returns a delay of 0 minutes', () => {
        const checked = checkTimes("2027-01-01 10:00:00", "2027-01-01 10:00:00");
        assert.ok(checked === 0);

    });

    it('Returns an InvalidDateRangeProvided Error', () => {
        assert.throws(
            () => checkTimes("2027-01-01 10:00:00", "2027-01-01 09:00:00"),
            InvalidDateRangeProvided
        );

    });
});