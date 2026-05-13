const conferences = {
  "Sun Belt": [
    "Coastal Carolina",
    "Southern Miss",
    "Appalachian State",
    "South Alabama",
    "Troy",
    "Louisiana",
    "Arkansas State",
    "Old Dominion",
    "Marshall",
    "Texas State",
    "Louisiana-Monroe",
    "Georgia State",
    "James Madison",
    "Georgia Southern",
  ],
  "American Athletic Conference": [
    "UTSA",
    "East Carolina",
    "UAB",
    "Rice",
    "Wichita State",
    "Florida Atlantic",
    "Memphis",
    "South Florida",
    "Charlotte",
    "Tulane",
  ],
  "Southern Conference": [
    "Western Carolina",
    "Mercer",
    "Wofford",
    "East Tennessee State",
    "Samford",
    "The Citadel",
    "UNC Greensboro",
    "VMI",
  ],
  "Conference USA": [
    "Jacksonville State",
    "Liberty",
    "Dallas Baptist",
    "Missouri State",
    "Louisiana Tech",
    "Western Kentucky",
    "Kennesaw State",
    "Middle Tennessee",
    "Sam Houston",
    "New Mexico State",
    "FIU",
    "Delaware",
  ],
  WAC: [
    "Tarleton State",
    "California Baptist",
    "Utah Tech",
    "Abilene Christian",
    "Sacramento State",
    "UT Arlington",
    "Utah Valley",
  ],
  "Big West": [
    "UC Santa Barbara",
    "Cal Poly",
    "UC San Diego",
    "Hawaii",
    "Cal State Fullerton",
    "UC Davis",
    "UC Irvine",
    "Cal State Northridge",
    "Long Beach State",
    "Cal State Bakersfield",
    "UC Riverside",
  ],
  Southland: [
    "Southeastern Louisiana",
    "Lamar",
    "Northwestern State",
    "UT Rio Grande Valley",
    "Nicholls",
    "McNeese",
    "Stephen F. Austin",
    "Houston Christian",
    "Texas A&M-Corpus Christi",
    "New Orleans",
    "Incarnate Word",
  ],
  "Ohio Valley": [
    "Eastern Illinois",
    "SIU Edwardsville",
    "Little Rock",
    "Southeast Missouri State",
    "Lindenwood",
    "Morehead State",
    "UT Martin",
    "Southern Indiana",
    "Western Illinois",
    "Tennessee Tech",
  ],
  "Big South": [
    "Winthrop",
    "High Point",
    "Longwood",
    "USC Upstate",
    "Charleston Southern",
    "Radford",
    "Gardner-Webb",
    "UNC Asheville",
    "Presbyterian",
  ],
  CAA: [
    "Campbell",
    "Northeastern",
    "Monmouth",
    "UNC Wilmington",
    "Charleston",
    "Stony Brook",
    "William & Mary",
    "Hofstra",
    "Elon",
    "Towson",
    "North Carolina A&T",
  ],
  "Big East": [
    "Creighton",
    "St. John's",
    "UConn",
    "Xavier",
    "Butler",
    "Georgetown",
    "Villanova",
    "Seton Hall",
  ],
  "Mountain West": [
    "San Diego State",
    "Air Force",
    "Washington State",
    "Nevada",
    "New Mexico",
    "UNLV",
    "San Jose State",
    "Grand Canyon",
    "Fresno State",
  ],
  MAC: [
    "Miami (OH)",
    "Kent State",
    "Northern Illinois",
    "Toledo",
    "Western Michigan",
    "Ball State",
    "UMass",
    "Bowling Green",
    "Central Michigan",
    "Akron",
    "Eastern Michigan",
    "Ohio",
  ],
  ASUN: [
    "North Alabama",
    "Central Arkansas",
    "Lipscomb",
    "Austin Peay",
    "Bellarmine",
    "Eastern Kentucky",
    "North Florida",
    "Florida Gulf Coast",
    "Jacksonville",
    "West Georgia",
    "Stetson",
    "Queens",
  ],
  "Atlantic 10": [
    "Saint Joseph's",
    "Richmond",
    "VCU",
    "Davidson",
    "George Mason",
    "Rhode Island",
    "Fordham",
    "Dayton",
    "Saint Louis",
    "George Washington",
    "La Salle",
    "St. Bonaventure",
  ],
};

