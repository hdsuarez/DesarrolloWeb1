// src/firebase.js - replace placeholders with your Firebase config (from Firebase Console)
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDUDRN_H6oOiNOfDhsJQt_tZ2z1C8Dx8-o",
  authDomain: "proyectofinal-b7c79.firebaseapp.com",
  projectId: "proyectofinal-b7c79",
  storageBucket: "proyectofinal-b7c79.firebasestorage.app",
  messagingSenderId: "283177481215",
  appId: "1:283177481215:web:809ed2a62c55c05829edca",
  measurementId: "G-FBP7BJ2N6H"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
