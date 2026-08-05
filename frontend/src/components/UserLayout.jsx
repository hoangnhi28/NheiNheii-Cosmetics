import { useNavigate, Outlet, Link } from 'react-router-dom';

export default function UserLayout() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#fffafb', fontFamily: "'Playfair Display', serif" }}>
      
      {/* MENU GHIM CỐ ĐỊNH - GLASSMORPHISM EFFECT */}
      <nav style={{ 
        background: 'rgba(255, 255, 255, 0.8)', 
        backdropFilter: 'blur(10px)',
        position: 'sticky', top: 0, zIndex: 1000, 
        borderBottom: '1px solid rgba(255, 182, 193, 0.3)' 
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          <h1 onClick={() => navigate('/')} style={{ color: '#d11d5d', margin: 0, fontSize: '32px', fontWeight: '900', cursor: 'pointer', textShadow: '2px 2px 4px rgba(0,0,0,0.05)' }}>
            NHEI<span style={{color: '#ff4d94'}}>NHEII</span>
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '35px' }}>
            <Link to="/" style={{ color: '#444', fontWeight: '700', textDecoration: 'none', fontSize: '15px', textTransform: 'uppercase' }}>Trang Chủ</Link>
            <Link to="/order-history" style={{ color: '#444', fontWeight: '700', textDecoration: 'none', fontSize: '15px', textTransform: 'uppercase' }}>Đơn Hàng</Link>
            
            <div onClick={() => navigate('/cart')} style={{ 
              position: 'relative', cursor: 'pointer', background: 'linear-gradient(45deg, #ff4d94, #d11d5d)', 
              color: 'white', padding: '10px 25px', borderRadius: '50px', fontWeight: '800',
              boxShadow: '0 4px 15px rgba(209, 29, 93, 0.3)'
            }}>
              🛒 GIỎ HÀNG ({cartCount})
            </div>

            {user && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '2px solid #eee', paddingLeft: '25px' }}>
                <span style={{ fontWeight: '600', color: '#666' }}>Bà chủ <b style={{color: '#d11d5d'}}>{user.name}</b></span>
                <button onClick={() => { localStorage.removeItem('user'); window.location.href='/auth'; }} style={{ padding: '8px 15px', background: '#333', color: '#white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '700', color: '#fff' }}>THOÁT</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer style={{ background: '#333', color: '#fff', padding: '50px 0', marginTop: '80px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ letterSpacing: '5px' }}>NHEINHEII</h2>
          <p style={{ opacity: 0.6 }}>Chạm vào vẻ đẹp đích thực cùng bà chủ Nhi</p>
        </div>
      </footer>
    </div>
  );
}