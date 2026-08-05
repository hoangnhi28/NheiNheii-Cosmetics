import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AdminProductManager() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ 
    name: '', price: '', category: 'Son Môi', collection: 'Deal sốc mùa hè', imageUrl: '', description: '' 
  });
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const loadData = () => {
    axios.get('http://127.0.0.1:5000/api/products')
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => { loadData(); }, []);

  const handleEdit = (p) => {
    setForm(p);
    setEditId(p._id);
    setIsEdit(true);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      await axios.delete(`http://127.0.0.1:5000/api/products/${id}`);
      loadData();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`http://127.0.0.1:5000/api/products/${editId}`, form);
      } else {
        await axios.post('http://127.0.0.1:5000/api/products', form);
      }
      setForm({ name: '', price: '', category: 'Son Môi', collection: 'Không', imageUrl: '', description: '' });
      setIsEdit(false);
      loadData();
      alert("Lưu thông tin thành công!");
    } catch (err) {
      alert("Lỗi khi lưu sản phẩm!");
    }
  };

  const handleLogout = () => {
    if (window.confirm("Nàng có chắc chắn muốn đăng xuất khỏi hệ thống?")) {
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  return (
    <div style={adminLayoutS}>
      <div style={sidebarS}>
        <h2 style={{ textAlign: 'center', marginBottom: '50px' }}>NH-ADMIN</h2>
        <button style={inactiveBtn} onClick={() => navigate('/admin')}>📊 THỐNG KÊ</button>
        <button style={activeBtn} onClick={() => navigate('/admin/products')}>💄 SẢN PHẨM</button>
        <button style={inactiveBtn} onClick={() => navigate('/admin/orders')}>🛍️ ĐƠN HÀNG</button>
        <button style={logoutBtn} onClick={handleLogout}>🚪 ĐĂNG XUẤT</button>
      </div>

      <div style={mainContentS}>
        <h1 style={titleS}>{isEdit ? '📝 CHỈNH SỬA SẢN PHẨM' : '➕ THÊM MỸ PHẨM MỚI'}</h1>
        
        <div style={formBox}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
              <div>
                <label style={labS}>Tên sản phẩm:</label>
                <input style={inS} value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Tên sản phẩm..." required />
              </div>
              <div>
                <label style={labS}>Giá tiền (VNĐ):</label>
                <input style={inS} type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="Giá tiền..." required />
              </div>
              <div>
                <label style={labS}>Danh mục:</label>
                <select style={inS} value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                  <option value="Son Môi">Son Môi</option>
                  <option value="Kem Chống Nắng">Kem Chống Nắng</option>
                  <option value="Trang Điểm">Trang Điểm</option>
                  <option value="Dưỡng Da">Dưỡng Da</option>
                  <option value="Sữa Rửa Mặt">Sữa Rửa Mặt</option>
                </select>
              </div>
              <div>
                <label style={labS}>Bộ sưu tập (Collection):</label>
                <select style={inS} value={form.collection} onChange={e => setForm({...form, collection: e.target.value})}>
                  <option value="Không">Không (Sản phẩm thường)</option>
                  <option value="Deal sốc mùa hè">Deal sốc mùa hè</option>
                  <option value="Chăm da mùa nắng">Chăm da mùa nắng</option>
                  <option value="Makeup chuẩn gu">Makeup chuẩn gu</option>
                </select>
              </div>
            </div>
            
            <div style={{ marginTop: '20px' }}>
              <label style={labS}>Link hình ảnh (URL):</label>
              <input style={inS} value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} placeholder="https://..." required />
            </div>

            <div style={{ marginTop: '20px' }}>
              <label style={labS}>Mô tả ngắn:</label>
              <textarea style={{ ...inS, height: '100px', resize: 'none' }} value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Mô tả chi tiết sản phẩm..." />
            </div>

            <div style={{ marginTop: '20px' }}>
              <button type="submit" style={btnPink}>{isEdit ? 'CẬP NHẬT THAY ĐỔI' : 'LƯU VÀO HỆ THỐNG'}</button>
              {isEdit && <button type="button" onClick={() => { setIsEdit(false); setForm({ name: '', price: '', category: 'Son Môi', collection: 'Không', imageUrl: '', description: '' }); }} style={btnGray}>HỦY</button>}
            </div>
          </form>
        </div>

        <h3 style={{ marginTop: '50px', color: '#880e4f', marginBottom: '20px' }}>📦 KHO HÀNG HIỆN TẠI ({products.length})</h3>
        <div style={tableWrapper}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f8bbd0' }}>
              <tr>
                <th style={thS}>Ảnh</th>
                <th style={thS}>Tên sản phẩm</th>
                <th style={thS}>Danh mục</th>
                <th style={thS}>BST</th>
                <th style={thS}>Giá</th>
                <th style={thS}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p._id} style={{ borderBottom: '1px solid #fff0f5' }}>
                  <td style={tdS}><img src={p.imageUrl} alt={p.name} width="50" height="50" style={{ objectFit: 'contain' }} /></td>
                  <td style={tdS}><b>{p.name}</b></td>
                  <td style={tdS}><span style={{background: '#ffe4e8', padding: '5px 10px', borderRadius: '10px'}}>{p.category}</span></td>
                  <td style={tdS}><span style={{background: '#fff0f3', padding: '5px 10px', borderRadius: '10px'}}>{p.collection}</span></td>
                  <td style={tdS}>{p.price?.toLocaleString()}đ</td>
                  <td style={tdS}>
                    <button style={btnActionEdit} onClick={() => handleEdit(p)}>SỬA</button>
                    <button style={btnActionDelete} onClick={() => handleDelete(p._id)}>XÓA</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// STYLES 
const adminLayoutS = { display: 'flex', minHeight: '100vh', width: '100%', margin: 0, padding: 0, background: '#fff5f7' };
const sidebarS = { width: '260px', background: '#880e4f', color: '#fff', padding: '40px 20px', position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 1000, display: 'flex', flexDirection: 'column' };
const mainContentS = { flex: 1, marginLeft: '260px', paddingTop: '40px', paddingLeft: '50px', paddingRight: '50px', paddingBottom: '50px', minHeight: '100vh' };
const titleS = { color: '#880e4f', borderLeft: '8px solid #ff4d94', paddingLeft: '20px', fontSize: '28px', marginBottom: '30px' };
const formBox = { background: '#fff', padding: '35px', borderRadius: '25px', boxShadow: '0 10px 30px rgba(0,0,0,0.02)', border: '1px solid #fce4ec' };
const labS = { display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#880e4f', fontSize: '14px' };
const inS = { width: '100%', padding: '12px 15px', borderRadius: '12px', border: '1px solid #f8bbd0', outline: 'none', background: '#fff9fa', boxSizing: 'border-box' };
const btnPink = { background: 'linear-gradient(135deg, #ff4d94, #d81b60)', color: '#fff', border: 'none', padding: '12px 30px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' };
const btnGray = { background: '#ccc', color: '#333', border: 'none', padding: '12px 25px', borderRadius: '12px', marginLeft: '10px', cursor: 'pointer', fontWeight: 'bold' };
const tableWrapper = { background: '#fff', borderRadius: '20px', overflow: 'hidden' };
const thS = { padding: '15px', textAlign: 'left', color: '#880e4f' };
const tdS = { padding: '15px' };
const btnActionEdit = { background: '#4caf50', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', marginRight: '5px', cursor: 'pointer' };
const btnActionDelete = { background: '#880e4f', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer' };
const activeBtn = { width: '100%', padding: '15px', background: '#ff4d94', border: 'none', color: '#fff', borderRadius: '12px', textAlign: 'left', fontWeight: 'bold', marginBottom: '10px', cursor: 'pointer' };
const inactiveBtn = { width: '100%', padding: '15px', background: 'none', border: 'none', color: '#f8bbd0', textAlign: 'left', marginBottom: '10px', cursor: 'pointer' };
const logoutBtn = { width: '100%', padding: '15px', background: 'rgba(255, 77, 148, 0.1)', border: '1px solid #ff4d94', color: '#fff', borderRadius: '12px', textAlign: 'left', marginTop: 'auto', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s' };