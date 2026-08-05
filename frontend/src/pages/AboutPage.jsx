import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div style={{ background: 'linear-gradient(135deg, #fff0f5 0%, #ffffff 50%, #ffe6ee 100%)', minHeight: '100vh', paddingBottom: '0', overflowX: 'hidden', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      
      <style>
        {`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(50px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade { animation: fadeUp 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; opacity: 0; }
          .d-1 { animation-delay: 0.1s; }
          .d-2 { animation-delay: 0.3s; }
          .d-3 { animation-delay: 0.5s; }
          .d-4 { animation-delay: 0.7s; }
          .d-5 { animation-delay: 0.9s; }

          .flex-section {
            display: flex;
            align-items: center;
            gap: 50px;
            margin-bottom: 80px;
            flex-wrap: wrap;
          }
          .text-box { flex: 1; min-width: 300px; }
          .img-box { flex: 1; min-width: 300px; position: relative; }
          
          .float-img {
            width: 100%;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(255, 77, 148, 0.15);
            transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
            object-fit: cover;
          }
          .float-img:hover { transform: translateY(-15px); }

          .grid-cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            margin-top: 40px;
          }
          .card-item {
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            overflow: hidden;
            border: 1px solid #ffe3eb;
            box-shadow: 0 10px 30px rgba(0,0,0,0.04);
            transition: all 0.4s ease;
          }
          .card-item:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(255, 77, 148, 0.15);
            border-color: #ffb3c6;
          }
          .card-img { width: 100%; height: 250px; object-fit: cover; }
          .card-content { padding: 30px; }

          /* Lưới 4 bước Skincare */
          .step-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
            margin-top: 50px;
          }
          .step-box {
            text-align: center;
            padding: 20px;
            background: #fff;
            border-radius: 20px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.03);
            transition: transform 0.3s ease;
          }
          .step-box:hover { transform: translateY(-8px); }
          .step-img {
            width: 140px;
            height: 140px;
            border-radius: 50%;
            object-fit: cover;
            margin: 0 auto 20px;
            border: 4px solid #ffe3eb;
          }
        `}
      </style>

      {/* THANH ĐIỀU HƯỚNG BREADCRUMB (Tràn viền, nền hồng sữa chuẩn đồng bộ) */}
      <div style={breadcrumbWrapper}>
        <span style={breadcrumbLink} onClick={() => navigate('/')}>Trang chủ</span>
        <span style={breadcrumbDivider}>/</span>
        <span style={breadcrumbActive}>Về chúng tôi</span>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>

        {/* 1. HERO BANNER */}
        <div className="animate-fade d-1" style={{ position: 'relative', marginTop: '30px', marginBottom: '80px', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(255, 77, 148, 0.2)' }}>
          <img 
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=80" 
            alt="NHEINHEII Banner" 
            style={{ width: '100%', height: '500px', objectFit: 'cover' }} 
          />
          <div style={{ position: 'absolute', bottom: '50px', left: '50px', background: 'rgba(255, 255, 255, 0.9)', padding: '40px', borderRadius: '25px', maxWidth: '550px', backdropFilter: 'blur(15px)', border: '1px solid rgba(255,255,255,0.5)' }}>
            <p style={{ color: '#ff4d94', fontWeight: '800', letterSpacing: '3px', marginBottom: '15px', fontSize: '14px' }}>NHEINHEII COSMETIC</p>
            <h1 style={{ fontSize: '42px', margin: '0 0 20px', color: '#880e4f', fontWeight: '900', lineHeight: '1.2' }}>Đánh Thức Vẻ Đẹp<br/>Tiềm Ẩn Của Bạn</h1>
            <p style={{ color: '#555', fontSize: '17px', lineHeight: '1.7', margin: 0 }}>
              Chúng tôi tin rằng, mỗi làn da đều mang một vẻ đẹp nguyên bản. Nhiệm vụ của NHEINHEII là giúp bạn tìm lại sự tự tin rạng rỡ ấy thông qua những sản phẩm chất lượng nhất.
            </p>
          </div>
        </div>

        {/* 2. CÂU CHUYỆN THƯƠNG HIỆU (Ảnh trái - Chữ phải) */}
        <div className="flex-section animate-fade d-2">
          <div className="img-box">
            <img 
              src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=80" 
              alt="Brand Story" 
              className="float-img"
              style={{ height: '450px' }}
            />
          </div>
          <div className="text-box" style={{ paddingLeft: '20px' }}>
            <p style={{ color: '#ff4d94', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase' }}>Câu chuyện của chúng tôi</p>
            <h2 style={{ fontSize: '36px', color: '#880e4f', marginBottom: '25px', fontWeight: '800' }}>Hành trình nâng niu làn da Việt</h2>
            <p style={{ fontSize: '18px', color: '#555', lineHeight: '1.9', marginBottom: '20px' }}>
              Bắt nguồn từ sự thấu hiểu nỗi lo âu của phái đẹp khi đối mặt với các vấn đề về da, NHEINHEII ra đời với khao khát mang đến một không gian mua sắm mỹ phẩm an toàn, minh bạch và chuẩn khoa học. 
            </p>
            <p style={{ fontSize: '18px', color: '#555', lineHeight: '1.9' }}>
              Tất cả các sản phẩm trên kệ hàng của chúng tôi đều được chọn lọc khắt khe từ các thương hiệu uy tín toàn cầu. Từ dòng son môi tôn vinh cá tính, đến bộ dưỡng da phục hồi sâu, tất cả đều hướng tới một mục tiêu: <strong>Chăm sóc bạn từ những điều nhỏ nhất.</strong>
            </p>
          </div>
        </div>

        {/* 3. ĐỊNH NGHĨA SKINCARE (Chữ trái - Ảnh phải) */}
        <div className="flex-section animate-fade d-3">
          <div className="text-box" style={{ paddingRight: '20px' }}>
            <p style={{ color: '#ff4d94', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase' }}>Kiến thức làm đẹp</p>
            <h2 style={{ fontSize: '36px', color: '#880e4f', marginBottom: '25px', fontWeight: '800' }}>
              Chăm sóc da chuyên sâu là gì?
            </h2>
            <p style={{ fontSize: '18px', color: '#555', lineHeight: '1.9', marginBottom: '30px' }}>
              Là quy trình dưỡng da tinh giản nhưng đầy đủ, sử dụng các tinh chất đặc trị tác động đồng thời đến cấu trúc da, giúp nuôi dưỡng tế bào trẻ khỏe từ tầng sâu nhất.
            </p>
            <div style={{ display: 'flex', gap: '20px', flexDirection: 'column' }}>
              <div style={{ background: '#fff', padding: '25px', borderRadius: '15px', borderLeft: '6px solid #ff4d94', boxShadow: '0 5px 15px rgba(0,0,0,0.03)' }}>
                <h4 style={{ margin: '0 0 10px', color: '#880e4f', fontSize: '18px' }}>Chăm sóc tại nhà</h4>
                <p style={{ margin: 0, color: '#666', fontSize: '16px' }}>Tiết kiệm thời gian, xây dựng thói quen tốt mỗi ngày bằng việc sử dụng Toner, Serum, và Kem dưỡng đúng cách.</p>
              </div>
              <div style={{ background: '#fff', padding: '25px', borderRadius: '15px', borderLeft: '6px solid #ffb3c6', boxShadow: '0 5px 15px rgba(0,0,0,0.03)' }}>
                <h4 style={{ margin: '0 0 10px', color: '#880e4f', fontSize: '18px' }}>Chăm sóc tại Spa</h4>
                <p style={{ margin: 0, color: '#666', fontSize: '16px' }}>Kết hợp thiết bị công nghệ cao giúp đẩy sâu tinh chất, mang lại hiệu quả thư giãn và phục hồi nhanh chóng hơn.</p>
              </div>
            </div>
          </div>
          <div className="img-box">
            <img 
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80" 
              alt="Skincare Routine" 
              className="float-img"
              style={{ height: '550px' }}
            />
          </div>
        </div>

        {/* 4. QUY TRÌNH 4 BƯỚC */}
        <div className="animate-fade d-4" style={{ marginTop: '100px', marginBottom: '80px', background: 'rgba(255,255,255,0.6)', padding: '60px 40px', borderRadius: '30px' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#ff4d94', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase' }}>Chu trình chuẩn</p>
            <h2 style={{ fontSize: '36px', color: '#880e4f', fontWeight: '800', margin: '15px 0' }}>4 Bước Skincare Đánh Thức Làn Da</h2>
            <p style={{ fontSize: '18px', color: '#666' }}>Không cần quá nhiều bước, chỉ cần ĐÚNG và ĐỦ</p>
          </div>

          <div className="step-grid">
            <div className="step-box">
              <img src="https://tiki.vn/blog/wp-content/uploads/2022/12/sua-rua-mat.png" className="step-img" />
              <h3 style={{ color: '#880e4f', fontSize: '20px', marginBottom: '10px' }}>1. Làm Sạch Sâu</h3>
              <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.6' }}>Sử dụng tẩy trang và sữa rửa mặt để loại bỏ bụi bẩn, dầu thừa và lớp makeup.</p>
            </div>
            <div className="step-box">
              <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80" alt="Đặc trị" className="step-img" />
              <h3 style={{ color: '#880e4f', fontSize: '20px', marginBottom: '10px' }}>2. Tinh Chất Đặc Trị</h3>
              <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.6' }}>Sử dụng Serum chứa Vitamin C, Retinol hoặc Niacinamide để giải quyết vấn đề của da.</p>
            </div>
            <div className="step-box">
              <img src="https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=500&q=80" alt="Dưỡng ẩm" className="step-img" />
              <h3 style={{ color: '#880e4f', fontSize: '20px', marginBottom: '10px' }}>3. Khóa Ẩm</h3>
              <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.6' }}>Thoa kem dưỡng ẩm để tạo lớp màng bảo vệ, giữ lại toàn bộ dưỡng chất vừa cung cấp.</p>
            </div>
            <div className="step-box">
              <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80" alt="Bảo vệ" className="step-img" />
              <h3 style={{ color: '#880e4f', fontSize: '20px', marginBottom: '10px' }}>4. Bảo Vệ Da</h3>
              <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.6' }}>Thoa kem chống nắng mỗi sáng là bước không thể thiếu để ngăn ngừa lão hóa tia UV.</p>
            </div>
          </div>
        </div>

        {/* 5. CÁC CÔNG DỤNG (DẠNG THẺ CARD) */}
        <div className="animate-fade d-5" style={{ marginBottom: '100px' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <p style={{ color: '#ff4d94', fontWeight: 'bold', letterSpacing: '2px', textTransform: 'uppercase' }}>Hiệu quả thực tế</p>
            <h2 style={{ fontSize: '36px', color: '#880e4f', fontWeight: '800', margin: '15px 0' }}>Tác Dụng Kì Diệu Của Skincare</h2>
          </div>

          <div className="grid-cards">
            <div className="card-item">
              <img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80" alt="Cấp ẩm" className="card-img" />
              <div className="card-content">
                <h3 style={{ color: '#880e4f', fontSize: '24px', margin: '0 0 15px' }}>💧 Tăng cường cấp ẩm</h3>
                <p style={{ color: '#666', lineHeight: '1.7', fontSize: '16px', margin: 0 }}>Làn da được cấp ẩm đầy đủ sẽ trở nên căng bóng, mịn màng và ngăn ngừa dấu hiệu lão hóa sớm với Hyaluronic Acid, Glycerin...</p>
              </div>
            </div>
            <div className="card-item">
              <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80" alt="Nuôi dưỡng" className="card-img" />
              <div className="card-content">
                <h3 style={{ color: '#880e4f', fontSize: '24px', margin: '0 0 15px' }}>✨ Nuôi dưỡng từ sâu</h3>
                <p style={{ color: '#666', lineHeight: '1.7', fontSize: '16px', margin: 0 }}>Sản phẩm chứa nguồn dưỡng chất dồi dào, thấu sâu vào mô da, nuôi dưỡng da khỏe mạnh và cung cấp sức đề kháng bảo vệ da.</p>
              </div>
            </div>
            <div className="card-item">
              <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=80" alt="Thư giãn" className="card-img" />
              <div className="card-content">
                <h3 style={{ color: '#880e4f', fontSize: '24px', margin: '0 0 15px' }}>😌 Thư giãn cho da</h3>
                <p style={{ color: '#666', lineHeight: '1.7', fontSize: '16px', margin: 0 }}>Các bước massage chuyên sâu giúp tăng cường lưu thông máu, giảm căng thẳng, trả lại vẻ rạng rỡ cho khuôn mặt.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. BANNER CUỐI TRANG TRẢI DÀI FULL MÀN HÌNH */}
      <div className="animate-fade d-5" style={{ position: 'relative', height: '400px', backgroundImage: 'url(https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1920&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(136, 14, 79, 0.4)' }}></div>
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: '#fff', padding: '0 20px' }}>
          <h2 style={{ fontSize: '42px', fontWeight: '800', marginBottom: '20px', textShadow: '2px 2px 10px rgba(0,0,0,0.3)' }}>Cùng NHEINHEII Tỏa Sáng</h2>
          <p style={{ fontSize: '20px', maxWidth: '700px', margin: '0 auto 30px', lineHeight: '1.6', textShadow: '1px 1px 5px rgba(0,0,0,0.3)' }}>Bắt đầu hành trình yêu thương bản thân ngay hôm nay. Làn da hoàn hảo không phải là phép màu, đó là sự lựa chọn.</p>
          <button onClick={() => navigate('/')} style={{ background: '#ff4d94', color: '#fff', border: 'none', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', borderRadius: '30px', cursor: 'pointer', boxShadow: '0 10px 20px rgba(255, 77, 148, 0.4)', transition: 'transform 0.3s' }} onMouseOver={e => e.target.style.transform = 'scale(1.05)'} onMouseOut={e => e.target.style.transform = 'scale(1)'}>
            Khám Phá Sản Phẩm Ngay
          </button>
        </div>
      </div>

    </div>
  );
}

// --- CSS CHO THANH ĐIỀU HƯỚNG BREADCRUMB ---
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