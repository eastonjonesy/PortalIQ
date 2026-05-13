const fs = await import("node:fs/promises");

const repo = "C:/Users/easto/Documents/Codex/2026-05-10/i-need-to-make-a-website";
const indexPath = `${repo}/index.html`;
const scriptPath = `${repo}/script.js`;
const stylesPath = `${repo}/styles.css`;

let html = await fs.readFile(indexPath, "utf8");

const header = `    <header class="topbar">
      <a class="brand" href="#top" aria-label="Portal IQ">
        <span class="brand-mark">IQ</span>
        <span>Portal IQ</span>
      </a>
      <nav class="nav" aria-label="Primary navigation">
        <a href="#finder" data-nav-tab="overview">Overview</a>
        <a href="#finder" data-nav-tab="roster">Roster/Transfers</a>
        <a href="#finder" data-nav-tab="coaches">Coaches</a>
      </nav>
    </header>`;

const intakeSection = `      <section class="hero intake-page" id="questionnairePage" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow">Transfer Fit Finder</p>
          <h1 id="hero-title">Portal IQ</h1>
          <p class="hero-slogan">Find your best transfer fit based on roster opportunity.</p>
          <p class="hero-description">
            Portal IQ helps transfer baseball players compare schools by looking at roster size, position crowding, class fit, transfer level, and region.
          </p>
        </div>

        <form class="portal-intake-card" id="userProfileForm">
          <div>
            <p class="eyebrow">Player Questionnaire</p>
            <h2>Build Your Portal IQ</h2>
          </div>

          <label for="profilePosition">Position</label>
          <select id="profilePosition" required>
            <option value="">Choose position</option>
            <option value="RHP">RHP</option>
            <option value="LHP">LHP</option>
            <option value="UTL">UTL</option>
            <option value="C">C</option>
            <option value="1B">1B</option>
            <option value="2B">2B</option>
            <option value="3B">3B</option>
            <option value="SS">SS</option>
            <option value="OF">OF</option>
          </select>

          <label for="profileClass">Class / Age</label>
          <select id="profileClass" required>
            <option value="">Choose class</option>
            <option value="Freshman">Freshman</option>
            <option value="Sophomore">Sophomore</option>
            <option value="Junior">Junior</option>
            <option value="Senior">Senior</option>
            <option value="Grad">Grad</option>
          </select>

          <label for="profileLevel">Transfer Level</label>
          <select id="profileLevel" required>
            <option value="">Choose level</option>
            <option value="D1">D1</option>
            <option value="D2">D2</option>
            <option value="D3">D3</option>
            <option value="NAIA">NAIA</option>
            <option value="JUCO">JUCO</option>
          </select>

          <label for="profileRegion">Region of Country</label>
          <select id="profileRegion" required>
            <option value="">Choose region</option>
            <option value="East">East</option>
            <option value="West">West</option>
            <option value="South">South</option>
            <option value="North">North</option>
          </select>

          <button type="submit">Calculate My Portal IQ</button>
        </form>

        <p class="intake-explainer">
          Your Portal IQ Score measures how strong of a roster fit you are by comparing your player profile to each school’s roster size, position depth, transfer level, class year, and region.
        </p>
      </section>`;

const finderHeading = `<section class="finder" id="finder" aria-labelledby="finder-title" hidden>
        <div class="section-heading results-heading">
          <div>
            <p class="eyebrow">Final School Results</p>
            <h2 id="finder-title">School Lookup</h2>
          </div>
          <div class="results-actions">
            <p class="result-count">Switch schools to recalculate your Portal IQ Score</p>
            <button type="button" id="editProfileButton">Edit My Info</button>
          </div>
        </div>

        <div class="finder-grid">`;

