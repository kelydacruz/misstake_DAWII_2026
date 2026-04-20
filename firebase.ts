import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCxj3E3Np3hBhrPcJQImPn7N40Nc1jNKiU",
  authDomain: "aula1-projeto.firebaseapp.com",
  projectId: "aula1-projeto",
  storageBucket: "aula1-projeto.firebasestorage.app",
  messagingSenderId: "315570810306",
  appId: "1:315570810306:web:6e800077fae4cda0147a5b"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };