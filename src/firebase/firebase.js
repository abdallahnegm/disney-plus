import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCYfrRjRuzWN4AdCe9lbGaFPC5rbMn5la4",
  authDomain: "diseny-clone-cf587.firebaseapp.com",
  projectId: "diseny-clone-cf587",
  storageBucket: "diseny-clone-cf587.firebasestorage.app",
  messagingSenderId: "1059800760533",
  appId: "1:1059800760533:web:78f1a627624b40b6c5225c",
  measurementId: "G-CG5QNP7TM1",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
