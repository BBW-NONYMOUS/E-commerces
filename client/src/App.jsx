import { useCallback, useMemo, useState } from 'react';
import CartPanel from './components/cart/CartPanel.jsx';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import { useStorefrontPage } from './features/storefront/hooks/useStorefrontPage.js';
import Home from './pages/Home.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import FAQPage from './pages/FAQPage.jsx';
import CommunityPage from './pages/CommunityPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import { hasFirebaseConfig } from './firebase/config.js';

const PAGES = {
  HOME: 'home',
  PRODUCTS: 'products',
  FAQ: 'faq',
  COMMUNITY: 'community',
  CONTACT: 'contact',
  SIGNUP: 'signup',
};

function App() {
  const [activePage, setActivePage] = useState(PAGES.HOME);
  const {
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
    closeCart,
    browseProducts,
    quickAddFromHero,
    seedSampleData,
    placeOrder,
  } = useStorefrontPage();

  const featuredProducts = useMemo(() => heroProducts.slice(0, 4), [heroProducts]);

  const goToProducts = useCallback(() => {
    setActivePage(PAGES.PRODUCTS);
    window.requestAnimationFrame(() => {
      browseProducts();
    });
  }, [browseProducts]);

  const pageContent = useMemo(() => {
    const pageMap = {
      [PAGES.HOME]: (
        <Home
          heroProducts={heroProducts}
          featuredProducts={featuredProducts}
          onShopNow={goToProducts}
          onQuickAdd={quickAddFromHero}
          onAddToCart={addItem}
          hasFirebaseConfig={hasFirebaseConfig}
          seedMessage={seedMessage}
          seedError={seedError}
          productsError={error}
          categories={displayedCategories}
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          onSearchChange={onSearchChange}
          onCategoryChange={onCategoryChange}
          showSeedButton={showSeedButton}
          isSeeding={isSeeding}
          onSeedData={seedSampleData}
          products={displayedProducts}
          isLoading={catalogIsLoading}
        />
      ),
      [PAGES.PRODUCTS]: (
        <ProductsPage
          hasFirebaseConfig={hasFirebaseConfig}
          seedMessage={seedMessage}
          seedError={seedError}
          productsError={error}
          categories={displayedCategories}
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          onSearchChange={onSearchChange}
          onCategoryChange={onCategoryChange}
          showSeedButton={showSeedButton}
          isSeeding={isSeeding}
          onSeedData={seedSampleData}
          products={displayedProducts}
          isLoading={catalogIsLoading}
          onAddToCart={addItem}
        />
      ),
      [PAGES.FAQ]: <FAQPage />,
      [PAGES.COMMUNITY]: <CommunityPage />,
      [PAGES.CONTACT]: <ContactPage />,
      [PAGES.SIGNUP]: <SignupPage />,
    };

    return pageMap[activePage] ?? pageMap[PAGES.HOME];
  }, [
    activePage,
    addItem,
    catalogIsLoading,
    displayedCategories,
    displayedProducts,
    error,
    featuredProducts,
    goToProducts,
    heroProducts,
    isSeeding,
    onCategoryChange,
    onSearchChange,
    quickAddFromHero,
    searchTerm,
    seedError,
    seedMessage,
    seedSampleData,
    selectedCategory,
    showSeedButton,
  ]);

  return (
    <div className="flex min-h-screen flex-col text-slate-900">
      <Header activePage={activePage} onPageChange={setActivePage} />

      {pageContent}

      <Footer activePage={activePage} onPageChange={setActivePage} />

      <CartPanel
        isOpen={isCartOpen}
        items={cartItems}
        subtotal={subtotal}
        itemCount={itemCount}
        onClose={closeCart}
        onIncrement={incrementItem}
        onDecrement={decrementItem}
        onRemove={removeItem}
        onClear={clearCart}
        onPlaceOrder={placeOrder}
      />
    </div>
  );
}

export default App;
