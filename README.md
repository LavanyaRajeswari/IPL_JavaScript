# IPL_JavaScript

A JavaScript-based data analysis project using IPL match datasets (`matches.csv` and `deliveries.csv`) to solve real-world cricket analytics problems.

## Features

- Matches played per year
- Matches won per team per year
- Extra runs conceded per team in 2016
- Top 10 economical bowlers in 2015
- CSV to JSON conversion using JavaScript
- File handling using Node.js

## Technologies Used

- JavaScript (ES6)
- Node.js
- CSV Data Processing
- JSON Handling

## Project Structure

```txt
IPL_JavaScript/
│
├── src/
│   ├── data/
│   │   ├── matches.csv
│   │   └── deliveries.csv
│   │
│   ├── public/
│   │   ├── matchesPerYear.json
│   │   ├── matchesWonPerTeamPerYear.json
│   │   ├── runsConcededPerTeam2016.json
│   │   └── top10EconomicalBowlers2015.json
│   │
│   └── server/
│       ├── matches_data.js
│       ├── deliveries_data.js
│       ├── matches_per_year.js
│       ├── matches_won_per_team_per_year.js
│       ├── runs_conceded_per_team_2016.js
│       └── top10_economical_bowlers_2015.js
│
├── package.json
└── .gitignore
```

## Installation

Clone the repository:

```bash
git clone https://github.com/LavanyaRajeswari/IPL_JavaScript.git
```

Go to project directory:

```bash
cd IPL_JavaScript
```

Install dependencies:

```bash
npm install
```

## Run Files

Example:

```bash
node src/server/matches_per_year.js
```

## Output

Generated JSON files are stored inside:

```txt
src/public/
```

## Author

Lavanya Rajeswari
