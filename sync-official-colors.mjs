const repo = "C:/Users/easto/Documents/Codex/2026-05-10/i-need-to-make-a-website";

const schoolTeamAliases = {
  "Charleston": ["Charleston Cougars", "College of Charleston Cougars"],
  "FIU": ["FIU Panthers", "Florida International Panthers"],
  "Hawaii": ["Hawaii Rainbow Warriors", "Hawai'i Rainbow Warriors"],
  "Louisiana": ["Louisiana Ragin' Cajuns", "Louisiana-Lafayette Ragin' Cajuns"],
  "Louisiana-Monroe": ["Louisiana-Monroe Warhawks", "ULM Warhawks"],
  "Miami (OH)": ["Miami RedHawks", "Miami (OH) RedHawks", "Miami Redhawks"],
  "Saint Joseph's": ["Saint Joseph's Hawks", "St. Joseph's Hawks"],
  "St. Bonaventure": ["St. Bonaventure Bonnies", "Saint Bonaventure Bonnies"],
  "St. John's": ["St. John's Red Storm", "St Johns Red Storm"],
  "Texas A&M-Corpus Christi": ["Texas A&M-Corpus Christi Islanders", "Texas A&M-CC Islanders"],
  "The Citadel": ["The Citadel Bulldogs", "Citadel Bulldogs"],
  "UAB": ["UAB Blazers", "Alabama Birmingham Blazers"],
  "UMass": ["UMass Minutemen", "Massachusetts Minutemen"],
  "UNC Wilmington": ["UNC Wilmington Seahawks", "UNCW Seahawks"],
  "UNLV": ["UNLV Rebels", "Nevada-Las Vegas Rebels"],
  "UT Rio Grande Valley": ["UT Rio Grande Valley Vaqueros", "UTRGV Vaqueros"],
  "UTSA": ["UTSA Roadrunners", "UT San Antonio Roadrunners"],
  "VCU": ["VCU Rams", "Virginia Commonwealth Rams"],
};

const espnAliases = {
  ...schoolTeamAliases,
  "Cal State Bakersfield": ["Cal State Bakersfield Roadrunners", "CSU Bakersfield Roadrunners"],
  "Cal State Northridge": ["Cal State Northridge Matadors", "CSUN Matadors"],
  "Florida Gulf Coast": ["Florida Gulf Coast Eagles", "FGCU Eagles"],
  "North Carolina A&T": ["North Carolina A&T Aggies", "NC A&T Aggies"],
  "Queens": ["Queens Royals", "Queens University Royals"],
  "SIU Edwardsville": ["SIU Edwardsville Cougars", "SIUE Cougars"],
  "UC Riverside": ["UC Riverside Highlanders", "UCR Highlanders"],
  "UC San Diego": ["UC San Diego Tritons", "UCSD Tritons"],
  "UC Santa Barbara": ["UC Santa Barbara Gauchos", "UCSB Gauchos"],
  "UT Arlington": ["UT Arlington Mavericks", "Texas-Arlington Mavericks"],
  "UT Martin": ["UT Martin Skyhawks", "Tennessee-Martin Skyhawks"],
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

function findEspnTeam(teams, schoolName) {
  const candidates = [schoolName, ...(espnAliases[schoolName] || [])].map(normalize);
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

function parseCollegeColorData(raw) {
  const entries = {};
  const linePattern = /^\s*\["([^"]+)"\]\s*=\s*(.+?),?\s*$/gm;
  let match;
  while ((match = linePattern.exec(raw))) {
    const [, key, value] = match;
    const alias = value.match(/^"([^"]+)"/);
    if (alias) {
      entries[key] = alias[1];
      continue;
    }

    const colorMatch = value.match(/^\{([^}]+)\}/);
    if (!colorMatch) continue;
    const colors = [...colorMatch[1].matchAll(/"([0-9A-Fa-f]{6})"/g)].map((item) => `#${item[1].toUpperCase()}`);
    if (colors.length) entries[key] = colors;
  }
  return entries;
}

function resolveCollegeColors(entries, key, seen = new Set()) {
  const value = entries[key];
  if (!value || seen.has(key)) return null;
  if (Array.isArray(value)) return value;
  seen.add(key);
  return resolveCollegeColors(entries, value, seen);
}

function findCollegeColors(entries, school, espnTeam) {
  const candidates = [
    ...(schoolTeamAliases[school.name] || []),
    espnTeam?.displayName,
    `${school.name} ${espnTeam?.name || ""}`,
    `${school.name} ${espnTeam?.nickname || ""}`,
    school.name,
  ].filter(Boolean);

  for (const candidate of candidates) {
    const exact = Object.keys(entries).find((key) => normalize(key) === normalize(candidate));
    if (exact) return { key: exact, colors: resolveCollegeColors(entries, exact) };
  }

  const normalizedSchool = normalize(school.name);
  const fuzzy = Object.keys(entries).find((key) => normalize(key).startsWith(normalizedSchool) && Array.isArray(resolveCollegeColors(entries, key)));
  if (fuzzy) return { key: fuzzy, colors: resolveCollegeColors(entries, fuzzy) };

  return null;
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

function chooseSecondary(colors) {
  return colors.slice(1).find((color) => !["#FFFFFF", "#000000"].includes(color.toUpperCase())) || colors[1] || "#FFFFFF";
}

const fs = await import("node:fs/promises");
const scriptPath = `${repo}/script.js`;
let source = await fs.readFile(scriptPath, "utf8");
const schools = parseConst(source, "schools", /^const schools = (\[[\s\S]*?\]);/);
const themes = parseConst(source, "schoolThemes", /const schoolThemes = (\{[\s\S]*?\n\};)/);

const [espnResponse, colorResponse] = await Promise.all([
  fetch("https://site.api.espn.com/apis/site/v2/sports/baseball/college-baseball/teams?limit=500"),
  fetch("https://en.wikipedia.org/w/index.php?title=Module:College_color/data&action=raw"),
]);
const espnData = await espnResponse.json();
const collegeColorData = parseCollegeColorData(await colorResponse.text());
const espnTeams = espnData.sports[0].leagues[0].teams.map((item) => item.team);

const missing = [];
const diffs = [];
const matchedSources = [];

for (const school of schools) {
  const espnTeam = findEspnTeam(espnTeams, school.name);
  const match = findCollegeColors(collegeColorData, school, espnTeam);
  if (!match?.colors?.length) {
    missing.push(school.name);
    continue;
  }

  const primary = match.colors[0];
  const secondary = chooseSecondary(match.colors);
  const current = themes[school.name] || {};
  if ((current.primary || "").toUpperCase() !== primary.toUpperCase() || (current.secondary || "").toUpperCase() !== secondary.toUpperCase()) {
    diffs.push(`${school.name}: ${current.primary || "missing"}/${current.secondary || "missing"} -> ${primary}/${secondary} (${match.key})`);
  }
  themes[school.name] = { primary, secondary };
  matchedSources.push(`${school.name} => ${match.key}`);
}

console.log(`schools: ${schools.length}`);
console.log(`missing official-color matches: ${missing.length ? missing.join(" | ") : "none"}`);
console.log(`color diffs: ${diffs.length}`);
if (diffs.length) console.log(diffs.slice(0, 60).join("\n"));

if (process.argv[2] === "sync") {
  if (missing.length) throw new Error(`Cannot sync; missing official color matches: ${missing.join(", ")}`);
  source = replaceObject(source, "schoolThemes", themes);
  await fs.writeFile(scriptPath, source);
  console.log("synced official colors");
}
