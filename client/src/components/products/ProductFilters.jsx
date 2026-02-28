function ProductFilters({
  categories,
  searchTerm,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
}) {
  return (
    <section className="card-surface mb-5 grid grid-cols-1 gap-4 rounded-2xl p-4 md:grid-cols-[2fr_1fr]">
      <div className="flex flex-col gap-1">
        <label
          className="text-xs font-semibold uppercase tracking-[0.05em] text-slate-600"
          htmlFor="product-search"
        >
          Search products
        </label>
        <input
          id="product-search"
          className="focus-ring w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          type="search"
          value={searchTerm}
          placeholder="Search by name, description, or tag..."
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          className="text-xs font-semibold uppercase tracking-[0.05em] text-slate-600"
          htmlFor="category-filter"
        >
          Category
        </label>
        <select
          id="category-filter"
          className="focus-ring w-full rounded-xl border border-[#d6c6aa] bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">All products</option>
          {categories.map((category) => {
            const slug = category.slug ?? category.id;
            return (
              <option key={slug} value={slug}>
                {category.name}
              </option>
            );
          })}
        </select>
      </div>
    </section>
  );
}

export default ProductFilters;
