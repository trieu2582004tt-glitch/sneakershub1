import { useParams } from 'react-router-dom';
import { useState } from 'react';
import './ProductDetail.css';

export default function ProductDetail({ onAddToCart }) {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  const product = {
    id: parseInt(id),
    name: 'Nike Air Max 90',
    brand: 'Nike',
    price: 120,
    discount: 10,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    description: 'Thoải mái hàng ngày với Nike Air Max 90. Thiết kế biểu tượng với công nghệ đệm Air Max.',
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    colors: ['Trắng', 'Đen', 'Xám', 'Xanh'],
    reviews: 128,
    rating: 4.5,
    inStock: true,
    specifications: {
      'Loại': 'Sneaker cao cấp',
      'Thương hiệu': 'Nike',
      'Chất liệu': 'Da lộn + Nylon',
      'Đế': 'Cao su tổng hợp',
      'Công nghệ': 'Air Max Cushioning',
    },
    reviews_list: [
      { author: 'John', rating: 5, text: 'Sản phẩm tuyệt vời!' },
      { author: 'Jane', rating: 4, text: 'Thoải mái và đẹp' },
      { author: 'Mike', rating: 5, text: 'Chất lượng tốt' },
    ]
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Vui lòng chọn size và màu sắc');
      return;
    }
    
    const cartItem = {
      ...product,
      quantity,
      selectedSize,
      selectedColor
    };
    
    onAddToCart(cartItem);
    alert('Đã thêm vào giỏ hàng!');
  };

  const discountedPrice = product.price * (1 - product.discount / 100);

  return (
    <div className="product-detail-page">
      <div className="container">
        <div className="product-detail-content">
          <div className="product-image-section">
            <img src={product.image} alt={product.name} />
            {product.discount > 0 && (
              <span className="discount-badge">-{product.discount}%</span>
            )}
          </div>

          <div className="product-info-section">
            <div className="product-header">
              <p className="brand">{product.brand}</p>
              <h1>{product.name}</h1>
              <div className="rating">
                <span className="stars">★★★★☆</span>
                <span className="rating-text">({product.reviews} đánh giá)</span>
              </div>
            </div>

            <div className="price-section">
              {product.discount > 0 ? (
                <>
                  <span className="original-price">{product.price.toLocaleString('vi-VN')} ₫</span>
                  <span className="sale-price">{discountedPrice.toLocaleString('vi-VN')} ₫</span>
                </>
              ) : (
                <span className="price">{product.price.toLocaleString('vi-VN')} ₫</span>
              )}
            </div>

            <p className="description">{product.description}</p>

            <div className="selection-section">
              <div className="select-group">
                <label>Chọn Size:</label>
                <div className="size-options">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="select-group">
                <label>Chọn Màu sắc:</label>
                <div className="color-options">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      className={`color-btn ${selectedColor === color ? 'active' : ''}`}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="select-group">
                <label>Số lượng:</label>
                <div className="quantity-selector">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <input type="number" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} min="1" />
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <button className="add-to-cart-btn" onClick={handleAddToCart}>
                🛒 Thêm vào giỏ hàng
              </button>
              <button className="buy-now-btn">
                💳 Mua ngay
              </button>
            </div>

            <div className="info-boxes">
              <div className="info-box">
                <span>✓ 100% chính hãng</span>
              </div>
              <div className="info-box">
                <span>📦 Giao hàng miễn phí</span>
              </div>
              <div className="info-box">
                <span>🔄 Hoàn trả trong 30 ngày</span>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="specifications-section">
          <h2>Thông số kỹ thuật</h2>
          <table className="specs-table">
            <tbody>
              {Object.entries(product.specifications).map(([key, value]) => (
                <tr key={key}>
                  <td className="spec-label">{key}</td>
                  <td className="spec-value">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Reviews */}
        <div className="reviews-section">
          <h2>Đánh giá từ khách hàng</h2>
          <div className="reviews-list">
            {product.reviews_list.map((review, index) => (
              <div key={index} className="review-item">
                <div className="review-header">
                  <span className="reviewer-name">{review.author}</span>
                  <span className="review-rating">{'★'.repeat(review.rating)}</span>
                </div>
                <p className="review-text">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
