
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtFdh00C0L-uWXiAxW6JxnY8v8g_4DLK0",
  authDomain: "beyondcampus-1f513.firebaseapp.com",
  projectId: "beyondcampus-1f513",
  storageBucket: "beyondcampus-1f513.firebasestorage.app",
  messagingSenderId: "691966528315",
  appId: "1:691966528315:web:0dcac270ba21e3cc3bc51e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
