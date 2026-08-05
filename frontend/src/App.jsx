import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer'; 
import ShopHome from './pages/ShopHome';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage'; 
import CartPage from './pages/CartPage';
import CategoryPage from './pages/CategoryPage';
import ProductDetail from './pages/ProductDetail';
import CheckoutPage from './pages/CheckoutPage';
import OrderHistory from './pages/OrderHistory';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProductManager from './pages/admin/AdminProductManager';
import AdminOrderList from './pages/admin/AdminOrderList';
import AboutPage from './pages/AboutPage'; 
import PromotionPage from './pages/PromotionPage';
import ContactPage from './pages/ContactPage';

// 🌸 Tách ra một Component nhỏ để bắt được đường dẫn (URL) hiện tại
function AppContent() {
  const location = useLocation();
  
  // Kiểm tra xem đường dẫn có bắt đầu bằng chữ "/admin" không
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    // 🌟 KHUNG GIAO DIỆN CHÍNH
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* ẨN/HIỆN HEADER: Chỉ hiện khi KHÔNG PHẢI trang admin */}
      {!isAdminPage && <Header />}
      
      {/* Phần flex: 1 giúp nội dung chính tự co giãn */}
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<ShopHome />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} /> 
          <Route path="/cart" element={<CartPage />} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductDetail />} /> 
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-history" element={<OrderHistory />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/sale" element={<PromotionPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Các trang Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/products" element={<AdminProductManager />} />
          <Route path="/admin/orders" element={<AdminOrderList />} />
        </Routes>
      </div>

      {/* ẨN/HIỆN FOOTER: Chỉ hiện khi KHÔNG PHẢI trang admin */}
      {!isAdminPage && <Footer />}
      
    </div>
  );
}

// 🌸 Component App chính bọc Router bên ngoài
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;