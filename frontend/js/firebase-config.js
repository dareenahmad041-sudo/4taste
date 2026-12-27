// Firebase Web SDK configuration for 4 Taste Restaurant
// Loaded from backend/database/fb-firestore/sdk-key.txt (project: test1-f559c)

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBpYwlkNr606rLDYK_G9JWw1Xg91-JBg40",
  authDomain: "test1-f559c.firebaseapp.com",
  projectId: "test1-f559c",
  storageBucket: "test1-f559c.firebasestorage.app",
  messagingSenderId: "26984228997",
  appId: "1:26984228997:web:6d210d2f7b314ed4c5e1ec",
  measurementId: "G-XFBGTE2MNS"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const MENU_COLLECTION = "menuItems";
export const ORDERS_COLLECTION = "orders";
