// ============================================================
//  SzoftikChat – a programod
//  (A Firebase-t az index.html tölti be, itt a "firebase" néven érjük el.)
// ============================================================

// 1) A Firebase-projekt adatai (a Firebase Console-ból másoltuk ki).
//    Ez NEM titkos jelszó: az adatokat az adatbázis szabályai védik.
firebase.initializeApp({
  apiKey: 'AIzaSyBmuK8Sw2q5y0DCbV2Q3wZCy7YB8KeIsMM',
  authDomain: 'szoftikchat.firebaseapp.com',
  databaseURL: 'https://szoftikchat-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'szoftikchat',
  storageBucket: 'szoftikchat.firebasestorage.app',
  messagingSenderId: '941638609670',
  appId: '1:941638609670:web:d7ae2f73e1c299c40d0c87'
});

const auth = firebase.auth();            // bejelentkezés kezelése
const db = firebase.database();          // valós idejű adatbázis
const messagesRef = db.ref('messages');  // az adatbázis "messages" része
const lastMessages = messagesRef.limitToLast(100);  // csak az utolsó 100 üzenet

// ------------------------------------------------------------
// Innen folytasd a feladatlap alapján!
// ------------------------------------------------------------
