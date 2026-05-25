import fs from "fs";

const data = fs.readFileSync(
    "./src/data/deliveries.csv",
    "utf-8"
);

const rows = data.trim().split("\n");

const headers = rows[0].split(",");

const deliveries = rows.slice(1).map(row => {

    const values = row.split(",");

    let obj = {};

    headers.forEach((header, index) => {
        obj[header] = values[index];
    });

    return obj;

});

export { deliveries };