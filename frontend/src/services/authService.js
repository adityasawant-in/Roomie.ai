import { 
  signInWithPopup,
  GoogleAuthProvider,
  signOut
} from "firebase/auth";

import { auth } from "../firebase/firebase";

const provider = new GoogleAuthProvider();

let loginInProgress = false;

export const loginWithGoogle = async () => {

  if (loginInProgress) return;

  try {

    loginInProgress = true;

    const result = await signInWithPopup(auth, provider);

    return result.user;

  } catch (error) {

    if (error.code !== "auth/cancelled-popup-request") {
      console.error("Login error:", error);
    }

  } finally {

    loginInProgress = false;

  }

};

export const logoutUser = async () => {

  try {

    await signOut(auth);

  } catch (error) {

    console.error("Logout error:", error);

  }

};