const fitCard = `          <aside class="fit-card portal-result-card" aria-labelledby="portalResultTitle">
            <div class="fit-card-heading">
              <span class="fit-label" id="portalResultTitle">Portal IQ Score</span>
              <span class="fit-school" id="resultSchoolConference">Pick a school</span>
            </div>
            <h3 id="resultSchoolName">School not selected</h3>
            <strong id="fitScore">--</strong>
            <p class="fit-label-value" id="fitLabel">Score pending</p>
            <div class="fit-context-grid">
              <div>
                <span>Total Roster Size</span>
                <strong id="resultRosterSize">--</strong>
              </div>
              <div>
                <span>Your Position Count</span>
                <strong id="resultPositionCount">--</strong>
              </div>
            </div>
            <div class="score-breakdown-list" id="scoreBreakdownList"></div>
            <p id="fitSummary">Submit your profile, then pick a school to see your fit score.</p>
          </aside>`;

html = html.replace('<body class="account-required">', "<body>");
html = html.replace(/\s*<section class="account-gate" id="accountGate"[\s\S]*?<\/section>\s*(?=<header)/, "\n");
html = html.replace(/    <header class="topbar">[\s\S]*?<\/header>/, header);
html = html.replace(/      <section class="hero" aria-labelledby="hero-title">[\s\S]*?<\/section>\s*(?=\r?\n\s*<section class="finder")/, intakeSection + "\n\n");
html = html.replace(/<section class="finder" id="finder" aria-labelledby="finder-title" hidden>[\s\S]*?<div class="finder-grid">/, finderHeading);
html = html.replace(/          <aside class="fit-card" aria-labelledby="fitTitle">[\s\S]*?<\/aside>/, fitCard);
html = html.replace(/\r?\n\s*<button class="tab-button" type="button" data-tab="comments">Portal IQ Score<\/button>/, "");
html = html.replace(/\r?\n\s*<div class="tab-panel" data-tab-panel="comments">[\s\S]*?<\/div>\s*(?=\r?\n\s*<\/div>\s*\r?\n\s*<\/section>)/, "");

await fs.writeFile(indexPath, html);

let script = await fs.readFile(scriptPath, "utf8");

const selectorBlock = `const userProfileForm = document.querySelector("#userProfileForm");
const questionnairePage = document.querySelector("#questionnairePage");
const profilePosition = document.querySelector("#profilePosition");
const profileClass = document.querySelector("#profileClass");
const profileLevel = document.querySelector("#profileLevel");
const profileRegion = document.querySelector("#profileRegion");
const schoolForm = document.querySelector("#schoolForm");
const schoolInput = document.querySelector("#schoolInput");
const schoolList = document.querySelector("#schoolList");
const conferenceFilter = document.querySelector("#conferenceFilter");
const conferenceSchoolList = document.querySelector("#conferenceSchoolList");
const schoolResult = document.querySelector("#schoolResult");
const finderSection = document.querySelector("#finder");
const editProfileButton = document.querySelector("#editProfileButton");
const searchHint = document.querySelector("#searchHint");
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");
const navTabLinks = document.querySelectorAll("[data-nav-tab]");`;

script = script.replace(/const schoolForm = document\.querySelector\("#schoolForm"\);[\s\S]*?const navTabLinks = document\.querySelectorAll\("\[data-nav-tab\]"\);/, selectorBlock);
script = script.replace(
  '  fitSummary: document.querySelector("#fitSummary"),',
  `  fitSummary: document.querySelector("#fitSummary"),
  fitLabel: document.querySelector("#fitLabel"),
  resultSchoolName: document.querySelector("#resultSchoolName"),
  resultSchoolConference: document.querySelector("#resultSchoolConference"),
  resultRosterSize: document.querySelector("#resultRosterSize"),
  resultPositionCount: document.querySelector("#resultPositionCount"),
  scoreBreakdownList: document.querySelector("#scoreBreakdownList"),`,
);

const profileState = `const USER_PROFILE_STORAGE_KEY = "portalIqUserProfile";
let userProfile = loadSavedUserProfile();
let selectedSchool = null;`;

script = script.replace(/let accountProfile = null;\r?\nlet selectedSchool = null;\r?\n\r?\ntry \{[\s\S]*?\} catch \{\r?\n  accountProfile = null;\r?\n\}/, profileState);

