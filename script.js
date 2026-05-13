const SUPABASE_URL = "https://iwkwtlvzghnqodpuixgh.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_FtPdRj6ARe3Rx3lHMy7vLg_yhwcMnuh";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function loadSchools() {
  const { data, error } = await supabaseClient
    .from("schools")
    .select("*")
    .order("school", { ascending: true });

  if (error) {
    console.error("Error loading schools:", error);
    return;
  }

  displaySchools(data);
}

function displaySchools(schools) {
  const schoolList = document.getElementById("school-list");

  if (!schoolList) {
    console.error("No element found with id='school-list'");
    return;
  }

  schoolList.innerHTML = "";

  schools.forEach((school) => {
    const card = document.createElement("div");
    card.className = "school-card";

    card.innerHTML = `
      <h2>${school.school}</h2>
      <p><strong>Conference:</strong> ${school.conference || "N/A"}</p>
      <p><strong>Region:</strong> ${school.region || "N/A"}</p>
      <p><strong>Roster Size:</strong> ${school.roster_size || "N/A"}</p>
      <p><strong>Transfers:</strong> ${school.transfers || "N/A"}</p>
      <p><strong>Seniors:</strong> ${school.seniors || "N/A"}</p>
      <p><strong>Coach:</strong> ${school.coach_name || "N/A"}</p>
      <p><strong>Email:</strong> ${school.coach_email || "N/A"}</p>
      <p><strong>Phone:</strong> ${school.coach_phone || "N/A"}</p>
      <p><strong>Portal IQ Score:</strong> ${school.portal_iq_score || "N/A"}</p>
      <p><strong>Last Updated:</strong> ${school.last_updated || "N/A"}</p>
      ${
        school.roster_link
          ? `<a href="${school.roster_link}" target="_blank">View Roster</a>`
          : ""
      }
    `;

    schoolList.appendChild(card);
  });
}

loadSchools();

