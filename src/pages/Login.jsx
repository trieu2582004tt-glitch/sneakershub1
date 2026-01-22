import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      alert('Vui lòng điền đầy đủ thông tin');
      return;
    }

    // Simulate login
    const userData = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.email.split('@')[0],
      email: formData.email,
      isAdmin: formData.email === 'admin@sneakerhub.com',
      phone: '',
      address: '',
    };

    onLogin(userData);
    alert('Đăng nhập thành công!');
    navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h1>Đăng nhập</h1>
          <p>Chào mừng quay lại SneakerHub</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Mật khẩu</label>
              <input 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Đăng nhập
            </button>
          </form>

          <p className="auth-link">
            Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
          </p>

          <div className="demo-info">
            <p><strong>Tài khoản demo:</strong></p>
            <p>Email: admin@sneakerhub.com</p>
            <p>Password: any password</p>
          </div>
        </div>
      </div>
    </div>
  );
}
