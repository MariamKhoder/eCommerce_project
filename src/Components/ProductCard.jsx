import React from 'react';
import { FaHeart, FaStar, FaStarHalfAlt } from 'react-icons/fa';
import '../css/index.css';
import { useNavigate } from "react-router-dom";
import { useAppContext } from '../context/AppContext'; 

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useAppContext();
  const isProdFavorite = isFavorite(product.id);

  const handleProductClick = () => {
    navigate(`/products/${product.id}`);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation(); 
    toggleFavorite(product.id); 
  };

  return (
    <div onClick={handleProductClick} className="product-card-container" style={{ cursor: "pointer" }}>
      <div className="card-image-wrapper position-relative d-flex justify-content-center align-items-center">
        <img
          src={product.img}
          alt={product.name}
          className="img-fluid p-3"
        />
        <button 
          className="favorite-button position-absolute top-0 end-0 m-2 border-0 bg-transparent"
          onClick={handleFavoriteClick} 
        >
          <FaHeart 
            style={{ height: '1rem', width: '1rem' }} 
            className={isProdFavorite ? "text-dark" : "text-secondary"} 
          />
        </button>
      </div>

      <p className="product-name-card fw-bold pt-2 w-100">{product.name}</p>
      <p className="product-description w-100 text-muted d-none d-sm-block">{product.description}</p>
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

      <div className="d-flex align-items-end justify-content-between w-100 mt-2">
        <p className="product-price fw-bold mb-0">${product.price}</p>
        <button className="buy-now-btn d-none d-sm-block">
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;