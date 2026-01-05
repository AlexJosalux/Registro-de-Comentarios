
import {initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getStorage } from "firebase/storage";
import { initializeApp } from 'firebase/app';
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD67SQ-KcUtSTZvr2BtC8AdD_HLJOp7t_0",
  authDomain: "eva-1-bcc1c.firebaseapp.com",
  projectId: "eva-1-bcc1c",
  storageBucket: "eva-1-bcc1c.firebasestorage.app",
  messagingSenderId: "18894948298",
  appId: "1:18894948298:web:2fcc2136f565c7a66ef133",
  databaseURL: "https://eva-1-bcc1c-default-rtdb.firebaseio.com/"
  
};

// Initialize Firebase
const firebase = initializeApp(firebaseConfig);
//export const auth = getAuth(firebase);
export const auth = initializeAuth(firebase, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

//conexión a la base de datos en tiempo real
export const dbRealtime = getDatabase(firebase);
export const storage = getStorage(firebase);