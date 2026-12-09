import {initializeApp} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {getAuth,browserLocalPersistence,setPersistence,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import {initializeFirestore,memoryLocalCache,doc,getDocFromServer,collection,getDocsFromServer,runTransaction,serverTimestamp} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
const firebaseConfig={apiKey:"AIzaSyCulwR0Kx13lxHGSPQb4Q7yuE1gRs3tIy4",authDomain:"ogplan-bf16a.firebaseapp.com",projectId:"ogplan-bf16a",storageBucket:"ogplan-bf16a.firebasestorage.app",messagingSenderId:"904855498691",appId:"1:904855498691:web:7c3fe1a33a4a90e8519776",measurementId:"G-FGBZJLJYDW"};
const app=initializeApp(firebaseConfig);
export const auth=getAuth(app);
export const db=initializeFirestore(app,{localCache:memoryLocalCache()});
export {browserLocalPersistence,setPersistence,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged,doc,getDocFromServer,collection,getDocsFromServer,runTransaction,serverTimestamp};

export const sources=Object.fromEntries(Object.entries({"IMS":{"apiKey":"AIzaSyBb2BrGjHIzOnds-f-LtmsW0WocOh9SxEk","authDomain":"imssystem-38c4f.firebaseapp.com","projectId":"imssystem-38c4f","appId":"1:1002447791463:web:e8f353def694c7d9013bc2"}}).map(([name,config])=>{const app=initializeApp(config,'source-'+name);const sourceDb=initializeFirestore(app,{localCache:memoryLocalCache()});return [name,{auth:getAuth(app),read:async k=>{if(!['client_profiles','supplier_profiles','document_refs'].includes(k))throw Error('Unsupported IMS collection');return (await getDocsFromServer(collection(sourceDb,k))).docs.map(d=>({...d.data(),id:d.id}))}}]}));
