import { useEffect, useMemo, useState } from 'react';
import { formatCurrency } from '../../utils/formatCurrency.js';

function LandingHero({ products, onShopNow, onQuickAdd }) {
  const slides = useMemo(() => products.filter((product) => product.imageUrl).slice(0, 5), [products]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length < 2) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, [slides.length]);

  if (!slides.length) {
    return null;
  }

  const normalizedActiveIndex = activeIndex % slides.length;
  const activeSlide = slides[normalizedActiveIndex];

  return (
    <section
      className="card-surface mb-6 grid grid-cols-1 gap-4 rounded-3xl p-4 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]"
      aria-label="Featured products"
    >
      <div className="flex flex-col justify-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-800">
          Season Drop 2026
        </p>
        <h2 className="mt-2 text-2xl leading-tight tracking-tight text-slate-900 sm:text-3xl">
          Modern essentials for focused work, training, and travel.
        </h2>
        <p className="mt-3 max-w-prose text-sm text-slate-600 sm:text-base">
          Explore curated picks with reliable quality, clean design, and fast checkout in one
          storefront.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="focus-ring inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
            onClick={onShopNow}
          >
            Shop Collection
          </button>
          <button
            type="button"
            className="focus-ring inline-flex items-center justify-center rounded-xl border border-teal-700 px-4 py-2.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white"
            onClick={() => onQuickAdd(activeSlide)}
          >
            Quick Add: {activeSlide.name}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="rounded-xl border border-[#d6c6aa] bg-white/70 px-3 py-2">
            <strong className="block text-sm text-slate-900">8+</strong>
            <span className="text-xs text-slate-600">Top-rated products</span>
          </div>
          <div className="rounded-xl border border-[#d6c6aa] bg-white/70 px-3 py-2">
            <strong className="block text-sm text-slate-900">24h</strong>
            <span className="text-xs text-slate-600">Order turnaround</span>
          </div>
          <div className="rounded-xl border border-[#d6c6aa] bg-white/70 px-3 py-2">
            <strong className="block text-sm text-slate-900">Secure</strong>
            <span className="text-xs text-slate-600">Firestore-backed orders</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col overflow-hidden rounded-2xl border border-[#d6c6aa] bg-slate-950">
        <div
          className="flex w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${normalizedActiveIndex * 100}%)` }}
          aria-live="polite"
        >
          {slides.map((product) => (
            <article key={product.id} className="relative min-w-full">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-[240px] w-full object-cover sm:h-[300px]"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-4 text-white">
                <p className="text-[0.7rem] uppercase tracking-[0.1em] text-white/80">
                  {product.categorySlug?.replace('-', ' ') ?? 'featured'}
                </p>
                <h3 className="mt-1 text-lg leading-tight">{product.name}</h3>
                <strong className="mt-1 inline-block text-base">
                  {formatCurrency(product.price)}
                </strong>
              </div>
            </article>
          ))}
        </div>

        <div
          className="flex justify-center gap-2 bg-slate-950 px-3 py-3"
          role="tablist"
          aria-label="Featured product slides"
        >
          {slides.map((product, index) => (
            <button
              key={`${product.id}-dot`}
              type="button"
              className={`focus-ring h-2.5 rounded-full transition-all ${
                index === normalizedActiveIndex ? 'w-6 bg-white' : 'w-2.5 bg-white/40'
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to ${product.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LandingHero;
