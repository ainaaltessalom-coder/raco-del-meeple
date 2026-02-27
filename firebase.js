// firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD5LAofh9oH2nEhTD01icO6AhzCuZD68F0",
  authDomain: "raco-del-meeple.firebaseapp.com",
  projectId: "raco-del-meeple",
  storageBucket: "raco-del-meeple.firebasestorage.app",
  messagingSenderId: "384720105855",
  appId: "1:384720105855:web:5f5c6f67abb6e5bba8aa4a",
  measurementId: "G-JT1MGZ7CKJ"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);