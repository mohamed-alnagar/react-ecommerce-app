import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./ProductDetails.css";
function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);


  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p className="loading">Loading...</p>;

  return (
    <div className="product-details">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <h1>{product.title}</h1>
        <p className="description">{product.description}</p>
        <p className="price">${product.price}</p>
        <button className="btn" >Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductDetails;