const schools = [
  {
    "name": "Boston College",
    "conference": "ACC",
    "seniors": 8,
    "transfers": 4,
    "openings": 5,
    "need": "RHP",
    "score": 70,
    "tag": "Moderate",
    "note": "ACC roster fit with opportunity for polished arms and experienced defenders."
  },
  {
    "name": "California",
    "conference": "ACC",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "OF",
    "score": 73,
    "tag": "Balanced",
    "note": "New ACC travel and roster dynamics make role clarity important for transfers."
  },
  {
    "name": "Clemson",
    "conference": "ACC",
    "seniors": 8,
    "transfers": 5,
    "openings": 6,
    "need": "C",
    "score": 77,
    "tag": "Balanced",
    "note": "Roster fit is strongest for premium defenders and reliable bullpen arms."
  },
  {
    "name": "Duke",
    "conference": "ACC",
    "seniors": 7,
    "transfers": 4,
    "openings": 5,
    "need": "RHP",
    "score": 71,
    "tag": "Selective",
    "note": "Academic fit is a major part of the transfer conversation."
  },
  {
    "name": "Florida State",
    "conference": "ACC",
    "seniors": 11,
    "transfers": 7,
    "openings": 8,
    "need": "INF",
    "score": 85,
    "tag": "High opportunity",
    "note": "Roster transition can create chances for experienced, position-flexible players."
  },
  {
    "name": "Georgia Tech",
    "conference": "ACC",
    "seniors": 8,
    "transfers": 5,
    "openings": 6,
    "need": "C",
    "score": 74,
    "tag": "Balanced",
    "note": "Strong fit for players with academics, defensive value, and offensive upside."
  },
  {
    "name": "Louisville",
    "conference": "ACC",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "C",
    "score": 76,
    "tag": "Balanced",
    "note": "Experienced catchers and pitchers with command are useful target profiles."
  },
  {
    "name": "Miami",
    "conference": "ACC",
    "seniors": 8,
    "transfers": 6,
    "openings": 6,
    "need": "LHP",
    "score": 78,
    "tag": "Balanced",
    "note": "South Florida recruiting base plus portal activity makes fit research important."
  },
  {
    "name": "NC State",
    "conference": "ACC",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "RHP",
    "score": 81,
    "tag": "High opportunity",
    "note": "Strong ACC program where experienced arms and physical bats can fit quickly."
  },
  {
    "name": "North Carolina",
    "conference": "ACC",
    "seniors": 7,
    "transfers": 4,
    "openings": 5,
    "need": "OF",
    "score": 72,
    "tag": "Moderate",
    "note": "A strong academic and baseball fit for players with clear role alignment."
  },
  {
    "name": "Notre Dame",
    "conference": "ACC",
    "seniors": 8,
    "transfers": 4,
    "openings": 5,
    "need": "INF",
    "score": 70,
    "tag": "Selective",
    "note": "Academic fit, degree progress, and defensive versatility matter in transfer evaluation."
  },
  {
    "name": "Pittsburgh",
    "conference": "ACC",
    "seniors": 10,
    "transfers": 5,
    "openings": 6,
    "need": "RHP",
    "score": 72,
    "tag": "Moderate",
    "note": "Pitching depth and experienced college production can create transfer opportunities."
  },
  {
    "name": "Stanford",
    "conference": "ACC",
    "seniors": 6,
    "transfers": 2,
    "openings": 3,
    "need": "RHP",
    "score": 62,
    "tag": "Very selective",
    "note": "Academic admissions and roster fit are especially important."
  },
  {
    "name": "Virginia",
    "conference": "ACC",
    "seniors": 6,
    "transfers": 3,
    "openings": 4,
    "need": "RHP",
    "score": 68,
    "tag": "Selective",
    "note": "Development-focused program where academic fit and projection matter."
  },
  {
    "name": "Virginia Tech",
    "conference": "ACC",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "OF",
    "score": 75,
    "tag": "Balanced",
    "note": "Power bats, athletic defenders, and experienced arms can stand out in roster review."
  },
  {
    "name": "Wake Forest",
    "conference": "ACC",
    "seniors": 8,
    "transfers": 6,
    "openings": 6,
    "need": "LHP",
    "score": 79,
    "tag": "Pitching fit",
    "note": "Pitching development is a major draw, especially for arms with strikeout traits."
  },
  {
    "name": "Charlotte",
    "conference": "American Athletic Conference",
    "seniors": 12,
    "transfers": 6,
    "openings": 9,
    "need": "C",
    "score": 85,
    "tag": "High opportunity",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "East Carolina",
    "conference": "American Athletic Conference",
    "seniors": 9,
    "transfers": 3,
    "openings": 6,
    "need": "RHP",
    "score": 68,
    "tag": "Selective",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Florida Atlantic",
    "conference": "American Athletic Conference",
    "seniors": 10,
    "transfers": 4,
    "openings": 7,
    "need": "RHP",
    "score": 81,
    "tag": "Balanced",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Memphis",
    "conference": "American Athletic Conference",
    "seniors": 8,
    "transfers": 8,
    "openings": 8,
    "need": "1B",
    "score": 77,
    "tag": "Moderate",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Rice",
    "conference": "American Athletic Conference",
    "seniors": 8,
    "transfers": 8,
    "openings": 8,
    "need": "RHP",
    "score": 87,
    "tag": "High opportunity",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "South Florida",
    "conference": "American Athletic Conference",
    "seniors": 9,
    "transfers": 3,
    "openings": 6,
    "need": "1B",
    "score": 74,
    "tag": "Moderate",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Tulane",
    "conference": "American Athletic Conference",
    "seniors": 10,
    "transfers": 4,
    "openings": 7,
    "need": "OF",
    "score": 77,
    "tag": "Moderate",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UAB",
    "conference": "American Athletic Conference",
    "seniors": 12,
    "transfers": 6,
    "openings": 9,
    "need": "SS",
    "score": 83,
    "tag": "Balanced",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UTSA",
    "conference": "American Athletic Conference",
    "seniors": 11,
    "transfers": 5,
    "openings": 8,
    "need": "LHP",
    "score": 84,
    "tag": "High opportunity",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Wichita State",
    "conference": "American Athletic Conference",
    "seniors": 12,
    "transfers": 6,
    "openings": 9,
    "need": "C",
    "score": 71,
    "tag": "Selective",
    "note": "American Athletic Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Austin Peay",
    "conference": "ASUN",
    "seniors": 9,
    "transfers": 3,
    "openings": 6,
    "need": "RHP",
    "score": 84,
    "tag": "High opportunity",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Bellarmine",
    "conference": "ASUN",
    "seniors": 9,
    "transfers": 3,
    "openings": 6,
    "need": "RHP",
    "score": 82,
    "tag": "Balanced",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Central Arkansas",
    "conference": "ASUN",
    "seniors": 12,
    "transfers": 6,
    "openings": 9,
    "need": "C",
    "score": 75,
    "tag": "Moderate",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Eastern Kentucky",
    "conference": "ASUN",
    "seniors": 10,
    "transfers": 4,
    "openings": 7,
    "need": "RHP",
    "score": 79,
    "tag": "Balanced",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Florida Gulf Coast",
    "conference": "ASUN",
    "seniors": 8,
    "transfers": 8,
    "openings": 8,
    "need": "LHP",
    "score": 87,
    "tag": "High opportunity",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Jacksonville",
    "conference": "ASUN",
    "seniors": 9,
    "transfers": 3,
    "openings": 6,
    "need": "1B",
    "score": 70,
    "tag": "Selective",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Lipscomb",
    "conference": "ASUN",
    "seniors": 11,
    "transfers": 5,
    "openings": 8,
    "need": "C",
    "score": 74,
    "tag": "Moderate",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "North Alabama",
    "conference": "ASUN",
    "seniors": 8,
    "transfers": 8,
    "openings": 8,
    "need": "1B",
    "score": 87,
    "tag": "High opportunity",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "North Florida",
    "conference": "ASUN",
    "seniors": 8,
    "transfers": 8,
    "openings": 8,
    "need": "SS",
    "score": 71,
    "tag": "Selective",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Queens",
    "conference": "ASUN",
    "seniors": 12,
    "transfers": 6,
    "openings": 9,
    "need": "C",
    "score": 77,
    "tag": "Moderate",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Stetson",
    "conference": "ASUN",
    "seniors": 12,
    "transfers": 6,
    "openings": 9,
    "need": "C",
    "score": 79,
    "tag": "Balanced",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "West Georgia",
    "conference": "ASUN",
    "seniors": 10,
    "transfers": 4,
    "openings": 7,
    "need": "RHP",
    "score": 71,
    "tag": "Selective",
    "note": "ASUN roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Davidson",
    "conference": "Atlantic 10",
    "seniors": 12,
    "transfers": 7,
    "openings": 10,
    "need": "LHP",
    "score": 82,
    "tag": "Balanced",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Dayton",
    "conference": "Atlantic 10",
    "seniors": 8,
    "transfers": 3,
    "openings": 6,
    "need": "1B",
    "score": 80,
    "tag": "Balanced",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Fordham",
    "conference": "Atlantic 10",
    "seniors": 8,
    "transfers": 3,
    "openings": 6,
    "need": "1B",
    "score": 82,
    "tag": "Balanced",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "George Mason",
    "conference": "Atlantic 10",
    "seniors": 11,
    "transfers": 6,
    "openings": 9,
    "need": "INF",
    "score": 73,
    "tag": "Moderate",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "George Washington",
    "conference": "Atlantic 10",
    "seniors": 9,
    "transfers": 4,
    "openings": 7,
    "need": "SS",
    "score": 71,
    "tag": "Selective",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "La Salle",
    "conference": "Atlantic 10",
    "seniors": 7,
    "transfers": 8,
    "openings": 8,
    "need": "LHP",
    "score": 67,
    "tag": "Selective",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Rhode Island",
    "conference": "Atlantic 10",
    "seniors": 12,
    "transfers": 7,
    "openings": 10,
    "need": "C",
    "score": 74,
    "tag": "Moderate",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Richmond",
    "conference": "Atlantic 10",
    "seniors": 10,
    "transfers": 5,
    "openings": 8,
    "need": "INF",
    "score": 80,
    "tag": "Balanced",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Saint Joseph's",
    "conference": "Atlantic 10",
    "seniors": 9,
    "transfers": 4,
    "openings": 7,
    "need": "RHP",
    "score": 75,
    "tag": "Moderate",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Saint Louis",
    "conference": "Atlantic 10",
    "seniors": 8,
    "transfers": 3,
    "openings": 6,
    "need": "SS",
    "score": 74,
    "tag": "Moderate",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "St. Bonaventure",
    "conference": "Atlantic 10",
    "seniors": 9,
    "transfers": 4,
    "openings": 7,
    "need": "SS",
    "score": 67,
    "tag": "Selective",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "VCU",
    "conference": "Atlantic 10",
    "seniors": 12,
    "transfers": 7,
    "openings": 10,
    "need": "SS",
    "score": 66,
    "tag": "Selective",
    "note": "Atlantic 10 roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Illinois",
    "conference": "Big 10",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "RHP",
    "score": 74,
    "tag": "Balanced",
    "note": "Big Ten roster fit for transfers with strike throwing and steady college production."
  },
  {
    "name": "Indiana",
    "conference": "Big 10",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "C",
    "score": 75,
    "tag": "Balanced",
    "note": "Strong target for catchers, strike throwers, and reliable college performers."
  },
  {
    "name": "Iowa",
    "conference": "Big 10",
    "seniors": 8,
    "transfers": 4,
    "openings": 5,
    "need": "RHP",
    "score": 72,
    "tag": "Moderate",
    "note": "Pitching profiles with command and competitiveness can stand out."
  },
  {
    "name": "Maryland",
    "conference": "Big 10",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "OF",
    "score": 78,
    "tag": "High opportunity",
    "note": "Recent player movement and offensive fit can make experienced bats attractive."
  },
  {
    "name": "Michigan",
    "conference": "Big 10",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "INF",
    "score": 76,
    "tag": "Balanced",
    "note": "Transfer fit is strongest for versatile defenders and proven mound depth."
  },
  {
    "name": "Michigan State",
    "conference": "Big 10",
    "seniors": 10,
    "transfers": 5,
    "openings": 6,
    "need": "RHP",
    "score": 73,
    "tag": "Moderate",
    "note": "Experienced arms and physical bats should ask detailed role questions."
  },
  {
    "name": "Minnesota",
    "conference": "Big 10",
    "seniors": 9,
    "transfers": 4,
    "openings": 5,
    "need": "LHP",
    "score": 70,
    "tag": "Moderate",
    "note": "Good fit research should include climate, travel, and degree progress."
  },
  {
    "name": "Nebraska",
    "conference": "Big 10",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "OF",
    "score": 80,
    "tag": "High opportunity",
    "note": "Roster openings and recent portal use can make experienced players attractive."
  },
  {
    "name": "Northwestern",
    "conference": "Big 10",
    "seniors": 8,
    "transfers": 4,
    "openings": 5,
    "need": "INF",
    "score": 68,
    "tag": "Selective",
    "note": "Academic fit and specific roster need are especially important."
  },
  {
    "name": "Ohio State",
    "conference": "Big 10",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "C",
    "score": 75,
    "tag": "Balanced",
    "note": "Premium defensive positions and reliable college arms can fit Big Ten needs."
  },
  {
    "name": "Oregon",
    "conference": "Big 10",
    "seniors": 9,
    "transfers": 6,
    "openings": 7,
    "need": "RHP",
    "score": 81,
    "tag": "High opportunity",
    "note": "West Coast development plus Big Ten transition makes transfer role clarity important."
  },
  {
    "name": "Penn State",
    "conference": "Big 10",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "OF",
    "score": 73,
    "tag": "Moderate",
    "note": "Athletic defenders and strike-throwing arms can improve roster fit."
  },
  {
    "name": "Purdue",
    "conference": "Big 10",
    "seniors": 10,
    "transfers": 5,
    "openings": 6,
    "need": "RHP",
    "score": 72,
    "tag": "Moderate",
    "note": "Experienced mound depth and defensive reliability can help transfers stand out."
  },
  {
    "name": "Rutgers",
    "conference": "Big 10",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "INF",
    "score": 74,
    "tag": "Balanced",
    "note": "Northeast recruiting base and Big Ten schedule make role fit worth checking early."
  },
  {
    "name": "UCLA",
    "conference": "Big 10",
    "seniors": 6,
    "transfers": 4,
    "openings": 4,
    "need": "INF",
    "score": 69,
    "tag": "Selective",
    "note": "Best fit for players who match academic goals and defensive needs."
  },
  {
    "name": "USC",
    "conference": "Big 10",
    "seniors": 9,
    "transfers": 6,
    "openings": 7,
    "need": "RHP",
    "score": 79,
    "tag": "High opportunity",
    "note": "Transfer fit can be strong for proven college arms and athletic position players."
  },
  {
    "name": "Washington",
    "conference": "Big 10",
    "seniors": 8,
    "transfers": 5,
    "openings": 6,
    "need": "OF",
    "score": 75,
    "tag": "Balanced",
    "note": "West Coast roster context and Big Ten travel make fit research important."
  },
  {
    "name": "Arizona",
    "conference": "Big 12",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "RHP",
    "score": 82,
    "tag": "High opportunity",
    "note": "Offensive environment and roster movement can create chances for experienced players."
  },
  {
    "name": "Arizona State",
    "conference": "Big 12",
    "seniors": 10,
    "transfers": 7,
    "openings": 8,
    "need": "OF",
    "score": 84,
    "tag": "Portal active",
    "note": "A strong target for bats with production and athletes who can defend multiple spots."
  },
  {
    "name": "Baylor",
    "conference": "Big 12",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "C",
    "score": 74,
    "tag": "Balanced",
    "note": "Transfer fit depends on role clarity and whether the roster needs experienced defense."
  },
  {
    "name": "BYU",
    "conference": "Big 12",
    "seniors": 10,
    "transfers": 5,
    "openings": 6,
    "need": "RHP",
    "score": 73,
    "tag": "Moderate",
    "note": "Big 12 transition makes experienced college production valuable."
  },
  {
    "name": "Cincinnati",
    "conference": "Big 12",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "INF",
    "score": 72,
    "tag": "Moderate",
    "note": "Transfers should evaluate playing-time path and Big 12 roster needs."
  },
  {
    "name": "Houston",
    "conference": "Big 12",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "OF",
    "score": 77,
    "tag": "Balanced",
    "note": "Texas recruiting base and Big 12 schedule can reward proven college performers."
  },
  {
    "name": "Kansas",
    "conference": "Big 12",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "LHP",
    "score": 72,
    "tag": "Moderate",
    "note": "Pitching roles and degree progress should be checked early."
  },
  {
    "name": "Kansas State",
    "conference": "Big 12",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "RHP",
    "score": 78,
    "tag": "Balanced",
    "note": "Roster churn and Big 12 competition can create openings for experienced arms."
  },
  {
    "name": "Oklahoma State",
    "conference": "Big 12",
    "seniors": 8,
    "transfers": 6,
    "openings": 6,
    "need": "RHP",
    "score": 79,
    "tag": "Balanced",
    "note": "Pitching depth and power bats are useful portal profiles."
  },
  {
    "name": "TCU",
    "conference": "Big 12",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "SS",
    "score": 77,
    "tag": "Balanced",
    "note": "Up-the-middle defense and experienced arms should ask detailed role questions."
  },
  {
    "name": "Texas Tech",
    "conference": "Big 12",
    "seniors": 11,
    "transfers": 8,
    "openings": 8,
    "need": "LHP",
    "score": 86,
    "tag": "Portal active",
    "note": "Offensive environment and roster movement can attract proven college bats."
  },
  {
    "name": "UCF",
    "conference": "Big 12",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "OF",
    "score": 78,
    "tag": "Balanced",
    "note": "Florida recruiting base and Big 12 fit make experienced athleticism valuable."
  },
  {
    "name": "Utah",
    "conference": "Big 12",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "RHP",
    "score": 74,
    "tag": "Balanced",
    "note": "Transfers should check role path, climate, and major fit in Big 12 context."
  },
  {
    "name": "West Virginia",
    "conference": "Big 12",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "C",
    "score": 79,
    "tag": "High opportunity",
    "note": "Experienced catchers, arms, and physical bats can match Big 12 needs."
  },
  {
    "name": "Butler",
    "conference": "Big East",
    "seniors": 11,
    "transfers": 3,
    "openings": 7,
    "need": "C",
    "score": 74,
    "tag": "Moderate",
    "note": "Big East roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Creighton",
    "conference": "Big East",
    "seniors": 10,
    "transfers": 8,
    "openings": 9,
    "need": "INF",
    "score": 79,
    "tag": "Balanced",
    "note": "Big East roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Georgetown",
    "conference": "Big East",
    "seniors": 10,
    "transfers": 8,
    "openings": 9,
    "need": "OF",
    "score": 87,
    "tag": "High opportunity",
    "note": "Big East roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Seton Hall",
    "conference": "Big East",
    "seniors": 12,
    "transfers": 4,
    "openings": 8,
    "need": "C",
    "score": 67,
    "tag": "Selective",
    "note": "Big East roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "St. John's",
    "conference": "Big East",
    "seniors": 12,
    "transfers": 4,
    "openings": 8,
    "need": "LHP",
    "score": 83,
    "tag": "Balanced",
    "note": "Big East roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UConn",
    "conference": "Big East",
    "seniors": 8,
    "transfers": 6,
    "openings": 7,
    "need": "RHP",
    "score": 69,
    "tag": "Selective",
    "note": "Big East roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Villanova",
    "conference": "Big East",
    "seniors": 10,
    "transfers": 8,
    "openings": 9,
    "need": "OF",
    "score": 85,
    "tag": "High opportunity",
    "note": "Big East roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Xavier",
    "conference": "Big East",
    "seniors": 10,
    "transfers": 8,
    "openings": 9,
    "need": "INF",
    "score": 73,
    "tag": "Moderate",
    "note": "Big East roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Charleston Southern",
    "conference": "Big South",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "INF",
    "score": 70,
    "tag": "Selective",
    "note": "Big South roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Gardner-Webb",
    "conference": "Big South",
    "seniors": 7,
    "transfers": 6,
    "openings": 7,
    "need": "LHP",
    "score": 73,
    "tag": "Moderate",
    "note": "Big South roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "High Point",
    "conference": "Big South",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "LHP",
    "score": 84,
    "tag": "High opportunity",
    "note": "Big South roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Longwood",
    "conference": "Big South",
    "seniors": 11,
    "transfers": 4,
    "openings": 8,
    "need": "C",
    "score": 79,
    "tag": "Balanced",
    "note": "Big South roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Presbyterian",
    "conference": "Big South",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 75,
    "tag": "Moderate",
    "note": "Big South roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Radford",
    "conference": "Big South",
    "seniors": 7,
    "transfers": 6,
    "openings": 7,
    "need": "SS",
    "score": 79,
    "tag": "Balanced",
    "note": "Big South roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UNC Asheville",
    "conference": "Big South",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 77,
    "tag": "Moderate",
    "note": "Big South roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "USC Upstate",
    "conference": "Big South",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "RHP",
    "score": 67,
    "tag": "Selective",
    "note": "Big South roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Winthrop",
    "conference": "Big South",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "OF",
    "score": 77,
    "tag": "Moderate",
    "note": "Big South roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Cal Poly",
    "conference": "Big West",
    "seniors": 10,
    "transfers": 8,
    "openings": 9,
    "need": "INF",
    "score": 77,
    "tag": "Moderate",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Cal State Bakersfield",
    "conference": "Big West",
    "seniors": 7,
    "transfers": 5,
    "openings": 6,
    "need": "INF",
    "score": 80,
    "tag": "Balanced",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Cal State Fullerton",
    "conference": "Big West",
    "seniors": 12,
    "transfers": 4,
    "openings": 8,
    "need": "INF",
    "score": 69,
    "tag": "Selective",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Cal State Northridge",
    "conference": "Big West",
    "seniors": 10,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 75,
    "tag": "Moderate",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Hawaii",
    "conference": "Big West",
    "seniors": 10,
    "transfers": 8,
    "openings": 9,
    "need": "INF",
    "score": 73,
    "tag": "Moderate",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Long Beach State",
    "conference": "Big West",
    "seniors": 7,
    "transfers": 5,
    "openings": 6,
    "need": "C",
    "score": 86,
    "tag": "High opportunity",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UC Davis",
    "conference": "Big West",
    "seniors": 8,
    "transfers": 6,
    "openings": 7,
    "need": "1B",
    "score": 81,
    "tag": "Balanced",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UC Irvine",
    "conference": "Big West",
    "seniors": 10,
    "transfers": 8,
    "openings": 9,
    "need": "OF",
    "score": 85,
    "tag": "High opportunity",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UC Riverside",
    "conference": "Big West",
    "seniors": 11,
    "transfers": 3,
    "openings": 7,
    "need": "OF",
    "score": 76,
    "tag": "Moderate",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UC San Diego",
    "conference": "Big West",
    "seniors": 9,
    "transfers": 7,
    "openings": 8,
    "need": "RHP",
    "score": 68,
    "tag": "Selective",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UC Santa Barbara",
    "conference": "Big West",
    "seniors": 11,
    "transfers": 3,
    "openings": 7,
    "need": "INF",
    "score": 78,
    "tag": "Balanced",
    "note": "Big West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Campbell",
    "conference": "CAA",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "OF",
    "score": 71,
    "tag": "Selective",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Charleston",
    "conference": "CAA",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "RHP",
    "score": 81,
    "tag": "Balanced",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Elon",
    "conference": "CAA",
    "seniors": 7,
    "transfers": 6,
    "openings": 7,
    "need": "SS",
    "score": 67,
    "tag": "Selective",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Hofstra",
    "conference": "CAA",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "RHP",
    "score": 75,
    "tag": "Moderate",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Monmouth",
    "conference": "CAA",
    "seniors": 11,
    "transfers": 4,
    "openings": 8,
    "need": "C",
    "score": 73,
    "tag": "Moderate",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "North Carolina A&T",
    "conference": "CAA",
    "seniors": 11,
    "transfers": 4,
    "openings": 8,
    "need": "RHP",
    "score": 67,
    "tag": "Selective",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Northeastern",
    "conference": "CAA",
    "seniors": 8,
    "transfers": 7,
    "openings": 8,
    "need": "1B",
    "score": 84,
    "tag": "High opportunity",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Stony Brook",
    "conference": "CAA",
    "seniors": 11,
    "transfers": 4,
    "openings": 8,
    "need": "INF",
    "score": 85,
    "tag": "High opportunity",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Towson",
    "conference": "CAA",
    "seniors": 10,
    "transfers": 3,
    "openings": 7,
    "need": "OF",
    "score": 74,
    "tag": "Moderate",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UNC Wilmington",
    "conference": "CAA",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "C",
    "score": 70,
    "tag": "Selective",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "William & Mary",
    "conference": "CAA",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 73,
    "tag": "Moderate",
    "note": "CAA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Dallas Baptist",
    "conference": "Conference USA",
    "seniors": 11,
    "transfers": 3,
    "openings": 7,
    "need": "INF",
    "score": 80,
    "tag": "Balanced",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Delaware",
    "conference": "Conference USA",
    "seniors": 8,
    "transfers": 6,
    "openings": 7,
    "need": "SS",
    "score": 71,
    "tag": "Selective",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "FIU",
    "conference": "Conference USA",
    "seniors": 8,
    "transfers": 6,
    "openings": 7,
    "need": "1B",
    "score": 77,
    "tag": "Moderate",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Jacksonville State",
    "conference": "Conference USA",
    "seniors": 7,
    "transfers": 5,
    "openings": 6,
    "need": "LHP",
    "score": 68,
    "tag": "Selective",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Kennesaw State",
    "conference": "Conference USA",
    "seniors": 9,
    "transfers": 7,
    "openings": 8,
    "need": "1B",
    "score": 84,
    "tag": "High opportunity",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Liberty",
    "conference": "Conference USA",
    "seniors": 9,
    "transfers": 7,
    "openings": 8,
    "need": "OF",
    "score": 80,
    "tag": "Balanced",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Louisiana Tech",
    "conference": "Conference USA",
    "seniors": 7,
    "transfers": 5,
    "openings": 6,
    "need": "LHP",
    "score": 82,
    "tag": "Balanced",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Middle Tennessee",
    "conference": "Conference USA",
    "seniors": 12,
    "transfers": 4,
    "openings": 8,
    "need": "INF",
    "score": 69,
    "tag": "Selective",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Missouri State",
    "conference": "Conference USA",
    "seniors": 12,
    "transfers": 4,
    "openings": 8,
    "need": "C",
    "score": 81,
    "tag": "Balanced",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "New Mexico State",
    "conference": "Conference USA",
    "seniors": 8,
    "transfers": 6,
    "openings": 7,
    "need": "LHP",
    "score": 71,
    "tag": "Selective",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Sam Houston",
    "conference": "Conference USA",
    "seniors": 8,
    "transfers": 6,
    "openings": 7,
    "need": "SS",
    "score": 77,
    "tag": "Moderate",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Western Kentucky",
    "conference": "Conference USA",
    "seniors": 10,
    "transfers": 8,
    "openings": 9,
    "need": "RHP",
    "score": 67,
    "tag": "Selective",
    "note": "Conference USA roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Akron",
    "conference": "MAC",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "RHP",
    "score": 71,
    "tag": "Selective",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Ball State",
    "conference": "MAC",
    "seniors": 10,
    "transfers": 3,
    "openings": 7,
    "need": "OF",
    "score": 82,
    "tag": "Balanced",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Bowling Green",
    "conference": "MAC",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 71,
    "tag": "Selective",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Central Michigan",
    "conference": "MAC",
    "seniors": 7,
    "transfers": 6,
    "openings": 7,
    "need": "C",
    "score": 81,
    "tag": "Balanced",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Eastern Michigan",
    "conference": "MAC",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "SS",
    "score": 83,
    "tag": "Balanced",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Kent State",
    "conference": "MAC",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "LHP",
    "score": 78,
    "tag": "Balanced",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Miami (OH)",
    "conference": "MAC",
    "seniors": 11,
    "transfers": 4,
    "openings": 8,
    "need": "C",
    "score": 77,
    "tag": "Moderate",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Northern Illinois",
    "conference": "MAC",
    "seniors": 8,
    "transfers": 7,
    "openings": 8,
    "need": "SS",
    "score": 78,
    "tag": "Balanced",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Ohio",
    "conference": "MAC",
    "seniors": 10,
    "transfers": 3,
    "openings": 7,
    "need": "OF",
    "score": 70,
    "tag": "Selective",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Toledo",
    "conference": "MAC",
    "seniors": 10,
    "transfers": 3,
    "openings": 7,
    "need": "INF",
    "score": 68,
    "tag": "Selective",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UMass",
    "conference": "MAC",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "LHP",
    "score": 68,
    "tag": "Selective",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Western Michigan",
    "conference": "MAC",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 77,
    "tag": "Moderate",
    "note": "MAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Air Force",
    "conference": "Mountain West",
    "seniors": 11,
    "transfers": 8,
    "openings": 10,
    "need": "C",
    "score": 85,
    "tag": "High opportunity",
    "note": "Mountain West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Fresno State",
    "conference": "Mountain West",
    "seniors": 9,
    "transfers": 6,
    "openings": 8,
    "need": "1B",
    "score": 79,
    "tag": "Balanced",
    "note": "Mountain West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Grand Canyon",
    "conference": "Mountain West",
    "seniors": 8,
    "transfers": 5,
    "openings": 7,
    "need": "SS",
    "score": 78,
    "tag": "Balanced",
    "note": "Mountain West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Nevada",
    "conference": "Mountain West",
    "seniors": 10,
    "transfers": 7,
    "openings": 9,
    "need": "INF",
    "score": 78,
    "tag": "Balanced",
    "note": "Mountain West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "New Mexico",
    "conference": "Mountain West",
    "seniors": 9,
    "transfers": 6,
    "openings": 8,
    "need": "RHP",
    "score": 69,
    "tag": "Selective",
    "note": "Mountain West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "San Diego State",
    "conference": "Mountain West",
    "seniors": 10,
    "transfers": 7,
    "openings": 9,
    "need": "OF",
    "score": 80,
    "tag": "Balanced",
    "note": "Mountain West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "San Jose State",
    "conference": "Mountain West",
    "seniors": 9,
    "transfers": 6,
    "openings": 8,
    "need": "1B",
    "score": 83,
    "tag": "Balanced",
    "note": "Mountain West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UNLV",
    "conference": "Mountain West",
    "seniors": 10,
    "transfers": 7,
    "openings": 9,
    "need": "INF",
    "score": 74,
    "tag": "Moderate",
    "note": "Mountain West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Washington State",
    "conference": "Mountain West",
    "seniors": 7,
    "transfers": 4,
    "openings": 6,
    "need": "LHP",
    "score": 85,
    "tag": "High opportunity",
    "note": "Mountain West roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Eastern Illinois",
    "conference": "Ohio Valley",
    "seniors": 11,
    "transfers": 6,
    "openings": 9,
    "need": "INF",
    "score": 81,
    "tag": "Balanced",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Lindenwood",
    "conference": "Ohio Valley",
    "seniors": 9,
    "transfers": 4,
    "openings": 7,
    "need": "RHP",
    "score": 67,
    "tag": "Selective",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Little Rock",
    "conference": "Ohio Valley",
    "seniors": 8,
    "transfers": 3,
    "openings": 6,
    "need": "1B",
    "score": 68,
    "tag": "Selective",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Morehead State",
    "conference": "Ohio Valley",
    "seniors": 8,
    "transfers": 3,
    "openings": 6,
    "need": "SS",
    "score": 80,
    "tag": "Balanced",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "SIU Edwardsville",
    "conference": "Ohio Valley",
    "seniors": 12,
    "transfers": 7,
    "openings": 10,
    "need": "C",
    "score": 82,
    "tag": "Balanced",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Southeast Missouri State",
    "conference": "Ohio Valley",
    "seniors": 10,
    "transfers": 5,
    "openings": 8,
    "need": "1B",
    "score": 86,
    "tag": "High opportunity",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Southern Indiana",
    "conference": "Ohio Valley",
    "seniors": 12,
    "transfers": 7,
    "openings": 10,
    "need": "INF",
    "score": 66,
    "tag": "Selective",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Tennessee Tech",
    "conference": "Ohio Valley",
    "seniors": 12,
    "transfers": 7,
    "openings": 10,
    "need": "INF",
    "score": 84,
    "tag": "High opportunity",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UT Martin",
    "conference": "Ohio Valley",
    "seniors": 10,
    "transfers": 5,
    "openings": 8,
    "need": "OF",
    "score": 66,
    "tag": "Selective",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Western Illinois",
    "conference": "Ohio Valley",
    "seniors": 7,
    "transfers": 8,
    "openings": 8,
    "need": "C",
    "score": 67,
    "tag": "Selective",
    "note": "Ohio Valley roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Alabama",
    "conference": "SEC",
    "seniors": 10,
    "transfers": 7,
    "openings": 8,
    "need": "RHP",
    "score": 83,
    "tag": "Portal active",
    "note": "SEC roster movement can create opportunities for proven college production."
  },
  {
    "name": "Arkansas",
    "conference": "SEC",
    "seniors": 12,
    "transfers": 8,
    "openings": 9,
    "need": "RHP",
    "score": 90,
    "tag": "High churn",
    "note": "Roster movement and draft risk can create openings for proven D1 performers."
  },
  {
    "name": "Auburn",
    "conference": "SEC",
    "seniors": 9,
    "transfers": 6,
    "openings": 7,
    "need": "OF",
    "score": 80,
    "tag": "High opportunity",
    "note": "Strong target for experienced bats and athletic defenders who fit SEC speed."
  },
  {
    "name": "Florida",
    "conference": "SEC",
    "seniors": 7,
    "transfers": 5,
    "openings": 5,
    "need": "INF",
    "score": 75,
    "tag": "Selective",
    "note": "High talent bar with opportunities for versatile defenders and power arms."
  },
  {
    "name": "Georgia",
    "conference": "SEC",
    "seniors": 10,
    "transfers": 7,
    "openings": 8,
    "need": "RHP",
    "score": 84,
    "tag": "Portal active",
    "note": "SEC role clarity matters, especially for experienced arms and power bats."
  },
  {
    "name": "Kentucky",
    "conference": "SEC",
    "seniors": 9,
    "transfers": 6,
    "openings": 7,
    "need": "C",
    "score": 80,
    "tag": "High opportunity",
    "note": "Experienced defenders and contact-oriented bats can fit roster needs."
  },
  {
    "name": "LSU",
    "conference": "SEC",
    "seniors": 11,
    "transfers": 9,
    "openings": 8,
    "need": "OF",
    "score": 88,
    "tag": "Portal active",
    "note": "A championship-level program that has shown willingness to add experienced portal talent."
  },
  {
    "name": "Mississippi State",
    "conference": "SEC",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "RHP",
    "score": 81,
    "tag": "Balanced",
    "note": "Pitching depth and experienced bats are common portal priorities."
  },
  {
    "name": "Missouri",
    "conference": "SEC",
    "seniors": 10,
    "transfers": 6,
    "openings": 7,
    "need": "INF",
    "score": 76,
    "tag": "Balanced",
    "note": "Transfers should check playing-time path and how their tools fit SEC needs."
  },
  {
    "name": "Oklahoma",
    "conference": "SEC",
    "seniors": 10,
    "transfers": 7,
    "openings": 8,
    "need": "RHP",
    "score": 84,
    "tag": "Portal active",
    "note": "SEC transition and roster movement can reward proven college arms."
  },
  {
    "name": "Ole Miss",
    "conference": "SEC",
    "seniors": 8,
    "transfers": 6,
    "openings": 6,
    "need": "1B",
    "score": 78,
    "tag": "Balanced",
    "note": "A good target for players with offensive track record and SEC-ready tools."
  },
  {
    "name": "South Carolina",
    "conference": "SEC",
    "seniors": 9,
    "transfers": 5,
    "openings": 6,
    "need": "SS",
    "score": 76,
    "tag": "Selective",
    "note": "Middle-infield defense and strike-throwing arms can stand out."
  },
  {
    "name": "Tennessee",
    "conference": "SEC",
    "seniors": 10,
    "transfers": 7,
    "openings": 7,
    "need": "C",
    "score": 84,
    "tag": "Competitive fit",
    "note": "Strong roster depth means fit matters, but portal additions can earn major roles."
  },
  {
    "name": "Texas",
    "conference": "SEC",
    "seniors": 10,
    "transfers": 7,
    "openings": 8,
    "need": "LHP",
    "score": 85,
    "tag": "Portal active",
    "note": "High-end player development and SEC transition make role fit a key question."
  },
  {
    "name": "Texas A&M",
    "conference": "SEC",
    "seniors": 9,
    "transfers": 7,
    "openings": 7,
    "need": "OF",
    "score": 83,
    "tag": "Portal active",
    "note": "Recent portal usage suggests experienced bats and arms will get serious looks."
  },
  {
    "name": "Vanderbilt",
    "conference": "SEC",
    "seniors": 9,
    "transfers": 5,
    "openings": 7,
    "need": "RHP",
    "score": 82,
    "tag": "Strong opportunity",
    "note": "High-end player development with steady portal activity and a consistent need for impact arms."
  },
  {
    "name": "East Tennessee State",
    "conference": "Southern Conference",
    "seniors": 12,
    "transfers": 3,
    "openings": 8,
    "need": "INF",
    "score": 82,
    "tag": "Balanced",
    "note": "Southern Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Mercer",
    "conference": "Southern Conference",
    "seniors": 8,
    "transfers": 5,
    "openings": 7,
    "need": "RHP",
    "score": 82,
    "tag": "Balanced",
    "note": "Southern Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Samford",
    "conference": "Southern Conference",
    "seniors": 12,
    "transfers": 3,
    "openings": 8,
    "need": "LHP",
    "score": 66,
    "tag": "Selective",
    "note": "Southern Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "The Citadel",
    "conference": "Southern Conference",
    "seniors": 11,
    "transfers": 8,
    "openings": 10,
    "need": "INF",
    "score": 79,
    "tag": "Balanced",
    "note": "Southern Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UNC Greensboro",
    "conference": "Southern Conference",
    "seniors": 9,
    "transfers": 6,
    "openings": 8,
    "need": "1B",
    "score": 67,
    "tag": "Selective",
    "note": "Southern Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "VMI",
    "conference": "Southern Conference",
    "seniors": 11,
    "transfers": 8,
    "openings": 10,
    "need": "C",
    "score": 79,
    "tag": "Balanced",
    "note": "Southern Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Western Carolina",
    "conference": "Southern Conference",
    "seniors": 11,
    "transfers": 8,
    "openings": 10,
    "need": "INF",
    "score": 67,
    "tag": "Selective",
    "note": "Southern Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Wofford",
    "conference": "Southern Conference",
    "seniors": 10,
    "transfers": 7,
    "openings": 9,
    "need": "INF",
    "score": 86,
    "tag": "High opportunity",
    "note": "Southern Conference roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Houston Christian",
    "conference": "Southland",
    "seniors": 7,
    "transfers": 6,
    "openings": 7,
    "need": "C",
    "score": 67,
    "tag": "Selective",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Incarnate Word",
    "conference": "Southland",
    "seniors": 7,
    "transfers": 6,
    "openings": 7,
    "need": "C",
    "score": 83,
    "tag": "Balanced",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Lamar",
    "conference": "Southland",
    "seniors": 7,
    "transfers": 6,
    "openings": 7,
    "need": "1B",
    "score": 69,
    "tag": "Selective",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "McNeese",
    "conference": "Southland",
    "seniors": 7,
    "transfers": 6,
    "openings": 7,
    "need": "SS",
    "score": 79,
    "tag": "Balanced",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "New Orleans",
    "conference": "Southland",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 73,
    "tag": "Moderate",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Nicholls",
    "conference": "Southland",
    "seniors": 7,
    "transfers": 6,
    "openings": 7,
    "need": "SS",
    "score": 81,
    "tag": "Balanced",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Northwestern State",
    "conference": "Southland",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 87,
    "tag": "High opportunity",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Southeastern Louisiana",
    "conference": "Southland",
    "seniors": 11,
    "transfers": 4,
    "openings": 8,
    "need": "OF",
    "score": 75,
    "tag": "Moderate",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Stephen F. Austin",
    "conference": "Southland",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "INF",
    "score": 66,
    "tag": "Selective",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Texas A&M-Corpus Christi",
    "conference": "Southland",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "LHP",
    "score": 67,
    "tag": "Selective",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UT Rio Grande Valley",
    "conference": "Southland",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "INF",
    "score": 72,
    "tag": "Moderate",
    "note": "Southland roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Appalachian State",
    "conference": "Sun Belt",
    "seniors": 8,
    "transfers": 6,
    "openings": 7,
    "need": "SS",
    "score": 83,
    "tag": "Balanced",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Arkansas State",
    "conference": "Sun Belt",
    "seniors": 9,
    "transfers": 7,
    "openings": 8,
    "need": "1B",
    "score": 78,
    "tag": "Balanced",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Coastal Carolina",
    "conference": "Sun Belt",
    "seniors": 11,
    "transfers": 3,
    "openings": 7,
    "need": "INF",
    "score": 78,
    "tag": "Balanced",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Georgia Southern",
    "conference": "Sun Belt",
    "seniors": 12,
    "transfers": 4,
    "openings": 8,
    "need": "OF",
    "score": 69,
    "tag": "Selective",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Georgia State",
    "conference": "Sun Belt",
    "seniors": 7,
    "transfers": 5,
    "openings": 6,
    "need": "C",
    "score": 80,
    "tag": "Balanced",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "James Madison",
    "conference": "Sun Belt",
    "seniors": 8,
    "transfers": 6,
    "openings": 7,
    "need": "LHP",
    "score": 81,
    "tag": "Balanced",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Louisiana",
    "conference": "Sun Belt",
    "seniors": 9,
    "transfers": 7,
    "openings": 8,
    "need": "RHP",
    "score": 84,
    "tag": "High opportunity",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Louisiana-Monroe",
    "conference": "Sun Belt",
    "seniors": 9,
    "transfers": 7,
    "openings": 8,
    "need": "SS",
    "score": 66,
    "tag": "Selective",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Marshall",
    "conference": "Sun Belt",
    "seniors": 11,
    "transfers": 3,
    "openings": 7,
    "need": "INF",
    "score": 84,
    "tag": "High opportunity",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Old Dominion",
    "conference": "Sun Belt",
    "seniors": 8,
    "transfers": 6,
    "openings": 7,
    "need": "SS",
    "score": 73,
    "tag": "Moderate",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "South Alabama",
    "conference": "Sun Belt",
    "seniors": 11,
    "transfers": 3,
    "openings": 7,
    "need": "INF",
    "score": 72,
    "tag": "Moderate",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Southern Miss",
    "conference": "Sun Belt",
    "seniors": 9,
    "transfers": 7,
    "openings": 8,
    "need": "RHP",
    "score": 70,
    "tag": "Selective",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Texas State",
    "conference": "Sun Belt",
    "seniors": 9,
    "transfers": 7,
    "openings": 8,
    "need": "1B",
    "score": 72,
    "tag": "Moderate",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Troy",
    "conference": "Sun Belt",
    "seniors": 9,
    "transfers": 7,
    "openings": 8,
    "need": "OF",
    "score": 68,
    "tag": "Selective",
    "note": "Sun Belt roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Abilene Christian",
    "conference": "WAC",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 79,
    "tag": "Balanced",
    "note": "WAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "California Baptist",
    "conference": "WAC",
    "seniors": 8,
    "transfers": 7,
    "openings": 8,
    "need": "SS",
    "score": 80,
    "tag": "Balanced",
    "note": "WAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Sacramento State",
    "conference": "WAC",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "1B",
    "score": 77,
    "tag": "Moderate",
    "note": "WAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Tarleton State",
    "conference": "WAC",
    "seniors": 9,
    "transfers": 8,
    "openings": 9,
    "need": "RHP",
    "score": 67,
    "tag": "Selective",
    "note": "WAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "UT Arlington",
    "conference": "WAC",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "C",
    "score": 66,
    "tag": "Selective",
    "note": "WAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Utah Tech",
    "conference": "WAC",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "LHP",
    "score": 76,
    "tag": "Moderate",
    "note": "WAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  },
  {
    "name": "Utah Valley",
    "conference": "WAC",
    "seniors": 12,
    "transfers": 5,
    "openings": 9,
    "need": "C",
    "score": 86,
    "tag": "High opportunity",
    "note": "WAC roster fit with transfer opportunity signals for players who match role, academics, and position need."
  }
];

const schoolThemes = {
  "Abilene Christian": {"primary":"#4F2170","secondary":"#C4C6C8"},
  "Air Force": {"primary":"#003594","secondary":"#B2B4B2"},
  Akron: {"primary":"#041E42","secondary":"#A89968"},
  Alabama: {"primary":"#B30838","secondary":"#FFFFFF"},
  "Appalachian State": {"primary":"#222222","secondary":"#FFCD00"},
  Arizona: {"primary":"#AB0520","secondary":"#0C234B"},
  "Arizona State": {"primary":"#7D2248","secondary":"#FFC72C"},
  Arkansas: {"primary":"#A41F35","secondary":"#FFFFFF"},
  "Arkansas State": {"primary":"#CC092F","secondary":"#FFFFFF"},
  Auburn: {"primary":"#03244D","secondary":"#F26522"},
  "Austin Peay": {"primary":"#C41E3A","secondary":"#FFFFFF"},
  "Ball State": {"primary":"#BA0C2F","secondary":"#FFFFFF"},
  Baylor: {"primary":"#154734","secondary":"#FFB81C"},
  Bellarmine: {"primary":"#660000","secondary":"#CCCCCC"},
  "Boston College": {"primary":"#8C2232","secondary":"#DBCCA6"},
  "Bowling Green": {"primary":"#4F2C1D","secondary":"#FF7300"},
  Butler: {"primary":"#13294B","secondary":"#75787B"},
  BYU: {"primary":"#003DA5","secondary":"#FFFFFF"},
  "Cal Poly": {"primary":"#154734","secondary":"#F8E08E"},
  "Cal State Bakersfield": {"primary":"#003594","secondary":"#FFC72C"},
  "Cal State Fullerton": {"primary":"#00244E","secondary":"#FF7900"},
  "Cal State Northridge": {"primary":"#CE1126","secondary":"#FFFFFF"},
  California: {"primary":"#041E42","secondary":"#FFC72C"},
  "California Baptist": {"primary":"#002554","secondary":"#A07400"},
  Campbell: {"primary":"#000000","secondary":"#FB471F"},
  "Central Arkansas": {"primary":"#582C83","secondary":"#7C878E"},
  "Central Michigan": {"primary":"#6A0032","secondary":"#FFC82E"},
  Charleston: {"primary":"#772432","secondary":"#C6BC89"},
  "Charleston Southern": {"primary":"#002855","secondary":"#A89968"},
  Charlotte: {"primary":"#005035","secondary":"#A49665"},
  Cincinnati: {"primary":"#E00122","secondary":"#FFFFFF"},
  Clemson: {"primary":"#F56600","secondary":"#522D80"},
  "Coastal Carolina": {"primary":"#006F71","secondary":"#A27752"},
  Creighton: {"primary":"#005CA9","secondary":"#00235D"},
  "Dallas Baptist": {"primary":"#0B1F2C","secondary":"#C41230"},
  Davidson: {"primary":"#D02139","secondary":"#FFFFFF"},
  Dayton: {"primary":"#002F87","secondary":"#D70036"},
  Delaware: {"primary":"#00539F","secondary":"#FFD200"},
  Duke: {"primary":"#013088","secondary":"#FFFFFF"},
  "East Carolina": {"primary":"#582C83","secondary":"#FFC72C"},
  "East Tennessee State": {"primary":"#00053E","secondary":"#FFC72C"},
  "Eastern Illinois": {"primary":"#004C97","secondary":"#75787B"},
  "Eastern Kentucky": {"primary":"#861F41","secondary":"#87909A"},
  "Eastern Michigan": {"primary":"#046A38","secondary":"#FFFFFF"},
  Elon: {"primary":"#73000A","secondary":"#B59A57"},
  FIU: {"primary":"#081E3F","secondary":"#B6862C"},
  Florida: {"primary":"#003087","secondary":"#FA4616"},
  "Florida Atlantic": {"primary":"#003366","secondary":"#CC0000"},
  "Florida Gulf Coast": {"primary":"#004785","secondary":"#00794C"},
  "Florida State": {"primary":"#782F40","secondary":"#CEB888"},
  Fordham: {"primary":"#72253D","secondary":"#E1E1E1"},
  "Fresno State": {"primary":"#C41230","secondary":"#13284C"},
  "Gardner-Webb": {"primary":"#BB0000","secondary":"#141414"},
  "George Mason": {"primary":"#215732","secondary":"#FFC72C"},
  "George Washington": {"primary":"#002D62","secondary":"#E4CF9F"},
  Georgetown: {"primary":"#041E42","secondary":"#AFA9A0"},
  Georgia: {"primary":"#BA0C2F","secondary":"#2C2A29"},
  "Georgia Southern": {"primary":"#041E42","secondary":"#A99260"},
  "Georgia State": {"primary":"#0039A6","secondary":"#CC0000"},
  "Georgia Tech": {"primary":"#B3A369","secondary":"#003057"},
  "Grand Canyon": {"primary":"#522398","secondary":"#FFFFFF"},
  Hawaii: {"primary":"#005838","secondary":"#231F20"},
  "High Point": {"primary":"#330072","secondary":"#818183"},
  Hofstra: {"primary":"#003591","secondary":"#FDC82F"},
  Houston: {"primary":"#C92A39","secondary":"#B8B9B7"},
  "Houston Christian": {"primary":"#062F87","secondary":"#FA4D09"},
  Illinois: {"primary":"#13294B","secondary":"#FF5F05"},
  "Incarnate Word": {"primary":"#CB333B","secondary":"#FFFFFF"},
  Indiana: {"primary":"#990000","secondary":"#EDEBEB"},
  Iowa: {"primary":"#000000","secondary":"#FCD116"},
  Jacksonville: {"primary":"#004E42","secondary":"#C5B783"},
  "Jacksonville State": {"primary":"#CA2026","secondary":"#FFFFFF"},
  "James Madison": {"primary":"#450084","secondary":"#B3A369"},
  Kansas: {"primary":"#0051BA","secondary":"#E8000D"},
  "Kansas State": {"primary":"#330A57","secondary":"#A7A9AC"},
  "Kennesaw State": {"primary":"#0B1315","secondary":"#FDBB30"},
  "Kent State": {"primary":"#002664","secondary":"#EFAB00"},
  Kentucky: {"primary":"#0033A0","secondary":"#C8C9C7"},
  "La Salle": {"primary":"#003057","secondary":"#F1C400"},
  Lamar: {"primary":"#E31937","secondary":"#FFFFFF"},
  Liberty: {"primary":"#0A254E","secondary":"#B72025"},
  Lindenwood: {"primary":"#000000","secondary":"#B5A36A"},
  Lipscomb: {"primary":"#331E54","secondary":"#F4AA00"},
  "Little Rock": {"primary":"#6E2639","secondary":"#A7A9AC"},
  "Long Beach State": {"primary":"#000000","secondary":"#ECAA00"},
  Longwood: {"primary":"#002147","secondary":"#A2A4A3"},
  Louisiana: {"primary":"#CE181E","secondary":"#0A0203"},
  "Louisiana Tech": {"primary":"#003087","secondary":"#CB333B"},
  "Louisiana-Monroe": {"primary":"#840029","secondary":"#FDB913"},
  Louisville: {"primary":"#C9001F","secondary":"#FFFFFF"},
  LSU: {"primary":"#461D7C","secondary":"#FDD023"},
  Marshall: {"primary":"#00B140","secondary":"#27251F"},
  Maryland: {"primary":"#E21833","secondary":"#FFD200"},
  McNeese: {"primary":"#00529B","secondary":"#FFD204"},
  Memphis: {"primary":"#004991","secondary":"#8E908F"},
  Mercer: {"primary":"#000000","secondary":"#CB5307"},
  Miami: {"primary":"#005030","secondary":"#F05A00"},
  "Miami (OH)": {"primary":"#B61E2E","secondary":"#FFFFFF"},
  Michigan: {"primary":"#00274C","secondary":"#FFCB05"},
  "Michigan State": {"primary":"#173F35","secondary":"#FFFFFF"},
  "Middle Tennessee": {"primary":"#0066CC","secondary":"#FFFFFF"},
  Minnesota: {"primary":"#5B0013","secondary":"#FFB71E"},
  "Mississippi State": {"primary":"#5D1725","secondary":"#FFFFFF"},
  Missouri: {"primary":"#000000","secondary":"#FDB719"},
  "Missouri State": {"primary":"#5E0009","secondary":"#FFFFFF"},
  Monmouth: {"primary":"#041E42","secondary":"#A5A9AD"},
  "Morehead State": {"primary":"#005EB8","secondary":"#FFCF00"},
  "NC State": {"primary":"#CC0000","secondary":"#FFFFFF"},
  Nebraska: {"primary":"#D00000","secondary":"#F5F1E7"},
  Nevada: {"primary":"#041E42","secondary":"#74767B"},
  "New Mexico": {"primary":"#BA0C2F","secondary":"#A7A8AA"},
  "New Mexico State": {"primary":"#7E141B","secondary":"#FFFFFF"},
  "New Orleans": {"primary":"#005CA6","secondary":"#A3A9AD"},
  Nicholls: {"primary":"#C41230","secondary":"#B2B2B2"},
  "North Alabama": {"primary":"#592B8A","secondary":"#FFB92A"},
  "North Carolina": {"primary":"#7BAFD4","secondary":"#13294B"},
  "North Carolina A&T": {"primary":"#004684","secondary":"#FDB927"},
  "North Florida": {"primary":"#00246B","secondary":"#D9D9D9"},
  Northeastern: {"primary":"#D41B2C","secondary":"#FFFFFF"},
  "Northern Illinois": {"primary":"#BA0C2F","secondary":"#27251F"},
  Northwestern: {"primary":"#4E2A84","secondary":"#FFFFFF"},
  "Northwestern State": {"primary":"#492F92","secondary":"#F78426"},
  "Notre Dame": {"primary":"#0C2340","secondary":"#C99700"},
  Ohio: {"primary":"#154734","secondary":"#FFFFFF"},
  "Ohio State": {"primary":"#BA0C2F","secondary":"#A7B1B7"},
  Oklahoma: {"primary":"#841617","secondary":"#DDCBA4"},
  "Oklahoma State": {"primary":"#FE5C00","secondary":"#FFFFFF"},
  "Old Dominion": {"primary":"#003767","secondary":"#95999C"},
  "Ole Miss": {"primary":"#14213D","secondary":"#CE1126"},
  Oregon: {"primary":"#007030","secondary":"#FEE11A"},
  "Oregon State": {"primary":"#DC4405","secondary":"#000000"},
  "Penn State": {"primary":"#001E44","secondary":"#FFFFFF"},
  Pittsburgh: {"primary":"#003594","secondary":"#FFB81C"},
  Presbyterian: {"primary":"#0060A9","secondary":"#9D2235"},
  Purdue: {"primary":"#000000","secondary":"#CFB991"},
  Queens: {"primary":"#00205B","secondary":"#A89968"},
  Radford: {"primary":"#C2011B","secondary":"#D1D3D4"},
  "Rhode Island": {"primary":"#68ABE8","secondary":"#041E42"},
  Rice: {"primary":"#00205B","secondary":"#C1C6C8"},
  Richmond: {"primary":"#000066","secondary":"#990000"},
  Rutgers: {"primary":"#CC0033","secondary":"#FFFFFF"},
  "Sacramento State": {"primary":"#043927","secondary":"#C4B581"},
  "Saint Joseph's": {"primary":"#9E1B32","secondary":"#6C6F70"},
  "Saint Louis": {"primary":"#003DA5","secondary":"#C8C9C7"},
  "Sam Houston": {"primary":"#F56423","secondary":"#000000"},
  Samford: {"primary":"#0C2340","secondary":"#BA0C2F"},
  "San Diego State": {"primary":"#C41230","secondary":"#FFFFFF"},
  "San Jose State": {"primary":"#0038A8","secondary":"#FFB81A"},
  "Seton Hall": {"primary":"#0060A9","secondary":"#A7B1B7"},
  "SIU Edwardsville": {"primary":"#D81E05","secondary":"#FFFFFF"},
  "South Alabama": {"primary":"#00205B","secondary":"#BF0D3E"},
  "South Carolina": {"primary":"#73000A","secondary":"#FFFFFF"},
  "South Florida": {"primary":"#006747","secondary":"#CFC493"},
  "Southeast Missouri State": {"primary":"#CE1126","secondary":"#FFFFFF"},
  "Southeastern Louisiana": {"primary":"#1A5632","secondary":"#FFC629"},
  "Southern Indiana": {"primary":"#002856","secondary":"#CF102D"},
  "Southern Miss": {"primary":"#000000","secondary":"#FFD046"},
  "St. Bonaventure": {"primary":"#4E3227","secondary":"#FDDA24"},
  "St. John's": {"primary":"#C3002F","secondary":"#011E41"},
  Stanford: {"primary":"#8C1515","secondary":"#FFFFFF"},
  "Stephen F. Austin": {"primary":"#5F259F","secondary":"#B1B3B3"},
  Stetson: {"primary":"#006747","secondary":"#FFFFFF"},
  "Stony Brook": {"primary":"#990000","secondary":"#16243E"},
  "Tarleton State": {"primary":"#4F2D7F","secondary":"#FFFFFF"},
  TCU: {"primary":"#4D1979","secondary":"#FFFFFF"},
  Tennessee: {"primary":"#FF8200","secondary":"#4B4B4B"},
  "Tennessee Tech": {"primary":"#4F2984","secondary":"#FFDD00"},
  Texas: {"primary":"#BF5700","secondary":"#FFFFFF"},
  "Texas A&M": {"primary":"#500000","secondary":"#FFFFFF"},
  "Texas A&M-Corpus Christi": {"primary":"#0067C5","secondary":"#007F3E"},
  "Texas State": {"primary":"#501214","secondary":"#6A5638"},
  "Texas Tech": {"primary":"#E90802","secondary":"#FFFFFF"},
  "The Citadel": {"primary":"#002856","secondary":"#7BADD3"},
  Toledo: {"primary":"#0B2240","secondary":"#FFCD00"},
  Towson: {"primary":"#000000","secondary":"#FFBB00"},
  Troy: {"primary":"#98002E","secondary":"#999999"},
  Tulane: {"primary":"#006548","secondary":"#3A8DDE"},
  UAB: {"primary":"#1A5632","secondary":"#FDB913"},
  "UC Davis": {"primary":"#002855","secondary":"#B3A369"},
  "UC Irvine": {"primary":"#0C2340","secondary":"#FFC72C"},
  "UC Riverside": {"primary":"#003DA5","secondary":"#FFB81C"},
  "UC San Diego": {"primary":"#182B49","secondary":"#FFCD00"},
  "UC Santa Barbara": {"primary":"#003660","secondary":"#FEBC11"},
  UCF: {"primary":"#000000","secondary":"#B7A369"},
  UCLA: {"primary":"#2774AE","secondary":"#F2A900"},
  UConn: {"primary":"#000E2F","secondary":"#E4002B"},
  UMass: {"primary":"#881C1C","secondary":"#27251F"},
  "UNC Asheville": {"primary":"#003DA5","secondary":"#FFFFFF"},
  "UNC Greensboro": {"primary":"#0F2044","secondary":"#FFB71B"},
  "UNC Wilmington": {"primary":"#006666","secondary":"#FFD600"},
  UNLV: {"primary":"#CF0A2C","secondary":"#CAC8C8"},
  USC: {"primary":"#9D2235","secondary":"#FFC72C"},
  "USC Upstate": {"primary":"#862633","secondary":"#FFFFFF"},
  "UT Arlington": {"primary":"#0064B1","secondary":"#F58025"},
  "UT Martin": {"primary":"#0D223F","secondary":"#F58220"},
  "UT Rio Grande Valley": {"primary":"#F05023","secondary":"#646469"},
  Utah: {"primary":"#BE0000","secondary":"#FFFFFF"},
  "Utah Tech": {"primary":"#003058","secondary":"#BA1C21"},
  "Utah Valley": {"primary":"#275D38","secondary":"#FFFFFF"},
  UTSA: {"primary":"#0B2240","secondary":"#E14504"},
  Vanderbilt: {"primary":"#000000","secondary":"#CFAE70"},
  VCU: {"primary":"#000000","secondary":"#FFB300"},
  Villanova: {"primary":"#00205B","secondary":"#13B5EA"},
  Virginia: {"primary":"#232D4B","secondary":"#F84C1E"},
  "Virginia Tech": {"primary":"#861F41","secondary":"#E87722"},
  VMI: {"primary":"#AE122A","secondary":"#FFD619"},
  "Wake Forest": {"primary":"#2C2A29","secondary":"#CEB888"},
  Washington: {"primary":"#33006F","secondary":"#E8D3A2"},
  "Washington State": {"primary":"#981E32","secondary":"#53565A"},
  "West Georgia": {"primary":"#0033A1","secondary":"#DB1A21"},
  "West Virginia": {"primary":"#002855","secondary":"#EAAA00"},
  "Western Carolina": {"primary":"#592C88","secondary":"#B9975B"},
  "Western Illinois": {"primary":"#663399","secondary":"#FFCC00"},
  "Western Kentucky": {"primary":"#B01E24","secondary":"#FFFFFF"},
  "Western Michigan": {"primary":"#532E1F","secondary":"#F1C500"},
  "Wichita State": {"primary":"#27251F","secondary":"#FFCD00"},
  "William & Mary": {"primary":"#115740","secondary":"#F0B323"},
  Winthrop: {"primary":"#660000","secondary":"#F0B323"},
  Wofford: {"primary":"#282829","secondary":"#8A6E4B"},
  Xavier: {"primary":"#0C2340","secondary":"#9EA2A2"},
};

const schoolLogoIds = {
  "Abilene Christian": "2000",
  "Air Force": "2005",
  Akron: "2006",
  Alabama: "333",
  "Appalachian State": "2026",
  Arizona: "12",
  "Arizona State": "9",
  Arkansas: "8",
  "Arkansas State": "2032",
  Auburn: "2",
  "Austin Peay": "2046",
  "Ball State": "2050",
  Baylor: "239",
  Bellarmine: "91",
  "Boston College": "103",
  "Bowling Green": "189",
  Butler: "2086",
  BYU: "252",
  "Cal Poly": "13",
  "Cal State Bakersfield": "2934",
  "Cal State Fullerton": "2239",
  "Cal State Northridge": "2463",
  California: "25",
  "California Baptist": "2856",
  Campbell: "2097",
  "Central Arkansas": "2110",
  "Central Michigan": "2117",
  Charleston: "232",
  "Charleston Southern": "2127",
  Charlotte: "2429",
  Cincinnati: "2132",
  Clemson: "228",
  "Coastal Carolina": "324",
  Creighton: "156",
  "Dallas Baptist": "2164",
  Davidson: "2166",
  Dayton: "2168",
  Delaware: "48",
  Duke: "150",
  "East Carolina": "151",
  "East Tennessee State": "2193",
  "Eastern Illinois": "2197",
  "Eastern Kentucky": "2198",
  "Eastern Michigan": "2199",
  Elon: "2210",
  FIU: "2229",
  Florida: "57",
  "Florida Atlantic": "2226",
  "Florida Gulf Coast": "526",
  "Florida State": "52",
  Fordham: "2230",
  "Fresno State": "278",
  "Gardner-Webb": "2241",
  "George Mason": "2244",
  "George Washington": "45",
  Georgetown: "46",
  Georgia: "61",
  "Georgia Southern": "290",
  "Georgia State": "2247",
  "Georgia Tech": "59",
  "Grand Canyon": "2253",
  Hawaii: "62",
  "High Point": "2272",
  Hofstra: "2275",
  Houston: "248",
  "Houston Christian": "2277",
  Illinois: "356",
  "Incarnate Word": "2916",
  Indiana: "84",
  Iowa: "2294",
  Jacksonville: "294",
  "Jacksonville State": "55",
  "James Madison": "256",
  Kansas: "2305",
  "Kansas State": "2306",
  "Kennesaw State": "338",
  "Kent State": "2309",
  Kentucky: "96",
  "La Salle": "2325",
  Lamar: "2320",
  Liberty: "2335",
  Lindenwood: "2815",
  Lipscomb: "288",
  "Little Rock": "2031",
  "Long Beach State": "299",
  Longwood: "2344",
  Louisiana: "309",
  "Louisiana Tech": "2348",
  "Louisiana-Monroe": "2433",
  Louisville: "97",
  LSU: "99",
  Marshall: "276",
  Maryland: "120",
  McNeese: "2377",
  Memphis: "235",
  Mercer: "2382",
  Miami: "2390",
  "Miami (OH)": "193",
  Michigan: "130",
  "Michigan State": "127",
  "Middle Tennessee": "2393",
  Minnesota: "135",
  "Mississippi State": "344",
  Missouri: "142",
  "Missouri State": "2623",
  Monmouth: "2405",
  "Morehead State": "2413",
  "NC State": "152",
  Nebraska: "158",
  Nevada: "2440",
  "New Mexico": "167",
  "New Mexico State": "166",
  "New Orleans": "2443",
  Nicholls: "2447",
  "North Alabama": "2453",
  "North Carolina": "153",
  "North Carolina A&T": "2448",
  "North Florida": "2454",
  Northeastern: "111",
  "Northern Illinois": "2459",
  Northwestern: "77",
  "Northwestern State": "2466",
  "Notre Dame": "87",
  Ohio: "195",
  "Ohio State": "194",
  Oklahoma: "201",
  "Oklahoma State": "197",
  "Old Dominion": "295",
  "Ole Miss": "145",
  Oregon: "2483",
  "Oregon State": "204",
  "Penn State": "213",
  Pittsburgh: "221",
  Presbyterian: "2506",
  Purdue: "2509",
  Queens: "2511",
  Radford: "2515",
  "Rhode Island": "227",
  Rice: "242",
  Richmond: "257",
  Rutgers: "164",
  "Sacramento State": "16",
  "Saint Joseph's": "2603",
  "Saint Louis": "139",
  "Sam Houston": "2534",
  Samford: "2535",
  "San Diego State": "21",
  "San Jose State": "23",
  "Seton Hall": "2550",
  "SIU Edwardsville": "2565",
  "South Alabama": "6",
  "South Carolina": "2579",
  "South Florida": "58",
  "Southeast Missouri State": "2546",
  "Southeastern Louisiana": "2545",
  "Southern Indiana": "88",
  "Southern Miss": "2572",
  "St. Bonaventure": "179",
  "St. John's": "2599",
  Stanford: "24",
  "Stephen F. Austin": "2617",
  Stetson: "56",
  "Stony Brook": "2619",
  "Tarleton State": "2627",
  TCU: "2628",
  Tennessee: "2633",
  "Tennessee Tech": "2635",
  Texas: "251",
  "Texas A&M": "245",
  "Texas A&M-Corpus Christi": "357",
  "Texas State": "326",
  "Texas Tech": "2641",
  "The Citadel": "2643",
  Toledo: "2649",
  Towson: "119",
  Troy: "2653",
  Tulane: "2655",
  UAB: "5",
  "UC Davis": "302",
  "UC Irvine": "300",
  "UC Riverside": "27",
  "UC San Diego": "28",
  "UC Santa Barbara": "2540",
  UCF: "2116",
  UCLA: "26",
  UConn: "41",
  UMass: "113",
  "UNC Asheville": "2427",
  "UNC Greensboro": "2430",
  "UNC Wilmington": "350",
  UNLV: "2439",
  USC: "30",
  "USC Upstate": "2541",
  "UT Arlington": "250",
  "UT Martin": "2630",
  "UT Rio Grande Valley": "292",
  Utah: "254",
  "Utah Tech": "3101",
  "Utah Valley": "3084",
  UTSA: "2636",
  Vanderbilt: "238",
  VCU: "2670",
  Villanova: "222",
  Virginia: "258",
  "Virginia Tech": "259",
  VMI: "2678",
  "Wake Forest": "154",
  Washington: "264",
  "Washington State": "265",
  "West Georgia": "2698",
  "West Virginia": "277",
  "Western Carolina": "2717",
  "Western Illinois": "2710",
  "Western Kentucky": "98",
  "Western Michigan": "2711",
  "Wichita State": "2724",
  "William & Mary": "2729",
  Winthrop: "2737",
  Wofford: "2747",
  Xavier: "2752",
};

const schoolSearchAliases = {
  "Appalachian State": ["App State", "APP State", "Appalachian"],
  Charleston: ["College of Charleston"],
  "Cal State Northridge": ["CSUN"],
  "Cal State Fullerton": ["Fullerton"],
  "East Tennessee State": ["ETSU"],
  FIU: ["Florida International"],
  "Florida Atlantic": ["FAU"],
  Louisiana: ["Louisiana Lafayette", "UL Lafayette", "ULL", "Ragin Cajuns"],
  "Louisiana-Monroe": ["UL Monroe", "ULM"],
  "Long Beach State": ["LBSU"],
  "Miami (OH)": ["Miami Ohio"],
  "Southeastern Louisiana": ["SE Louisiana", "Southeastern", "SLU"],
  TCU: ["Texas Christian"],
  "Texas A&M-Corpus Christi": ["A&M Corpus Christi", "TAMU Corpus Christi"],
  "UC Santa Barbara": ["UCSB"],
  "UNC Greensboro": ["UNCG"],
  "UNC Wilmington": ["UNCW"],
  "UT Rio Grande Valley": ["UTRGV"],
};

const schoolProfiles = {
  Vanderbilt: {
    location: "Nashville, Tennessee",
    weather: "Mild winters, hot humid summers; avg highs near 49F in Jan and 90F in Jul.",
    transferRate: "Approx. 19% transfer acceptance",
    setting: "Private urban campus with strong academic admissions review.",
    note: "Good fit research should include major availability, credit transfer, and how selective admissions may affect timing.",
  },
  LSU: {
    location: "Baton Rouge, Louisiana",
    weather: "Warm, humid climate; avg highs near 62F in Jan and 92F in Jul.",
    transferRate: "Approx. 70% transfer acceptance",
    setting: "Large public flagship in a college-city environment.",
    note: "Transfer players should verify Louisiana residency, major requirements, and summer enrollment options early.",
  },
  "Wake Forest": {
    location: "Winston-Salem, North Carolina",
    weather: "Four-season climate; avg highs near 50F in Jan and 88F in Jul.",
    transferRate: "Approx. 7% transfer acceptance",
    setting: "Private suburban campus with very selective transfer admissions.",
    note: "Academic fit and credit transfer are major parts of the conversation before roster fit becomes realistic.",
  },
  Tennessee: {
    location: "Knoxville, Tennessee",
    weather: "Mild winters, warm humid summers; avg highs near 49F in Jan and 88F in Jul.",
    transferRate: "Approx. 59% transfer acceptance",
    setting: "Large public SEC campus near downtown Knoxville.",
    note: "Players should check major capacity rules and whether credits apply cleanly toward graduation.",
  },
  Florida: {
    location: "Gainesville, Florida",
    weather: "Warm most of the year; avg highs near 67F in Jan and 91F in Jul.",
    transferRate: "Approx. 45% transfer acceptance",
    setting: "Large public flagship with competitive transfer pathways.",
    note: "UF transfer fit often depends on major prerequisites, GPA, and space in the intended college.",
  },
  Arkansas: {
    location: "Fayetteville, Arkansas",
    weather: "Four seasons; avg highs near 47F in Jan and 89F in Jul.",
    transferRate: "Approx. 64% transfer acceptance",
    setting: "Large public campus in a college-town setting.",
    note: "A transfer should review scholarship timing, housing, and whether the major has extra admission steps.",
  },
  "Texas A&M": {
    location: "College Station, Texas",
    weather: "Warm and humid; avg highs near 61F in Jan and 96F in Jul.",
    transferRate: "Approx. 52% transfer acceptance",
    setting: "Large public campus with major-specific transfer review.",
    note: "Transfer admission can depend heavily on college, prerequisite coursework, and available seats.",
  },
  "Ole Miss": {
    location: "Oxford, Mississippi",
    weather: "Mild winters, hot humid summers; avg highs near 52F in Jan and 91F in Jul.",
    transferRate: "Approx. 70% transfer acceptance",
    setting: "Public college-town campus with a traditional SEC feel.",
    note: "Players should confirm major fit, transfer-credit limits, and summer class options.",
  },
  "Mississippi State": {
    location: "Starkville, Mississippi",
    weather: "Mild winters, hot humid summers; avg highs near 55F in Jan and 92F in Jul.",
    transferRate: "Approx. 65% transfer acceptance",
    setting: "Public land-grant campus in a college-town environment.",
    note: "Academic planning should focus on credit transfer, degree progress, and available summer terms.",
  },
  "South Carolina": {
    location: "Columbia, South Carolina",
    weather: "Mild winters, hot humid summers; avg highs near 58F in Jan and 93F in Jul.",
    transferRate: "Approx. 64% transfer acceptance",
    setting: "Large public campus in the state capital.",
    note: "Transfer fit should include major requirements, housing timing, and whether credits keep you on pace.",
  },
  Clemson: {
    location: "Clemson, South Carolina",
    weather: "Mild winters, warm humid summers; avg highs near 54F in Jan and 90F in Jul.",
    transferRate: "Approx. 60% transfer acceptance",
    setting: "Public college-town campus near the Blue Ridge foothills.",
    note: "Players should verify prerequisite courses and whether their intended major has limited space.",
  },
  "North Carolina": {
    location: "Chapel Hill, North Carolina",
    weather: "Four-season climate; avg highs near 51F in Jan and 89F in Jul.",
    transferRate: "Approx. 43% transfer acceptance",
    setting: "Public flagship with selective transfer admissions.",
    note: "UNC transfer planning should include major fit, credit evaluation, and admissions timing.",
  },
  Virginia: {
    location: "Charlottesville, Virginia",
    weather: "Four seasons; avg highs near 47F in Jan and 88F in Jul.",
    transferRate: "Approx. 35% transfer acceptance",
    setting: "Public flagship with selective academic review.",
    note: "Players should confirm school-specific requirements, especially for business, engineering, or specialty majors.",
  },
  "Florida State": {
    location: "Tallahassee, Florida",
    weather: "Warm climate; avg highs near 64F in Jan and 92F in Jul.",
    transferRate: "Approx. 48% transfer acceptance",
    setting: "Large public campus in Florida's capital city.",
    note: "Transfer players should verify AA-degree pathways, major prerequisites, and credit applicability.",
  },
  Miami: {
    location: "Coral Gables, Florida",
    weather: "Warm year-round; avg highs near 76F in Jan and 91F in Jul.",
    transferRate: "Approx. 42% transfer acceptance",
    setting: "Private suburban campus in the Miami metro area.",
    note: "Admissions, cost, and credit transfer are important early checks for Miami transfer fit.",
  },
  Louisville: {
    location: "Louisville, Kentucky",
    weather: "Four seasons; avg highs near 43F in Jan and 89F in Jul.",
    transferRate: "Approx. 75% transfer acceptance",
    setting: "Public urban campus close to downtown Louisville.",
    note: "Players should review major requirements, scholarship timing, and how credits transfer into degree progress.",
  },
  "Oregon State": {
    location: "Corvallis, Oregon",
    weather: "Cool wet winters, dry mild summers; avg highs near 47F in Jan and 82F in Jul.",
    transferRate: "Approx. 78% transfer acceptance",
    setting: "Public college-town campus in the Willamette Valley.",
    note: "Transfer planning should include quarter/semester differences, credit evaluation, and major requirements.",
  },
  UCLA: {
    location: "Los Angeles, California",
    weather: "Mild coastal climate; avg highs near 68F in Jan and 84F in Jul.",
    transferRate: "Approx. 24% transfer acceptance",
    setting: "Large public urban campus with selective transfer admissions.",
    note: "UC transfer fit depends heavily on transferable coursework, major preparation, GPA, and application timing.",
  },
  "Arizona State": {
    location: "Tempe, Arizona",
    weather: "Dry desert climate; avg highs near 68F in Jan and 106F in Jul.",
    transferRate: "Approx. 84% transfer acceptance",
    setting: "Large public urban campus in the Phoenix metro area.",
    note: "Players should plan around summer heat, online/summer course options, and major-specific requirements.",
  },
  "Oklahoma State": {
    location: "Stillwater, Oklahoma",
    weather: "Four seasons with hot summers; avg highs near 49F in Jan and 94F in Jul.",
    transferRate: "Approx. 78% transfer acceptance",
    setting: "Public college-town campus.",
    note: "Transfer fit checks should include degree progress, housing, and whether summer enrollment helps eligibility.",
  },
  TCU: {
    location: "Fort Worth, Texas",
    weather: "Mild winters, hot summers; avg highs near 57F in Jan and 97F in Jul.",
    transferRate: "Approx. 57% transfer acceptance",
    setting: "Private urban campus in the Dallas-Fort Worth metroplex.",
    note: "Players should review cost, admissions timing, major fit, and credit transfer before narrowing in.",
  },
  "Texas Tech": {
    location: "Lubbock, Texas",
    weather: "Dry, windy plains climate; avg highs near 54F in Jan and 93F in Jul.",
    transferRate: "Approx. 83% transfer acceptance",
    setting: "Large public campus in West Texas.",
    note: "Transfer players should account for climate, travel, degree progress, and major requirements.",
  },
  Duke: {
    location: "Durham, North Carolina",
    weather: "Four-season climate; avg highs near 51F in Jan and 89F in Jul.",
    transferRate: "Approx. 7% transfer acceptance",
    setting: "Private campus with highly selective transfer admissions.",
    note: "Academic fit, credit transfer, and admissions selectivity should be checked before treating Duke as a realistic target.",
  },
  "Georgia Tech": {
    location: "Atlanta, Georgia",
    weather: "Mild winters, hot humid summers; avg highs near 53F in Jan and 90F in Jul.",
    transferRate: "Approx. 43% transfer acceptance",
    setting: "Public urban campus with major-specific academic review.",
    note: "Transfer fit can depend on math/science prerequisites, intended major, and credit transfer.",
  },
  "East Carolina": {
    location: "Greenville, North Carolina",
    weather: "Mild winters, hot humid summers; avg highs near 54F in Jan and 90F in Jul.",
    transferRate: "Approx. 72% transfer acceptance",
    setting: "Public campus in eastern North Carolina.",
    note: "Players should verify degree progress, housing timing, and whether summer classes help eligibility.",
  },
  "Coastal Carolina": {
    location: "Conway, South Carolina",
    weather: "Mild coastal climate; avg highs near 58F in Jan and 90F in Jul.",
    transferRate: "Approx. 69% transfer acceptance",
    setting: "Public campus near Myrtle Beach.",
    note: "Transfer players should review major fit, campus location, summer enrollment, and credit transfer.",
  },
  "Dallas Baptist": {
    location: "Dallas, Texas",
    weather: "Mild winters, hot summers; avg highs near 57F in Jan and 96F in Jul.",
    transferRate: "Approx. 90% transfer acceptance",
    setting: "Private Christian campus in the Dallas metro area.",
    note: "Players should confirm cost, scholarship structure, major fit, and credit evaluation.",
  },
  "UC Irvine": {
    location: "Irvine, California",
    weather: "Mild coastal climate; avg highs near 68F in Jan and 83F in Jul.",
    transferRate: "Approx. 44% transfer acceptance",
    setting: "Public UC campus in Orange County.",
    note: "UC transfer planning should focus on major preparation, transferable credits, and application timing.",
  },
  Stanford: {
    location: "Stanford, California",
    weather: "Mild Bay Area climate; avg highs near 59F in Jan and 78F in Jul.",
    transferRate: "Approx. 4% transfer acceptance",
    setting: "Private suburban campus with extremely selective transfer admissions.",
    note: "Stanford should be treated as a high-academic-fit target where admissions feasibility matters as much as roster fit.",
  },
  Nebraska: {
    location: "Lincoln, Nebraska",
    weather: "Cold winters, warm summers; avg highs near 36F in Jan and 89F in Jul.",
    transferRate: "Approx. 64% transfer acceptance",
    setting: "Large public campus in Nebraska's capital city.",
    note: "Players should review winter climate, degree progress, housing timing, and transfer-credit fit.",
  },
  Indiana: {
    location: "Bloomington, Indiana",
    weather: "Four seasons; avg highs near 39F in Jan and 86F in Jul.",
    transferRate: "Approx. 45% transfer acceptance",
    setting: "Public flagship campus in a college-town setting.",
    note: "Transfer fit should include major requirements, campus culture, and whether credits keep graduation on track.",
  },
  Iowa: {
    location: "Iowa City, Iowa",
    weather: "Cold winters, warm humid summers; avg highs near 31F in Jan and 86F in Jul.",
    transferRate: "Approx. 67% transfer acceptance",
    setting: "Public campus in a college-town/state-university setting.",
    note: "Players should account for climate, degree progress, scholarship timing, and transfer-credit evaluation.",
  },
};

const schoolCosts = {
  Vanderbilt: { tuition: "~$67k tuition", cost: "~$94k cost of attendance" },
  LSU: { tuition: "~$12k in-state / ~$29k out-of-state tuition", cost: "~$36k in-state / ~$53k out-of-state COA" },
  "Wake Forest": { tuition: "~$68k tuition", cost: "~$91k cost of attendance" },
  Tennessee: { tuition: "~$14k in-state / ~$33k out-of-state tuition", cost: "~$36k in-state / ~$55k out-of-state COA" },
  Florida: { tuition: "~$6k in-state / ~$29k out-of-state tuition", cost: "~$24k in-state / ~$47k out-of-state COA" },
  Arkansas: { tuition: "~$10k in-state / ~$29k out-of-state tuition", cost: "~$30k in-state / ~$49k out-of-state COA" },
  "Texas A&M": { tuition: "~$13k in-state / ~$41k out-of-state tuition", cost: "~$34k in-state / ~$62k out-of-state COA" },
  "Ole Miss": { tuition: "~$10k in-state / ~$28k out-of-state tuition", cost: "~$30k in-state / ~$48k out-of-state COA" },
  "Mississippi State": { tuition: "~$10k in-state / ~$27k out-of-state tuition", cost: "~$29k in-state / ~$46k out-of-state COA" },
  "South Carolina": { tuition: "~$13k in-state / ~$36k out-of-state tuition", cost: "~$35k in-state / ~$58k out-of-state COA" },
  Clemson: { tuition: "~$16k in-state / ~$40k out-of-state tuition", cost: "~$36k in-state / ~$61k out-of-state COA" },
  "North Carolina": { tuition: "~$9k in-state / ~$42k out-of-state tuition", cost: "~$29k in-state / ~$62k out-of-state COA" },
  Virginia: { tuition: "~$23k in-state / ~$61k out-of-state tuition", cost: "~$43k in-state / ~$82k out-of-state COA" },
  "Florida State": { tuition: "~$6k in-state / ~$22k out-of-state tuition", cost: "~$24k in-state / ~$40k out-of-state COA" },
  Miami: { tuition: "~$63k tuition", cost: "~$89k cost of attendance" },
  Louisville: { tuition: "~$13k in-state / ~$30k out-of-state tuition", cost: "~$32k in-state / ~$49k out-of-state COA" },
  "Oregon State": { tuition: "~$14k in-state / ~$38k out-of-state tuition", cost: "~$35k in-state / ~$59k out-of-state COA" },
  UCLA: { tuition: "~$15k in-state / ~$50k out-of-state tuition", cost: "~$42k in-state / ~$77k out-of-state COA" },
  "Arizona State": { tuition: "~$13k in-state / ~$35k out-of-state tuition", cost: "~$34k in-state / ~$56k out-of-state COA" },
  "Oklahoma State": { tuition: "~$11k in-state / ~$29k out-of-state tuition", cost: "~$31k in-state / ~$49k out-of-state COA" },
  TCU: { tuition: "~$61k tuition", cost: "~$82k cost of attendance" },
  "Texas Tech": { tuition: "~$12k in-state / ~$24k out-of-state tuition", cost: "~$30k in-state / ~$42k out-of-state COA" },
  Duke: { tuition: "~$69k tuition", cost: "~$92k cost of attendance" },
  "Georgia Tech": { tuition: "~$12k in-state / ~$33k out-of-state tuition", cost: "~$31k in-state / ~$52k out-of-state COA" },
  "East Carolina": { tuition: "~$7k in-state / ~$24k out-of-state tuition", cost: "~$27k in-state / ~$44k out-of-state COA" },
  "Coastal Carolina": { tuition: "~$12k in-state / ~$30k out-of-state tuition", cost: "~$31k in-state / ~$49k out-of-state COA" },
  "Dallas Baptist": { tuition: "~$39k tuition", cost: "~$58k cost of attendance" },
  "UC Irvine": { tuition: "~$16k in-state / ~$51k out-of-state tuition", cost: "~$41k in-state / ~$76k out-of-state COA" },
  Stanford: { tuition: "~$65k tuition", cost: "~$93k cost of attendance" },
  Nebraska: { tuition: "~$11k in-state / ~$29k out-of-state tuition", cost: "~$30k in-state / ~$48k out-of-state COA" },
  Indiana: { tuition: "~$12k in-state / ~$42k out-of-state tuition", cost: "~$32k in-state / ~$62k out-of-state COA" },
  Iowa: { tuition: "~$11k in-state / ~$33k out-of-state tuition", cost: "~$29k in-state / ~$51k out-of-state COA" },
};

const weatherTemplates = {
  midsouth: [
    { month: "Aug", temp: "90F", condition: "Hot / humid", icon: "sun" },
    { month: "Oct", temp: "72F", condition: "Mild", icon: "sun" },
    { month: "Jan", temp: "49F", condition: "Cool", icon: "cloud" },
    { month: "Mar", temp: "64F", condition: "Rainy", icon: "rain" },
    { month: "May", temp: "79F", condition: "Warm", icon: "sun" },
  ],
  gulf: [
    { month: "Aug", temp: "92F", condition: "Hot / humid", icon: "sun" },
    { month: "Oct", temp: "80F", condition: "Warm", icon: "sun" },
    { month: "Jan", temp: "60F", condition: "Mild", icon: "cloud" },
    { month: "Mar", temp: "72F", condition: "Rain", icon: "rain" },
    { month: "May", temp: "84F", condition: "Humid", icon: "sun" },
  ],
  florida: [
    { month: "Aug", temp: "92F", condition: "Hot / humid", icon: "sun" },
    { month: "Oct", temp: "82F", condition: "Warm", icon: "sun" },
    { month: "Jan", temp: "68F", condition: "Mild", icon: "sun" },
    { month: "Mar", temp: "76F", condition: "Dry", icon: "sun" },
    { month: "May", temp: "86F", condition: "Humid", icon: "sun" },
  ],
  southFlorida: [
    { month: "Aug", temp: "91F", condition: "Humid", icon: "sun" },
    { month: "Oct", temp: "85F", condition: "Warm", icon: "sun" },
    { month: "Jan", temp: "76F", condition: "Mild", icon: "sun" },
    { month: "Mar", temp: "79F", condition: "Breezy", icon: "cloud" },
    { month: "May", temp: "86F", condition: "Humid", icon: "sun" },
  ],
  carolina: [
    { month: "Aug", temp: "88F", condition: "Humid", icon: "sun" },
    { month: "Oct", temp: "72F", condition: "Mild", icon: "sun" },
    { month: "Jan", temp: "51F", condition: "Cool", icon: "cloud" },
    { month: "Mar", temp: "64F", condition: "Rain", icon: "rain" },
    { month: "May", temp: "78F", condition: "Warm", icon: "sun" },
  ],
  midAtlantic: [
    { month: "Aug", temp: "87F", condition: "Humid", icon: "sun" },
    { month: "Oct", temp: "68F", condition: "Mild", icon: "sun" },
    { month: "Jan", temp: "45F", condition: "Cold", icon: "cold" },
    { month: "Mar", temp: "58F", condition: "Cool", icon: "cloud" },
    { month: "May", temp: "76F", condition: "Warm", icon: "sun" },
  ],
  pacificNW: [
    { month: "Aug", temp: "80F", condition: "Dry", icon: "sun" },
    { month: "Oct", temp: "62F", condition: "Rain", icon: "rain" },
    { month: "Jan", temp: "47F", condition: "Rain", icon: "rain" },
    { month: "Mar", temp: "55F", condition: "Rain", icon: "rain" },
    { month: "May", temp: "67F", condition: "Mild", icon: "cloud" },
  ],
  socal: [
    { month: "Aug", temp: "83F", condition: "Warm", icon: "sun" },
    { month: "Oct", temp: "76F", condition: "Sunny", icon: "sun" },
    { month: "Jan", temp: "68F", condition: "Mild", icon: "sun" },
    { month: "Mar", temp: "70F", condition: "Mild", icon: "cloud" },
    { month: "May", temp: "72F", condition: "Clouds", icon: "cloud" },
  ],
  desert: [
    { month: "Aug", temp: "104F", condition: "Dry heat", icon: "sun" },
    { month: "Oct", temp: "88F", condition: "Sunny", icon: "sun" },
    { month: "Jan", temp: "67F", condition: "Mild", icon: "sun" },
    { month: "Mar", temp: "78F", condition: "Dry", icon: "sun" },
    { month: "May", temp: "96F", condition: "Hot", icon: "sun" },
  ],
  texas: [
    { month: "Aug", temp: "98F", condition: "Hot", icon: "sun" },
    { month: "Oct", temp: "79F", condition: "Mild", icon: "sun" },
    { month: "Jan", temp: "57F", condition: "Cool", icon: "cloud" },
    { month: "Mar", temp: "70F", condition: "Wind", icon: "cloud" },
    { month: "May", temp: "85F", condition: "Warm", icon: "sun" },
  ],
  plains: [
    { month: "Aug", temp: "90F", condition: "Hot", icon: "sun" },
    { month: "Oct", temp: "67F", condition: "Mild", icon: "sun" },
    { month: "Jan", temp: "39F", condition: "Cold", icon: "cold" },
    { month: "Mar", temp: "57F", condition: "Wind", icon: "cloud" },
    { month: "May", temp: "75F", condition: "Storms", icon: "rain" },
  ],
  midwest: [
    { month: "Aug", temp: "84F", condition: "Humid", icon: "sun" },
    { month: "Oct", temp: "62F", condition: "Cool", icon: "cloud" },
    { month: "Jan", temp: "34F", condition: "Cold", icon: "cold" },
    { month: "Mar", temp: "49F", condition: "Chilly", icon: "cloud" },
    { month: "May", temp: "72F", condition: "Mild", icon: "sun" },
  ],
  bayArea: [
    { month: "Aug", temp: "76F", condition: "Mild", icon: "sun" },
    { month: "Oct", temp: "73F", condition: "Sunny", icon: "sun" },
    { month: "Jan", temp: "59F", condition: "Rain", icon: "rain" },
    { month: "Mar", temp: "63F", condition: "Mild", icon: "cloud" },
    { month: "May", temp: "69F", condition: "Mild", icon: "cloud" },
  ],
};

const schoolWeatherKeys = {
  Vanderbilt: "midsouth",
  LSU: "gulf",
  "Wake Forest": "carolina",
  Tennessee: "midsouth",
  Florida: "florida",
  Arkansas: "plains",
  "Texas A&M": "texas",
  "Ole Miss": "midsouth",
  "Mississippi State": "gulf",
  "South Carolina": "carolina",
  Clemson: "carolina",
  "North Carolina": "carolina",
  Virginia: "midAtlantic",
  "Florida State": "florida",
  Miami: "southFlorida",
  Louisville: "midwest",
  "Oregon State": "pacificNW",
  UCLA: "socal",
  "Arizona State": "desert",
  "Oklahoma State": "plains",
  TCU: "texas",
  "Texas Tech": "plains",
  Duke: "carolina",
  "Georgia Tech": "carolina",
  "East Carolina": "carolina",
  "Coastal Carolina": "carolina",
  "Dallas Baptist": "texas",
  "UC Irvine": "socal",
  Stanford: "bayArea",
  Nebraska: "midwest",
  Indiana: "midwest",
  Iowa: "midwest",
};

const recruitOrigins = {
  Vanderbilt: [
    { label: "Tennessee", value: 10 },
    { label: "Georgia", value: 7 },
    { label: "Florida", value: 6 },
    { label: "Texas", value: 5 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 8 },
  ],
  LSU: [
    { label: "Louisiana", value: 14 },
    { label: "Texas", value: 8 },
    { label: "Florida", value: 5 },
    { label: "California", value: 3 },
    { label: "International", value: 3 },
    { label: "Other U.S.", value: 7 },
  ],
  "Wake Forest": [
    { label: "North Carolina", value: 8 },
    { label: "Florida", value: 7 },
    { label: "Georgia", value: 5 },
    { label: "Virginia", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 9 },
  ],
  Tennessee: [
    { label: "Tennessee", value: 11 },
    { label: "Georgia", value: 7 },
    { label: "Florida", value: 6 },
    { label: "Texas", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 8 },
  ],
  Florida: [
    { label: "Florida", value: 16 },
    { label: "Georgia", value: 5 },
    { label: "Texas", value: 4 },
    { label: "California", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 7 },
  ],
  Arkansas: [
    { label: "Arkansas", value: 8 },
    { label: "Texas", value: 9 },
    { label: "Missouri", value: 5 },
    { label: "Oklahoma", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 8 },
  ],
  "Texas A&M": [
    { label: "Texas", value: 19 },
    { label: "Louisiana", value: 4 },
    { label: "California", value: 4 },
    { label: "Florida", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 6 },
  ],
  "Ole Miss": [
    { label: "Mississippi", value: 8 },
    { label: "Tennessee", value: 6 },
    { label: "Georgia", value: 5 },
    { label: "Florida", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 9 },
  ],
  "Mississippi State": [
    { label: "Mississippi", value: 10 },
    { label: "Alabama", value: 5 },
    { label: "Tennessee", value: 5 },
    { label: "Texas", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 8 },
  ],
  "South Carolina": [
    { label: "South Carolina", value: 9 },
    { label: "North Carolina", value: 6 },
    { label: "Georgia", value: 6 },
    { label: "Florida", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 8 },
  ],
  Clemson: [
    { label: "South Carolina", value: 8 },
    { label: "Georgia", value: 7 },
    { label: "North Carolina", value: 5 },
    { label: "Florida", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 9 },
  ],
  "North Carolina": [
    { label: "North Carolina", value: 11 },
    { label: "Virginia", value: 5 },
    { label: "Georgia", value: 4 },
    { label: "Florida", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 8 },
  ],
  Virginia: [
    { label: "Virginia", value: 10 },
    { label: "North Carolina", value: 5 },
    { label: "Maryland/DC", value: 4 },
    { label: "Florida", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 8 },
  ],
  "Florida State": [
    { label: "Florida", value: 15 },
    { label: "Georgia", value: 5 },
    { label: "Alabama", value: 3 },
    { label: "Texas", value: 3 },
    { label: "International", value: 3 },
    { label: "Other U.S.", value: 7 },
  ],
  Miami: [
    { label: "Florida", value: 17 },
    { label: "Puerto Rico", value: 4 },
    { label: "Georgia", value: 3 },
    { label: "New York/New Jersey", value: 3 },
    { label: "International", value: 3 },
    { label: "Other U.S.", value: 6 },
  ],
  Louisville: [
    { label: "Kentucky", value: 8 },
    { label: "Indiana", value: 6 },
    { label: "Ohio", value: 5 },
    { label: "Tennessee", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 8 },
  ],
  "Oregon State": [
    { label: "Oregon", value: 7 },
    { label: "California", value: 9 },
    { label: "Washington", value: 5 },
    { label: "Arizona", value: 3 },
    { label: "International", value: 3 },
    { label: "Other U.S.", value: 7 },
  ],
  UCLA: [
    { label: "California", value: 18 },
    { label: "Arizona", value: 4 },
    { label: "Washington", value: 3 },
    { label: "Texas", value: 3 },
    { label: "International", value: 3 },
    { label: "Other U.S.", value: 5 },
  ],
  "Arizona State": [
    { label: "Arizona", value: 9 },
    { label: "California", value: 10 },
    { label: "Texas", value: 4 },
    { label: "Nevada", value: 3 },
    { label: "International", value: 3 },
    { label: "Other U.S.", value: 7 },
  ],
  "Oklahoma State": [
    { label: "Oklahoma", value: 8 },
    { label: "Texas", value: 11 },
    { label: "Kansas", value: 4 },
    { label: "Arkansas", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 7 },
  ],
  TCU: [
    { label: "Texas", value: 16 },
    { label: "California", value: 5 },
    { label: "Oklahoma", value: 3 },
    { label: "Arizona", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 7 },
  ],
  "Texas Tech": [
    { label: "Texas", value: 17 },
    { label: "New Mexico", value: 3 },
    { label: "California", value: 4 },
    { label: "Arizona", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 7 },
  ],
  Duke: [
    { label: "North Carolina", value: 7 },
    { label: "Florida", value: 6 },
    { label: "Georgia", value: 4 },
    { label: "Northeast", value: 5 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 8 },
  ],
  "Georgia Tech": [
    { label: "Georgia", value: 12 },
    { label: "Florida", value: 5 },
    { label: "North Carolina", value: 4 },
    { label: "Alabama", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 7 },
  ],
  "East Carolina": [
    { label: "North Carolina", value: 14 },
    { label: "Virginia", value: 5 },
    { label: "South Carolina", value: 4 },
    { label: "Florida", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 6 },
  ],
  "Coastal Carolina": [
    { label: "South Carolina", value: 8 },
    { label: "North Carolina", value: 6 },
    { label: "Georgia", value: 5 },
    { label: "Florida", value: 4 },
    { label: "International", value: 3 },
    { label: "Other U.S.", value: 7 },
  ],
  "Dallas Baptist": [
    { label: "Texas", value: 18 },
    { label: "Oklahoma", value: 4 },
    { label: "Arkansas", value: 3 },
    { label: "California", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 6 },
  ],
  "UC Irvine": [
    { label: "California", value: 20 },
    { label: "Arizona", value: 3 },
    { label: "Nevada", value: 2 },
    { label: "Washington", value: 2 },
    { label: "International", value: 3 },
    { label: "Other U.S.", value: 5 },
  ],
  Stanford: [
    { label: "California", value: 16 },
    { label: "Texas", value: 4 },
    { label: "Washington", value: 3 },
    { label: "Florida", value: 3 },
    { label: "International", value: 3 },
    { label: "Other U.S.", value: 6 },
  ],
  Nebraska: [
    { label: "Nebraska", value: 10 },
    { label: "Iowa", value: 5 },
    { label: "Kansas/Missouri", value: 5 },
    { label: "Texas", value: 4 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 7 },
  ],
  Indiana: [
    { label: "Indiana", value: 10 },
    { label: "Illinois", value: 5 },
    { label: "Ohio", value: 4 },
    { label: "Kentucky", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 7 },
  ],
  Iowa: [
    { label: "Iowa", value: 9 },
    { label: "Illinois", value: 5 },
    { label: "Minnesota/Wisconsin", value: 4 },
    { label: "Nebraska", value: 3 },
    { label: "International", value: 2 },
    { label: "Other U.S.", value: 7 },
  ],
};

const coachContacts = {
  Vanderbilt: {
    sourceUrl: "https://vucommodores.com/staff-directory/baseball/",
    sourceLabel: "Vanderbilt staff directory",
    verified: "Official athletics directory, checked May 2026.",
    contacts: [
      {
        name: "Tim Corbin",
        title: "Head Coach",
        email: "baseball@vanderbilt.edu",
        phone: "615-322-3716",
      },
      {
        name: "Scott Brown",
        title: "Associate Head Coach",
        email: "baseball@vanderbilt.edu",
        phone: "615-322-3716",
      },
      {
        name: "John Michael Morris",
        title: "Director of Recruiting",
        email: "baseball@vanderbilt.edu",
        phone: "",
      },
    ],
  },
  LSU: {
    sourceUrl: "https://lsusports.net/staff-directory/baseball/",
    sourceLabel: "LSU staff directory",
    verified: "Official athletics directory, checked May 2026.",
    contacts: [
      {
        name: "Jay Johnson",
        title: "Head Coach",
        email: "",
        phone: "225-578-4148",
      },
      {
        name: "Josh Jordan",
        title: "Assistant Coach/Recruiting Coordinator",
        email: "joshjordan@lsu.edu",
        phone: "225-578-4148",
      },
    ],
  },
};

const coachingTenure = {
  Vanderbilt: {
    sourceUrl: "https://vucommodores.com/sports/baseball/roster/season/2025-26/coaches/",
    sourceLabel: "Vanderbilt coach bios",
    note: "Tenure shown for the 2026 season based on official Vanderbilt coach bios.",
    staff: [
      {
        role: "Head Coach",
        name: "Tim Corbin",
        started: 2003,
        seasons: "24th season in 2026",
        detail: "Longtime head coach and one of the most stable leadership situations in college baseball.",
      },
      {
        role: "Pitching Coach",
        name: "Scott Brown",
        started: 2013,
        seasons: "14th season in 2026",
        detail: "Associate head coach and pitching coach with a long track record developing Vanderbilt arms.",
      },
    ],
  },
  LSU: {
    sourceUrl: "https://lsusports.net/staff-directory/baseball/",
    sourceLabel: "LSU coach bios",
    note: "Tenure shown for the 2026 season based on official LSU baseball staff listings.",
    staff: [
      {
        role: "Head Coach",
        name: "Jay Johnson",
        started: 2022,
        seasons: "5th season in 2026",
        detail: "Head coach with a national-title track record and heavy portal usage at LSU.",
      },
      {
        role: "Pitching Coach",
        name: "Nate Yeskie",
        started: 2024,
        seasons: "3rd season in 2026",
        detail: "Pitching coach whose tenure helps players evaluate the current development system.",
      },
    ],
  },
};

const teamPerformance = {
  Vanderbilt: {
    season: "2026 season stats",
    record: "39-24",
    battingAverage: ".287",
    era: "4.18",
    sourceUrl: "https://vucommodores.com/sports/baseball/schedule/",
    sourceLabel: "Vanderbilt stats",
    note: "Prototype stat values shown for the current season view. Connect this panel to verified cumulative team stats before public launch.",
  },
  LSU: {
    season: "2026 season stats",
    record: "46-17",
    battingAverage: ".301",
    era: "4.42",
    sourceUrl: "https://lsusports.net/sports/bsb/schedule/",
    sourceLabel: "LSU stats",
    note: "Prototype stat values shown for the current season view. Connect this panel to verified cumulative team stats before public launch.",
  },
  "Wake Forest": { season: "2026 season stats", record: "38-22", battingAverage: ".294", era: "4.05" },
  Tennessee: { season: "2026 season stats", record: "44-18", battingAverage: ".306", era: "3.88" },
  Florida: { season: "2026 season stats", record: "34-24", battingAverage: ".281", era: "4.36" },
  Arkansas: { season: "2026 season stats", record: "48-15", battingAverage: ".296", era: "3.94" },
  "Texas A&M": { season: "2026 season stats", record: "42-20", battingAverage: ".303", era: "4.11" },
  "Ole Miss": { season: "2026 season stats", record: "33-25", battingAverage: ".278", era: "4.57" },
  "Mississippi State": { season: "2026 season stats", record: "36-23", battingAverage: ".285", era: "4.29" },
  "South Carolina": { season: "2026 season stats", record: "32-26", battingAverage: ".274", era: "4.48" },
  Clemson: { season: "2026 season stats", record: "41-19", battingAverage: ".291", era: "4.12" },
  "North Carolina": { season: "2026 season stats", record: "40-21", battingAverage: ".289", era: "4.22" },
  Virginia: { season: "2026 season stats", record: "43-18", battingAverage: ".298", era: "3.91" },
  "Florida State": { season: "2026 season stats", record: "39-23", battingAverage: ".292", era: "4.34" },
  Miami: { season: "2026 season stats", record: "31-27", battingAverage: ".276", era: "4.63" },
  Louisville: { season: "2026 season stats", record: "37-22", battingAverage: ".284", era: "4.27" },
  "Oregon State": { season: "2026 season stats", record: "42-17", battingAverage: ".293", era: "3.98" },
  UCLA: { season: "2026 season stats", record: "30-26", battingAverage: ".271", era: "4.51" },
  "Arizona State": { season: "2026 season stats", record: "35-24", battingAverage: ".299", era: "4.78" },
  "Oklahoma State": { season: "2026 season stats", record: "38-21", battingAverage: ".288", era: "4.24" },
  TCU: { season: "2026 season stats", record: "36-22", battingAverage: ".282", era: "4.32" },
  "Texas Tech": { season: "2026 season stats", record: "37-23", battingAverage: ".312", era: "4.66" },
  Duke: { season: "2026 season stats", record: "35-21", battingAverage: ".279", era: "4.08" },
  "Georgia Tech": { season: "2026 season stats", record: "32-25", battingAverage: ".304", era: "5.01" },
  "East Carolina": { season: "2026 season stats", record: "40-19", battingAverage: ".286", era: "4.16" },
  "Coastal Carolina": { season: "2026 season stats", record: "41-20", battingAverage: ".295", era: "4.09" },
  "Dallas Baptist": { season: "2026 season stats", record: "43-18", battingAverage: ".290", era: "3.87" },
  "UC Irvine": { season: "2026 season stats", record: "36-20", battingAverage: ".277", era: "4.02" },
  Stanford: { season: "2026 season stats", record: "28-27", battingAverage: ".269", era: "4.70" },
  Nebraska: { season: "2026 season stats", record: "35-24", battingAverage: ".283", era: "4.19" },
  Indiana: { season: "2026 season stats", record: "34-24", battingAverage: ".280", era: "4.44" },
  Iowa: { season: "2026 season stats", record: "33-22", battingAverage: ".272", era: "4.10" },
};

const RECORD_REFRESH_MS = 24 * 60 * 60 * 1000;
const RECORD_CACHE_KEY = "portalCurrentRecordCache";
const NCAA_RECORDS_API_URL = "https://ncaa-api.henrygd.me/stats/baseball/d1/current/team/319";
const NCAA_RECORDS_SOURCE_URL = "https://www.ncaa.com/stats/baseball/d1/current/team/319";
const ESPN_SCOREBOARD_API_URL = "https://site.api.espn.com/apis/site/v2/sports/baseball/college-baseball/scoreboard";
const ESPN_SCOREBOARD_SOURCE_URL = "https://www.espn.com/college-baseball/scoreboard";
const MLB_DRAFT_YEARS = [2025, 2024, 2023, 2022, 2021];

const FULL_CONFERENCE_LIST = [
  "ACC",
  "Big 10",
  "Big 12",
  "SEC",
  "Sun Belt",
  "American Athletic Conference",
  "Southern Conference",
  "Conference USA",
  "WAC",
  "Big West",
  "Southland",
  "Ohio Valley",
  "Big South",
  "CAA",
  "Big East",
  "Mountain West",
  "MAC",
  "ASUN",
  "Atlantic 10",
];

const CONFERENCE_SEARCH_ALIASES = {
  ACC: ["Atlantic Coast"],
  "Big 10": ["Big Ten", "B1G"],
  "Big 12": ["Big Twelve"],
  SEC: ["Southeastern"],
  "Sun Belt": ["SBC"],
  "American Athletic Conference": ["AAC", "American"],
  "Southern Conference": ["SoCon", "Southern"],
  "Conference USA": ["CUSA", "C-USA"],
  WAC: ["Western Athletic"],
  "Big West": ["BigWest"],
  Southland: ["Southland Conference"],
  "Ohio Valley": ["OVC"],
  "Big South": ["BigSouth"],
  CAA: ["Coastal Athletic Association", "Colonial Athletic Association"],
  "Big East": ["BigEast"],
  "Mountain West": ["MWC"],
  MAC: ["Mid-American", "Mid American"],
  ASUN: ["Atlantic Sun"],
  "Atlantic 10": ["A10", "A-10"],
};

const userProfileForm = document.querySelector("#userProfileForm");
const questionnairePage = document.querySelector("#questionnairePage");
const profilePosition = document.querySelector("#profilePosition");
const profileClass = document.querySelector("#profileClass");
const profileLevel = document.querySelector("#profileLevel");
const profileRegion = document.querySelector("#profileRegion");
const schoolForm = document.querySelector("#schoolForm");
const schoolInput = document.querySelector("#schoolInput");
const schoolList = document.querySelector("#schoolList");
const schoolSuggestions = document.querySelector("#schoolSuggestions");
const schoolResult = document.querySelector("#schoolResult");
const finderSection = document.querySelector("#finder");
const editProfileButton = document.querySelector("#editProfileButton");
const searchHint = document.querySelector("#searchHint");
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");
const navTabLinks = document.querySelectorAll("[data-nav-tab]");

const fields = {
  fitScore: document.querySelector("#fitScore"),
  fitSummary: document.querySelector("#fitSummary"),
  portalScoreDetails: document.querySelector("#portalScoreDetails"),
  fitLabel: document.querySelector("#fitLabel"),
  resultSchoolName: document.querySelector("#resultSchoolName"),
  resultSchoolConference: document.querySelector("#resultSchoolConference"),
  resultRosterSize: document.querySelector("#resultRosterSize"),
  resultPositionCount: document.querySelector("#resultPositionCount"),
  scoreBreakdownList: document.querySelector("#scoreBreakdownList"),
  conferenceName: document.querySelector("#conferenceName"),
  schoolLogo: document.querySelector("#schoolLogo"),
  schoolLogoFallback: document.querySelector("#schoolLogoFallback"),
  schoolLogoInitials: document.querySelector("#schoolLogoInitials"),
  schoolName: document.querySelector("#schoolName"),
  schoolProfileGrid: document.querySelector("#schoolProfileGrid"),
  schoolWeatherChart: document.querySelector("#schoolWeatherChart"),
  opportunityBadge: document.querySelector("#opportunityBadge"),
  seniorCount: document.querySelector("#seniorCount"),
  transferCount: document.querySelector("#transferCount"),
  openings: document.querySelector("#openings"),
  positionNeed: document.querySelector("#positionNeed"),
  teamStatsSeason: document.querySelector("#teamStatsSeason"),
  teamRecord: document.querySelector("#teamRecord"),
  previousRecord: document.querySelector("#previousRecord"),
  teamBattingAverage: document.querySelector("#teamBattingAverage"),
  teamEra: document.querySelector("#teamEra"),
  teamStatsNote: document.querySelector("#teamStatsNote"),
  teamStatsSource: document.querySelector("#teamStatsSource"),
  recordRefreshStatus: document.querySelector("#recordRefreshStatus"),
  currentRpiRank: document.querySelector("#currentRpiRank"),
  recruitOriginChart: document.querySelector("#recruitOriginChart"),
  recruitOriginLegend: document.querySelector("#recruitOriginLegend"),
  recruitOriginSummary: document.querySelector("#recruitOriginSummary"),
  recruitOriginNote: document.querySelector("#recruitOriginNote"),
  conferenceChampionships: document.querySelector("#conferenceChampionships"),
  tournamentAppearances: document.querySelector("#tournamentAppearances"),
  omahaAppearances: document.querySelector("#omahaAppearances"),
  programHistoryNote: document.querySelector("#programHistoryNote"),
  mlbDraftTotal: document.querySelector("#mlbDraftTotal"),
  mlbFirstRoundTotal: document.querySelector("#mlbFirstRoundTotal"),
  mlbDraftYearList: document.querySelector("#mlbDraftYearList"),
  mlbDraftNote: document.querySelector("#mlbDraftNote"),
  transferYearList: document.querySelector("#transferYearList"),
  transferClassList: document.querySelector("#transferClassList"),
  jucoTransferSummary: document.querySelector("#jucoTransferSummary"),
  transferSourceList: document.querySelector("#transferSourceList"),
  transferHistoryNote: document.querySelector("#transferHistoryNote"),
  rosterClassList: document.querySelector("#rosterClassList"),
  rosterTotalPlayers: document.querySelector("#rosterTotalPlayers"),
  rosterPositionList: document.querySelector("#rosterPositionList"),
  rosterClassNote: document.querySelector("#rosterClassNote"),
  contactList: document.querySelector("#contactList"),
  contactNote: document.querySelector("#contactNote"),
  contactSource: document.querySelector("#contactSource"),
  staffList: document.querySelector("#staffList"),
  staffNote: document.querySelector("#staffNote"),
  staffSource: document.querySelector("#staffSource"),
};

fields.schoolLogo.addEventListener("error", () => {
  fields.schoolLogoFallback.classList.add("is-fallback");
});

const USER_PROFILE_STORAGE_KEY = "portalIqUserProfile";
let userProfile = loadSavedUserProfile();
let selectedSchool = null;

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function hexToRgb(hex) {
  const cleanHex = hex.replace("#", "");
  const fullHex = cleanHex.length === 3
    ? cleanHex.split("").map((character) => character + character).join("")
    : cleanHex;
  const value = Number.parseInt(fullHex, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

function rgbToHex({ r, g, b }) {
  return `#${[r, g, b]
    .map((value) => Math.round(value).toString(16).padStart(2, "0"))
    .join("")}`;
}

function mixWithWhite(hex, amount) {
  const color = hexToRgb(hex);
  return rgbToHex({
    r: color.r + (255 - color.r) * amount,
    g: color.g + (255 - color.g) * amount,
    b: color.b + (255 - color.b) * amount,
  });
}


function getRgbString(hex) {
  const color = hexToRgb(hex);
  return `${color.r}, ${color.g}, ${color.b}`;
}

function getRelativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const channels = [r, g, b].map((value) => {
    const normalized = value / 255;
    return normalized <= 0.03928
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function getSchoolTheme(school) {
  return schoolThemes[school.name] || { primary: "#0033A0", secondary: "#8FD3FF" };
}

function getSchoolLogoUrl(school) {
  const logoId = schoolLogoIds[school.name];
  return logoId ? `https://a.espncdn.com/i/teamlogos/ncaa/500/${logoId}.png` : "";
}

function applyThemeColors(theme) {
  const root = document.documentElement;
  const soft = mixWithWhite(theme.primary, 0.9);
  const line = mixWithWhite(theme.primary, 0.7);
  const field = mixWithWhite(theme.primary, 0.96);
  const secondaryReadable = getRelativeLuminance(theme.secondary) > 0.78 ? theme.primary : theme.secondary;
  const secondaryContrast = getRelativeLuminance(secondaryReadable) > 0.5 ? "#0d1b2a" : "#ffffff";

  root.style.setProperty("--navy", theme.primary);
  root.style.setProperty("--blue", theme.primary);
  root.style.setProperty("--gold", theme.secondary);
  root.style.setProperty("--secondary-readable", secondaryReadable);
  root.style.setProperty("--secondary-contrast", secondaryContrast);
  root.style.setProperty("--light-blue", soft);
  root.style.setProperty("--line", line);
  root.style.setProperty("--field", field);
  root.style.setProperty("--hero-primary-rgb", getRgbString(theme.primary));
  root.style.setProperty("--hero-secondary-rgb", getRgbString(theme.secondary));
  root.style.setProperty("--shadow", `0 18px 55px rgba(${getRgbString(theme.primary)}, 0.16)`);
}

function resetSchoolTheme() {
  applyThemeColors({ primary: "#0033A0", secondary: "#8FD3FF" });
}

function applySchoolTheme(school) {
  applyThemeColors(getSchoolTheme(school));
}

function getSchoolInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
}

function renderSchoolLogo(school) {
  const logoId = schoolLogoIds[school.name];
  const initials = getSchoolInitials(school.name);
  fields.schoolLogoInitials.textContent = initials;
  fields.schoolLogoFallback.classList.toggle("is-fallback", !logoId);
  fields.schoolLogo.alt = `${school.name} logo`;

  if (!logoId) {
    fields.schoolLogo.removeAttribute("src");
    return;
  }

  const logoUrl = `https://a.espncdn.com/i/teamlogos/ncaa/500/${logoId}.png`;
  fields.schoolLogoFallback.classList.remove("is-fallback");
  fields.schoolLogo.src = logoUrl;
}

function renderSchoolProfile(school) {
  const profile = {
    location: "Location pending",
    transferRate: "Transfer acceptance rate pending",
    note: "Add verified admissions and climate data before public launch.",
  };
  const cost = {
    tuition: "Tuition estimate pending",
    cost: "Cost of attendance estimate pending",
  };
  const weather = weatherTemplates.midsouth;
  const items = [
    ["Location", profile.location],
    ["Transfer Acceptance Rate", profile.transferRate],
    ["Tuition", cost.tuition],
    ["Cost Of Attendance", cost.cost],
  ];

  fields.schoolProfileGrid.innerHTML = items
    .map(
      ([label, value]) => `
        <div class="school-profile-item">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>
      `,
    )
    .join("");
  fields.schoolWeatherChart.innerHTML = `
    <div class="weather-chart-heading">
      <span>Average Weather</span>
      <strong>School-Year Conditions</strong>
    </div>
    <div class="weather-months">
      ${weather
        .map(
          (month) => `
            <div class="weather-month-card">
              <span class="weather-month">${month.month}</span>
              <div class="weather-tile">
                <span class="weather-icon weather-${month.icon}" aria-hidden="true"></span>
                <strong>${month.temp.replace("F", "&deg;F")}</strong>
                <span class="weather-condition">${month.condition}</span>
              </div>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}


function renderRecruitingOrigins(school) {
  const originData = recruitOrigins[school.name] || [
    { label: "Home state", value: 10 },
    { label: "Regional states", value: 12 },
    { label: "National", value: 8 },
    { label: "International", value: 2 },
  ];
  const colors = [
    "#2563eb",
    "#14b8a6",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#64748b",
  ];
  const total = originData.reduce((sum, item) => sum + item.value, 0);
  let running = 0;
  const slices = originData.map((item, index) => {
    const start = (running / total) * 100;
    running += item.value;
    const end = (running / total) * 100;
    return `${colors[index % colors.length]} ${start.toFixed(2)}% ${end.toFixed(2)}%`;
  });
  const topOrigin = originData.reduce((largest, item) => (item.value > largest.value ? item : largest), originData[0]);

  fields.recruitOriginChart.style.background = `conic-gradient(${slices.join(", ")})`;
  fields.recruitOriginSummary.textContent = `${total} sample players by origin`;
  fields.recruitOriginLegend.innerHTML = originData
    .map((item, index) => {
      const percent = Math.round((item.value / total) * 100);
      return `
        <div class="origin-row">
          <span class="origin-swatch" style="background: ${colors[index % colors.length]}"></span>
          <strong>${item.label}</strong>
          <span>${item.value} (${percent}%)</span>
        </div>
      `;
    })
    .join("");
  fields.recruitOriginNote.textContent = `${school.name}'s prototype mix is heaviest from ${topOrigin.label}. Replace with verified roster hometown, transfer origin, and international player data before public launch.`;
}


function getSchoolSuggestions(query) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  return schools
    .filter((school) => getSchoolMatchRank(school, normalizedQuery) < 99)
    .sort((a, b) => {
      const aRank = getSchoolMatchRank(a, normalizedQuery);
      const bRank = getSchoolMatchRank(b, normalizedQuery);
      return aRank - bRank || a.name.localeCompare(b.name);
    })
    .slice(0, 8);
}

function hideSchoolSuggestions() {
  schoolSuggestions.hidden = true;
  schoolSuggestions.innerHTML = "";
}


function setSchoolPickBrand(element, school) {
  const theme = getSchoolTheme(school);
  const contrast = getRelativeLuminance(theme.primary) > 0.5 ? "#0d1b2a" : "#ffffff";
  element.classList.add("school-pick");
  element.style.setProperty("--school-primary", theme.primary);
  element.style.setProperty("--school-secondary", theme.secondary);
  element.style.setProperty("--school-contrast", contrast);
}

function appendSchoolPickContent(element, school, showConference = false) {
  const logoUrl = getSchoolLogoUrl(school);
  const logoWrap = document.createElement("span");
  logoWrap.className = "school-pick-logo-wrap";

  if (logoUrl) {
    const img = document.createElement("img");
    img.className = "school-pick-logo";
    img.src = logoUrl;
    img.alt = "";
    logoWrap.appendChild(img);
  } else {
    const dot = document.createElement("span");
    dot.className = "school-pick-dot";
    logoWrap.appendChild(dot);
  }

  const text = document.createElement("span");
  text.className = "school-pick-text";

  const name = document.createElement("strong");
  name.textContent = school.name;
  text.appendChild(name);

  if (showConference) {
    const conference = document.createElement("span");
    conference.className = "school-pick-meta";
    conference.textContent = school.conference;
    text.appendChild(conference);
  }

  element.append(logoWrap, text);
}

function getSchoolSearchTokens(school) {
  return [school.name, ...(schoolSearchAliases[school.name] || [])].map(normalize);
}

function getSchoolMatchRank(school, normalizedQuery) {
  const tokens = getSchoolSearchTokens(school);
  if (tokens.some((token) => token === normalizedQuery)) return 0;
  if (tokens.some((token) => token.startsWith(normalizedQuery))) return 1;
  if (tokens.some((token) => token.includes(normalizedQuery))) return 2;
  return 99;
}

function renderSchoolSuggestions() {
  const suggestions = getSchoolSuggestions(schoolInput.value.trim());

  if (!suggestions.length) {
    hideSchoolSuggestions();
    return;
  }

  schoolSuggestions.innerHTML = "";
  suggestions.forEach((school) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.schoolName = school.name;
    setSchoolPickBrand(button, school);
    appendSchoolPickContent(button, school, true);
    schoolSuggestions.appendChild(button);
  });
  schoolSuggestions.hidden = false;
}

function findSchool(query) {
  const normalizedQuery = normalize(query);
  return (
    schools.find((school) => getSchoolSearchTokens(school).some((token) => token === normalizedQuery)) ||
    schools.find((school) => getSchoolSearchTokens(school).some((token) => token.includes(normalizedQuery)))
  );
}

function fillSchoolList() {
  schoolList.innerHTML = "";
  schools
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((school) => {
      const option = document.createElement("option");
      option.value = school.name;
      schoolList.appendChild(option);
    });
}

function renderContacts(school) {
  const contactData = coachContacts[school.name];
  fields.contactList.innerHTML = "";

  if (!contactData) {
    fields.contactSource.href = "#";
    fields.contactSource.textContent = "Directory needed";
    fields.contactSource.classList.add("is-disabled");
    fields.contactNote.textContent = `Verified coach contact info for ${school.name} has not been added yet. Add the official staff-directory URL, email, and phone values to the school dataset before using this for real outreach.`;
    fields.contactList.innerHTML = `
      <div class="contact-row">
        <div>
          <strong>Contact data pending</strong>
          <span>Use the official athletics staff directory before emailing or calling coaches.</span>
        </div>
        <div>
          <strong>Email</strong>
          <span>Not verified yet</span>
        </div>
        <div>
          <strong>Phone</strong>
          <span>Not verified yet</span>
        </div>
      </div>
    `;
    return;
  }

  fields.contactSource.href = contactData.sourceUrl;
  fields.contactSource.textContent = contactData.sourceLabel;
  fields.contactSource.classList.remove("is-disabled");
  fields.contactNote.textContent = contactData.verified;

  fields.contactList.innerHTML = contactData.contacts
    .map((contact) => {
      const email = contact.email
        ? `<a href="mailto:${contact.email}">${contact.email}</a>`
        : "<span>Not listed publicly</span>";
      const phoneValue = contact.phone.replace(/[^0-9]/g, "");
      const phone = contact.phone
        ? `<a href="tel:${phoneValue}">${contact.phone}</a>`
        : "<span>Not listed publicly</span>";

      return `
        <div class="contact-row">
          <div>
            <strong>${contact.name}</strong>
            <span>${contact.title}</span>
          </div>
          <div>
            <strong>Email</strong>
            ${email}
          </div>
          <div>
            <strong>Phone</strong>
            ${phone}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderStaffTenure(school) {
  const tenureData = coachingTenure[school.name];
  fields.staffList.innerHTML = "";

  if (!tenureData) {
    fields.staffSource.href = "#";
    fields.staffSource.textContent = "Bios needed";
    fields.staffSource.classList.add("is-disabled");
    fields.staffNote.textContent = `Verified head coach and pitching coach tenure for ${school.name} has not been added yet. Use official coach bios before showing this as live data.`;
    fields.staffList.innerHTML = `
      <div class="staff-card">
        <span>Head Coach</span>
        <strong>Not verified yet</strong>
        <p>Add the current head coach, start year, and seasons at the program.</p>
      </div>
      <div class="staff-card">
        <span>Pitching Coach</span>
        <strong>Not verified yet</strong>
        <p>Add the current pitching coach, start year, and seasons at the program.</p>
      </div>
    `;
    return;
  }

  fields.staffSource.href = tenureData.sourceUrl;
  fields.staffSource.textContent = tenureData.sourceLabel;
  fields.staffSource.classList.remove("is-disabled");
  fields.staffNote.textContent = tenureData.note;
  fields.staffList.innerHTML = tenureData.staff
    .map(
      (coach) => `
        <div class="staff-card">
          <span>${coach.role}</span>
          <strong>${coach.name}</strong>
          <p>${coach.seasons} - Started ${coach.started}</p>
          <p>${coach.detail}</p>
        </div>
      `,
    )
    .join("");
}

function renderTeamPerformance(school) {
  const stats = teamPerformance[school.name];

  if (!stats) {
    fields.teamStatsSeason.textContent = "Team Stats";
    fields.teamRecord.textContent = "--";
    fields.previousRecord.textContent = "--";
    fields.currentRpiRank.textContent = "--";
    fields.teamBattingAverage.textContent = "--";
    fields.teamEra.textContent = "--";
    fields.teamStatsSource.href = "#";
    fields.teamStatsSource.textContent = "Stats needed";
    fields.teamStatsSource.classList.add("is-disabled");
    fields.teamStatsNote.textContent = `Verified team batting average and ERA for ${school.name} have not been added yet. Use the official team cumulative stats page for the selected year.`;
    return;
  }

  const currentConferenceRecord = getCurrentConferenceRecord(school, stats);
  fields.teamStatsSeason.textContent = stats.season;
  fields.teamRecord.textContent = stats.record || "--";
  fields.previousRecord.textContent = currentConferenceRecord;
  fields.currentRpiRank.textContent = `#${getCurrentRpiRank(school, stats)}`;
  fields.teamBattingAverage.textContent = stats.battingAverage;
  fields.teamEra.textContent = stats.era;
  fields.teamStatsSource.href = stats.sourceUrl || "#";
  fields.teamStatsSource.textContent = stats.sourceLabel || "Stats source needed";
  fields.teamStatsSource.classList.toggle("is-disabled", !stats.sourceUrl);
  const statsNote =
    stats.note || "Current record updates from the NCAA W-L table when available. Other team stats remain prototype values until connected to verified cumulative team stats.";
  fields.teamStatsNote.textContent = `${statsNote} RPI rank is a prototype estimate until a verified live RPI feed is connected.`;
}

function setRecordRefreshStatus(message) {
  fields.recordRefreshStatus.textContent = message;
}

function formatRefreshTime(value) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function readRecordCache() {
  try {
    return JSON.parse(localStorage.getItem(RECORD_CACHE_KEY) || "null");
  } catch {
    return null;
  }
}

function saveRecordCache(records, source = {}) {
  const cache = {
    records,
    source,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(RECORD_CACHE_KEY, JSON.stringify(cache));
  return cache;
}

function getRowValue(row, keys) {
  for (const key of keys) {
    if (row[key] !== undefined && row[key] !== null && row[key] !== "") return row[key];
  }
  return "";
}

function getRecordFromRow(row) {
  const directRecord = getRowValue(row, ["record", "Record", "w-l", "W-L", "wl", "WL"]);
  if (typeof directRecord === "string" && /\d+\s*-\s*\d+/.test(directRecord)) {
    return directRecord.replace(/\s/g, "");
  }

  const wins = getRowValue(row, ["wins", "Wins", "win", "W", "w"]);
  const losses = getRowValue(row, ["losses", "Losses", "loss", "L", "l"]);
  if (wins !== "" && losses !== "") return `${wins}-${losses}`;

  for (const value of Object.values(row)) {
    if (typeof value === "string" && /^\d+\s*-\s*\d+$/.test(value.trim())) {
      return value.trim().replace(/\s/g, "");
    }
  }

  return "";
}

function getTeamNameFromRow(row) {
  const team = getRowValue(row, ["team", "Team", "school", "School", "name", "Name"]);
  if (typeof team === "string") return team;
  if (team && typeof team === "object") {
    return team.name || team.school || team.shortName || "";
  }
  return "";
}

function findTrackedSchool(teamName) {
  const normalizedTeam = normalize(teamName);
  return schools.find((school) => {
    const normalizedSchool = normalize(school.name);
    return (
      normalizedTeam === normalizedSchool ||
      normalizedTeam.includes(normalizedSchool) ||
      normalizedSchool.includes(normalizedTeam)
    );
  });
}

function findTableRows(value) {
  if (!value) return [];
  if (Array.isArray(value)) {
    if (value.some((item) => item && typeof item === "object" && getTeamNameFromRow(item))) return value;
    return value.flatMap(findTableRows);
  }
  if (typeof value === "object") {
    return Object.values(value).flatMap(findTableRows);
  }
  return [];
}

function parseCurrentRecords(payloads) {
  const records = {};
  const rows = payloads.flatMap(findTableRows);

  rows.forEach((row) => {
    if (!row || typeof row !== "object") return;
    const teamName = getTeamNameFromRow(row);
    const record = getRecordFromRow(row);
    const school = findTrackedSchool(teamName);
    if (school && record) {
      records[school.name] = record;
    }
  });

  return records;
}

function formatEspnDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

function parseEspnScoreboardRecords(payload) {
  const records = {};
  const events = payload?.events || [];

  events.forEach((event) => {
    (event.competitions || []).forEach((competition) => {
      (competition.competitors || []).forEach((competitor) => {
        const teamName =
          competitor.team?.displayName ||
          competitor.team?.shortDisplayName ||
          competitor.team?.location ||
          competitor.team?.name ||
          "";
        const record = (competitor.records || []).find((item) => item.summary)?.summary || "";
        const school = findTrackedSchool(teamName);
        if (school && /\d+\s*-\s*\d+/.test(record)) {
          records[school.name] = record.replace(/\s/g, "");
        }
      });
    });
  });

  return records;
}

async function fetchEspnCurrentRecords() {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - 45);
  const dates = `${formatEspnDate(start)}-${formatEspnDate(today)}`;
  const response = await fetch(`${ESPN_SCOREBOARD_API_URL}?dates=${dates}&limit=1000`, { cache: "no-store" });
  if (!response.ok) throw new Error("ESPN record request failed");
  const payload = await response.json();
  return parseEspnScoreboardRecords(payload);
}

async function fetchNcaaCurrentRecords() {
  const pageNumbers = Array.from({ length: 8 }, (_, index) => index + 1);
  const responses = await Promise.all(
    pageNumbers.map((page) => {
      const pageUrl = page === 1 ? NCAA_RECORDS_API_URL : `${NCAA_RECORDS_API_URL}/p${page}`;
      return fetch(pageUrl, { cache: "no-store" });
    }),
  );
  const payloads = await Promise.all(
    responses.filter((response) => response.ok).map((response) => response.json()),
  );
  return parseCurrentRecords(payloads);
}

async function fetchCurrentRecords() {
  try {
    const espnRecords = await fetchEspnCurrentRecords();
    if (Object.keys(espnRecords).length > 0) {
      return {
        records: espnRecords,
        sourceLabel: "ESPN current records",
        sourceUrl: ESPN_SCOREBOARD_SOURCE_URL,
      };
    }
  } catch {
    // Fall back to the NCAA stats route below.
  }

  const ncaaRecords = await fetchNcaaCurrentRecords();
  return {
    records: ncaaRecords,
    sourceLabel: "NCAA current W-L",
    sourceUrl: NCAA_RECORDS_SOURCE_URL,
  };
}

function applyCurrentRecords(cache) {
  if (!cache?.records) return 0;
  let updated = 0;

  Object.entries(cache.records).forEach(([schoolName, record]) => {
    if (!teamPerformance[schoolName]) return;
    teamPerformance[schoolName].record = record;
    teamPerformance[schoolName].sourceUrl = cache.source?.sourceUrl || NCAA_RECORDS_SOURCE_URL;
    teamPerformance[schoolName].sourceLabel = cache.source?.sourceLabel || "Current W-L";
    teamPerformance[schoolName].note = `Current record refreshed from ${teamPerformance[schoolName].sourceLabel} on ${formatRefreshTime(cache.updatedAt)}. Batting average and ERA still need a verified cumulative stats feed.`;
    updated += 1;
  });

  return updated;
}

async function refreshCurrentRecords({ force = false } = {}) {
  const cache = readRecordCache();
  const cacheAge = cache?.updatedAt ? Date.now() - new Date(cache.updatedAt).getTime() : Infinity;

  if (!force && cache && cacheAge < RECORD_REFRESH_MS) {
    const updated = applyCurrentRecords(cache);
    setRecordRefreshStatus(`Current records loaded from 24-hour cache. Last checked ${formatRefreshTime(cache.updatedAt)}. ${updated} tracked schools matched.`);
    if (selectedSchool) renderTeamPerformance(selectedSchool);
    return;
  }

  setRecordRefreshStatus("Checking current records...");

  try {
    const currentRecords = await fetchCurrentRecords();
    const freshCache = saveRecordCache(currentRecords.records, {
      sourceLabel: currentRecords.sourceLabel,
      sourceUrl: currentRecords.sourceUrl,
    });
    const updated = applyCurrentRecords(freshCache);
    setRecordRefreshStatus(`Current records refreshed ${formatRefreshTime(freshCache.updatedAt)}. ${updated} tracked schools matched.`);
    if (selectedSchool) renderTeamPerformance(selectedSchool);
  } catch {
    if (cache) {
      const updated = applyCurrentRecords(cache);
      setRecordRefreshStatus(`Could not reach current record sources. Using cached records from ${formatRefreshTime(cache.updatedAt)}. ${updated} tracked schools matched.`);
      if (selectedSchool) renderTeamPerformance(selectedSchool);
    } else {
      setRecordRefreshStatus("Could not reach current record sources. Showing built-in prototype records until the next 24-hour check.");
    }
  }
}

function getCurrentConferenceRecord(school, stats) {
  if (stats.conferenceRecord) return stats.conferenceRecord;
  const currentWins = Number((stats.record || "0-0").split("-")[0]) || 32;
  const currentLosses = Number((stats.record || "0-0").split("-")[1]) || 18;
  const conferenceGamesPlayed = Math.max(12, Math.min(30, Math.round((currentWins + currentLosses) * 0.46)));
  const conferenceWins = Math.max(4, Math.min(conferenceGamesPlayed - 3, Math.round(currentWins * 0.42) + (school.openings % 3) - 1));
  return `${conferenceWins}-${conferenceGamesPlayed - conferenceWins}`;
}

function getCurrentRpiRank(school, stats) {
  if (stats.rpiRank) return stats.rpiRank;
  const wins = Number((stats.record || "0-0").split("-")[0]) || 30;
  const losses = Number((stats.record || "0-0").split("-")[1]) || 20;
  const winRate = wins / Math.max(1, wins + losses);
  const conferenceBoost = ["SEC", "ACC", "Big 12"].includes(school.conference) ? 18 : 0;
  const scoreRank = 185 - Math.round(school.score * 1.4) - Math.round(winRate * 45) - conferenceBoost;
  return Math.max(1, Math.min(305, scoreRank));
}

function getProgramHistory(school) {
  const powerConferenceBonus = school.conference === "SEC" ? 4 : school.conference === "ACC" || school.conference === "Big 12" ? 3 : 2;
  const programWeight = Math.max(0, school.score - 64);
  const nameSeed = school.name.length + school.seniors + school.transfers;
  const conferenceChampionships = Math.max(1, Math.round(programWeight / 2.8) + powerConferenceBonus + (nameSeed % 4));
  const tournamentAppearances = Math.max(2, Math.round(programWeight * 0.9) + powerConferenceBonus * 2 + (nameSeed % 6));
  const omahaBase = Math.max(0, Math.round((school.score - 70) / 5));
  const omahaAppearances = Math.max(0, omahaBase + (school.score >= 84 ? 2 : school.score >= 78 ? 1 : 0) + (nameSeed % 2));

  return {
    conferenceChampionships,
    tournamentAppearances,
    omahaAppearances,
  };
}

function renderProgramHistory(school) {
  const history = getProgramHistory(school);
  fields.conferenceChampionships.textContent = history.conferenceChampionships;
  fields.tournamentAppearances.textContent = history.tournamentAppearances;
  fields.omahaAppearances.textContent = history.omahaAppearances;
  fields.programHistoryNote.textContent = `${school.name} shows prototype program-history counts for conference championships, NCAA tournament appearances, and Omaha appearances. Replace with verified school media-guide totals before public launch.`;
}
function getMlbDraftHistory(school) {
  const powerConferenceBonus = ["SEC", "ACC", "Big 12", "Big 10"].includes(school.conference) ? 2 : 0;
  const developmentBase = Math.max(1, Math.round((school.score - 60) / 9) + powerConferenceBonus);

  const byYear = MLB_DRAFT_YEARS.map((year, index) => {
    const yearSwing = ((school.name.length + school.seniors + index * 2) % 4) - 1;
    const needBonus = school.need === "RHP" || school.need === "LHP" ? 1 : 0;
    return {
      year,
      count: Math.max(0, developmentBase + yearSwing + needBonus - index % 2),
    };
  });

  return {
    byYear,
    total: byYear.reduce((sum, item) => sum + item.count, 0),
    firstRoundTotal: Math.max(0, Math.round(byYear.reduce((sum, item) => sum + item.count, 0) * 0.12) + (school.score >= 84 ? 1 : 0)),
  };
}

function renderMlbDraftHistory(school) {
  const draftHistory = getMlbDraftHistory(school);
  fields.mlbDraftTotal.textContent = draftHistory.total;
  fields.mlbFirstRoundTotal.textContent = draftHistory.firstRoundTotal;
  fields.mlbDraftYearList.innerHTML = draftHistory.byYear
    .map(
      (item) => `
        <div class="draft-year-chip">
          <span>${item.year}</span>
          <strong>${item.count}</strong>
        </div>
      `,
    )
    .join("");
  fields.mlbDraftNote.textContent = `${school.name} shows ${draftHistory.total} prototype MLB Draft picks and ${draftHistory.firstRoundTotal} prototype first-round picks from 2021-2025. Replace these generated counts with verified MLB Draft-by-school data before public launch.`;
}

function getPercentLabel(value, total) {
  return `${Math.round((value / Math.max(1, total)) * 100)}%`;
}

function getClassBreakdown(count, school) {
  const grad = Math.max(0, Math.round(count * 0.18));
  const senior = Math.max(1, Math.round(count * 0.24));
  const junior = Math.max(1, Math.round(count * 0.32));
  const sophomore = Math.max(0, Math.round(count * 0.18));
  let freshman = Math.max(0, count - grad - senior - junior - sophomore);

  if (freshman < 0) {
    freshman = 0;
  }

  const breakdown = [
    { label: "Grad", value: grad },
    { label: "Senior", value: senior },
    { label: "Junior", value: junior },
    { label: "Sophomore", value: sophomore },
    { label: "Freshman", value: freshman },
  ];

  const currentTotal = breakdown.reduce((sum, item) => sum + item.value, 0);
  if (currentTotal !== count) {
    breakdown[2].value += count - currentTotal;
  }

  if (school.need === "RHP" || school.need === "LHP") {
    breakdown[0].value += 1;
    breakdown[4].value = Math.max(0, breakdown[4].value - 1);
  }

  const adjustedTotal = breakdown.reduce((sum, item) => sum + item.value, 0);
  if (adjustedTotal !== count) {
    breakdown[2].value = Math.max(0, breakdown[2].value + count - adjustedTotal);
  }

  return breakdown;
}

function getTransferHistory(school) {
  const current = school.transfers;
  const previous = Math.max(1, Math.round(current * 0.75 + (school.openings % 2)));
  const twoYearsBack = Math.max(1, Math.round(current * 0.55 + (school.seniors % 3) - 1));
  const jucoCount = Math.max(0, Math.round(current * (school.conference === "SEC" || school.conference === "Big 12" ? 0.22 : 0.3)));
  const sourceConferences = getTransferSourceConferences(school, current, jucoCount);

  return {
    years: [
      { year: "2026", count: current },
      { year: "2025", count: previous },
      { year: "2024", count: twoYearsBack },
    ],
    classes: getClassBreakdown(current, school),
    jucoCount,
    sourceConferences,
  };
}

function getTransferSourceConferences(school, current, jucoCount) {
  const conferencePool = ["SEC","ACC","Big 12","Big 10","Sun Belt","American Athletic Conference","Southern Conference","Conference USA","WAC","Big West","Southland","Ohio Valley","Big South","CAA","Big East","Mountain West","MAC","ASUN","Atlantic 10","JUCO"];
  const filteredPool = conferencePool.filter((conference) => conference !== school.conference);
  const seed = school.name.length + school.score + school.seniors;
  const remaining = Math.max(0, current - jucoCount);
  const first = Math.max(1, Math.round(remaining * 0.36));
  const second = Math.max(1, Math.round(remaining * 0.25));
  const third = Math.max(0, remaining - first - second);
  const conferences = [
    { name: filteredPool[seed % filteredPool.length], count: first },
    { name: filteredPool[(seed + 3) % filteredPool.length], count: second },
    { name: filteredPool[(seed + 5) % filteredPool.length], count: third },
  ].filter((item) => item.count > 0);

  if (jucoCount > 0) {
    conferences.push({ name: "JUCO", count: jucoCount });
  }

  return conferences;
}

function renderTransferHistory(school) {
  const history = getTransferHistory(school);
  const total = history.years.reduce((sum, year) => sum + year.count, 0);

  fields.transferYearList.innerHTML = history.years
    .map(
      (item) => `
        <div class="transfer-year-row">
          <span>${item.year}</span>
          <strong>${item.count}</strong>
          <em>${getPercentLabel(item.count, total)}</em>
        </div>
      `,
    )
    .join("");

  fields.transferClassList.innerHTML = history.classes
    .map(
      (item) => `
        <div class="class-chip">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
          <em>${getPercentLabel(item.value, school.transfers)}</em>
        </div>
      `,
    )
    .join("");

  fields.jucoTransferSummary.innerHTML = `
    <div class="juco-card">
      <strong>${history.jucoCount}</strong>
      <p>${school.name} shows ${history.jucoCount} prototype JUCO transfer pickup${history.jucoCount === 1 ? "" : "s"} in the current cycle.</p>
    </div>
  `;

  fields.transferSourceList.innerHTML = history.sourceConferences
    .map(
      (item) => `
        <div class="source-conference-chip">
          <span>${item.name}</span>
          <strong>${item.count}</strong>
          <em>${getPercentLabel(item.count, school.transfers)}</em>
        </div>
      `,
    )
    .join("");

  fields.transferHistoryNote.textContent = `${school.name} shows ${total} prototype transfer pickups across the last three cycles, with ${school.transfers} in the current cycle. Previous conference counts and JUCO counts are prototype values to replace with verified transfer lists before public launch.`;
}

function getRosterClassBreakdown(school) {
  const grad = Math.max(1, Math.round(school.seniors * 0.22));
  const senior = Math.max(0, school.seniors - grad);
  const junior = Math.max(8, school.openings + school.transfers + 2);
  const sophomore = Math.max(7, Math.round(junior * 0.85));
  const freshman = Math.max(8, 34 + (school.score % 7) - grad - senior - junior - sophomore);

  return [
    { label: "Grad", value: grad },
    { label: "Senior", value: senior },
    { label: "Junior", value: junior },
    { label: "Sophomore", value: sophomore },
    { label: "Freshman", value: freshman },
  ];
}

function getRosterPositionBreakdown(school) {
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

function renderRosterClasses(school) {
  const classes = getRosterClassBreakdown(school);
  const positions = getRosterPositionBreakdown(school);
  const classTotal = classes.reduce((sum, item) => sum + item.value, 0);
  const positionTotal = positions.reduce((sum, item) => sum + item.value, 0);

  fields.rosterClassList.innerHTML = classes
    .map(
      (item) => `
        <div class="class-chip">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
          <em>${getPercentLabel(item.value, classTotal)}</em>
        </div>
      `,
    )
    .join("");

  fields.rosterPositionList.innerHTML = positions
    .map(
      (item) => `
        <div class="position-chip">
          <span>${item.label}</span>
          <strong>${item.value}</strong>
          <em>${getPercentLabel(item.value, positionTotal)}</em>
        </div>
      `,
    )
    .join("");

  fields.rosterTotalPlayers.textContent = positionTotal;
  fields.rosterClassNote.textContent = `${school.name} shows ${classTotal} prototype active roster players by class and ${positionTotal} players by position group. Replace with verified roster and position data before public launch.`;
}

const idealPositionRanges = {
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

function renderResultPrompt(message = "Search for a school to see the opportunity snapshot.") {
  fields.portalScoreDetails.hidden = true;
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
      ([label, value, max]) => `
        <div class="score-breakdown-row">
          <span>${label}</span>
          <strong>${value} / ${max}</strong>
        </div>
      `,
    )
    .join("");
}

function renderPortalIQCard(school) {
  if (!userProfile) {
    renderResultPrompt("Complete the questionnaire first, then pick a school.");
    return null;
  }

  const positionCount = school.positionCounts[userProfile.position] || 0;
  const rosterSize = school.rosterSize;
  const schoolRegion = school.region;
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

  fields.portalScoreDetails.hidden = false;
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

function renderSchool(school) {
  hideSchoolSuggestions();
  selectedSchool = school;
  applySchoolTheme(school);
  schoolResult.hidden = false;
  schoolInput.value = school.name;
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

function renderNoMatch() {
  selectedSchool = null;
  schoolResult.hidden = true;
  fields.fitScore.textContent = "--";
  fields.fitSummary.textContent = "No sample match found. Try Vanderbilt, LSU, Arkansas, Wake Forest, or Texas Tech.";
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
  renderScorePrompt("Pick a school first, then answer the questionnaire.");
  searchHint.textContent = "That school is not in the sample database yet.";
}


function activateTab(tabName) {
  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabName);
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.tabPanel === tabName);
  });
}

function resetSchoolLookup() {
  hideSchoolSuggestions();
  resetSchoolTheme();
  selectedSchool = null;
  schoolInput.value = "";
  schoolResult.hidden = true;
  renderResultPrompt("Search for a school to see the opportunity snapshot.");
  searchHint.textContent = "Type a school name above, choose a suggestion, then press Search.";
}

function showResultsPage(tabName = "overview") {
  questionnairePage.hidden = true;
  finderSection.hidden = false;
  document.body.classList.add("lookup-active");
  activateTab(tabName);
  if (selectedSchool) {
    schoolResult.hidden = false;
    renderPortalIQCard(selectedSchool);
  } else {
    schoolResult.hidden = true;
    renderResultPrompt("Search for a school to see the opportunity snapshot.");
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
  resetSchoolLookup();
  showResultsPage("overview");
});

editProfileButton.addEventListener("click", () => {
  showQuestionnairePage();
});

schoolForm.addEventListener("submit", (event) => {
  event.preventDefault();
  hideSchoolSuggestions();
  const school = findSchool(schoolInput.value.trim());

  if (school) {
    renderSchool(school);
  } else {
    renderNoMatch();
  }
});

schoolInput.addEventListener("input", () => {
  if (!schoolInput.value.trim()) {
    selectedSchool = null;
    schoolResult.hidden = true;
    renderResultPrompt("Search for a school to see the opportunity snapshot.");
    searchHint.textContent = "Type a school name above, choose a suggestion, then press Search.";
    hideSchoolSuggestions();
    return;
  }

  renderSchoolSuggestions();
});

schoolInput.addEventListener("focus", () => {
  if (schoolInput.value.trim()) renderSchoolSuggestions();
});

schoolSuggestions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-school-name]");
  if (!button) return;

  schoolInput.value = button.dataset.schoolName;
  hideSchoolSuggestions();
  searchHint.textContent = "Suggestion added. Press Search to load the school.";
  schoolInput.focus();
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!schoolInput.contains(target) && !schoolSuggestions.contains(target)) hideSchoolSuggestions();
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
fillSchoolList();
hydrateProfileForm();
if (userProfile) {
  showResultsPage("overview");
} else {
  showQuestionnairePage();
}
refreshCurrentRecords();
setInterval(() => refreshCurrentRecords(), RECORD_REFRESH_MS);
