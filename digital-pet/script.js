class Pet {
  constructor(name, personality) {
    this.name = name;
    this.personality = personality;
    this.hungerLevel = 50;
    this.happinessLevel = 50;
  }

  feed() {
    this.hungerLevel = Math.max(0, this.hungerLevel - 20);
    this.happinessLevel = Math.min(100, this.happinessLevel + 5);
  }

  play() {
    let happinessBoost = 15;

    if (this.personality === "playful") happinessBoost = 25;
    if (this.personality === "lazy") happinessBoost = 10;
    if (this.personality === "angry") happinessBoost = 5;

    this.happinessLevel = Math.min(100, this.happinessLevel + happinessBoost);
    this.hungerLevel = Math.min(100, this.hungerLevel + 10);
  }

  isHungry() {
    return this.hungerLevel > 70;
  }

  isSad() {
    return this.happinessLevel < 30;
  }

  getStatus() {
    let mood = "😊 Happy";
    if (this.isHungry()) mood = "🍔 Hungry";
    if (this.isSad()) mood = "😢 Sad";

    return `
Name: ${this.name}
Personality: ${this.personality}
Hunger: ${this.hungerLevel}
Happiness: ${this.happinessLevel}
Mood: ${mood}
    `;
  }
}

// Load from localStorage or create new pet
let petData = JSON.parse(localStorage.getItem("pet"));

let myPet = petData
  ? Object.assign(new Pet(), petData)
  : new Pet("Buddy", "playful");

function updateUI() {
  document.getElementById("status").innerText = myPet.getStatus();
  localStorage.setItem("pet", JSON.stringify(myPet));
}

function feedPet() {
  myPet.feed();
  updateUI();
}

function playWithPet() {
  myPet.play();
  updateUI();
}

// Hunger increases over time
setInterval(() => {
  myPet.hungerLevel = Math.min(100, myPet.hungerLevel + 5);
  myPet.happinessLevel = Math.max(0, myPet.happinessLevel - 2);
  updateUI();
}, 5000);

updateUI();
