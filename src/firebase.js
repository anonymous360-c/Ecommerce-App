import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
const firebaseConfig = {
  apiKey: "AIzaSyACGMgMjat-wSn3DOFRuJCRvSZg8eJyaIc",
  authDomain: "project-1-a1a17.firebaseapp.com",
  projectId: "project-1-a1a17",
  storageBucket: "project-1-a1a17.firebasestorage.app",
  messagingSenderId: "572344614402",
  appId: "1:572344614402:web:155592f367af5a1109b11b",
  measurementId: "G-WTWV58S3LV"
};
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)



// // const firebaseConfig = {
// //   apiKey: "YOUR_API_KEY",
// //   authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
// //   projectId: "YOUR_PROJECT_ID",
// //   storageBucket: "YOUR_PROJECT_ID.appspot.com",
// //   messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
// //   appId: "YOUR_APP_ID",
// // }




// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