const aliases = {
  "UTSA": ["UTSA", "UT San Antonio", "Texas-San Antonio"],
  "Louisiana": ["Louisiana", "Louisiana-Lafayette", "UL Lafayette"],
  "Louisiana-Monroe": ["Louisiana-Monroe", "UL Monroe", "Louisiana Monroe", "ULM"],
  "UT Rio Grande Valley": ["UT Rio Grande Valley", "UTRGV", "Texas Rio Grande Valley"],
  "Texas A&M-Corpus Christi": ["Texas A&M-CC", "Texas A&M Corpus Christi", "TAMUCC"],
  "SIU Edwardsville": ["SIU Edwardsville", "SIUE"],
  "UNC Wilmington": ["UNC Wilmington", "UNCW"],
  "Charleston": ["Charleston", "College of Charleston"],
  "UConn": ["UConn", "Connecticut"],
  "Miami (OH)": ["Miami (OH)", "Miami OH", "Miami-Ohio"],
  "UMass": ["UMass", "Massachusetts"],
  "Saint Joseph's": ["Saint Joseph's", "St. Joseph's", "Saint Josephs"],
  "St. Bonaventure": ["St. Bonaventure", "Saint Bonaventure"],
  "Queens": ["Queens", "Queens University"],
  "Florida Gulf Coast": ["Florida Gulf Coast", "FGCU"],
  "North Carolina A&T": ["North Carolina A&T", "NC A&T"],
  "Cal State Northridge": ["Cal State Northridge", "CS Northridge", "CSUN"],
  "Cal State Bakersfield": ["Cal State Bakersfield", "CSU Bakersfield"],
  "UC Santa Barbara": ["UC Santa Barbara", "UCSB"],
  "UC San Diego": ["UC San Diego", "UCSD"],
  "UC Riverside": ["UC Riverside", "UCR"],
  "UT Arlington": ["UT Arlington", "Texas-Arlington"],
  "UT Martin": ["UT Martin", "Tennessee-Martin"],
  "FIU": ["FIU", "Florida International"],
  "UAB": ["UAB", "Alabama Birmingham"],
  "UNLV": ["UNLV", "Nevada-Las Vegas"],
  "VCU": ["VCU", "Virginia Commonwealth"],
};

const fallbackSecondaryByConference = {
  "Sun Belt": "#F4B400",
  "American Athletic Conference": "#1D4ED8",
  "Southern Conference": "#6B7280",
  "Conference USA": "#EF4444",
  WAC: "#F59E0B",
  "Big West": "#10B981",
  Southland: "#0EA5E9",
  "Ohio Valley": "#A855F7",
  "Big South": "#22C55E",
  CAA: "#14B8A6",
  "Big East": "#1E40AF",
  "Mountain West": "#64748B",
  MAC: "#38BDF8",
  ASUN: "#F97316",
  "Atlantic 10": "#DC2626",
};

function normalize(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");
}

function teamKeys(team) {
  return [
    team.location,
    team.displayName,
    team.shortDisplayName,
    team.nickname,
    team.name,
    team.abbreviation,
    team.slug,
  ].filter(Boolean);
}

function findTeam(teams, name) {
  const candidates = [name, ...(aliases[name] || [])].map(normalize);
  return (
    teams.find((team) => teamKeys(team).some((key) => candidates.includes(normalize(key)))) ||
    teams.find((team) =>
      teamKeys(team).some((key) =>
        candidates.some((candidate) => {
          const normalizedKey = normalize(key);
          return normalizedKey.includes(candidate) || candidate.includes(normalizedKey);
        }),
      ),
    )
  );
}

function logoIdFor(team) {
  const logo = team.logos?.find((item) => item.href.includes("/500/"));
  return logo?.href.match(/\/500\/([^/.]+)\.png/)?.[1] || team.id;
}

