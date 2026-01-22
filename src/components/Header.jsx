import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import SneakerHubLogo from './SneakerHubLogo';
import './Header.css';

export default function Header({ user, onLogout, cart, isAdmin }) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    // Check initial dark mode state
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  const handleLogout = () => {
    onLogout();
    setUserMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Handle search - could navigate to products with filter
      console.log('Search:', searchQuery);
    }
  };

  const handleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'false');
    }
  };

  return (
    <header className="header">
      <div className="container header-top">
        <Link to="/" className="logo">
          <SneakerHubLogo size={60} />
          <span className="logo-text">SneakerHub</span>
        </Link>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            🔍
          </button>
        </form>

        <div className="header-right">
          <button className="dark-mode-btn" onClick={handleDarkMode}>
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          <div className="user-account">
            {user ? (
              <div className="user-dropdown">
                <button 
                  className="account-btn"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  👤 <span className="name-text">{user.name}</span>
                </button>
                {userMenuOpen && (
                  <div className="dropdown-menu">
                    <Link to="/profile" onClick={() => setUserMenuOpen(false)}>
                      👤 Hồ sơ cá nhân
                    </Link>
                    <Link to="/orders" onClick={() => setUserMenuOpen(false)}>
                      📋 Đơn hàng
                    </Link>
                    <Link to="/settings" onClick={() => setUserMenuOpen(false)}>
                      ⚙️ Cài đặt
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="admin-link">
                        🛡️ Admin Panel
                      </Link>
                    )}
                    <button 
                      className="logout-link"
                      onClick={handleLogout}
                    >
                      🚪 Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="login-link">Đăng nhập</Link>
                <span className="divider">|</span>
                <Link to="/register" className="register-link">Đăng ký</Link>
              </div>
            )}
          </div>

          <Link to="/cart" className="cart-icon">
            🛒 <span className="cart-count">{cartCount}</span>
          </Link>
        </div>
      </div>

      <nav className="header-nav">
        <div className="container nav-content">
          <Link to="/">Trang chủ</Link>
          <Link to="/products">Sản phẩm</Link>
          <Link to="/about">Về chúng tôi</Link>
          <Link to="/contact">Liên hệ</Link>
        </div>
      </nav>
    </header>
  );
}
