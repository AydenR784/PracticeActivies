// PET STATS
let hunger = 50;
let happiness = 50;

// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");
const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");
const hungerMeter = document.getElementById("hungerMeter");
const happinessMeter = document.getElementById("happinessMeter");

// UPDATE THE GAME DISPLAY
function updatePet() {
    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
    hungerMeter.value = hunger;
    happinessMeter.value = happiness;
}

function keepInRange(value) {
    return Math.max(0, Math.min(100, value));
}

// FEED YOUR PET
function feedPet() {
    hunger = keepInRange(hunger - 10);
    petFace.textContent = "(ᴖᴥᴖ)";
    petMessage.textContent = "Evan St. John has been fed. He's so fat";
    updatePet();
}

// PLAY WITH YOUR PET
function playPet() {
    happiness = keepInRange(happiness + 10);
    hunger = keepInRange(hunger + 5);
    petFace.textContent = "(✔ᴥ✔)";
    petMessage.textContent = "Evan St. John likes to play with you!";
    updatePet();
}

// GIVE YOUR PET LOVE
function lovePet() {
    happiness = keepInRange(happiness + 10);
    petFace.textContent = "(★ᴥ★)";
    petMessage.textContent = "Evan St. John loves you!";
    updatePet();
}

// CONNECT BUTTONS TO FUNCTIONS
document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);

// START THE GAME
updatePet();
