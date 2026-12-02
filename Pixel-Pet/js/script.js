// PET STATS
let hunger = 50;
let happiness = 50;
// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");
const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");

// UPDATE THE GAME DISPLAY

function updatePet() {
hungerDisplay.textContent = hunger;
happinessDisplay.textContent = happiness;
}

// FEED YOUR PET
function feedPet() {
// Decrease hunger by 10
// Change the pet's face to:
// (ᴖᴥᴖ)
// Display a feeding message
// Update the game display
}

// PLAY WITH YOUR PET
function playPet() {
// Increase happiness by 10
// Increase hunger by 5
// Change the pet's face to:
// (✧ω✧)
// Display a playing message
// Update the game display

}

// GIVE YOUR PET LOVE
function lovePet() {
// Increase happiness by 10
// Change the pet's face to:
// (♥ω♥)
// Display a message
// Update the game display
}

// CONNECT BUTTONS TO FUNCTIONS
document.getElementById("feedBtn").addEventListener("click", feedPet);
document.getElementById("playBtn").addEventListener("click", playPet);
document.getElementById("loveBtn").addEventListener("click", lovePet);

// START THE GAME
updatePet();
