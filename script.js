// Scoreboard state
let runs = 0;
let wickets = 0;
let balls = 0;
let striker = "Rahul";
let nonStriker = "Rohit";
let playerScores = {
    Rahul: 0,
    Rohit: 0
};
let strikerStar = {
    Rahul: true,
    Rohit: false
};

// Update scoreboard display
function updateScoreboard() {
    document.getElementById("score").textContent = `${runs}/${wickets}`;
    document.getElementById("overs").textContent = `${Math.floor(balls/6)}.${balls%6} Overs`;
    document.getElementById("rahul").textContent = `Rahul: ${playerScores.Rahul}${strikerStar.Rahul ? "*" : ""}`;
    document.getElementById("rohit").textContent = `Rohit: ${playerScores.Rohit}${strikerStar.Rohit ? "*" : ""}`;
}

// Add runs
function addRun(run) {
    runs += run;
    playerScores[striker] += run;
    balls++;
    // Switch striker on odd runs
    if (run % 2 !== 0) switchStriker();
    updateScoreboard();
}

// Add wicket
function addWicket() {
    if (wickets < 10) {
        wickets++;
        balls++;
        // On wicket, Rahul becomes striker with score zero
        striker = "Rahul";
        nonStriker = "Rohit";
        playerScores.Rahul = 0;
        strikerStar.Rahul = true;
        strikerStar.Rohit = false;
        updateScoreboard();
    } else {
        alert("All wickets are down! Innings over.");
    }
}

// LBW (treated as wicket)
function addLBW() {
    addWicket();
}

// Wide (extra, does not count as ball)
function addWide() {
    runs++;
    updateScoreboard();
}

// No Ball (extra, does not count as ball)
function addNoBall() {
    runs++;
    updateScoreboard();
}

// Free Hit (just a marker, no score change)
function addFreeHit() {
    alert("Free Hit! Next ball is a free hit.");
}

// Bye (extra run, counts as ball)
function addBye() {
    runs++;
    balls++;
    updateScoreboard();
}

// Leg Bye (extra run, counts as ball)
function addLegBye() {
    runs++;
    balls++;
    updateScoreboard();
}

// Switch striker
function switchStriker() {
    [striker, nonStriker] = [nonStriker, striker];
    strikerStar.Rahul = (striker === "Rahul");
    strikerStar.Rohit = (striker === "Rohit");
    updateScoreboard();
}

// Reset game
function resetGame() {
    runs = 0;
    wickets = 0;
    balls = 0;
    striker = "Rahul";
    nonStriker = "Rohit";
    playerScores = { Rahul: 0, Rohit: 0 };
    strikerStar = { Rahul: true, Rohit: false };
    updateScoreboard();
}

// Initialize scoreboard on page load
window.onload = updateScoreboard;