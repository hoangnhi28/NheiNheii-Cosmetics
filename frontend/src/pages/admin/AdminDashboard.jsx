import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalProducts: 0, totalRevenue: 0 });
  const [dailyReport, setDailyReport] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/api/admin/stats')
      .then(res => setStats(res.data))
      .catch(err => console.log(err));

    axios.get('http://127.0.0.1:5000/api/orders/all')
      .then(res => {
        const orders = res.data;
        const groups = {};

        orders.forEach(order => {
          const dateStr = new Date(order.createdAt).toLocaleDateString('vi-VN');
          if (!groups[dateStr]) {
            groups[dateStr] = { date: dateStr, successOrders: 0, cancelOrders: 0, revenue: 0 };
          }
          if (order.status === 'Đã hủy') {
            groups[dateStr].cancelOrders += 1;
          } else {
            groups[dateStr].successOrders += 1;
            groups[dateStr].revenue += (order.totalAmount || 0);
          }
        });
        setDailyReport(Object.values(groups));
      })
      .catch(err => console.log(err));
  }, []);

  const scrollToReport = () => {
    document.getElementById('revenue-table-section')?.scrollIntoView({ behavior: 'smooth' });
  };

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
        <button style={activeBtn} onClick={() => navigate('/admin')}>📊 THỐNG KÊ</button>
        <button style={inactiveBtn} onClick={() => navigate('/admin/products')}>💄 SẢN PHẨM</button>
        <button style={inactiveBtn} onClick={() => navigate('/admin/orders')}>🛍️ ĐƠN HÀNG</button>
        <button style={logoutBtn} onClick={handleLogout}>🚪 ĐĂNG XUẤT</button>
      </div>

      <div style={mainContent}>
        <h1 style={titleS}>💖 BÁO CÁO KINH DOANH CHI TIẾT</h1>
        
        <div style={{ display: 'flex', gap: '30px', marginTop: '30px', marginBottom: '50px' }}>
          <div style={cardPink} onClick={scrollToReport}>
            <span style={{ fontSize: '15px', fontWeight: 'bold' }}>TỔNG DOANH THU (THỰC THU)</span>
            <h2 style={{ fontSize: '36px', marginTop: '10px' }}>{stats.totalRevenue?.toLocaleString()}đ</h2>
            <span style={{ fontSize: '12px', opacity: 0.8 }}>👉 Click để xem chi tiết theo ngày</span>
          </div>
          <div style={cardWhite} onClick={() => navigate('/admin/products')}>
            <span style={{ fontSize: '15px', color: '#880e4f', fontWeight: 'bold' }}>SẢN PHẨM TRONG KHO</span>
            <h2 style={{ fontSize: '36px', marginTop: '10px', color: '#880e4f' }}>{stats.totalProducts} Loại</h2>
          </div>
        </div>

        <div id="revenue-table-section" style={{ marginTop: '20px' }}>
          <h2 style={{ color: '#880e4f', marginBottom: '20px', fontSize: '22px' }}>📈 BẢNG CHI TIẾT DOANH THU THEO NGÀY</h2>
          <div style={tableWrapper}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
              <thead style={{ background: '#f8bbd0' }}>
                <tr>
                  <th style={thS}>NGÀY THÁNG</th>
                  <th style={thS}>ĐƠN THÀNH CÔNG</th>
                  <th style={thS}>ĐƠN ĐÃ HỦY</th>
                  <th style={thS}>DOANH THU TRONG NGÀY</th>
                </tr>
              </thead>
              <tbody>
                {dailyReport.map((row, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #fff0f5' }}>
                    <td style={tdS}><b>{row.date}</b></td>
                    <td style={{ ...tdS, color: '#2e7d32', fontWeight: 'bold' }}>{row.successOrders} Đơn đặt</td>
                    <td style={{ ...tdS, color: '#d32f2f', fontWeight: 'bold' }}>{row.cancelOrders} Đơn hủy</td>
                    <td style={{ ...tdS, color: '#ff4d94', fontWeight: 'bold', fontSize: '16px' }}>{row.revenue.toLocaleString()}đ</td>
                  </tr>
                ))}
                {dailyReport.length === 0 && (
                  <tr><td colSpan="4" style={{ padding: '30px', color: '#999' }}>Chưa có dữ liệu bán hàng.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// STYLES
const adminLayout = { display: 'flex', minHeight: '100vh', width: '100%', margin: 0, padding: 0, background: '#fff0f3' };
const sidebarStyle = { width: '260px', background: '#880e4f', color: '#fff', padding: '40px 20px', position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 1000, display: 'flex', flexDirection: 'column' };
const mainContent = { flex: 1, marginLeft: '260px', paddingTop: '40px', paddingLeft: '50px', paddingRight: '50px', paddingBottom: '60px', minHeight: '100vh' };
const titleS = { color: '#880e4f', borderLeft: '8px solid #ff4d94', paddingLeft: '20px', fontSize: '28px', fontWeight: 'bold' };
const cardPink = { flex: 1, background: 'linear-gradient(135deg, #ff4d94, #d81b60)', color: '#fff', padding: '35px', borderRadius: '25px', cursor: 'pointer', boxShadow: '0 10px 20px rgba(216, 27, 96, 0.15)' };
const cardWhite = { flex: 1, background: '#fff', padding: '35px', borderRadius: '25px', border: '1px solid #f8bbd0', cursor: 'pointer', boxShadow: '0 5px 15px rgba(0,0,0,0.02)' };
const tableWrapper = { background: '#fff', borderRadius: '25px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' };
const thS = { padding: '20px', color: '#880e4f', fontWeight: 'bold', fontSize: '15px' };
const tdS = { padding: '20px', color: '#333', fontSize: '15px' };
const activeBtn = { width: '100%', padding: '15px', background: 'linear-gradient(135deg, #ff4d94, #d81b60)', border: 'none', color: '#fff', borderRadius: '12px', textAlign: 'left', fontWeight: 'bold', marginBottom: '10px', cursor: 'pointer' };
const inactiveBtn = { width: '100%', padding: '15px', background: 'none', border: 'none', color: '#f8bbd0', textAlign: 'left', marginBottom: '10px', cursor: 'pointer', fontWeight: 'bold' };
const logoutBtn = { width: '100%', padding: '15px', background: 'rgba(255, 77, 148, 0.1)', border: '1px solid #ff4d94', color: '#fff', borderRadius: '12px', textAlign: 'left', marginTop: 'auto', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s' };