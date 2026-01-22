import { useState, useEffect } from 'react';
import FallingEnvelope from '../components/FallingEnvelope';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [envelopeSettings, setEnvelopeSettings] = useState({
    enabled: true,
    image: '',
    speed: 3,
    quantity: 10,
  });

  useEffect(() => {
    // Load envelope settings from admin localStorage
    const savedEnvelope = localStorage.getItem('envelopeSettings');
    if (savedEnvelope) {
      try {
        setEnvelopeSettings(JSON.parse(savedEnvelope));
      } catch (e) {
        console.error('Error loading envelope settings:', e);
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-page">
      {/* Falling Envelope Effect */}
      <FallingEnvelope 
        enabled={envelopeSettings.enabled}
        image={envelopeSettings.image}
        speed={envelopeSettings.speed}
        quantity={envelopeSettings.quantity}
      />

      <div className="contact-hero">
        <div className="container">
          <h1>Liên hệ với chúng tôi</h1>
          <p>Chúng tôi luôn sẵn sàng nghe ý kiến từ bạn</p>
        </div>
      </div>

      <div className="container contact-content">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Thông tin liên hệ</h2>
            
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div>
                <h3>Địa chỉ</h3>
                <p>293 Nguyễn Văn Linh, Thanh Khê, Đà Nẵng, Việt Nam</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <div>
                <h3>Điện thoại</h3>
                <p>+84 24 3933 0000</p>
                <p>+84 1900 5555</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">✉️</div>
              <div>
                <h3>Email</h3>
                <p>info@sneakerhub.vn</p>
                <p>support@sneakerhub.vn</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">🕐</div>
              <div>
                <h3>Giờ làm việc</h3>
                <p>Thứ Hai - Chủ Nhật: 9:00 AM - 10:00 PM</p>
                <p>Luôn sẵn sàng hỗ trợ bạn</p>
              </div>
            </div>

            <div className="social-links">
              <h3>Theo dõi chúng tôi</h3>
              <div className="social-icons">
                <a href="#" className="social-icon">Facebook</a>
                <a href="#" className="social-icon">Instagram</a>
                <a href="#" className="social-icon">Twitter</a>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Gửi tin nhắn cho chúng tôi</h2>
            
            {submitted && (
              <div className="success-message">
                ✓ Cảm ơn bạn! Chúng tôi sẽ liên hệ với bạn sớm nhất.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Họ tên *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Nhập họ tên của bạn"
                />
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Nhập email của bạn"
                />
              </div>

              <div className="form-group">
                <label>Số điện thoại</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Nhập số điện thoại"
                />
              </div>

              <div className="form-group">
                <label>Chủ đề *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Chủ đề của tin nhắn"
                />
              </div>

              <div className="form-group">
                <label>Nội dung *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Nhập nội dung tin nhắn của bạn"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Gửi tin nhắn
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
