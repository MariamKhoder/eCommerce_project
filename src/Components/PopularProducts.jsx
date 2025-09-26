import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from './ProductCard';
import '../css/index.css';
import { Link } from "react-router-dom";

export default function PopularProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const url = "http://localhost:5000/products?_limit=5";
    const fetchProducts = async () => {
      try {
        const response = await axios.get(url);
        setProducts(response.data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <div className="text-center">Loading products...</div>;
  }
  if (error) {
    return <div className="text-center text-danger">Error: {error}</div>;
  }

  return (
    <div className="products-section">
      <h2 className="section-title-1">
        Popular <span>Products</span>
      </h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Link to="/shop"><button className="see-more-btn">See more</button></Link>
    </div>
  );
}
