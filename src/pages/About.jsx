import { useState, useEffect } from 'react';
import FallingEnvelope from '../components/FallingEnvelope';
import './About.css';

export default function About() {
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

  return (
    <div className="about-page">
      {/* Falling Envelope Effect */}
      <FallingEnvelope 
        enabled={envelopeSettings.enabled}
        image={envelopeSettings.image}
        speed={envelopeSettings.speed}
        quantity={envelopeSettings.quantity}
      />

      <div className="container about-hero">
        <h1>Về SneakerHub</h1>
        <p className="subtitle">Hành trình của những đôi giày chất lượng cao</p>
      </div>

      <div className="container about-content">
        <section className="about-section">
          <h2>Câu chuyện của chúng tôi</h2>
          <p>
            SneakerHub được thành lập vào năm 2020 với mục đích mang đến cho các tín đồ sneaker 
            những đôi giày chính hãng, chất lượng cao nhất. Chúng tôi tin rằng mỗi đôi giày không 
            chỉ là một sản phẩm, mà là một phần của cá nhân bạn.
          </p>
          <p>
            Từ những ngày đầu với chỉ 50 sản phẩm, SneakerHub đã phát triển thành một trong những 
            nền tảng bán giày sneaker lớn nhất tại Việt Nam với hàng nghìn khách hàng hài lòng.
          </p>
        </section>

        <section className="about-section">
          <h2>Tại sao chọn SneakerHub?</h2>
          <div className="reasons-grid">
            <div className="reason-card">
              <div className="reason-icon">✓</div>
              <h3>100% Chính Hãng</h3>
              <p>Tất cả sản phẩm đều được kiểm duyệt kỹ lưỡng và có chứng chỉ xác thực</p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">✓</div>
              <h3>Giao hàng nhanh</h3>
              <p>Giao hàng toàn quốc trong 2-3 ngày với phí vận chuyển hợp lý</p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">✓</div>
              <h3>Hỗ trợ 24/7</h3>
              <p>Đội ngũ chuyên viên sẵn sàng giúp đỡ bạn mọi lúc</p>
            </div>
            <div className="reason-card">
              <div className="reason-icon">✓</div>
              <h3>Đảm bảo chất lượng</h3>
              <p>Bảo hành 30 ngày hoàn tiền nếu không hài lòng</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Đội ngũ của chúng tôi</h2>
          <p>
            SneakerHub được xây dựng bởi một đội ngũ những tín đồ sneaker passionate, với kinh nghiệm 
            nhiều năm trong ngành fashion và retail. Chúng tôi hiểu rõ nhu cầu của bạn và luôn cố gắng 
            mang đến những trải nghiệm mua sắm tốt nhất.
          </p>
        </section>

        <section className="about-section stats-section">
          <h2>Thành tích của chúng tôi</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Khách hàng hài lòng</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Sản phẩm chính hãng</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4.9★</div>
              <div className="stat-label">Đánh giá trên web</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Bảo hành</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
