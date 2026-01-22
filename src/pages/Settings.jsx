import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Settings.css';

export default function Settings({ user, onLogout, isAdmin }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('account');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('vi');
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    promotions: true,
    orders: true,
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [accountData, setAccountData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    const savedLanguage = localStorage.getItem('language') || 'vi';
    setDarkMode(savedDarkMode);
    setLanguage(savedLanguage);
    applyTheme(savedDarkMode);
  }, []);

  const applyTheme = (isDark) => {
    if (isDark) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  const handleDarkModeToggle = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode);
    applyTheme(newDarkMode);
  };

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const handleNotificationChange = (key) => {
    const updated = { ...notifications, [key]: !notifications[key] };
    setNotifications(updated);
    localStorage.setItem('notifications', JSON.stringify(updated));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert(language === 'vi' ? 'Mật khẩu không khớp' : 'Passwords do not match');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      alert(language === 'vi' ? 'Mật khẩu phải ít nhất 6 ký tự' : 'Password must be at least 6 characters');
      return;
    }
    alert(language === 'vi' ? 'Đổi mật khẩu thành công!' : 'Password changed successfully!');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleAccountChange = (e) => {
    const { name, value } = e.target;
    setAccountData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveAccount = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify({ ...user, ...accountData }));
    alert(language === 'vi' ? 'Cập nhật thông tin thành công!' : 'Profile updated successfully!');
  };

  const texts = {
    vi: {
      settings: 'Cài đặt',
      account: 'Tài khoản',
      security: 'Bảo mật',
      appearance: 'Giao diện',
      language: 'Ngôn ngữ',
      notifications: 'Thông báo',
      admin: 'Quản trị',
      darkMode: 'Chế độ tối',
      changePassword: 'Đổi mật khẩu',
      currentPassword: 'Mật khẩu hiện tại',
      newPassword: 'Mật khẩu mới',
      confirmPassword: 'Xác nhận mật khẩu',
      save: 'Lưu',
      update: 'Cập nhật',
      name: 'Tên',
      email: 'Email',
      phone: 'Số điện thoại',
      address: 'Địa chỉ',
      emailNotifications: 'Thông báo qua email',
      smsNotifications: 'Thông báo qua SMS',
      promotions: 'Khuyến mãi',
      orderUpdates: 'Cập nhật đơn hàng',
      vietnamese: 'Tiếng Việt',
      english: 'English',
      adminPanel: 'Bảng điều khiển Admin',
      goToAdmin: 'Đi đến Admin Panel',
      logout: 'Đăng xuất',
    },
    en: {
      settings: 'Settings',
      account: 'Account',
      security: 'Security',
      appearance: 'Appearance',
      language: 'Language',
      notifications: 'Notifications',
      admin: 'Admin',
      darkMode: 'Dark Mode',
      changePassword: 'Change Password',
      currentPassword: 'Current Password',
      newPassword: 'New Password',
      confirmPassword: 'Confirm Password',
      save: 'Save',
      update: 'Update',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      emailNotifications: 'Email Notifications',
      smsNotifications: 'SMS Notifications',
      promotions: 'Promotions',
      orderUpdates: 'Order Updates',
      vietnamese: 'Tiếng Việt',
      english: 'English',
      adminPanel: 'Admin Dashboard',
      goToAdmin: 'Go to Admin Panel',
      logout: 'Logout',
    }
  };

  const t = texts[language];

  return (
    <div className={`settings-page ${darkMode ? 'dark' : ''}`}>
      <div className="container">
        <h1>⚙️ {t.settings}</h1>

        <div className="settings-layout">
          <aside className="settings-menu">
            <button 
              className={`menu-item ${activeTab === 'account' ? 'active' : ''}`}
              onClick={() => setActiveTab('account')}
            >
              👤 {t.account}
            </button>
            <button 
              className={`menu-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              🔐 {t.security}
            </button>
            <button 
              className={`menu-item ${activeTab === 'appearance' ? 'active' : ''}`}
              onClick={() => setActiveTab('appearance')}
            >
              🌙 {t.appearance}
            </button>
            <button 
              className={`menu-item ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              🔔 {t.notifications}
            </button>
            {isAdmin && (
              <button 
                className={`menu-item ${activeTab === 'admin' ? 'active' : ''}`}
                onClick={() => setActiveTab('admin')}
              >
                🛡️ {t.admin}
              </button>
            )}
          </aside>

          <div className="settings-content">
            {/* Account Settings */}
            {activeTab === 'account' && (
              <div className="settings-section">
                <h2>👤 {t.account}</h2>
                <form onSubmit={handleSaveAccount}>
                  <div className="form-group">
                    <label>{t.name}</label>
                    <input 
                      type="text" 
                      name="name"
                      value={accountData.name}
                      onChange={handleAccountChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>{t.email}</label>
                    <input 
                      type="email" 
                      name="email"
                      value={accountData.email}
                      onChange={handleAccountChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>{t.phone}</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={accountData.phone}
                      onChange={handleAccountChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>{t.address}</label>
                    <textarea 
                      name="address"
                      value={accountData.address}
                      onChange={handleAccountChange}
                      rows="3"
                    />
                  </div>
                  <button type="submit" className="btn-primary">{t.update}</button>
                </form>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="settings-section">
                <h2>🔐 {t.security}</h2>
                <form onSubmit={handleChangePassword}>
                  <div className="form-group">
                    <label>{t.currentPassword}</label>
                    <input 
                      type="password" 
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>{t.newPassword}</label>
                    <input 
                      type="password" 
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>{t.confirmPassword}</label>
                    <input 
                      type="password" 
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary">{t.changePassword}</button>
                </form>
              </div>
            )}

            {/* Appearance Settings */}
            {activeTab === 'appearance' && (
              <div className="settings-section">
                <h2>🌙 {t.appearance}</h2>
                
                <div className="setting-item">
                  <div className="setting-label">
                    <span>{t.darkMode}</span>
                    <p className="setting-desc">
                      {language === 'vi' ? 'Bật/Tắt chế độ tối' : 'Enable/Disable dark mode'}
                    </p>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={darkMode}
                      onChange={handleDarkModeToggle}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-label">
                    <span>{t.language}</span>
                    <p className="setting-desc">
                      {language === 'vi' ? 'Chọn ngôn ngữ' : 'Choose language'}
                    </p>
                  </div>
                  <select value={language} onChange={handleLanguageChange} className="language-select">
                    <option value="vi">{t.vietnamese}</option>
                    <option value="en">{t.english}</option>
                  </select>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <div className="settings-section">
                <h2>🔔 {t.notifications}</h2>
                
                <div className="setting-item">
                  <div className="setting-label">
                    <span>{t.emailNotifications}</span>
                    <p className="setting-desc">
                      {language === 'vi' ? 'Nhận thông báo qua email' : 'Receive notifications via email'}
                    </p>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={notifications.email}
                      onChange={() => handleNotificationChange('email')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-label">
                    <span>{t.smsNotifications}</span>
                    <p className="setting-desc">
                      {language === 'vi' ? 'Nhận thông báo qua SMS' : 'Receive notifications via SMS'}
                    </p>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={notifications.sms}
                      onChange={() => handleNotificationChange('sms')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-label">
                    <span>{t.promotions}</span>
                    <p className="setting-desc">
                      {language === 'vi' ? 'Nhận thông báo về khuyến mãi' : 'Receive promotion notifications'}
                    </p>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={notifications.promotions}
                      onChange={() => handleNotificationChange('promotions')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-label">
                    <span>{t.orderUpdates}</span>
                    <p className="setting-desc">
                      {language === 'vi' ? 'Cập nhật về đơn hàng' : 'Order updates and tracking'}
                    </p>
                  </div>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={notifications.orders}
                      onChange={() => handleNotificationChange('orders')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            )}

            {/* Admin Settings */}
            {isAdmin && activeTab === 'admin' && (
              <div className="settings-section">
                <h2>🛡️ {t.adminPanel}</h2>
                <div className="admin-section">
                  <p>
                    {language === 'vi' 
                      ? 'Bạn có quyền truy cập Admin Panel. Quản lý sản phẩm, đơn hàng và người dùng.'
                      : 'You have access to Admin Panel. Manage products, orders and users.'}
                  </p>
                  <button 
                    onClick={() => navigate('/admin')} 
                    className="btn-primary"
                  >
                    → {t.goToAdmin}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="settings-footer">
          <button 
            onClick={() => {
              if (window.confirm(language === 'vi' ? 'Bạn chắc chắn muốn đăng xuất?' : 'Are you sure you want to logout?')) {
                onLogout();
                navigate('/');
              }
            }}
            className="btn-logout"
          >
            🚪 {t.logout}
          </button>
        </div>
      </div>
    </div>
  );
}
