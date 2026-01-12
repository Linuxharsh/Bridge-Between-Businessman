// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBSfjVJwg5MZswVZLUo7W3kQlm216epXmo",
  authDomain: "bridge-between-businessman.firebaseapp.com",
  projectId: "bridge-between-businessman",
  storageBucket: "bridge-between-businessman.firebasestorage.app",
  messagingSenderId: "242260337888",
  appId: "1:242260337888:web:67909b3246682bac291c85",
  measurementId: "G-62ZZXVK4MK"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = firebase.auth();

// Initialize Cloud Firestore and get a reference to the service
const db = firebase.firestore();