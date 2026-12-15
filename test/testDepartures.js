import assert from "node:assert/strict";
import { createBoard } from "../lib/parsing/createBoard.js"
import { getMockData } from "./utilitiesForTests.js";
import { before, describe, it } from "mocha";
import { DefaultBoard, LocationData } from "../lib/internal/details.js";


describe('DEPARTURES', () => {
    let mockData;

    before(() => {
        // Get the mock data from the mockDepartures.json file
        mockData = JSON.parse(getMockData("Departures"));
    });

    // Test getDepartures when rows value of Infinity provided
    it('Test no rows value given', () => {
        const board = createBoard(mockData, Infinity);
        const expected = new DefaultBoard(
            [
                new LocationData(
                    '', '16:01:00', 'Exp 16:00:00', '8', '', '', '', '', '', 0, 'London Kings Cross', 'Cambridge', 'X51340'
                ),
                new LocationData(
                    '', '', '', '10', '', '16:06:00', 'Cancelled', '', '', 0, 'Letchworth', 'London Kings Cross', 'W27974'
                ),
                new LocationData(
                    '', '', '', '8', '', '16:12:00', 'On Time', '', '', 12, 'Peterborough', 'London Kings Cross', 'X51702'
                ),
                new LocationData(
                    '', '16:16:00', 'Exp 16:18:00', '8', '', '', '', '', '', 12, 'London Kings Cross', 'Peterborough', 'X51364'
                ),
                new LocationData(
                    '', '', '', '10', '', '16:42:00', 'Cancelled', '', '', 0, 'Peterborough', 'London Kings Cross', 'C93012'
                ),
            ],
            'London Kings Cross'
        )

        assert.deepStrictEqual(board, expected)
    });

    // Test getDepartures when rows value of 6 (1 greater than size of data) provided
    it('Test value 6 rows given', () => {
        const board = createBoard(mockData, 6);
        const expected = new DefaultBoard(
            [
                new LocationData(
                    '', '16:01:00', 'Exp 16:00:00', '8', '', '', '', '', '', 0, 'London Kings Cross', 'Cambridge', 'X51340'
                ),
                new LocationData(
                    '', '', '', '10', '', '16:06:00', 'Cancelled', '', '', 0, 'Letchworth', 'London Kings Cross', 'W27974'
                ),
                new LocationData(
                    '', '', '', '8', '', '16:12:00', 'On Time', '', '', 12, 'Peterborough', 'London Kings Cross', 'X51702'
                ),
                new LocationData(
                    '', '16:16:00', 'Exp 16:18:00', '8', '', '', '', '', '', 12, 'London Kings Cross', 'Peterborough', 'X51364'
                ),
                new LocationData(
                    '', '', '', '10', '', '16:42:00', 'Cancelled', '', '', 0, 'Peterborough', 'London Kings Cross', 'C93012'
                ),
            ],
            'London Kings Cross'
        )

        assert.deepStrictEqual(board, expected)
    });

    // Test getDepartures when rows value of 5 (size of data) provided
    it('Test value 5 rows given', () => {
        const board = createBoard(mockData, 6);
        const expected = new DefaultBoard(
            [
                new LocationData(
                    '', '16:01:00', 'Exp 16:00:00', '8', '', '', '', '', '', 0, 'London Kings Cross', 'Cambridge', 'X51340'
                ),
                new LocationData(
                    '', '', '', '10', '', '16:06:00', 'Cancelled', '', '', 0, 'Letchworth', 'London Kings Cross', 'W27974'
                ),
                new LocationData(
                    '', '', '', '8', '', '16:12:00', 'On Time', '', '', 12, 'Peterborough', 'London Kings Cross', 'X51702'
                ),
                new LocationData(
                    '', '16:16:00', 'Exp 16:18:00', '8', '', '', '', '', '', 12, 'London Kings Cross', 'Peterborough', 'X51364'
                ),
                new LocationData(
                    '', '', '', '10', '', '16:42:00', 'Cancelled', '', '', 0, 'Peterborough', 'London Kings Cross', 'C93012'
                ),
            ],
            'London Kings Cross'
        )

        assert.deepStrictEqual(board, expected)
    });

    // Test getDepartures when rows value of 2 provided
    it('Test value 2 rows given', () => {
        const board = createBoard(mockData, 2);
        const expected = new DefaultBoard(
            [
                new LocationData(
                    '', '16:01:00', 'Exp 16:00:00', '8', '', '', '', '', '', 0, 'London Kings Cross', 'Cambridge', 'X51340'
                ),
                new LocationData(
                    '', '', '', '10', '', '16:06:00', 'Cancelled', '', '', 0, 'Letchworth', 'London Kings Cross', 'W27974'
                ),
            ],
            'London Kings Cross'
        )

        assert.deepStrictEqual(board, expected)
    });
});