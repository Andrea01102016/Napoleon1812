import { auth, db } from "./firebase-config.js";

import {
    signInAnonymously,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import {
    chapters,
    historicalExplanation
} from "./chapters.js";
// ==================================================
// NAPOLEON 1812
// VÝPRAVA DO NEZNÁMA
// ==================================================


// ==================================================
// BASIC SETTINGS
// ==================================================

const $ = id => document.getElementById(id);

const STARTING_MONEY = 1000;

const WAGON_CAPACITY = 30;

const SUPPLY_TIME = 150;

const STORAGE_KEY = "napoleon1812_save_v1";

let supplyInterval = null;

let currentScreen = "welcomeScreen";

let player = null;


// ==================================================
// SUPPLY ITEMS
// ==================================================

const supplyItems = [

    {
        id: "food",
        name: "Potraviny",
        icon: "🥖",
        price: 25,
        description: "Zásoby potravin pro jednotku."
    },

    {
        id: "water",
        name: "Pitná voda",
        icon: "💧",
        price: 15,
        description: "Zásoby pitné vody."
    },

    {
        id: "clothes",
        name: "Teplé oblečení",
        icon: "🧥",
        price: 50,
        description: "Kabáty, rukavice a přikrývky."
    },

    {
        id: "medicine",
        name: "Léky a obvazy",
        icon: "🩹",
        price: 40,
        description: "Zdravotnické vybavení."
    },

    {
        id: "tents",
        name: "Stany",
        icon: "⛺",
        price: 40,
        description: "Přenosné přístřešky."
    },

    {
        id: "fodder",
        name: "Krmivo pro koně",
        icon: "🌾",
        price: 20,
        description: "Zásoby krmiva."
    },

    {
        id: "boots",
        name: "Náhradní obuv",
        icon: "🥾",
        price: 30,
        description: "Náhradní boty pro vojáky."
    },

    {
        id: "parts",
        name: "Součásti vozů",
        icon: "🛞",
        price: 35,
        description: "Materiál pro opravy vozů."
    }

];


// ==================================================
// HELPER FUNCTIONS
// ==================================================

function setText(id, value) {

    const element = $(id);

    if (element) {

        element.textContent = value;

    }

}


function escapeHTML(value) {

    return String(value ?? "").replace(

        /[&<>"']/g,

        character => ({

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        })[character]

    );

}


function clamp(value, minimum, maximum) {

    return Math.max(

        minimum,

        Math.min(maximum, value)

    );

}


function showScreen(screenId) {

    document.querySelectorAll(".screen")

        .forEach(screen => {

            screen.classList.remove("active");

        });

    $(screenId)?.classList.add("active");

    currentScreen = screenId;

    window.scrollTo({

        top: 0,

        behavior: "instant"

    });

}


// ==================================================
// PLAYER DATA
// ==================================================

function createPlayer(name) {

    return {

        id: crypto.randomUUID(),

        name: name,

        soldiers: 1000,

        startingSoldiers: 1000,

        horses: 100,

        startingHorses: 100,

        money: STARTING_MONEY,

        food: 100,

        water: 100,

        health: 100,

        morale: 100,

        wagonCapacity: WAGON_CAPACITY,

        chapter: 0,

        event: 0,

        stage: "intro",

        startedAt: Date.now(),

        finishedAt: null,

        supplyDeadline: null,

        suppliesLocked: false,

        supplyEndReason: null,

        completed: false,

        purchases: {

            food: 0,

            water: 0,

            clothes: 0,

            medicine: 0,

            tents: 0,

            fodder: 0,

            boots: 0,

            parts: 0

        },

        inventory: {

            food: 0,

            water: 0,

            clothes: 0,

            medicine: 0,

            tents: 0,

            fodder: 0,

            boots: 0,

            parts: 0

        },

        journal: [],

        decisions: [],

        visitedLocations: [],

        losses: {

            hunger: 0,

            thirst: 0,

            illness: 0,

            exhaustion: 0,

            battle: 0,

            cold: 0,

            other: 0

        }

    };

}


// ==================================================
// LOCAL SAVE
// ==================================================

function saveGame() {

    if (!player) return;

    try {

        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify(player)

        );

    } catch (error) {

        console.warn(

            "Nepodařilo se uložit hru:",

            error

        );

    }

}


function loadGame() {

    try {

        const saved = localStorage.getItem(

            STORAGE_KEY

        );

        if (!saved) return null;

        return JSON.parse(saved);

    } catch (error) {

        console.warn(

            "Nepodařilo se načíst hru:",

            error

        );

        return null;

    }

}


// ==================================================
// JOURNAL
// ==================================================

function addJournal(title, description, date = "") {

    if (!player) return;

    player.journal.push({

        title,

        description,

        date,

        timestamp: Date.now()

    });

    renderJournal();

    saveGame();

}


function renderJournal() {

    const container = $("commanderJournal");

    if (!container || !player) return;

    if (!player.journal.length) {

        container.innerHTML = `

            <p>Deník zatím neobsahuje žádné záznamy.</p>

        `;

        return;

    }

    container.innerHTML = player.journal.map(

        entry => `

            <div class="journal-entry">

                <div class="journal-date">

                    ${escapeHTML(entry.date)}

                </div>

                <strong>

                    ${escapeHTML(entry.title)}

                </strong>

                <p>

                    ${escapeHTML(entry.description)}

                </p>

            </div>

        `

    ).join("");

}


// ==================================================
// PLAYER LOGIN
// ==================================================

function loginCommander(event) {

    event.preventDefault();

    const name = $("commanderName")

        .value.trim();

    if (name.length < 2) {

        showMessage(

            "Jméno velitele",

            "Zadej alespoň dva znaky."

        );

        return;

    }

    player = createPlayer(name);

    saveGame();

    showIntroduction();

}


function showIntroduction() {

    if (!player) return;

    player.stage = "intro";

    setText(

        "introCommander",

        player.name

    );

    saveGame();

    showScreen("introScreen");

}


// ==================================================
// SUPPLY SHOP CALCULATIONS
// ==================================================

function getSpentMoney() {

    if (!player) return 0;

    return supplyItems.reduce(

        (total, item) => {

            return total +

                item.price *

                (player.purchases[item.id] || 0);

        },

        0

    );

}


function getRemainingMoney() {

    return STARTING_MONEY - getSpentMoney();

}


function getUsedCapacity() {

    if (!player) return 0;

    return Object.values(

        player.purchases

    ).reduce(

        (total, quantity) => total + quantity,

        0

    );

}


function canBuy(itemId) {

    if (!player) return false;

    if (player.suppliesLocked) return false;

    if (player.stage !== "supply") return false;

    if (Date.now() >= player.supplyDeadline) {

        return false;

    }

    const item = supplyItems.find(

        entry => entry.id === itemId

    );

    if (!item) return false;

    return (

        getRemainingMoney() >= item.price

        &&

        getUsedCapacity() < WAGON_CAPACITY

    );

}


// ==================================================
// BUY AND REMOVE ITEMS
// ==================================================

function buyItem(itemId) {

    if (!canBuy(itemId)) return;

    player.purchases[itemId] += 1;

    player.money = getRemainingMoney();

    saveGame();

    renderSupplyShop();

}


function removeItem(itemId) {

    if (!player || player.suppliesLocked) return;

    if (player.stage !== "supply") return;

    if (Date.now() >= player.supplyDeadline) return;

    if (!(player.purchases[itemId] > 0)) return;

    player.purchases[itemId] -= 1;

    player.money = getRemainingMoney();

    saveGame();

    renderSupplyShop();

}


// ==================================================
// RENDER SUPPLY SHOP
// ==================================================

function renderSupplyShop() {

    if (!player) return;

    setText(

        "remainingMoney",

        getRemainingMoney().toLocaleString("cs-CZ")

        + " 🪙"

    );

    setText(

        "wagonCapacity",

        `${getUsedCapacity()} / ${WAGON_CAPACITY}`

    );

    const container = $("supplyItems");

    container.innerHTML = supplyItems.map(item => {

        const quantity =

            player.purchases[item.id] || 0;

        return `

            <div class="supply-card ${

                quantity > 0 ? "selected" : ""

            }">

                <div class="supply-icon">

                    ${item.icon}

                </div>

                <h3>

                    ${escapeHTML(item.name)}

                </h3>

                <div style="
                    color:#756b5e;
                    font-size:13px;
                    line-height:1.4;
                    min-height:38px;
                    margin-bottom:10px;
                ">

                    ${escapeHTML(item.description)}

                </div>

                <div class="supply-price">

                    ${item.price} zlatých / balení

                </div>

                <div class="quantity-controls">

                    <button

                        type="button"

                        data-remove="${item.id}"

                        aria-label="Odebrat ${escapeHTML(item.name)}"

                        ${quantity <= 0 ? "disabled" : ""}

                    >

                        −

                    </button>

                    <span class="quantity-value">

                        ${quantity}

                    </span>

                    <button

                        type="button"

                        data-buy="${item.id}"

                        aria-label="Přidat ${escapeHTML(item.name)}"

                        ${!canBuy(item.id) ? "disabled" : ""}

                    >

                        +

                    </button>

                </div>

            </div>

        `;

    }).join("");

    container.querySelectorAll("[data-buy]")

        .forEach(button => {

            button.addEventListener(

                "click",

                () => buyItem(button.dataset.buy)

            );

        });

    container.querySelectorAll("[data-remove]")

        .forEach(button => {

            button.addEventListener(

                "click",

                () => removeItem(button.dataset.remove)

            );

        });

}


// ==================================================
// SUPPLY TIMER
// ==================================================

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const remainder = seconds % 60;

    return (

        String(minutes).padStart(2, "0")

        + ":"

        + String(remainder).padStart(2, "0")

    );

}


