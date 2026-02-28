import { useEffect, useMemo, useState } from 'react';
import ProductGrid from '../components/products/ProductGrid.jsx';
import ProductsPage from './ProductsPage.jsx';
import FAQPage from './FAQPage.jsx';
import CommunityPage from './CommunityPage.jsx';
import ContactPage from './ContactPage.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';

function Home({
  heroProducts,
  featuredProducts,
  onShopNow,
  onQuickAdd,
  onAddToCart,
  hasFirebaseConfig,
  seedMessage,
  seedError,
  productsError,
  categories,
  searchTerm,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
  showSeedButton,
  isSeeding,
  onSeedData,
  products,
  isLoading,
}) {
  const slides = useMemo(
    () => heroProducts.filter((product) => product.imageUrl).slice(0, 6),
    [heroProducts],
  );
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length);
    }, 5500);

    return () => window.clearInterval(intervalId);
  }, [slides.length]);

  if (!slides.length) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center">
        <p className="text-slate-600">Loading products...</p>
      </main>
    );
  }

  const normalizedActiveIndex = activeIndex % slides.length;
  const activeSlide = slides[normalizedActiveIndex];
  const handleBrowseCatalog = () => {
    const catalogElement = document.getElementById('product-catalog');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onShopNow();
  };

  return (
    <main className="relative flex flex-col overflow-hidden">
      <section className="relative isolate min-h-[88vh] w-full overflow-hidden" aria-label="Featured products slider">
        <div
          className="absolute inset-0 flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${normalizedActiveIndex * 100}%)` }}
        >
          {slides.map((product, index) => (
            <article key={product.id} className="relative min-h-[88vh] min-w-full shrink-0">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
                loading={normalizedActiveIndex === index ? 'eager' : 'lazy'}
              />
            </article>
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-transparent to-slate-950/35" />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-4 pb-10 pt-28 sm:px-6 lg:px-8">
          <div className="max-w-3xl rounded-3xl border border-white/20 bg-slate-950/45 p-6 text-white shadow-2xl shadow-slate-950/40 backdrop-blur-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-200">
              New Season Picks
            </p>
            <h1 className="mt-2 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              {activeSlide.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-100 sm:text-lg">
              {activeSlide.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onQuickAdd(activeSlide)}
                className="focus-ring inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={handleBrowseCatalog}
                className="focus-ring inline-flex items-center justify-center rounded-xl border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Browse Catalog
              </button>
              <div className="ml-auto flex items-center rounded-xl border border-white/25 bg-black/20 px-4 py-2 text-xl font-bold">
                {formatCurrency(activeSlide.price)}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {slides.map((product, index) => (
                <button
                  key={`${product.id}-dot`}
                  type="button"
                  className={`focus-ring rounded-full transition-all duration-300 ${
                    index === normalizedActiveIndex
                      ? 'h-2.5 w-8 bg-white'
                      : 'h-2.5 w-2.5 bg-white/45 hover:bg-white/70'
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to ${product.name}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                className="focus-ring rounded-full border border-white/40 bg-black/25 px-4 py-2 text-sm font-semibold text-white transition hover:bg-black/45"
                aria-label="Previous slide"
              >
                {'<'}
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                className="focus-ring rounded-full border border-white/40 bg-black/25 px-4 py-2 text-sm font-semibold text-white transition hover:bg-black/45"
                aria-label="Next slide"
              >
                {'>'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="card-surface mb-8 rounded-3xl p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-800">Top Picks</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Featured Products</h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
            Carefully curated products built for daily work, fitness routines, and travel.
          </p>
        </div>

        <ProductGrid products={featuredProducts} isLoading={false} onAddToCart={onAddToCart} />
      </section>

      <ProductsPage
        hasFirebaseConfig={hasFirebaseConfig}
        seedMessage={seedMessage}
        seedError={seedError}
        productsError={productsError}
        categories={categories}
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        onSearchChange={onSearchChange}
        onCategoryChange={onCategoryChange}
        showSeedButton={showSeedButton}
        isSeeding={isSeeding}
        onSeedData={onSeedData}
        products={products}
        isLoading={isLoading}
        onAddToCart={onAddToCart}
        isEmbedded
      />

      <FAQPage isEmbedded />
      <CommunityPage isEmbedded />
      <ContactPage isEmbedded />
    </main>
  );
}

export default Home;
