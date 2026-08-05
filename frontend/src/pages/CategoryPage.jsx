import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function CategoryPage() {
  const { categoryName } = useParams(); // Lấy chữ 'son-moi' từ URL
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // 1. TẠO BỘ TỪ ĐIỂN DỊCH TÊN CHO KHỚP VỚI DATABASE
  const categoryMap = {
    'son-moi': 'Son Môi',
    'kem-chong-nang': 'Kem Chống Nắng',
    'trang-diem': 'Trang Điểm',
    'duong-da': 'Dưỡng Da',
    'sua-rua-mat': 'Sữa Rửa Mặt'
  };

  // Tìm tên đúng. Ví dụ: 'son-moi' -> sẽ biến thành 'Son Môi'
  const dbCategory = categoryMap[categoryName];

  useEffect(() => {
    // 2. LẤY TẤT CẢ SẢN PHẨM VÀ ĐỂ FRONTEND TỰ LỌC (Cách này an toàn nhất)
    axios.get('http://127.0.0.1:5000/api/products')
      .then(res => {
        const allProducts = res.data;
        // Lọc ra những món có category khớp chính xác với dbCategory ('Son Môi')
        const filteredProducts = allProducts.filter(p => p.category === dbCategory);
        setProducts(filteredProducts);
      })
      .catch(err => console.log(err));
  }, [categoryName, dbCategory]);

  return (
    <div style={{ padding: '40px 20px', background: '#fff0f2', minHeight: '100vh' }}>
      
      {/* 3. HIỂN THỊ TIÊU ĐỀ LÀ TIẾNG VIỆT CÓ DẤU, IN HOA (VD: SON MÔI) */}
      <h2 style={{ textAlign: 'center', color: '#880e4f', marginBottom: '40px', textTransform: 'uppercase' }}>
        {dbCategory}
      </h2>
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '30px' }}>
        
        {/* 4. HIỂN THỊ DANH SÁCH ĐÃ LỌC */}
        {products.length === 0 ? (
          <p style={{ textAlign: 'center', gridColumn: '1 / -1', color: '#888' }}>
            Chưa có sản phẩm nào trong danh mục này nàng ơi!
          </p>
        ) : (
          products.map(p => (
            <div key={p._id} style={{ background: '#fff', padding: '20px', borderRadius: '20px', cursor: 'pointer', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }} onClick={() => navigate(`/product/${p._id}`)}>
              <img src={p.imageUrl} style={{ width: '100%', borderRadius: '15px' }} />
              <h4 style={{ color: '#555' }}>{p.name}</h4>
              <p style={{ color: '#ff4d94', fontWeight: 'bold' }}>{p.price?.toLocaleString()} ₫</p>
            </div>
          ))
        )}
        
      </div>
    </div>
  );
}