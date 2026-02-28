import { orderBy, query, where } from 'firebase/firestore';

export function buildProductsQuery(collectionRef, categorySlug = 'all') {
  const constraints = [];

  if (categorySlug && categorySlug !== 'all') {
    constraints.push(where('categorySlug', '==', categorySlug));
  }

  constraints.push(orderBy('name'));
  return query(collectionRef, ...constraints);
}

export function buildCategoriesQuery(collectionRef) {
  return query(collectionRef, orderBy('name'));
}
