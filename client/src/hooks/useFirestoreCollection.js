/* eslint-disable react-hooks/set-state-in-effect */
import { collection, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { db } from '../firebase/config.js';

const defaultMapper = (snapshotDocument) => ({
  id: snapshotDocument.id,
  ...snapshotDocument.data(),
});

export function useFirestoreCollection({
  collectionName,
  buildQuery,
  enabled = true,
  mapDocument = defaultMapper,
}) {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(enabled);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled || !collectionName || !db) {
      setData([]);
      setIsLoading(false);
      setError(null);
      return undefined;
    }

    setIsLoading(true);
    setError(null);

    const collectionRef = collection(db, collectionName);
    const queryRef = typeof buildQuery === 'function' ? buildQuery(collectionRef) : collectionRef;

    const unsubscribe = onSnapshot(
      queryRef,
      (snapshot) => {
        setData(snapshot.docs.map((snapshotDocument) => mapDocument(snapshotDocument)));
        setIsLoading(false);
      },
      (snapshotError) => {
        setError(snapshotError instanceof Error ? snapshotError : new Error('Failed to load data.'));
        setIsLoading(false);
      },
    );

    return unsubscribe;
  }, [buildQuery, collectionName, enabled, mapDocument]);

  return { data, isLoading, error };
}
