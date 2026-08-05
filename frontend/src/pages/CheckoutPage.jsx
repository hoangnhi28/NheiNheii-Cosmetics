import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// 🚀 DANH SÁCH MÃ GIẢM GIÁ (Dữ liệu chuẩn từ hình ảnh)
const AVAILABLE_COUPONS = [
  { code: '299K', percent: 10, minOrder: 299000, maxDiscount: 50000, desc: 'Giảm 10% đơn từ 299K' },
  { code: '499K', percent: 12, minOrder: 499000, maxDiscount: 80000, desc: 'Giảm 12% đơn từ 499K' },
  { code: 'NEW99', percent: 16, minOrder: 99000, maxDiscount: 150000, desc: 'Giảm 16% cho khách mới' },
  { code: 'VNLB', percent: 16, minOrder: 99000, maxDiscount: 100000, desc: 'Giảm 16% Local Brands' }
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [info, setInfo] = useState({ 
    fullName: '', 
    phone: '', 
    address: '', 
    paymentMethod: 'Thanh toán khi nhận hàng (COD)' 
  });
  
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [discountAmount, setDiscountAmount] = useState(0);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    if (savedCart.length === 0) navigate('/'); 
    setCart(savedCart);
    
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.name) {
      setInfo(prev => ({ 
        ...prev, 
        fullName: user.name,
        phone: user.phone || '',    
        address: user.address || '' 
      }));
    }
  }, [navigate]);

  const subTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const finalTotal = subTotal - discountAmount;

  const handleApplyCoupon = (coupon) => {
    if (subTotal < coupon.minOrder) {
      alert(`💕 Nàng ơi, đơn hàng cần tối thiểu ${coupon.minOrder.toLocaleString()}đ để dùng mã này nha!`);
      return;
    }
    let calculatedDiscount = (subTotal * coupon.percent) / 100;
    if (calculatedDiscount > coupon.maxDiscount) calculatedDiscount = coupon.maxDiscount;
    setDiscountAmount(calculatedDiscount);
    setSelectedCoupon(coupon);
  };

  const handleRemoveCoupon = () => {
    setDiscountAmount(0);
    setSelectedCoupon(null);
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!info.fullName || !info.phone || !info.address) return alert("Vui lòng điền đủ thông tin giao hàng nha nàng!");

    try {
      const orderData = { 
        shippingInfo: info, 
        items: cart, 
        totalAmount: finalTotal, 
        paymentMethod: info.paymentMethod 
      };
      const res = await axios.post('http://127.0.0.1:5000/api/orders', orderData);
      alert("🎉 Đặt hàng thành công! Cảm ơn bạn đã ủng hộ NHEINHEII.");
      if (res.data.user) localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.removeItem('cart');
      navigate('/order-history');
    } catch (err) {
      alert("Lỗi khi đặt hàng!");
    }
  };

  return (
    <div style={pageWrapper}>
      {/* 🌸 CÁC ICON TRANG TRÍ GIỐNG HỆT HÌNH NÀNG GỬI 🌸 */}
      <div style={decorFlowerTop}>🌸</div>
      <div style={decorHeartBottom}>💖</div>
      <div style={decorFlowerSide}>🌸</div>
      <div style={decorSparkle}>✨</div>

      <h1 style={titleStyle}>🌸 XÁC NHẬN ĐƠN HÀNG 🌸</h1>
      
      {/* VOUCHER SECTION */}
      <div style={couponSection}>
        <h3 style={sectionTitle}> MÃ GIẢM GIÁ DÀNH RIÊNG CHO BẠN</h3>
        <div style={couponGrid}>
          {AVAILABLE_COUPONS.map((cp, idx) => {
            const isSelected = selectedCoupon?.code === cp.code;
            return (
              <div key={idx} style={{...couponCard, border: isSelected ? '2px solid #ff4d94' : '1px dashed #f8bbd0'}}>
                <div style={couponHeader}>
                  <span style={couponCode}>{cp.code}</span>
                  <span style={couponBadge}>Giảm {cp.percent}%</span>
                </div>
                <p style={couponDesc}>{cp.desc}</p>
                {isSelected ? (
                  <button type="button" onClick={handleRemoveCoupon} style={btnUsed}>ĐÃ ÁP DỤNG 💕</button>
                ) : (
                  <button type="button" onClick={() => handleApplyCoupon(cp)} style={btnApply}>ÁP DỤNG</button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div style={mainLayout}>
        {/* FORM THÔNG TIN */}
        <div style={formCard}>
          <h3 style={sectionTitle}>THÔNG TIN GIAO HÀNG</h3>
          <form onSubmit={handleCheckout}>
            <div style={inputGroup}><label style={labelS}>Người nhận</label><input style={inS} value={info.fullName} onChange={e => setInfo({...info, fullName: e.target.value})} required /></div>
            <div style={inputGroup}><label style={labelS}>Số điện thoại</label><input style={inS} value={info.phone} onChange={e => setInfo({...info, phone: e.target.value})} required /></div>
            <div style={inputGroup}><label style={labelS}>Địa chỉ chi tiết</label><textarea style={{...inS, height: '80px', resize: 'none'}} value={info.address} onChange={e => setInfo({...info, address: e.target.value})} required /></div>
            <div style={inputGroup}>
              <label style={labelS}>Phương thức thanh toán</label>
              <select style={inS} value={info.paymentMethod} onChange={e => setInfo({...info, paymentMethod: e.target.value})}>
                <option value="Thanh toán khi nhận hàng (COD)">Thanh toán khi nhận hàng (COD)</option>
                <option value="Chuyển khoản Ngân hàng">Chuyển khoản Ngân hàng</option>
              </select>
            </div>
            <button type="submit" style={btnSubmit}>XÁC NHẬN ĐẶT HÀNG 💕</button>
          </form>
        </div>

        {/* CHI TIẾT HÓA ĐƠN */}
        <div style={summaryCard}>
          <h3 style={sectionTitle}>CHI TIẾT HÓA ĐƠN</h3>
          <div style={itemList}>
            {cart.map(item => (
              <div key={item._id} style={itemRow}>
                <span>{item.name} <small style={{color: '#ff4d94'}}>(x{item.quantity})</small></span>
                <span style={{fontWeight: 'bold', color: '#333'}}>{(item.price * item.quantity).toLocaleString()}đ</span>
              </div>
            ))}
          </div>
          <div style={billingSection}>
            <div style={billRow}><span>Tạm tính:</span><span>{subTotal.toLocaleString()}đ</span></div>
            {discountAmount > 0 && <div style={{...billRow, color: '#d32f2f', fontWeight: 'bold'}}><span>Giảm giá:</span><span>-{discountAmount.toLocaleString()}đ</span></div>}
            <div style={billRow}><span>Phí vận chuyển:</span><span style={{color: '#2e7d32', fontWeight: 'bold'}}>Miễn phí</span></div>
            <div style={totalRow}><span>TỔNG CỘNG:</span><span style={totalPrice}>{finalTotal.toLocaleString()}đ</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- CSS STYLES (ĐÃ THÊM NỀN HỒNG VÀ HOA TIẾT TRANG TRÍ) ---
const pageWrapper = { 
  paddingTop: '130px', 
  paddingBottom: '80px', 
  background: '#fff0f3', // Nền hồng phấn sữa đặc trưng
  minHeight: '100vh', 
  paddingLeft: '6%', 
  paddingRight: '6%', 
  fontFamily: 'sans-serif',
  position: 'relative',
  overflow: 'hidden'
};

// CSS CHO CÁC BIỂU TƯỢNG TRANG TRÍ DỌC TRANG
const decorFlowerTop = { position: 'absolute', top: '150px', left: '2%', fontSize: '40px', opacity: 0.3, color: '#ff80ab' };
const decorHeartBottom = { position: 'absolute', bottom: '100px', left: '3%', fontSize: '45px', opacity: 0.25, color: '#ffb3c6' };
const decorFlowerSide = { position: 'absolute', top: '300px', right: '2%', fontSize: '35px', opacity: 0.3, color: '#ff80ab' };
const decorSparkle = { position: 'absolute', bottom: '200px', right: '3%', fontSize: '30px', opacity: 0.3, color: '#ffd1dc' };

const titleStyle = { color: '#880e4f', textAlign: 'center', marginBottom: '40px', fontWeight: '900', fontSize: '30px' };
const mainLayout = { display: 'flex', gap: '35px', maxWidth: '1200px', margin: '0 auto', alignItems: 'flex-start' };
const sectionTitle = { color: '#880e4f', fontSize: '18px', fontWeight: 'bold', marginBottom: '20px', borderBottom: '2px solid #fce4ec', paddingBottom: '10px' };

const formCard = { flex: 1.5, background: '#fff', padding: '35px', borderRadius: '25px', boxShadow: '0 10px 30px rgba(255,182,193,0.15)', border: '1px solid #fce4ec' };
const summaryCard = { flex: 1, background: '#fff', padding: '35px', borderRadius: '25px', boxShadow: '0 10px 30px rgba(255,182,193,0.15)', position: 'sticky', top: '110px', border: '1px solid #fce4ec' };

const inputGroup = { marginBottom: '18px' };
const labelS = { display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#444', marginBottom: '8px' };
const inS = { width: '100%', padding: '13px 15px', borderRadius: '12px', border: '1px solid #f8bbd0', background: '#fffcfd', outline: 'none', fontSize: '15px' };

const couponSection = { maxWidth: '1200px', margin: '0 auto 35px', background: '#fff', padding: '30px', borderRadius: '25px', border: '1px solid #fce4ec' };
const couponGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' };
const couponCard = { background: '#fffcfd', padding: '20px', borderRadius: '20px', textAlign: 'center' };
const couponHeader = { display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' };
const couponCode = { background: '#fce4ec', color: '#880e4f', padding: '4px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' };
const couponBadge = { color: '#ff4d94', fontWeight: 'bold', fontSize: '15px' };
const couponDesc = { fontSize: '12px', color: '#666', marginBottom: '15px' };
const btnApply = { width: '100%', background: '#fff', color: '#ff4d94', border: '2px solid #ff4d94', padding: '8px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' };
const btnUsed = { width: '100%', background: '#ff4d94', color: '#fff', border: 'none', padding: '9px', borderRadius: '12px', fontWeight: 'bold' };

const itemList = { marginBottom: '20px' };
const itemRow = { display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '14px', color: '#333' };
const billingSection = { borderTop: '1px solid #fce4ec', paddingTop: '15px' };
const billRow = { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '15px', fontWeight: '500', color: '#555' };
const totalRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', paddingTop: '15px', borderTop: '2px dashed #ff4d94' };
const totalPrice = { fontSize: '26px', color: '#ff4d94', fontWeight: '900' };
const btnSubmit = { width: '100%', background: 'linear-gradient(135deg, #ff4d94, #d81b60)', color: '#fff', border: 'none', padding: '16px', borderRadius: '15px', fontWeight: 'bold', fontSize: '17px', cursor: 'pointer', marginTop: '10px' };