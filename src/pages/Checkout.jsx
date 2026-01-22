import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

/**
 * Casso API Integration for automatic payment verification
 * 
 * To enable automatic payment confirmation:
 * 1. Visit: https://casso.vn/
 * 2. Register for a free account
 * 3. Get your API Key from Casso dashboard
 * 4. Replace 'YOUR_CASSO_API_KEY_HERE' with your actual API key
 * 
 * ⚠️ IMPORTANT: Without API Key, payment verification WILL NOT WORK
 * Users must wait for automatic detection OR use COD payment method
 * 
 * VietQR References:
 * - QR Code API: https://vietqr.io/intro
 * - Casso Payment Verification: https://casso.vn/
 */

// Casso API Key - REQUIRED for payment verification
const CASSO_API_KEY = 'YOUR_CASSO_API_KEY_HERE'; // Replace with actual key from https://casso.vn/
const ACCOUNT_NUMBER = '0915934637';

export default function Checkout({ cart, user, onClearCart }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: '',
    district: '',
    paymentMethod: 'cod',
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentPending, setPaymentPending] = useState(false);
  const [orderId] = useState('ORD-' + Date.now());
  const [checkingPayment, setCheckingPayment] = useState(false);
  const [autoCheckInterval, setAutoCheckInterval] = useState(null);
  const [paymentMessage, setPaymentMessage] = useState('');
  const [paymentError, setPaymentError] = useState(false);

  const total = cart.reduce((sum, item) => {
    const discountedPrice = item.price * (1 - (item.discount || 0) / 100);
    return sum + (discountedPrice * item.quantity);
  }, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address) {
      alert('Vui lòng điền đầy đủ thông tin');
      return;
    }

    // For bank transfer, show payment details instead of completing order
    if (formData.paymentMethod === 'bank') {
      setPaymentPending(true);
      return;
    }

    // For COD, complete order immediately
    completeOrder();
  };

  const completeOrder = () => {
    const order = {
      id: orderId,
      items: cart,
      customerInfo: formData,
      total: total,
      status: 'confirmed',
      paymentMethod: formData.paymentMethod,
      createdAt: new Date().toISOString(),
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    setOrderPlaced(true);
    onClearCart();
  };

  const handlePaymentConfirmed = () => {
    // After user confirms they've transferred money
    const order = {
      id: orderId,
      items: cart,
      customerInfo: formData,
      total: total,
      status: 'payment_confirmed',
      paymentMethod: 'bank',
      createdAt: new Date().toISOString(),
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    setOrderPlaced(true);
    onClearCart();
  };

  // Check payment status via Casso API
  const checkPaymentStatus = async (showError = false) => {
    try {
      setCheckingPayment(true);
      setPaymentMessage('');
      setPaymentError(false);

      // Validate API key is configured
      if (CASSO_API_KEY === 'YOUR_CASSO_API_KEY_HERE') {
        throw new Error('Casso API Key not configured');
      }

      // Casso API - Get transactions for the account
      const response = await fetch(
        `https://api.casso.vn/v2/transactions?pageIndex=0&pageSize=20`,
        {
          headers: {
            'Authorization': `Apikey ${CASSO_API_KEY}`,
          }
        }
      );

      if (response.ok) {
        const data = await response.json();
        // Check if payment was received with the order ID in description
        const payment = data.data.records?.find(
          record => 
            record.description?.includes(orderId) &&
            Math.abs(record.amount - total) < 1000
        );

        if (payment) {
          // ✅ Thanh toán thành công
          setPaymentMessage('✅ Thanh toán thành công! Đang xử lý đơn hàng...');
          await new Promise(resolve => setTimeout(resolve, 1500));
          completeOrder();
          if (autoCheckInterval) {
            clearInterval(autoCheckInterval);
            setAutoCheckInterval(null);
          }
          return true;
        } else if (showError) {
          // ❌ Thanh toán thất bại - chưa nhận được thanh toán
          setPaymentMessage('❌ Thanh toán thất bại - Chưa nhận được thanh toán của bạn. Vui lòng chuyển khoản và thử lại.');
          setPaymentError(true);
          await new Promise(resolve => setTimeout(resolve, 4000));
          setPaymentMessage('');
          setPaymentError(false);
        }
      } else if (showError) {
        setPaymentMessage('❌ Lỗi kết nối với hệ thống thanh toán. Vui lòng thử lại sau.');
        setPaymentError(true);
        await new Promise(resolve => setTimeout(resolve, 3000));
        setPaymentMessage('');
        setPaymentError(false);
      }
    } catch (error) {
      if (showError) {
        setPaymentMessage('❌ ' + error.message);
        setPaymentError(true);
        await new Promise(resolve => setTimeout(resolve, 3000));
        setPaymentMessage('');
        setPaymentError(false);
      }
    }
    setCheckingPayment(false);
    return false;
  };

  // Manual payment confirmation
  const handleManualPaymentConfirm = async () => {
    // Check if API key is configured
    if (CASSO_API_KEY === 'YOUR_CASSO_API_KEY_HERE') {
      setPaymentMessage('⚠️ Hệ thống chưa được cấu hình Casso API Key. Vui lòng liên hệ admin để kích hoạt thanh toán trực tuyến.');
      setPaymentError(true);
      await new Promise(resolve => setTimeout(resolve, 5000));
      setPaymentMessage('');
      setPaymentError(false);
      return;
    }

    setCheckingPayment(true);
    const paymentFound = await checkPaymentStatus(true);
    setCheckingPayment(false);
  };

  // Auto check payment status when payment pending
  useEffect(() => {
    if (paymentPending && !autoCheckInterval) {
      // Check every 3 seconds for payment confirmation (background auto-check)
      const interval = setInterval(() => {
        checkPaymentStatus(false); // Don't show error in auto-check
      }, 3000);
      setAutoCheckInterval(interval);

      return () => clearInterval(interval);
    }
  }, [paymentPending, autoCheckInterval]);

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="container">
          <p>Giỏ hàng của bạn đang trống</p>
          <button onClick={() => navigate('/products')}>Quay lại mua sắm</button>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>Đặt hàng thành công!</h2>
            <p>Mã đơn hàng: <strong>{orderId}</strong></p>
            <p>Cảm ơn bạn đã mua hàng tại SneakerHub!</p>
            {formData.paymentMethod === 'bank' ? (
              <p style={{color: '#ff6b35', fontWeight: 'bold'}}>
                ✅ Chuyển khoản thành công! Đơn hàng của bạn đang được xử lý.
              </p>
            ) : (
              <p>Chúng tôi sẽ liên hệ với bạn sớm nhất để xác nhận đơn hàng.</p>
            )}
            
            <div className="order-summary-success">
              <h3>Thông tin đơn hàng</h3>
              <p><strong>Tên khách hàng:</strong> {formData.fullName}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Điện thoại:</strong> {formData.phone}</p>
              <p><strong>Địa chỉ:</strong> {formData.address}, {formData.district}, {formData.city}</p>
              <p><strong>Tổng tiền:</strong> <span className="price">{total.toLocaleString('vi-VN')} ₫</span></p>
              <p><strong>Phương thức thanh toán:</strong> {formData.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng' : 'Chuyển khoản ngân hàng'}</p>
              <p><strong>Trạng thái:</strong> {formData.paymentMethod === 'bank' ? '💳 Đã thanh toán' : '⏳ Chờ xác nhận'}</p>
            </div>

            <div className="buttons-success">
              <button onClick={() => navigate('/')}>Quay lại trang chủ</button>
              <button onClick={() => navigate('/orders')}>Xem đơn hàng của tôi</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (paymentPending) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="payment-pending-section">
            <div className="payment-pending-header">
              <h2>Vui lòng hoàn tất thanh toán</h2>
              <p>Mã đơn hàng: <strong>{orderId}</strong></p>
            </div>

            <div className="payment-details-card">
              <h3>💳 Thông tin chuyển khoản</h3>
              
              <div className="qr-code-full-section">
                <div className="qr-display">
                  <img 
                    src={`https://img.vietqr.io/image/MB-0915934637-compact.png?amount=${Math.floor(total)}&addInfo=${encodeURIComponent(orderId)}&accountName=A%20VI%20TRIEU`}
                    alt="QR Code thanh toán"
                    className="qr-code-large"
                  />
                  <p className="qr-scan-hint">📱 Quét mã QR bằng ứng dụng ngân hàng</p>
                </div>

                <div className="transfer-info">
                  <div className="info-item">
                    <span className="info-label">🏦 Ngân hàng:</span>
                    <span className="info-value">MBbank</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">👤 Chủ tài khoản:</span>
                    <span className="info-value">A VI TRIEU</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">💰 Số tài khoản:</span>
                    <span className="info-value account-number">0915934637</span>
                  </div>
                  <div className="info-item highlight">
                    <span className="info-label">💵 Số tiền cần chuyển:</span>
                    <span className="info-value amount">{total.toLocaleString('vi-VN')} ₫</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">📝 Nội dung chuyển khoản:</span>
                    <span className="info-value memo">{orderId}</span>
                  </div>
                </div>
              </div>

              <div className="payment-steps">
                <h4>📋 Hướng dẫn thanh toán:</h4>
                <ol>
                  <li>Mở ứng dụng ngân hàng hoặc ví điện tử (MB Bank, VPBank, Agribank...)</li>
                  <li>Chọn chức năng "Quét mã QR" hoặc "Chuyển khoản"</li>
                  <li>Quét mã QR bên trên hoặc nhập số tài khoản: <strong>0915934637</strong></li>
                  <li>Xác nhận số tiền: <strong>{total.toLocaleString('vi-VN')} ₫</strong></li>
                  <li>Ghi nội dung chuyển: <strong>{orderId}</strong></li>
                  <li>Hoàn thành giao dịch</li>
                </ol>
              </div>

              <div className="payment-confirmation">
                {paymentMessage && (
                  <div className={`payment-status-message ${paymentError ? 'error' : 'success'}`}>
                    {paymentMessage}
                  </div>
                )}
                <p>⏳ <strong>Chuyển khoản xong?</strong></p>
                <p style={{fontSize: '13px', color: '#666', margin: '8px 0'}}>
                  {checkingPayment ? (
                    <>
                      🔄 Đang kiểm tra thanh toán... (Hệ thống sẽ tự động cập nhật khi nhận được thanh toán)
                    </>
                  ) : (
                    <>
                      Nhấn nút bên dưới để kiểm tra thanh toán. Nếu đã chuyển khoản, sẽ báo "✅ Thành công"
                      <br/><small style={{color: '#ff6b35'}}>💡 Mẹo: Bạn cũng có thể đợi hệ thống tự động phát hiện thanh toán</small>
                    </>
                  )}
                </p>
                <button 
                  className="confirm-payment-btn"
                  onClick={handleManualPaymentConfirm}
                  disabled={checkingPayment}
                  style={{opacity: checkingPayment ? 0.7 : 1}}
                >
                  {checkingPayment ? '🔄 Đang kiểm tra...' : '✓ Kiểm tra và xác nhận thanh toán'}
                </button>
                <button 
                  className="back-checkout-btn"
                  onClick={() => {
                    setPaymentPending(false);
                    setPaymentMessage('');
                    setPaymentError(false);
                    if (autoCheckInterval) {
                      clearInterval(autoCheckInterval);
                      setAutoCheckInterval(null);
                    }
                  }}
                >
                  ← Quay lại
                </button>
              </div>
            </div>

            <div className="order-summary-pending">
              <h3>📦 Thông tin đơn hàng</h3>
              <div className="pending-items">
                {cart.map(item => (
                  <div key={item.id} className="pending-item">
                    <img src={item.image} alt={item.name} />
                    <div className="pending-item-info">
                      <p className="pending-item-name">{item.name}</p>
                      <p className="pending-item-qty">x{item.quantity}</p>
                    </div>
                    <p className="pending-item-price">
                      {(item.price * (1 - (item.discount || 0) / 100) * item.quantity).toLocaleString('vi-VN')} ₫
                    </p>
                  </div>
                ))}
              </div>
              <div className="pending-total">
                <p><strong>Tổng cộng:</strong> <span className="amount">{total.toLocaleString('vi-VN')} ₫</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Thanh toán</h1>

        <div className="checkout-content">
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-section">
                <h3>Thông tin giao hàng</h3>
                
                <div className="form-group">
                  <label>Họ và tên</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Số điện thoại</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Địa chỉ</label>
                  <input 
                    type="text" 
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Số nhà, tên đường..."
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Thành phố</label>
                    <input 
                      type="text" 
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Quận/Huyện</label>
                    <input 
                      type="text" 
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Phương thức thanh toán</h3>
                
                <div className="payment-options">
                  <label className="payment-option">
                    <input 
                      type="radio" 
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                    />
                    <span>Thanh toán khi nhận hàng (COD)</span>
                  </label>
                  
                  <label className="payment-option">
                    <input 
                      type="radio" 
                      name="paymentMethod"
                      value="bank"
                      checked={formData.paymentMethod === 'bank'}
                      onChange={handleInputChange}
                    />
                    <span>Chuyển khoản ngân hàng (QR Code)</span>
                  </label>
                </div>

                {formData.paymentMethod === 'bank' && (
                  <div className="bank-transfer-section">
                    <h4>💳 Thanh toán bằng QR Code</h4>
                    <div className="qr-code-container">
                      {/* 
                        VietQR Quick Link API - tạo QR code động với amount & description
                        Reference: https://vietqr.io/intro
                        Format: https://img.vietqr.io/image/{BANK_ID}-{ACCOUNT_NO}-{TEMPLATE}.png?amount={AMOUNT}&addInfo={DESCRIPTION}&accountName={NAME}
                      */}
                      <img 
                        src={`https://img.vietqr.io/image/MB-0915934637-compact.png?amount=${Math.floor(total)}&addInfo=${encodeURIComponent(`ORD-${orderId}`)}&accountName=A%20VI%20TRIEU`}
                        alt="QR Code thanh toán"
                        className="qr-code-image"
                      />
                      <p className="qr-info">
                        <strong>Ngân hàng:</strong> MBbank<br/>
                        <strong>Số tài khoản:</strong> 0915934637<br/>
                        <strong>Chủ tài khoản:</strong> A VI TRIEU<br/>
                        <strong>Số tiền:</strong> {total.toLocaleString('vi-VN')} ₫<br/>
                        <strong>Nội dung chuyển khoản:</strong> ORD-{orderId}
                      </p>
                    </div>
                    <div className="qr-instructions">
                      <p>📱 <strong>Hướng dẫn thanh toán:</strong></p>
                      <ol>
                        <li>Mở ứng dụng ngân hàng hoặc ví điện tử của bạn</li>
                        <li>Chọn chức năng quét mã QR hoặc nhập thông tin chuyển khoản</li>
                        <li>Quét mã QR bên trên hoặc nhập số tài khoản: 0915934637</li>
                        <li>Nhập số tiền và ghi nội dung: ORD-{orderId}</li>
                        <li>Xác nhận và hoàn thành thanh toán</li>
                      </ol>
                    </div>
                  </div>
                )}
              </div>

              <button type="submit" className="place-order-btn">
                Đặt hàng
              </button>
            </form>
          </div>

          <div className="order-summary-section">
            <h3>Tóm tắt đơn hàng</h3>
            
            <div className="order-items">
              {cart.map(item => (
                <div key={item.id} className="order-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <p className="item-name">{item.name}</p>
                    <p className="item-qty">x{item.quantity}</p>
                  </div>
                  <p className="item-price">
                    {(item.price * (1 - (item.discount || 0) / 100) * item.quantity).toLocaleString('vi-VN')} ₫
                  </p>
                </div>
              ))}
            </div>

            <div className="order-total">
              <div className="total-row">
                <span>Tổng tiền hàng:</span>
                <span>{total.toLocaleString('vi-VN')} ₫</span>
              </div>
              <div className="total-row">
                <span>Phí vận chuyển:</span>
                <span className="free">Miễn phí</span>
              </div>
              <div className="total-row final">
                <span>Tổng cộng:</span>
                <span>{total.toLocaleString('vi-VN')} ₫</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
