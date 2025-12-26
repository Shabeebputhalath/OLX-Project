import firebase from "firebase";
import "firebase/auth";
import "firebase/firestore";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDyIqRCawu24KTIU8LW965V5v5s0bwvpY8",
  authDomain: "olx-real-clone.firebaseapp.com",
  projectId: "olx-real-clone",
  storageBucket: "olx-real-clone.firebasestorage.app",
  messagingSenderId: "129877500044",
  appId: "1:129877500044:web:1556f674a657ab6c17dba9",
  measurementId: "G-HB89M1LGBD"
};

export default firebase.initializeApp(firebaseConfig);
