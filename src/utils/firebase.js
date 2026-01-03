// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD6vt9HAJ9ctWqYW076nYUjLTv--f7wAkw",
  authDomain: "netflixgpt-7c05b.firebaseapp.com",
  projectId: "netflixgpt-7c05b",
  storageBucket: "netflixgpt-7c05b.firebasestorage.app",
  messagingSenderId: "552430802586",
  appId: "1:552430802586:web:48dcdc1fab6d7181a73123",
  measurementId: "G-RPW6V3GGJL",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth();
