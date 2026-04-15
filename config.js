import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBZFtlxcwC9FHMMAtUc8LtswXOtvy502bk",
  authDomain: "sehwebsite001-e8166.firebaseapp.com",
  databaseURL: "https://sehwebsite001-e8166-default-rtdb.firebaseio.com",
  projectId: "sehwebsite001-e8166",
  storageBucket: "sehwebsite001-e8166.firebasestorage.app",
  messagingSenderId: "368049576802",
  appId: "1:368049576802:web:3008c9a41ec3eddc816a3b",
  measurementId: "G-STYYJE5HYV"
};


const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