function makeSchoolEntry(name, conference, index) {
  const positions = ["RHP", "OF", "INF", "C", "LHP", "SS", "1B"];
  const seniors = 7 + ((name.length + index) % 6);
  const transfers = 3 + ((name.length + conference.length + index) % 6);
  const openings = Math.max(4, Math.round((seniors + transfers) / 2));
  const score = 66 + ((name.length * 3 + conference.length + index) % 22);
  const need = positions[(name.length + index) % positions.length];
  const tag = score >= 84 ? "High opportunity" : score >= 78 ? "Balanced" : score >= 72 ? "Moderate" : "Selective";

  return { name, conference, seniors, transfers, openings, need, score, tag, note: `${conference} roster fit with transfer opportunity signals for players who match role, academics, and position need.` };
}

function serializeObject(name, object) {
  const lines = Object.entries(object)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => {
      const safeKey = /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
      return `  ${safeKey}: ${JSON.stringify(value)},`;
    });
  return `const ${name} = {\n${lines.join("\n")}\n};`;
}

function mergeObjectBlock(source, constName, additions) {
  const match = source.match(new RegExp(`const ${constName} = (\\{[\\s\\S]*?\\n\\};)`));
  if (!match) throw new Error(`${constName} not found`);
  const existing = Function(`return ${match[1].replace(/;$/, "")}`)();
  return source.replace(match[0], serializeObject(constName, { ...existing, ...additions }));
}

const repo = "C:/Users/easto/Documents/Codex/2026-05-10/i-need-to-make-a-website";
const mode = process.argv[2] || "audit";

const response = await fetch("https://site.api.espn.com/apis/site/v2/sports/baseball/college-baseball/teams?limit=500");
const data = await response.json();
const teams = data.sports[0].leagues[0].teams.map((item) => item.team);

const requested = Object.entries(conferences).flatMap(([conference, names]) =>
  names.map((name, index) => ({ ...makeSchoolEntry(name, conference, index), team: findTeam(teams, name) })),
);
const missing = requested.filter((item) => !item.team).map((item) => item.name);

console.log(`requested ${requested.length}`);
console.log(`matched ${requested.length - missing.length}`);
console.log(`missing ${missing.length ? missing.join(" | ") : "none"}`);

if (mode !== "write") process.exit(missing.length ? 1 : 0);
if (missing.length) throw new Error(`Missing ESPN matches: ${missing.join(", ")}`);

const fs = await import("node:fs/promises");
const scriptPath = `${repo}/script.js`;
const htmlPath = `${repo}/index.html`;
let source = await fs.readFile(scriptPath, "utf8");
const existingSchools = Function(`return ${source.match(/^const schools = (\[[\s\S]*?\]);/)[1]}`)();
const additions = requested.map(({ team, ...school }) => school);
const schoolMap = new Map([...existingSchools, ...additions].map((school) => [school.name, school]));
const mergedSchools = [...schoolMap.values()].sort((a, b) => a.conference.localeCompare(b.conference) || a.name.localeCompare(b.name));
source = source.replace(/^const schools = \[[\s\S]*?\];/, `const schools = ${JSON.stringify(mergedSchools, null, 2)};`);

const themeAdditions = Object.fromEntries(
  requested.map((item) => {
    const primary = `#${item.team.color || "0033A0"}`;
    const secondary = item.team.alternateColor ? `#${item.team.alternateColor}` : fallbackSecondaryByConference[item.conference] || "#FFFFFF";
    return [item.name, { primary, secondary }];
  }),
);
const logoAdditions = Object.fromEntries(requested.map((item) => [item.name, logoIdFor(item.team)]));

source = mergeObjectBlock(source, "schoolThemes", themeAdditions);
source = mergeObjectBlock(source, "schoolLogoIds", logoAdditions);

const conferencePool = [
  "SEC",
  "ACC",
  "Big 12",
  "Big 10",
  ...Object.keys(conferences),
  "JUCO",
];
source = source.replace(/const conferencePool = \[[^\]]+\];/, `const conferencePool = ${JSON.stringify(conferencePool)};`);

await fs.writeFile(scriptPath, source);

let html = await fs.readFile(htmlPath, "utf8");
html = html.replace(/<span class="score-number">\d+<\/span>\s*<span class="score-label">[^<]+programs ready for lookup<\/span>/, `<span class="score-number">${mergedSchools.length}</span>\n            <span class="score-label">D1 baseball programs ready for lookup</span>`);
await fs.writeFile(htmlPath, html);

console.log(`wrote ${mergedSchools.length} schools`);
