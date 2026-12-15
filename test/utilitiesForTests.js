import * as fs from 'fs';

export const getMockData = (type) => {
    const dat = fs.readFileSync(`./mock/mock${type}.json`, 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            return;
        }

        return data.trim();
    });

    return dat;
};