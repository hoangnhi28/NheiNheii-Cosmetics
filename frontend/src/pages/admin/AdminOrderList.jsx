import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AdminOrderList() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    axios.get('http://127.0.0.1:5000/api/orders/all')
      .then(res => setOrders(res.data))
      .catch(err => console.log("Lỗi tải đơn hàng:", err));
  };

  useEffect(() => { loadOrders(); }, []);

  const handleLogout = () => {
    if (window.confirm("Nàng có chắc chắn muốn đăng xuất khỏi hệ thống?")) {
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  return (
    <div style={adminLayout}>
      <div style={sidebarStyle}>
        <h2 style={{ textAlign: 'center', marginBottom: '50px' }}>NH-ADMIN</h2>
        <button style={inactiveBtn} onClick={() => navigate('/admin')}>📊 THỐNG KÊ</button>
        <button style={inactiveBtn} onClick={() => navigate('/admin/products')}>💄 SẢN PHẨM</button>
        <button style={activeBtn} onClick={() => navigate('/admin/orders')}>🛍️ ĐƠN HÀNG</button>
        <button style={logoutBtn} onClick={handleLogout}>🚪 ĐĂNG XUẤT</button>
      </div>

      <div style={mainContent}>
        <h1 style={titleS}>🛍️ QUẢN LÝ ĐƠN HÀNG CHI TIẾT</h1>
        <div style={tableWrapper}>
          <table style={{ width: '100%', borderCollapse: 'collapse', verticalAlign: 'middle' }}>
            <thead style={{ background: '#f8bbd0' }}>
              <tr>
                <th style={thS}>KHÁCH HÀNG</th>
                <th style={thS}>SẢN PHẨM ĐÃ MUA</th>
                <th style={thS}>THANH TOÁN</th>
                <th style={thS}>TỔNG TIỀN</th>
                <th style={thS}>TRẠNG THÁI</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => {
                let currentStatus = o.status;
                if (!currentStatus || currentStatus === 'Chờ xử lý' || currentStatus === 'Chờ xác nhận') {
                  currentStatus = 'Đã đặt hàng';
                }
                return (
                  <tr key={o._id} style={{ borderBottom: '1px solid #fff0f5' }}>
                    <td style={{ ...tdS, textAlign: 'left' }}>
                      <b style={{ color: '#880e4f' }}>{o.shippingInfo?.fullName}</b>
                      <div style={{ fontSize: '13px', color: '#666', marginTop: '4px' }}>SĐT: {o.shippingInfo?.phone}</div>
                      <div style={{ fontSize: '12px', color: '#888' }}>ĐC: {o.shippingInfo?.address}</div>
                    </td>
                    <td style={{ ...tdS, textAlign: 'left', fontSize: '14px' }}>
                      {o.items?.map((item, index) => (
                        <div key={index} style={{ marginBottom: '4px' }}>
                          • {item.name} <b style={{ color: '#880e4f' }}>(x{item.quantity})</b>
                        </div>
                      ))}
                    </td>
                    <td style={tdS}><span style={tagPayment}>{o.paymentMethod}</span></td>
                    <td style={{ ...tdS, color: '#ff4d94', fontWeight: 'bold', fontSize: '16px' }}>{o.totalAmount?.toLocaleString()}đ</td>
                    <td style={tdS}>
                      <span style={{
                        ...tagStatus,
                        background: currentStatus === 'Đã hủy' ? '#ffebee' : '#e8f5e9',
                        color: currentStatus === 'Đã hủy' ? '#d32f2f' : '#2e7d32'
                      }}>
                        {currentStatus === 'Đã hủy' ? '❌ ĐÃ HỦY' : '📦 ĐÃ ĐẶT HÀNG'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// STYLES
const adminLayout = { display: 'flex', minHeight: '100vh', width: '100%', margin: 0, padding: 0, background: '#fff5f7' };
const sidebarStyle = { width: '260px', background: '#880e4f', color: '#fff', padding: '40px 20px', position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 1000, display: 'flex', flexDirection: 'column' };
const mainContent = { flex: 1, marginLeft: '260px', paddingTop: '40px', paddingLeft: '40px', paddingRight: '40px', paddingBottom: '50px', minHeight: '100vh' };
const titleS = { color: '#880e4f', borderLeft: '8px solid #ff4d94', paddingLeft: '20px', fontSize: '28px', marginBottom: '30px', fontWeight: 'bold' };
const tableWrapper = { background: '#fff', borderRadius: '25px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' };
const thS = { padding: '18px 20px', color: '#880e4f', fontWeight: 'bold', fontSize: '15px', textAlign: 'center' };
const tdS = { padding: '20px', color: '#333', textAlign: 'center', verticalAlign: 'middle' };
const tagPayment = { background: '#fce4ec', color: '#d81b60', padding: '6px 12px', borderRadius: '15px', fontSize: '13px', fontWeight: 'bold' };
const tagStatus = { padding: '6px 14px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold' };
const activeBtn = { width: '100%', padding: '15px', background: 'linear-gradient(135deg, #ff4d94, #d81b60)', border: 'none', color: '#fff', borderRadius: '12px', textAlign: 'left', fontWeight: 'bold', marginBottom: '10px', cursor: 'pointer' };
const inactiveBtn = { width: '100%', padding: '15px', background: 'none', border: 'none', color: '#f8bbd0', textAlign: 'left', marginBottom: '10px', cursor: 'pointer', fontWeight: 'bold' };
const logoutBtn = { width: '100%', padding: '15px', background: 'rgba(255, 77, 148, 0.1)', border: '1px solid #ff4d94', color: '#fff', borderRadius: '12px', textAlign: 'left', marginTop: 'auto', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s' };