import { useState, useEffect } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, setDoc, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeProfile: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (u) => {
      setUser(u);

      if (u) {
        // Sync profile to Firestore for searching
        try {
          await setDoc(doc(db, 'users', u.uid), {
            uid: u.uid,
            displayName: u.displayName || 'Anonymous User',
            email: u.email,
            photoURL: u.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.uid}`,
            lastLogin: serverTimestamp(),
          }, { merge: true });

          // Listen to Firestore profile for real-time updates
          unsubscribeProfile = onSnapshot(doc(db, 'users', u.uid), (snap) => {
            if (snap.exists()) {
              const data = snap.data();
              // Create a merged user object for UI
              const updatedUser = {
                ...u,
                displayName: data.displayName || u.displayName,
                photoURL: data.photoURL || u.photoURL
              } as User;
              setUser(updatedUser);
            }
          });
        } catch (err) {
          console.error("Error syncing user profile:", err);
        }
      } else {
        if (unsubscribeProfile) unsubscribeProfile();
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };
  }, []);

  return { user, loading };
}
