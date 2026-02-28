import ProductFilters from '../../../components/products/ProductFilters.jsx';
import ProductGrid from '../../../components/products/ProductGrid.jsx';

function CatalogSection({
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
}) {
  return (
    <section id="product-catalog" className="scroll-mt-4">
      <ProductFilters
        categories={categories}
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        onSearchChange={onSearchChange}
        onCategoryChange={onCategoryChange}
      />

      {showSeedButton && (
        <section className="card-surface mb-4 flex flex-col items-start justify-between gap-3 rounded-2xl border-dashed p-4 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-600">
            Your Firestore `products` collection is empty. Add starter data to test the storefront.
          </p>
          <button
            type="button"
            className="focus-ring inline-flex items-center justify-center rounded-xl border border-teal-700 px-4 py-2.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            onClick={onSeedData}
            disabled={isSeeding}
          >
            {isSeeding ? 'Seeding...' : 'Seed Sample Data'}
          </button>
        </section>
      )}

      <ProductGrid products={products} isLoading={isLoading} onAddToCart={onAddToCart} />
    </section>
  );
}

export default CatalogSection;