const rosterPositionFunction = `function getRosterPositionBreakdown(school) {
  const counts = school.positionCounts || getSchoolPositionCounts(school);

  return [
    { label: "RHP", value: counts.RHP },
    { label: "LHP", value: counts.LHP },
    { label: "UTL", value: counts.UTL },
    { label: "C", value: counts.C },
    { label: "1B", value: counts["1B"] },
    { label: "2B", value: counts["2B"] },
    { label: "3B", value: counts["3B"] },
    { label: "SS", value: counts.SS },
    { label: "OF", value: counts.OF },
  ];
}

function renderRosterClasses`;

script = script.replace(/function getRosterPositionBreakdown\(school\) \{[\s\S]*?\r?\n\}\r?\n\r?\nfunction renderRosterClasses/, rosterPositionFunction);

const scoreLogic = `const idealPositionRanges = {
  RHP: { min: 10, max: 16 },
  LHP: { min: 4, max: 8 },
  UTL: { min: 2, max: 5 },
  C: { min: 3, max: 4 },
  "1B": { min: 2, max: 3 },
  "2B": { min: 2, max: 4 },
  "3B": { min: 2, max: 3 },
  SS: { min: 2, max: 4 },
  OF: { min: 5, max: 8 },
};

function calculatePositionNeedScore(position, positionCount) {
  const range = idealPositionRanges[position];

  if (!range) return 20;

  if (positionCount < range.min) return 40;
  if (positionCount >= range.min && positionCount <= range.max) return 32;
  if (positionCount === range.max + 1) return 24;
  if (positionCount === range.max + 2) return 16;

  return 8;
}

function calculateRosterCapacityScore(rosterSize) {
  if (rosterSize <= 32) return 25;
  if (rosterSize <= 36) return 20;
  if (rosterSize <= 40) return 15;
  if (rosterSize <= 44) return 8;
  return 3;
}

function calculateClassFitScore(playerClass) {
  const scores = {
    Freshman: 15,
    Sophomore: 14,
    Junior: 12,
    Senior: 9,
    Grad: 7,
  };

  return scores[playerClass] || 10;
}

function calculateTransferLevelScore(level) {
  const scores = {
    D1: 15,
    JUCO: 14,
    D2: 12,
    NAIA: 9,
    D3: 8,
  };

  return scores[level] || 10;
}

function calculateRegionFitScore(playerRegion, schoolRegion) {
  if (!schoolRegion) return 3;
  if (playerRegion === schoolRegion) return 5;
  return 2;
}

function calculatePortalIQScore({
  position,
  playerClass,
  transferLevel,
  playerRegion,
  rosterSize,
  positionCount,
  schoolRegion,
}) {
  const positionNeedScore = calculatePositionNeedScore(position, positionCount);
  const rosterCapacityScore = calculateRosterCapacityScore(rosterSize);
  const classFitScore = calculateClassFitScore(playerClass);
  const transferLevelScore = calculateTransferLevelScore(transferLevel);
  const regionFitScore = calculateRegionFitScore(playerRegion, schoolRegion);

  const totalScore =
    positionNeedScore +
    rosterCapacityScore +
    classFitScore +
    transferLevelScore +
    regionFitScore;

  return {
    total: Math.min(totalScore, 100),
    breakdown: {
      positionNeedScore,
      rosterCapacityScore,
      classFitScore,
      transferLevelScore,
      regionFitScore,
    },
  };
}

function getPortalIQLabel(score) {
  if (score >= 85) return "High Opportunity";
  if (score >= 72) return "Strong Fit";
  if (score >= 60) return "Possible Fit";
  if (score >= 45) return "Crowded Fit";
  return "Low Opportunity";
}

function getPortalIQExplanation(score, position, positionCount, rosterSize, schoolName) {
  if (score >= 85) {
    return schoolName + " looks like a strong opportunity. The roster is not overly crowded, and the team appears to have room at " + position + ".";
  }

  if (score >= 72) {
    return schoolName + " looks like a strong roster fit. There is some competition at " + position + ", but the roster situation is still favorable.";
  }

  if (score >= 60) {
    return schoolName + " is a possible fit. The roster has some room, but the player would need to stand out because there are already " + positionCount + " players listed at " + position + ".";
  }

  if (score >= 45) {
    return schoolName + " looks like a crowded fit. The team has a larger roster with " + rosterSize + " total players, and the position may already have depth.";
  }

  return schoolName + " looks like a low-opportunity fit. The roster appears crowded, and there may not be much open space at " + position + ".";
}

function getSchoolPositionCounts(school) {
  const seed = school.name.length + school.score + school.seniors + school.transfers;
  const counts = {
    RHP: 11 + (seed % 5),
    LHP: 4 + ((seed + 2) % 4),
    UTL: 2 + ((seed + 3) % 3),
    C: 3 + ((seed + 1) % 2),
    "1B": 2 + (seed % 2),
    "2B": 2 + ((seed + 2) % 3),
    "3B": 2 + ((seed + 1) % 2),
    SS: 2 + ((seed + 4) % 3),
    OF: 5 + ((seed + 3) % 4),
  };

  const need = school.need;
  if (need === "RHP") counts.RHP = Math.max(8, counts.RHP - 4);
  if (need === "LHP") counts.LHP = Math.max(3, counts.LHP - 2);
  if (need === "UTL") counts.UTL = Math.max(1, counts.UTL - 1);
  if (need === "C") counts.C = Math.max(2, counts.C - 1);
  if (need === "1B") counts["1B"] = Math.max(1, counts["1B"] - 1);
  if (need === "2B" || need === "MIF" || need === "INF") counts["2B"] = Math.max(1, counts["2B"] - 1);
  if (need === "3B" || need === "CIF" || need === "INF") counts["3B"] = Math.max(1, counts["3B"] - 1);
  if (need === "SS" || need === "MIF" || need === "INF") counts.SS = Math.max(1, counts.SS - 1);
  if (need === "OF") counts.OF = Math.max(4, counts.OF - 2);

  return counts;
}

function hydrateSchoolRosterData() {
  schools.forEach((school) => {
    const positionCounts = getSchoolPositionCounts(school);
    school.positionCounts = positionCounts;
    school.rosterSize = Object.values(positionCounts).reduce((sum, count) => sum + count, 0);
    school.region = getSchoolRegion(school);
  });
}

function loadSavedUserProfile() {
  try {
    return JSON.parse(localStorage.getItem(USER_PROFILE_STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

function saveUserProfile(profile) {
  userProfile = profile;
  localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(profile));
}

function readProfileForm() {
  return {
    position: profilePosition.value,
    playerClass: profileClass.value,
    transferLevel: profileLevel.value,
    playerRegion: profileRegion.value,
    updatedAt: new Date().toISOString(),
  };
}

function hydrateProfileForm() {
  if (!userProfile) return;
  profilePosition.value = userProfile.position || "";
  profileClass.value = userProfile.playerClass || "";
  profileLevel.value = userProfile.transferLevel || "";
  profileRegion.value = userProfile.playerRegion || "";
}

function renderResultPrompt(message = "Pick a school to calculate your Portal IQ Score.") {
  fields.resultSchoolName.textContent = "School not selected";
  fields.resultSchoolConference.textContent = "Pick a school";
  fields.resultRosterSize.textContent = "--";
  fields.resultPositionCount.textContent = "--";
  fields.fitScore.textContent = "--";
  fields.fitLabel.textContent = "Score pending";
  fields.fitSummary.textContent = message;
  fields.scoreBreakdownList.innerHTML = "";
}

function renderScoreBreakdown(breakdown) {
  const items = [
    ["Position Need", breakdown.positionNeedScore, 40],
    ["Roster Capacity", breakdown.rosterCapacityScore, 25],
    ["Class Fit", breakdown.classFitScore, 15],
    ["Transfer Level", breakdown.transferLevelScore, 15],
    ["Region Fit", breakdown.regionFitScore, 5],
  ];

  fields.scoreBreakdownList.innerHTML = items
    .map(
      ([label, value, max]) => \`
        <div class="score-breakdown-row">
          <span>\${label}</span>
          <strong>\${value} / \${max}</strong>
        </div>
      \`,
    )
    .join("");
}

function renderPortalIQCard(school) {
  if (!userProfile) {
    renderResultPrompt("Complete the questionnaire first, then pick a school.");
    return null;
  }

  const positionCount = selectedSchool.positionCounts[userProfile.position] || 0;
  const rosterSize = selectedSchool.rosterSize;
  const schoolRegion = selectedSchool.region;
  const result = calculatePortalIQScore({
    position: userProfile.position,
    playerClass: userProfile.playerClass,
    transferLevel: userProfile.transferLevel,
    playerRegion: userProfile.playerRegion,
    rosterSize,
    positionCount,
    schoolRegion,
  });
  const label = getPortalIQLabel(result.total);

  fields.resultSchoolName.textContent = school.name;
  fields.resultSchoolConference.textContent = school.conference;
  fields.resultRosterSize.textContent = rosterSize;
  fields.resultPositionCount.textContent = positionCount + " " + userProfile.position;
  fields.fitScore.textContent = result.total + " / 100";
  fields.fitLabel.textContent = label;
  fields.fitSummary.textContent = getPortalIQExplanation(result.total, userProfile.position, positionCount, rosterSize, school.name);
  renderScoreBreakdown(result.breakdown);

  return { score: result, label, positionCount, rosterSize };
}

`;