function updateSupplyTimer() {

    if (!player || player.suppliesLocked) return;

    const remaining = Math.max(

        0,

        Math.ceil(

            (player.supplyDeadline - Date.now())

            / 1000

        )

    );

    const timer = $("supplyTimer");

    const progress = $("timerProgress");

    timer.textContent = formatTime(remaining);

    timer.classList.remove(

        "warning",

        "danger",

        "critical"

    );

    progress.style.width =

        `${remaining / SUPPLY_TIME * 100}%`;

    if (remaining <= 10) {

        timer.classList.add("critical");

        progress.style.background = "#943d36";

    } else if (remaining <= 30) {

        timer.classList.add("danger");

        progress.style.background = "#b54b3c";

    } else if (remaining <= 60) {

        timer.classList.add("warning");

        progress.style.background = "#c18a43";

    } else {

        progress.style.background = "#92733f";

    }

    if (remaining <= 0) {

        finishSupplyPreparation(true);

    }

}


function startSupplyTimer() {

    clearInterval(supplyInterval);

    updateSupplyTimer();

    if (player && player.stage === "supply") {

        supplyInterval = setInterval(

            updateSupplyTimer,

            200

        );

    }

}


// ==================================================
// OPEN SUPPLY SHOP
// ==================================================

function openSupplyShop() {

    if (!player || player.suppliesLocked) return;

    player.stage = "supply";

    if (!player.supplyDeadline) {

        player.supplyDeadline =

            Date.now() + SUPPLY_TIME * 1000;

    }

    saveGame();

    showScreen("supplyScreen");

    renderSupplyShop();

    startSupplyTimer();

}


