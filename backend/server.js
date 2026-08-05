const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Kết nối cơ sở dữ liệu MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/nheinhei')
    .then(() => console.log('✅ DB Connected (Đã kết nối cơ sở dữ liệu)'))
    .catch(err => console.log('❌ DB Error:', err));

// 2. Định nghĩa cấu trúc Schema & Models
// Khóa chặt tên bảng là 'users' bằng thuộc tính { collection: 'users' } để tránh Mongoose tự chế tên bậy
const UserSchema = new mongoose.Schema({ 
    name: String, 
    password: { type: String, required: true }, 
    role: { type: String, default: 'user' },
    phone: { type: String, default: '' },    
    address: { type: String, default: '' }   
}, { collection: 'users' }); 

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    campaign: { type: String, default: "Deal sốc mùa hè" }, // Thêm trường này
    imageUrl: { type: String, required: true },
    description: String
});

const OrderSchema = new mongoose.Schema({ 
    shippingInfo: Object, 
    items: Array, 
    totalAmount: Number, 
    paymentMethod: String, 
    status: { type: String, default: 'Chờ xử lý' },
    createdAt: { type: Date, default: Date.now } 
});

const User = mongoose.model('User', UserSchema);
const Product = mongoose.model('Product', ProductSchema);
const Order = mongoose.model('Order', OrderSchema);

// 🚀 THUẬT TOÁN ĐẶC BIỆT: Tự động đút một tài khoản chuẩn vào DB khi khởi động để TEST
setTimeout(async () => {
    try {
        const testUser = await User.findOne({ name: 'HoangNhi' });
        if (!testUser) {
            await new User({ name: 'HoangNhi', password: '123', role: 'user' }).save();
            console.log('👉 [HỆ THỐNG]: Đã tạo sẵn tài khoản test: HoangNhi / mật khẩu: 123');
        } else {
            console.log('👉 [HỆ THỐNG]: Tài khoản test "HoangNhi" đã sẵn sàng trong DB.');
        }
    } catch(e) { console.log("Lỗi tạo tài khoản test:", e); }
}, 2000);


// 3. Hệ thống API xác thực (Đăng nhập & Đăng ký)
// API Đăng nhập thông minh - Tự động nhận diện mật khẩu bảo mật mã hóa
app.post('/api/auth/login', async (req, res) => {
    try {
        const { name, password } = req.body;
        console.log("\n========================================");
        console.log(`🚀 [ĐĂNG NHẬP] Nhận từ màn hình: Tên = [${name}], MK = [${password}]`);

        // Tìm tài khoản trong DB (Xóa khoảng trắng thừa nếu lỡ gõ dư)
        const user = await User.findOne({ name: name.trim() });
        
        if (!user) {
            console.log(`❌ [THẤT BẠI] Không tìm thấy tài khoản nào tên là: "${name}"`);
            console.log("========================================");
            return res.status(400).json({ message: "Sai tài khoản hoặc mật khẩu" });
        }

        console.log(`🔍 [THÀNH CÔNG] Đã tìm thấy tài khoản "${user.name}" trong Mongo Compass!`);
        
        let isMatch = false;
        
        // 1. Nếu mật khẩu trong DB là chuỗi đã mã hóa bảo mật (bcrypt)
        if (user.password.startsWith('$2a$') || user.password.startsWith('$2b$')) {
            isMatch = await bcrypt.compare(password, user.password);
            console.log("🔐 Hệ thống tiến hành giải mã mã hóa mật khẩu bảo mật...");
        } else {
            // 2. Nếu mật khẩu trong DB là chữ thô thông thường
            isMatch = (password === user.password);
            console.log("📝 Hệ thống đối chiếu mật khẩu thô...");
        }

        console.log(`🔑 Kết quả kiểm tra mật khẩu: ${isMatch ? "✅ CHÍNH XÁC" : "❌ THẤT BẠI (SAI MK)"}`);
        console.log("========================================");

        if (isMatch) {
            res.json({ user });
        } else {
            res.status(400).json({ message: "Sai tài khoản hoặc mật khẩu" });
        }
    } catch (err) {
        console.log("Lỗi:", err);
        res.status(500).json({ message: "Lỗi hệ thống đăng nhập" });
    }
});

app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, password } = req.body;
        const userExists = await User.findOne({ name: name });
        if (userExists) {
            return res.status(400).json({ message: "Tên đăng nhập này đã có người sử dụng!" });
        }
        const newUser = new User({ name: name, password: password, role: 'user' });
        await newUser.save();
        res.json({ message: "Tạo tài khoản thành công!" });
    } catch (error) {
        res.status(500).json({ message: "Lỗi hệ thống đăng ký" });
    }
});

// 4. Hệ thống API Kho hàng / Sản phẩm
app.get('/api/products', async (req, res) => res.json(await Product.find()));
app.get('/api/products/:id', async (req, res) => {
    try {
        res.json(await Product.findById(req.params.id));
    } catch (err) {
        res.status(404).json({ message: "Không tìm thấy" });
    }
});
app.post('/api/products', async (req, res) => { const p = new Product(req.body); await p.save(); res.json(p); });
app.put('/api/products/:id', async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.delete('/api/products/:id', async (req, res) => { await Product.findByIdAndDelete(req.params.id); res.json({ msg: 'Deleted' }); });

// 5. Hệ thống API Thống kê & Quản lý đơn hàng
// 5. Hệ thống API Thống kê & Quản lý đơn hàng (Đã sửa logic trừ tiền đơn hủy)
app.get('/api/admin/stats', async (req, res) => {
    try {
        const pCount = await Product.countDocuments(); // Tổng số loại sản phẩm
        const allOrders = await Order.find();          // Lấy tất cả đơn hàng
        
        // 🚀 THUẬT TOÁN MỚI: Chỉ lọc những đơn KHÔNG BỊ HỦY để tính tiền
        const activeOrders = allOrders.filter(o => o.status !== 'Đã hủy');
        
        // Tính tổng doanh thu từ các đơn hàng hợp lệ
        const revenue = activeOrders.reduce((s, o) => s + (o.totalAmount || 0), 0);
        
        res.json({ 
            totalProducts: pCount, 
            totalOrders: activeOrders.length, // Tổng số đơn hàng thực tế (bỏ đơn hủy)
            totalRevenue: revenue             // Doanh thu chuẩn 100%
        });
    } catch (err) {
        res.status(500).json({ message: "Lỗi tải số liệu thống kê" });
    }
});

app.post('/api/orders', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        await newOrder.save();
        const updatedUser = await User.findOneAndUpdate(
            { name: req.body.shippingInfo.fullName },
            { phone: req.body.shippingInfo.phone, address: req.body.shippingInfo.address },
            { new: true }
        );
        res.json({ order: newOrder, user: updatedUser });
    } catch (err) {
        res.status(500).json({ message: "Lỗi lưu đơn" });
    }
});

app.get('/api/orders/user/:username', async (req, res) => {
    res.json(await Order.find({ "shippingInfo.fullName": req.params.username }).sort({ createdAt: -1 }));
});

app.put('/api/orders/:id/cancel', async (req, res) => {
    res.json(await Order.findByIdAndUpdate(req.params.id, { status: 'Đã hủy' }, { new: true }));
});

app.get('/api/orders/all', async (req, res) => res.json(await Order.find().sort({ createdAt: -1 })));

app.listen(5000, () => console.log('🚀 Server running on http://localhost:5000'));