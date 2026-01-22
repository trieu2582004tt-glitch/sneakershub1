import { Link } from 'react-router-dom';
import './Cart.css';

export default function Cart({ cart, onRemove, onUpdate }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountTotal = cart.reduce((sum, item) => {
    const discountedPrice = item.price * (1 - (item.discount || 0) / 100);
    return sum + (discountedPrice * item.quantity);
  }, 0);

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Giỏ hàng</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>🛒 Giỏ hàng của bạn đang trống</p>
            <Link to="/products" className="continue-shopping-btn">
              Tiếp tục mua sắm
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items-section">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Sản phẩm</th>
                    <th>Giá</th>
                    <th>Số lượng</th>
                    <th>Tổng</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map(item => (
                    <tr key={item.id}>
                      <td className="product-cell">
                        <img src={item.image} alt={item.name} />
                        <div className="product-details">
                          <p className="product-name">{item.name}</p>
                          <p className="product-variant">
                            {item.selectedSize && `Size: ${item.selectedSize}`}
                            {item.selectedColor && ` | Màu: ${item.selectedColor}`}
                          </p>
                        </div>
                      </td>
                      <td>{item.price.toLocaleString('vi-VN')} ₫</td>
                      <td>
                        <div className="quantity-input">
                          <button onClick={() => onUpdate(item.id, item.quantity - 1)}>-</button>
                          <input 
                            type="number" 
                            value={item.quantity} 
                            onChange={(e) => onUpdate(item.id, parseInt(e.target.value) || 1)}
                            min="1"
                          />
                          <button onClick={() => onUpdate(item.id, item.quantity + 1)}>+</button>
                        </div>
                      </td>
                      <td className="total-cell">
                        {(item.price * item.quantity).toLocaleString('vi-VN')} ₫
                      </td>
                      <td>
                        <button 
                          className="remove-btn" 
                          onClick={() => onRemove(item.id)}
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="cart-summary">
              <h3>Tóm tắt đơn hàng</h3>
              
              <div className="summary-row">
                <span>Tổng tiền hàng:</span>
                <span>{total.toLocaleString('vi-VN')} ₫</span>
              </div>

              {cart.some(item => item.discount) && (
                <div className="summary-row discount">
                  <span>Tiết kiệm:</span>
                  <span className="discount-amount">
                    -{(total - discountTotal).toLocaleString('vi-VN')} ₫
                  </span>
                </div>
              )}

              <div className="summary-row">
                <span>Phí vận chuyển:</span>
                <span className="free">Miễn phí</span>
              </div>

              <div className="summary-row total">
                <span>Tổng cộng:</span>
                <span>{discountTotal.toLocaleString('vi-VN')} ₫</span>
              </div>

              <Link to="/checkout" className="checkout-btn">
                Tiến hành thanh toán
              </Link>

              <Link to="/products" className="continue-shopping">
                Tiếp tục mua sắm
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
