import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";;
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBszoGUdHAih3K70MSvozRLwjTrsgBNml0",
  authDomain: "superbazardobian.firebaseapp.com",
  projectId: "superbazardobian",
  storageBucket: "superbazardobian.firebasestorage.app",
  messagingSenderId: "968996749835",
  appId: "1:968996749835:web:1ea1141b7bf641d883bd0e",
  measurementId: "G-PRJ67JP9MR"
};
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const analyticsReady = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null
);

export default app;
