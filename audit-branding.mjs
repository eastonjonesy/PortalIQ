const repo = "C:/Users/easto/Documents/Codex/2026-05-10/i-need-to-make-a-website";

const aliases = {
  "St. John's": ["St. John's", "St Johns"],
  "Saint Joseph's": ["Saint Joseph's", "St. Joseph's", "Saint Josephs"],
  "St. Bonaventure": ["St. Bonaventure", "Saint Bonaventure"],
  "Miami (OH)": ["Miami (OH)", "Miami OH", "Miami-Ohio"],
  UConn: ["UConn", "Connecticut"],
  Hawaii: ["Hawaii", "Hawai'i"],
  "Louisiana-Monroe": ["Louisiana-Monroe", "UL Monroe", "ULM"],
  "UT Rio Grande Valley": ["UT Rio Grande Valley", "UTRGV", "Texas Rio Grande Valley"],
  "Texas A&M-Corpus Christi": ["Texas A&M-Corpus Christi", "Texas A&M-CC", "Texas A&M Corpus Christi"],
  UTSA: ["UTSA", "UT San Antonio", "Texas-San Antonio"],
  FIU: ["FIU", "Florida International"],
  UAB: ["UAB", "Alabama Birmingham"],
  UMass: ["UMass", "Massachusetts"],
  UNLV: ["UNLV", "Nevada-Las Vegas"],
  VCU: ["VCU", "Virginia Commonwealth"],
  "UNC Wilmington": ["UNC Wilmington", "UNCW"],
  Charleston: ["Charleston", "College of Charleston"],
  Queens: ["Queens", "Queens University"],
  "Florida Gulf Coast": ["Florida Gulf Coast", "FGCU"],
  "North Carolina A&T": ["North Carolina A&T", "NC A&T"],
  "Cal State Northridge": ["Cal State Northridge", "CS Northridge", "CSUN"],
  "Cal State Bakersfield": ["Cal State Bakersfield", "CSU Bakersfield"],
  "UC Santa Barbara": ["UC Santa Barbara", "UCSB"],
  "UC San Diego": ["UC San Diego", "UCSD"],
  "UC Riverside": ["UC Riverside", "UCR"],
  "UT Arlington": ["UT Arlington", "Texas-Arlington"],
  "UT Martin": ["UT Martin", "Tennessee-Martin"],
  "SIU Edwardsville": ["SIU Edwardsville", "SIUE"],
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

function parseConst(source, name, expression) {
  const match = source.match(expression);
  if (!match) throw new Error(`${name} not found`);
  return Function(`return ${match[1].replace(/;$/, "")}`)();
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

function replaceObject(source, name, object) {
  return source.replace(new RegExp(`const ${name} = \\{[\\s\\S]*?\\n\\};`), serializeObject(name, object));
}

const fs = await import("node:fs/promises");
const scriptPath = `${repo}/script.js`;
let source = await fs.readFile(scriptPath, "utf8");
const schools = parseConst(source, "schools", /^const schools = (\[[\s\S]*?\]);/);
const themes = parseConst(source, "schoolThemes", /const schoolThemes = (\{[\s\S]*?\n\};)/);
const logos = parseConst(source, "schoolLogoIds", /const schoolLogoIds = (\{[\s\S]*?\n\};)/);

const response = await fetch("https://site.api.espn.com/apis/site/v2/sports/baseball/college-baseball/teams?limit=500");
const data = await response.json();
const teams = data.sports[0].leagues[0].teams.map((item) => item.team);

const missing = [];
const diffs = [];

for (const school of schools) {
  const team = findTeam(teams, school.name);
  if (!team) {
    missing.push(school.name);
    continue;
  }

  const primary = `#${(team.color || "0033A0").toUpperCase()}`;
  const secondary = team.alternateColor ? `#${team.alternateColor.toUpperCase()}` : themes[school.name]?.secondary || "#FFFFFF";
  const logoId = logoIdFor(team);
  const currentTheme = themes[school.name] || {};

  if ((currentTheme.primary || "").toUpperCase() !== primary) {
    diffs.push(`${school.name} primary ${currentTheme.primary || "missing"} -> ${primary}`);
    currentTheme.primary = primary;
  }
  if (team.alternateColor && (currentTheme.secondary || "").toUpperCase() !== secondary) {
    diffs.push(`${school.name} secondary ${currentTheme.secondary || "missing"} -> ${secondary}`);
    currentTheme.secondary = secondary;
  }
  if (String(logos[school.name] || "") !== String(logoId)) {
    diffs.push(`${school.name} logo ${logos[school.name] || "missing"} -> ${logoId}`);
    logos[school.name] = logoId;
  }

  themes[school.name] = currentTheme;
}

console.log(`schools: ${schools.length}`);
console.log(`missing ESPN matches: ${missing.length ? missing.join(" | ") : "none"}`);
console.log(`branding diffs: ${diffs.length}`);
if (diffs.length) console.log(diffs.slice(0, 40).join("\n"));

if (process.argv[2] === "sync") {
  if (missing.length) throw new Error(`Cannot sync; missing ESPN matches: ${missing.join(", ")}`);
  source = replaceObject(source, "schoolThemes", themes);
  source = replaceObject(source, "schoolLogoIds", logos);
  await fs.writeFile(scriptPath, source);
  console.log("synced branding");
}
