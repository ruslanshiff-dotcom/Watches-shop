// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getFCP } from "web-vitals";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBj10E7x_eurVesfufaKDFLEGO8hHA_pcE",
  authDomain: "watches-shop--morison.firebaseapp.com",
  projectId: "watches-shop--morison",
  storageBucket: "watches-shop--morison.firebasestorage.app",
  messagingSenderId: "279895912714",
  appId: "1:279895912714:web:24a0f954546ee60e538af3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)