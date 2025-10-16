// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBvPmgcfKB3UQtLCsIGTODllf6JHv21wSo",
  authDomain: "zedx-mods.firebaseapp.com",
  databaseURL: "https://zedx-mods-default-rtdb.firebaseio.com",
  projectId: "zedx-mods",
  storageBucket: "zedx-mods.firebasestorage.app",
  messagingSenderId: "1084756582283",
  appId: "1:1084756582283:web:a48faf0f7f8aa7733f998e",
  measurementId: "G-3HFQ73GY07"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };