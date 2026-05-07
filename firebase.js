// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBDDVXINW5G7yWBajGTT-P8IwV40kZiRqI",
  authDomain: "eventify-be84c.firebaseapp.com",
  projectId: "eventify-be84c",
  storageBucket: "eventify-be84c.firebasestorage.app",
  messagingSenderId: "911792610018",
  appId: "1:911792610018:web:8e1740d90d744258689cbb",
  measurementId: "G-GB3MVGL2Z3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);