// ==================================================
// FINISH PREPARATION
// ==================================================

function finishSupplyPreparation(timeExpired = false) {

    if (!player || player.suppliesLocked) return;

    clearInterval(supplyInterval);

    supplyInterval = null;

    player.suppliesLocked = true;

    player.supplyEndReason = timeExpired

        ? "timeout"

        : "manual";

    player.money = getRemainingMoney();

    player.inventory = {

        ...player.purchases

    };

    player.stage = "ready";

    player.chapter = 1;

    player.event = 0;

    addJournal(

        "Příprava jednotky",

        `Jednotka byla vybavena ${getUsedCapacity()} baleními zásob. Zbývající rozpočet: ${player.money} zlatých.`,

        "Červen 1812"

    );

    saveGame();

    showDepartureMessage();

}


function showDepartureMessage() {

    if (!player) return;

    const expired =

        player.supplyEndReason === "timeout";

    showMessage(

        expired

            ? "Čas příprav vypršel!"

            : "Jednotka je připravena",

        expired

            ? "Císař vydal rozkaz k pochodu. Další vybavení již není možné nakoupit. Vaše výprava začíná."

            : "Zásobovací vozy jsou připravené. Císař vydal rozkaz k pochodu. Vaše výprava začíná.",

        () => startCampaign()

    );

}


// ==================================================
// MESSAGE DIALOG
// ==================================================

let messageCallback = null;


function showMessage(title, description, callback = null) {

    setText(

        "messageTitle",

        title

    );

    setText(

        "messageText",

        description

    );

    messageCallback = callback;

    const dialog = $("messageDialog");

    if (!dialog.open) {

        dialog.showModal();

    }

}


function closeMessage() {

    $("messageDialog").close();

    const callback = messageCallback;

    messageCallback = null;

    if (typeof callback === "function") {

        callback();

    }

}


// ==================================================
// ARMY STATISTICS
// ==================================================

function renderArmyStatistics() {

    if (!player) return;

    setText(

        "soldierCount",

        player.soldiers.toLocaleString("cs-CZ")

    );

    setText(

        "horseCount",

        player.horses

    );

    setText(

        "foodLevel",

        `${player.food} %`

    );

    setText(

        "waterLevel",

        `${player.water} %`

    );

    setText(

        "healthLevel",

        `${player.health} %`

    );

    setText(

        "moraleLevel",

        `${player.morale} %`

    );

    const values = {

        soldierCount: player.soldiers / 10,

        horseCount: player.horses,

        foodLevel: player.food,

        waterLevel: player.water,

        healthLevel: player.health,

        moraleLevel: player.morale

    };

    Object.entries(values).forEach(

        ([id, value]) => {

            $(id)?.classList.toggle(

                "low",

                value <= 30

            );

        }

    );

}


// ==================================================
// ARMY INVENTORY
// ==================================================

function renderArmyInventory() {

    if (!player) return;

    $("armyInventory").innerHTML = supplyItems.map(

        item => {

            const quantity =

                player.inventory[item.id] || 0;

            return `

                <div class="inventory-item ${

                    quantity <= 0 ? "empty" : ""

                }">

                    <div class="inventory-item-icon">

                        ${item.icon}

                    </div>

                    <div class="inventory-item-name">

                        ${escapeHTML(item.name)}

                    </div>

                    <strong class="inventory-item-count">

                        ${quantity}

                    </strong>

                </div>

            `;

        }

    ).join("");

}


// ==================================================
// CHAPTER PROGRESS
// ==================================================

function renderChapterProgress() {

    if (!player) return;

    $("chapterProgress").innerHTML =

        Array.from(

            { length: 8 },

            (_, index) => {

                const completed =

                    index < player.chapter;

                const current =

                    index === player.chapter;

                return `

                    <span class="progress-dot ${

                        completed

                            ? "completed"

                            : current

                                ? "current"

                                : ""

                    }"></span>

                `;

            }

        ).join("");

}


// ==================================================
// START CAMPAIGN
// ==================================================

function startCampaign() {

    if (!player || !player.suppliesLocked) return;

    player.stage = "campaign";

    saveGame();

    showScreen("campaignScreen");

    renderArmyStatistics();

    renderArmyInventory();

    renderChapterProgress();

    renderJournal();

    document.body.dataset.weather = "summer";

    $("campaignScene").dataset.scene = "niemen";

    setText(

        "campaignDate",

        "ČERVEN 1812"

    );

    setText(

        "campaignLocation",

        "Řeka Němen"

    );

    setText(

        "sceneTemperature",

        "Letní počasí"

    );

    setText(

        "sceneWeatherText",

        "Začátek výpravy"

    );

    setText(

        "eventNumber",

        "KAPITOLA 2"

    );

    setText(

        "eventTitle",

        "Překročení Němenu"

    );

    setText(

        "eventDescription",

        "Tvoje jednotka dorazila k řece Němen. Rozsáhlá Napoleonova armáda zahajuje výpravu do Ruska. Muži jsou plní očekávání a připraveni pokračovat v pochodu."

    );

    $("decisionOptions").innerHTML = `

        <div class="notice">

            Tato kapitola bude doplněna v další fázi tvorby hry.

        </div>

    `;

    $("campaignMap").innerHTML = `

        <div style="
            min-height:260px;
            display:grid;
            place-items:center;
            padding:20px;
            color:#756b5e;
            text-align:center;
        ">

            Geografická mapa výpravy

        </div>

    `;

}


// ==================================================
// RESTORE GAME
// ==================================================

function restoreGame() {

    const saved = loadGame();

    if (!saved) {

        showScreen("welcomeScreen");

        return;

    }

    player = saved;

    if (player.stage === "intro") {

        showIntroduction();

        return;

    }

    if (player.stage === "supply") {

        openSupplyShop();

        return;

    }

    if (player.stage === "ready") {

        showDepartureMessage();

        return;

    }

    if (player.stage === "campaign") {

        startCampaign();

        return;

    }

    showScreen("welcomeScreen");

}


