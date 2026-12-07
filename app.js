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

const errorBox       = document.getElementById('error');
const authView       = document.getElementById('auth-view');
const chatView       = document.getElementById('chat-view');
const nameInput      = document.getElementById('name');
const emailInput     = document.getElementById('email');
const passwordInput  = document.getElementById('password');
const loginButton    = document.getElementById('login');
const registerButton = document.getElementById('register');
const logoutButton   = document.getElementById('logout');
const welcomeText    = document.getElementById('welcome');
const messagesBox    = document.getElementById('messages');
const messageForm    = document.getElementById('message-form');
const messageInput   = document.getElementById('message');

function showError(text){
  errorBox.textContent=text
  errorBox.hidden = false
}

function showChat(visible){
  authView.hidden=visible
  chatView.hidden=!visible
}

registerButton.addEventListener('click', async () => {
    errorBox.hidden=true
    const name = nameInput.value.trim()
    if (name=="" || name.length>30){
      showError("A név nem lehet üres és 30 karaternál rövidebb kell legyen!")
      return
    }
    try{
      const result = await auth.createUserWithEmailAndPassword(
        emailInput.value, passwordInput.value)
      await result.user.updateProfile({displayName:name})
      welcomeText.textContent=name
      passwordInput.value=""  
    }
    catch (e){
      showError(e.message)
    }
})


loginButton.addEventListener('click', async () => { 
    errorBox.hidden=true
    try{
      await auth.signInWithEmailAndPassword(emailInput.value,passwordInput.value)
      passwordInput.value=""
    } catch(e){
      showError(e.message)
    }
})


logoutButton.addEventListener("click", async() =>{
  try{
    await auth.signOut()
  }catch(e){
    showError(e.message)
  }

})

auth.onAuthStateChanged( user => {
  if (user){
    showChat(true)
    welcomeText.textContent = user.displayName || user.email
    lastMessages.off()
    messagesBox.innerHTML=""
    lastMessages.on('child_added', (sn)=>{
      console.log(sn.val())
    })
  }
  else {
    showChat(false)
    lastMessages.off()
    messagesBox.innerHTML=""
  }
})


messageForm.addEventListener("submit", async event =>{
  event.preventDefault()
  const user = auth.currentUser
  const text = messageInput.value
  if (!user) return
  await messagesRef.push(
    {
      uid: user.uid,
      name: user.displayName || user.email,
      text:text
    }    
  )
  messageInput.value="";
})