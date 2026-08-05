import { useNavigate, useLocation } from 'react-router-dom';

export default function AdminLayout({ user, children }) {
  const navigate = useNavigate();
  const location = useLocation();
  
  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', backgroundColor: '#fff0f5', fontFamily: 'Inter, sans-serif' }}>
      <style>{`
        .nav-item { padding: 18px; border-radius: 12px; cursor: pointer; font-weight: 700; margin-bottom: 10px; color: #ffb6c1; transition: 0.3s; }
        .nav-item:hover { background: #ff69b4; color: white; transform: translateX(5px); }
        .active { background: #ff1493 !important; color: white !important; box-shadow: 0 4px 15px rgba(255, 20, 147, 0.4); }
      `}</style>
      <aside style={{ width: '300px', backgroundColor: '#800040', color: 'white', padding: '40px 25px', position: 'fixed', height: '100vh', flexShrink: 0, boxShadow: '5px 0 15px rgba(0,0,0,0.1)' }}>
        <h1 style={{ color: '#ff69b4', fontSize: '30px', fontWeight: '900', margin: '0 0 10px 0' }}>NH-ADMIN</h1>
        <p style={{ fontSize: '16px', color: '#ffb6c1', marginBottom: '40px' }}>👑 Bà chủ: <b style={{color:'#fff'}}>{user?.name}</b></p>
        <nav style={{ marginTop: '40px' }}>
          <div className={`nav-item ${location.pathname === '/admin' ? 'active' : ''}`} onClick={() => navigate('/admin')}>📊 THỐNG KÊ</div>
          <div className={`nav-item ${location.pathname === '/admin/products' ? 'active' : ''}`} onClick={() => navigate('/admin/products')}>💄 SẢN PHẨM</div>
          <div className={`nav-item ${location.pathname === '/admin/orders' ? 'active' : ''}`} onClick={() => navigate('/admin/orders')}>🛒 ĐƠN HÀNG</div>
          <button onClick={() => { localStorage.removeItem('user'); window.location.href='/auth'; }} style={{ marginTop: '60px', width: '100%', padding: '18px', background: '#dc143c', color: 'white', border: 'none', borderRadius: '15px', fontWeight: '900', fontSize: '16px', cursor:'pointer', transition:'0.3s' }}>ĐĂNG XUẤT NGAY</button>
        </nav>
      </aside>
      <main style={{ marginLeft: '300px', flex: 1, padding: '50px', boxSizing: 'border-box' }}>{children}</main>
    </div>
  );
}