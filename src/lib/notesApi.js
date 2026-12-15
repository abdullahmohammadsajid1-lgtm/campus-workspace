import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

// The only Firestore collection in this app.
const notes = collection(db, "notes");

export const createNote = (uid, { title, content }) =>
  addDoc(notes, { title: title.trim(), content: content.trim(), userId: uid, createdAt: serverTimestamp() });

export const updateNote = (id, { title, content }) =>
  updateDoc(doc(db, "notes", id), { title: title.trim(), content: content.trim() });

export const removeNote = (id) => deleteDoc(doc(db, "notes", id));
