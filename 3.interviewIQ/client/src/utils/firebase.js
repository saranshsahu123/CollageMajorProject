import { initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "interviewiq-18ef7.firebaseapp.com",
  projectId: "interviewiq-18ef7",
  storageBucket: "interviewiq-18ef7.firebasestorage.app",
  messagingSenderId: "227544427367",
  appId: "1:227544427367:web:a82659d4a2c057903eddc2"
}

const app = initializeApp(firebaseConfig)

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export { auth, provider }