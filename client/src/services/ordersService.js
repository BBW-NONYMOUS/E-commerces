import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, hasFirebaseConfig } from '../firebase/config.js';
import { COLLECTIONS } from './firestoreCollections.js';

function normalizeOrderItems(items) {
  return items.map((item) => ({
    productId: item.id,
    name: item.name,
    quantity: item.quantity,
    unitPrice: item.price,
    imageUrl: item.imageUrl ?? '',
  }));
}

export async function submitOrder({ customer, items, totals }) {
  if (!hasFirebaseConfig || !db) {
    throw new Error('Firebase is not configured.');
  }

  if (!items || items.length === 0) {
    throw new Error('Cart is empty.');
  }

  const name = customer.name?.trim();
  const email = customer.email?.trim();
  const address = customer.address?.trim();

  if (!name || !email || !address) {
    throw new Error('Please provide name, email, and address.');
  }

  const orderPayload = {
    customer: {
      name,
      email,
      phone: customer.phone?.trim() ?? '',
      address,
      notes: customer.notes?.trim() ?? '',
    },
    items: normalizeOrderItems(items),
    itemCount: totals.itemCount,
    subtotal: totals.subtotal,
    status: 'pending',
    createdAt: serverTimestamp(),
  };

  const orderRef = await addDoc(collection(db, COLLECTIONS.ORDERS), orderPayload);
  return orderRef.id;
}
