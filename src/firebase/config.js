// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyATFVCqckd28tDbaZf6Q8DNfLHgYYK4sHs",
  authDomain: "nodejsfirebase-eb2d0.firebaseapp.com",
  projectId: "nodejsfirebase-eb2d0",
  storageBucket: "nodejsfirebase-eb2d0.firebasestorage.app",
  messagingSenderId: "762789321499",
  appId: "1:762789321499:web:5bd3b7b7b259c20a8291be",
  measurementId: "G-GDYJ8TLP9K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
