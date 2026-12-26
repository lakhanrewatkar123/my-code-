
/* =================================
   LR IPL - MAIN LIVE SCORE
================================= */

let mainRuns = 0;
let mainWickets = 0;
let mainBalls = 0;

function addruns(value) {

    if (mainBalls >= 120 || mainWickets >= 10) {
        alert("Innings Completed!");
        return;
    }

    mainRuns += value;
    mainBalls++;

    updateMainScore();
}

function addwicket() {

    if (mainBalls >= 120 || mainWickets >= 10) {
        alert("Innings Completed!");
        return;
    }

    mainWickets++;
    mainBalls++;

    updateMainScore();
}

function updateMainScore() {

    document.getElementById("mainRuns").innerText =
        mainRuns + "/" + mainWickets;

    let overs = Math.floor(mainBalls / 6);
    let remainingBalls = mainBalls % 6;

    document.getElementById("mainOvers").innerText =
        overs + "." + remainingBalls;

    let rate = mainBalls === 0
        ? 0
        : mainRuns / (mainBalls / 6);

    document.getElementById("mainRate").innerText =
        rate.toFixed(2);
}

function resetscore() {

    mainRuns = 0;
    mainWickets = 0;
    mainBalls = 0;

    updateMainScore();
}


/* =================================
   IPL TEAM SEARCH
================================= */

