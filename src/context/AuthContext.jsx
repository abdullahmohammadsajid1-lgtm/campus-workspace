import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { isInstitutionalEmail } from "@/lib/validators";

const AuthContext = createContext(null);

const reject = (userMessage) => Promise.reject({ userMessage });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until Firebase restores the session, so a refresh never flashes "signed out"
  const [, setVersion] = useState(0); // bumped after user.reload() so derived values re-render

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const register = useCallback(async (email, password) => {
    if (!isInstitutionalEmail(email)) return reject("Use your institutional email ending in @ac.bd.");
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await sendEmailVerification(cred.user);
  }, []);

  const login = useCallback(async (email, password) => {
    if (!isInstitutionalEmail(email)) return reject("Use your institutional email ending in @ac.bd.");
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    if (!isInstitutionalEmail(cred.user.email)) {
      await signOut(auth);
      return reject("Only @ac.bd email addresses can sign in.");
    }
  }, []);

  // Optional Google sign-in: same domain and verified-email checks as email/password.
  const loginWithGoogle = useCallback(async () => {
    const { user: u } = await signInWithPopup(auth, googleProvider);
    if (!isInstitutionalEmail(u.email) || !u.emailVerified) {
      await signOut(auth);
      return reject("Use a verified Google account with an @ac.bd email address.");
    }
  }, []);

  const logout = useCallback(() => signOut(auth), []);

  const resendVerification = useCallback(() => sendEmailVerification(auth.currentUser), []);

  // Re-reads the user from Firebase and refreshes the ID token so Firestore rules see email_verified = true.
  const refreshVerification = useCallback(async () => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    await auth.currentUser.getIdToken(true);
    setVersion((v) => v + 1);
    return auth.currentUser.emailVerified;
  }, []);

  const isMember = Boolean(user && user.emailVerified && isInstitutionalEmail(user.email));

  const value = useMemo(
    () => ({ user, loading, isMember, register, login, loginWithGoogle, logout, resendVerification, refreshVerification }),
    [user, loading, isMember, register, login, loginWithGoogle, logout, resendVerification, refreshVerification]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
