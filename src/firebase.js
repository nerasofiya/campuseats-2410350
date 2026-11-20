import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCrjQGIXDAcuV2SHgZH8cgCB-mdAwHliEs",
  authDomain: "campuseats-2410350.firebaseapp.com",
  projectId: "campuseats-2410350",
  storageBucket: "campuseats-2410350.firebasestorage.app",
  messagingSenderId: "208260460603",
  appId: "1:208260460603:web:559ca1d6e65e2cd6e7ac1e",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