script = script.replace(/function getPositionRosterLabel\(position\) \{[\s\S]*?\r?\n\}\r?\n\r?\nfunction calculatePlayerFitScore\(school\) \{[\s\S]*?\r?\n\}\r?\n\r?\nfunction renderSchool/, scoreLogic + "function renderSchool");

const renderSchoolFunction = `function renderSchool(school) {
  selectedSchool = school;
  applySchoolTheme(school);
  schoolResult.hidden = false;
  schoolInput.value = school.name;
  conferenceFilter.value = school.conference;
  renderConferenceSchoolList(school);
  renderSchoolLogo(school);
  const portalResult = renderPortalIQCard(school);
  fields.conferenceName.textContent = school.conference;
  fields.schoolName.textContent = school.name;
  renderSchoolProfile(school);
  fields.opportunityBadge.textContent = portalResult?.label || school.tag;
  fields.seniorCount.textContent = school.seniors;
  fields.transferCount.textContent = school.transfers;
  fields.openings.textContent = school.openings;
  fields.positionNeed.textContent = userProfile?.position || school.need;
  renderRecruitingOrigins(school);
  renderTeamPerformance(school);
  renderProgramHistory(school);
  renderMlbDraftHistory(school);
  renderTransferHistory(school);
  renderRosterClasses(school);
  renderContacts(school);
  renderStaffTenure(school);
  searchHint.textContent = "School loaded. Switch schools to automatically recalculate your Portal IQ Score.";
}

function renderNoMatch`;

