// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
// apiKey: "AIzaSyDPG6VUM4EtqOMVVw3HC5fvyXwuWS8pdsg",
//   authDomain: "cs1bite.firebaseapp.com",
//   projectId: "cs1bite",
//   storageBucket: "cs1bite.firebasestorage.app",
//   messagingSenderId: "214527087707",
//   appId: "1:214527087707:web:01834af8dd96e6a1835b7e",
  
// };

// const app = initializeApp(firebaseConfig);

// export const db = getFirestore(app);

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
apiKey: "AIzaSyDPG6VUM4EtqOMVVw3HC5fvyXwuWS8pdsg",
  authDomain: "cs1bite.firebaseapp.com",
  projectId: "cs1bite",
  storageBucket: "cs1bite.firebasestorage.app",
  messagingSenderId: "214527087707",
  appId: "1:214527087707:web:01834af8dd96e6a1835b7e",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);