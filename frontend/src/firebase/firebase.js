import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCKmnMudHHRZIWtTwG2wFTBbJi5psqhsS4",
  authDomain: "roomie-ai-10c8c.firebaseapp.com",
  projectId: "roomie-ai-10c8c",
  storageBucket: "roomie-ai-10c8c.firebasestorage.app",
  messagingSenderId: "837122404582",
  appId: "1:837122404582:web:f00b257d3e9d30e78c8b27"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);