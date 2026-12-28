// The loan list in Firebase. The library loads this after it is on screen.
import {db} from './firebase.js?v=a8bfffac';
import {collection,getDocs,addDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-lite.js';
export async function statuses(){
  const snap=await getDocs(collection(db,'status'));
  return new Map(snap.docs.map(d=>[d.id,{state:d.data().state,until:d.data().until.toDate()}]));
}
export const request=(bookId,name,insta)=>addDoc(collection(db,'requests'),{bookId,name,insta,status:'pending',createdAt:serverTimestamp()});
