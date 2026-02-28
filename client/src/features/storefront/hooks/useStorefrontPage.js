import { useCallback, useMemo, useState } from 'react';
import { useCartContext } from '../../../context/useCartContext.js';
import { demoCategories, demoProducts } from '../../../data/demoProducts.js';
import { hasFirebaseConfig } from '../../../firebase/config.js';
import { useProducts } from '../../../hooks/useProducts.js';
import { submitOrder } from '../../../services/ordersService.js';
import { seedStoreData } from '../../../services/seedService.js';

const PRODUCT_CATALOG_ID = 'product-catalog';

export function useStorefrontPage() {
  const {
    items: cartItems,
    itemCount,
    subtotal,
    addItem,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCartContext();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState('');
  const [seedError, setSeedError] = useState('');

  const {
    products,
    categories,
    searchTerm,
    selectedCategory,
    isLoading,
    error,
    onSearchChange,
    onCategoryChange,
  } = useProducts();

  const displayedCategories = hasFirebaseConfig ? categories : demoCategories;

  const displayedProducts = useMemo(() => {
    if (hasFirebaseConfig) {
      return products;
    }

    const normalizedSearch = searchTerm.trim().toLowerCase();
    const categoryFiltered =
      selectedCategory === 'all'
        ? demoProducts
        : demoProducts.filter((product) => product.categorySlug === selectedCategory);

    if (!normalizedSearch) {
      return categoryFiltered;
    }

    return categoryFiltered.filter((product) => {
      const searchableContent = [product.name, product.description, ...(product.tags ?? [])]
        .join(' ')
        .toLowerCase();
      return searchableContent.includes(normalizedSearch);
    });
  }, [products, searchTerm, selectedCategory]);

  const showSeedButton = hasFirebaseConfig && !isLoading && products.length === 0;
  const heroProducts = displayedProducts.length > 0 ? displayedProducts : demoProducts;
  const catalogIsLoading = hasFirebaseConfig && isLoading;

  const openCart = useCallback(() => {
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  const browseProducts = useCallback(() => {
    const catalogElement = document.getElementById(PRODUCT_CATALOG_ID);
    catalogElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const quickAddFromHero = useCallback(
    (product) => {
      addItem(product);
      setIsCartOpen(true);
    },
    [addItem],
  );

  const seedSampleData = useCallback(async () => {
    setIsSeeding(true);
    setSeedError('');
    setSeedMessage('');

    try {
      const result = await seedStoreData();
      setSeedMessage(`Seeded ${result.categories} categories and ${result.products} products.`);
    } catch (seedErr) {
      setSeedError(seedErr instanceof Error ? seedErr.message : 'Failed to seed sample data.');
    } finally {
      setIsSeeding(false);
    }
  }, []);

  const placeOrder = useCallback(
    async (customer) => {
      const orderId = await submitOrder({
        customer,
        items: cartItems,
        totals: {
          subtotal,
          itemCount,
        },
      });

      clearCart();
      return orderId;
    },
    [clearCart, itemCount, cartItems, subtotal],
  );

  return {
    cartItems,
    itemCount,
    subtotal,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
    addItem,
    isCartOpen,
    isSeeding,
    seedMessage,
    seedError,
    displayedCategories,
    displayedProducts,
    searchTerm,
    selectedCategory,
    catalogIsLoading,
    error,
    showSeedButton,
    heroProducts,
    onSearchChange,
    onCategoryChange,
    openCart,
    closeCart,
    browseProducts,
    quickAddFromHero,
    seedSampleData,
    placeOrder,
  };
}
