import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3>SneakerHub</h3>
          <p>Cửa hàng giày sneaker chính hãng hàng đầu Việt Nam</p>
        </div>

        <div className="footer-section">
          <h4>Liên kết nhanh</h4>
          <ul>
            <li><a href="/">Trang chủ</a></li>
            <li><a href="/products">Sản phẩm</a></li>
            <li><a href="#about">Về chúng tôi</a></li>
            <li><a href="#contact">Liên hệ</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Chính sách</h4>
          <ul>
            <li><a href="#policy">Chính sách bán hàng</a></li>
            <li><a href="#return">Chính sách hoàn trả</a></li>
            <li><a href="#privacy">Chính sách riêng tư</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Liên hệ</h4>
          <p>📧 Email: info@sneakerhub.com</p>
          <p>📱 Hotline: 113 </p>
          <p>📍 Địa chỉ: 293 Nguyễn văn Linh,Thanh Khê, Đà Nẵng</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 SneakerHub. Tất cả quyền được bảo lưu.</p>
      </div>
    </footer>
  );
}
