// ==========================
// Firebase Imports (STABLE VERSION)
// ==========================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";


// ==========================
// Firebase Config
// ==========================
const firebaseConfig = {
    apiKey: "AIzaSyANPWaFfEFj5nshRaFoxCMAOjVwE3wbt-A",
    authDomain: "foodie-website-b4887.firebaseapp.com",
    projectId: "foodie-website-b4887",
    storageBucket: "foodie-website-b4887.firebasestorage.app",
    messagingSenderId: "531327100872",
    appId: "1:531327100872:web:15c81a528d6749152b02fd",
    measurementId: "G-6NBX4WT371"
};


// ==========================
// INIT FIREBASE
// ==========================
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();


// ==========================
// DEVICE DETECTION (IMPORTANT)
// ==========================
function isMobileDevice() {
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}


// ==========================
// LOGIN HANDLER
// ==========================
window.addEventListener("DOMContentLoaded", () => {

    const googleLoginBtn = document.getElementById("googleLogin");

    if (!googleLoginBtn) {
        console.error("Google login button not found!");
        return;
    }

    googleLoginBtn.addEventListener("click", async () => {

        try {

            // ==========================
            // MOBILE → Redirect login
            // ==========================
            if (isMobileDevice()) {
                await signInWithRedirect(auth, provider);
                return;
            }

            // ==========================
            // DESKTOP → Popup login
            // ==========================
            const result = await signInWithPopup(auth, provider);
            const user = result.user;

            alert("Welcome " + user.displayName);
            console.log("User:", user);

        } catch (error) {
            console.error("Login error:", error.code, error.message);
            alert(error.message);
        }

    });


    // ==========================
    // HANDLE REDIRECT RESULT (MOBILE)
    // ==========================
    getRedirectResult(auth)
        .then((result) => {
            if (result && result.user) {
                const user = result.user;

                alert("Welcome " + user.displayName);
                console.log("Redirect login user:", user);
            }
        })
        .catch((error) => {
            console.error("Redirect error:", error);
        });

});