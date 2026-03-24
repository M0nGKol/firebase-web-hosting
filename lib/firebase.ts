// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBAwDSVQWUWHSENtexPKlm9_F7bkK3YZuM",
    authDomain: "fir-web-25d77.firebaseapp.com",
    projectId: "fir-web-25d77",
    storageBucket: "fir-web-25d77.firebasestorage.app",
    messagingSenderId: "766323994847",
    appId: "1:766323994847:web:c9db311b9b7ed35255f96a",
    measurementId: "G-RKF8687XNZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);