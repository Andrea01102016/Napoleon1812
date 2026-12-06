// ==================================================
// NAPOLEON 1812 – FIREBASE CONFIGURATION
// ==================================================

import { initializeApp } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {

    apiKey: "AIzaSyDAAY8SjarI48LU_gJe5ooFqNDcds9uaic",

    authDomain: "napoleon1812-2a57a.firebaseapp.com",

    projectId: "napoleon1812-2a57a",

    storageBucket: "napoleon1812-2a57a.firebasestorage.app",

    messagingSenderId: "7847559426",

    appId: "1:7847559426:web:a4a367270a594f5d8a821b"

};

// Inicializace Firebase

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

// Přednastavený e-mail učitele

const TEACHER_EMAIL = "ucitel@napoleon1812.example";

// Export

export { app, auth, db, TEACHER_EMAIL };