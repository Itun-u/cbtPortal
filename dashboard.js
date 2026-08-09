import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import { auth } from "./firebase.js";


const userEmail = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");
const startExamBtn = document.getElementById("startExamBtn");


onAuthStateChanged(auth, (user) => {

    if (user) {

        console.log("Student is logged in:");
        console.log(user);

        userEmail.textContent = `Logged in as: ${user.email}`;

    } else {

        window.location.href = "index.html";

    }

});


logoutBtn.addEventListener("click", async () => {

    try {

        await signOut(auth);

        console.log("Student logged out.");

        window.location.href = "index.html";

    } catch (error) {

        console.log(error);

    }

});


startExamBtn.addEventListener("click", () => {

    window.location.href = "instructions.html";

});