const fs = await import("node:fs/promises");

const repo = "C:/Users/easto/Documents/Codex/2026-05-10/i-need-to-make-a-website";
const indexPath = `${repo}/index.html`;
const scriptPath = `${repo}/script.js`;
const stylesPath = `${repo}/styles.css`;

let html = await fs.readFile(indexPath, "utf8");
html = html.replaceAll('data-nav-tab="comments">Comments</a>', 'data-nav-tab="comments">Portal IQ Score</a>');
html = html.replaceAll('data-tab="comments">Comments</button>', 'data-tab="comments">Portal IQ Score</button>');

const scorePanel = `
          <div class="tab-panel" data-tab-panel="comments">
            <section class="portal-score" id="portalScore" aria-labelledby="portal-score-title">
              <div class="section-heading">
                <div>
                  <p class="eyebrow">Player Fit</p>
                  <h2 id="portal-score-title">Portal IQ Score</h2>
                </div>
                <p class="result-count">Roster crowding drives the score</p>
              </div>
              <div class="portal-score-grid">
                <form class="portal-score-form" id="portalScoreForm">
                  <label for="scorePosition">Position</label>
                  <select id="scorePosition" required>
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

                  <label for="scoreAge">Class/Age</label>
                  <select id="scoreAge" required>
                    <option value="">Choose class</option>
                    <option value="Freshman">Fresh</option>
                    <option value="Sophomore">Sophomore</option>
                    <option value="Junior">Junior</option>
                    <option value="Senior">Senior</option>
                    <option value="Grad">Grad</option>
                  </select>

                  <label for="scoreLevel">Transferring From</label>
                  <select id="scoreLevel" required>
                    <option value="">Choose level</option>
                    <option value="D1">D1</option>
                    <option value="D2">D2</option>
                    <option value="D3">D3</option>
                    <option value="NAIA">NAIA</option>
                    <option value="JUCO">JUCO</option>
                  </select>

                  <label for="scoreRegion">Region</label>
                  <select id="scoreRegion" required>
                    <option value="">Choose region</option>
                    <option value="East">East</option>
                    <option value="West">West</option>
                    <option value="South">South</option>
                    <option value="North">North</option>
                  </select>

                  <button type="submit">Calculate Score</button>
                </form>

                <aside class="portal-score-card" aria-live="polite">
                  <span>Portal IQ Score</span>
                  <strong id="playerFitScore">--</strong>
                  <p id="playerFitSummary">Pick a school and answer the questionnaire to calculate your roster-fit score.</p>
                  <div class="score-factor-list" id="scoreFactorList"></div>
                </aside>
              </div>
            </section>
          </div>`;

html = html.replace(/<div class="tab-panel" data-tab-panel="comments">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/, `${scorePanel}
        </div>
      </section>`);
await fs.writeFile(indexPath, html);

let script = await fs.readFile(scriptPath, "utf8");

script = script.replace(
  /const commentForm = document\.querySelector\("#commentForm"\);\r?\nconst commentSchool = document\.querySelector\("#commentSchool"\);\r?\nconst commentText = document\.querySelector\("#commentText"\);\r?\nconst commentCount = document\.querySelector\("#commentCount"\);\r?\nconst commentList = document\.querySelector\("#commentList"\);\r?\nconst clearComments = document\.querySelector\("#clearComments"\);/,
  `const portalScoreForm = document.querySelector("#portalScoreForm");
const scorePosition = document.querySelector("#scorePosition");
const scoreAge = document.querySelector("#scoreAge");
const scoreLevel = document.querySelector("#scoreLevel");
const scoreRegion = document.querySelector("#scoreRegion");
const playerFitScore = document.querySelector("#playerFitScore");
const playerFitSummary = document.querySelector("#playerFitSummary");
const scoreFactorList = document.querySelector("#scoreFactorList");`,
);