// ==================================================
// INITIALIZATION
// ==================================================

function initializeGame() {

    $("loginForm").addEventListener(

        "submit",

        loginCommander

    );

    $("openSupplyButton").addEventListener(

        "click",

        openSupplyShop

    );

    $("startCampaignButton").addEventListener(

        "click",

        () => {

            if (Date.now() >= player.supplyDeadline) {

                finishSupplyPreparation(true);

            } else {

                finishSupplyPreparation(false);

            }

        }

    );

    $("closeMessageButton").addEventListener(

        "click",

        closeMessage

    );

    $("messageDialog").addEventListener(

        "cancel",

        event => {

            event.preventDefault();

        }

    );

    $("teacherButton").addEventListener(

        "click",

        () => {

            showMessage(

                "Učitelský režim",

                "Učitelské rozhraní zatím není aktivní."

            );

        }

    );

    document.addEventListener(

        "visibilitychange",

        () => {

            if (

                player?.stage === "supply"

                && !player.suppliesLocked

            ) {

                updateSupplyTimer();

            }

        }

    );

    restoreGame();

    console.log("Napoleon 1812 – Game loaded.");

}


// ==================================================
// CAMPAIGN ENGINE – COMPLETE GAMEPLAY
// ==================================================

const equipmentCapacity = {

    food: 10,
    water: 10,
    clothes: 100,
    medicine: 50,
    tents: 100,
    fodder: 20,
    boots: 100,
    parts: 1

};

const statisticNames = {

    soldiers: "Vojáci",
    horses: "Koně",
    food: "Potraviny",
    water: "Voda",
    health: "Zdraví",
    morale: "Morálka"

};

const lossNames = {

    hunger: "Hlad",
    thirst: "Nedostatek vody",
    illness: "Nemoci",
    exhaustion: "Vyčerpání",
    battle: "Bojové ztráty",
    cold: "Chlad",
    other: "Ostatní příčiny"

};


// ==================================================
// PLAYER DATA EXTENSION
// ==================================================

function prepareCampaignData() {

    if (!player) return;

    player.flags = player.flags || {};

    player.equipment = player.equipment || {

        clothedSoldiers: 0,
        equippedWithBoots: 0

    };

    player.pendingResult =
        player.pendingResult || null;

    player.losses = player.losses || {};

    Object.keys(lossNames).forEach(key => {

        player.losses[key] =
            player.losses[key] || 0;

    });

    player.decisions = player.decisions || [];

    player.visitedLocations =
        player.visitedLocations || [];

}


// ==================================================
// CURRENT CHAPTER AND EVENT
// ==================================================

function getCurrentChapter() {

    return chapters[player.chapter - 1];

}


function getCurrentEvent() {

    const chapter = getCurrentChapter();

    return chapter?.events[player.event];

}


// ==================================================
// STATISTIC CHANGES
// ==================================================

function applyEffects(effects = {}) {

    Object.entries(effects).forEach(

        ([key, amount]) => {

            if (typeof player[key] !== "number") {

                return;

            }

            let maximum = 100;

            if (key === "soldiers") {

                maximum = player.startingSoldiers;

            }

            if (key === "horses") {

                maximum = player.startingHorses;

            }

            player[key] = clamp(

                Math.round(player[key] + amount),

                0,

                maximum

            );

        }

    );

}


// ==================================================
// UNIT LOSSES
// ==================================================

function loseSoldiers(reason, amount) {

    const actualLoss = Math.min(

        Math.max(0, Math.round(amount)),

        player.soldiers

    );

    player.soldiers -= actualLoss;

    player.losses[reason] =

        (player.losses[reason] || 0)

        + actualLoss;

    player.equipment.clothedSoldiers = Math.min(

        player.equipment.clothedSoldiers,

        player.soldiers

    );

    player.equipment.equippedWithBoots = Math.min(

        player.equipment.equippedWithBoots,

        player.soldiers

    );

    return actualLoss;

}


function applyLosses(losses = {}) {

    Object.entries(losses).forEach(

        ([reason, amount]) => {

            const scale =

                player.soldiers /

                player.startingSoldiers;

            loseSoldiers(

                reason,

                amount * scale

            );

        }

    );

}


// ==================================================
// INVENTORY MANAGEMENT
// ==================================================

function consumeSupplies(requirements = {}) {

    let totalRequired = 0;

    let totalProvided = 0;

    const consumed = [];

    Object.entries(requirements).forEach(

        ([id, requested]) => {

            const available =

                player.inventory[id] || 0;

            let required = requested;

            // Adjust equipment requirements
            // to the current size of the unit.

            if (id === "clothes") {

                required = Math.min(

                    requested,

                    Math.ceil(

                        Math.max(

                            0,

                            player.soldiers -

                            player.equipment.clothedSoldiers

                        ) / 100

                    )

                );

            }

            if (id === "boots") {

                required = Math.min(

                    requested,

                    Math.ceil(

                        Math.max(

                            0,

                            player.soldiers -

                            player.equipment.equippedWithBoots

                        ) / 100

                    )

                );

            }

            if (id === "fodder") {

                required = Math.min(

                    requested,

                    Math.ceil(player.horses / 20)

                );

            }

            if (id === "tents") {

                required = Math.min(

                    requested,

                    Math.ceil(player.soldiers / 100)

                );

            }

            const used = Math.min(

                available,

                required

            );

            totalRequired += required;

            totalProvided += used;

            player.inventory[id] -= used;

            if (used > 0) {

                consumed.push({

                    id,

                    quantity: used

                });

            }

            if (id === "food") {

                player.food = clamp(

                    player.food + used * 10,

                    0,

                    100

                );

            }

            if (id === "water") {

                player.water = clamp(

                    player.water + used * 10,

                    0,

                    100

                );

            }

            if (id === "clothes") {

                player.equipment.clothedSoldiers =

                    Math.min(

                        player.soldiers,

                        player.equipment.clothedSoldiers

                        + used * 100

                    );

            }

            if (id === "boots") {

                player.equipment.equippedWithBoots =

                    Math.min(

                        player.soldiers,

                        player.equipment.equippedWithBoots

                        + used * 100

                    );

            }

        }

    );

    return {

        complete:

            totalProvided === totalRequired,

        ratio:

            totalRequired === 0

                ? 1

                : totalProvided / totalRequired,

        consumed

    };

}


