import {
    createUserWithEmailAndPassword,
    sendEmailVerification
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import { auth } from "./firebase.js";


const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", async () => {

    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    try {

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        await sendEmailVerification(user);

        alert(
            "Account created successfully!\n\n" +
            "A verification email has been sent to " +
            email +
            ". Please verify your email before logging in."
        );

        console.log("Account created:", user);

        window.location.href = "index.html";

    } catch (error) {

        console.log(error);

        if (error.code === "auth/email-already-in-use") {

            alert("This email is already registered. Please login instead.");

        } else if (error.code === "auth/invalid-email") {

            alert("Please enter a valid email address.");

        } else if (error.code === "auth/weak-password") {

            alert("Password must be at least 6 characters.");

        } else {

            alert("Something went wrong. Please try again.");

        }

    }

});