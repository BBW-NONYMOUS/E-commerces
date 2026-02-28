import CatalogSection from '../features/storefront/components/CatalogSection.jsx';
import StorefrontStatusBanners from '../features/storefront/components/StorefrontStatusBanners.jsx';

function ProductsPage({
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
  onAddToCart,
  isEmbedded = false,
}) {
  const ContainerTag = isEmbedded ? 'section' : 'main';
  const HeadingTag = isEmbedded ? 'h2' : 'h1';
  const containerClassName = isEmbedded
    ? 'mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8'
    : 'flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8';

  return (
    <ContainerTag className={containerClassName} aria-label={isEmbedded ? 'Products' : 'Products page'}>
      <section className="card-surface mb-8 rounded-3xl p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-800">Products</p>
        <HeadingTag
          className={`mt-2 ${isEmbedded ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl'} font-bold text-slate-900`}
        >
          Browse Our Catalog
        </HeadingTag>
        <p className="mt-3 max-w-3xl text-base text-slate-600 sm:text-lg">
          Filter by category or search by keyword to quickly find the right products for your
          setup, routine, and travel plans.
        </p>
      </section>

      <StorefrontStatusBanners
        hasFirebaseConfig={hasFirebaseConfig}
        seedMessage={seedMessage}
        seedError={seedError}
        productsError={productsError}
      />

      <CatalogSection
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
      />
    </ContainerTag>
  );
}

export default ProductsPage;