script = script.replace(/let comments = \[\];\r?\n/, "");
script = script.replace(/try \{\r?\n  comments = JSON\.parse\(localStorage\.getItem\("portalSchoolComments"\) \|\| "\[\]"\);\r?\n\} catch \{\r?\n  comments = \[\];\r?\n\}\r?\n\r?\n/, "");
script = script.replace(
  /schools\.forEach\(\(school\) => \{\r?\n  const option = document\.createElement\("option"\);\r?\n  option\.value = school\.name;\r?\n  schoolList\.appendChild\(option\);\r?\n\r?\n  const commentOption = document\.createElement\("option"\);\r?\n  commentOption\.value = school\.name;\r?\n  commentOption\.textContent = school\.name;\r?\n  commentSchool\.appendChild\(commentOption\);\r?\n\}\);/,
  `schools.forEach((school) => {
  const option = document.createElement("option");
  option.value = school.name;
  schoolList.appendChild(option);
});`,
);

script = script.replace(/\r?\nfunction saveComments\(\) \{[\s\S]*?function updateCommentCount\(\) \{\r?\n  commentCount\.textContent = `\$\{commentText\.value\.length\}\/280`;\r?\n\}\r?\n/, "\n");
script = script.replace(/\r?\ncommentText\.addEventListener\("input", updateCommentCount\);\r?\n\r?\ncommentForm\.addEventListener\("submit", \(event\) => \{[\s\S]*?clearComments\.addEventListener\("click", \(\) => \{\r?\n  comments = \[\];\r?\n  saveComments\(\);\r?\n  renderComments\(\);\r?\n\}\);\r?\n/, "\n");
script = script.replace(/\r?\n  commentSchool\.value = school\.name;/, "");
script = script.replace(/\r?\nrenderComments\(\);\r?\nupdateCommentCount\(\);/, "");

const scoreLogic = `
function getPositionRosterLabel(position) {
  if (position === "2B" || position === "SS") return "MIF";
  if (position === "3B") return "CIF";
  return position;
}

function getSchoolRegion(school) {
  const regionByConference = {
    ACC: "East",
    "Atlantic 10": "East",
    "Big East": "East",
    CAA: "East",
    "Big 10": "North",
    MAC: "North",
    "Ohio Valley": "North",
    SEC: "South",
    "Sun Belt": "South",
    "American Athletic Conference": "South",
    "Southern Conference": "South",
    "Conference USA": "South",
    ASUN: "South",
    Southland: "South",
    "Big 12": "South",
    WAC: "West",
    "Big West": "West",
    "Mountain West": "West",
  };
  return regionByConference[school.conference] || "South";
}

function clampScore(value) {
  return Math.max(35, Math.min(99, Math.round(value)));
}

function renderScorePrompt(message = "Pick a school and answer the questionnaire to calculate your roster-fit score.") {
  playerFitScore.textContent = "--";
  playerFitSummary.textContent = message;
  scoreFactorList.innerHTML = "";
}

function calculatePlayerFitScore(school) {
  if (!school) {
    renderScorePrompt("Pick a school first, then answer the questionnaire.");
    return;
  }

  const position = scorePosition.value;
  const age = scoreAge.value;
  const level = scoreLevel.value;
  const region = scoreRegion.value;

  if (!position || !age || !level || !region) {
    renderScorePrompt("Complete all four questionnaire fields to calculate your score.");
    return;
  }

  const positionLabel = getPositionRosterLabel(position);
  const positionBreakdown = getRosterPositionBreakdown(school);
  const classBreakdown = getRosterClassBreakdown(school);
  const positionTotal = positionBreakdown.reduce((sum, item) => sum + item.value, 0);
  const classTotal = classBreakdown.reduce((sum, item) => sum + item.value, 0);
  const positionCount = positionBreakdown.find((item) => item.label === positionLabel)?.value || 0;
  const classCount = classBreakdown.find((item) => item.label === age)?.value || 0;
  const positionShare = positionCount / Math.max(1, positionTotal);
  const classShare = classCount / Math.max(1, classTotal);
  const levelBonus = { D1: 5, D2: 3, JUCO: 2, NAIA: 1, D3: 0 }[level] || 0;
  const regionBonus = getSchoolRegion(school) === region ? 4 : 0;
  const rosterOpportunity = 100 - positionShare * 58 - classShare * 32;
  const score = clampScore(rosterOpportunity + levelBonus + regionBonus);

  playerFitScore.textContent = score;
  playerFitSummary.textContent =
    school.name +
    " has " +
    positionCount +
    " rostered " +
    positionLabel +
    " player" +
    (positionCount === 1 ? "" : "s") +
    " and " +
    classCount +
    " " +
    age.toLowerCase() +
    " player" +
    (classCount === 1 ? "" : "s") +
    " in this prototype roster model. Lower crowding creates a higher Portal IQ Score.";
  scoreFactorList.innerHTML = [
    ["Position crowding", \`\${positionCount} of \${positionTotal} players\`],
    ["Class crowding", \`\${classCount} of \${classTotal} players\`],
    ["Transfer level", level],
    ["Region fit", getSchoolRegion(school) === region ? "Same region" : "Different region"],
  ]
    .map(
      ([label, value]) => \`
        <div class="score-factor">
          <span>\${label}</span>
          <strong>\${value}</strong>
        </div>
      \`,
    )
    .join("");
}
`;

script = script.replace(/\r?\nfunction renderSchool\(school\) \{/, `${scoreLogic}\nfunction renderSchool(school) {`);
script = script.replace(
  /  renderStaffTenure\(school\);\r?\n  searchHint\.textContent/,
  `  renderStaffTenure(school);
  calculatePlayerFitScore(school);
  searchHint.textContent`,
);
script = script.replace(
  /  fields\.staffSource\.classList\.add\("is-disabled"\);\r?\n  searchHint\.textContent = "That school is not in the sample database yet\.";/
,
  `  fields.staffSource.classList.add("is-disabled");
  renderScorePrompt("Pick a school first, then answer the questionnaire.");
  searchHint.textContent = "That school is not in the sample database yet.";`,
);

script = script.replace(
  /conferenceFilter\.addEventListener\("change", \(\) => \{([\s\S]*?)\r?\n\}\);/,
  (match) => match.replace('fields.fitSummary.textContent = "Pick a school to see the opportunity snapshot.";','fields.fitSummary.textContent = "Pick a school to see the opportunity snapshot.";\n  renderScorePrompt("Pick a school first, then answer the questionnaire.");'),
);

script = script.replace(
  /tabButtons\.forEach\(\(button\) => \{[\s\S]*?\}\);\r?\n\r?\nif \(searchSchoolsLink\)/,
  `tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activateTab(button.dataset.tab);
  });
});

portalScoreForm.addEventListener("submit", (event) => {
  event.preventDefault();
  calculatePlayerFitScore(selectedSchool);
});

[scorePosition, scoreAge, scoreLevel, scoreRegion].forEach((field) => {
  field.addEventListener("change", () => {
    calculatePlayerFitScore(selectedSchool);
  });
});

if (searchSchoolsLink)`,
);

await fs.writeFile(scriptPath, script);

let styles = await fs.readFile(stylesPath, "utf8");
const styleAdd = `

.portal-score {
  padding: 0;
  background: white;
}

.portal-score-grid {
  display: grid;
  grid-template-columns: minmax(320px, 0.8fr) minmax(0, 1.2fr);
  gap: 16px;
}

.portal-score-form,
.portal-score-card {
  padding: 24px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: none;
}

.portal-score-form {
  display: grid;
  align-content: start;
  gap: 12px;
}

.portal-score-form label,
.portal-score-card > span,
.score-factor span {
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
}

.portal-score-card {
  display: grid;
  align-content: start;
}

.portal-score-card > strong {
  display: block;
  margin: 10px 0;
  color: var(--ink);
  font-size: clamp(4.5rem, 12vw, 8rem);
  line-height: 0.9;
}

.portal-score-card p {
  margin: 0 0 18px;
  color: var(--muted);
  line-height: 1.6;
}

.score-factor-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.score-factor {
  padding: 14px;
  background: var(--light-blue);
  border: 1px solid var(--line);
  border-radius: 8px;
}

.score-factor strong {
  display: block;
  margin-top: 6px;
  color: var(--ink);
  font-size: 1rem;
}

@media (max-width: 860px) {
  .portal-score-grid,
  .score-factor-list {
    grid-template-columns: 1fr;
  }
}
`;

if (!styles.includes(".portal-score-grid")) {
  styles += styleAdd;
}

await fs.writeFile(stylesPath, styles);