script = script.replace(/function renderSchool\(school\) \{[\s\S]*?\r?\n\}\r?\n\r?\nfunction renderNoMatch/, renderSchoolFunction);

const renderNoMatchFunction = `function renderNoMatch() {
  selectedSchool = null;
  schoolResult.hidden = true;
  renderResultPrompt("That school is not in the sample database yet. Try Vanderbilt, LSU, Arkansas, Wake Forest, or Texas Tech.");
  fields.teamStatsSeason.textContent = "Team Stats";
  fields.teamRecord.textContent = "--";
  fields.previousRecord.textContent = "--";
  fields.currentRpiRank.textContent = "--";
  fields.teamBattingAverage.textContent = "--";
  fields.teamEra.textContent = "--";
  fields.teamStatsSource.href = "#";
  fields.teamStatsSource.textContent = "Stats source";
  fields.teamStatsSource.classList.add("is-disabled");
  fields.teamStatsNote.textContent = "";
  fields.recruitOriginChart.style.background = "conic-gradient(var(--secondary-readable) 0 100%)";
  fields.recruitOriginLegend.innerHTML = "";
  fields.recruitOriginSummary.textContent = "Prototype origin mix";
  fields.recruitOriginNote.textContent = "";
  fields.conferenceChampionships.textContent = "--";
  fields.tournamentAppearances.textContent = "--";
  fields.omahaAppearances.textContent = "--";
  fields.programHistoryNote.textContent = "";
  fields.mlbDraftTotal.textContent = "--";
  fields.mlbFirstRoundTotal.textContent = "--";
  fields.mlbDraftYearList.innerHTML = "";
  fields.mlbDraftNote.textContent = "";
  fields.transferYearList.innerHTML = "";
  fields.transferClassList.innerHTML = "";
  fields.jucoTransferSummary.innerHTML = "";
  fields.transferSourceList.innerHTML = "";
  fields.transferHistoryNote.textContent = "";
  fields.rosterClassList.innerHTML = "";
  fields.rosterTotalPlayers.textContent = "--";
  fields.rosterPositionList.innerHTML = "";
  fields.rosterClassNote.textContent = "";
  fields.contactList.innerHTML = "";
  fields.contactNote.textContent = "";
  fields.contactSource.href = "#";
  fields.contactSource.textContent = "Official directory";
  fields.contactSource.classList.add("is-disabled");
  fields.staffList.innerHTML = "";
  fields.staffNote.textContent = "";
  fields.staffSource.href = "#";
  fields.staffSource.textContent = "Official bios";
  fields.staffSource.classList.add("is-disabled");
  searchHint.textContent = "That school is not in the sample database yet.";
}

`;

