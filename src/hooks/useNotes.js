import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

// Live list of the signed-in user's notes. The userId filter matches the Firestore rule,
// and sorting is done here so no composite index is needed.
export function useNotes(uid) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!uid) return;
    const q = query(collection(db, "notes"), where("userId", "==", uid));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        const time = (n) => n.createdAt?.toMillis?.() ?? Date.now(); // createdAt is briefly null while the server timestamp resolves
        list.sort((a, b) => time(b) - time(a));
        setNotes(list);
        setLoading(false);
      },
      () => {
        setError("Could not load your notes. Check your connection and the Firestore rules.");
        setLoading(false);
      }
    );
    return unsubscribe;
  }, [uid]);

  return { notes, loading, error };
}
