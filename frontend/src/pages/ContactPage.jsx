import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ContactPage() {
  const navigate = useNavigate(); 
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Cảm ơn nàng! Tin nhắn đã được gửi đến NHEINHEII.');
  };

  return (
    // Đã bỏ padding ở khung ngoài cùng để thanh breadcrumb tràn viền
    <div style={{ background: '#fff', minHeight: '100vh', paddingBottom: '60px', fontFamily: "'Segoe UI', sans-serif" }}>
      
      {/* THANH ĐIỀU HƯỚNG BREADCRUMB (Tràn viền, nền hồng sữa) */}
      <div style={breadcrumbWrapper}>
        <span style={breadcrumbLink} onClick={() => navigate('/')}>Trang chủ</span>
        <span style={breadcrumbDivider}>/</span>
        <span style={breadcrumbActive}>Liên hệ</span>
      </div>

      {/* KHUNG NỘI DUNG CHÍNH (Được canh giữa và có giới hạn chiều rộng) */}
      <div style={{ maxWidth: '1000px', margin: '40px auto 0', padding: '0 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ color: '#880e4f', fontSize: '40px', fontWeight: '800' }}>Liên Hệ Với NHEINHEII</h1>
          <p style={{ color: '#666', fontSize: '18px', marginTop: '10px' }}>Nàng có câu hỏi? Đừng ngần ngại nhắn cho chúng mình nhé!</p>
        </div>

        <div style={{ display: 'flex', gap: '50px', flexWrap: 'wrap' }}>
          
          {/* CỘT 1: THÔNG TIN LIÊN HỆ */}
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h2 style={{ color: '#880e4f', fontSize: '24px', marginBottom: '20px' }}>Thông tin cửa hàng</h2>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontWeight: 'bold', margin: '0 0 5px' }}>📍 Địa chỉ:</p>
              <p style={{ color: '#555', margin: 0 }}>Gia Lai, Việt Nam</p>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontWeight: 'bold', margin: '0 0 5px' }}>📞 Hotline:</p>
              <p style={{ color: '#555', margin: 0 }}>0123 456 789</p>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontWeight: 'bold', margin: '0 0 5px' }}>📧 Email:</p>
              <p style={{ color: '#555', margin: 0 }}>hello@nheinheii.com</p>
            </div>
            <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80" style={{ width: '100%', borderRadius: '15px', marginTop: '20px' }} alt="Contact Decor" />
          </div>

          {/* CỘT 2: FORM LIÊN HỆ */}
          <div style={{ flex: '1', minWidth: '300px', background: '#fff0f2', padding: '40px', borderRadius: '20px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input 
                type="text" placeholder="Tên của nàng" required 
                style={{ padding: '15px', borderRadius: '10px', border: '1px solid #ffb3c6' }}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="email" placeholder="Email của nàng" required 
                style={{ padding: '15px', borderRadius: '10px', border: '1px solid #ffb3c6' }}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              <textarea 
                placeholder="Nàng muốn nhắn nhủ điều gì?" rows="5" required
                style={{ padding: '15px', borderRadius: '10px', border: '1px solid #ffb3c6' }}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
              <button 
                type="submit" 
                style={{ background: '#880e4f', color: '#fff', padding: '15px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}
              >
                Gửi tin nhắn ngay
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- CSS CHO THANH ĐIỀU HƯỚNG ---
const breadcrumbWrapper = {
  background: '#fff9fa', 
  padding: '16px 40px', // Canh lề 40px khớp chính xác với lề của Header
  fontSize: '15px',
  borderBottom: '1px solid #ffe4e8', 
  display: 'flex',
  alignItems: 'center'
};
const breadcrumbLink = { color: '#ff4d94', cursor: 'pointer', transition: 'color 0.2s' };
const breadcrumbDivider = { margin: '0 12px', color: '#ffb3c6' };
const breadcrumbActive = { color: '#880e4f', fontWeight: 'bold' };