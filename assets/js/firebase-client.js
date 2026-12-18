import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';

const firebaseConfig = {
  apiKey: "AIzaSyCCH06skrYjMK9FVvUPKspmKQ-DFL7rbJ4",
  authDomain: "heydipo-journal.firebaseapp.com",
  projectId: "heydipo-journal",
  storageBucket: "heydipo-journal.firebasestorage.app",
  messagingSenderId: "326079933424",
  appId: "1:326079933424:web:1eaa9ee7e316450e05cb35"
};

export const ADMIN_UID = "V328ieyHipbsVC2sAGCqntlHLoy2";
export const ADMIN_EMAIL = "hey.drdipo@gmail.com";

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