script = script.replace(/function renderNoMatch\(\) \{[\s\S]*?\r?\n\}\r?\n\r?\nfunction activateTab/, renderNoMatchFunction + "function activateTab");

const bottom = `function activateTab(tabName) {
  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabName);
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.tabPanel === tabName);
  });
}

function showResultsPage(tabName = "overview") {
  questionnairePage.hidden = true;
  finderSection.hidden = false;
  document.body.classList.add("lookup-active");
  activateTab(tabName);
  renderConferenceSchoolList(selectedSchool);
  if (selectedSchool) {
    renderPortalIQCard(selectedSchool);
  } else {
    renderResultPrompt("Pick a school to calculate your Portal IQ Score.");
  }
  finderSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showQuestionnairePage() {
  finderSection.hidden = true;
  questionnairePage.hidden = false;
  document.body.classList.remove("lookup-active");
  hydrateProfileForm();
  questionnairePage.scrollIntoView({ behavior: "smooth", block: "start" });
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateTab(button.dataset.tab);
  });
});

userProfileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveUserProfile(readProfileForm());
  showResultsPage("overview");
});

editProfileButton.addEventListener("click", () => {
  showQuestionnairePage();
});

schoolForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const school = findSchool(schoolInput.value.trim());

  if (school) {
    renderSchool(school);
  } else {
    renderNoMatch();
  }
});

schoolInput.addEventListener("input", () => {
  const school = findSchool(schoolInput.value.trim());
  if (school) renderSchool(school);
});

conferenceFilter.addEventListener("change", () => {
  selectedSchool = null;
  schoolResult.hidden = true;
  renderResultPrompt("Pick a school to calculate your Portal IQ Score.");
  renderConferenceSchoolList(null);
});

navTabLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (userProfile) {
      showResultsPage(link.dataset.navTab);
    } else {
      showQuestionnairePage();
    }
  });
});

hydrateSchoolRosterData();
fillConferenceFilter();
renderConferenceSchoolList(null);
hydrateProfileForm();
showQuestionnairePage();
refreshCurrentRecords();
setInterval(() => refreshCurrentRecords(), RECORD_REFRESH_MS);
`;

