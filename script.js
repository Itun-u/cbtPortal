import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import { auth } from "./firebase.js";


const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", async () => {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    try {

        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        console.log("Login successful!");
        console.log(user);

        window.location.href = "dashboard.html";

    } catch (error) {

        console.log(error);

        if (error.code === "auth/invalid-credential") {

            alert("Incorrect email or password.");

        } else if (error.code === "auth/invalid-email") {

            alert("Please enter a valid email address.");

        } else {

            alert("Something went wrong. Please try again.");

        }

    }

});