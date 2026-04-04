// import { signInWithPopup } from "firebase/auth";
// import { auth, provider, db } from "../firebase/firebase";
// import { doc, setDoc, getDoc } from "firebase/firestore";

// export const loginWithGoogle = async () => {

//   const result = await signInWithPopup(auth, provider);
//   const user = result.user;

//   const userRef = doc(db, "users", user.uid);
//   const userSnap = await getDoc(userRef);

//   if (!userSnap.exists()) {
//     await setDoc(userRef, {
//       name: user.displayName,
//       email: user.email,
//       photo: user.photoURL,
//       uid: user.uid,
//       createdAt: new Date()
//     });
//   }

//   return user;
// };


const API_URL = "http://localhost:5000/api";

export const fetchRoutes = async (from, destination) => {

  try {

    const response = await fetch(
      `${API_URL}/routes?from=${from}&to=${destination}`
    );

    const data = await response.json();

    return data;

  } catch (error) {

    console.error("Route fetch failed:", error);
    return null;

  }

};