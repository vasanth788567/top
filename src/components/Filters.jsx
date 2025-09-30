export default function Filters({ category, setCategory, sort, setSort, products }) {
  // Get unique categories
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <div className="filters">
      {/* Category Filter */}
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c, i) => (
          <option key={i} value={c}>
            {c}
          </option>
        ))}
      </select>

      {/* Sort */}
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort By</option>
        <option value="priceLowHigh">Price: Low → High</option>
        <option value="priceHighLow">Price: High → Low</option>
        <option value="ratingHighLow">Rating: High → Low</option>
      </select>
    </div>
  );
}