function searchteams() {

    let input = document
        .getElementById("teamSearch")
        .value.toLowerCase()
        .trim();

    let cards = document.querySelectorAll(".team-card");

    let found = 0;

    cards.forEach(function(card) {

        let teamname = card
            .querySelector("h2")
            .innerText.toLowerCase();

        if (teamname.includes(input)) {

            card.style.display = "";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    let oldMessage = document.querySelector(".no-team");

    if (oldMessage) {
        oldMessage.remove();
    }

    if (found === 0) {

        let message = document.createElement("p");

        message.className = "no-team";
        message.innerText = "No Team Found!";

        document
            .getElementById("teamContainer")
            .appendChild(message);

    }

}


/* =================================
   VIEW TEAM
================================= */

function showteam(teamname) {

    alert(
        "WELCOME TO LR IPL\n\n" +
        "Team: " + teamname
    );

}


/* =================================
   VIEW PLAYER
================================= */

function showplayer(playername) {

    alert(
        "WELCOME TO LR IPL\n\n" +
        "Player: " + playername
    );

}


/* =================================
   IPL POINTS TABLE
================================= */

let pointsData = [

    { team: "CSK", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 },

    { team: "MI", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 },

    { team: "RCB", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 },

    { team: "KKR", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 },

    { team: "SRH", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 },

    { team: "RR", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 },

    { team: "DC", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 },

    { team: "PBKS", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 },

    { team: "GT", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 },

    { team: "LSG", matches: 0, wins: 0, losses: 0, points: 0, nrr: 0 }

];


function updatePointsTable() {

    pointsData.sort(function(a, b) {

        return b.points - a.points ||
               b.nrr - a.nrr ||
               a.team.localeCompare(b.team);

    });

    let table = document.querySelector(
        ".points-container tbody"
    );

    if (!table) return;

    table.innerHTML = "";

    pointsData.forEach(function(team, index) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${team.team}</td>
            <td>${team.matches}</td>
            <td>${team.wins}</td>
            <td>${team.losses}</td>
            <td>${team.points}</td>
            <td>${team.nrr.toFixed(2)}</td>
        `;

        table.appendChild(row);

    });

}


/* =================================
   ADD MATCH RESULT
================================= */

function addMatch(winner, loser) {

    let winningTeam = pointsData.find(
        team => team.team === winner
    );

    let losingTeam = pointsData.find(
        team => team.team === loser
    );

    if (!winningTeam || !losingTeam || winner === loser) {

        alert("Invalid Team Selection!");
        return;

    }

    winningTeam.matches++;
    winningTeam.wins++;
    winningTeam.points += 2;

    losingTeam.matches++;
    losingTeam.losses++;

    updatePointsTable();

    alert(winner + " Won The Match!");

}


/* =================================
   IPL MATCH SCHEDULE
================================= */

let matchNumber = 0;

function viewMatch(team1, team2) {

    matchNumber++;

    document.getElementById("teamOne").innerText =
        team1;

    document.getElementById("teamTwo").innerText =
        team2;

    document.getElementById("matchNumber").innerText =
        String(matchNumber).padStart(2, "0");

    document.getElementById("matchInfo").innerText =
        team1 + " VS " + team2 + " - Upcoming Match";

    document.getElementById("matchModal").style.display =
        "flex";

}

function closeMatch() {

    document.getElementById("matchModal").style.display =
        "none";

}


/* =================================
   CLOSE POPUP ON OUTSIDE CLICK
================================= */

document.getElementById("matchModal").addEventListener(
    "click",
    function(event) {

        if (event.target === this) {
            closeMatch();
        }

    }
);


/* =================================
   LOGIN BUTTON
================================= */

function showLogin() {

    alert("Welcome to LR IPL!\nLogin Feature Coming Soon.");

}


/* =================================
   SECOND LIVE SCORE CENTER
================================= */

let liveRuns = 0;
let liveWickets = 0;
let liveBalls = 0;

function addRuns(value) {

    if (liveBalls >= 120 || liveWickets >= 10) {

        showMessage("Innings Completed!");
        return;

    }

    liveRuns += value;
    liveBalls++;

    showMessage("");

    updateScore();

}


function addWicket() {

    if (liveBalls >= 120 || liveWickets >= 10) {

        showMessage("Innings Completed!");
        return;

    }

    liveWickets++;
    liveBalls++;

    showMessage("");

    updateScore();

}


function updateScore() {

    let overs = Math.floor(liveBalls / 6);

    let remainingBalls = liveBalls % 6;

    let runRate = liveBalls === 0
        ? 0
        : liveRuns / (liveBalls / 6);

    document.getElementById("liveRuns").innerText =
        liveRuns;

    document.getElementById("liveWickets").innerText =
        liveWickets;

    document.getElementById("liveOvers").innerText =
        overs + "." + remainingBalls;

    document.getElementById("liveRate").innerText =
        runRate.toFixed(2);

    document.getElementById("liveBalls").innerText =
        liveBalls;

}


function resetScore() {

    liveRuns = 0;
    liveWickets = 0;
    liveBalls = 0;

    showMessage("");

    updateScore();

}


function showMessage(message) {

    document.getElementById("message").innerText =
        message;

}


/* =================================
   INITIAL PAGE UPDATE
================================= */

updateMainScore();

updatePointsTable();

updateScore();


// IPL TEAM DETAILS

const iplTeams = {

    CSK: {
        name: "Chennai Super Kings",
        captain: "Ruturaj Gaikwad",
        home: "Chennai",
        players: [
            "MS Dhoni",
            "Ruturaj Gaikwad",
            "Ravindra Jadeja",
            "Shivam Dube",
            "Deepak Chahar"
        ]
    },

    MI: {
        name: "Mumbai Indians",
        captain: "Hardik Pandya",
        home: "Mumbai",
        players: [
            "Rohit Sharma",
            "Hardik Pandya",
            "Suryakumar Yadav",
            "Jasprit Bumrah",
            "Tilak Varma"
        ]
    },

    RCB: {
        name: "Royal Challengers Bengaluru",
        captain: "Rajаt Patidar",
        home: "Bengaluru",
        players: [
            "Virat Kohli",
            "Rajat Patidar",
            "Phil Salt",
            "Bhuvneshwar Kumar",
            "Jitesh Sharma"
        ]
    },

    KKR: {
        name: "Kolkata Knight Riders",
        captain: "Ajinkya Rahane",
        home: "Kolkata",
        players: [
            "Ajinkya Rahane",
            "Rinku Singh",
            "Sunil Narine",
            "Varun Chakravarthy",
            "Harshit Rana"
        ]
    }

};


// SHOW TEAM DETAILS

function showTeamDetails(teamCode) {

    const team = iplTeams[teamCode];

    if (!team) return;

    const teamInfo = document.getElementById("teamInfo");

    teamInfo.style.display = "block";

    teamInfo.innerHTML = `
        <h2>${team.name}</h2>

        <p><strong>Captain:</strong> ${team.captain}</p>

        <p><strong>Home Ground City:</strong> ${team.home}</p>

        <h3>Players</h3>

        <ul>
            ${team.players.map(player => `<li>${player}</li>`).join("")}
        </ul>
    `;

    teamInfo.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


const teams = {
    CSK: {
        name: "Chennai Super Kings",
        captain: "Team information to be updated",
        ground: "M. A. Chidambaram Stadium",
        color: "Yellow"
    },

    MI: {
        name: "Mumbai Indians",
        captain: "Team information to be updated",
        ground: "Wankhede Stadium",
        color: "Blue"
    },

    RCB: {
        name: "Royal Challengers Bengaluru",
        captain: "Team information to be updated",
        ground: "M. Chinnaswamy Stadium",
        color: "Red and Gold"
    },

    KKR: {
        name: "Kolkata Knight Riders",
        captain: "Team information to be updated",
        ground: "Eden Gardens",
        color: "Purple and Gold"
    },

    SRH: {
        name: "Sunrisers Hyderabad",
        captain: "Team information to be updated",
        ground: "Rajiv Gandhi International Cricket Stadium",
        color: "Orange"
    },

    RR: {
        name: "Rajasthan Royals",
        captain: "Team information to be updated",
        ground: "Sawai Mansingh Stadium",
        color: "Pink and Blue"
    },

    DC: {
        name: "Delhi Capitals",
        captain: "Team information to be updated",
        ground: "Arun Jaitley Stadium",
        color: "Blue and Red"
    },

    PBKS: {
        name: "Punjab Kings",
        captain: "Team information to be updated",
        ground: "New PCA Stadium",
        color: "Red"
    },

    GT: {
        name: "Gujarat Titans",
        captain: "Team information to be updated",
        ground: "Narendra Modi Stadium",
        color: "Navy Blue"
    },

    LSG: {
        name: "Lucknow Super Giants",
        captain: "Team information to be updated",
        ground: "BRSABV Ekana Cricket Stadium",
        color: "Blue and Orange"
    }
};

function showTeamDetails(teamCode) {

    const team = teams[teamCode];

    if (!team) return;

    document.getElementById("teamInfo").innerHTML = `
        <h2>${team.name}</h2>
        <p><strong>Team:</strong> ${team.name}</p>
        <p><strong>Captain:</strong> ${team.captain}</p>
        <p><strong>Home Ground:</strong> ${team.ground}</p>
        <p><strong>Team Colour:</strong> ${team.color}</p>
    `;

    document.getElementById("teamInfo").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}




// GET HTML ELEMENTS
const playerSearch = document.getElementById("playerSearch");
const roleFilter = document.getElementById("roleFilter");
const teamFilter = document.getElementById("teamFilter");
const playersContainer = document.querySelector(".players-container");
const noPlayer = document.getElementById("noPlayer");
const totalPlayers = document.getElementById("totalPlayers");

// PLAYER FILTER FUNCTION
function filterPlayers() {

    const searchValue = playerSearch.value.toLowerCase();
    const selectedRole = roleFilter.value;
    const selectedTeam = teamFilter.value;

    const players = document.querySelectorAll(".player-card");

    let count = 0;

    players.forEach(function(player) {

        const playerName = player.querySelector("h3").textContent.toLowerCase();

        const roleText = player.querySelector(".player-role");
        const playerRole = roleText
            ? roleText.textContent.replace("Role:", "").trim()
            : "";

        const playerTeam = player.dataset.team;

        // CHECK CONDITIONS
        const matchName = playerName.includes(searchValue);

        const matchRole =
            selectedRole === "All" ||
            selectedRole === playerRole;

        const matchTeam =
            selectedTeam === "All" ||
            selectedTeam === playerTeam;

        // SHOW OR HIDE PLAYER
        if (matchName && matchRole && matchTeam) {

            player.style.display = "block";
            count++;

        } else {

            player.style.display = "none";

        }

    });

    // NO PLAYER MESSAGE
    if (noPlayer) {
        noPlayer.style.display = count === 0 ? "block" : "none";
    }

    // TOTAL PLAYER COUNT
    if (totalPlayers) {
        totalPlayers.textContent = count;
    }
}

// SEARCH EVENT
playerSearch.addEventListener("input", filterPlayers);

// ROLE FILTER EVENT
roleFilter.addEventListener("change", filterPlayers);

// TEAM FILTER EVENT
teamFilter.addEventListener("change", filterPlayers);

// INITIAL PLAYER COUNT
filterPlayers();