function gainSupplies(items = {}) {

    Object.entries(items).forEach(

        ([id, quantity]) => {

            const occupied = Object.values(

                player.inventory

            ).reduce(

                (sum, value) => sum + value,

                0

            );

            const freeSpace = Math.max(

                0,

                player.wagonCapacity - occupied

            );

            const gained = Math.min(

                quantity,

                freeSpace

            );

            player.inventory[id] =

                (player.inventory[id] || 0)

                + gained;

        }

    );

}


function discardSupplies(amount) {

    const discarded = [];

    for (let i = 0; i < amount; i++) {

        const available = Object.entries(

            player.inventory

        ).filter(

            ([id, quantity]) => quantity > 0

        );

        if (!available.length) break;

        // Remove a package from the most
        // numerous category of supplies.

        available.sort(

            (a, b) => b[1] - a[1]

        );

        const id = available[0][0];

        player.inventory[id] -= 1;

        discarded.push(id);

    }

    return discarded;

}


// ==================================================
// AUTOMATIC USE OF FOOD AND WATER
// ==================================================

function useEmergencyReserves() {

    const used = [];

    ["food", "water"].forEach(id => {

        let quantity = 0;

        while (

            player[id] < 30

            && player.inventory[id] > 0

        ) {

            player.inventory[id] -= 1;

            player[id] = clamp(

                player[id] + 10,

                0,

                100

            );

            quantity += 1;

        }

        if (quantity > 0) {

            used.push({

                id,

                quantity

            });

        }

    });

    return used;

}


// ==================================================
// WEATHER AND LONG-TERM CONSEQUENCES
// ==================================================

function applyEnvironmentalEffects(weather) {

    const messages = [];

    const coldWeather = [

        "cold",
        "snow",
        "blizzard"

    ].includes(weather);

    if (coldWeather && player.soldiers > 0) {

        const protection = clamp(

            player.equipment.clothedSoldiers

            / player.soldiers,

            0,

            1

        );

        const severity =

            weather === "blizzard"

                ? 18

                : weather === "snow"

                    ? 12

                    : 5;

        const coldDamage = Math.round(

            severity * (1 - protection * 0.8)

        );

        applyEffects({

            health: -coldDamage

        });

        const coldLoss = loseSoldiers(

            "cold",

            player.soldiers

            * (coldDamage / 100)

            * 0.35

        );

        if (coldLoss > 0) {

            messages.push(

                `Chlad oslabil jednotku. ${coldLoss} mužů již nemůže pokračovat.`

            );

        }

    }

    if (player.food <= 15) {

        applyEffects({

            health: -8,

            morale: -6

        });

        const lost = loseSoldiers(

            "hunger",

            player.soldiers * 0.045

        );

        if (lost > 0) {

            messages.push(

                `Nedostatek potravin: ${lost} mužů nemůže pokračovat.`

            );

        }

    }

    if (player.water <= 15) {

        applyEffects({

            health: -10,

            morale: -5

        });

        const lost = loseSoldiers(

            "thirst",

            player.soldiers * 0.035

        );

        if (lost > 0) {

            messages.push(

                `Nedostatek vody: ${lost} mužů nemůže pokračovat.`

            );

        }

    }

    if (player.health <= 25) {

        const lost = loseSoldiers(

            "illness",

            player.soldiers * 0.035

        );

        if (lost > 0) {

            messages.push(

                `Špatný zdravotní stav oslabil jednotku o dalších ${lost} mužů.`

            );

        }

    }

    if (player.morale <= 20) {

        const lost = loseSoldiers(

            "exhaustion",

            player.soldiers * 0.02

        );

        if (lost > 0) {

            messages.push(

                `Vyčerpání a nízká morálka: jednotku opustilo ${lost} mužů.`

            );

        }

    }

    return messages;

}


// ==================================================
// STATISTICS SNAPSHOT
// ==================================================

function getArmySnapshot() {

    return {

        soldiers: player.soldiers,

        horses: player.horses,

        food: player.food,

        water: player.water,

        health: player.health,

        morale: player.morale

    };

}


// ==================================================
// RENDER DECISION CONSEQUENCES
// ==================================================

function renderEffects(before, after) {

    return Object.keys(statisticNames).map(key => {

        const difference =

            after[key] - before[key];

        if (difference === 0) return "";

        const positive = difference > 0;

        const suffix =

            ["soldiers", "horses"].includes(key)

                ? ""

                : " p. b.";

        return `

            <div style="
                display:flex;
                justify-content:space-between;
                gap:12px;
                padding:8px 0;
                border-bottom:1px solid #c9bda4;
            ">

                <span>

                    ${statisticNames[key]}

                </span>

                <strong class="${

                    positive

                        ? "effect-positive"

                        : "effect-negative"

                }">

                    ${positive ? "+" : ""}${difference}${suffix}

                </strong>

            </div>

        `;

    }).join("");

}


// ==================================================
// SHOW CURRENT CHAPTER
// ==================================================

