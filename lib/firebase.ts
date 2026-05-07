import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyBDDVXINW5G7yWBajGTT-P8IwV40kZiRqI",
  authDomain: "eventify-be84c.firebaseapp.com",
  projectId: "eventify-be84c",
  storageBucket: "eventify-be84c.firebasestorage.app",
  messagingSenderId: "911792610018",
  appId: "1:911792610018:web:8e1740d90d744258689cbb",
  measurementId: "G-GB3MVGL2Z3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const loginWithGoogle = () => signInWithPopup(auth, googleProvider);
export const logout = () => signOut(auth);
