import { useCallback, useMemo, useState } from 'react';
import { hasFirebaseConfig } from '../firebase/config.js';
import { COLLECTIONS } from '../services/firestoreCollections.js';
import { buildCategoriesQuery, buildProductsQuery } from '../services/productsService.js';
import { useFirestoreCollection } from './useFirestoreCollection.js';

export function useProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const buildProductRefQuery = useCallback(
    (collectionRef) => buildProductsQuery(collectionRef, selectedCategory),
    [selectedCategory],
  );

  const buildCategoryRefQuery = useCallback((collectionRef) => buildCategoriesQuery(collectionRef), []);

  const {
    data: products,
    isLoading: isLoadingProducts,
    error: productsError,
  } = useFirestoreCollection({
    collectionName: COLLECTIONS.PRODUCTS,
    buildQuery: buildProductRefQuery,
    enabled: hasFirebaseConfig,
  });

  const {
    data: categoryDocs,
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useFirestoreCollection({
    collectionName: COLLECTIONS.CATEGORIES,
    buildQuery: buildCategoryRefQuery,
    enabled: hasFirebaseConfig,
  });

  const categories = useMemo(
    () =>
      categoryDocs.map((category) => ({
        ...category,
        slug: category.slug ?? category.id,
      })),
    [categoryDocs],
  );

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return products;
    }

    return products.filter((product) => {
      const searchableContent = [product.name, product.description, ...(product.tags ?? [])]
        .join(' ')
        .toLowerCase();

      return searchableContent.includes(normalizedSearch);
    });
  }, [products, searchTerm]);

  const isLoading = isLoadingProducts || isLoadingCategories;
  const error = productsError ?? categoriesError;

  const onSearchChange = useCallback((value) => {
    setSearchTerm(value);
  }, []);

  const onCategoryChange = useCallback((value) => {
    setSelectedCategory(value);
  }, []);

  return {
    products: filteredProducts,
    categories,
    selectedCategory,
    searchTerm,
    isLoading,
    error,
    onSearchChange,
    onCategoryChange,
  };
}
