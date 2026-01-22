import { useNavigate } from 'react-router-dom';
import './UserProfile.css';

export default function UserProfile({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Bạn có chắc chắn muốn đăng xuất?')) {
      onLogout();
      navigate('/');
    }
  };

  return (
    <div className="profile-page">
      <div className="container">
        <h1>Hồ sơ cá nhân</h1>

        <div className="profile-content">
          <div className="profile-card">
            <div className="profile-header">
              <div className="avatar">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="profile-info">
                <h2>{user?.name}</h2>
                <p>{user?.email}</p>
              </div>
            </div>

            <div className="profile-details">
              <div className="detail-group">
                <label>Số điện thoại</label>
                <p>{user?.phone || 'Chưa cập nhật'}</p>
              </div>
              <div className="detail-group">
                <label>Địa chỉ</label>
                <p>{user?.address || 'Chưa cập nhật'}</p>
              </div>
            </div>

            <div className="profile-actions">
              <button className="edit-btn">Chỉnh sửa thông tin</button>
              <button className="change-password-btn">Đổi mật khẩu</button>
              <button onClick={handleLogout} className="logout-btn">Đăng xuất</button>
            </div>
          </div>

          <div className="profile-sidebar">
            <div className="quick-links">
              <h3>Menu nhanh</h3>
              <ul>
                <li><a href="/orders">📋 Đơn hàng của tôi</a></li>
                <li><a href="#wishlist">❤️ Sản phẩm yêu thích</a></li>
                <li><a href="#reviews">⭐ Đánh giá của tôi</a></li>
                <li><a href="#addresses">📍 Địa chỉ</a></li>
                <li><a href="#payments">💳 Phương thức thanh toán</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