function renderCampaignEvent() {

    prepareCampaignData();

    const chapter = getCurrentChapter();

    const event = getCurrentEvent();

    if (!chapter || !event) {

        finishCampaign();

        return;

    }

    const weather =

        event.weather || chapter.weather;

    const scene =

        event.scene || chapter.scene;

    const date =

        event.date || chapter.date;

    document.body.dataset.weather = weather;

    $("campaignScene").dataset.scene = scene;

    setText("campaignDate", date);

    setText("campaignLocation", chapter.location);

    setText(

        "sceneTemperature",

        event.temperature || chapter.temperature

    );

    setText(

        "sceneWeatherText",

        chapter.name

    );

    setText(

        "eventNumber",

        `KAPITOLA ${chapter.number} · SITUACE ${player.event + 1}/${chapter.events.length}`

    );

    setText("eventTitle", event.title);

    setText("eventDescription", event.description);

    chapter.mapLocations.forEach(location => {

        if (!player.visitedLocations.includes(location)) {

            player.visitedLocations.push(location);

        }

    });

    renderArmyStatistics();

    renderArmyInventory();

    renderChapterProgress();

    renderJournal();

    $("decisionResult").hidden = true;

    $("nextEventButton").hidden = true;

    $("decisionOptions").innerHTML =

        event.options.map(

            (option, index) => `

                <button

                    class="decision-button"

                    data-choice="${index}"

                >

                    <strong>

                        ${String.fromCharCode(65 + index)}.

                    </strong>

                    ${escapeHTML(option.text)}

                </button>

            `

        ).join("");

    $("decisionOptions")

        .querySelectorAll("[data-choice]")

        .forEach(button => {

            button.onclick = () => {

                makeDecision(

                    Number(button.dataset.choice)

                );

            };

        });

    $("campaignMap").innerHTML = `

        <div style="
            min-height:260px;
            display:grid;
            place-items:center;
            padding:20px;
            text-align:center;
        ">

            <div>

                <h3>${escapeHTML(chapter.location)}</h3>

                <p>Geografická mapa bude doplněna.</p>

            </div>

        </div>

    `;

    if (typeof window.renderCampaignMap === "function") {

        window.renderCampaignMap(

            player.visitedLocations

        );

    }

    if (typeof window.setCampaignWeather === "function") {

        window.setCampaignWeather(weather);

    }

    if (player.pendingResult) {

        showSavedDecisionResult();

    }

    saveGame();

}


// ==================================================
// MAKE DECISION
// ==================================================

function makeDecision(index) {

    if (!player || player.pendingResult) return;

    const chapter = getCurrentChapter();

    const event = getCurrentEvent();

    const option = event?.options[index];

    if (!option) return;

    const before = getArmySnapshot();

    const messages = [];

    const weather =

        event.weather || chapter.weather;

    // Fixed historical circumstances.

    applyEffects(event.baseEffects);

    applyLosses(event.losses);

    // Check available equipment.

    const supplies = consumeSupplies(

        option.consume || {}

    );

    // Positive effects are proportional to
    // the equipment actually available.

    const adjustedEffects = {};

    Object.entries(

        option.effects || {}

    ).forEach(([key, amount]) => {

        adjustedEffects[key] =

            amount > 0 && option.consume

                ? Math.round(amount * supplies.ratio)

                : amount;

    });

    applyEffects(adjustedEffects);

    if (!supplies.complete) {

        messages.push(

            "Nemáš dostatek požadovaného vybavení. Pomoc byla pouze částečná."

        );

        const missing = {};

        Object.entries(

            option.missingEffects || {}

        ).forEach(([key, value]) => {

            missing[key] = Math.round(

                value * (1 - supplies.ratio)

            );

        });

        applyEffects(missing);

    }

    if (option.flags && supplies.ratio > 0) {

        Object.assign(

            player.flags,

            option.flags

        );

    }

    applyLosses(option.losses);

    if (option.gainSupplies) {

        gainSupplies(option.gainSupplies);

    }

    if (option.loseSupplies) {

        const discarded = discardSupplies(

            option.loseSupplies

        );

        if (discarded.length > 0) {

            messages.push(

                `Jednotka přišla o ${discarded.length} balení vybavení.`

            );

        }

    }

    const emergencySupplies =

        useEmergencyReserves();

    const usedSupplies = [

        ...supplies.consumed,

        ...emergencySupplies

    ];

    usedSupplies.forEach(entry => {

        const item = supplyItems.find(

            i => i.id === entry.id

        );

        messages.push(

            `Spotřebováno: ${item?.name || entry.id} – ${entry.quantity} bal.`

        );

    });

    const weatherMessages =

        applyEnvironmentalEffects(weather);

    messages.push(...weatherMessages);

    const after = getArmySnapshot();

    player.pendingResult = {

        index,

        title: event.title,

        description: option.result,

        messages,

        before,

        after

    };

    player.decisions.push({

        chapter: chapter.number,

        event: event.id,

        title: event.title,

        choice: option.text,

        before,

        after

    });

    player.journal.push({

        title: event.title,

        description:

            option.text + " " +

            option.result,

        date: event.date || chapter.date,

        timestamp: Date.now()

    });

    saveGame();

    showSavedDecisionResult();

}


// ==================================================
// SHOW SAVED DECISION
// ==================================================

function showSavedDecisionResult() {

    const result = player.pendingResult;

    if (!result) return;

    $("decisionOptions")

        .querySelectorAll("[data-choice]")

        .forEach(button => {

            button.disabled = true;

            button.classList.toggle(

                "selected",

                Number(button.dataset.choice)

                === result.index

            );

        });

    $("decisionResult").innerHTML = `

        <h3>Následky rozhodnutí</h3>

        <p>

            ${escapeHTML(result.description)}

        </p>

        ${renderEffects(result.before, result.after)}

        ${result.messages.map(message => `

            <p>

                ${escapeHTML(message)}

            </p>

        `).join("")}

    `;

    $("decisionResult").hidden = false;

    $("nextEventButton").hidden = false;

    renderArmyStatistics();

    renderArmyInventory();

    renderJournal();

}


