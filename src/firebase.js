import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
} from "firebase/auth";
const firebaseConfig = {
     apiKey: "AIzaSyB9d6f8hAhiiCDmlHYS_W6C6aOTW2ome0g",
  authDomain: "lastproject-c9d99.firebaseapp.com",
  projectId: "lastproject-c9d99",
  storageBucket: "lastproject-c9d99.firebasestorage.app",
  messagingSenderId: "639237433588",
  appId: "1:639237433588:web:92fdc22f4529a0e395d6a1"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const loginWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);