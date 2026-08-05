import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        {/* Cột 1: Thông tin thương hiệu */}
        <div style={colStyle}>
          <h3 style={{ color: '#ff4d94' }}>NHEINHEII COSMETICS</h3>
          <p style={{ opacity: 0.8 }}>Thiên đường mỹ phẩm chính hãng dành cho phái đẹp. Nâng niu vẻ đẹp tự nhiên cùng nàng mỗi ngày.</p>
        </div>

        {/* Cột 2: Liên hệ & Kết nối */}
        <div style={colStyle}>
          <h4>KẾT NỐI VỚI CHÚNG TÔI</h4>
          <div style={emailBox}>
            <input type="email" placeholder="Email của bạn..." style={inputStyle} />
            <span style={{ cursor: 'pointer' }}>→</span>
          </div>
          <div style={socialIcons}>
            <span>f</span> <span>IG</span> <span>TT</span> <span>Zalo</span>
          </div>
        </div>

        {/* Cột 3: Thanh toán & Chứng nhận */}
        <div style={colStyle}>
          <h4>PHƯƠNG THỨC THANH TOÁN</h4>
          <div style={paymentIcons}>
            <div style={iconBox}>MoMo</div>
            <div style={iconBox}>VNPAY</div>
            <div style={iconBox}>ShopeePay</div>
          </div>
          <div style={{ marginTop: '15px' }}>
            <div style={badgeBox}>✓ ĐÃ THÔNG BÁO BỘ CÔNG THƯƠNG</div>
          </div>
        </div>

        {/* Cột 4: Links nhanh */}
        <div style={colStyle}>
          <h4>LIÊN HỆ</h4>
          <p>📍 Gia Lai, Việt Nam</p>
          <p>📞 Hotline: 0123.456.789</p>
          <h4 style={{ marginTop: '15px' }}>HỆ THỐNG CỬA HÀNG</h4>
        </div>
      </div>

      <div style={copyrightStyle}>
        © 2026 NHEINHEII. All rights reserved.
      </div>
    </footer>
  );
}

// --- CSS STYLE ---
const footerStyle = { background: '#222', color: 'white', padding: '60px 20px 20px', marginTop: '50px' };
const containerStyle = { maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' };
const colStyle = { textAlign: 'left' };

const emailBox = { display: 'flex', alignItems: 'center', borderBottom: '1px solid #555', paddingBottom: '5px', marginTop: '10px' };
const inputStyle = { background: 'transparent', border: 'none', color: 'white', outline: 'none', flex: 1 };

const socialIcons = { display: 'flex', gap: '15px', marginTop: '15px', fontSize: '18px' };
const paymentIcons = { display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' };
const iconBox = { background: '#fff', color: '#333', padding: '5px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' };
const badgeBox = { background: '#0055a5', padding: '8px', fontSize: '11px', borderRadius: '5px', display: 'inline-block' };

const copyrightStyle = { borderTop: '1px solid #444', marginTop: '40px', paddingTop: '20px', textAlign: 'center', fontSize: '14px', opacity: 0.6 };