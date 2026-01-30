import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBJ1SVhxVVT6JJTL44o-8zNtY4urlzZDzA",
  authDomain: "studio-7211936199-68fd4.firebaseapp.com",
  projectId: "studio-7211936199-68fd4",
  storageBucket: "studio-7211936199-68fd4.firebasestorage.app",
  messagingSenderId: "201290908032",
  appId: "1:201290908032:web:b6c4a96f561e50d6308165"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);