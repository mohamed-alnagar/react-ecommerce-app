import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../../components/ProductCard/ProductCard";
import './SearchResults.css'
function SearchResults({ products }) {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q");

  const filteredProducts = useMemo(() => {
    if (!query) return [];
    if (!products || products.length === 0) return [];
    const q = query.toLowerCase();
    return products.filter((product) =>
      product.title.toLowerCase().includes(q)
    );
  }, [query, products]);

  if (!products || products.length === 0) return <p>Loading products...</p>;

  if (!query) return <p>Please enter a search term</p>;

  return (
    <div className="search-results">

      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="no-products">No products found</p>
      )}
    </div>
  );
}

export default SearchResults;