// ==================================================
// ADVANCE TO NEXT EVENT
// ==================================================

function nextCampaignEvent() {

    if (!player?.pendingResult) return;

    player.pendingResult = null;

    player.event += 1;

    const chapter = getCurrentChapter();

    if (player.event >= chapter.events.length) {

        player.chapter += 1;

        player.event = 0;

    }

    if (player.chapter > chapters.length) {

        finishCampaign();

        return;

    }

    saveGame();

    renderCampaignEvent();

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// ==================================================
// NEW CAMPAIGN INITIALIZATION
// ==================================================

startCampaign = function() {

    if (!player || !player.suppliesLocked) return;

    prepareCampaignData();

    player.stage = "campaign";

    if (player.chapter < 1) {

        player.chapter = 1;

    }

    saveGame();

    showScreen("campaignScreen");

    renderCampaignEvent();

};


// ==================================================
// IMPROVED INVENTORY
// ==================================================

renderArmyInventory = function() {

    if (!player) return;

    prepareCampaignData();

    $("armyInventory").innerHTML =

        supplyItems.map(item => {

            const quantity =

                player.inventory[item.id] || 0;

            const descriptions = {

                food: "+10 bodů zásob / bal.",

                water: "+10 bodů vody / bal.",

                clothes: "100 mužů / bal.",

                medicine: "50 mužů / bal.",

                tents: "100 mužů / bal.",

                fodder: "20 koní / bal.",

                boots: "100 mužů / bal.",

                parts: "1 oprava / bal."

            };

            return `

                <div class="inventory-item ${

                    quantity === 0 ? "empty" : ""

                }">

                    <div class="inventory-item-icon">

                        ${item.icon}

                    </div>

                    <div class="inventory-item-name">

                        ${escapeHTML(item.name)}

                    </div>

                    <strong class="inventory-item-count">

                        ${quantity} bal.

                    </strong>

                    <small style="
                        display:block;
                        font-size:11px;
                        margin-top:5px;
                        color:#756b5e;
                    ">

                        ${descriptions[item.id]}

                    </small>

                </div>

            `;

        }).join("");

    $("armyInventory").insertAdjacentHTML(

        "afterend",

        ""

    );

    let protection = $("armyProtection");

    if (!protection) {

        protection = document.createElement("div");

        protection.id = "armyProtection";

        protection.style.cssText = `

            padding:15px;

            margin-top:15px;

            background:#faf4e5;

            border:1px solid #c9bda4;

            border-radius:6px;

            line-height:1.7;

        `;

        $("armyInventory").after(protection);

    }

    protection.innerHTML = `

        <strong>Ochrana jednotky</strong>

        <br>

        🧥 Teplé oblečení:

        ${player.equipment.clothedSoldiers}

        / ${player.soldiers} mužů

        <br>

        🥾 Náhradní obuv rozdána:

        ${player.equipment.equippedWithBoots}

        / ${player.soldiers} mužů

    `;

};


// ==================================================
// FINAL RESULTS
// ==================================================

function finishCampaign() {

    prepareCampaignData();

    player.stage = "result";

    player.completed = true;

    player.finishedAt =

        player.finishedAt || Date.now();

    saveGame();

    renderFinalResults();

}


function renderFinalResults() {

    showScreen("resultScreen");

    const survivors = player.soldiers;

    const missing =

        player.startingSoldiers - survivors;

    const percentage = Math.round(

        survivors / player.startingSoldiers * 100

    );

    setText(

        "resultCommander",

        `Velitel: ${player.name}`

    );

    $("finalStatistics").innerHTML = [

        {

            name: "Vojáci na začátku",

            value: player.startingSoldiers

        },

        {

            name: "Vojáci při návratu",

            value: survivors

        },

        {

            name: "Nevrátili se",

            value: missing

        }

    ].map(stat => `

        <div class="stat-box">

            <span>${stat.name}</span>

            <strong>${stat.value}</strong>

        </div>

    `).join("");

    $("finalArmyGraphic").innerHTML =

        Array.from(

            { length: 100 },

            (_, index) => `

                <div class="final-soldier ${

                    index >= percentage

                        ? "lost"

                        : ""

                }">

                    ♟

                </div>

            `

        ).join("");

    const lossEntries = Object.entries(

        player.losses

    ).sort((a, b) => b[1] - a[1]);

    $("finalAnalysis").innerHTML = `

        <h2>Osud tvé jednotky</h2>

        <p>

            Z původních ${player.startingSoldiers}

            mužů dokončilo výpravu

            ${survivors} mužů.

        </p>

        <h3>Příčiny úbytku jednotky</h3>

        ${lossEntries.map(([reason, value]) => `

            <div style="margin:15px 0;">

                <div style="
                    display:flex;
                    justify-content:space-between;
                ">

                    <span>

                        ${lossNames[reason] || reason}

                    </span>

                    <strong>${value}</strong>

                </div>

                <div style="
                    height:10px;
                    background:#ddd1b8;
                    border-radius:5px;
                    overflow:hidden;
                ">

                    <div style="
                        height:100%;
                        background:#943d36;
                        width:${

                            missing > 0

                                ? value / missing * 100

                                : 0

                        }%;
                    "></div>

                </div>

            </div>

        `).join("")}

        <p>

            Uvedené výsledky představují

            zjednodušenou herní simulaci.

            Nejde o skutečné historické údaje

            konkrétní jednotky.

        </p>

    `;

    $("historicalExplanation").innerHTML = `

        <h2>

            ${escapeHTML(historicalExplanation.title)}

        </h2>

        <p>

            ${escapeHTML(historicalExplanation.introduction)}

        </p>

        ${historicalExplanation.factors.map(factor => `

            <h3>

                ${escapeHTML(factor.title)}

            </h3>

            <p>

                ${escapeHTML(factor.text)}

            </p>

        `).join("")}

        <strong>

            ${escapeHTML(historicalExplanation.conclusion)}

        </strong>

    `;

    $("finalJournal").innerHTML = `

        <h2>Deník velitele</h2>

        ${player.journal.map(entry => `

            <div class="journal-entry">

                <div class="journal-date">

                    ${escapeHTML(entry.date)}

                </div>

                <strong>

                    ${escapeHTML(entry.title)}

                </strong>

                <p>

                    ${escapeHTML(entry.description)}

                </p>

            </div>

        `).join("")}

    `;

    $("finalMap").innerHTML = `

        <div style="
            padding:30px;
            text-align:center;
        ">

            Kompletní mapa výpravy

        </div>

    `;

    if (typeof window.renderCampaignMap === "function") {

        window.renderCampaignMap(

            player.visitedLocations,

            "finalMap"

        );

    }

}


// ==================================================
// IMPROVED RESTORE GAME
// ==================================================

const originalRestoreGame = restoreGame;

restoreGame = function() {

    const saved = loadGame();

    if (saved?.stage === "result") {

        player = saved;

        prepareCampaignData();

        renderFinalResults();

        return;

    }

    originalRestoreGame();

};


// ==================================================
// ADD EVENT LISTENERS
// ==================================================

$("nextEventButton").addEventListener(

    "click",

    nextCampaignEvent

);


// ==================================================
// INITIALIZE COMPLETE GAME
// ==================================================

initializeGame();


// ==================================================
// END OF CAMPAIGN ENGINE
// ==================================================();


// ==================================================
// END OF GAME ENGINE – PART 1
// ==================================================
// ==================================================
// RESTART HRY
// ==================================================

document.getElementById("restartGameButton").onclick = function () {

    if (!confirm("Opravdu chceš začít novou výpravu?")) {
        return;
    }

    clearInterval(supplyInterval);

    supplyInterval = null;

    localStorage.removeItem("napoleon1812_save_v1");

    player = null;

    document.getElementById("loginForm").reset();

    document.body.dataset.weather = "summer";

    document.getElementById("weatherLayer").innerHTML = "";

    document.getElementById("sceneWeather").innerHTML = "";

    showScreen("welcomeScreen");

};
// ==================================================
// FIREBASE – SYNCHRONIZACE HRÁČŮ
// ==================================================

let firebaseUser = null;

let firebaseReady = false;

let pendingSync = Promise.resolve();


// ==================================================
// PŘIHLÁŠENÍ ŽÁKA
// ==================================================

async function initializeFirebase() {

    try {

        await new Promise(resolve => {

            const unsubscribe = onAuthStateChanged(
                auth,
                () => {
                    unsubscribe();
                    resolve();
                }
            );

        });

        if (!auth.currentUser?.isAnonymous) {

            const credential =
                await signInAnonymously(auth);

            firebaseUser = credential.user;

        } else {

            firebaseUser = auth.currentUser;

        }

        firebaseReady = true;

        console.log("Firebase připojeno.");

        syncPlayerToFirebase();

    } catch (error) {

        console.error(
            "Chyba přihlášení Firebase:",
            error
        );

    }

}


// ==================================================
// AKTUÁLNÍ POLOHA HRÁČE
// ==================================================

function getPlayerLocation() {

    if (!player) return "";

    if (player.stage === "intro") {

        return "Úvodní rozkaz";

    }

    if (player.stage === "supply") {

        return "Nákup zásob";

    }

    if (player.stage === "ready") {

        return "Příprava dokončena";

    }

    if (player.stage === "result") {

        return "Dokončeno";

    }

    const chapter = getCurrentChapter();

    return chapter?.location || "Na cestě";

}


// ==================================================
// ULOŽENÍ DO FIRESTORE
// ==================================================

function syncPlayerToFirebase() {

    if (!firebaseReady || !firebaseUser || !player) {

        return;

    }

    const userId = firebaseUser.uid;

    const data = {

        name: player.name,

        attemptId: player.id,

        location: getPlayerLocation(),

        soldiers: player.soldiers,

        startingSoldiers: player.startingSoldiers,

        chapter: player.chapter,

        stage: player.stage,

        completed: player.completed,

        startedAt: player.startedAt,

        finishedAt: player.finishedAt || null

    };

    pendingSync = pendingSync

        .catch(() => {})

        .then(async () => {

            await setDoc(

                doc(db, "players", userId),

                {

                    ...data,

                    updatedAt: serverTimestamp()

                },

                { merge: true }

            );

        })

        .catch(error => {

            console.error(
                "Chyba ukládání do Firebase:",
                error
            );

        });

}


// ==================================================
// PROPOJENÍ S AUTOMATICKÝM UKLÁDÁNÍM
// ==================================================

const originalSaveGame = saveGame;

saveGame = function () {

    originalSaveGame();

    syncPlayerToFirebase();

};


// ==================================================
// OTEVŘENÍ UČITELSKÉHO ROZHRANÍ
// ==================================================

const oldTeacherButton = $("teacherButton");

const newTeacherButton =
    oldTeacherButton.cloneNode(true);

oldTeacherButton.replaceWith(newTeacherButton);

newTeacherButton.addEventListener("click", () => {

    window.open("ucitel.html", "_blank");

});


// ==================================================
// SPUŠTĚNÍ FIREBASE
// ==================================================

initializeFirebase();