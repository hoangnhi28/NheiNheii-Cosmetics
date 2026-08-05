import { useState, useEffect } from 'react';
import axios from 'axios';

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Hàm tải danh sách đơn hàng của riêng cơ sở dữ liệu user này
  const loadOrders = () => {
    if (user.name) {
      axios.get(`http://127.0.0.1:5000/api/orders/user/${user.name}`)
        .then(res => setOrders(res.data))
        .catch(err => console.log("Lỗi tải đơn hàng:", err));
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // 🌸 Hàm xử lý bấm nút Hủy Đơn ngay lập tức dưới DB
  const handleCancelOrder = (id) => {
    if (window.confirm("Nàng có chắc chắn muốn hủy đơn hàng này không dữ chưa? 💕")) {
      axios.put(`http://127.0.0.1:5000/api/orders/${id}/cancel`)
        .then(() => {
          alert("🌸 Đã hủy đơn hàng thành công rồi nàng nhé!");
          loadOrders(); // Tải lại danh sách mới để cập nhật trạng thái liền
        })
        .catch(err => alert("Có lỗi xảy ra khi hủy đơn!"));
    }
  };

  return (
    <div style={pageWrapper}>
      {/* Các icon trái tim và hoa lấp đầy khoảng trống ở rìa màn hình */}
      <div style={decorFlower1}>🌸</div>
      <div style={decorHeart1}>💖</div>
      <div style={decorFlower2}>✨</div>
      <div style={decorHeart2}>🌸</div>

      <h1 style={titleStyle}>🛍️ LỊCH SỬ MUA HÀNG</h1>

      <div style={containerWrapper}>
        {orders.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', padding: '40px', fontSize: '16px' }}>
            Nàng chưa có đơn hàng nào ở NHEINHEII hết nè. Ra trang chủ sắm sửa thôi nào! 💕
          </p>
        ) : (
          <div style={tableResponsive}>
            <table style={tableS}>
              <thead style={theadS}>
                <tr>
                  <th style={{ ...thS, width: '12%' }}>MÃ ĐƠN</th>
                  <th style={{ ...thS, width: '50%', textAlign: 'left' }}>SẢN PHẨM ĐÃ MUA</th>
                  <th style={{ ...thS, width: '18%' }}>TỔNG TIỀN</th>
                  <th style={{ ...thS, width: '20%' }}>TRẠNG THÁI</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => {
                  // Lấy 6 ký tự cuối của ID làm mã hiển thị cho ngắn gọn đẹp đẽ giống hình của nàng
                  const shortId = o._id ? `#${o._id.substring(o._id.length - 6).toUpperCase()}` : '#NODATA';
                  const isCancelled = o.status === 'Đã hủy';

                  return (
                    <tr key={o._id} style={trS}>
                      
                      {/* 1. Cột mã đơn hàng - Màu đỏ rượu đậm nét rõ ràng */}
                      <td style={{ ...tdS, fontWeight: 'bold', color: '#880e4f' }}>
                        {shortId}
                      </td>
                      
                      {/* 2. Cột danh sách sản phẩm - Chữ đen xám đậm nét cực kỳ dễ đọc */}
                      <td style={{ ...tdS, textAlign: 'left', lineHeight: '1.6' }}>
                        {o.items?.map((item, idx) => (
                          <div key={idx} style={productItemRow}>
                            <span style={bulletPoint}>🌸</span>
                            <span style={productNameText}>
                              {item.name} <b style={{ color: '#ff4d94' }}>(x{item.quantity})</b>
                            </span>
                          </div>
                        ))}
                      </td>
                      
                      {/* 3. Cột tổng số tiền - Hồng hotpink đậm nổi bật làm điểm nhấn */}
                      <td style={{ ...tdS, fontWeight: '900', color: '#ff4d94', fontSize: '16px' }}>
                        {o.totalAmount?.toLocaleString()}đ
                      </td>
                      
                      {/* 4. Cột Thao tác/Trạng thái tinh tế, bốc tách rõ ràng */}
                      <td style={tdS}>
                        {isCancelled ? (
                          <span style={badgeCancelled}>❌ ĐÃ HỦY</span>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                            <span style={badgeActive}>📦 ĐÃ ĐẶT HÀNG</span>
                            <button 
                              onClick={() => handleCancelOrder(o._id)} 
                              style={btnCancel}
                              title="Bấm để hủy đơn hàng này"
                            >
                              HỦY ĐƠN
                            </button>
                          </div>
                        )}
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// --- HỆ THỐNG CSS STYLES (Tone hồng ngọt ngào kẹo sữa, tối ưu tương phản chữ rõ nét) ---
const pageWrapper = { 
  paddingTop: '130px', 
  paddingBottom: '80px', 
  background: '#fff0f2', // Nền hồng phấn dịu nhẹ tràn màn hình chống trống trải
  minHeight: '100vh', 
  paddingLeft: '6%', 
  paddingRight: '6%', 
  fontFamily: 'sans-serif',
  position: 'relative',
  overflow: 'hidden'
};

// CSS các bông hoa, trái tim trôi nổi lấp khoảng trống vô cực
const decorFlower1 = { position: 'absolute', top: '150px', left: '2%', fontSize: '35px', opacity: 0.25, color: '#ff80ab' };
const decorHeart1 = { position: 'absolute', bottom: '180px', left: '3%', fontSize: '40px', opacity: 0.2, color: '#ffb3c6' };
const decorFlower2 = { position: 'absolute', top: '220px', right: '3%', fontSize: '30px', opacity: 0.25, color: '#ff80ab' };
const decorHeart2 = { position: 'absolute', bottom: '100px', right: '2%', fontSize: '45px', opacity: 0.2, color: '#ffd1dc' };

const titleStyle = { color: '#880e4f', textAlign: 'center', marginBottom: '40px', fontWeight: '900', fontSize: '30px', letterSpacing: '0.5px' };

const containerWrapper = { 
  background: '#fff', 
  borderRadius: '25px', 
  boxShadow: '0 12px 35px rgba(255, 182, 193, 0.2)', // Bóng đổ ánh hồng mềm mại
  border: '1px solid #ffe4e8', 
  overflow: 'hidden',
  maxWidth: '1200px',
  margin: '0 auto'
};

const tableResponsive = { width: '100%', overflowX: 'auto' };
const tableS = { width: '100%', borderCollapse: 'collapse', background: '#fff' };

// Thanh tiêu đề bảng màu hồng kem dâu, chữ đỏ rượu đậm đà tôn dáng
const theadS = { background: '#fce4ec', borderBottom: '2px solid #ffd1dc' };
const thS = { padding: '18px 20px', color: '#880e4f', fontWeight: 'bold', fontSize: '15px', textAlign: 'center' };

const trS = { borderBottom: '1px solid #fff0f3', transition: '0.2s' };
const tdS = { padding: '20px', fontSize: '14px', verticalAlign: 'middle', textAlign: 'center' };

// Cấu trúc sắp xếp hàng sản phẩm tinh tế
const productItemRow = { display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' };
const bulletPoint = { fontSize: '12px', marginTop: '2px', lineHeight: '1' };
const productNameText = { color: '#333', fontWeight: '500', fontSize: '14px' }; // Chữ đen xám đậm nét siêu rõ

// Các nhãn trạng thái viên thuốc (Pill-box) tinh tế, gọn gàng
const badgeActive = { background: '#e8f5e9', color: '#2e7d32', padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', display: 'inline-block' };
const badgeCancelled = { background: '#ffebee', color: '#c62828', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', display: 'inline-block' };

// Nút bấm Hủy đơn thanh lịch màu hồng-đỏ mềm mại dạng bo tròn
const btnCancel = { 
  background: '#fff', 
  color: '#d32f2f', 
  border: '1.5px solid #ffccd5', 
  padding: '6px 16px', 
  borderRadius: '20px', 
  fontWeight: 'bold', 
  fontSize: '11px', 
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  outline: 'none'
};