script = script.replace(/function activateTab\(tabName\) \{[\s\S]*?setInterval\(\(\) => refreshCurrentRecords\(\), RECORD_REFRESH_MS\);/, bottom);

await fs.writeFile(scriptPath, script);

let styles = await fs.readFile(stylesPath, "utf8");

styles = styles.replace(/,\r?\n\.comment-card/, "");
styles = styles.replace(/\.finder,\r?\n\.comments \{/, ".finder {");
styles = styles.replace(/,\r?\n\.comments-grid/g, "");
styles = styles.replace(/\r?\n\.tab-panel \.comments \{\r?\n  padding: 0;\r?\n\}/, "");
styles = styles.replace(/grid-template-columns: repeat\(4, minmax\(0, 1fr\)\);/, "grid-template-columns: repeat(3, minmax(0, 1fr));");
styles = styles.replace(/\.comments \{[\s\S]*?\.empty-comments \{[\s\S]*?\r?\n\}/, "");

const appendedStyles = `

.intake-page {
  align-items: center;
  min-height: calc(100vh - 68px);
}

.intake-page .hero-copy {
  align-self: center;
}

.hero-description {
  max-width: 660px;
  margin: 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 1.05rem;
  line-height: 1.65;
}

.portal-intake-card {
  position: relative;
  z-index: 1;
  align-self: center;
  display: grid;
  gap: 12px;
  width: min(100%, 520px);
  padding: 28px;
  color: var(--ink);
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(255, 255, 255, 0.48);
  border-radius: 8px;
  box-shadow: 0 24px 70px rgba(17, 24, 39, 0.22);
}

.portal-intake-card .eyebrow {
  color: #b91c1c;
}

.portal-intake-card h2 {
  font-size: clamp(1.5rem, 3vw, 2.2rem);
}

.portal-intake-card label {
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
}

.portal-intake-card button,
#editProfileButton {
  background: #b91c1c;
  box-shadow: 0 14px 34px rgba(185, 28, 28, 0.22);
}

.portal-intake-card button:hover,
#editProfileButton:hover {
  background: #dc2626;
}

.intake-explainer {
  position: relative;
  z-index: 1;
  grid-column: 1 / -1;
  max-width: 940px;
  margin: 4px auto 0;
  padding: 16px 18px;
  color: rgba(255, 255, 255, 0.86);
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 8px;
  line-height: 1.6;
  text-align: center;
}

.results-heading {
  align-items: center;
}

.results-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

#editProfileButton {
  min-height: 42px;
  padding: 0 14px;
}

.portal-result-card {
  align-content: start;
  gap: 12px;
}

.fit-card-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.fit-school {
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.86rem;
  font-weight: 800;
}

.portal-result-card h3 {
  margin: 2px 0 0;
  color: white;
  font-size: clamp(1.3rem, 3vw, 2rem);
}

.portal-result-card strong#fitScore {
  margin: 4px 0 0;
  font-size: clamp(2.8rem, 6vw, 4.5rem);
}

.fit-label-value {
  margin: 0;
  color: var(--gold);
  font-size: 1.05rem;
  font-weight: 800;
}

.fit-context-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.fit-context-grid div,
.score-breakdown-row {
  padding: 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
}

.fit-context-grid span,
.score-breakdown-row span {
  display: block;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
}

.fit-context-grid strong,
.score-breakdown-row strong {
  display: block;
  margin-top: 5px;
  color: white;
  font-size: 1.05rem;
}

.score-breakdown-list {
  display: grid;
  gap: 8px;
}

.portal-result-card #fitSummary {
  margin-top: 2px;
}

@media (max-width: 860px) {
  .intake-page {
    grid-template-columns: 1fr;
  }

  .portal-intake-card {
    width: 100%;
  }

  .results-actions,
  .fit-card-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .fit-context-grid {
    grid-template-columns: 1fr;
  }
}
`;

styles += appendedStyles;

await fs.writeFile(stylesPath, styles);
