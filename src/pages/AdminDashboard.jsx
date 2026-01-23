import { useState, useEffect, useRef } from 'react';
import './AdminDashboard.css';
import { removeBackgroundWithCanvas } from '../utils/imageProcessor';
import FallingEnvelope from '../components/FallingEnvelope';

export default function AdminDashboard({ user, onUserUpdate }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    brand: '',
    price: '',
    stock: '',
    image: ''
  });
  const [users, setUsers] = useState([]);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editUserForm, setEditUserForm] = useState({});
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    status: 'active'
  });
  const [banners, setBanners] = useState([]);
  const [editingBannerId, setEditingBannerId] = useState(null);
  const [editBannerForm, setEditBannerForm] = useState({});
  const [bannerImageWidth, setBannerImageWidth] = useState(100);
  const [bannerImageHeight, setBannerImageHeight] = useState(500);
  const [bannerImagePosition, setBannerImagePosition] = useState('center center');
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [carouselSettings, setCarouselSettings] = useState({
    autoPlay: true,
    interval: 5000,
    showIndicators: true,
    showNavButtons: true
  });
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [saveMessage, setSaveMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [envelopeSettings, setEnvelopeSettings] = useState({
    enabled: false,
    image: '',
    speed: 3,
    quantity: 10,
  });
  const fileInputRef = useRef(null);
  const envelopeLoadedRef = useRef(false);

  const defaultBanners = [
    {
      title: 'Khuyến Mãi Lớn Mùa Hè',
      subtitle: 'Giảm giá lên đến 50% cho tất cả sản phẩm',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&h=500&fit=crop&q=80',
      buttonText: 'Mua Ngay'
    },
    {
      title: 'Giày Nike Mới Nhất',
      subtitle: 'Bộ sưu tập mới đã có sẵn',
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200&h=500&fit=crop&q=80',
      buttonText: 'Xem Chi Tiết'
    },
    {
      title: 'Adidas Ultraboost 2024',
      subtitle: 'Công nghệ Boost tối tân',
      image: 'https://images.unsplash.com/photo-1556821552-22121f2d7099?w=1200&h=500&fit=crop&q=80',
      buttonText: 'Khám Phá'
    },
    {
      title: 'Flash Sale Hôm Nay',
      subtitle: 'Chỉ còn trong 24 giờ',
      image: 'https://images.unsplash.com/photo-1545269865-cbf461f313cc?w=1200&h=500&fit=crop&q=80',
      buttonText: 'Tham Gia'
    }
  ];

  const defaultProducts = [
    { id: 1, name: 'Nike Air Max 90', brand: 'Nike', price: 1300000, stock: 45, sales: 234, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop&q=80' },
    { id: 2, name: 'Adidas Ultraboost', brand: 'Adidas', price: 1500000, stock: 32, sales: 189, image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&h=500&fit=crop&q=80' },
    { id: 3, name: 'Jordan 1 Retro', brand: 'Jordan', price: 1700000, stock: 28, sales: 156, image: 'https://images.unsplash.com/photo-1556821552-22121f2d7099?w=500&h=500&fit=crop&q=80' },
    { id: 4, name: 'Converse Chuck Taylor', brand: 'Converse', price: 650000, stock: 60, sales: 234, image: 'https://images.unsplash.com/photo-1460955807917-f578e25e6fe7?w=500&h=500&fit=crop&q=80' },
    { id: 5, name: 'New Balance 990v5', brand: 'New Balance', price: 1750000, stock: 25, sales: 87, image: 'https://images.unsplash.com/photo-1545269865-cbf461f313cc?w=500&h=500&fit=crop&q=80' },
    { id: 6, name: 'Vans Old Skool', brand: 'Vans', price: 600000, stock: 50, sales: 312, image: 'https://images.unsplash.com/photo-1525966222134-fcaaef14ed9e?w=500&h=500&fit=crop&q=80' },
  ];

  const defaultUsers = [
    { id: 1, name: 'Nguyễn Văn A', email: 'nguyenvana@example.com', phone: '0912345678', address: 'Hà Nội', status: 'active', joinDate: '2024-01-15' },
    { id: 2, name: 'Trần Thị B', email: 'tranthib@example.com', phone: '0987654321', address: 'TP.HCM', status: 'active', joinDate: '2024-01-18' },
    { id: 3, name: 'Lê Văn C', email: 'levanc@example.com', phone: '0901234567', address: 'Đà Nẵng', status: 'active', joinDate: '2024-01-20' },
    { id: 4, name: 'Phạm Thị D', email: 'phamthid@example.com', phone: '0923456789', address: 'Hải Phòng', status: 'inactive', joinDate: '2024-01-10' },
  ];

  // Load products from localStorage or use defaults
  useEffect(() => {
    const savedProducts = localStorage.getItem('adminProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(defaultProducts);
      localStorage.setItem('adminProducts', JSON.stringify(defaultProducts));
    }
  }, []);

  // Save products to localStorage whenever they change
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('adminProducts', JSON.stringify(products));
    }
  }, [products]);

  // Load users from localStorage or use defaults
  useEffect(() => {
    const savedUsers = localStorage.getItem('registeredAccounts');
    if (savedUsers) {
      try {
        const accounts = JSON.parse(savedUsers);
        setUsers(accounts);
        console.log('✓ Tải tài khoản đã đăng ký:', accounts);
      } catch (e) {
        console.error('Error loading users:', e);
        setUsers(defaultUsers);
      }
    } else {
      setUsers(defaultUsers);
      localStorage.setItem('registeredAccounts', JSON.stringify(defaultUsers));
    }
  }, []);

  // Save users to localStorage whenever they change
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem('registeredAccounts', JSON.stringify(users));
      console.log('✓ Cập nhật tài khoản đã đăng ký:', users);

      // Đồng bộ dữ liệu nếu người dùng hiện tại bị cập nhật
      if (user && onUserUpdate) {
        const updatedCurrentUser = users.find(u => u.id === user.id);
        if (updatedCurrentUser && JSON.stringify(updatedCurrentUser) !== JSON.stringify(user)) {
          console.log('✓ Cập nhật dữ liệu người dùng hiện tại:', updatedCurrentUser);
          onUserUpdate(updatedCurrentUser);
        }
      }
    }
  }, [users, user, onUserUpdate]);

  // Load and save banners
  useEffect(() => {
    const savedBanners = localStorage.getItem('bannerCarousel');
    if (savedBanners) {
      try {
        setBanners(JSON.parse(savedBanners));
      } catch (e) {
        console.error('Error loading banners:', e);
        setBanners(defaultBanners);
        localStorage.setItem('bannerCarousel', JSON.stringify(defaultBanners));
      }
    } else {
      setBanners(defaultBanners);
      localStorage.setItem('bannerCarousel', JSON.stringify(defaultBanners));
    }
  }, []);

  useEffect(() => {
    if (banners.length > 0) {
      localStorage.setItem('bannerCarousel', JSON.stringify(banners));
      console.log('✓ Banner đã được lưu vào localStorage:', banners);
    }
  }, [banners]);

  // Load and save carousel settings
  useEffect(() => {
    const savedSettings = localStorage.getItem('carouselSettings');
    if (savedSettings) {
      try {
        setCarouselSettings(JSON.parse(savedSettings));
      } catch (e) {
        console.error('Error loading carousel settings:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('carouselSettings', JSON.stringify(carouselSettings));
  }, [carouselSettings]);

  // Load and save featured products
  useEffect(() => {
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
    if (featuredProducts.length > 0) {
      localStorage.setItem('featuredProducts', JSON.stringify(featuredProducts));
    }
  }, [featuredProducts]);

  // Load and save envelope settings
  useEffect(() => {
    // Chỉ tải một lần duy nhất khi component mount
    if (!envelopeLoadedRef.current) {
      const savedEnvelope = localStorage.getItem('envelopeSettings');
      if (savedEnvelope) {
        try {
          const parsed = JSON.parse(savedEnvelope);
          console.log('✓ Tải cài đặt bao lì xì từ localStorage:', parsed);
          setEnvelopeSettings(parsed);
        } catch (e) {
          console.error('Error loading envelope settings:', e);
        }
      }
      envelopeLoadedRef.current = true;
    }
  }, []);

  useEffect(() => {
    // Chỉ lưu nếu đã tải xong từ localStorage
    if (envelopeLoadedRef.current) {
      console.log('✓ Lưu cài đặt bao lì xì vào localStorage:', envelopeSettings);
      localStorage.setItem('envelopeSettings', JSON.stringify(envelopeSettings));
    }
  }, [envelopeSettings]);

  // Load orders from localStorage
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      try {
        const parsedOrders = JSON.parse(savedOrders);
        setOrders(parsedOrders);
        console.log('✓ Tải đơn hàng từ localStorage:', parsedOrders);
      } catch (e) {
        console.error('Error loading orders:', e);
        setOrders([]);
      }
    }
  }, []);

  // Listen to storage changes for orders
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'orders' && e.newValue) {
        try {
          const updatedOrders = JSON.parse(e.newValue);
          setOrders(updatedOrders);
          console.log('✓ Đồng bộ đơn hàng từ tab khác:', updatedOrders);
        } catch (error) {
          console.error('Error syncing orders:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleEdit = (product) => {
    setEditingId(product.id);
    setEditForm({ ...product });
  };

  const handleSaveEdit = () => {
    const updatedProducts = products.map(p =>
      p.id === editingId ? editForm : p
    );
    setProducts(updatedProducts);
    setIsSaving(true);
    setSaveMessage('✓ Đã lưu sản phẩm thành công!');
    setTimeout(() => {
      setEditingId(null);
      setIsSaving(false);
      setSaveMessage('');
    }, 1500);
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.price) {
      const product = {
        id: Math.max(...products.map(p => p.id), 0) + 1,
        ...newProduct,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock) || 0,
        sales: 0
      };
      setProducts([...products, product]);
      setNewProduct({ name: '', brand: '', price: '', stock: '', image: '' });
      setShowAddForm(false);
      setIsSaving(true);
      setSaveMessage('✓ Sản phẩm mới đã được lưu!');
      setTimeout(() => {
        setIsSaving(false);
        setSaveMessage('');
      }, 1500);
    }
  };

  // Lắng nghe thay đổi localStorage từ các tab khác
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'registeredAccounts' && e.newValue) {
        try {
          const updatedUsers = JSON.parse(e.newValue);
          setUsers(updatedUsers);
          console.log('✓ Đồng bộ tài khoản từ tab khác:', updatedUsers);
        } catch (error) {
          console.error('Error syncing users:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="admin-dashboard">
      {/* Falling Envelope Effect */}
      <FallingEnvelope 
        enabled={envelopeSettings.enabled}
        image={envelopeSettings.image}
        speed={envelopeSettings.speed}
        quantity={envelopeSettings.quantity}
      />
      
      <div className="container">
        {saveMessage && (
          <div className="save-notification">
            {saveMessage}
          </div>
        )}
        
        <h1>📊 Admin Dashboard</h1>

        <div className="dashboard-nav">
          <button 
            className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Tổng quan
          </button>
          <button 
            className={`nav-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Sản phẩm
          </button>
          <button 
            className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Đơn hàng
          </button>
          <button 
            className={`nav-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            Người dùng
          </button>
          <button 
            className={`nav-btn ${activeTab === 'banners' ? 'active' : ''}`}
            onClick={() => setActiveTab('banners')}
          >
            Banner Carousel
          </button>
          <button 
            className={`nav-btn ${activeTab === 'featured' ? 'active' : ''}`}
            onClick={() => setActiveTab('featured')}
          >
            ⭐ Sản phẩm Nổi Bật
          </button>
          <button 
            className={`nav-btn ${activeTab === 'envelope' ? 'active' : ''}`}
            onClick={() => setActiveTab('envelope')}
          >
            Hiệu ưng rơi 
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="dashboard-section">
            <h2>Tổng quan hệ thống</h2>
            
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📦</div>
                <h3>Tổng sản phẩm</h3>
                <p className="stat-value">28</p>
                <p className="stat-change">+2 tuần này</p>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <h3>Doanh thu</h3>
                <p className="stat-value">1,254,500,000 ₫</p>
                <p className="stat-change">+15% so với tuần trước</p>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">📋</div>
                <h3>Đơn hàng</h3>
                <p className="stat-value">156</p>
                <p className="stat-change">12 đang chờ</p>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <h3>Khách hàng</h3>
                <p className="stat-value">1,240</p>
                <p className="stat-change">+45 tháng này</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Quản lý sản phẩm</h2>
              <button className="add-btn" onClick={() => setShowAddForm(!showAddForm)}>
                {showAddForm ? '✕ Đóng' : '+ Thêm sản phẩm'}
              </button>
            </div>

            {showAddForm && (
              <div className="add-product-form">
                <h3>Thêm sản phẩm mới</h3>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Tên sản phẩm"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  />
                  <input
                    type="text"
                    placeholder="Hãng"
                    value={newProduct.brand}
                    onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})}
                  />
                  <input
                    type="number"
                    placeholder="Giá"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  />
                  <input
                    type="number"
                    placeholder="Tồn kho"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                  />
                  <input
                    type="text"
                    placeholder="URL hình ảnh"
                    value={newProduct.image}
                    onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                  />
                </div>
                <button className="save-btn" onClick={handleAddProduct}>Lưu sản phẩm</button>
              </div>
            )}

            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Hình ảnh</th>
                  <th>Sản phẩm</th>
                  <th>Hãng</th>
                  <th>Giá</th>
                  <th>Tồn kho</th>
                  <th>Lượt bán</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id}>
                    {editingId === product.id ? (
                      <>
                        <td>
                          <div className="image-preview">
                            <img src={editForm.image || 'https://via.placeholder.com/60'} alt="preview" />
                            <input
                              type="text"
                              className="image-input"
                              value={editForm.image || ''}
                              onChange={(e) => setEditForm({...editForm, image: e.target.value})}
                              placeholder="URL hình ảnh"
                            />
                          </div>
                        </td>
                        <td>
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            value={editForm.brand || ''}
                            onChange={(e) => setEditForm({...editForm, brand: e.target.value})}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            value={editForm.price}
                            onChange={(e) => setEditForm({...editForm, price: parseFloat(e.target.value)})}
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            value={editForm.stock}
                            onChange={(e) => setEditForm({...editForm, stock: parseInt(e.target.value)})}
                          />
                        </td>
                        <td>{editForm.sales}</td>
                        <td>
                          <button className="action-btn save" onClick={handleSaveEdit}>Lưu</button>
                          <button className="action-btn cancel" onClick={() => setEditingId(null)}>Hủy</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>
                          <img src={product.image || 'https://via.placeholder.com/60'} alt={product.name} className="product-img" />
                        </td>
                        <td><strong>{product.name}</strong></td>
                        <td>{product.brand || 'N/A'}</td>
                        <td>{product.price.toLocaleString('vi-VN')} ₫</td>
                        <td>{product.stock}</td>
                        <td>{product.sales}</td>
                        <td>
                          <button className="action-btn edit" onClick={() => handleEdit(product)}>Sửa</button>
                          <button className="action-btn delete" onClick={() => handleDeleteProduct(product.id)}>Xóa</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>📋 Quản lý Đơn Hàng</h2>
              <span style={{fontSize: '14px', color: '#999'}}>
                Tổng cộng: {orders.length} đơn hàng
              </span>
            </div>

            {orders.length === 0 ? (
              <p style={{textAlign: 'center', color: '#999', padding: '40px'}}>
                📭 Chưa có đơn hàng nào
              </p>
            ) : (
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Mã đơn</th>
                    <th>Khách hàng</th>
                    <th>Email</th>
                    <th>Tổng tiền</th>
                    <th>Phương thức</th>
                    <th>Trạng thái</th>
                    <th>Ngày tạo</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => {
                    const customerName = order.customerInfo?.fullName || order.customer || 'N/A';
                    const customerEmail = order.customerInfo?.email || 'N/A';
                    const total = order.total || 0;
                    const status = order.status || 'pending';
                    const paymentMethod = order.paymentMethod || 'cod';
                    const createdAt = order.createdAt 
                      ? new Date(order.createdAt).toLocaleDateString('vi-VN')
                      : order.date || 'N/A';

                    return (
                      <tr key={order.id}>
                        <td><strong>{order.id}</strong></td>
                        <td>{customerName}</td>
                        <td>{customerEmail}</td>
                        <td style={{fontWeight: 'bold', color: '#ff6b35'}}>
                          {total.toLocaleString('vi-VN')} ₫
                        </td>
                        <td>
                          <span style={{
                            display: 'inline-block',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            backgroundColor: paymentMethod === 'bank' ? '#e3f2fd' : '#f3e5f5',
                            color: paymentMethod === 'bank' ? '#1976d2' : '#7b1fa2'
                          }}>
                            {paymentMethod === 'bank' ? '🏦 Chuyển khoản' : '💵 COD'}
                          </span>
                        </td>
                        <td>
                          <span className={`status-badge ${status}`}>
                            {status === 'pending' ? '⏳ Chờ xử lý' : 
                             status === 'confirmed' ? '✅ Đã xác nhận' :
                             status === 'payment_confirmed' ? '✅ Thanh toán xác nhận' :
                             status === 'completed' ? '✅ Hoàn thành' : status}
                          </span>
                        </td>
                        <td>{createdAt}</td>
                        <td>
                          <button 
                            className="action-btn view"
                            onClick={() => {
                              const itemsText = order.items
                                ?.map(item => `${item.name} x${item.quantity}`)
                                .join(', ') || 'N/A';
                              alert(`📦 Đơn hàng: ${order.id}\n👤 Khách: ${customerName}\n📱 SĐT: ${order.customerInfo?.phone || 'N/A'}\n📍 Địa chỉ: ${order.customerInfo?.address || 'N/A'}\n\n📦 Sản phẩm:\n${itemsText}\n\n💰 Tổng: ${total.toLocaleString('vi-VN')} ₫`);
                            }}
                          >
                            Chi tiết
                          </button>
                          {status === 'pending' && (
                            <>
                              <button 
                                className="action-btn"
                                style={{backgroundColor: '#4CAF50', color: 'white', border: 'none', marginLeft: '5px'}}
                                onClick={() => {
                                  const updatedOrders = orders.map(o =>
                                    o.id === order.id ? {...o, status: 'confirmed'} : o
                                  );
                                  setOrders(updatedOrders);
                                  localStorage.setItem('orders', JSON.stringify(updatedOrders));
                                  setIsSaving(true);
                                  setSaveMessage('✓ Đơn hàng đã được xác nhận!');
                                  setTimeout(() => {
                                    setIsSaving(false);
                                    setSaveMessage('');
                                  }, 1500);
                                }}
                              >
                                Xác nhận
                              </button>
                              <button 
                                className="action-btn delete"
                                onClick={() => {
                                  const updatedOrders = orders.filter(o => o.id !== order.id);
                                  setOrders(updatedOrders);
                                  localStorage.setItem('orders', JSON.stringify(updatedOrders));
                                  setIsSaving(true);
                                  setSaveMessage('✓ Đơn hàng đã bị xóa!');
                                  setTimeout(() => {
                                    setIsSaving(false);
                                    setSaveMessage('');
                                  }, 1500);
                                }}
                              >
                                Xóa
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>👥 Quản lý Tài Khoản Đã Đăng Ký</h2>
              <span style={{fontSize: '14px', color: '#999'}}>
                Tổng cộng: {users.length} tài khoản
              </span>
            </div>

            {users.length === 0 ? (
              <p style={{textAlign: 'center', color: '#999', padding: '40px'}}>
                📭 Chưa có tài khoản nào được đăng ký
              </p>
            ) : (
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tên</th>
                    <th>Email</th>
                    <th>Số điện thoại</th>
                    <th>Địa chỉ</th>
                    <th>Quyền</th>
                    <th>Trạng thái</th>
                    <th>Ngày đăng ký</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      {editingUserId === user.id ? (
                        <>
                          <td><strong>#{user.id}</strong></td>
                          <td>
                            <input
                              type="text"
                              value={editUserForm.name || ''}
                              onChange={(e) => setEditUserForm({...editUserForm, name: e.target.value})}
                            />
                          </td>
                          <td>
                            <input
                              type="email"
                              value={editUserForm.email || ''}
                              onChange={(e) => setEditUserForm({...editUserForm, email: e.target.value})}
                            />
                          </td>
                          <td>
                            <input
                              type="tel"
                              value={editUserForm.phone || ''}
                              onChange={(e) => setEditUserForm({...editUserForm, phone: e.target.value})}
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              value={editUserForm.address || ''}
                              onChange={(e) => setEditUserForm({...editUserForm, address: e.target.value})}
                            />
                          </td>
                          <td>
                            <select
                              value={editUserForm.isAdmin ? 'admin' : 'user'}
                              onChange={(e) => setEditUserForm({...editUserForm, isAdmin: e.target.value === 'admin'})}
                            >
                              <option value="user">👤 Người dùng</option>
                              <option value="admin">👑 Admin</option>
                            </select>
                          </td>
                          <td>
                            <select
                              value={editUserForm.status || 'active'}
                              onChange={(e) => setEditUserForm({...editUserForm, status: e.target.value})}
                            >
                              <option value="active">Hoạt động</option>
                              <option value="inactive">Khoá</option>
                            </select>
                          </td>
                          <td>{editUserForm.joinDate}</td>
                          <td>
                            <button 
                              className="action-btn save" 
                              onClick={() => {
                                const updatedUsers = users.map(u =>
                                  u.id === editingUserId ? editUserForm : u
                                );
                                setUsers(updatedUsers);
                                
                                // Nếu cập nhật user đang online, update localStorage và App state
                                const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
                                if (currentUser.id === editingUserId) {
                                  const updatedUser = editUserForm;
                                  localStorage.setItem('user', JSON.stringify(updatedUser));
                                  onUserUpdate(updatedUser);
                                }
                                
                                setIsSaving(true);
                                setSaveMessage('✓ Tài khoản đã được cập nhật!');
                                setTimeout(() => {
                                  setEditingUserId(null);
                                  setIsSaving(false);
                                  setSaveMessage('');
                                }, 1500);
                              }}
                            >
                              Lưu
                            </button>
                            <button 
                              className="action-btn cancel" 
                              onClick={() => setEditingUserId(null)}
                            >
                              Hủy
                            </button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td><strong>#{user.id}</strong></td>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.phone || '-'}</td>
                          <td>{user.address || '-'}</td>
                          <td>
                            <span style={{
                              display: 'inline-block',
                              padding: '4px 12px',
                              borderRadius: '4px',
                              fontSize: '12px',
                              fontWeight: 'bold',
                              backgroundColor: user.isAdmin ? '#ffd700' : '#e0e0e0',
                              color: user.isAdmin ? '#333' : '#666'
                            }}>
                              {user.isAdmin ? '👑 Admin' : '👤 User'}
                            </span>
                          </td>
                          <td>
                            <span className={`status-badge ${user.status}`}>
                              {user.status === 'active' ? '✅ Hoạt động' : '🔒 Đã khoá'}
                            </span>
                          </td>
                          <td>{user.joinDate}</td>
                          <td style={{whiteSpace: 'nowrap'}}>
                            <button 
                              className="action-btn edit" 
                              onClick={() => {
                                setEditingUserId(user.id);
                                setEditUserForm({...user});
                              }}
                            >
                              Sửa
                            </button>
                            <button 
                              className="action-btn"
                              style={{
                                backgroundColor: user.isAdmin ? '#ff9800' : '#4CAF50',
                                color: 'white',
                                border: 'none',
                                marginLeft: '5px'
                              }}
                              onClick={() => {
                                const updatedUsers = users.map(u =>
                                  u.id === user.id ? {...u, isAdmin: !u.isAdmin} : u
                                );
                                setUsers(updatedUsers);
                                
                                // Lưu vào localStorage
                                localStorage.setItem('registeredAccounts', JSON.stringify(updatedUsers));
                                
                                // Nếu user đó đang online (là logged in user), update state ở App.jsx
                                const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
                                if (currentUser.id === user.id) {
                                  const updatedUser = {...currentUser, isAdmin: !user.isAdmin};
                                  localStorage.setItem('user', JSON.stringify(updatedUser));
                                  onUserUpdate(updatedUser);
                                }
                                
                                setIsSaving(true);
                                setSaveMessage(user.isAdmin ? '✓ Đã gỡ quyền Admin!' : '✓ Đã cấp quyền Admin!');
                                setTimeout(() => {
                                  setIsSaving(false);
                                  setSaveMessage('');
                                }, 1500);
                              }}
                            >
                              {user.isAdmin ? 'Gỡ Admin' : 'Cấp Admin'}
                            </button>
                            <button 
                              className="action-btn delete" 
                              onClick={() => {
                                setUsers(users.filter(u => u.id !== user.id));
                                setIsSaving(true);
                                setSaveMessage('✓ Tài khoản đã bị xóa!');
                                setTimeout(() => {
                                  setIsSaving(false);
                                  setSaveMessage('');
                                }, 1500);
                              }}
                            >
                              Xóa
                            </button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'banners' && (
          <div className="dashboard-section">
            <h2>Quản lý Banner Carousel</h2>
            
            <div className="banners-list">
              {banners.length === 0 ? (
                <p>Chưa có banner nào. Hãy thêm banner mới.</p>
              ) : (
                banners.map((banner, index) => (
                  <div key={index} className="banner-item">
                    <div className="banner-preview">
                      <img src={banner.image} alt={banner.title} />
                    </div>
                    <div className="banner-info">
                      <h4>{banner.title}</h4>
                      <p>{banner.subtitle}</p>
                      <small style={{color: '#999', display: 'block', marginBottom: '8px'}}>
                        📏 Kích thước: {banner.imageWidth || 1200}x{banner.imageHeight || 500}px | 🔘 Nút: {banner.buttonText}
                      </small>
                      <div className="banner-actions">
                        <button 
                          className="action-btn edit"
                          onClick={() => {
                            setEditingBannerId(index);
                            setEditBannerForm({...banner});
                            setBannerImageWidth(banner.imageWidth || 100);
                            setBannerImagePosition(banner.imagePosition || 'center center');
                          }}
                        >
                          Sửa
                        </button>
                        <button 
                          className="action-btn delete"
                          onClick={() => {
                            setBanners(banners.filter((_, i) => i !== index));
                          }}
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {editingBannerId !== null ? (
              <div className="edit-banner-form">
                <h3>Chỉnh sửa Banner</h3>
                
                <div className="edit-banner-layout">
                  <div className="edit-banner-preview">
                    <h4>👁️ Xem trước Hình Ảnh</h4>

                    <div className="image-dimension-control">
                      <label>📐 Kích Thước Hình Ảnh</label>
                      <div className="dimension-inputs">
                        <div className="input-group">
                          <label>Chiều rộng (px)</label>
                          <input
                            type="number"
                            min="100"
                            max="2000"
                            value={editBannerForm.imageWidth || 1200}
                            onChange={(e) => setEditBannerForm({
                              ...editBannerForm,
                              imageWidth: parseInt(e.target.value) || 1200
                            })}
                            placeholder="1200"
                          />
                        </div>
                        <span className="separator">x</span>
                        <div className="input-group">
                          <label>Chiều cao (px)</label>
                          <input
                            type="number"
                            min="100"
                            max="1000"
                            value={editBannerForm.imageHeight || 500}
                            onChange={(e) => setEditBannerForm({
                              ...editBannerForm,
                              imageHeight: parseInt(e.target.value) || 500
                            })}
                            placeholder="500"
                          />
                        </div>
                      </div>
                      <div className="dimension-suggestions">
                        <strong>💡 Gợi ý kích thước phù hợp:</strong>
                        <div className="suggestion-list">
                          <button
                            className="suggestion-btn"
                            onClick={() => setEditBannerForm({
                              ...editBannerForm,
                              imageWidth: 1200,
                              imageHeight: 500
                            })}
                          >
                            📱 Web: 1200x500px
                          </button>
                          <button
                            className="suggestion-btn"
                            onClick={() => setEditBannerForm({
                              ...editBannerForm,
                              imageWidth: 1920,
                              imageHeight: 600
                            })}
                          >
                            🖥️ Full HD: 1920x600px
                          </button>
                          <button
                            className="suggestion-btn"
                            onClick={() => setEditBannerForm({
                              ...editBannerForm,
                              imageWidth: 768,
                              imageHeight: 400
                            })}
                          >
                            📱 Mobile: 768x400px
                          </button>
                        </div>
                      </div>
                      <small style={{color: '#666', display: 'block', marginTop: '8px'}}>
                        Khuyến nghị: Tỉ lệ chiều rộng/cao từ 2:1 đến 3:1 để hợp lý
                      </small>
                    </div>
                    
                    <div className="width-control">
                      <label>Độ Rộng Hiển Thị: <strong>{bannerImageWidth}%</strong></label>
                      <input 
                        type="range"
                        min="50"
                        max="150"
                        step="5"
                        value={bannerImageWidth}
                        onChange={(e) => setBannerImageWidth(parseInt(e.target.value))}
                        className="width-slider"
                      />
                      <small>Kéo thanh để điều chỉnh: 50% - 150%</small>
                    </div>

                    <div className="position-control">
                      <label>📍 Vị Trí Hình Ảnh - Kéo tay để điều chỉnh</label>
                      <small style={{color: '#666', display: 'block', marginBottom: '10px'}}>
                        💡 Click và kéo hình ảnh trên preview bên dưới để chọn vị trí
                      </small>
                    </div>

                    {editBannerForm.image ? (
                      <div 
                        className="banner-image-container draggable-preview" 
                        style={{width: `${bannerImageWidth}%`, margin: '0 auto'}}
                        onMouseDown={(e) => {
                          if (e.button === 0) {
                            setIsDragging(true);
                            const rect = e.currentTarget.getBoundingClientRect();
                            const img = e.currentTarget.querySelector('img');
                            setDragOffset({
                              startX: e.clientX - rect.left,
                              startY: e.clientY - rect.top,
                              imgWidth: img.offsetWidth,
                              imgHeight: img.offsetHeight,
                              containerWidth: rect.width,
                              containerHeight: rect.height
                            });
                          }
                        }}
                        onMouseMove={(e) => {
                          if (!isDragging) return;
                          
                          const rect = e.currentTarget.getBoundingClientRect();
                          const currentX = e.clientX - rect.left;
                          const currentY = e.clientY - rect.top;
                          
                          const xPercent = Math.min(100, Math.max(0, (currentX / rect.width) * 100));
                          const yPercent = Math.min(100, Math.max(0, (currentY / rect.height) * 100));
                          
                          const xKeyword = xPercent < 33 ? 'left' : xPercent > 66 ? 'right' : 'center';
                          const yKeyword = yPercent < 33 ? 'top' : yPercent > 66 ? 'bottom' : 'center';
                          
                          setBannerImagePosition(`${xKeyword} ${yKeyword}`);
                        }}
                        onMouseUp={() => setIsDragging(false)}
                        onMouseLeave={() => setIsDragging(false)}
                      >
                        <img 
                          src={editBannerForm.image} 
                          alt="preview" 
                          className="banner-preview-img"
                          style={{objectPosition: bannerImagePosition, cursor: isDragging ? 'grabbing' : 'grab'}}
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/800x300?text=Hình+không+tải';
                          }}
                        />
                        <div className="banner-text-overlay">
                          <h5>{editBannerForm.title}</h5>
                          <p>{editBannerForm.subtitle}</p>
                          <button className="preview-btn">{editBannerForm.buttonText}</button>
                        </div>
                        
                        {/* Position Handle Points - 9 điểm kéo */}
                        <div className="position-handles">
                          <button 
                            className="handle handle-tl"
                            title="Trái Trên"
                            onClick={() => setBannerImagePosition('left top')}
                            aria-label="Top Left"
                          />
                          <button 
                            className="handle handle-tm"
                            title="Giữa Trên"
                            onClick={() => setBannerImagePosition('center top')}
                            aria-label="Top Center"
                          />
                          <button 
                            className="handle handle-tr"
                            title="Phải Trên"
                            onClick={() => setBannerImagePosition('right top')}
                            aria-label="Top Right"
                          />
                          
                          <button 
                            className="handle handle-ml"
                            title="Trái Giữa"
                            onClick={() => setBannerImagePosition('left center')}
                            aria-label="Middle Left"
                          />
                          <button 
                            className="handle handle-mm active"
                            title="Giữa Giữa"
                            onClick={() => setBannerImagePosition('center center')}
                            aria-label="Middle Center"
                          />
                          <button 
                            className="handle handle-mr"
                            title="Phải Giữa"
                            onClick={() => setBannerImagePosition('right center')}
                            aria-label="Middle Right"
                          />
                          
                          <button 
                            className="handle handle-bl"
                            title="Trái Dưới"
                            onClick={() => setBannerImagePosition('left bottom')}
                            aria-label="Bottom Left"
                          />
                          <button 
                            className="handle handle-bm"
                            title="Giữa Dưới"
                            onClick={() => setBannerImagePosition('center bottom')}
                            aria-label="Bottom Center"
                          />
                          <button 
                            className="handle handle-br"
                            title="Phải Dưới"
                            onClick={() => setBannerImagePosition('right bottom')}
                            aria-label="Bottom Right"
                          />
                        </div>
                        
                        <div className="position-indicator">
                          📍 {bannerImagePosition.replace(' ', ' • ')}
                        </div>
                      </div>
                    ) : (
                      <div className="banner-image-placeholder">
                        <p>📷 Nhập URL hình ảnh để xem trước</p>
                      </div>
                    )}
                  </div>

                  <div className="edit-banner-form-fields">
                    <div className="form-group">
                      <label>Tiêu đề</label>
                      <input 
                        type="text"
                        value={editBannerForm.title || ''}
                        onChange={(e) => setEditBannerForm({...editBannerForm, title: e.target.value})}
                        placeholder="Nhập tiêu đề banner"
                      />
                    </div>
                    <div className="form-group">
                      <label>Phụ đề</label>
                      <input 
                        type="text"
                        value={editBannerForm.subtitle || ''}
                        onChange={(e) => setEditBannerForm({...editBannerForm, subtitle: e.target.value})}
                        placeholder="Nhập phụ đề banner"
                      />
                    </div>
                    <div className="form-group">
                      <label>🖼️ Chọn hình ảnh từ máy tính hoặc dán URL</label>
                      <div className="image-upload-container">
                        <input 
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                const result = event.target?.result;
                                if (result) {
                                  setEditBannerForm({...editBannerForm, image: result});
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          style={{display: 'none'}}
                        />
                        <button 
                          type="button"
                          className="upload-file-btn"
                          onClick={() => {
                            if (fileInputRef.current) {
                              fileInputRef.current.click();
                            }
                          }}
                        >
                          📤 Tải File Từ Máy (JPG, PNG, GIF)
                        </button>
                      </div>
                      <p style={{textAlign: 'center', color: '#999', margin: '10px 0'}}>hoặc</p>
                      <input 
                        type="text"
                        value={editBannerForm.image || ''}
                        onChange={(e) => setEditBannerForm({...editBannerForm, image: e.target.value})}
                        placeholder="https://images.unsplash.com/..."
                      />
                      <small>💡 Lời khuyên: Dán liên kết hình từ Unsplash, Pexels, hoặc Imgur</small>
                      <small style={{display: 'block', marginTop: '8px', color: '#0066cc'}}>
                        ✅ <strong>Các trang host hình ảnh miễn phí:</strong><br/>
                        • <a href="https://unsplash.com/s/sneakers" target="_blank" rel="noreferrer" style={{color: '#0066cc', textDecoration: 'underline'}}>Unsplash - Sneakers</a><br/>
                        • <a href="https://pexels.com/search/shoes/" target="_blank" rel="noreferrer" style={{color: '#0066cc', textDecoration: 'underline'}}>Pexels - Shoes</a><br/>
                        • <a href="https://pixabay.com/images/search/sneakers/" target="_blank" rel="noreferrer" style={{color: '#0066cc', textDecoration: 'underline'}}>Pixabay - Sneakers</a>
                      </small>
                    </div>
                    <div className="form-group">
                      <label>Nút CTA (Call To Action)</label>
                      <input 
                        type="text"
                        value={editBannerForm.buttonText || ''}
                        onChange={(e) => setEditBannerForm({...editBannerForm, buttonText: e.target.value})}
                        placeholder="Ví dụ: Mua Ngay, Xem Chi Tiết..."
                      />
                    </div>
                  </div>
                </div>

                <div className="banner-form-actions">
                  <button 
                    className="action-btn save"
                    onClick={() => {
                      const updatedBanners = [...banners];
                      updatedBanners[editingBannerId] = {
                        ...editBannerForm,
                        imageWidth: bannerImageWidth,
                        imageHeight: editBannerForm.imageHeight,
                        imagePosition: bannerImagePosition
                      };
                      setBanners(updatedBanners);
                      setIsSaving(true);
                      setSaveMessage('✓ Banner đã được lưu thành công!');
                      setTimeout(() => {
                        setEditingBannerId(null);
                        setIsSaving(false);
                        setSaveMessage('');
                        setBannerImageWidth(100);
                        setBannerImagePosition('center center');
                      }, 1500);
                    }}
                  >
                    Lưu
                  </button>
                  <button 
                    className="action-btn cancel"
                    onClick={() => {
                      setEditingBannerId(null);
                      setBannerImageWidth(100);
                      setBannerImagePosition('center center');
                    }}
                  >
                    Hủy
                  </button>
                </div>
              </div>
            ) : (
              <button 
                className="add-banner-btn"
                onClick={() => {
                  setEditingBannerId(banners.length);
                  setEditBannerForm({
                    title: '',
                    subtitle: '',
                    image: '',
                    buttonText: 'Xem Chi Tiết',
                    imageWidth: 1200,
                    imageHeight: 500,
                    imagePosition: 'center center'
                  });
                  setBannerImageWidth(100);
                  setBannerImagePosition('center center');
                  setBanners([...banners, {
                    title: '',
                    subtitle: '',
                    image: '',
                    buttonText: 'Xem Chi Tiết',
                    imageWidth: 1200,
                    imageHeight: 500,
                    imagePosition: 'center center'
                  }]);
                }}
              >
                + Thêm Banner Mới
              </button>
            )}

            {/* Carousel Settings */}
            <div className="carousel-settings">
              <h3>⚙️ Cài đặt Carousel</h3>
              
              <div className="settings-grid">
                <div className="setting-item">
                  <label>
                    <input 
                      type="checkbox"
                      checked={carouselSettings.autoPlay}
                      onChange={(e) => setCarouselSettings({...carouselSettings, autoPlay: e.target.checked})}
                    />
                    Bật Tự Động Lướt
                  </label>
                </div>

                <div className="setting-item">
                  <label>Tốc độ Lướt (ms)</label>
                  <input 
                    type="number"
                    min="1000"
                    max="10000"
                    step="500"
                    value={carouselSettings.interval}
                    onChange={(e) => setCarouselSettings({...carouselSettings, interval: parseInt(e.target.value)})}
                  />
                  <small>Hiện tại: {carouselSettings.interval / 1000}s</small>
                </div>

                <div className="setting-item">
                  <label>
                    <input 
                      type="checkbox"
                      checked={carouselSettings.showIndicators}
                      onChange={(e) => setCarouselSettings({...carouselSettings, showIndicators: e.target.checked})}
                    />
                    Hiển Thị Chấm Tròn
                  </label>
                </div>

                <div className="setting-item">
                  <label>
                    <input 
                      type="checkbox"
                      checked={carouselSettings.showNavButtons}
                      onChange={(e) => setCarouselSettings({...carouselSettings, showNavButtons: e.target.checked})}
                    />
                    Hiển Thị Nút Điều Hướng
                  </label>
                </div>
              </div>

              {/* Carousel Preview */}
              {banners.length > 0 && (
                <div className="carousel-preview">
                  <h4>👁️ Xem trước Carousel</h4>
                  <div className="preview-banner" style={{
                    backgroundImage: `url(${banners[0]?.image || 'https://via.placeholder.com/800x300'})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '8px',
                    height: '250px',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: '20px',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }}>
                    <div style={{
                      textAlign: 'center',
                      color: 'white',
                      textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)'
                    }}>
                      <h3>{banners[0]?.title}</h3>
                      <p>{banners[0]?.subtitle}</p>
                      <small style={{display: 'block', marginTop: '10px'}}>
                        ⏱️ Sẽ chuyển hình trong {carouselSettings.interval / 1000}s
                      </small>
                    </div>
                  </div>
                  <div style={{marginTop: '15px', fontSize: '14px', color: '#666'}}>
                    <p>✓ Tự động lướt: {carouselSettings.autoPlay ? '✅ Bật' : '❌ Tắt'}</p>
                    <p>✓ Hiển thị chấm tròn: {carouselSettings.showIndicators ? '✅ Có' : '❌ Không'}</p>
                    <p>✓ Nút điều hướng: {carouselSettings.showNavButtons ? '✅ Có' : '❌ Không'}</p>
                  </div>
                  <button 
                    className="save-btn save-settings-btn"
                    onClick={() => {
                      setIsSaving(true);
                      setSaveMessage('✓ Cài đặt Carousel đã được lưu!');
                      setTimeout(() => {
                        setIsSaving(false);
                        setSaveMessage('');
                      }, 1500);
                    }}
                  >
                    💾 Lưu Cài Đặt
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'featured' && (
          <div className="dashboard-section">
            <h2>⭐ Quản lý Sản Phẩm Nổi Bật</h2>
            
            <div className="featured-container">
              <div className="featured-available">
                <h3>Sản Phẩm Có Sẵn</h3>
                <div className="product-selection-list">
                  {products.map(product => (
                    <div 
                      key={product.id}
                      className={`product-selection-item ${featuredProducts.find(p => p.id === product.id) ? 'selected' : ''}`}
                      onClick={() => {
                        const isSelected = featuredProducts.find(p => p.id === product.id);
                        if (isSelected) {
                          setFeaturedProducts(featuredProducts.filter(p => p.id !== product.id));
                        } else {
                          if (featuredProducts.length < 6) {
                            setFeaturedProducts([...featuredProducts, product]);
                          } else {
                            setSaveMessage('⚠️ Tối đa 6 sản phẩm nổi bật!');
                            setTimeout(() => setSaveMessage(''), 2000);
                          }
                        }
                      }}
                    >
                      <img src={product.image} alt={product.name} />
                      <div className="product-info">
                        <p className="product-name">{product.name}</p>
                        <p className="product-price">{product.price.toLocaleString('vi-VN')} ₫</p>
                        <span className={`select-badge ${featuredProducts.find(p => p.id === product.id) ? 'active' : ''}`}>
                          {featuredProducts.find(p => p.id === product.id) ? '✓ Đã chọn' : '+ Chọn'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="featured-selected">
                <h3>Sản Phẩm Nổi Bật ({featuredProducts.length}/6)</h3>
                <div className="featured-products-list">
                  {featuredProducts.length === 0 ? (
                    <div className="empty-featured">
                      <p>Chưa có sản phẩm nổi bật</p>
                      <small>Click vào sản phẩm bên trái để thêm</small>
                    </div>
                  ) : (
                    <div className="featured-items">
                      {featuredProducts.map((product, index) => (
                        <div key={product.id} className="featured-item">
                          <div className="featured-rank">#{index + 1}</div>
                          <img src={product.image} alt={product.name} />
                          <div className="featured-product-info">
                            <p className="featured-product-name">{product.name}</p>
                            <p className="featured-product-price">{product.price.toLocaleString('vi-VN')} ₫</p>
                          </div>
                          <button 
                            className="remove-btn"
                            onClick={() => setFeaturedProducts(featuredProducts.filter(p => p.id !== product.id))}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <button 
                  className="save-btn save-featured-btn"
                  onClick={() => {
                    setIsSaving(true);
                    setSaveMessage('✓ Sản phẩm nổi bật đã được lưu!');
                    setTimeout(() => {
                      setIsSaving(false);
                      setSaveMessage('');
                    }, 1500);
                  }}
                >
                  💾 Lưu Sản Phẩm Nổi Bật
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'envelope' && (
          <div className="dashboard-section">
            <h2>🎁 Quản Lý Hiệu Ứng Rơi</h2>
            
            <div className="envelope-settings-container">
              <div className="envelope-config">
                <h3>Cài đặt Bao Lì Xì</h3>
                
                {/* Enable/Disable Toggle */}
                <div className="form-group">
                  <label>Bật/Tắt hiệu ứng bao lì xì</label>
                  <div className="toggle-switch">
                    <input
                      type="checkbox"
                      id="envelope-toggle"
                      checked={envelopeSettings.enabled}
                      onChange={(e) => setEnvelopeSettings({
                        ...envelopeSettings,
                        enabled: e.target.checked
                      })}
                    />
                    <label htmlFor="envelope-toggle" className="toggle-label">
                      <span>{envelopeSettings.enabled ? 'Bật' : 'Tắt'}</span>
                    </label>
                  </div>
                </div>

                {/* Speed Control */}
                <div className="form-group">
                  <label>Tốc độ rơi (giây)</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    step="0.5"
                    value={envelopeSettings.speed}
                    onChange={(e) => setEnvelopeSettings({
                      ...envelopeSettings,
                      speed: parseFloat(e.target.value)
                    })}
                  />
                  <small>Càng nhỏ càng rơi nhanh (1-10 giây)</small>
                </div>

                {/* Quantity Control */}
                <div className="form-group">
                  <label>Số lượng bao lì xì rơi</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    step="1"
                    value={envelopeSettings.quantity}
                    onChange={(e) => setEnvelopeSettings({
                      ...envelopeSettings,
                      quantity: parseInt(e.target.value)
                    })}
                  />
                  <small>Số lượng bao lì xì trong mỗi lần rơi (1-50)</small>
                </div>

                {/* Image Upload */}
                <div className="form-group">
                  <label>Hình ảnh bao lì xì</label>
                  <div className="image-upload-section">
                    {envelopeSettings.image && (
                      <div className="envelope-preview">
                        <img src={envelopeSettings.image} alt="Bao lì xì preview" />
                        <button
                          className="remove-btn"
                          onClick={() => setEnvelopeSettings({
                            ...envelopeSettings,
                            image: ''
                          })}
                        >
                          ✕ Xóa
                        </button>
                      </div>
                    )}
                    <div className="upload-buttons">
                      <button
                        className="upload-btn"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        📤 Tải hình từ máy
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = async (event) => {
                              const imageUrl = event.target?.result;
                              setEnvelopeSettings({
                                ...envelopeSettings,
                                image: imageUrl
                              });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <input
                        type="text"
                        placeholder="Hoặc dán URL hình ảnh tại đây"
                        value={envelopeSettings.image}
                        onChange={(e) => setEnvelopeSettings({
                          ...envelopeSettings,
                          image: e.target.value
                        })}
                      />
                      {envelopeSettings.image && (
                        <button
                          className="remove-bg-btn"
                          onClick={async () => {
                            setIsSaving(true);
                            setSaveMessage('⏳ Đang xoá phông...');
                            try {
                              const processedImage = await removeBackgroundWithCanvas(envelopeSettings.image);
                              setEnvelopeSettings({
                                ...envelopeSettings,
                                image: processedImage
                              });
                              setSaveMessage('✓ Xoá phông thành công!');
                              setTimeout(() => {
                                setSaveMessage('');
                              }, 2000);
                            } catch (error) {
                              setSaveMessage('❌ Lỗi xoá phông');
                              setTimeout(() => {
                                setSaveMessage('');
                              }, 2000);
                            } finally {
                              setIsSaving(false);
                            }
                          }}
                        >
                          ✨ Xoá phông tự động
                        </button>
                      )}
                    </div>
                    <small>Nếu không chọn hình, sẽ dùng bao lì xì mặc định</small>
                  </div>
                </div>

                {/* Save Button */}
                <button
                  className="save-btn envelope-save-btn"
                  onClick={() => {
                    setIsSaving(true);
                    setSaveMessage('✓ Cài đặt bao lì xì đã được lưu!');
                    setTimeout(() => {
                      setIsSaving(false);
                      setSaveMessage('');
                    }, 1500);
                  }}
                >
                  💾 Lưu Cài Đặt
                </button>
              </div>

              {/* Preview */}
              <div className="envelope-preview-section">
                <h3>Xem Trước</h3>
                <div className="envelope-demo">
                  {envelopeSettings.enabled && (
                    <>
                      <p className="demo-label">Bao lì xì sẽ rơi như này:</p>
                      {envelopeSettings.image ? (
                        <img src={envelopeSettings.image} alt="Preview" className="demo-envelope-img" />
                      ) : (
                        <div className="demo-envelope-default">
                          <span>Lì xì</span>
                        </div>
                      )}
                      <p className="demo-stats">Tốc độ: {envelopeSettings.speed}s | Số lượng: {envelopeSettings.quantity}</p>
                    </>
                  )}
                  {!envelopeSettings.enabled && (
                    <p className="demo-disabled">Hiệu ứng bao lì xì đang tắt</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

}

