// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAfbwx2ugodmHAWCIbsdE8Z9F_HCDc7pv8",
  authDomain: "blog-login-289d6.firebaseapp.com",
  projectId: "blog-login-289d6",
  storageBucket: "blog-login-289d6.firebasestorage.app",
  messagingSenderId: "921296437696",
  appId: "1:921296437696:web:938ca46aa7ae76f50bc825",
  measurementId: "G-JMTS01PDMR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);