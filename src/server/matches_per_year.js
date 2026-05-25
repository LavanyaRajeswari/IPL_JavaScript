import { matches } from "./matches_data.js";
import fs from "fs";

const matchesPerYear = {};

matches.forEach(match => {
    const year = match.season;
    if (matchesPerYear[year]) {
        matchesPerYear[year]++;
    }
    else {
        matchesPerYear[year] = 1;
    }
});

Object.entries(matchesPerYear).forEach(([year, matches]) => {
    console.log(year, matches);
});

fs.writeFileSync(
    "./src/public/matchesPerYear.json",
    JSON.stringify(matchesPerYear, null, 2)
)