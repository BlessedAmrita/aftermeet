import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { app, db } from "./firebase";

const auth = getAuth(app);

// ✅ Signup (Email + Password)
export const signUp = async (email: string, password: string, name: string, role: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await updateProfile(user, { displayName: name });
    // ✅ Create user document in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name,
      email,
      role,
      createdAt: new Date().toISOString(),
    });
    return user;
  } catch (error: any) {
    console.error("Firebase Signup Error:", error.code, error.message);
    throw error;
  }
};

// ✅ Login
export const login = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    console.error("Firebase Login Error:", error.code, error.message);
    throw error;
  }
};

// ✅ Logout
export const logout = async () => {
  await signOut(auth);
};

// ✅ Session listener
export const listenToAuthChanges = (callback: (user: any) => void) => {
  return onAuthStateChanged(auth, callback);
};

export { auth };
