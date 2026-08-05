import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  // Biến quản lý trạng thái ẩn/hiện của menu Danh mục
  const [showCategory, setShowCategory] = useState(false);

  // 1. TẠO STATE QUẢN LÝ SỐ LƯỢNG GIỎ HÀNG
  const [cartCount, setCartCount] = useState(0);

  // 2. HÀM TÍNH TỔNG SỐ LƯỢNG MÓN HÀNG
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(totalItems);
  };

  // 3. LẮNG NGHE SỰ KIỆN KHI CÓ SẢN PHẨM MỚI ĐƯỢC THÊM VÀO GIỎ
  useEffect(() => {
    updateCartCount(); // Chạy lần đầu khi load trang
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 40px',
      backgroundColor: '#fff',
      borderBottom: '1px solid #fce4ec',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      position: 'sticky', 
      top: 0,
      zIndex: 1000
    }}>
      
      {/* 1. KHU VỰC LOGO */}
      <div 
        onClick={() => navigate('/')} 
        style={{ fontSize: '28px', fontWeight: 'bold', color: '#880e4f', cursor: 'pointer' }}
      >
        NHEINHEII
      </div>

      {/* 2. KHU VỰC MENU CHÍNH */}
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center', fontWeight: 'bold', color: '#333', fontSize: '14px' }}>
        <span onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>TRANG CHỦ</span>

        {/* DANH MỤC */}
        <div 
          onMouseEnter={() => setShowCategory(true)}
          onMouseLeave={() => setShowCategory(false)}
          style={{ position: 'relative', cursor: 'pointer', padding: '20px 0' }}
        >
          <span>DANH MỤC ▾</span>
          
          {showCategory && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, background: '#fff', 
              border: '1px solid #fce4ec', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', 
              padding: '10px 0', display: 'flex', flexDirection: 'column', 
              width: '220px', zIndex: 100, borderRadius: '8px'
            }}>
              <span style={menuItemS} onClick={() => navigate('/category/son-moi')} onMouseOver={e => e.target.style.color = '#ff4d94'} onMouseOut={e => e.target.style.color = '#555'}>Son Môi</span>
              <span style={menuItemS} onClick={() => navigate('/category/kem-chong-nang')} onMouseOver={e => e.target.style.color = '#ff4d94'} onMouseOut={e => e.target.style.color = '#555'}>Kem Chống Nắng</span>
              <span style={menuItemS} onClick={() => navigate('/category/trang-diem')} onMouseOver={e => e.target.style.color = '#ff4d94'} onMouseOut={e => e.target.style.color = '#555'}>Trang Điểm</span>
              <span style={menuItemS} onClick={() => navigate('/category/duong-da')} onMouseOver={e => e.target.style.color = '#ff4d94'} onMouseOut={e => e.target.style.color = '#555'}>Dưỡng Da</span>
              <span style={menuItemS} onClick={() => navigate('/category/sua-rua-mat')} onMouseOver={e => e.target.style.color = '#ff4d94'} onMouseOut={e => e.target.style.color = '#555'}>Sữa Rửa Mặt</span>
            </div>
          )}
        </div>

        <span onClick={() => navigate('/about')} style={{ cursor: 'pointer' }}>GIỚI THIỆU</span>
        <span onClick={() => navigate('/sale')} style={{ cursor: 'pointer' }}>KHUYẾN MÃI</span>
        <span onClick={() => navigate('/contact')} style={{ cursor: 'pointer' }}>LIÊN HỆ</span>
      </div>

      {/* 3. KHU VỰC ICON CÔNG CỤ */}
      <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
        
        <span onClick={() => navigate('/order-history')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }} title="Lịch sử đơn hàng">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#880e4f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
          </svg>
        </span>

        <span onClick={() => navigate('/login')} style={{ cursor: 'pointer' }} title="Tài khoản">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#880e4f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </span>
        
        {/* ICON GIỎ HÀNG VỚI SỐ ĐẾM TỰ ĐỘNG */}
        <div onClick={() => navigate('/cart')} style={{ cursor: 'pointer', position: 'relative' }} title="Giỏ hàng">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#880e4f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          
          {/* NẾU CÓ ĐỒ TRONG GIỎ THÌ HIỆN CHẤM ĐỎ */}
          {cartCount > 0 && (
            <span style={{
              position: 'absolute', top: '-8px', right: '-8px',
              background: '#ff4d94', color: '#fff', fontSize: '12px',
              borderRadius: '50%', padding: '2px 6px', fontWeight: 'bold'
            }}>
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

const menuItemS = { padding: '12px 20px', cursor: 'pointer', color: '#555', transition: 'color 0.2s' };