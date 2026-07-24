import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCk3tL5P3s3uXojqZ290z7d-Wusc0ABFEo",
  authDomain: "smarttrack-28d77.firebaseapp.com",
  projectId: "smarttrack-28d77",
  storageBucket: "smarttrack-28d77.firebasestorage.app",
  messagingSenderId: "801302278033",
  appId: "1:801302278033:web:690f70b46e81f1a7a4b430",
  
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export default app;