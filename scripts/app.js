const bolDebug = true;
const gameVersionMajor = 0
const gameVersionMinor = 1
const gameVersionPatch = 0
const saveVersion = 1

const gameState = {
    gameVersion: {
        major: 0,
        minor: 0,
        patch: 0,
        toString: ""
    },
    saveVersion: 1,
    round: 1,
    resouces: {
        population: 20,
        water: 150,
        food: 150,
        wood: 150
    },
    buildings: {
        house: {
            name: "A simple house", description: "You need somewhere to sleep", amount: 4, cost: { wood: 50 }, production: { }, consumption: {  }
        },
        waterCollector: {
            name: "Water collector", description: "Collects water", amount: 1, cost: { wood: 50 }, production: { water: 1 }, consumption: { food: 0.1 }
        },
        simpleGarden: {
            name: "Simple garden", description: "Growth food", amount: 0, cost: { wood: 50 }, production: { food: 1 }, consumption: { water: 0.1 }
        },
        lumberjack: {
            name: "Lumberjack", description: "Produces wood", amount: 0, cost: { wood: 50 }, production: { wood: 1 }, consumption: { food: 0.1 }
        }
    }
}

// main game
function nextRound() {
    gameState.round++;
    updateUiElementByAlias("game-round", gameState.round)
    productionOfWater();
}

// production
function productionOfWater() {
    let water = gameState.resouces.water;
    const waterCollectorsAmount = gameState.buildings.waterCollector.amount;
    const waterCollectorsProduction = gameState.buildings.waterCollector.production.water;
    const waterCollectorsProduced = waterCollectorsAmount * waterCollectorsProduction;
    water += waterCollectorsProduced;
    if (water != gameState.resouces.water) {
        gameState.resouces.water = water
        updateUiElementByAlias("water", water)
    }
}

// game logic
function canAfford() {

}

// update ui
function updateUiElementByAlias(aliasName, value) {
    const elements = document.querySelectorAll(`[data-alias="${aliasName}"]`)
    elements.forEach(el => {
        el.textContent = value
    })
}

// Helper functions
// general
function say(message) {
    console.log(message);
}

function addLog(message) {
      const historiyLog = document.getElementById("history-log");
      historiyLog.innerHTML = `<div>• ${message}</div>` + historiyLog.innerHTML;
    }

// 
function writeGameVersionToGameState() {
    gameState.gameVersion.major = gameVersionMajor;
    gameState.gameVersion.minor = gameVersionMinor;
    gameState.gameVersion.patch = gameVersionPatch;
    gameState.gameVersion.toString = `${gameState.gameVersion.major}.${gameState.gameVersion.minor}.${gameState.gameVersion.patch}`
}

// on load
function addVersionToFooter() {
    const gameVersionElement = document.getElementById('game-version');
    if (gameVersionElement) {
        gameVersionElement.textContent = gameState.gameVersion.toString;
    }
}


// Event listener
const nextRoundButton = document.getElementById('next-round-btn');
if (nextRoundButton) {
    nextRoundButton.addEventListener("click", nextRound);
}
// Initialising
say("Hello to Earth2");
addLog("Game startet");
writeGameVersionToGameState();
addVersionToFooter();