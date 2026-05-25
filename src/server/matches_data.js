import fs from "fs";

const data = fs.readFileSync(
    "./src/data/matches.csv",
    "utf-8"
);

const rows = data.trim().split("\n");

const headers = rows[0].split(",");

const matches = rows.slice(1).map(row => {

    const values = row.split(",");

    let obj = {};

    headers.forEach((header, index) => {
        obj[header] = values[index];
    });

    return obj;

});

export { matches };