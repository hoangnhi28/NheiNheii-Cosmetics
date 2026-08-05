import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AuthPage({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', phone: '', address: '', password: '' });
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      // ĐĂNG NHẬP gửi đến /login, ĐĂNG KÝ gửi đến /register
      const path = isLogin ? 'login' : 'register';
      const res = await axios.post(`http://127.0.0.1:5000/api/auth/${path}`, form);
      
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      
      // Nếu là Admin thì vào trang quản trị, User thì về trang chủ
      if (res.data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/'); // Cho User vào trang chủ xem hàng
      }
    } catch (e) {
      alert(e.response?.data?.message || "Sai tên hoặc mật khẩu rồi bà chủ ơi!");
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#fff0f5' }}>
      <form onSubmit={handle} style={{ background: '#fff', padding: '40px', borderRadius: '25px', boxShadow: '0 10px 30px rgba(255, 20, 147, 0.2)', width: '380px', border: '2px solid #ffb6c1' }}>
        <h2 style={{ color: '#c71585', textAlign: 'center', marginBottom: '30px', fontWeight: '900' }}>
          {isLogin ? 'VÀO SHOP NHEINHEII' : 'TẠO TÀI KHOẢN MỚI'}
        </h2>
        
        <input placeholder="Tên đăng nhập" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required style={{ width: '100%', padding: '15px', borderRadius: '12px', border: '2px solid #ffc0cb', marginBottom: '15px', boxSizing: 'border-box' }} />
        
        {/* Chỉ hiện SĐT và Địa chỉ khi Đăng ký */}
        {!isLogin && (
          <>
            <input placeholder="Số điện thoại" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required style={{ width: '100%', padding: '15px', borderRadius: '12px', border: '2px solid #ffc0cb', marginBottom: '15px', boxSizing: 'border-box' }} />
            <input placeholder="Địa chỉ ship hàng" value={form.address} onChange={e => setForm({...form, address: e.target.value})} required style={{ width: '100%', padding: '15px', borderRadius: '12px', border: '2px solid #ffc0cb', marginBottom: '15px', boxSizing: 'border-box' }} />
          </>
        )}
        
        <input type="password" placeholder="Mật khẩu" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required style={{ width: '100%', padding: '15px', borderRadius: '12px', border: '2px solid #ffc0cb', marginBottom: '20px', boxSizing: 'border-box' }} />
        
        <button type="submit" style={{ width: '100%', padding: '18px', background: '#ff1493', color: 'white', border: 'none', borderRadius: '15px', fontWeight: '900', fontSize: '18px', cursor: 'pointer' }}>
          {isLogin ? 'ĐĂNG NHẬP NGAY' : 'ĐĂNG KÝ TÀI KHOẢN'}
        </button>
        
        <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: 'pointer', color: '#ff1493', marginTop: '20px', textAlign: 'center', fontWeight: '700' }}>
          {isLogin ? 'Bà chủ chưa có tài khoản? Đăng ký tại đây' : 'Đã có tài khoản? Đăng nhập ngay'}
        </p>
      </form>
    </div>
  );
}