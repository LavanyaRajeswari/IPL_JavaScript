import { matches } from "./matches_data.js";
import fs from "fs";

const matchesWonPerTeamPerYear = {};

matches.forEach(match => {
    const winner = match.winner;
    if (matchesWonPerTeamPerYear[winner]) {
        matchesWonPerTeamPerYear[winner]++;
    }
    else {
        if (winner != "") matchesWonPerTeamPerYear[winner] = 1;
    }
});

Object.entries(matchesWonPerTeamPerYear).forEach(([team, wins]) => {
    console.log(team, wins);
})

fs.writeFileSync("./src/public/matchesWonPerTeamPerYear.json",
    JSON.stringify(matchesWonPerTeamPerYear, null, 2)
)