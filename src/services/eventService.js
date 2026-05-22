import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from './firebaseConfig';

const COLLECTION = 'events';

export function subscribeToEvents(callback) {
  const q = query(collection(db, COLLECTION), orderBy('startDate'));
  return onSnapshot(q, (snapshot) => {
    const events = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      startDate: d.data().startDate?.toDate(),
      endDate: d.data().endDate?.toDate(),
    }));
    callback(events);
  });
}

export async function createEvent(data) {
  return addDoc(collection(db, COLLECTION), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateEvent(id, data) {
  return updateDoc(doc(db, COLLECTION, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteEvent(id) {
  return deleteDoc(doc(db, COLLECTION, id));
}
