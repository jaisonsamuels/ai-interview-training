import { createContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import { registerProfile, loginProfile, logoutProfile } from "../services/authService";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [profile, setProfile] = useState(null); // Mongo user document
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Keep local state in sync with Firebase's auth state on load / refresh.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const dbProfile = await loginProfile();
          setProfile(dbProfile);
        } catch (err) {
          setError(err.message);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signUpWithEmail = async (name, email, password) => {
    setError("");
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    const dbProfile = await registerProfile(name, "");
    setProfile(dbProfile);
    return cred.user;
  };

  const signInWithEmail = async (email, password) => {
    setError("");
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const dbProfile = await loginProfile();
    setProfile(dbProfile);
    return cred.user;
  };

  const signInWithGoogle = async () => {
    setError("");
    const cred = await signInWithPopup(auth, googleProvider);
    const dbProfile = await registerProfile(cred.user.displayName, cred.user.photoURL);
    setProfile(dbProfile);
    return cred.user;
  };

  const logout = async () => {
    await logoutProfile().catch(() => {}); // best-effort, don't block sign-out
    await signOut(auth);
    setProfile(null);
  };

  const refreshProfile = async () => {
    const dbProfile = await loginProfile();
    setProfile(dbProfile);
    return dbProfile;
  };

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        loading,
        error,
        signUpWithEmail,
        signInWithEmail,
        signInWithGoogle,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
