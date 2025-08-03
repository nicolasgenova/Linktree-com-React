
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyC1Cuw9z6nm0RjjN6MWfHEzzXLa76kq8nA",
  authDomain: "reactlinks-4ddf2.firebaseapp.com",
  projectId: "reactlinks-4ddf2",
  storageBucket: "reactlinks-4ddf2.firebasestorage.app",
  messagingSenderId: "1046190398867",
  appId: "1:1046190398867:web:78151b520d10b4e48cdc66"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };