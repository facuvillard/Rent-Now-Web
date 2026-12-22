import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import 'firebase/compat/functions';
import 'firebase/compat/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBzyvTgVKA8KX-pT_wu7TBBUrp6BfM8bNs",
  authDomain: "rent-now-13046.firebaseapp.com",
  databaseURL: "https://rent-now-13046.firebaseio.com",
  projectId: "rent-now-13046",
  storageBucket: "rent-now-13046.appspot.com",
  messagingSenderId: "501335176849",
  appId: "1:501335176849:web:65e444d485b036b8c83130",
  measurementId: "G-625S2953FV"
};

const firebaseApp = !firebase.apps.length ? firebase.initializeApp(firebaseConfig) : firebase.app();

export { firebase, firebaseApp };
export default firebase;