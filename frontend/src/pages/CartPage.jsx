import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // Tải dữ liệu giỏ hàng từ localStorage khi mở trang
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(savedCart);
  }, []);

  // Hàm cập nhật số lượng sản phẩm (+ hoặc -)
  const handleQuantityChange = (id, delta) => {
    const updatedCart = cart.map(item => {
      if (item._id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    });
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    // Kích hoạt sự kiện để đồng bộ số lượng lên Header nếu cần
    window.dispatchEvent(new Event('storage'));
  };

  // Hàm xóa sản phẩm khỏi giỏ hàng
  const handleRemoveItem = (id) => {
    const updatedCart = cart.filter(item => item._id !== id);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('storage'));
  };

  // Tính tổng tiền của toàn bộ giỏ hàng
  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={pageWrapper}>
      {/* Các icon hoa và trái tim trôi nổi giúp lấp đầy khoảng trống ở hai rìa màn hình */}
      <div style={decorFlower1}>🌸</div>
      <div style={decorHeart1}>💖</div>
      <div style={decorFlower2}>🌸</div>
      <div style={decorHeart2}>✨</div>

      <h1 style={titleStyle}>🛒 GIỎ HÀNG CỦA BẠN</h1>

      {cart.length === 0 ? (
        <div style={emptyContainer}>
          <p style={{ fontSize: '18px', color: '#555', marginBottom: '20px' }}>Giỏ hàng đang trống hơ trống hoác rồi nàng ơi... 💕</p>
          <button onClick={() => navigate('/')} style={btnBackToShop}>QUAY LẠI CỬA HÀNG MUA SẮM</button>
        </div>
      ) : (
        <div style={mainLayout}>
          
          {/* VÙNG 1: DANH SÁCH CÁC SẢN PHẨM TRONG GIỎ */}
          <div style={cartListContainer}>
            {cart.map(item => (
              <div key={item._id} style={productCard}>
                {/* Ảnh sản phẩm được bo góc xinh xắn */}
                <img src={item.imageUrl} alt={item.name} style={productImg} />
                
                {/* Thông tin chữ đen rõ nét */}
                <div style={productInfo}>
                  <h3 style={productName}>{item.name}</h3>
                  <p style={productPrice}>{item.price?.toLocaleString()}đ</p>
                </div>
                
                {/* Bộ tăng giảm số lượng kẹo ngọt */}
                <div style={qtyWrapper}>
                  <button style={qtyBtn} onClick={() => handleQuantityChange(item._id, -1)}>-</button>
                  <span style={qtyValue}>{item.quantity}</span>
                  <button style={qtyBtn} onClick={() => handleQuantityChange(item._id, 1)}>+</button>
                </div>
                
                {/* Nút xóa màu đỏ mềm mại */}
                <button style={btnDelete} onClick={() => handleRemoveItem(item._id)}>XÓA</button>
              </div>
            ))}
          </div>

          {/* VÙNG 2: BẢNG TỔNG CỘNG HÓA ĐƠN ĐIỂM NHẤN */}
          <div style={summaryCard}>
            <h3 style={summaryTitle}>TỔNG CỘNG</h3>
            <div style={summaryRow}>
              <span style={{ color: '#555', fontWeight: '500' }}>Thành tiền:</span>
              <span style={totalPriceText}>{totalAmount.toLocaleString()}đ</span>
            </div>
            <p style={shipNotice}>✨ Đơn hàng của nàng đã đủ điều kiện nhận <b>MIỄN PHÍ VẬN CHUYỂN</b> toàn quốc!</p>
            
            {/* Nút thanh toán thanh lịch, đã bỏ icon tên lửa */}
            <button onClick={() => navigate('/checkout')} style={btnCheckout}>
              TIẾN HÀNH THANH TOÁN 🛍️
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

// --- HỆ THỐNG CSS STYLE (Tone hồng dâu sữa ngọt ngào, tương phẩn chữ đen sắc nét) ---
const pageWrapper = { 
  paddingTop: '130px', 
  paddingBottom: '80px', 
  background: '#fff0f2', // Đổi nền sang hồng phấn sữa ấm áp dẹp bỏ màu trắng trống trải
  minHeight: '100vh', 
  paddingLeft: '6%', 
  paddingRight: '6%', 
  fontFamily: 'sans-serif',
  position: 'relative',
  overflow: 'hidden'
};

// CSS các icon bay bổng trang trí xung quanh rìa trang
const decorFlower1 = { position: 'absolute', top: '160px', left: '3%', fontSize: '35px', opacity: 0.25, color: '#ff80ab' };
const decorHeart1 = { position: 'absolute', bottom: '200px', left: '2%', fontSize: '40px', opacity: 0.2, color: '#ffb3c6' };
const decorFlower2 = { position: 'absolute', top: '250px', right: '2%', fontSize: '30px', opacity: 0.25, color: '#ff80ab' };
const decorHeart2 = { position: 'absolute', bottom: '120px', right: '4%', fontSize: '45px', opacity: 0.2, color: '#ffd1dc' };

const titleStyle = { color: '#dc2c8a', textAlign: 'center', marginBottom: '40px', fontWeight: '900', fontSize: '30px', letterSpacing: '0.5px' };
const mainLayout = { display: 'flex', gap: '35px', maxWidth: '1200px', margin: '0 auto', alignItems: 'flex-start' };

// Cột danh sách sản phẩm
const cartListContainer = { flex: 1.7, display: 'flex', flexDirection: 'column', gap: '20px' };

const productCard = { 
  background: '#fff', 
  padding: '20px', 
  borderRadius: '25px', 
  display: 'flex', 
  alignItems: 'center', 
  boxShadow: '0 10px 25px rgba(255, 182, 193, 0.15)', // Bóng đổ hồng nhẹ mờ ảo
  border: '1px solid #ffe4e8',
  gap: '20px'
};

const productImg = { width: '90px', height: '90px', objectFit: 'contain', borderRadius: '15px', background: '#fff9fa', border: '1px solid #ffe4e8', padding: '5px' };
const productInfo = { flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' };

// Chữ tên sản phẩm đen xám đậm cực nét, dễ đọc không bị lóa
const productName = { fontSize: '15px', color: '#222', margin: 0, fontWeight: 'bold', lineHeight: '1.5' };
const productPrice = { fontSize: '16px', color: '#ff4d94', margin: 0, fontWeight: '900' };

// Cụm tăng giảm số lượng xinh xắn
const qtyWrapper = { display: 'flex', alignItems: 'center', border: '1px solid #f8bbd0', borderRadius: '12px', background: '#fff9fa', overflow: 'hidden' };
const qtyBtn = { background: 'none', border: 'none', width: '36px', height: '36px', fontSize: '16px', cursor: 'pointer', color: '#ea238d', fontWeight: 'bold' };
const qtyValue = { width: '35px', textAlign: 'center', fontSize: '14px', fontWeight: 'bold', color: '#333' };

// Nút xóa thiết kế tinh tế mềm mại hơn
const btnDelete = { background: '#fff5f6', color: '#d32f2f', border: '1px solid #ffccd5', padding: '8px 16px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', fontSize: '13px', transition: '0.2s' };

// Cột tổng kết hóa đơn bên phải
const summaryCard = { 
  flex: 1, 
  background: '#fff', 
  padding: '35px', 
  borderRadius: '25px', 
  boxShadow: '0 12px 30px rgba(136, 14, 79, 0.06)', 
  position: 'sticky', 
  top: '120px', 
  border: '1px solid #ffe4e8' 
};

const summaryTitle = { color: '#d2197c', fontSize: '18px', fontWeight: 'bold', margin: '0 0 20px 0', borderBottom: '2px solid #fce4ec', paddingBottom: '10px', textAlign: 'center' };
const summaryRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' };
const totalPriceText = { fontSize: '24px', color: '#ff4d94', fontWeight: '900' };
const shipNotice = { fontSize: '13px', color: '#c2185b', lineHeight: '1.5', background: '#fff5f6', padding: '12px', borderRadius: '12px', border: '1px dashed #ffd1dc', margin: '20px 0' };

// Nút thanh toán hồng hotpink mượt mà
const btnCheckout = { 
  width: '100%', 
  background: 'linear-gradient(135deg, #ff80ab, #ff4d94)', 
  color: '#fff', 
  border: 'none', 
  padding: '15px', 
  borderRadius: '15px', 
  fontWeight: 'bold', 
  fontSize: '15px', 
  cursor: 'pointer', 
  boxShadow: '0 6px 20px rgba(255, 77, 148, 0.25)',
  letterSpacing: '0.5px'
};

// Container khi giỏ hàng trống
const emptyContainer = { textAlign: 'center', background: '#fff', padding: '50px', borderRadius: '30px', boxShadow: '0 10px 25px rgba(0,0,0,0.02)', maxWidth: '600px', margin: '40px auto', border: '1px solid #ffe4e8' };
const btnBackToShop = { background: '#e61d88', color: '#fff', border: 'none', padding: '12px 25px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' };