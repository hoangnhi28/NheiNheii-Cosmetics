import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PromotionPage() {
  const navigate = useNavigate();

  const promotions = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
      title: 'Sale shock giá hời - đẹp xinh toàn diện: giảm tới 70%',
      content: 'Chương trình ưu đãi lớn nhất năm với các dòng sản phẩm skincare từ các thương hiệu hàng đầu. Chúng tôi cam kết mang đến những sản phẩm chính hãng với mức giá không thể tốt hơn. Khách hàng khi mua combo sẽ được tặng kèm thêm bộ quà tặng travel size cực kỳ tiện lợi.'
    },
    {
      id: 2,
      image: 'https://dtcapi.serverdtc.com/storage/blog-images/la%20roche%20posay_20220215115301.png',
      title: 'Sale hè bùng nổ - da đẹp rạng ngời',
      content: 'Mùa hè này, hãy để làn da bạn được "giải nhiệt" với dòng serum cấp ẩm chuyên sâu mới ra mắt. Với thành phần HA và Niacinamide nồng độ cao, sản phẩm giúp làm dịu da tức thì dưới tác động của nắng gắt. Mua ngay hôm nay để nhận ưu đãi tích điểm đổi quà.'
    },
    {
      id: 3,
      image: 'https://www.depmoingay.net.vn/wp-content/uploads/2021/05/ed-beauty-khuyen-mai-mua-he-voi-nhung-uu-dai-hap-dan.jpg',
      title: 'Mua 1 nhận 2 - giảm sập sàn đến 79% + 1000+++ quà tặng',
      content: 'Cơ hội vàng cho tín đồ làm đẹp! Khi mua bất kỳ đơn hàng serum hoặc kem dưỡng, bạn sẽ được tặng ngay một sản phẩm full-size cùng loại. Chương trình áp dụng cho 1000 đơn hàng đầu tiên trong tháng này. Hãy nhanh tay trước khi số lượng quà tặng kết thúc nhé!'
    }
  ];

  return (
    // Đã bỏ padding ở khung ngoài cùng để thanh breadcrumb tràn viền
    <div style={{ background: '#fff', minHeight: '100vh', paddingBottom: '60px', fontFamily: "'Segoe UI', sans-serif" }}>
      
      {/* THANH ĐIỀU HƯỚNG BREADCRUMB (Tràn viền, nền hồng sữa) */}
      <div style={breadcrumbWrapper}>
        <span style={breadcrumbLink} onClick={() => navigate('/')}>Trang chủ</span>
        <span style={breadcrumbDivider}>/</span>
        <span style={breadcrumbActive}>Khuyến mãi</span>
      </div>

      {/* KHUNG NỘI DUNG CHÍNH (Được canh giữa và có giới hạn chiều rộng) */}
      <div style={{ maxWidth: '1100px', margin: '40px auto 0', padding: '0 20px' }}>
        <h1 style={{ color: '#222', fontSize: '36px', marginBottom: '50px', fontWeight: '800' }}>Chương trình ưu đãi</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
          {promotions.map((promo) => (
            <div key={promo.id} style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{ flex: '1', minWidth: '350px' }}>
                <img 
                  src={promo.image} 
                  alt={promo.title} 
                  style={{ width: '100%', height: '350px', objectFit: 'cover', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} 
                />
              </div>
              
              <div style={{ flex: '1', minWidth: '350px' }}>
                <h3 style={{ fontSize: '28px', color: '#880e4f', margin: '0 0 20px', fontWeight: '700' }}>{promo.title}</h3>
                <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.9', textAlign: 'justify' }}>
                  {promo.content}
                </p>
                <div style={{ marginTop: '25px', padding: '15px', background: '#fff0f2', borderRadius: '10px', borderLeft: '4px solid #ff4d94' }}>
                  <p style={{ margin: 0, fontWeight: 'bold', color: '#880e4f' }}>Lưu ý: Chương trình có thể kết thúc sớm hơn dự kiến nếu hết quà tặng!</p>
                </div>
              </div>
            </div>
          ))}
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