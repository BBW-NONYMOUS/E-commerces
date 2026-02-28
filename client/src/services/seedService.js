import { doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { demoCategories, demoProducts } from '../data/demoProducts.js';
import { db, hasFirebaseConfig } from '../firebase/config.js';
import { COLLECTIONS } from './firestoreCollections.js';

export async function seedStoreData() {
  if (!hasFirebaseConfig || !db) {
    throw new Error('Firebase is not configured.');
  }

  const batch = writeBatch(db);

  demoCategories.forEach((category) => {
    const { id, ...categoryData } = category;
    batch.set(doc(db, COLLECTIONS.CATEGORIES, id), categoryData, { merge: true });
  });

  demoProducts.forEach((product) => {
    const { id, ...productData } = product;
    batch.set(
      doc(db, COLLECTIONS.PRODUCTS, id),
      {
        ...productData,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  });

  await batch.commit();

  return {
    categories: demoCategories.length,
    products: demoProducts.length,
  };
}
