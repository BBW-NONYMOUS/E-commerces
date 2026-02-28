import { useCallback, useEffect, useMemo, useState } from 'react';

const CART_STORAGE_KEY = 'firebase_react_ecommerce_cart_v1';

function readCartFromStorage() {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const storedValue = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue);
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
}

function normalizeNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function normalizeStock(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function useCart() {
  const [items, setItems] = useState(readCartFromStorage);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product) => {
    if (!product || typeof product.id !== 'string' || product.id.trim() === '') {
      return;
    }

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) => {
          if (item.id !== product.id) {
            return item;
          }

          const maxQuantity = item.stock === null ? item.quantity + 1 : item.stock;
          const nextQuantity = Math.min(item.quantity + 1, maxQuantity);
          return { ...item, quantity: nextQuantity };
        });
      }

      const stock = normalizeStock(product.stock);
      if (stock !== null && stock <= 0) {
        return currentItems;
      }

      return [
        ...currentItems,
        {
          id: product.id,
          name: product.name ?? 'Unnamed item',
          price: normalizeNumber(product.price),
          stock,
          imageUrl: product.imageUrl ?? '',
          quantity: 1,
        },
      ];
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const updateItemQuantity = useCallback((productId, nextQuantity) => {
    const quantity = normalizeNumber(nextQuantity, 0);

    setItems((currentItems) => {
      if (quantity <= 0) {
        return currentItems.filter((item) => item.id !== productId);
      }

      return currentItems.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        const safeQuantity =
          item.stock === null ? quantity : Math.max(1, Math.min(quantity, item.stock));

        return { ...item, quantity: safeQuantity };
      });
    });
  }, []);

  const incrementItem = useCallback((productId) => {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== productId) {
          return item;
        }

        const maxQuantity = item.stock === null ? item.quantity + 1 : item.stock;
        return { ...item, quantity: Math.min(item.quantity + 1, maxQuantity) };
      }),
    );
  }, []);

  const decrementItem = useCallback((productId) => {
    setItems((currentItems) =>
      currentItems.flatMap((item) => {
        if (item.id !== productId) {
          return [item];
        }

        const nextQuantity = item.quantity - 1;
        if (nextQuantity <= 0) {
          return [];
        }

        return [{ ...item, quantity: nextQuantity }];
      }),
    );
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + normalizeNumber(item.quantity, 0), 0),
    [items],
  );

  const subtotal = useMemo(() => {
    const sum = items.reduce(
      (total, item) => total + normalizeNumber(item.price) * normalizeNumber(item.quantity, 0),
      0,
    );

    return Number(sum.toFixed(2));
  }, [items]);

  return useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      clearCart,
      updateItemQuantity,
      incrementItem,
      decrementItem,
    }),
    [
      addItem,
      clearCart,
      decrementItem,
      incrementItem,
      itemCount,
      items,
      removeItem,
      subtotal,
      updateItemQuantity,
    ],
  );
}
