import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ShopHome() {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('DEAL SỐC MÙA HÈ');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // ⏱️ ĐỒNG HỒ ĐẾM NGƯỢC FLASH DEAL
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 26, seconds: 21 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.hours === 0 && prev.minutes === 0 && prev.seconds === 0) return prev;
        let s = prev.seconds - 1; let m = prev.minutes; let h = prev.hours;
        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        return { hours: h, minutes: m, seconds: s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const formatTime = (num) => num.toString().padStart(2, '0');

  // 🖼️ SLIDER TỰ ĐỘNG CHUYỂN ẢNH
  const [currentSlide, setCurrentSlide] = useState(0);
  const banners = [
    { title: "✨ BỘ SƯU TẬP MỸ PHẨM CAO CẤP", desc: "Nâng niu vẻ đẹp tự nhiên của nàng", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1920" },
    { title: "🔥 SIÊU SALE ĐÓN HÈ RỰC RỠ", desc: "Giảm giá lên đến 50% tất cả mặt hàng", img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1920" },
    { title: "🌸 CHĂM DA CHUẨN KHOA HỌC", desc: "Khám phá bí quyết từ các chuyên gia", img: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1920" }
  ];
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // 📦 TẢI DỮ LIỆU SẢN PHẨM
  useEffect(() => {
    axios.get('http://127.0.0.1:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  const tabs = ['DEAL SỐC MÙA HÈ', 'CHĂM DA MÙA NẮNG', 'MAKEUP CHUẨN GU'];

  // HÀM XỬ LÝ MUA HÀNG & CẬP NHẬT HEADER
  const handleAction = (product, isBuyNow) => {
    if (!user || !user.name) {
      alert("💕 Vui lòng đăng nhập để mua sắm nha nàng!");
      navigate('/login');
      return;
    }
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i._id === product._id);
    item ? (item.quantity += 1) : cart.push({ ...product, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // 👇 DÒNG LỆNH QUAN TRỌNG: Gọi loa thông báo cập nhật giỏ hàng 👇
    window.dispatchEvent(new Event('cartUpdated'));
    
    if (isBuyNow) navigate('/checkout');
    else alert(`🛍️ Đã thêm "${product.name}" vào giỏ hàng thành công!`);
  };

  return (
    <div style={shopWrapper}>
      {/* 1. SLIDER CHUYỂN ẢNH */}
      <div style={sliderWrapper}>
        {banners.map((b, i) => (
          <div key={i} style={{ 
            ...slideStyle, 
            backgroundImage: `linear-gradient(rgba(136,14,79,0.3), rgba(255,77,148,0.2)), url('${b.img}')`,
            opacity: currentSlide === i ? 1 : 0, zIndex: currentSlide === i ? 1 : 0
          }}>
            <div style={slideContent}>
              <span style={bannerTag}>HOT ITEM 2026</span>
              <h1 style={bannerTitle}>{b.title}</h1>
              <p style={bannerDesc}>{b.desc}</p>
              <button style={bannerBtn} onClick={() => document.getElementById('flash-deal-section').scrollIntoView({ behavior: 'smooth' })}>MUA SẮM NGAY →</button>
            </div>
          </div>
        ))}
        <button style={navBtnLeft} onClick={() => setCurrentSlide(prev => (prev - 1 + banners.length) % banners.length)}>❮</button>
        <button style={navBtnRight} onClick={() => setCurrentSlide(prev => (prev + 1) % banners.length)}>❯</button>
        <div style={dotContainer}>
          {banners.map((_, i) => (
             <div key={i} style={{...dotStyle, background: currentSlide === i ? '#ff4d94' : '#fff'}} onClick={() => setCurrentSlide(i)}></div>
          ))}
        </div>
      </div>

      {/* ⚡ 2. FLASH DEAL */}
      <div id="flash-deal-section" style={sectionStyle}>
        <div style={flashDealHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <h2 style={flashTitle}>⚡ FLASH DEAL ĐANG DIỄN RA</h2>
            <div style={countdownContainer}>
              <span style={timeBlock}>{formatTime(timeLeft.hours)}</span>
              <span style={timeDivider}>:</span>
              <span style={timeBlock}>{formatTime(timeLeft.minutes)}</span>
              <span style={timeDivider}>:</span>
              <span style={timeBlock}>{formatTime(timeLeft.seconds)}</span>
            </div>
          </div>
          <span style={viewAllDeal}>Xem tất cả deal +</span>
        </div>

        <div style={gridStyle}>
          {products.slice(0, 4).map((p, idx) => {
            const originalPrice = Math.round(p.price * 1.4);
            const progressPercent = [85, 74, 63, 91][idx] || 50; 
            return (
              <div key={p._id} style={cardStyle}>
                <div>
                  <div style={{ position: 'relative' }}>
                    <span style={saleTag}>-30%</span>
                    <img src={p.imageUrl} style={imgStyle} onClick={() => navigate(`/product/${p._id}`)} />
                  </div>
                  <h4 style={nameStyle} title={p.name}>{p.name}</h4>
                </div>
                <div style={cardBottom}>
                  <div style={priceRow}>
                    <span style={priceStyle}>{p.price?.toLocaleString()}đ</span>
                    <span style={oldPriceStyle}>{originalPrice.toLocaleString()}đ</span>
                  </div>
                  <div style={progressContainer}>
                    <div style={progressBg}><div style={{ ...progressFill, width: `${progressPercent}%` }}></div></div>
                    <span style={progressText}>Đã bán {progressPercent}%</span>
                  </div>
                  <div style={buttonGroup}>
                    <button style={btnWhite} onClick={() => handleAction(p, false)}>THÊM</button>
                    <button style={btnPink} onClick={() => handleAction(p, true)}>MUA NGAY</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ✨ 3. XU HƯỚNG MÙA HÈ */}
      <div style={sectionStyle}>
        <h2 style={sectionTitle}>✨ XU HƯỚNG MÙA HÈ ✨</h2>
        <div style={trendingGrid}>
          <div onClick={() => navigate('/category/son-moi')} style={{...trendingCard, cursor: 'pointer'}}>
            <span style={{ fontSize: '35px' }}>🌸</span>
            <h4 style={{ color: '#880e4f', marginTop: '10px' }}>SON MÔI</h4>
          </div>
          <div onClick={() => navigate('/category/duong-da')} style={{...trendingCard, cursor: 'pointer'}}>
            <span style={{ fontSize: '35px' }}>🌸</span>
            <h4 style={{ color: '#880e4f', marginTop: '10px' }}>DƯỠNG DA</h4>
          </div>
          <div onClick={() => navigate('/category/trang-diem')} style={{...trendingCard, cursor: 'pointer'}}>
            <span style={{ fontSize: '35px' }}>🌸</span>
            <h4 style={{ color: '#880e4f', marginTop: '10px' }}>TRANG ĐIỂM</h4>
          </div>
          <div onClick={() => navigate('/category/kem-chong-nang')} style={{...trendingCard, cursor: 'pointer'}}>
            <span style={{ fontSize: '35px' }}>🌸</span>
            <h4 style={{ color: '#880e4f', marginTop: '10px' }}>CHỐNG NẮNG</h4>
          </div>
        </div>
      </div>

      {/* 🌸 4. SIÊU SALE ĐÓN HÈ (TABS) */}
      <div style={sectionStyle}>
        <h2 style={sectionTitle}>SIÊU SALE ĐÓN HÈ</h2>
        <div style={tabContainer}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              ...tabButton, borderBottom: activeTab === tab ? '3px solid #ff4d94' : 'none',
              color: activeTab === tab ? '#ff4d94' : '#666'
            }}>{tab}</button>
          ))}
        </div>
        
        <div style={gridStyle}>
          {products
            .filter(p => p.collection?.toUpperCase() === activeTab)
            .map(p => (
              <div key={p._id} style={cardStyle}>
                <div>
                  <img src={p.imageUrl} style={imgStyle} onClick={() => navigate(`/product/${p._id}`)} />
                  <h4 style={nameStyle} title={p.name}>{p.name}</h4>
                </div>
                <div style={cardBottom}>
                  <p style={priceStyle}>{Number(p.price).toLocaleString()}đ</p>
                  <button 
                    style={{...btnPink, width: '100%', marginTop: '10px'}} 
                    onClick={() => handleAction(p, false)}
                  >
                    THÊM VÀO GIỎ
                  </button>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}

// --- CSS GỘP CHUẨN XÁC ---
const shopWrapper = { background: '#fff0f2', minHeight: '100vh', paddingBottom: '50px' };

// Slider
const sliderWrapper = { position: 'relative', width: '100%', height: '420px', overflow: 'hidden', marginBottom: '50px' };
const slideStyle = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundSize: 'cover', backgroundPosition: 'center', transition: 'opacity 0.8s ease-in-out', display: 'flex', alignItems: 'center', paddingLeft: '8%' };
const slideContent = { maxWidth: '650px', color: '#fff' };
const bannerTag = { background: '#ff4d94', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' };
const bannerTitle = { fontSize: '42px', fontWeight: '900', margin: '15px 0', textShadow: '2px 2px 10px rgba(0,0,0,0.4)' };
const bannerDesc = { fontSize: '18px', marginBottom: '25px', opacity: 0.95 };
const bannerBtn = { background: '#fff', color: '#880e4f', border: 'none', padding: '12px 35px', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' };
const navBtnLeft = { position: 'absolute', top: '50%', left: '20px', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.8)', border: 'none', borderRadius: '50%', width: '45px', height: '45px', fontSize: '18px', cursor: 'pointer', zIndex: 10, color: '#880e4f' };
const navBtnRight = { position: 'absolute', top: '50%', right: '20px', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.8)', border: 'none', borderRadius: '50%', width: '45px', height: '45px', fontSize: '18px', cursor: 'pointer', zIndex: 10, color: '#880e4f' };
const dotContainer = { position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '10px', zIndex: 10 };
const dotStyle = { width: '12px', height: '12px', borderRadius: '50%', cursor: 'pointer', transition: '0.3s' };

// Section Chung
const sectionStyle = { maxWidth: '1200px', margin: '0 auto 40px', padding: '30px', background: '#fff', borderRadius: '30px', boxShadow: '0 5px 20px rgba(0,0,0,0.05)' };
const sectionTitle = { fontSize: '24px', fontWeight: '900', color: '#880e4f', marginBottom: '25px' };

// Flash Deal Riêng
const flashDealHeader = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', borderBottom: '2px solid #fff0f3', paddingBottom: '15px' };
const flashTitle = { color: '#880e4f', margin: 0, fontSize: '24px', fontWeight: '900' };
const viewAllDeal = { color: '#ff4d94', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer' };
const countdownContainer = { display: 'flex', alignItems: 'center', gap: '6px' };
const timeBlock = { background: '#880e4f', color: '#fff', padding: '6px 10px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px' };
const timeDivider = { color: '#880e4f', fontWeight: 'bold', fontSize: '18px' };

// CSS GIÚP CÁC THẺ ĐỀU NHAU
const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' };
const cardStyle = { padding: '20px', border: '1px solid #ffe4e8', borderRadius: '20px', textAlign: 'center', background: '#fffafb', display: 'flex', flexDirection: 'column', height: '100%', boxSizing: 'border-box' };
const nameStyle = { fontSize: '14px', margin: '15px 0 10px', fontWeight: 'bold', lineHeight: '1.4', color: '#333', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '39px' };
const cardBottom = { marginTop: 'auto', display: 'flex', flexDirection: 'column' };

const imgStyle = { width: '100%', height: '200px', objectFit: 'contain', cursor: 'pointer' };
const saleTag = { position: 'absolute', top: '10px', left: '10px', background: '#ff4d94', color: '#fff', padding: '4px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 'bold' };
const priceRow = { display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '10px' };
const priceStyle = { color: '#ff4d94', fontWeight: '900', fontSize: '18px' };
const oldPriceStyle = { color: '#999', fontSize: '13px', textDecoration: 'line-through' };

const buttonGroup = { display: 'flex', gap: '10px' };
const btnPink = { flex: 1, background: '#ff4d94', color: '#fff', border: 'none', padding: '10px', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' };
const btnWhite = { flex: 1, background: '#fff', color: '#ff4d94', border: '2px solid #ff4d94', padding: '10px', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' };

const progressContainer = { marginBottom: '15px', display: 'flex', flexDirection: 'column', gap: '5px' };
const progressBg = { width: '100%', height: '10px', background: '#ffe4e8', borderRadius: '10px', overflow: 'hidden' };
const progressFill = { height: '100%', background: 'linear-gradient(90deg, #ff80ab, #ff4d94)' };
const progressText = { fontSize: '12px', color: '#880e4f', fontWeight: 'bold' };

// Tabs & Trending
const tabContainer = { display: 'flex', gap: '40px', marginBottom: '30px', borderBottom: '1px solid #eee' };
const tabButton = { background: 'none', border: 'none', padding: '10px 0', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' };
const trendingGrid = { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' };
const trendingCard = { padding: '30px', background: '#fff5f7', borderRadius: '20px', textAlign: 'center', border: '1px solid #ffd1dc' };