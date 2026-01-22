import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import SneakerHubLogo from '../components/SneakerHubLogo';
import BannerCarousel from '../components/BannerCarousel';
import FallingEnvelope from '../components/FallingEnvelope';
import './Home.css';

export default function Home({ onAddToCart }) {
  const [products, setProducts] = useState([
    { id: 1, name: 'Nike Air Max 90', brand: 'Nike', price: 1300000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 10, reviews: 128 },
    { id: 2, name: 'Adidas Ultraboost', brand: 'Adidas', price: 1500000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 15, reviews: 95 },
    { id: 3, name: 'Jordan 1 Retro', brand: 'Jordan', price: 1700000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 0, reviews: 203 },
    { id: 4, name: 'Converse Chuck Taylor', brand: 'Converse', price: 650000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 20, reviews: 156 },
    { id: 5, name: 'New Balance 990v5', brand: 'New Balance', price: 1750000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 5, reviews: 87 },
    { id: 6, name: 'Vans Old Skool', brand: 'Vans', price: 600000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 0, reviews: 234 },
  ]);
  const [banners, setBanners] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [envelopeSettings, setEnvelopeSettings] = useState({
    enabled: true,
    image: '',
    speed: 3,
    quantity: 10,
  });

  useEffect(() => {
    // Load banners from localStorage
    const savedBanners = localStorage.getItem('bannerCarousel');
    if (savedBanners) {
      try {
        setBanners(JSON.parse(savedBanners));
      } catch (e) {
        console.error('Error loading banners:', e);
      }
    }
  }, []);

  useEffect(() => {
    // Load products from admin localStorage if available
    const adminProducts = localStorage.getItem('adminProducts');
    if (adminProducts) {
      try {
        const loadedProducts = JSON.parse(adminProducts);
        setProducts(loadedProducts);
      } catch (e) {
        console.error('Error loading products:', e);
      }
    }
  }, []);

  useEffect(() => {
    // Load featured products from admin localStorage
    const savedFeatured = localStorage.getItem('featuredProducts');
    if (savedFeatured) {
      try {
        setFeaturedProducts(JSON.parse(savedFeatured));
      } catch (e) {
        console.error('Error loading featured products:', e);
      }
    }
  }, []);

  useEffect(() => {
    // Load envelope settings from admin localStorage
    const savedEnvelope = localStorage.getItem('envelopeSettings');
    if (savedEnvelope) {
      try {
        const parsed = JSON.parse(savedEnvelope);
        console.log('✓ Home: Tải cài đặt bao lì xì từ localStorage:', parsed);
        setEnvelopeSettings(parsed);
      } catch (e) {
        console.error('Error loading envelope settings:', e);
      }
    }
  }, []);

  // Lắng nghe thay đổi localStorage từ các tab khác
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'bannerCarousel' && e.newValue) {
        try {
          setBanners(JSON.parse(e.newValue));
          console.log('✓ Đồng bộ banner từ tab khác');
        } catch (error) {
          console.error('Error syncing banners:', error);
        }
      }
      if (e.key === 'adminProducts' && e.newValue) {
        try {
          setProducts(JSON.parse(e.newValue));
          console.log('✓ Đồng bộ sản phẩm từ tab khác');
        } catch (error) {
          console.error('Error syncing products:', error);
        }
      }
      if (e.key === 'featuredProducts' && e.newValue) {
        try {
          setFeaturedProducts(JSON.parse(e.newValue));
          console.log('✓ Đồng bộ sản phẩm nổi bật từ tab khác');
        } catch (error) {
          console.error('Error syncing featured products:', error);
        }
      }
      if (e.key === 'envelopeSettings' && e.newValue) {
        try {
          setEnvelopeSettings(JSON.parse(e.newValue));
          console.log('✓ Đồng bộ cài đặt envelope từ tab khác');
        } catch (error) {
          console.error('Error syncing envelope settings:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="home-page">
      {/* Falling Envelope Effect */}
      <FallingEnvelope 
        enabled={envelopeSettings.enabled}
        image={envelopeSettings.image}
        speed={envelopeSettings.speed}
        quantity={envelopeSettings.quantity}
      />

      {/* Banner Carousel */}
      <BannerCarousel banners={banners} />

      {/* Sản phẩm nổi bật từ Admin */}
      {featuredProducts.length > 0 && (
        <section className="container featured-section admin-featured">
          <h2>Sản phẩm nổi bật</h2>
          <div className="products-grid featured-grid">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className="featured-product-wrapper">
                <div className="featured-badge">#{index + 1}</div>
                <ProductCard 
                  product={product} 
                  onAddToCart={onAddToCart}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sản phẩm nổi bật */}
      <section className="container featured-section">
        <h2>Các sản phẩm khác</h2>
        <div className="products-grid">
          {products.slice(0, 6).map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Lợi ích */}
      <section className="benefits-section">
        <div className="container">
          <h2>Tại sao chọn SneakerHub?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">✓</div>
              <h3>100% Chính Hãng</h3>
              <p>Tất cả sản phẩm đều là hàng chính hãng, được kiểm duyệt kỹ</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">📦</div>
              <h3>Giao hàng nhanh</h3>
              <p>Giao hàng miễn phí, nhanh chóng trong vòng 1-2 ngày</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💰</div>
              <h3>Giá tốt nhất</h3>
              <p>Giá cạnh tranh, thường xuyên có khuyến mãi</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🔄</div>
              <h3>Hoàn trả dễ dàng</h3>
              <p>Hỗ trợ đổi trả trong 30 ngày, không có câu hỏi</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">👥</div>
              <h3>Hỗ trợ 24/7</h3>
              <p>Đội ngũ chăm sóc khách hàng luôn sẵn sàng giúp đỡ</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">⭐</div>
              <h3>Đánh giá cao</h3>
              <p>Được yêu thích bởi hơn 50,000 khách hàng</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container">
          <h2>Nhận ưu đãi độc quyền</h2>
          <p>Đăng ký nhận email để nhận thông tin về các sản phẩm mới và khuyến mãi</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Nhập email của bạn..." required />
            <button type="submit">Đăng ký</button>
          </form>
        </div>
      </section>
    </div>
  );
}
