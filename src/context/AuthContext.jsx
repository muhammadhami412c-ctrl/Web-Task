import { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../config/firebase';

const AuthContext = createContext(null);

function formatFirebaseUser(firebaseUser, fallbackName = '') {
  if (!firebaseUser) return null;

  const resolvedName =
    firebaseUser.displayName?.trim() ||
    fallbackName.trim() ||
    firebaseUser.email?.split('@')[0] ||
    'User';

  return {
    id: firebaseUser.uid,
    uid: firebaseUser.uid,
    name: resolvedName,
    displayName: firebaseUser.displayName || resolvedName,
    email: firebaseUser.email || '',
    role: 'Member',
  };
}

function getAuthErrorMessage(error) {
  const code = error?.code || '';

  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Please sign in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password is too weak. Please choose at least 6 characters.';
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Invalid email or password. Please check your credentials and try again.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Contact an administrator for help.';
    case 'auth/too-many-requests':
      return 'Too many unsuccessful attempts. Please wait a moment and try again.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled in Firebase Console yet. Enable it under Authentication → Sign-in method.';
    case 'auth/network-request-failed':
      return 'Network error while contacting Firebase. Check your connection and try again.';
    default:
      return error?.message || 'Authentication failed. Please try again.';
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        setCurrentUser(formatFirebaseUser(firebaseUser));
        setLoading(false);
      },
      () => {
        setCurrentUser(null);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, []);

  const registerUser = async ({ name, email, password }) => {
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!trimmedName || !normalizedEmail || !password) {
      return { ok: false, error: 'All registration fields are required.' };
    }

    if (!isFirebaseConfigured()) {
      return {
        ok: false,
        error: 'Firebase is not configured. Update src/config/firebase.js with your project credentials.',
      };
    }

    try {
      const credential = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
      await updateProfile(credential.user, { displayName: trimmedName });

      const sessionUser = formatFirebaseUser(credential.user, trimmedName);
      setCurrentUser(sessionUser);

      return { ok: true, user: sessionUser };
    } catch (error) {
      return { ok: false, error: getAuthErrorMessage(error) };
    }
  };

  const loginUser = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return { ok: false, error: 'Email and password are required.' };
    }

    if (!isFirebaseConfigured()) {
      return {
        ok: false,
        error: 'Firebase is not configured. Update src/config/firebase.js with your project credentials.',
      };
    }

    try {
      const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
      const sessionUser = formatFirebaseUser(credential.user);
      setCurrentUser(sessionUser);

      return { ok: true, user: sessionUser };
    } catch (error) {
      return { ok: false, error: getAuthErrorMessage(error) };
    }
  };

  const logoutUser = async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getAuthErrorMessage(error) };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: Boolean(currentUser),
        loading,
        registerUser,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
