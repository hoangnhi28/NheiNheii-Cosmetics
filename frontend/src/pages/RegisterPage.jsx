import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', password: '', confirmPassword: '' });

  const handleRegister = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      return alert("Mật khẩu xác nhận không khớp!");
    }
    
    try {
      // Giả định bạn có API đăng ký (cần thêm vào server.js nếu chưa có)
      await axios.post('http://127.0.0.1:5000/api/auth/register', { name: form.name, password: form.password });
      alert("Đăng ký thành công! Vui lòng đăng nhập.");
      navigate('/login');
    } catch (err) {
      alert("Tên đăng nhập đã tồn tại hoặc có lỗi xảy ra!");
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#fff5f7' }}>
      <div style={{ background: '#fff', padding: '50px', borderRadius: '25px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', width: '400px' }}>
        <h1 style={{ color: '#880e4f', textAlign: 'center', marginBottom: '30px' }}>TẠO TÀI KHOẢN</h1>
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input style={inS} value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Tên đăng nhập" required />
          <input style={inS} type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="Mật khẩu" required />
          <input style={inS} type="password" value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} placeholder="Xác nhận mật khẩu" required />
          <button type="submit" style={btnPink}>ĐĂNG KÝ NGAY</button>
        </form>
        
        <div style={{ marginTop: '25px', textAlign: 'center', fontSize: '15px' }}>
          <p>Đã có tài khoản? <Link to="/login" style={{ color: '#ff4d94', fontWeight: 'bold', textDecoration: 'none' }}>Đăng nhập</Link></p>
        </div>
      </div>
    </div>
  );
}

const inS = { width: '100%', padding: '15px', borderRadius: '12px', border: '1px solid #f8bbd0', outline: 'none', background: '#fff9fa', boxSizing: 'border-box' };
const btnPink = { width: '100%', background: 'linear-gradient(135deg, #ff4d94, #d81b60)', color: '#fff', border: 'none', padding: '15px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' };