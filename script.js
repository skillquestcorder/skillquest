// =========================
// SkillQuest Progress
// =========================

let xp = Number(localStorage.getItem("xp")) || 0;
let level = Number(localStorage.getItem("level")) || 1;
let streak = Number(localStorage.getItem("streak")) || 0;
let lastChallengeDate = localStorage.getItem("lastChallengeDate");


// =========================
// Challenges
// =========================

const challenges = {

    Coding: [
        "Create an HTML heading using <h1>.",
        "Create a button using HTML.",
        "Change the background color of a webpage using CSS."
    ],

    Maths: [
        "Solve: 15 × 8 = ?",
        "Solve: 144 ÷ 12 = ?",
        "What is 25% of 200?"
    ],

    English: [
        "Learn 5 new English words today.",
        "Write 5 sentences in English.",
        "Learn 3 synonyms for the word 'Happy'."
    ],

    Drawing: [
        "Draw something using only 3 colors.",
        "Draw your dream house.",
        "Create a small character of your own."
    ]

};


// =========================
// Current Challenge
// =========================

let currentSkill = "";
let currentChallenge = "";


// =========================
// Page Load
// =========================

updateProgress();


// =========================
// Start Quest
// =========================

function startQuest() {

    document.getElementById("skills").scrollIntoView({
        behavior: "smooth"
    });

}


// =========================
// Choose Skill
// =========================

function chooseSkill(skill) {

    currentSkill = skill;
localStorage.setItem(skill.toLowerCase() + "Done", "true");
updateAchievements();

    const skillChallenges = challenges[skill];

    const randomNumber =
        Math.floor(Math.random() * skillChallenges.length);

    currentChallenge = skillChallenges[randomNumber];

    document.getElementById("challenge-title").textContent =
        `${skill} Challenge`;

    document.getElementById("challenge-description").textContent =
        currentChallenge;

    document.getElementById("challenges").scrollIntoView({
        behavior: "smooth"
    });

}


// =========================
// Complete Challenge
// =========================

function completeChallenge() {

    if (currentSkill === "") {

        alert("⚠️ Pehle ek skill choose karo!");

        return;
    }

    const today = new Date().toDateString();


    // Agar aaj already challenge complete kiya hai
    if (lastChallengeDate === today) {

        alert("🔥 Aaj ka challenge already complete ho gaya!");

        return;
    }


    // Pehli baar new streak system use ho raha hai
    if (lastChallengeDate === null) {

        // Current streak ko preserve karo
        streak = streak;

    }

    // Agar kal challenge complete kiya tha
    else {

        const yesterday = new Date();

        yesterday.setDate(yesterday.getDate() - 1);

        if (lastChallengeDate === yesterday.toDateString()) {

            streak++;

        } else {

            streak = 1;

        }
    }


    // XP add karo
    xp += 25;


    // Level up
    if (xp >= 100) {

        level++;
        xp = 0;

        alert(`🎉 LEVEL UP! You are now Level ${level}!`);
    }


    // Aaj ki date save karo
    lastChallengeDate = today;


    // Progress save karo
    localStorage.setItem("xp", xp);
    localStorage.setItem("level", level);
    localStorage.setItem("streak", streak);
    localStorage.setItem("lastChallengeDate", lastChallengeDate);


    // Screen update karo
    updateProgress();


    // New challenge
    chooseSkill(currentSkill);

}


// =========================
// Update Progress
// =========================

function updateProgress() {

    document.getElementById("xp").textContent = xp;

    document.getElementById("level").textContent = level;

    document.getElementById("progress-bar").style.width =
        xp + "%";

    document.querySelector(".streak").textContent =
        `🔥 ${streak} Day Streak`;
updateAchievements();

updateProfile();
}
// =========================
// Achievements
// =========================

function updateAchievements() {

    // First Quest
    if (streak >= 1) {
        document.getElementById("first-quest").classList.add("unlocked");
    }

    // XP Hunter
    if (xp >= 100 || level > 1) {
        document.getElementById("xp-hunter").classList.add("unlocked");
    }

    // Streak Master
    if (streak >= 7) {
        document.getElementById("streak-master").classList.add("unlocked");
    }
    // Skill Explorer
    if (localStorage.getItem("codingDone") &&
        localStorage.getItem("mathsDone") &&
        localStorage.getItem("englishDone") &&
        localStorage.getItem("drawingDone")) {

        document.getElementById("skill-explorer")
            .classList.add("unlocked");
    }
}

// =========================
// Profile
// =========================

function updateProfile() {

    document.getElementById("profile-level").textContent = level;

    document.getElementById("profile-xp").textContent = xp;

    document.getElementById("profile-streak").textContent = streak;

}
// =========================
// Theme Toggle
// =========================

function toggleTheme() {

    document.body.classList.toggle("light-theme");

    const button = document.getElementById("theme-toggle");

    if (document.body.classList.contains("light-theme")) {

        button.textContent = "🌙 Dark Mode";

        localStorage.setItem("theme", "light");

    } else {

        button.textContent = "☀️ Light Mode";

        localStorage.setItem("theme", "dark");
    }

}
// =========================
// Load Saved Theme
// =========================

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

    document.getElementById("theme-toggle").textContent =
        "🌙 Dark Mode";

}