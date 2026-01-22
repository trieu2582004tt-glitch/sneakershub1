import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import FallingEnvelope from '../components/FallingEnvelope';
import './Products.css';

export default function Products({ onAddToCart }) {
  const defaultProducts = [
    { id: 1, name: 'Nike Air Max 90', brand: 'Nike', price: 1300000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 10, category: 'Nike', reviews: 128 },
    { id: 2, name: 'Adidas Ultraboost', brand: 'Adidas', price: 1500000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 15, category: 'Adidas', reviews: 95 },
    { id: 3, name: 'Jordan 1 Retro', brand: 'Jordan', price: 1700000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 0, category: 'Jordan', reviews: 203 },
    { id: 4, name: 'Converse Chuck Taylor', brand: 'Converse', price: 650000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 20, category: 'Converse', reviews: 156 },
    { id: 5, name: 'New Balance 990v5', brand: 'New Balance', price: 1750000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 5, category: 'New Balance', reviews: 87 },
    { id: 6, name: 'Vans Old Skool', brand: 'Vans', price: 600000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 0, category: 'Vans', reviews: 234 },
    { id: 7, name: 'Puma RS-X', brand: 'Puma', price: 900000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 12, category: 'Puma', reviews: 78 },
    { id: 8, name: 'Reebok Classic', brand: 'Reebok', price: 750000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', discount: 8, category: 'Reebok', reviews: 102 },
  ];

  const [products, setProducts] = useState(defaultProducts);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState(2000000);
  const [envelopeSettings, setEnvelopeSettings] = useState({
    enabled: true,
    image: '',
    speed: 3,
    quantity: 10,
  });

  const brands = ['all', 'Nike', 'Adidas', 'Jordan', 'Converse', 'New Balance', 'Vans', 'Puma', 'Reebok'];

  // Load envelope settings from admin localStorage
  useEffect(() => {
    const savedEnvelope = localStorage.getItem('envelopeSettings');
    if (savedEnvelope) {
      try {
        setEnvelopeSettings(JSON.parse(savedEnvelope));
      } catch (e) {
        console.error('Error loading envelope settings:', e);
      }
    }
  }, []);

  // Load products from admin localStorage
  useEffect(() => {
    const adminProducts = localStorage.getItem('adminProducts');
    if (adminProducts) {
      try {
        const loadedProducts = JSON.parse(adminProducts);
        setProducts(loadedProducts);
        setFilteredProducts(loadedProducts);
      } catch (e) {
        console.error('Error loading products:', e);
      }
    }
  }, []);

  // Auto-filter when search, brand, price, or sort changes
  useEffect(() => {
    handleFilter();
  }, [selectedBrand, searchTerm, priceRange, sortBy, products]);

  const handleFilter = () => {
    let filtered = products;

    // Filter by brand
    if (selectedBrand !== 'all') {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    // Filter by search
    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by price
    filtered = filtered.filter(p => p.price <= priceRange);

    // Sort
    if (sortBy === 'popular') {
      filtered = filtered.sort((a, b) => b.reviews - a.reviews);
    } else if (sortBy === 'price-low') {
      filtered = filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered = filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      filtered = filtered.reverse();
    }

    setFilteredProducts(filtered);
  };

  return (
    <div className="products-page">
      {/* Falling Envelope Effect */}
      <FallingEnvelope 
        enabled={envelopeSettings.enabled}
        image={envelopeSettings.image}
        speed={envelopeSettings.speed}
        quantity={envelopeSettings.quantity}
      />

      <div className="container">
        <h1>Tất cả sản phẩm</h1>

        <div className="products-layout">
          {/* Sidebar */}
          <aside className="sidebar">
            <div className="filter-section">
              <h3>Tìm kiếm</h3>
              <input 
                type="text" 
                placeholder="Tên sản phẩm..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="filter-section">
              <h3>Thương hiệu</h3>
              {brands.map(brand => (
                <label key={brand}>
                  <input 
                    type="radio" 
                    name="brand" 
                    value={brand}
                    checked={selectedBrand === brand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                  />
                  {brand === 'all' ? 'Tất cả' : brand}
                </label>
              ))}
            </div>

            <div className="filter-section">
              <h3>Giá</h3>
              <input 
                type="range" 
                min="0" 
                max="2000000" 
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
              />
              <p>Tối đa: {priceRange.toLocaleString('vi-VN')} ₫</p>
            </div>

            <button onClick={handleFilter} className="apply-filter-btn">
              Áp dụng bộ lọc
            </button>
          </aside>

          {/* Main content */}
          <div className="products-section">
            <div className="sort-bar">
              <label>Sắp xếp theo:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="popular">Phổ biến nhất</option>
                <option value="newest">Mới nhất</option>
                <option value="price-low">Giá: Thấp đến Cao</option>
                <option value="price-high">Giá: Cao đến Thấp</option>
              </select>
            </div>

            <div className="products-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={onAddToCart}
                  />
                ))
              ) : (
                <p className="no-products">Không tìm thấy sản phẩm phù hợp</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
