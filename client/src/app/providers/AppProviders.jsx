import { CartProvider } from '../../context/CartContext.jsx';

export function AppProviders({ children }) {
  return <CartProvider>{children}</CartProvider>;
}
