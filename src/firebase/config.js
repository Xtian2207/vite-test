// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAhM-dpu4CuCLjSKix-tTqQ-hdGc8qp_WI",
    authDomain: "tianshop-5fdee.firebaseapp.com",
    projectId: "tianshop-5fdee",
    storageBucket: "tianshop-5fdee.firebasestorage.app",
    messagingSenderId: "650550440926",
    appId: "1:650550440926:web:57ae7406e0f99fad5be34f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);