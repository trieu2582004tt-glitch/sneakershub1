import { useState, useEffect } from 'react';
import './BannerCarousel.css';

export default function BannerCarousel({ banners = [], onEdit }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [slideDirection, setSlideDirection] = useState('next');
  const [settings, setSettings] = useState({
    autoPlay: true,
    interval: 5000,
    showIndicators: true,
    showNavButtons: true
  });

  const defaultBanners = [
    {
      id: 1,
      title: 'Chào mừng đến SneakerHub',
      subtitle: 'Khám phá bộ sưu tập giày sneaker chính hãng tốt nhất',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=500&fit=crop',
      buttonText: 'Mua Ngay',
    },
    {
      id: 2,
      title: 'Giảm giá lên đến 50%',
      subtitle: 'Các sản phẩm hot nhất trong mùa',
      image: 'https://images.unsplash.com/photo-1460955807917-f578e25e6fe7?w=1200&h=500&fit=crop',
      buttonText: 'Xem Chi Tiết',
    },
    {
      id: 3,
      title: 'Bộ Sưu Tập Mới',
      subtitle: 'Nike, Adidas, Jordan - Tất cả đều có',
      image: 'https://images.unsplash.com/photo-1556821552-22121f2d7099?w=1200&h=500&fit=crop',
      buttonText: 'Khám Phá',
    },
    {
      id: 4,
      title: 'Miễn Phí Vận Chuyển',
      subtitle: 'Cho tất cả đơn hàng trên 500,000 ₫',
      image: 'https://images.unsplash.com/photo-1545269865-cbf461f313cc?w=1200&h=500&fit=crop',
      buttonText: 'Mua Sắm Ngay',
    },
  ];

  const displayBanners = banners.length > 0 ? banners : defaultBanners;

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('carouselSettings');
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
        setAutoPlay(JSON.parse(savedSettings).autoPlay);
      } catch (e) {
        console.error('Error loading carousel settings:', e);
      }
    }
  }, []);

  // Auto-play carousel with dynamic interval
  useEffect(() => {
    if (!settings.autoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayBanners.length);
    }, settings.interval);

    return () => clearInterval(interval);
  }, [settings.autoPlay, settings.interval, displayBanners.length]);

  const goToPrevious = () => {
    setSlideDirection('prev');
    setCurrentIndex((prev) => (prev - 1 + displayBanners.length) % displayBanners.length);
    setAutoPlay(false);
  };

  const goToNext = () => {
    setSlideDirection('next');
    setCurrentIndex((prev) => (prev + 1) % displayBanners.length);
    setAutoPlay(false);
  };

  const goToSlide = (index) => {
    if (index > currentIndex) {
      setSlideDirection('next');
    } else {
      setSlideDirection('prev');
    }
    setCurrentIndex(index);
    setAutoPlay(false);
  };

  const currentBanner = displayBanners[currentIndex];
  const imageWidth = currentBanner.imageWidth || 100;
  const imagePosition = currentBanner.imagePosition || 'center center';

  return (
    <div className="banner-carousel">
      <div className="carousel-container">
        <div
          className="carousel-slide"
          style={{ 
            backgroundImage: `url(${currentBanner.image})`,
            backgroundSize: `${imageWidth}%`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: imagePosition,
            backgroundAttachment: 'fixed',
            animation: `slide${slideDirection === 'next' ? 'FromRight' : 'FromLeft'} 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`
          }}
        >
          <div className="carousel-overlay"></div>
          <div className="carousel-content">
            <h1>{currentBanner.title}</h1>
            <p>{currentBanner.subtitle}</p>
            <button className="carousel-btn">{currentBanner.buttonText}</button>
            {onEdit && (
              <button className="edit-banner-btn" onClick={() => onEdit(currentIndex)}>
                ✏️ Chỉnh sửa
              </button>
            )}
          </div>
        </div>

        {/* Navigation buttons */}
        {settings.showNavButtons && (
          <>
            <button className="carousel-nav prev" onClick={goToPrevious}>
              ❮
            </button>
            <button className="carousel-nav next" onClick={goToNext}>
              ❯
            </button>
          </>
        )}

        {/* Indicators */}
        {settings.showIndicators && (
          <div className="carousel-indicators">
            {displayBanners.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
