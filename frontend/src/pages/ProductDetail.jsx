import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    axios.get(`http://127.0.0.1:5000/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.log("Lỗi tải sản phẩm:", err));
  }, [id]);

  const handleAction = (isBuyNow) => {
    if (!user || !user.name) {
      alert("Vui lòng đăng nhập để mua sắm nha nàng!");
      navigate('/login');
      return;
    }

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item._id === product._id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));

    if (isBuyNow) {
      navigate('/checkout');
    } else {
      alert(`Đã thêm ${quantity} "${product.name}" vào giỏ hàng thành công!`);
      window.dispatchEvent(new Event('storage')); 
    }
  };

  if (!product) return <div style={loadingStyle}>Đang tải thông tin sản phẩm...</div>;

  const originalPrice = Math.round(product.price * 1.4); 

  return (
    <div style={pageWrapper}>
      
      {/* Các icon trang trí bay bổng xung quanh nền */}
      <div style={decor1}>🌸</div>
      <div style={decor2}>✨</div>
      <div style={decor3}>🌸</div>
      <div style={decor4}>✨</div>

      {/* Thanh điều hướng */}
      <div style={breadcrumbContainer}>
        <span style={backBtn} onClick={() => navigate(-1)}>❮ Quay lại cửa hàng</span>
      </div>

      {/* KHUNG CHI TIẾT SẢN PHẨM */}
      <div style={detailCard}>
        
        {/* Cột trái: Hình ảnh */}
        <div style={imageSection}>
          <div style={saleBadge}>GIẢM 30%</div>
          <img src={product.imageUrl} alt={product.name} style={productImg} />
        </div>

        {/* Cột phải: Thông tin */}
        <div style={infoSection}>
          
          {/* Tags */}
          <div style={tagRow}>
            <span style={authTag}>CHÍNH HÃNG 100%</span>
            <span style={categoryTag}>{product.category || 'Mỹ Phẩm Cao Cấp'}</span>
          </div>
          
          {/* Tên sản phẩm */}
          <h1 style={productTitle}>{product.name}</h1>
          
          {/* Giá */}
          <div style={priceContainer}>
            <span style={currentPrice}>{product.price?.toLocaleString()} ₫</span>
            <span style={oldPrice}>{originalPrice.toLocaleString()} ₫</span>
            <span style={saveTag}>Tiết kiệm {(originalPrice - product.price).toLocaleString()} ₫</span>
          </div>

          <div style={divider}></div>

          {/* Mô tả ngắn */}
          <p style={descriptionText}>
            {product.description || "Sản phẩm cao cấp giúp nâng niu và chăm sóc làn da rạng rỡ của bạn mỗi ngày. Thẩm thấu nhanh, an toàn và lành tính cho mọi loại da."}
          </p>

          {/* Chọn số lượng */}
          <div style={quantityRow}>
            <span style={quantityLabel}>Số lượng:</span>
            <div style={quantityBox}>
              <button style={qtyBtn} onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <span style={qtyValue}>{quantity}</span>
              <button style={qtyBtn} onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
          </div>

          {/* Nút hành động */}
          <div style={buttonGroup}>
            <button style={btnAddToCart} onClick={() => handleAction(false)}>
              THÊM VÀO GIỎ HÀNG
            </button>
            <button style={btnBuyNow} onClick={() => handleAction(true)}>
              MUA NGAY
            </button>
          </div>
          
          {/* Chính sách chuyên nghiệp */}
          <div style={policyBox}>
            <div style={policyItem}><span style={policyIcon}>✓</span> Đổi trả miễn phí trong 7 ngày</div>
            <div style={policyItem}><span style={policyIcon}>✓</span> Giao hàng hỏa tốc nội thành</div>
            <div style={policyItem}><span style={policyIcon}>✓</span> Kiểm tra hàng trước khi thanh toán</div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- CSS STYLE ĐÃ ĐƯỢC CHỈNH LẠI CHUYÊN NGHIỆP HƠN ---
const pageWrapper = { 
  background: 'linear-gradient(135deg, #fff0f5 0%, #ffe4e8 50%, #fff5f7 100%)', 
  minHeight: '100vh', padding: '30px 20px 80px', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  position: 'relative', overflow: 'hidden'
};

const decor1 = { position: 'absolute', top: '5%', left: '5%', fontSize: '45px', opacity: 0.15, transform: 'rotate(-15deg)' };
const decor2 = { position: 'absolute', top: '15%', right: '8%', fontSize: '35px', opacity: 0.2, transform: 'rotate(20deg)' };
const decor3 = { position: 'absolute', bottom: '10%', left: '10%', fontSize: '50px', opacity: 0.15, transform: 'rotate(-10deg)' };
const decor4 = { position: 'absolute', bottom: '20%', right: '5%', fontSize: '40px', opacity: 0.2 };

const breadcrumbContainer = { maxWidth: '1100px', margin: '0 auto 20px', position: 'relative', zIndex: 2 };
const backBtn = { color: '#d81b60', fontWeight: '700', fontSize: '14px', cursor: 'pointer', background: 'rgba(255, 255, 255, 0.6)', padding: '8px 15px', borderRadius: '20px', border: '1px solid #ffb3c6', boxShadow: '0 4px 10px rgba(255, 182, 193, 0.2)' };

const detailCard = { maxWidth: '1100px', margin: '0 auto', background: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(10px)', border: '2px solid #fff', borderRadius: '40px', padding: '40px', display: 'flex', gap: '40px', boxShadow: '0 15px 50px rgba(255, 77, 148, 0.15)', flexWrap: 'wrap', position: 'relative', zIndex: 2 };

const imageSection = { flex: '1', minWidth: '350px', background: 'linear-gradient(180deg, #ffffff 0%, #fff0f3 100%)', borderRadius: '30px', padding: '25px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', border: '1px dashed #ffb3c6' };
const saleBadge = { position: 'absolute', top: '20px', left: '-10px', background: 'linear-gradient(90deg, #ff0844 0%, #ffb199 100%)', color: '#fff', padding: '8px 18px', borderRadius: '0 20px 20px 0', fontWeight: '800', fontSize: '13px', zIndex: 10, boxShadow: '2px 4px 12px rgba(255, 8, 68, 0.3)', letterSpacing: '1px' };
const productImg = { width: '100%', maxHeight: '420px', objectFit: 'contain', mixBlendMode: 'multiply', filter: 'drop-shadow(0 15px 15px rgba(216, 27, 96, 0.1))' }; 

const infoSection = { flex: '1.3', minWidth: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' };
const tagRow = { display: 'flex', gap: '10px', marginBottom: '15px' };
const authTag = { background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: '#fff', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '800', letterSpacing: '0.5px', boxShadow: '0 3px 8px rgba(245, 87, 108, 0.3)' };
const categoryTag = { background: '#fff', color: '#d81b60', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '800', border: '1px solid #ff80ab' };

const productTitle = { fontSize: '28px', fontWeight: '900', lineHeight: '1.4', marginBottom: '15px', color: '#880e4f' };

const priceContainer = { display: 'flex', alignItems: 'baseline', gap: '15px', marginBottom: '20px' };
const currentPrice = { fontSize: '34px', fontWeight: '900', color: '#e91e63' };
const oldPrice = { fontSize: '18px', textDecoration: 'line-through', color: '#ffb3c6', fontWeight: '700' };
const saveTag = { fontSize: '13px', color: '#fff', fontWeight: '700', background: '#ff80ab', padding: '5px 12px', borderRadius: '15px' };

const divider = { width: '100%', height: '2px', background: 'linear-gradient(90deg, transparent, #ffe4e8, transparent)', marginBottom: '20px' };

const descriptionText = { fontSize: '16px', color: '#555', lineHeight: '1.7', marginBottom: '30px' };

const quantityRow = { display: 'flex', alignItems: 'center', marginBottom: '25px', gap: '20px' };
const quantityLabel = { fontWeight: '700', color: '#d81b60', fontSize: '16px' };
const quantityBox = { display: 'flex', alignItems: 'center', background: '#fff0f3', border: '2px solid #ffb3c6', borderRadius: '30px', padding: '4px 8px' };
const qtyBtn = { background: '#fff', border: 'none', width: '32px', height: '32px', borderRadius: '50%', fontSize: '20px', color: '#e91e63', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 5px rgba(233, 30, 99, 0.15)' };
const qtyValue = { width: '45px', textAlign: 'center', fontWeight: '900', fontSize: '18px', color: '#880e4f' };

const buttonGroup = { display: 'flex', gap: '20px', marginBottom: '30px' };
const btnAddToCart = { flex: 1, background: '#fff', color: '#e91e63', border: '2px dashed #ff4d94', padding: '15px', borderRadius: '16px', fontSize: '15px', fontWeight: '800', cursor: 'pointer', transition: '0.3s' };
const btnBuyNow = { flex: 1, background: 'linear-gradient(45deg, #ff0844 0%, #ffb199 100%)', color: '#fff', border: 'none', padding: '15px', borderRadius: '16px', fontSize: '15px', fontWeight: '800', cursor: 'pointer', boxShadow: '0 8px 20px rgba(255, 8, 68, 0.25)', transition: '0.3s' };

const policyBox = { background: 'linear-gradient(180deg, #fff 0%, #fff5f7 100%)', padding: '20px', borderRadius: '20px', display: 'flex', flexDirection: 'column', gap: '12px', border: '2px dashed #ffb3c6' };
const policyItem = { display: 'flex', alignItems: 'center', gap: '12px', color: '#555', fontSize: '15px', fontWeight: '500' };
const policyIcon = { fontSize: '16px', color: '#ff4d94', fontWeight: '900' };

const loadingStyle = { textAlign: 'center', marginTop: '100px', fontSize: '20px', color: '#e91e63', fontWeight: 'bold' };