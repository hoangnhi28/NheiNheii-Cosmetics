import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

// 🔴 LƯU Ý QUAN TRỌNG: Phải có chữ "export default function" viết liền nhau như thế này
export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', password: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/auth/login', form);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      if (res.data.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
      window.location.reload();
    } catch (err) {
      alert("Sai tài khoản hoặc mật khẩu! Vui lòng kiểm tra lại.");
    }
  };

  return (
    <div style={containerStyle}>
      <div style={formBox}>
        <h1 style={{ color: '#880e4f', textAlign: 'center', marginBottom: '30px' }}>ĐĂNG NHẬP</h1>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input 
            style={inS} 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})} 
            placeholder="Tên đăng nhập" 
            required 
          />
          <input 
            style={inS} 
            type="password" 
            value={form.password} 
            onChange={e => setForm({...form, password: e.target.value})} 
            placeholder="Mật khẩu" 
            required 
          />
          <button type="submit" style={btnPink}>VÀO HỆ THỐNG</button>
        </form>
        
        <div style={{ marginTop: '25px', textAlign: 'center', fontSize: '15px' }}>
          <p style={{ marginBottom: '15px' }}>
            Chưa có tài khoản? <Link to="/register" style={{ color: '#ff4d94', fontWeight: 'bold', textDecoration: 'none' }}>Đăng ký ngay</Link>
          </p>
          <p>
            <Link to="/" style={{ color: '#880e4f', textDecoration: 'none', fontWeight: 'bold' }}>
              ← Quay lại cửa hàng (Xem không cần tài khoản)
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

// --- CSS STYLES ---
const containerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#fff5f7' };
const formBox = { background: '#fff', padding: '50px', borderRadius: '25px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', width: '400px' };
const inS = { width: '100%', padding: '15px', borderRadius: '12px', border: '1px solid #f8bbd0', outline: 'none', background: '#fff9fa', boxSizing: 'border-box' };
const btnPink = { width: '100%', background: 'linear-gradient(135deg, #ff4d94, #d81b60)', color: '#fff', border: 'none', padding: '15px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' };