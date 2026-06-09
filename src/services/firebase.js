import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyA1UMw4LZmb02x5hdGKquSoza3PCQCL51I",
  authDomain: "multiplication-game-83db1.firebaseapp.com",
  projectId: "multiplication-game-83db1",
  storageBucket: "multiplication-game-83db1.firebasestorage.app",
  messagingSenderId: "926495568433",
  appId: "1:926495568433:web:7a22ea1834793408995b10"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export { db }