import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios"; 
import { FaStar, FaStarHalfAlt } from 'react-icons/fa';
import PopularProducts from "../Components/PopularProducts";
import { useAppContext } from '../context/AppContext'; 
import'../css/index.css';
import {useNavigate} from 'react-router-dom'

export default function ProductDetails() {
  const {addToCartbtn} = useAppContext();
  const navigate = useNavigate();
  const goCart = () => {
    addToCartbtn(product);
      navigate('/cart');
    };

  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  //const { addToCart } = useAppContext(); 

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        console.error("Failed to fetch product:", err);
        setError("Product not found or an error occurred.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
      //addToCart(); 
      addToCartbtn(product);
      alert(`${product.name} added to cart!`); 
  };


  if (loading) {
    return <p className="text-center mt-5">Loading product details...</p>;
  }

  if (error) {
    return <p className="text-center mt-5 text-danger">{error}</p>;
  }

  if (!product) {
    return <p className="text-center mt-5">Product data is missing.</p>;
  }

  return (
    <div className="product-details">
      <div className="row">
        <div className="col-12 col-md-6 d-flex justify-content-center align-items-center">
          <div className="product-image-wrapper border rounded p-3 bg-light d-flex justify-content-center align-items-center" style={{ maxWidth: '450px', height: '450px' }}>
            <img 
              src={product.img} 
              alt={product.name} 
              className="img-fluid" 
              style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
            />
          </div>
        </div>
        <div className="col-12 col-md-6 pt-4 pt-md-0">
          <h1 className="mb-3 product-name">{product.name}</h1>

          <div className="d-flex align-items-center gap-2">
            <p className="rating-text mb-0">4.5</p>
            <div className="d-flex align-items-center gap-1 star">
              <FaStar style={{ height: '0.8rem', width: '0.8rem' }} />
              <FaStar style={{ height: '0.8rem', width: '0.8rem' }} />
              <FaStar style={{ height: '0.8rem', width: '0.8rem' }} />
              <FaStar style={{ height: '0.8rem', width: '0.8rem' }} />
              <FaStarHalfAlt style={{ height: '0.8rem', width: '0.8rem' }} />
            </div>
          </div>
          <p className="lead text-secondary mb-4 des">{product.description}</p>
          
          <div className="d-flex align-items-baseline mb-4">
            <h3 className="fw-medium me-2 mb-0 color">${product.price}</h3>
          </div>

          <div className="mb-4">
            <p className="mb-1 color"><strong>Brand :</strong> {product.brand || 'N/A'}</p>
            <p className="mb-1 color"><strong>Color :</strong> {product.color || 'N/A'}</p>
            <p className="mb-1 color"><strong>Category :</strong> {product.category || 'N/A'}</p>
          </div>
          <div className="d-flex gap-2">
            <button 
                className="det-but-add"
                onClick={handleAddToCart} 
            >
              Add to Cart
            </button>
            <button className=" det-button-buy" onClick={goCart}>
              Buy Now
            </button>
          </div>
        </div>
      </div>
      <PopularProducts/>
    </div>
  );
}