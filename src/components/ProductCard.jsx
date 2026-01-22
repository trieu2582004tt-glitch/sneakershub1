import './ProductCard.css';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image || 'https://via.placeholder.com/300x300?text=Shoe'} alt={product.name} />
        {product.discount && <span className="discount-badge">-{product.discount}%</span>}
      </div>
      
      <div className="product-info">
        <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
        <p className="brand">{product.brand}</p>
        
        <div className="rating">
          <span className="stars">★★★★★</span>
          <span className="rating-count">({product.reviews || 0})</span>
        </div>

        <div className="price-section">
          {product.discount ? (
            <>
              <span className="original-price">{product.price.toLocaleString('vi-VN')} ₫</span>
              <span className="sale-price">{(product.price * (1 - product.discount / 100)).toLocaleString('vi-VN')} ₫</span>
            </>
          ) : (
            <span className="price">{product.price.toLocaleString('vi-VN')} ₫</span>
          )}
        </div>

        <div className="product-actions">
          <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>
            🛒 Thêm vào giỏ
          </button>
          <Link to={`/product/${product.id}`} className="view-details-btn">
            Xem chi tiết
          </Link>
        </div>
      </div>
    </div>
  );
}
