import { useState } from "react";
import productsData from "./data/products";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import ProductList from "./components/ProductList";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [products, setProducts] = useState(productsData);

  // filter + search + sort logic
  const filteredProducts = products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => (category === "All" ? true : p.category === category))
    .sort((a, b) => {
      if (sort === "priceLowHigh") return a.price - b.price;
      if (sort === "priceHighLow") return b.price - a.price;
      if (sort === "ratingHighLow") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="app">
      <h1>🛒 Product Listing</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <Filters
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        products={productsData}
      />

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;
