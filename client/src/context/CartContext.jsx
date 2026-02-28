import { useCart } from '../hooks/useCart.js';
import { CartContext } from './cartContextValue.js';

export function CartProvider({ children }) {
  const cart = useCart();

  return <CartContext.Provider value={cart}>{children}</CartContext.Provider>;
}
