import { useNavigate } from 'react-router-dom';



export default function Navbar({ user, setUser }) {

  const navigate = useNavigate();

  return (

    <nav style={{ background: '#fff0f5', padding: '20px 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #ffe4e1' }}>

      <h2 onClick={() => navigate('/')} style={{ color: '#ff1493', cursor: 'pointer', margin: 0 }}>NHEINHEII</h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>

        <span onClick={() => navigate('/')} style={{ cursor: 'pointer', fontWeight: 'bold' }}>CỬA HÀNG</span>

        {user?.role === 'admin' && <span onClick={() => navigate('/admin')} style={{ cursor: 'pointer', fontWeight: 'bold', color: 'red' }}>QUẢN TRỊ</span>}

        {user ? (

          <div>

            <span>Chào, <b>{user.name}</b></span>

            <button onClick={() => { localStorage.removeItem('user'); setUser(null); navigate('/'); }} style={{marginLeft: '10px'}}>Thoát</button>

          </div>

        ) : <button onClick={() => navigate('/auth')}>Đăng nhập</button>}

      </div>

    </nav>

  );

}