// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC5u2fEMmQXKt3_yKyNHHF72rRj4yJfsCo",
  authDomain: "smart-collab-d0a6f.firebaseapp.com",
  projectId: "smart-collab-d0a6f",
  storageBucket: "smart-collab-d0a6f.firebasestorage.app",
  messagingSenderId: "1059509182931",
  appId: "1:1059509182931:web:3931f54e5e698f20148f26",
  measurementId: "G-JFMECS6WB5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth= getAuth(app);
export const db= getFirestore(app);