import ProductCard from './ProductCard.jsx';

function ProductGrid({ products, isLoading, onAddToCart }) {
  if (isLoading) {
    return (
      <section className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={`skeleton-${index}`}
            className="h-[305px] animate-pulse rounded-2xl border border-[#d6c6aa] bg-gradient-to-r from-amber-100/50 via-white to-amber-100/50"
          />
        ))}
      </section>
    );
  }

  if (!products.length) {
    return (
      <section className="rounded-2xl border border-dashed border-[#d6c6aa] bg-white/60 p-8 text-center text-slate-600">
        <p>No products found for your current filter. Try another category or search term.</p>
      </section>
    );
  }

  return (
    <section className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </section>
  );
}

export default ProductGrid;
