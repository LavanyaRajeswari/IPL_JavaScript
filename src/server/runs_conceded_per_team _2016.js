import { matches } from "./matches_data.js";
import { deliveries } from "./deliveries_data.js";
import fs from "fs";

const Matches2016 = matches.filter(match => match.season === "2016").map(match => match.id);

const runsConcededPerTeam2016 = {};

deliveries.forEach(delivery => {
    if (Matches2016.includes(delivery.match_id)) {
        const team = delivery.bowling_team;
        const extraRuns = Number(delivery.extra_runs);
        if (runsConcededPerTeam2016[team]) {
            runsConcededPerTeam2016[team] += extraRuns;
        }
        else {
            runsConcededPerTeam2016[team] = extraRuns;
        }
    }
});
Object.entries(runsConcededPerTeam2016).forEach(([Team, ExtraRuns]) => {
    console.log(Team, ExtraRuns);
});

fs.writeFileSync("./src/public/runsConcededPerTeam2016.json",
    JSON.stringify(runsConcededPerTeam2016, null, 2)
)