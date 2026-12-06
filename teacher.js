import {
    getDocs,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
// ==================================================
// NAPOLEON 1812 – UČITELSKÉ ROZHRANÍ
// ==================================================

import { app, TEACHER_EMAIL } from "./firebase-config.js";

import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    initializeAuth,
    inMemoryPersistence,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


// ==================================================
// NASTAVENÍ UČITELSKÉHO ÚČTU
// ==================================================

const TEACHER_UID = "YvMLxt44qhcivC0VNOIE1AmPse93";

const teacherApp = initializeApp(
    app.options,
    "napoleon-teacher"
);

const teacherAuth = initializeAuth(teacherApp, {
    persistence: inMemoryPersistence
});

const teacherDb = getFirestore(teacherApp);

const $ = id => document.getElementById(id);

let unsubscribePlayers = null;


// ==================================================
// BEZPEČNÉ ZOBRAZENÍ TEXTU
// ==================================================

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


// ==================================================
// PŘIHLAŠOVACÍ OBRAZOVKA
// ==================================================

function showLogin() {

    $("teacherLogin").hidden = false;

    $("teacherDashboard").hidden = true;

    $("teacherPassword").value = "";

}


// ==================================================
// UČITELSKÝ PANEL
// ==================================================

function showDashboard() {

    $("teacherLogin").hidden = true;

    $("teacherDashboard").hidden = false;

    $("loginError").hidden = true;

}


// ==================================================
// ZOBRAZENÍ CHYBY
// ==================================================

function showError(message) {

    $("loginError").textContent = message;

    $("loginError").hidden = false;

}


// ==================================================
// PŘIHLÁŠENÍ POMOCÍ HESLA
// ==================================================

$("teacherLoginForm").addEventListener(

    "submit",

    async event => {

        event.preventDefault();

        const password = $("teacherPassword").value;

        const button = $("teacherLoginButton");

        $("loginError").hidden = true;

        button.disabled = true;

        button.textContent = "PŘIHLAŠOVÁNÍ...";

        try {

            const credential =
                await signInWithEmailAndPassword(

                    teacherAuth,

                    TEACHER_EMAIL,

                    password

                );

            if (credential.user.uid !== TEACHER_UID) {

                await signOut(teacherAuth);

                showError(
                    "Tento účet nemá oprávnění učitele."
                );

                return;

            }

            $("teacherPassword").value = "";

        } catch (error) {

            console.error(error);

            showError(

                "Nesprávné heslo nebo chyba připojení."

            );

        } finally {

            button.disabled = false;

            button.textContent = "PŘIHLÁSIT SE";

        }

    }

);


// ==================================================
// SLEDOVÁNÍ STAVU PŘIHLÁŠENÍ
// ==================================================

onAuthStateChanged(

    teacherAuth,

    user => {

        if (user && user.uid === TEACHER_UID) {

            showDashboard();

            listenToPlayers();

        } else {

            stopListening();

            showLogin();

        }

    }

);


// ==================================================
// AUTOMATICKÉ NAČÍTÁNÍ ŽÁKŮ
// ==================================================

function listenToPlayers() {

    stopListening();

    $("connectionStatus").textContent =

        "Připojování k databázi...";

    unsubscribePlayers = onSnapshot(

        collection(teacherDb, "players"),

        { includeMetadataChanges: true },

        snapshot => {

            const players = snapshot.docs.map(

                document => ({

                    id: document.id,

                    ...document.data()

                })

            );

            renderPlayers(players);

            $("connectionStatus").textContent =
                snapshot.metadata.fromCache
                    ? "Poslední uložená data"
                    : "● Připojeno – živá data";

            $("connectionStatus").classList.remove(

                "error"

            );

        },

        error => {

            console.error(error);

            $("connectionStatus").textContent =

                "Nepodařilo se načíst výsledky žáků.";

            $("connectionStatus").classList.add(

                "error"

            );

            $("playersTableBody").innerHTML = `

                <tr>

                    <td colspan="3">

                        Výsledky nejsou dostupné.

                    </td>

                </tr>

            `;

        }

    );

}


// ==================================================
// UKONČENÍ SLEDOVÁNÍ
// ==================================================

function stopListening() {

    if (unsubscribePlayers) {

        unsubscribePlayers();

        unsubscribePlayers = null;

    }

}


// ==================================================
// VYKRESLENÍ TABULKY
// ==================================================

function renderPlayers(players) {

    const total = players.length;

    const finished = players.filter(

        player => player.completed === true

    ).length;

    const playing = total - finished;

    $("totalPlayers").textContent = total;

    $("playingPlayers").textContent = playing;

    $("finishedPlayers").textContent = finished;

    const table = $("playersTableBody");

    if (!players.length) {

        table.innerHTML = `

            <tr>

                <td colspan="3"
                    style="text-align:center;padding:35px;">

                    Zatím se nepřihlásil žádný velitel.

                </td>

            </tr>

        `;

        return;

    }


    // Seřazení hráčů podle postupu výpravou.

    players.sort((a, b) => {

        if (a.completed !== b.completed) {

            return Number(b.completed === true)
                - Number(a.completed === true);

        }

        if (a.chapter !== b.chapter) {

            return (Number(b.chapter) || 0)
                - (Number(a.chapter) || 0);

        }

        return (Number(b.soldiers) || 0)
            - (Number(a.soldiers) || 0);

    });


    table.innerHTML = players.map(player => {

        const starting = Math.max(
            1,
            Number(player.startingSoldiers) || 1000
        );

        const soldiers = Math.max(
            0,
            Math.min(
                starting,
                Number(player.soldiers) || 0
            )
        );

        const percentage = Math.round(

            soldiers / starting * 100

        );

        let color = "#496b4f";

        if (percentage <= 40) {

            color = "#943d36";

        } else if (percentage <= 70) {

            color = "#b89450";

        }

        const location = player.completed

            ? "✓ Dokončeno"

            : player.location || "Příprava";

        return `

            <tr>

                <td>

                    <strong>

                        ${escapeHTML(player.name)}

                    </strong>

                </td>

                <td class="${

                    player.completed

                        ? "status-finished"

                        : "status-playing"

                }">

                    ${escapeHTML(location)}

                </td>

                <td>

                    <strong>

                        ${soldiers.toLocaleString("cs-CZ")}

                        /

                        ${starting.toLocaleString("cs-CZ")}

                    </strong>

                    <span style="
                        color:#756b5e;
                        font-size:13px;
                        margin-left:8px;
                    ">

                        ${percentage} %

                    </span>

                    <div class="soldier-bar">

                        <div
                            class="soldier-bar-fill"
                            style="
                                width:${percentage}%;
                                background:${color};
                            "
                        ></div>

                    </div>

                </td>

            </tr>

        `;

    }).join("");

}


// ==================================================
// ODHLÁŠENÍ UČITELE
// ==================================================

$("logoutButton").addEventListener(

    "click",

    async () => {

        stopListening();

        $("playersTableBody").innerHTML = "";

        $("totalPlayers").textContent = "0";

        $("playingPlayers").textContent = "0";

        $("finishedPlayers").textContent = "0";

        try {

            await signOut(teacherAuth);

            showLogin();

        } catch (error) {

            console.error(error);

            $("connectionStatus").textContent =
                "Odhlášení se nezdařilo.";

        }

    }

);


// ==================================================
// KONEC UČITELSKÉHO ROZHRANÍ
// ==================================================
// ==================================================
// VYMAZÁNÍ VÝSLEDKŮ ŽÁKŮ
// ==================================================

$("clearPlayersButton").addEventListener("click", async () => {

    if (teacherAuth.currentUser?.uid !== TEACHER_UID) {
        return;
    }

    const confirmed = confirm(
        "Opravdu chceš vymazat všechny výsledky žáků? Tuto akci nelze vrátit zpět."
    );

    if (!confirmed) return;

    const button = $("clearPlayersButton");

    button.disabled = true;

    button.textContent = "Mažu výsledky...";

    try {

        const snapshot = await getDocs(
            collection(teacherDb, "players")
        );

        await Promise.all(
            snapshot.docs.map(item => deleteDoc(item.ref))
        );

        alert("Všechny výsledky byly vymazány.");

    } catch (error) {

        console.error(error);

        alert("Výsledky se nepodařilo úplně vymazat.");

    } finally {

        button.disabled = false;

        button.textContent = "Vymazat všechny výsledky";

    }

});