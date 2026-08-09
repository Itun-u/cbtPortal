import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";


const firebaseConfig = {
    apiKey: "AIzaSyCPx54borbmvz71FreLTBmS0_gM3XkOIJ4",
    authDomain: "cbtportal-b3845.firebaseapp.com",
    projectId: "cbtportal-b3845",
    storageBucket: "cbtportal-b3845.firebasestorage.app",
    messagingSenderId: "821127403095",
    appId: "1:821127403095:web:c9304f9bed7495f9ebb512"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

console.log(app);
console.log(auth);

