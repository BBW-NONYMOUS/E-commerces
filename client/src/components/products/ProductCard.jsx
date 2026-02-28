import { formatCurrency } from '../../utils/formatCurrency.js';

function ProductCard({ product, onAddToCart }) {
  const stock = Number(product.stock);
  const hasStockValue = Number.isFinite(stock);
  const isOutOfStock = hasStockValue && stock <= 0;

  return (
    <article className="card-surface card-hover overflow-hidden rounded-2xl">
      {product.imageUrl ? (
        <img src={product.imageUrl} alt={product.name} className="h-44 w-full object-cover" loading="lazy" />
      ) : (
        <div className="grid h-40 w-full place-items-center bg-gradient-to-r from-stone-200 to-amber-100 text-sm text-slate-600">
          No product image
        </div>
      )}

      <div className="p-4">
        <p className="text-[0.66rem] font-semibold uppercase tracking-[0.13em] text-teal-700">
          {product.categorySlug?.replace('-', ' ') ?? 'Featured'}
        </p>
        <h3 className="text-base font-semibold text-slate-900">{product.name}</h3>
        <p className="mt-2 min-h-[2.6em] text-sm leading-relaxed text-slate-600">{product.description}</p>

        <div className="mb-3 mt-3 flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-slate-900">{formatCurrency(product.price)}</span>
          <span className="text-xs text-slate-500">
            {hasStockValue ? `${stock} in stock` : 'Stock available'}
          </span>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex w-full items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isOutOfStock}
          onClick={() => onAddToCart(product)}
        >
          {isOutOfStock ? 'Out of stock' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
