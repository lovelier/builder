// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: process.env.NEXT_PUBLIC_FIRAPP_API_KEY,
//   authDomain: process.env.NEXT_PUBLIC_FIRAPP_AUTH_DOMAIN,
//   projectId: process.env.NEXT_PUBLIC_FIRAPP_PROJECT_ID,
//   storageBucket: process.env.NEXT_PUBLIC_FIRAPP_STORAGE_BUCKET,
//   messagingSenderId: process.env.NEXT_PUBLIC_FIRAPP_MESSAGING_SENDER_ID,
//   appId: process.env.NEXT_PUBLIC_FIRAPP_APP_ID,
//   measurementId: process.env.NEXT_PUBLIC_FIRAPP_MEASUREMENT_ID,
// };

const firebaseConfig = {
  apiKey: "AIzaSyAPKhjEq4aieiiLHyoEhQ5h7D8r0vxU8Iw",
  authDomain: "spark-cloud-1b9b1.firebaseapp.com",
  projectId: "spark-cloud-1b9b1",
  storageBucket: "spark-cloud-1b9b1.firebasestorage.app",
  messagingSenderId: "313430187433",
  appId: "1:313430187433:web:1ded0acfbe71055f62b8b8",
  measurementId: "G-8CL9HJXN3W",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export default app;
