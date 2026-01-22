import { useState, useEffect } from 'react';
import './Orders.css';

export default function Orders({ user }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(savedOrders);
    console.log('✓ Tải đơn hàng từ localStorage:', savedOrders);
  }, []);

  // Lắng nghe thay đổi localStorage từ tab khác
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'orders' && e.newValue) {
        try {
          const updatedOrders = JSON.parse(e.newValue);
          setOrders(updatedOrders);
          console.log('✓ Đồng bộ đơn hàng từ tab khác:', updatedOrders);
        } catch (error) {
          console.error('Error syncing orders:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="orders-page">
      <div className="container">
        <h1>Đơn hàng của tôi</h1>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <p>📦 Bạn chưa có đơn hàng nào</p>
            <a href="/products" className="shop-btn">Mua sắm ngay</a>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>Đơn hàng #{order.id}</h3>
                    <p className="order-date">
                      {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                  <div className="order-status">
                    <span className={`status-badge ${order.status}`}>
                      {order.status === 'pending' ? '⏳ Chờ xác nhận' : '✓ Hoàn thành'}
                    </span>
                  </div>
                </div>

                <div className="order-items">
                  {order.items.map(item => (
                    <div key={item.id} className="order-item">
                      <img src={item.image} alt={item.name} />
                      <div className="item-info">
                        <p className="item-name">{item.name}</p>
                        <p className="item-details">
                          x{item.quantity} | {(item.price * item.quantity).toLocaleString('vi-VN')} ₫
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-info">
                    <p><strong>Giao cho:</strong> {order.customerInfo.fullName}</p>
                    <p><strong>Địa chỉ:</strong> {order.customerInfo.address}</p>
                    <p><strong>Tổng tiền:</strong> <span className="total">{order.total.toLocaleString('vi-VN')} ₫</span></p>
                  </div>
                  <button className="detail-btn">Xem chi tiết</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
