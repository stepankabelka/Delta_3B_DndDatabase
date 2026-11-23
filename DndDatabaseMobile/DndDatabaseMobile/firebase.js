import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const app = initializeApp({
  apiKey: "AIzaSyDG3b5Ek87nItNcrTRN6Cquid7FK0ucbBU",
  authDomain: "dnddatabas.firebaseapp.com",
  projectId: "dnddatabas",
  storageBucket: "dnddatabas.firebasestorage.app",
  messagingSenderId: "795566622579",
  appId: "1:795566622579:web:df7ea6cfc6cd3dd827e706",
});

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);
