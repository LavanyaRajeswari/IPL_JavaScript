import { matches } from "./matches_data.js";
import {deliveries} from "./deliveries_data.js"
import fs from "fs";

const Matches2015 = matches.filter(matches => matches.season === "2015").map(match => match.id);

let top10EconomicalBowlers2015 = {};
const runsConceded = {};
const ballsBowled = {};

deliveries.forEach(delivery => {
    if(Matches2015.includes(delivery.match_id)) {
        const bowler = delivery.bowler;
        const batsman_runs = Number(delivery.batsman_runs);
        const noballs_runs = Number(delivery.noball_runs);
        const wide_runs = Number(delivery.wide_runs);
        if(runsConceded[bowler]) {
            runsConceded[bowler] += (batsman_runs + noballs_runs + wide_runs);
        }
        else {
            runsConceded[bowler] = (batsman_runs + noballs_runs + wide_runs);
        }
        if(noballs_runs === 0 && wide_runs === 0) {
            if(ballsBowled[bowler]) {
                ballsBowled[bowler]++;
            }
            else {
                ballsBowled[bowler] = 1;
            }
        }
    }
});

Object.entries(runsConceded).forEach(([bowler,runs]) => {
    const balls = ballsBowled[bowler];
    const overs = balls / 6;
    top10EconomicalBowlers2015[bowler] = (Math.round(runsConceded[bowler] / overs * 100.0) / 100);
})

top10EconomicalBowlers2015 = Object.entries(top10EconomicalBowlers2015).sort((a,b) => a[1] - b[1]).slice(0,10);

Object.entries(top10EconomicalBowlers2015).forEach(([bowler,economy]) => {
    console.log(bowler,economy);
})


fs.writeFileSync(
    "./src/public/top10EconomicalBowlers2015.json",
    JSON.stringify(top10EconomicalBowlers2015, null, 2)
)