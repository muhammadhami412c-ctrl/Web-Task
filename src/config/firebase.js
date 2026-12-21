import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBXRXs1pTedqi5A-Jw4CcbMqCs0iY0putc",
  authDomain: "webtask1-75a1e.firebaseapp.com",
  projectId: "webtask1-75a1e",
  storageBucket: "webtask1-75a1e.firebasestorage.app",
  messagingSenderId: "444275644372",
  appId: "1:444275644372:web:98ed551a700acaccb3e841"
};

const app = initializeApp(firebaseConfig);

export function isFirebaseConfigured() {
  const required = [
    firebaseConfig.apiKey,
    firebaseConfig.authDomain,
    firebaseConfig.projectId,
    firebaseConfig.appId,
  ];
  return required.every(
    (value) => typeof value === 'string' && value.trim() !== '' && !value.includes('YOUR_'),
  );
}

export const db = getFirestore(app);
export const auth = getAuth(app);
